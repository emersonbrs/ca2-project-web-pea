const activities = [
	{
		id: 1,
		name: "Emerald Park",
		category: "Outdoors",
		price: 45,
		image: "./images/emeraldPark.jpg",
		description:
			"Ireland's biggest theme park, with rollercoasters, family rides and a zoo — a full day out just north of Dublin.",
		address: "Ashbourne, Co. Meath",
	},
	{
		id: 2,
		name: "Courtlough Shooting Grounds",
		category: "Shooting",
		price: 60,
		image: "./images/courtlough.jpg",
		description:
			"Try clay pigeon shooting with qualified instructors in the open countryside of north County Dublin.",
		address: "Balbriggan, Co. Dublin",
	},
	{
		id: 3,
		name: "Awesome Walls Climbing Centre",
		category: "Indoor",
		price: 20,
		image: "./images/awesomeWalls.jpg",
		description:
			"Huge indoor climbing walls and bouldering areas for beginners and experienced climbers, with gear for hire.",
		address: "Dublin",
	},
	{
		id: 4,
		name: "Lane7",
		category: "Indoor",
		price: 15,
		image: "./images/lane7.jpg",
		description:
			"Bowling lanes, games and drinks under one roof — an easy pick for a group night out.",
		address: "Dublin City Centre",
	},
	{
		id: 5,
		name: "Token",
		category: "Indoor",
		price: 15,
		image: "./images/Token.jpg",
		description:
			"Arcade bar packed with retro video games and pinball machines, plus food and drinks.",
		address: "Smithfield, Dublin 7",
	},
	{
		id: 6,
		name: "Seaside Sauna Session",
		category: "Sauna",
		price: 20,
		image: "./images/sauna.jpg",
		description:
			"Warm up in a wood-fired sauna with a sea view, then cool off with a dip in the Irish Sea.",
		address: "Dublin coast",
	},
];

// parts of the HTML page
const cardsGrid = document.getElementById("cardsGrid");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".cat-btn");
const priceSelect = document.getElementById("priceSelect");
const visibleCount = document.getElementById("visibleCount");
const totalCount = document.getElementById("totalCount");
const resetBtn = document.getElementById("resetFilters");
const emptyState = document.getElementById("emptyState");

// filters
let currentCategory = "All";
let currentSearch = "";
let currentMaxPrice = "all";

// function to show the cards on the screen, list is the array of activities
function renderCards(list) {
	cardsGrid.innerHTML = ""; // clear cards first
	totalCount.textContent = activities.length; // total number of activities
	visibleCount.textContent = list.length; // activities displayed

	if (list.length === 0) {
		emptyState.classList.remove("hidden"); // nothing found message
		return;
	} else {
		emptyState.classList.add("hidden"); // hide nothing found message
	}

	// activities one by one
	list.forEach((item) => {
		const card = document.createElement("article"); // this is one card
		card.className = "activity-card"; // it gets the card styling

		// putting the activity's data inside the text.
		card.innerHTML = `
      <div class="card-image">
        <img src="${item.image}" alt="${item.name}">           <!-- Activity photo -->
        <span class="card-badge">${item.category}</span>      <!-- Small label with the category -->
      </div>
      <div class="card-content">
        <div class="card-header">
          <h3>${item.name}</h3>                                <!-- Activity name -->
        </div>
        <p class="description">${item.description}</p>        <!-- Description text -->
        <div class="card-footer">
          <span class="address">📍 ${item.address}</span>      <!-- Address -->
          <span class="price">~€${item.price} / person</span> <!-- Price per person -->
        </div>
      </div>
    `;

		cardsGrid.appendChild(card); // putting the finished card inside the grid on the page
	});
}

// function of filterActivities
function filterActivities() {
	// keep only the one where we return true
	const filtered = activities.filter((item) => {
		// checking category, it's true if "All" is selected or if category is iqual to the selected one
		const matchCategory =
			currentCategory === "All" || item.category === currentCategory;

		// checkin price, it's true if "all" is selected or if the price is less or equal to the max price
		// Number(currentMaxPrice) turns the text into a number
		const matchPrice =
			currentMaxPrice === "all" || item.price <= Number(currentMaxPrice);

		// checking search text
		const keyword = currentSearch.toLowerCase().trim();
		// True if the keyword appears in the name, OR the description, OR the address.
		// (Everything is lowercase, so "Asian" and "asian" are treated the same.)
		// Tip: an empty keyword "" is found in any text, so an empty search matches everything.
		const matchSearch =
			item.name.toLowerCase().includes(keyword) ||
			item.description.toLowerCase().includes(keyword) ||
			item.address.toLowerCase().includes(keyword);

		// Keep this activity ONLY if it passes ALL 3 checks
		return matchCategory && matchPrice && matchSearch;
	});

	renderCards(filtered); // Draw only the activities that passed the filter
}

// ============================================================
// 6. EVENTS: react when the user clicks, types or chooses something
// ============================================================

// For EACH category button...
categoryButtons.forEach((btn) => {
	// ...listen for a click
	btn.addEventListener("click", () => {
		categoryButtons.forEach((b) => b.classList.remove("active")); // Remove the highlight from all buttons
		btn.classList.add("active"); // Highlight only the button that was clicked
		currentCategory = btn.dataset.category; // Save the category from the button's data-category attribute
		filterActivities(); // Update the cards on screen
	});
});

// When the user types in the search box (runs on every key press)
searchInput.addEventListener("input", (e) => {
	currentSearch = e.target.value; // Save what the user typed
	filterActivities(); // Update the cards on screen
});

// When the user picks a different option in the price dropdown
priceSelect.addEventListener("change", (e) => {
	currentMaxPrice = e.target.value; // Save the chosen max price
	filterActivities(); // Update the cards on screen
});

// When the user clicks the "Reset" button
resetBtn.addEventListener("click", () => {
	// Put the saved filter values back to their starting values
	currentCategory = "All";
	currentSearch = "";
	currentMaxPrice = "all";

	searchInput.value = ""; // Clear the text inside the search box
	priceSelect.value = "all"; // Set the price dropdown back to "all"
	categoryButtons.forEach((b) => b.classList.remove("active")); // Remove the highlight from all category buttons
	document
		.querySelector('.cat-btn[data-category="All"]')
		.classList.add("active"); // Highlight the "All" button again

	filterActivities(); // Update the cards (now showing everything again)
});

// ============================================================
// 7. START: show all activities when the page first loads
// ============================================================
renderCards(activities);
