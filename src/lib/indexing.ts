// Search engines (deploy.env SEARCH_INDEXING -> PUBLIC_SEARCH_INDEXING): closed unless "on" - the
// site stays out of the indexes until the user opens it (2026-10-31).
export const searchIndexing = (process.env.PUBLIC_SEARCH_INDEXING ?? import.meta.env.PUBLIC_SEARCH_INDEXING) === "on";
