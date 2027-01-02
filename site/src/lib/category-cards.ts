import type { CategorizedEntry } from "./data";
import { displayName, language, lastUpdated, popularity, timeAgo } from "./format";

export function categoryCard(entry: CategorizedEntry) {
	return {
		name: displayName(entry),
		desc: entry.description || entry.name || entry.id,
		url: entry.url,
		pop: popularity(entry),
		updated: timeAgo(lastUpdated(entry)),
		lang: language(entry),
	};
}

export type CategoryCard = ReturnType<typeof categoryCard>;
