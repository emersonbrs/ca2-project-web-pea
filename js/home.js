// PEA homepage – location picker
(function () {
	"use strict";

	var STORAGE_KEY = "pea-area";
	var menu = document.getElementById("locationMenu");
	var valueEl = document.getElementById("locationValue");
	var cards = document.querySelectorAll(".pea-card[data-page]");
	var items = menu.querySelectorAll(".dropdown-item");

	function setArea(area, save) {
		valueEl.textContent = area;

		items.forEach(function (item) {
			var isActive = item.dataset.area === area;
			item.classList.toggle("active", isActive);
			if (isActive) {
				item.setAttribute("aria-current", "true");
			} else {
				item.removeAttribute("aria-current");
			}
		});

		// Pass the chosen city on to the Food / Hangout / Activities pages
		cards.forEach(function (card) {
			card.href = card.dataset.page + "?area=" + encodeURIComponent(area);
		});

		if (save) {
			try {
				localStorage.setItem(STORAGE_KEY, area);
			} catch (e) {
				/* storage unavailable */
			}
		}
	}

	menu.addEventListener("click", function (e) {
		var item = e.target.closest(".dropdown-item");
		if (item) {
			setArea(item.dataset.area, true);
		}
	});

	// Restore the last choice, if it is still a valid option.
	// Otherwise fall back to whichever item is marked "active" in the HTML.
	var saved = null;
	try {
		saved = localStorage.getItem(STORAGE_KEY);
	} catch (e) {
		/* ignore */
	}
	var valid = Array.prototype.some.call(items, function (i) {
		return i.dataset.area === saved;
	});
	var defaultItem = menu.querySelector(".dropdown-item.active") || items[0];
	setArea(valid ? saved : defaultItem.dataset.area, false);
})();
