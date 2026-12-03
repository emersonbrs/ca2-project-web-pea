// PEA – Hangout page
// This file adds the place filters.

document.addEventListener("DOMContentLoaded", () => {
  initPlaceFilters();
});

// ==========================================
// Filters: category buttons + search box (same controls as Food / Activities)
// ==========================================
function initPlaceFilters() {
  const buttons = document.querySelectorAll(".cat-btn");
  const places = document.querySelectorAll(".place");
  const searchInput = document.getElementById("searchInput");
  const visibleCount = document.getElementById("visibleCount");
  const totalCount = document.getElementById("totalCount");
  const resetBtn = document.getElementById("resetFilters");
  const emptyState = document.getElementById("emptyState");

  // Exit early if these elements don't exist on the current page
  if (!buttons.length || !places.length) return;

  // The category names come straight from the buttons' data-category values
  const validCategories = [...buttons].map(button => button.dataset.category);

  // Name of the URL parameter that stores the chosen category, e.g. hangout.html?filter=Free
  const urlParamName = "filter";

  let selectedCategory = "All";
  let currentSearch = "";

  // Read the tag names (e.g. "Outdoors", "Free") from a place card
  function getTags(place) {
    return [...place.querySelectorAll(".tags li")].map(li => li.textContent.trim());
  }

  function applyUrlParamToFilter() {
    const value = new URLSearchParams(window.location.search).get(urlParamName);

    // Only apply the value if it matches a real category button
    if (validCategories.includes(value)) {
      selectedCategory = value;
    }
  }

  function updateUrlFromFilter() {
    const url = new URL(window.location.href);

    if (selectedCategory === "All") {
      url.searchParams.delete(urlParamName); // "All" is the default
    } else {
      url.searchParams.set(urlParamName, selectedCategory);
    }

    // replaceState changes the address bar without adding a history entry.
    // Wrapped in try/catch because some browsers block it when a page is opened as a local file.
    try {
      history.replaceState(null, "", url);
    } catch {
      // Ignore: the filter still works, the address bar just doesn't update
    }
  }

  // Show or hide places based on the category and search text, then update buttons and counts
  function filterPlaces() {
    const keyword = currentSearch.toLowerCase().trim();
    let shown = 0;

    places.forEach(place => {
      const matchCategory =
        selectedCategory === "All" || getTags(place).includes(selectedCategory);
      // An empty keyword "" is found in any text, so an empty search matches everything
      const matchSearch = place.textContent.toLowerCase().includes(keyword);
      const visible = matchCategory && matchSearch;

      // Each .place is a Bootstrap column, so hiding it lets the grid close the gap
      place.hidden = !visible;
      if (visible) shown++;
    });

    buttons.forEach(button => {
      button.classList.toggle("active", button.dataset.category === selectedCategory);
    });

    visibleCount.textContent = shown;
    totalCount.textContent = places.length;
    emptyState.classList.toggle("hidden", shown > 0);
  }

  // URL -> filter (runs once on load)
  applyUrlParamToFilter();
  filterPlaces();

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;
      filterPlaces();        // update the list
      updateUrlFromFilter(); // keep the address bar in sync
    });
  });

  // Runs on every key press in the search box
  searchInput.addEventListener("input", e => {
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
