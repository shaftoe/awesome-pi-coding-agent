import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { AstroIntegration } from "astro";
import { PAGE_SIZE } from "../lib/category-filter";

/**
 * Post-build smoke tests — asserts the generated site contains
 * real content and catches regressions like empty data loads.
 */
export function buildChecks(): AstroIntegration {
	return {
		name: "awesome-pi-build-checks",
		hooks: {
			"astro:build:done": async ({ dir }) => {
				const distDir = dir.href.replace("file://", "");
				const errors: string[] = [];

				// 1. Index page must exist and contain a non-zero resource count
				// and the global search view
				const indexPath = join(distDir, "index.html");
				if (!existsSync(indexPath)) {
					errors.push("index.html not found in build output");
				} else {
					const indexHtml = readFileSync(indexPath, "utf-8");

					const countMatch = indexHtml.match(/(\d[\d,]*)\s+resources/);
					if (!countMatch) {
						errors.push("index.html: resource count pattern not found");
					} else {
						const count = Number.parseInt(countMatch[1].replace(/,/g, ""), 10);
						if (count === 0) {
							errors.push("index.html: resource count is 0 — data likely failed to load");
						} else if (count < 100) {
							errors.push(`index.html: resource count (${count}) suspiciously low — expected >100`);
						}
					}

					// Must contain category cards
					if (!indexHtml.includes("category-card")) {
						errors.push("index.html: no category cards found");
					}

					// Must contain global search bar for shareable URLs
					if (!indexHtml.includes("global-search-bar")) {
						errors.push("index.html: global search bar not found");
					}
				}

				// 2. Extensions page must exist and contain entries
				const extPath = join(distDir, "extensions", "index.html");
				if (!existsSync(extPath)) {
					errors.push("extensions/index.html not found in build output");
				} else {
					const extHtml = readFileSync(extPath, "utf-8");
					const count = extHtml.match(/class="entry-card"/g)?.length ?? 0;
					if (!count || count > PAGE_SIZE) {
						errors.push(`extensions/index.html: expected 1–${PAGE_SIZE} cards, got ${count}`);
					}
					const cardsPath = join(distDir, "extensions", "cards.json");
					if (!existsSync(cardsPath)) {
						errors.push("extensions/cards.json not found in build output");
					} else {
						const cards = JSON.parse(readFileSync(cardsPath, "utf-8"));
						if (!extHtml.includes(`${cards.length} entries`)) {
							errors.push("Extensions count does not match the category search data");
						}
						if (cards.length > PAGE_SIZE) {
							const secondPage = join(distDir, "extensions", "2", "index.html");
							if (!existsSync(secondPage)) {
								errors.push("Second extensions page not found in build output");
							} else {
								// The Starlight category footer must survive numbered routes too.
								const footer =
									readFileSync(secondPage, "utf-8").match(
										/<footer\b[^>]*>[\s\S]*?<\/footer>/,
									)?.[0] ?? "";
								const links = footer.match(/<a\b[^>]*>/g) ?? [];
								for (const [rel, href] of [
									["prev", "/"],
									["next", "/themes"],
								]) {
									if (
										!links.some(
											(link) => link.includes(`href="${href}"`) && link.includes(`rel="${rel}"`),
										)
									) {
										errors.push(`extensions/2/index.html: missing footer ${rel} link to ${href}`);
									}
								}
							}
						}
					}
				}

				// 3. Misc page must exist (new category route)
				const miscPath = join(distDir, "misc", "index.html");
				if (!existsSync(miscPath)) {
					errors.push("misc/index.html not found in build output — new 4-category route missing");
				}

				// 4. Search index must exist and have entries
				const searchPath = join(distDir, "search-index.json");
				if (!existsSync(searchPath)) {
					errors.push("search-index.json not found in build output");
				} else {
					const searchData = JSON.parse(readFileSync(searchPath, "utf-8")) as unknown[];
					if (searchData.length < 100) {
						errors.push(`search-index.json: only ${searchData.length} entries — expected >100`);
					}
				}

				// 5. Old category routes should NOT exist
				for (const oldRoute of ["tools", "providers", "templates"]) {
					const oldPath = join(distDir, oldRoute, "index.html");
					if (existsSync(oldPath)) {
						errors.push(
							`${oldRoute}/index.html exists — old category route should not be generated`,
						);
					}
				}

				if (errors.length > 0) {
					const msg = errors.map((e) => `  ✗ ${e}`).join("\n");
					throw new Error(`Build checks failed:\n${msg}`);
				}

				// biome-ignore lint/suspicious/noConsole: build logging
				console.log("[build-checks] ✓ All post-build checks passed");
			},
		},
	};
}
