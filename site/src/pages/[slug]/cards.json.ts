import type { APIRoute } from "astro";
import { type CategoryCard, categoryCard } from "../../lib/category-cards";
import { getCategories, loadAllEntries } from "../../lib/data";

export function getStaticPaths() {
	return getCategories(loadAllEntries()).map(({ href, entries }) => ({
		params: { slug: href.slice(1) },
		props: { cards: entries.map(categoryCard) },
	}));
}

export const GET: APIRoute<{ cards: CategoryCard[] }> = ({ props }) => Response.json(props.cards);
