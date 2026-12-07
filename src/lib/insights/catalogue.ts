import "server-only";
import { editorialRecords } from "./editorial-register";
import { releaseCandidates } from "./releases";
import { selectPublished } from "./release-policy";

// Use this boundary for any future public article, search, feed, archive or sitemap.
export function publicCatalogue() {
  return selectPublished(releaseCandidates, editorialRecords);
}
