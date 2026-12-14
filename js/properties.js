


// =============================================
// CURRENCY FORMATTER
// =============================================

function formatPropertyPrice(price) {

    return new Intl.NumberFormat("en-US", {

        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0

    }).format(price);

}



// =============================================
// FAVOURITES
// =============================================

function getPropertyFavourites() {

    try {

        return JSON.parse(
            localStorage.getItem("velora_favourites") || "[]"
        );

    } catch (error) {

        return [];

    }

}


function togglePropertyFavourite(id) {

    let favourites = getPropertyFavourites();

    const propertyId = String(id);

    if (favourites.includes(propertyId)) {

        favourites = favourites.filter(
            item => item !== propertyId
        );

    } else {

        favourites.push(propertyId);

    }

    localStorage.setItem(
        "velora_favourites",
        JSON.stringify(favourites)
    );

    renderProperties();

}



// =============================================
// PROPERTY CARD GENERATOR
// =============================================

function createPropertyCard(property) {

    const favourites = getPropertyFavourites();

    const isFavourite = favourites.includes(
        String(property.id)
    );

    let statusClass = "available";

    if (property.status === "Under Contract") {

        statusClass = "under-contract";

    }

    if (property.status === "Sold") {

        statusClass = "sold";

    }


    return `

        <article class="property-card">

            <div class="property-image">

                <img
                    src="${property.image}"
                    alt="${property.name}"
                    loading="lazy"
                >

                <span class="property-status ${statusClass}">
                    ${property.status.toUpperCase()}
                </span>


                <button
                    class="favorite-btn ${isFavourite ? "active" : ""}"
                    onclick="togglePropertyFavourite(${property.id})"
                    aria-label="Save ${property.name}"
                    type="button"
                >

                    <i class="${isFavourite ? "fas" : "far"} fa-heart"></i>

                </button>

            </div>



            <div class="property-info">


                <span class="property-location">

                    <i class="fas fa-location-dot"></i>

                    ${property.location}, ${property.state}

                </span>



                <h3>${property.name}</h3>



                <p class="property-type">

                    ${property.type}

                </p>



                <div class="property-features">


                    <span>

                        <i class="fas fa-bed"></i>

                        ${property.bedrooms} Beds

                    </span>



                    <span>

                        <i class="fas fa-bath"></i>

                        ${property.bathrooms} Baths

                    </span>



                    <span>

                        <i class="fas fa-vector-square"></i>

                        ${property.area.toLocaleString("en-US")} sq ft

                    </span>


                </div>



                <div class="property-bottom">


                    <h4>

                        ${formatPropertyPrice(property.price)}

                    </h4>



                    <a href="property-details.html?id=${property.id}">

                        View Details

                        <i class="fas fa-arrow-right"></i>

                    </a>


                </div>


            </div>

        </article>

    `;

}



// =============================================
// FILTER ELEMENTS
// =============================================

const propertySearch = document.getElementById("propertySearch");

const locationFilter = document.getElementById("locationFilter");

const countryFilter = document.getElementById("countryFilter");

const priceFilter = document.getElementById("priceFilter");

const bedroomFilter = document.getElementById("bedroomFilter");

const statusFilter = document.getElementById("statusFilter");

const sortProperties = document.getElementById("sortProperties");

const propertyGrid = document.getElementById("propertyGrid");

const resultsCount = document.getElementById("resultsCount");

const noProperties = document.getElementById("noProperties");

const categoryTabs = document.querySelectorAll(".category-tab");

const searchCatalogue = document.getElementById("searchCatalogue");

const applyFilters = document.getElementById("applyFilters");

const resetFiltersButton = document.getElementById("resetFilters");

const clearSearchButton = document.getElementById("clearSearch");


let activeCategory = "all";



// =============================================
// RENDER PROPERTIES
// =============================================

function renderProperties() {

    if (!propertyGrid) return;

    let filtered = [...VELORA_PROPERTIES];


    // SEARCH

    const searchTerm = propertySearch
        ? propertySearch.value.toLowerCase().trim()
        : "";

    if (searchTerm) {

        filtered = filtered.filter(property => {

            return (

                property.name.toLowerCase().includes(searchTerm) ||

                property.location.toLowerCase().includes(searchTerm) ||

                property.state.toLowerCase().includes(searchTerm) ||

                property.reference.toLowerCase().includes(searchTerm) ||

                property.type.toLowerCase().includes(searchTerm)

            );

        });

    }



    // LOCATION FILTER

    if (locationFilter && locationFilter.value) {

        const selectedLocation = locationFilter.value.toLowerCase();

        filtered = filtered.filter(property => {

            return (

                property.location.toLowerCase() === selectedLocation ||

                property.state.toLowerCase() === selectedLocation

            );

        });

    }



    // STATE FILTER

    if (countryFilter && countryFilter.value) {

        filtered = filtered.filter(property =>

            property.state === countryFilter.value

        );

    }



    // MAXIMUM PRICE

    if (priceFilter && priceFilter.value) {

        filtered = filtered.filter(property =>

            property.price <= Number(priceFilter.value)

        );

    }



    // MINIMUM BEDROOMS

    if (bedroomFilter && bedroomFilter.value) {

        filtered = filtered.filter(property =>

            property.bedrooms >= Number(bedroomFilter.value)

        );

    }



    // AVAILABILITY

    if (statusFilter && statusFilter.value) {

        filtered = filtered.filter(property =>

            property.status === statusFilter.value

        );

    }



    // PROPERTY CATEGORY

    if (activeCategory !== "all") {

        filtered = filtered.filter(property =>

            property.type === activeCategory

        );

    }



    // SORTING

    const sortValue = sortProperties
        ? sortProperties.value
        : "featured";

    switch (sortValue) {

        case "newest":

            filtered.sort((a, b) =>

                new Date(b.date) - new Date(a.date)

            );

            break;


        case "low-high":

            filtered.sort((a, b) =>

                a.price - b.price

            );

            break;


        case "high-low":

            filtered.sort((a, b) =>

                b.price - a.price

            );

            break;


        case "featured":
        default:

            filtered.sort((a, b) =>

                Number(b.featured) - Number(a.featured)

            );

            break;

    }



    // DISPLAY RESULTS

    propertyGrid.innerHTML = filtered

        .map(createPropertyCard)

        .join("");



    if (resultsCount) {

        resultsCount.textContent =

            `Showing ${filtered.length} of ${VELORA_PROPERTIES.length} properties`;

    }


    if (noProperties) {

        noProperties.hidden = filtered.length !== 0;

    }


    propertyGrid.hidden = filtered.length === 0;

}



// =============================================
// SEARCH BUTTON
// =============================================

if (searchCatalogue) {

    searchCatalogue.addEventListener(
        "click",
        renderProperties
    );

}


if (propertySearch) {

    propertySearch.addEventListener(
        "input",
        renderProperties
    );


    propertySearch.addEventListener("keydown", function (e) {

        if (e.key === "Enter") {

            renderProperties();

        }

    });

}



// =============================================
// FILTER BUTTON
// =============================================

if (applyFilters) {

    applyFilters.addEventListener(
        "click",
        renderProperties
    );

}


[

    locationFilter,
    countryFilter,
    priceFilter,
    bedroomFilter,
    statusFilter,
    sortProperties

].filter(Boolean).forEach(element => {

    element.addEventListener(
        "change",
        renderProperties
    );

});



// =============================================
// CATEGORY TABS
// =============================================

categoryTabs.forEach(tab => {

    tab.addEventListener("click", function () {

        categoryTabs.forEach(item =>

            item.classList.remove("active")

        );

        this.classList.add("active");

        activeCategory = this.dataset.category;

        renderProperties();

    });

});



// =============================================
// RESET FILTERS
// =============================================

function resetPropertyFilters() {

    if (propertySearch) propertySearch.value = "";

    if (locationFilter) locationFilter.value = "";

    if (countryFilter) countryFilter.value = "";

    if (priceFilter) priceFilter.value = "";

    if (bedroomFilter) bedroomFilter.value = "";

    if (statusFilter) statusFilter.value = "";

    if (sortProperties) sortProperties.value = "featured";

    activeCategory = "all";


    categoryTabs.forEach(tab => {

        tab.classList.remove("active");

        if (tab.dataset.category === "all") {

            tab.classList.add("active");

        }

    });


    renderProperties();

}


if (resetFiltersButton) {

    resetFiltersButton.addEventListener(
        "click",
        resetPropertyFilters
    );

}


if (clearSearchButton) {

    clearSearchButton.addEventListener(
        "click",
        resetPropertyFilters
    );

}



// =============================================
// READ URL PARAMETERS
// =============================================

function readPropertyURLParameters() {

    const params = new URLSearchParams(
        window.location.search
    );


    // LOCATION

    if (params.has("location") && locationFilter) {

        const requestedLocation = params.get("location");

        const matchingOption = [...locationFilter.options].find(option =>

            option.value.toLowerCase() === requestedLocation.toLowerCase()

        );

        if (matchingOption) {

            locationFilter.value = matchingOption.value;

        }

    }



    // PROPERTY TYPE

    if (params.has("type")) {

        const requestedType = params.get("type");

        const matchingTab = [...categoryTabs].find(tab =>

            tab.dataset.category.toLowerCase() === requestedType.toLowerCase()

        );

        if (matchingTab) {

            activeCategory = matchingTab.dataset.category;

            categoryTabs.forEach(tab => {

                tab.classList.toggle(
                    "active",
                    tab === matchingTab
                );

            });

        }

    }



    // MAXIMUM PRICE

    if (params.has("maxPrice") && priceFilter) {

        priceFilter.value = params.get("maxPrice");

    }



    // AVAILABILITY

    if (params.has("status") && statusFilter) {

        statusFilter.value = params.get("status");

    }

}



// =============================================
// INITIALISE CATALOGUE
// =============================================

document.addEventListener("DOMContentLoaded", function () {

    readPropertyURLParameters();

    renderProperties();

});