// array of restaurants
const restaurants = [
	{
		id: 1,
		name: "Las Tapas de Lola",
		category: "Spanish",
		price: 60,
		image: "./images/Las Tapas de Lola.jpg",
		description:
			"Vibrant and authentic Spanish tapas right in the heart of Dublin's Wexford Street.",
		address: "Wexford St, Dublin 2",
		rating: 4.6,
	},
	{
		id: 2,
		name: "Kopitiam",
		category: "Asian",
		price: 30,
		image: "./images/Kopitiam.jpg",
		description:
			"Casual Southeast Asian eatery in Dublin city centre serving authentic Hainanese chicken rice, Malaysian curries, and vibrant street food.",
		address: "53 Capel St, North City, Dublin 1",
		rating: 4.4,
	},
	{
		id: 3,
		name: "Zakura - Japanese Tapas (Japas & Sake Bar)",
		category: "Asian",
		price: 30,
		image: "./images/Zakura.jpg",
		description:
			"Cozy Japanese tapas and sake bar in Dublin 2 offering small sharing plates, sushi, and grilled skewers.",
		address: "17A Baggot Street Lower, Dublin 2",
		rating: 4.8,
	},
	{
		id: 4,
		name: "Charming Noodles",
		category: "Asian",
		price: 20,
		image: "./images/charmingNoodle.jpg",
		description:
			"Relaxed and cosy Chinese restaurant on Parnell Street serving authentic hand-pulled noodle dishes, noodle soups, and stir-fries.",
		address: "105 Parnell St, Rotunda, Dublin 1",
		rating: 4.5,
	},
	{
		id: 5,
		name: "King Skewer",
		category: "Asian",
		price: 25,
		image: "./images/kingSkewer.jpg",
		description:
			"Late-night Chinese barbecue restaurant on Cathedral Street in Dublin 1 specializing in authentic grilled skewers, spicy snacks, and street food.",
		address: "8 Cathedral St, North City, Dublin 1",
		rating: 4.3,
	},
	{
		id: 6,
		name: "The Ribs - Brazilian Steakhouse & Breakfast",
		category: "Brazilian",
		price: 35,
		image: "./images/The Ribs Gaucho BBQ.jpg",
		description:
			"Popular Brazilian steakhouse and barbecue restaurant in Dublin 1 offering succulent grilled meats, hearty breakfasts, and authentic South American flavours.",
		address: "7 Millennium Walkway, North City, Dublin 1",
		rating: 4.8,
	},
	{
		id: 7,
		name: "The Brass Monkey Restaurant and Wine Bar",
		category: "Irish",
		price: 35,
		image: "./images/The Brass Monkey.jpg",
		description:
			"Quaint harbourside European tapas and wine bar in Howth serving fresh-caught seafood and locally sourced meat dishes with scenic views.",
		address: "12 W Pier, Howth, Dublin 13",
		rating: 4.4,
	},
	{
		id: 8,
		name: "Butler & Barry",
		category: "Irish",
		price: 35,
		image: "./images/Butler Barry.jpg",
		description:
			"Scenic seafront gastropub and restaurant in Bray serving classic European dishes, fresh seafood, and signature drinks with panoramic coastal views.",
		address: "Strand Rd, Bray, Co. Wicklow",
		rating: 4.4,
	},
	{
		id: 9,
		name: "Shaking Lab",
		category: "Dessert",
		price: 15,
		image: "./images/shakingLab.jpg",
		description:
			"Trendy bubble tea and Asian specialty drink shop on Dawson Street in Dublin serving creative milk teas, fruit teas, and desserts.",
		address: "No 14, Royal Hibernian Way, Dawson St, Dublin 2",
		rating: 4.7,
	},
	{
		id: 10,
		name: "Dolce Sicily",
		category: "Dessert",
		price: 25,
		image: "./images/dolceSicily.jpg",
		description:
			"Cheery Sicilian cafe and restaurant in Dublin 2 serving authentic Italian pastas, traditional pastries, desserts, and casual breakfast options.",
		address: "20 Anne St S, Dublin 2",
		rating: 4.3,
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

// function to show the cards on the screen, list is the array of restaurants
function renderCards(list) {
	cardsGrid.innerHTML = ""; // clear cards first
	totalCount.textContent = restaurants.length; // total number of restaurants
	visibleCount.textContent = list.length; // restaurants displayed

	if (list.length === 0) {
		emptyState.classList.remove("hidden"); // nothing found message
		return;
	} else {
		emptyState.classList.add("hidden"); // hide nothing found message
	}

	// restaurants one by one
	list.forEach((item) => {
		const card = document.createElement("article"); // this is one card
		card.className = "restaurant-card"; // it gets the card styling

		// putting the restaurant's data inside the text.
		card.innerHTML = `
      <div class="card-image">
        <img src="${item.image}" alt="${item.name}">           <!-- restaurant photo -->
        <span class="card-badge">${item.category}</span>      <!-- category -->
      </div>
      <div class="card-content">
        <div class="card-header">
          <h3>${item.name}</h3>                                <!-- restaurant name -->
          <span class="rating">⭐ ${item.rating}</span>        <!-- star rating -->
        </div>
        <p class="description">${item.description}</p>        <!-- description text -->
        <div class="card-footer">
          <span class="address">📍 ${item.address}</span>      <!-- address -->
          <span class="price">~€${item.price} / person</span> <!-- price per person -->
        </div>
      </div>
    `;

		cardsGrid.appendChild(card); // putting the finished card inside the grid on the page
	});
}

// function of filterRestaurants
function filterRestaurants() {
	// keep only the one where we return true
	const filtered = restaurants.filter((item) => {
		// checking category, it's true if "All" is selected or if category is iqual to the selected one
		const matchCategory =
			currentCategory === "All" || item.category === currentCategory;

		// checkin price, it's true if "all" is selected or if the price is less or equal to the max price
		// number(currentMaxPrice) turns the text into a number
		const matchPrice =
			currentMaxPrice === "all" || item.price <= Number(currentMaxPrice);

		// checking search text
		const keyword = currentSearch.toLowerCase().trim();
		// look in the name, description and address (all lowercase)
		const matchSearch =
			item.name.toLowerCase().includes(keyword) ||
			item.description.toLowerCase().includes(keyword) ||
			item.address.toLowerCase().includes(keyword);

		// only keep if all 3 are true
		return matchCategory && matchPrice && matchSearch;
	});

	renderCards(filtered); // show the filtered ones
}

// events

// category buttons
categoryButtons.forEach((btn) => {
	// when click
	btn.addEventListener("click", () => {
		categoryButtons.forEach((b) => b.classList.remove("active")); // remove active from all
		btn.classList.add("active"); // add active to the clicked one
		currentCategory = btn.dataset.category; // save the category
		filterRestaurants(); // update the cards
	});
});

// search box
searchInput.addEventListener("input", (e) => {
	currentSearch = e.target.value; // save the text
	filterRestaurants(); // update the cards
});

// price dropdown
priceSelect.addEventListener("change", (e) => {
	currentMaxPrice = e.target.value; // save the price
	filterRestaurants(); // update the cards
});

// reset button
resetBtn.addEventListener("click", () => {
	// back to the start values
	currentCategory = "All";
	currentSearch = "";
	currentMaxPrice = "all";

	searchInput.value = ""; // clear search
	priceSelect.value = "all"; // price back to all
	categoryButtons.forEach((b) => b.classList.remove("active")); // remove active
	document
		.querySelector('.cat-btn[data-category="All"]')
		.classList.add("active"); // all active again

	filterRestaurants(); // update the cards
});

// show everything when the page loads
renderCards(restaurants);
