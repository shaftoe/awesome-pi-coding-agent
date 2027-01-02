import { expect, test } from "vitest";
import { createCategoryFilter, PAGE_SIZE } from "./category-filter";

const cards = Array.from({ length: PAGE_SIZE + 2 }, (_, i) => ({
	name: `Tool-${i}`,
	desc: i < PAGE_SIZE ? "Editor" : "Batch processing",
	lang: i === PAGE_SIZE ? "TypeScript" : null,
	url: `https://example.org/${i}`,
	pop: "",
	updated: "",
}));

test("searches beyond the first page, preserving order and matching all terms", () => {
	const filter = createCategoryFilter(cards);
	expect(filter("  OOL-   proc ")).toEqual(cards.slice(PAGE_SIZE));
	expect(filter("batch script")).toEqual([cards[PAGE_SIZE]]);
	expect(filter("editor script")).toEqual([]);
	expect(filter("tool")).toEqual(cards);
});
