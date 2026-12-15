/* =========================================================
   VELORA ESTATES — USA LOCATION DIRECTORY
   Demonstration destination information
========================================================= */

const VELORA_LOCATIONS = [

    {
        id: 1,
        state: "Hawaii",
        name: "Hawaii",
        category: "coastal",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
        description: "Discover exceptional island living, oceanfront estates and beautiful private residences across Hawaii.",
        cities: ["Honolulu", "Maui", "Kailua-Kona", "Kauai", "Lahaina"],
        tags: ["Island Living", "Oceanfront", "Luxury Estates"]
    },

    {
        id: 2,
        state: "Colorado",
        name: "Colorado",
        category: "mountain",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
        description: "Explore spectacular mountain retreats, contemporary residences and luxury homes surrounded by natural beauty.",
        cities: ["Aspen", "Boulder", "Denver", "Vail", "Telluride", "Breckenridge", "Colorado Springs"],
        tags: ["Mountain Retreats", "Scenic Views", "Private Estates"]
    },

    {
        id: 3,
        state: "Texas",
        name: "Texas",
        category: "city",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
        description: "From grand family estates to modern architectural homes, discover outstanding properties throughout Texas.",
        cities: ["The Woodlands", "Southlake", "Westlake", "Austin", "Dallas", "Houston", "Fort Worth", "Highland Park", "Plano", "Frisco", "San Antonio"],
        tags: ["Grand Estates", "Modern Homes", "Family Living"]
    },

    {
        id: 4,
        state: "Arizona",
        name: "Arizona",
        category: "desert",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
        description: "Experience remarkable desert architecture, private luxury residences and beautiful properties in Arizona.",
        cities: ["Scottsdale", "Paradise Valley", "Phoenix", "Carefree"],
        tags: ["Desert Estates", "Golf Communities", "Contemporary Homes"]
    },

    {
        id: 5,
        state: "California",
        name: "California",
        category: "coastal",
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85",
        description: "Discover prestigious California addresses, impressive coastal homes and exceptional contemporary estates.",
        cities: ["Los Angeles", "Beverly Hills", "Malibu", "Bel Air", "Santa Monica", "Newport Beach"],
        tags: ["Coastal Living", "Prestigious Addresses", "Modern Architecture"]
    },

    {
        id: 6,
        state: "Florida",
        name: "Florida",
        category: "coastal",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
        description: "Explore elegant waterfront homes, tropical estates and beautiful residences across Florida.",
        cities: ["Miami", "Naples", "Palm Beach", "Boca Raton", "Tampa", "Orlando"],
        tags: ["Waterfront Homes", "Beachside Living", "Private Estates"]
    },

    {
        id: 7,
        state: "Virginia",
        name: "Virginia",
        category: "countryside",
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
        description: "Find distinguished residences, peaceful countryside properties and elegant homes in Virginia.",
        cities: ["McLean", "Great Falls", "Arlington", "Alexandria", "Charlottesville", "Richmond"],
        tags: ["Country Estates", "Elegant Homes", "Private Living"]
    },

    {
        id: 8,
        state: "Tennessee",
        name: "Tennessee",
        category: "countryside",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
        description: "Explore beautiful estates, spacious family homes and refined countryside living throughout Tennessee.",
        cities: ["Nashville", "Franklin", "Brentwood", "Chattanooga", "Memphis", "Knoxville"],
        tags: ["Country Living", "Luxury Homes", "Spacious Estates"]
    }

];


/* =========================================================
   PROPERTY COUNT
========================================================= */

function getLocationPropertyCount(state) {

    if (
        typeof VELORA_PROPERTIES === "undefined" ||
        !Array.isArray(VELORA_PROPERTIES)
    ) {
        return 0;
    }

    return VELORA_PROPERTIES.filter(property =>
        String(property.state || "").toLowerCase() ===
        String(state).toLowerCase()
    ).length;

}


/* =========================================================
   LOCATION CARD GENERATOR
========================================================= */

function createLocationCard(location) {

    const propertyCount = getLocationPropertyCount(location.state);

    const destinationUrl =
        `location-details.html?location=${encodeURIComponent(location.name)}`;

    const cityTags = location.cities
        .slice(0, 4)
        .map(city => `<span>${city}</span>`)
        .join("");

    const extraCities = location.cities.length > 4
        ? `<span class="more-cities">+${location.cities.length - 4} more</span>`
        : "";

    return `
        <article
            class="location-card"
            data-destination-url="${destinationUrl}"
            tabindex="0"
            role="link"
            aria-label="Explore ${location.name}"
        >

            <a
                href="${destinationUrl}"
                class="location-card-image"
                aria-label="Explore properties in ${location.name}"
            >

                <img
                    src="${location.image}"
                    alt="Properties and scenery in ${location.name}"
                    loading="lazy"
                >

                <div class="location-image-overlay"></div>

                <span class="location-property-count">
                    ${propertyCount} Catalogue Listings
                </span>

                <span class="location-explore">
                    Explore Location
                    <i class="fas fa-arrow-right"></i>
                </span>

            </a>

            <div class="location-card-content">

                <span class="location-card-category">
                    ${location.category}
                </span>

                <h3>${location.name}</h3>

                <p>${location.description}</p>

                <div class="location-city-tags">
                    ${cityTags}
                    ${extraCities}
                </div>

                <div class="location-card-footer">

                    <span>
                        <i class="fas fa-map-marker-alt"></i>
                        United States
                    </span>

                    <a href="${destinationUrl}">
                        View Properties
                        <i class="fas fa-arrow-right"></i>
                    </a>

                </div>

            </div>

        </article>
    `;

}


/* =========================================================
   RENDER LOCATIONS
========================================================= */

const locationsGrid = document.getElementById("locationsGrid");
const locationEmpty = document.getElementById("locationEmpty");

function renderLocations(locations = VELORA_LOCATIONS) {

    if (!locationsGrid) {
        console.error("Location grid element #locationsGrid was not found.");
        return;
    }

    if (locations.length === 0) {

        locationsGrid.innerHTML = "";

        if (locationEmpty) {
            locationEmpty.style.display = "block";
        }

        return;
    }

    if (locationEmpty) {
        locationEmpty.style.display = "none";
    }

    locationsGrid.innerHTML = locations
        .map(location => createLocationCard(location))
        .join("");

}


/* =========================================================
   MAKE THE ENTIRE CARD CLICKABLE
========================================================= */

if (locationsGrid) {

    locationsGrid.addEventListener("click", event => {

        const card = event.target.closest(".location-card");

        if (!card) return;

        // Allow normal links to work normally.
        if (event.target.closest("a")) return;

        const destinationUrl = card.dataset.destinationUrl;

        if (destinationUrl) {
            window.location.href = destinationUrl;
        }

    });

    locationsGrid.addEventListener("keydown", event => {

        const card = event.target.closest(".location-card");

        if (!card || event.target.closest("a")) return;

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            const destinationUrl = card.dataset.destinationUrl;

            if (destinationUrl) {
                window.location.href = destinationUrl;
            }

        }

    });

}


/* =========================================================
   LOCATION SEARCH
========================================================= */

const locationSearch = document.getElementById("locationSearch");
const locationSearchBtn = document.getElementById("locationSearchBtn");

function searchLocations() {

    if (!locationSearch) return;

    const searchTerm = locationSearch.value
        .trim()
        .toLowerCase();

    const filteredLocations = VELORA_LOCATIONS.filter(location => {

        const searchableContent = [
            location.name,
            location.state,
            location.description,
            ...location.cities,
            ...location.tags
        ].join(" ").toLowerCase();

        return searchableContent.includes(searchTerm);

    });

    applyLocationCategoryToResults(filteredLocations);

}

if (locationSearchBtn) {
    locationSearchBtn.addEventListener("click", searchLocations);
}

if (locationSearch) {

    locationSearch.addEventListener("input", searchLocations);

    locationSearch.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            event.preventDefault();
            searchLocations();
        }

    });

}


/* =========================================================
   CATEGORY FILTERS
========================================================= */

const locationFilterButtons = document.querySelectorAll(".location-filter");

let activeLocationCategory = "all";

locationFilterButtons.forEach(button => {

    button.addEventListener("click", () => {

        locationFilterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        activeLocationCategory = button.dataset.filter || "all";

        applyLocationFilters();

    });

});


/* =========================================================
   COMBINE SEARCH AND CATEGORY FILTERS
========================================================= */

function applyLocationCategoryToResults(locations) {

    const filteredLocations = locations.filter(location => {

        return (
            activeLocationCategory === "all" ||
            location.category === activeLocationCategory
        );

    });

    renderLocations(filteredLocations);

}


function applyLocationFilters() {

    const searchTerm = locationSearch
        ? locationSearch.value.trim().toLowerCase()
        : "";

    const filteredLocations = VELORA_LOCATIONS.filter(location => {

        const matchesCategory =
            activeLocationCategory === "all" ||
            location.category === activeLocationCategory;

        const searchableContent = [
            location.name,
            location.state,
            location.description,
            ...location.cities,
            ...location.tags
        ].join(" ").toLowerCase();

        const matchesSearch = searchableContent.includes(searchTerm);

        return matchesCategory && matchesSearch;

    });

    renderLocations(filteredLocations);

}


/* =========================================================
   RESET LOCATION FILTERS
========================================================= */

const resetLocations = document.getElementById("resetLocations");

if (resetLocations) {

    resetLocations.addEventListener("click", () => {

        if (locationSearch) {
            locationSearch.value = "";
        }

        activeLocationCategory = "all";

        locationFilterButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );

        });

        renderLocations();

    });

}


/* =========================================================
   LOCATION ENQUIRY FORM
========================================================= */

const locationEnquiryForm = document.getElementById("locationEnquiryForm");
const locationFormMessage = document.getElementById("locationFormMessage");

if (locationEnquiryForm) {

    locationEnquiryForm.addEventListener("submit", event => {

        event.preventDefault();

        const formData = new FormData(locationEnquiryForm);

        const enquiry = {

            id: Date.now(),

            name: formData.get("name"),
            email: formData.get("email"),
            preferredLocation: formData.get("preferredLocation"),
            interest: formData.get("interest"),
            message: formData.get("message"),

            submittedAt: new Date().toISOString(),

            status: "Demo enquiry"

        };

        try {

            const existingEnquiries = JSON.parse(
                localStorage.getItem("velora_location_enquiries") || "[]"
            );

            existingEnquiries.push(enquiry);

            localStorage.setItem(
                "velora_location_enquiries",
                JSON.stringify(existingEnquiries)
            );

            if (locationFormMessage) {

                locationFormMessage.textContent =
                    "Thank you. Your demonstration enquiry has been recorded in this browser.";

                locationFormMessage.style.display = "block";

            }

            locationEnquiryForm.reset();

        } catch (error) {

            console.error("Unable to save location enquiry:", error);

            if (locationFormMessage) {

                locationFormMessage.textContent =
                    "We could not save your enquiry. Please try again.";

                locationFormMessage.style.display = "block";

            }

        }

    });

}


/* =========================================================
   INITIALISE LOCATION DIRECTORY
========================================================= */

renderLocations();