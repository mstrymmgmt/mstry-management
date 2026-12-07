export const categories = [
  { id: "global-markets", label: "Global Markets", description: "Economic developments, international markets, commercial conditions and cross-border capital.", divisions: ["global-intelligence", "capital-and-assets"] },
  { id: "private-wealth", label: "Private Wealth", description: "Family enterprise, private affairs, stewardship and continuity across generations.", divisions: ["private-office", "capital-and-assets"] },
  { id: "international-business", label: "International Business", description: "Expansion, market entry, strategic partnerships and cross-border operations.", divisions: ["corporate-advisory", "global-intelligence"] },
  { id: "sports-commercial-affairs", label: "Sports & Commercial Affairs", description: "Sports economics, football acquisitions, commercial development and sporting infrastructure.", divisions: ["sports-management", "capital-and-assets"] },
  { id: "real-estate-development", label: "Real Estate & Development", description: "Commercial property, project development, infrastructure and international opportunities.", divisions: ["capital-and-assets", "corporate-advisory"] },
  { id: "risk-and-governance", label: "Risk & Governance", description: "Commercial risks, oversight and international operating considerations.", divisions: ["risk-and-governance", "corporate-advisory"] },
  { id: "institutional-perspectives", label: "Institutional Perspectives", description: "Management philosophy, operating responsibility and the practice of private management.", divisions: ["private-office", "corporate-advisory"] }
] as const;

export type CategoryId = typeof categories[number]["id"];
export const findCategory = (id: string) => categories.find((item) => item.id === id);

export type EvidenceKind = "Verified fact" | "Source-derived information" | "Institutional analysis" | "Assumption" | "Projection" | "Opinion" | "Uncertainty" | "Limitation";
export type Reference = { id: string; title: string; publisher: string; href: string; accessedOn: string; locator?: string };
export type EvidenceBlock = { text: string; kind: EvidenceKind; references?: readonly string[] };
export type Section = { title: string; paragraphs: readonly EvidenceBlock[] };

export type Publication = {
  slug: string;
  revision: string;
  title: string;
  category: CategoryId;
  format: "perspective" | "report";
  byline: { label: string; type: "author" | "department" };
  publishedOn: string;
  updatedOn?: string;
  summary: string;
  keyFindings: readonly EvidenceBlock[];
  sections: readonly Section[];
  references: readonly Reference[];
  methodology?: string;
  limitations?: string;
  disclosures: readonly string[];
  related: readonly string[];
  correctionNotice?: string;
  approvedDownload?: { sha256: string; label: string };
};

export type EditorialBrief = {
  slug: string;
  title: string;
  category: CategoryId;
  summary: string;
  questions: readonly string[];
  sourcesToEvaluate: readonly string[];
  limitations: string;
  related: readonly string[];
  earlierTopic?: string;
  reportPlan?: readonly { title: string; text: string }[];
};

export const workflowStatuses = [
  "Proposed", "Research in progress", "Draft", "Fact-checking",
  "Editorial review", "Compliance or specialist review", "Approved", "Published", "Archived or corrected"
] as const;
export type WorkflowStatus = typeof workflowStatuses[number];
export type RevisionApproval = { revision: string; digest: string; reviewer: string; recordedOn: string };
export type EditorialRecord = {
  slug: string;
  status: WorkflowStatus;
  responsibleByline?: Publication["byline"];
  verifiedSources: readonly string[];
  scopeReview: "Pending" | "Not required" | "Required";
  scopeDecision?: RevisionApproval & { outcome: "Not required" | "Required" };
  factCheck?: RevisionApproval;
  editorialApproval?: RevisionApproval;
  specialistApproval?: RevisionApproval;
  disclosuresApproval?: RevisionApproval;
  publicationAuthorization?: RevisionApproval;
  downloadApproval?: RevisionApproval;
  corrections: readonly { revision: string; note: string; recordedOn: string }[];
};
