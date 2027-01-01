import type { CategoryCard } from "./category-cards";

export const PAGE_SIZE = 60;

// Keep the category's popularity order and match substrings across all three fields.
export function createCategoryFilter(cards: CategoryCard[]) {
	const text = cards.map(({ name, desc, lang }) => `${name} ${desc} ${lang ?? ""}`.toLowerCase());
	return (query: string) => {
		const terms = query.toLowerCase().trim().split(/\s+/);
		return cards.filter((_, i) => terms.every((term) => text[i]?.includes(term)));
	};
}
