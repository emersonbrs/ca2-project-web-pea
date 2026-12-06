document.addEventListener("DOMContentLoaded", () => {
	initPlaceFilters();
});

// filters
function initPlaceFilters() {
	const buttons = document.querySelectorAll(".cat-btn");
	const places = document.querySelectorAll(".place");
	const searchInput = document.getElementById("searchInput");
	const visibleCount = document.getElementById("visibleCount");
	const totalCount = document.getElementById("totalCount");
	const resetBtn = document.getElementById("resetFilters");
	const emptyState = document.getElementById("emptyState");

	// stop if the page doesnt have them
	if (!buttons.length || !places.length) return;

	// get the categories from the buttons
	const validCategories = [...buttons].map((button) => button.dataset.category);

	// name in the url, like hangout.html?filter=Free
	const urlParamName = "filter";

	let selectedCategory = "All";
	let currentSearch = "";

	// get the tags of the card
	function getTags(place) {
		return [...place.querySelectorAll(".tags li")].map((li) =>
			li.textContent.trim(),
		);
	}

	function applyUrlParamToFilter() {
		const value = new URLSearchParams(window.location.search).get(urlParamName);

		// only if the category exists
		if (validCategories.includes(value)) {
			selectedCategory = value;
		}
	}

	function updateUrlFromFilter() {
		const url = new URL(window.location.href);

		if (selectedCategory === "All") {
			url.searchParams.delete(urlParamName); // all is default
		} else {
			url.searchParams.set(urlParamName, selectedCategory);
		}

		// change the url, try catch because it can give error opening the file local
		try {
			history.replaceState(null, "", url);
		} catch {
			// nothing, filter still works
		}
	}

	// show or hide the places
	function filterPlaces() {
		const keyword = currentSearch.toLowerCase().trim();
		let shown = 0;

		places.forEach((place) => {
			const matchCategory =
				selectedCategory === "All" || getTags(place).includes(selectedCategory);
			// empty search shows everything
			const matchSearch = place.textContent.toLowerCase().includes(keyword);
			const visible = matchCategory && matchSearch;

			// hide the card
			place.hidden = !visible;
			if (visible) shown++;
		});

		buttons.forEach((button) => {
			button.classList.toggle(
				"active",
				button.dataset.category === selectedCategory,
			);
		});

		visibleCount.textContent = shown;
		totalCount.textContent = places.length;
		emptyState.classList.toggle("hidden", shown > 0);
	}

	// get filter from url
	applyUrlParamToFilter();
	filterPlaces();

	buttons.forEach((button) => {
		button.addEventListener("click", () => {
			selectedCategory = button.dataset.category;
			filterPlaces(); // update
			updateUrlFromFilter(); // update url
		});
	});

	// search box
	searchInput.addEventListener("input", (e) => {
		currentSearch = e.target.value;
		filterPlaces();
	});

	resetBtn.addEventListener("click", () => {
		selectedCategory = "All";
		currentSearch = "";
		searchInput.value = "";
		filterPlaces();
		updateUrlFromFilter();
	});
}
