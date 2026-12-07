import "server-only";
import type { Publication } from "./model";

// Public release candidates must be explicitly added here; drafts are never imported.
export const releaseCandidates: readonly Publication[] = [];
