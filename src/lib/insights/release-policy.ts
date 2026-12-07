import { createHash } from "node:crypto";
import type { EditorialRecord, EvidenceBlock, Publication, RevisionApproval } from "./model";

function validOnOrBefore(value: string, asOf: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value > asOf) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function projectBlock({ kind, text, references }: EvidenceBlock): EvidenceBlock {
  return { kind, text, references: references && [...references] };
}

function publicFields(item: Publication): Publication {
  return {
    slug: item.slug, revision: item.revision, title: item.title, category: item.category, format: item.format,
    byline: { label: item.byline.label, type: item.byline.type },
    publishedOn: item.publishedOn, updatedOn: item.updatedOn, summary: item.summary,
    keyFindings: item.keyFindings.map(projectBlock),
    sections: item.sections.map(({ title, paragraphs }) => ({ title, paragraphs: paragraphs.map(projectBlock) })),
    references: item.references.map(({ id, title, publisher, href, accessedOn, locator }) => ({ id, title, publisher, href, accessedOn, locator })),
    methodology: item.methodology, limitations: item.limitations, disclosures: [...item.disclosures],
    related: [...item.related], correctionNotice: item.correctionNotice,
    approvedDownload: item.approvedDownload && { sha256: item.approvedDownload.sha256, label: item.approvedDownload.label }
  };
}

export function publicationDigest(item: Publication): string {
  return createHash("sha256").update(JSON.stringify(publicFields(item))).digest("hex");
}

function duplicateSlugs(items: readonly { slug: string }[]): Set<string> {
  const seen = new Set<string>();
  const duplicate = new Set<string>();
  for (const { slug } of items) {
    if (seen.has(slug)) duplicate.add(slug);
    seen.add(slug);
  }
  return duplicate;
}

function validSourceURL(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function selectPublished(
  releases: readonly Publication[],
  records: readonly EditorialRecord[],
  asOf = new Date().toISOString().slice(0, 10)
): Publication[] {
  const bySlug = new Map(records.map((record) => [record.slug, record]));
  const ambiguous = new Set([...duplicateSlugs(records), ...duplicateSlugs(releases)]);
  return releases.flatMap((candidate) => {
    if (ambiguous.has(candidate.slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(candidate.slug)) return [];
    const item = publicFields(candidate);
    const record = bySlug.get(item.slug);
    const digest = publicationDigest(item);
    const releaseDate = item.updatedOn ?? item.publishedOn;
    const matches = (approval?: RevisionApproval) => Boolean(
      approval && approval.revision === item.revision && approval.digest === digest &&
      approval.reviewer.trim() && validOnOrBefore(approval.recordedOn, releaseDate)
    );
    if (
      !record || record.status !== "Published" || record.scopeReview === "Pending" ||
      !item.byline.label.trim() || item.byline.label !== record.responsibleByline?.label ||
      item.byline.type !== record.responsibleByline?.type ||
      !validOnOrBefore(item.publishedOn, asOf) ||
      Boolean(item.updatedOn && (!validOnOrBefore(item.updatedOn, asOf) || item.updatedOn < item.publishedOn)) ||
      !matches(record.factCheck) || !matches(record.editorialApproval) || !matches(record.scopeDecision) ||
      record.scopeDecision?.outcome !== record.scopeReview ||
      !matches(record.disclosuresApproval) || !matches(record.publicationAuthorization) ||
      (record.scopeReview === "Required" && !matches(record.specialistApproval))
    ) return [];
    const references = new Set(item.references.map((ref) => ref.id));
    const blocks = [...item.keyFindings, ...item.sections.flatMap((section) => section.paragraphs)];
    if (
      references.size !== item.references.length ||
      item.references.some((ref) => !/^[a-zA-Z0-9_-]+$/.test(ref.id) || !validSourceURL(ref.href) ||
        !record.verifiedSources.includes(ref.id) || !validOnOrBefore(ref.accessedOn, releaseDate)) ||
      blocks.some((block) => (
        (["Verified fact", "Source-derived information", "Projection"].includes(block.kind) && !block.references?.length) ||
        block.references?.some((id) => !references.has(id))
      ))
    ) return [];

    if (!matches(record.downloadApproval) || !item.approvedDownload || !/^[a-f0-9]{64}$/.test(item.approvedDownload.sha256)) {
      item.approvedDownload = undefined;
    }
    return [item];
  }).sort((a, b) => b.publishedOn.localeCompare(a.publishedOn) || a.title.localeCompare(b.title));
}
