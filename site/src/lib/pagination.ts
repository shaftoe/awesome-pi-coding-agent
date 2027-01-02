import { PAGE_SIZE } from "./category-filter";

// Keep matching and ranking independent of the number of cards mounted in the DOM.
export function paginateResults<T>(
	matches: T[],
	nav: HTMLElement,
	results: HTMLElement,
	render: (page: T[]) => void,
) {
	function button(label: string, target: number) {
		const control = document.createElement("button");
		control.type = "button";
		control.textContent = label;
		control.onclick = () => {
			show(target);
			// The pager is rebuilt by show(), so move focus to the new results
			// and align their top rather than jumping back to the search input.
			results.focus({ preventScroll: true });
			results.scrollIntoView({ block: "start", inline: "nearest" });
		};
		return control;
	}

	function show(page: number) {
		const start = page * PAGE_SIZE;
		render(matches.slice(start, start + PAGE_SIZE));
		nav.replaceChildren();
		if (matches.length <= PAGE_SIZE) return;
		if (page > 0) nav.append(button("← Previous", page - 1));
		nav.append(`Page ${page + 1} of ${Math.ceil(matches.length / PAGE_SIZE)}`);
		if (start + PAGE_SIZE < matches.length) nav.append(button("Next →", page + 1));
	}

	show(0);
}
