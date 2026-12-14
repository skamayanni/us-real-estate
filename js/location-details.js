/* =========================================================
   VELORA ESTATES — DESTINATION DETAILS ENGINE
========================================================= */

const DESTINATION_DATA = {

    Scottsdale: {
        state: "Arizona",
        country: "United States",
        eyebrow: "SCOTTSDALE · ARIZONA",
        title: "Discover Scottsdale",
        subtitle: "Desert elegance. Extraordinary architecture. Exceptional living.",
        description: "Discover Scottsdale, Arizona, a destination known for striking desert scenery, distinctive residential communities and remarkable architectural homes. Explore the Velora Estates demonstration collection and discover properties across Scottsdale and its surrounding communities.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90",
        highlights: ["Desert Estates", "Golf Communities", "Contemporary Homes"],
        neighbourhoods: [
            {
                name: "Silverleaf",
                image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85",
                category: "Private Residential Community"
            },
            {
                name: "Desert Mountain",
                image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85",
                category: "Mountain & Desert Living"
            },
            {
                name: "Old Town Scottsdale",
                image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=85",
                category: "Urban Lifestyle"
            },
            {
                name: "Paradise Valley",
                image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=85",
                category: "Luxury Residential Area"
            },
            {
                name: "North Scottsdale",
                image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=85",
                category: "Spacious Desert Homes"
            },
            {
                name: "McCormick Ranch",
                image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85",
                category: "Established Community"
            }
        ]
    },

    Hawaii: {
        state: "Hawaii",
        country: "United States",
        eyebrow: "HAWAII · UNITED STATES",
        title: "Discover Hawaii",
        subtitle: "Island living. Beautiful surroundings. Exceptional homes.",
        description: "Explore distinctive residential opportunities across Hawaii, from coastal homes to island retreats.",
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2000&q=90",
        highlights: ["Island Living", "Oceanfront Homes", "Private Residences"],
        neighbourhoods: [
            { name: "Honolulu", image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=85", category: "Island City Living" },
            { name: "Maui", image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=85", category: "Coastal Living" },
            { name: "Kailua-Kona", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85", category: "Oceanfront Setting" }
        ]
    },

    Colorado: {
        state: "Colorado",
        country: "United States",
        eyebrow: "COLORADO · UNITED STATES",
        title: "Discover Colorado",
        subtitle: "Mountain retreats. Scenic landscapes. Remarkable residences.",
        description: "Explore mountain properties, contemporary homes and distinctive residences across Colorado.",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2000&q=90",
        highlights: ["Mountain Retreats", "Scenic Views", "Private Estates"],
        neighbourhoods: [
            { name: "Aspen", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=85", category: "Mountain Living" },
            { name: "Boulder", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=85", category: "Scenic Residential Area" },
            { name: "Vail", image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=800&q=85", category: "Mountain Retreats" }
        ]
    },

    Texas: {
        state: "Texas",
        country: "United States",
        eyebrow: "TEXAS · UNITED STATES",
        title: "Discover Texas",
        subtitle: "Grand estates. Modern architecture. Distinctive communities.",
        description: "Explore spacious residences, elegant estates and contemporary homes in some of Texas's most recognised communities.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90",
        highlights: ["Grand Estates", "Modern Homes", "Family Living"],
        neighbourhoods: [
            { name: "The Woodlands", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=85", category: "Residential Community" },
            { name: "Southlake", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=85", category: "Luxury Homes" },
            { name: "Austin", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85", category: "Contemporary Living" }
        ]
    },

    Arizona: {
        state: "Arizona",
        country: "United States",
        eyebrow: "ARIZONA · UNITED STATES",
        title: "Discover Arizona",
        subtitle: "Desert landscapes. Distinctive homes. Exceptional living.",
        description: "Explore distinctive homes and desert residences throughout Arizona, including Scottsdale, Paradise Valley and Phoenix.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90",
        highlights: ["Desert Architecture", "Private Estates", "Modern Residences"],
        neighbourhoods: [
            { name: "Scottsdale", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85", category: "Luxury Desert Living" },
            { name: "Paradise Valley", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=85", category: "Residential Estates" },
            { name: "Phoenix", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85", category: "City Living" }
        ]
    },

    California: {
        state: "California",
        country: "United States",
        eyebrow: "CALIFORNIA · UNITED STATES",
        title: "Discover California",
        subtitle: "Coastal residences. Iconic addresses. Modern estates.",
        description: "Explore exceptional residential destinations across California, including Los Angeles, Beverly Hills and Malibu.",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=90",
        highlights: ["Coastal Living", "Prestigious Addresses", "Modern Architecture"],
        neighbourhoods: [
            { name: "Beverly Hills", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=85", category: "Prestigious Residential Area" },
            { name: "Malibu", image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=85", category: "Coastal Living" },
            { name: "Los Angeles", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85", category: "City Residences" }
        ]
    },

    Florida: {
        state: "Florida",
        country: "United States",
        eyebrow: "FLORIDA · UNITED STATES",
        title: "Discover Florida",
        subtitle: "Waterfront living. Beautiful estates. Coastal elegance.",
        description: "Discover waterfront homes, coastal residences and distinctive properties across Florida.",
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2000&q=90",
        highlights: ["Waterfront Homes", "Beachside Living", "Private Estates"],
        neighbourhoods: [
            { name: "Miami", image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=85", category: "Coastal City Living" },
            { name: "Naples", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=85", category: "Waterfront Living" },
            { name: "Palm Beach", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85", category: "Elegant Residences" }
        ]
    },

    Virginia: {
        state: "Virginia",
        country: "United States",
        eyebrow: "VIRGINIA · UNITED STATES",
        title: "Discover Virginia",
        subtitle: "Elegant residences. Historic character. Beautiful surroundings.",
        description: "Explore distinguished homes and peaceful residential settings throughout Virginia.",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2000&q=90",
        highlights: ["Country Estates", "Elegant Homes", "Private Living"],
        neighbourhoods: [
            { name: "McLean", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=85", category: "Residential Estates" },
            { name: "Great Falls", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=85", category: "Countryside Living" },
            { name: "Alexandria", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85", category: "Distinctive Homes" }
        ]
    },

    Tennessee: {
        state: "Tennessee",
        country: "United States",
        eyebrow: "TENNESSEE · UNITED STATES",
        title: "Discover Tennessee",
        subtitle: "Beautiful estates. Spacious homes. Refined countryside living.",
        description: "Explore residential destinations across Tennessee, from Nashville to Franklin and Brentwood.",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=2000&q=90",
        highlights: ["Country Living", "Luxury Homes", "Spacious Estates"],
        neighbourhoods: [
            { name: "Nashville", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=85", category: "City Residences" },
            { name: "Franklin", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=85", category: "Countryside Living" },
            { name: "Brentwood", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85", category: "Residential Estates" }
        ]
    }

};


/* =========================================================
   DESTINATION HELPERS
========================================================= */

const destinationParams = new URLSearchParams(window.location.search);

const requestedLocation =
    destinationParams.get("location") || "Scottsdale";

function findDestination(location) {

    const requested = location.toLowerCase();

    return Object.entries(DESTINATION_DATA).find(([name, data]) => {

        return (
            name.toLowerCase() === requested ||
            data.state.toLowerCase() === requested
        );

    });

}


/* =========================================================
   DESTINATION PROPERTY DATA
========================================================= */

function getDestinationProperties(destinationName, destination) {

    if (
        typeof VELORA_PROPERTIES === "undefined" ||
        !Array.isArray(VELORA_PROPERTIES)
    ) {
        return [];
    }

    const searchName = destinationName.toLowerCase();
    const searchState = destination.state.toLowerCase();

    return VELORA_PROPERTIES.filter(property => {

        const propertyLocation = String(property.location || "").toLowerCase();
        const propertyState = String(property.state || "").toLowerCase();

        if (searchName === "scottsdale") {
            return propertyLocation.includes("scottsdale");
        }

        if (searchName === "arizona") {
            return propertyState === "arizona";
        }

        return propertyState === searchState;

    });

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatDestinationPrice(price) {

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0
    }).format(Number(price) || 0);

}


/* =========================================================
   RENDER DESTINATION INFORMATION
========================================================= */

function renderDestination(destinationName, destination) {

    document.title =
        `${destinationName} Luxury Properties | Velora Estates`;

    document.getElementById("destinationTitle").textContent =
        destination.title;

    document.getElementById("destinationSubtitle").textContent =
        destination.subtitle;

    document.getElementById("destinationEyebrow").textContent =
        destination.eyebrow;

    document.getElementById("destinationIntroTitle").textContent =
        `A Remarkable Place to Call Home in ${destinationName}`;

    document.getElementById("destinationDescription").textContent =
        destination.description;

    document.getElementById("breadcrumbLocation").textContent =
        destinationName;

    document.getElementById("destinationHeroImage").style.backgroundImage =
        `url("${destination.image}")`;

    const highlights = document.getElementById("destinationHighlights");

    highlights.innerHTML = destination.highlights.map(item => `
        <div>
            <i class="fas fa-check-circle"></i>
            <span>${item}</span>
        </div>
    `).join("");

}


/* =========================================================
   RENDER NEIGHBOURHOODS
========================================================= */

function renderNeighbourhoods(destination) {

    const grid = document.getElementById("neighbourhoodGrid");

    if (!grid) return;

    grid.innerHTML = destination.neighbourhoods.map(place => `

        <article class="neighbourhood-card">

            <img
                src="${place.image}"
                alt="${place.name}"
                loading="lazy"
            >

            <div class="neighbourhood-card-overlay"></div>

            <div class="neighbourhood-card-content">

                <span>${place.category}</span>

                <h3>${place.name}</h3>

            </div>

        </article>

    `).join("");

}


/* =========================================================
   RENDER DESTINATION PROPERTY CARDS
========================================================= */

function createDestinationPropertyCard(property) {

    const status = String(property.status || "Available").toLowerCase();

    const statusClass = status
        .replace(/\s+/g, "-");

    return `

        <article class="destination-property-card">

            <div class="destination-property-image">

                <img
                    src="${property.image}"
                    alt="${property.name}"
                    loading="lazy"
                >

                <span class="destination-property-status ${statusClass}">
                    ${property.status || "Available"}
                </span>

            </div>

            <div class="destination-property-content">

                <span class="destination-property-reference">
                    ${property.reference || "VELORA COLLECTION"}
                </span>

                <h3>${property.name}</h3>

                <p class="destination-property-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${property.location}, ${property.state}
                </p>

                <div class="destination-property-price">
                    ${formatDestinationPrice(property.price)}
                </div>

                <div class="destination-property-specs">

                    <span>
                        <i class="fas fa-bed"></i>
                        ${property.bedrooms || 0} Beds
                    </span>

                    <span>
                        <i class="fas fa-bath"></i>
                        ${property.bathrooms || 0} Baths
                    </span>

                    <span>
                        <i class="fas fa-ruler-combined"></i>
                        ${Number(property.area || 0).toLocaleString("en-US")} sq ft
                    </span>

                </div>

                <a href="property-details.html?id=${property.id}"
                    class="destination-property-link">

                    View Property Details

                    <i class="fas fa-arrow-right"></i>

                </a>

            </div>

        </article>

    `;

}


function renderDestinationProperties(properties) {

    const grid = document.getElementById("destinationPropertyGrid");
    const count = document.getElementById("destinationPropertyCount");
    const noProperties = document.getElementById("destinationNoProperties");

    if (!grid) return;

    if (count) {
        count.textContent =
            `${properties.length} ${properties.length === 1 ? "Property" : "Properties"}`;
    }

    if (properties.length === 0) {

        grid.innerHTML = "";

        if (noProperties) {
            noProperties.style.display = "block";
        }

        return;
    }

    if (noProperties) {
        noProperties.style.display = "none";
    }

    grid.innerHTML = properties
        .map(createDestinationPropertyCard)
        .join("");

}


/* =========================================================
   VIEW ALL DESTINATION PROPERTIES
========================================================= */

function setupDestinationCatalogueLink(destinationName) {

    const link = document.getElementById("viewAllDestinationProperties");

    if (!link) return;

    link.href =
        `properties.html?location=${encodeURIComponent(destinationName)}`;

}


/* =========================================================
   INITIALISE DESTINATION PAGE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const destinationEntry = findDestination(requestedLocation);

    if (!destinationEntry) {

        document.getElementById("destinationTitle").textContent =
            "Destination Not Found";

        document.getElementById("destinationSubtitle").textContent =
            "Please explore our available destinations.";

        return;

    }

    const [destinationName, destination] = destinationEntry;

    renderDestination(destinationName, destination);

    renderNeighbourhoods(destination);

    const properties = getDestinationProperties(
        destinationName,
        destination
    );

    renderDestinationProperties(properties);

    setupDestinationCatalogueLink(destinationName);

});