// =============================================
// VELORA ESTATES
// PROPERTY CATALOGUE DATABASE
// =============================================


// DEMONSTRATION LISTINGS
// Replace these with verified company listings
// before publishing the website.

const VELORA_PROPERTIES = [

    {
        id: 1,

        name: "Contemporary Kensington Residence",

        location: "London",

        country: "United Kingdom",

        type: "Apartment",

        price: 1250000,

        bedrooms: 3,

        bathrooms: 2,

        area: 185,

        status: "Available",

        featured: true,

        date: "2026-11-20",

        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900"

    },


    {
        id: 2,

        name: "Mediterranean Hillside Villa",

        location: "Marbella",

        country: "Spain",

        type: "Villa",

        price: 2850000,

        bedrooms: 5,

        bathrooms: 4,

        area: 420,

        status: "Available",

        featured: true,

        date: "2026-11-18",

        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900"

    },


    {
        id: 3,

        name: "Elegant Parisian City Apartment",

        location: "Paris",

        country: "France",

        type: "Apartment",

        price: 975000,

        bedrooms: 2,

        bathrooms: 2,

        area: 145,

        status: "Available",

        featured: true,

        date: "2026-11-15",

        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"

    },


    {
        id: 4,

        name: "Monte Carlo Luxury Penthouse",

        location: "Monaco",

        country: "Monaco",

        type: "Penthouse",

        price: 4950000,

        bedrooms: 4,

        bathrooms: 3,

        area: 290,

        status: "Available",

        featured: false,

        date: "2026-11-10",

        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900"

    },


    {
        id: 5,

        name: "Modern Barcelona Residence",

        location: "Barcelona",

        country: "Spain",

        type: "Apartment",

        price: 685000,

        bedrooms: 3,

        bathrooms: 2,

        area: 160,

        status: "Available",

        featured: false,

        date: "2026-11-08",

        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"

    },


    {
        id: 6,

        name: "Tuscan Countryside Estate",

        location: "Rome",

        country: "Italy",

        type: "Villa",

        price: 3200000,

        bedrooms: 6,

        bathrooms: 5,

        area: 520,

        status: "Under Offer",

        featured: false,

        date: "2026-11-05",

        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900"

    },


    {
        id: 7,

        name: "Lisbon Riverside Apartment",

        location: "Lisbon",

        country: "Portugal",

        type: "Apartment",

        price: 575000,

        bedrooms: 2,

        bathrooms: 2,

        area: 130,

        status: "Available",

        featured: false,

        date: "2026-11-02",

        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900"

    },


    {
        id: 8,

        name: "Zurich Contemporary Residence",

        location: "Zurich",

        country: "Switzerland",

        type: "House",

        price: 1850000,

        bedrooms: 4,

        bathrooms: 3,

        area: 310,

        status: "Available",

        featured: false,

        date: "2026-10-28",

        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900"

    },


    {
        id: 9,

        name: "Amsterdam Canal Residence",

        location: "Amsterdam",

        country: "Netherlands",

        type: "House",

        price: 1150000,

        bedrooms: 3,

        bathrooms: 2,

        area: 175,

        status: "Sold",

        featured: false,

        date: "2026-10-20",

        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"

    },


    {
        id: 10,

        name: "Manchester Commercial Residence",

        location: "Manchester",

        country: "United Kingdom",

        type: "Commercial",

        price: 2150000,

        bedrooms: 0,

        bathrooms: 3,

        area: 450,

        status: "Available",

        featured: false,

        date: "2026-10-15",

        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900"

    }

];



// =============================================
// CURRENCY FORMATTER
// =============================================

function formatPropertyPrice(price) {

    return new Intl.NumberFormat("en-GB", {

        style: "currency",

        currency: "EUR",

        maximumFractionDigits: 0

    }).format(price);

}



// =============================================
// FAVOURITES
// =============================================

function getPropertyFavourites() {

    return JSON.parse(

        localStorage.getItem("velora_favourites") || "[]"

    );

}


function togglePropertyFavourite(id) {

    let favourites = getPropertyFavourites();

    const propertyId = String(id);


    if (favourites.includes(propertyId)) {

        favourites = favourites.filter(item => item !== propertyId);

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

    const isFavourite = favourites.includes(String(property.id));


    let statusClass = "";

    if (property.status === "Under Offer") {

        statusClass = "under-offer";

    }

    if (property.status === "Sold") {

        statusClass = "sold";

    }


    return `

        <div class="property-card">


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

                >

                    <i class="${isFavourite ? "fas" : "far"} fa-heart"></i>

                </button>


            </div>



            <div class="property-info">


                <span class="property-location">

                    <i class="fas fa-location-dot"></i>

                    ${property.location}, ${property.country}

                </span>


                <h3>${property.name}</h3>


                <p class="property-type">

                    ${property.type}

                </p>



                <div class="property-features">


                    ${property.bedrooms > 0 ? `

                        <span>

                            <i class="fas fa-bed"></i>

                            ${property.bedrooms} Beds

                        </span>

                    ` : ""}


                    <span>

                        <i class="fas fa-bath"></i>

                        ${property.bathrooms} Baths

                    </span>


                    <span>

                        <i class="fas fa-vector-square"></i>

                        ${property.area} m²

                    </span>


                </div>



                <div class="property-bottom">


                    <h4>${formatPropertyPrice(property.price)}</h4>


                    <a href="property-details.html?id=${property.id}">

                      ${property.status === "Sold" ? "View Property" : "View Details"}

                      <i class="fas fa-arrow-right"></i>

                    </a>


                </div>


            </div>


        </div>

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



let activeCategory = "all";



// =============================================
// RENDER PROPERTIES
// =============================================

function renderProperties() {


    let filtered = [...VELORA_PROPERTIES];


    // SEARCH

    const searchTerm = propertySearch.value.toLowerCase().trim();


    if (searchTerm) {

        filtered = filtered.filter(property =>

            property.name.toLowerCase().includes(searchTerm) ||

            property.location.toLowerCase().includes(searchTerm) ||

            property.country.toLowerCase().includes(searchTerm)

        );

    }



    // LOCATION

    if (locationFilter.value) {

        filtered = filtered.filter(property =>

            property.location === locationFilter.value

        );

    }



    // COUNTRY

    if (countryFilter.value) {

        filtered = filtered.filter(property =>

            property.country === countryFilter.value

        );

    }



    // PRICE

    if (priceFilter.value) {

        filtered = filtered.filter(property =>

            property.price <= Number(priceFilter.value)

        );

    }



    // BEDROOMS

    if (bedroomFilter.value) {

        filtered = filtered.filter(property =>

            property.bedrooms >= Number(bedroomFilter.value)

        );

    }



    // STATUS

    if (statusFilter.value) {

        filtered = filtered.filter(property =>

            property.status === statusFilter.value

        );

    }



    // CATEGORY

    if (activeCategory !== "all") {

        filtered = filtered.filter(property =>

            property.type === activeCategory

        );

    }



    // SORTING

    switch (sortProperties.value) {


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

            filtered.sort((a, b) =>

                Number(b.featured) - Number(a.featured)

            );

            break;

    }



    // DISPLAY RESULTS

    propertyGrid.innerHTML = filtered

        .map(createPropertyCard)

        .join("");



    resultsCount.textContent =

        `Showing ${filtered.length} properties`;



    noProperties.hidden = filtered.length !== 0;

    propertyGrid.hidden = filtered.length === 0;

}



// =============================================
// SEARCH BUTTON
// =============================================

document.getElementById("searchCatalogue")

    .addEventListener("click", renderProperties);


propertySearch.addEventListener("input", renderProperties);


propertySearch.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        renderProperties();

    }

});



// =============================================
// FILTER BUTTON
// =============================================

document.getElementById("applyFilters")

    .addEventListener("click", renderProperties);



[
    locationFilter,
    countryFilter,
    priceFilter,
    bedroomFilter,
    statusFilter,
    sortProperties

].forEach(element => {

    element.addEventListener("change", renderProperties);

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


    propertySearch.value = "";

    locationFilter.value = "";

    countryFilter.value = "";

    priceFilter.value = "";

    bedroomFilter.value = "";

    statusFilter.value = "";

    sortProperties.value = "featured";


    activeCategory = "all";


    categoryTabs.forEach(tab => {

        tab.classList.remove("active");

        if (tab.dataset.category === "all") {

            tab.classList.add("active");

        }

    });


    renderProperties();

}


document.getElementById("resetFilters")

    .addEventListener("click", resetPropertyFilters);


document.getElementById("clearSearch")

    .addEventListener("click", resetPropertyFilters);



// =============================================
// READ HOMEPAGE SEARCH PARAMETERS
// =============================================

function readPropertyURLParameters() {


    const params = new URLSearchParams(window.location.search);


    if (params.has("location")) {

        locationFilter.value = params.get("location");

    }


    if (params.has("type")) {

        const requestedType = params.get("type");

        if ([...categoryTabs].some(tab => tab.dataset.category === requestedType)) {

            activeCategory = requestedType;

            categoryTabs.forEach(tab => {

                tab.classList.toggle(

                    "active",

                    tab.dataset.category === requestedType

                );

            });

        }

    }


    if (params.has("maxPrice")) {

        priceFilter.value = params.get("maxPrice");

    }

}



// =============================================
// INITIALISE
// =============================================

document.addEventListener("DOMContentLoaded", function () {

    readPropertyURLParameters();

    renderProperties();

});