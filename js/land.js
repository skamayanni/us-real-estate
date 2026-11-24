// =============================================
// VELORA ESTATES
// LAND & PLOTS DATABASE
// =============================================


// DEMONSTRATION LAND LISTINGS
// Replace these with verified listings before launch.

const VELORA_LANDS = [

    {
        id: 101,

        name: "Mediterranean Residential Development Plot",

        location: "Marbella",

        country: "Spain",

        category: "Residential",

        price: 450000,

        size: 1200,

        status: "Available",

        featured: true,

        date: "2026-11-20",

        zoning: "Residential - Subject to verification",

        roadAccess: "Available",

        utilities: "Available - Subject to verification",

        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900"

    },


    {
        id: 102,

        name: "Lisbon Commercial Development Land",

        location: "Lisbon",

        country: "Portugal",

        category: "Commercial",

        price: 850000,

        size: 2500,

        status: "Available",

        featured: true,

        date: "2026-11-18",

        zoning: "Commercial - Subject to verification",

        roadAccess: "Available",

        utilities: "Available - Subject to verification",

        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900"

    },


    {
        id: 103,

        name: "French Riviera Residential Plot",

        location: "Cannes",

        country: "France",

        category: "Residential",

        price: 1250000,

        size: 1800,

        status: "Available",

        featured: true,

        date: "2026-11-15",

        zoning: "Residential - Subject to verification",

        roadAccess: "Available",

        utilities: "To be confirmed",

        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900"

    },


    {
        id: 104,

        name: "Tuscan Agricultural Estate Land",

        location: "Tuscany",

        country: "Italy",

        category: "Agricultural",

        price: 375000,

        size: 15000,

        status: "Available",

        featured: false,

        date: "2026-11-12",

        zoning: "Agricultural - Subject to verification",

        roadAccess: "Available",

        utilities: "To be confirmed",

        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"

    },


    {
        id: 105,

        name: "London Residential Development Plot",

        location: "London",

        country: "United Kingdom",

        category: "Residential",

        price: 950000,

        size: 950,

        status: "Under Offer",

        featured: false,

        date: "2026-11-10",

        zoning: "Residential - Subject to verification",

        roadAccess: "Available",

        utilities: "Available - Subject to verification",

        image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=900"

    },


    {
        id: 106,

        name: "Porto Investment Land",

        location: "Porto",

        country: "Portugal",

        category: "Investment",

        price: 275000,

        size: 3200,

        status: "Available",

        featured: false,

        date: "2026-11-08",

        zoning: "Subject to planning verification",

        roadAccess: "Available",

        utilities: "To be confirmed",

        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=900"

    },


    {
        id: 107,

        name: "Monaco Coastal Development Plot",

        location: "Monaco",

        country: "Monaco",

        category: "Waterfront",

        price: 4200000,

        size: 850,

        status: "Available",

        featured: false,

        date: "2026-11-05",

        zoning: "Subject to local planning verification",

        roadAccess: "Available",

        utilities: "To be confirmed",

        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900"

    },


    {
        id: 108,

        name: "Spanish Residential Estate Plot",

        location: "Marbella",

        country: "Spain",

        category: "Residential",

        price: 625000,

        size: 2200,

        status: "Sold",

        featured: false,

        date: "2026-10-28",

        zoning: "Residential - Subject to verification",

        roadAccess: "Available",

        utilities: "Available - Subject to verification",

        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900"

    }

];



// =============================================
// PRICE FORMATTER
// =============================================

function formatLandPrice(price) {

    return new Intl.NumberFormat("en-GB", {

        style: "currency",

        currency: "EUR",

        maximumFractionDigits: 0

    }).format(price);

}



// =============================================
// LAND SIZE FORMATTER
// =============================================

function formatLandSize(size) {

    return new Intl.NumberFormat("en-GB").format(size) + " m²";

}



// =============================================
// LAND CARD GENERATOR
// =============================================

function createLandCard(land) {


    let statusClass = "";


    if (land.status === "Under Offer") {

        statusClass = "under-offer";

    }


    if (land.status === "Sold") {

        statusClass = "sold";

    }


    return `

        <div class="land-card">


            <div class="land-card-image">

                <img

                    src="${land.image}"

                    alt="${land.name}"

                    loading="lazy"

                >


                <span class="land-badge ${statusClass}">

                    ${land.status.toUpperCase()}

                </span>


            </div>



            <div class="land-card-info">


                <span class="land-card-location">

                    <i class="fas fa-location-dot"></i>

                    ${land.location}, ${land.country}

                </span>


                <h3>${land.name}</h3>


                <p>${land.category} Land</p>



                <div class="land-card-specs">


                    <span>

                        <i class="fas fa-ruler-combined"></i>

                        ${formatLandSize(land.size)}

                    </span>


                    <span>

                        <i class="fas fa-map"></i>

                        ${land.category}

                    </span>


                </div>



                <div class="land-card-bottom">


                    <h4>${formatLandPrice(land.price)}</h4>


                    <a href="land-details.html?id=${land.id}">

                        View Details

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

const landSearch = document.getElementById("landSearch");

const landCountry = document.getElementById("landCountry");

const landLocation = document.getElementById("landLocation");

const landPrice = document.getElementById("landPrice");

const landSize = document.getElementById("landSize");

const landStatus = document.getElementById("landStatus");

const landSort = document.getElementById("landSort");

const landGrid = document.getElementById("landGrid");

const landResultsCount = document.getElementById("landResultsCount");

const landEmpty = document.getElementById("landEmpty");

const landTabs = document.querySelectorAll(".land-tab");


let activeLandCategory = "all";



// =============================================
// RENDER LAND
// =============================================

function renderLand() {


    let filtered = [...VELORA_LANDS];


    // SEARCH

    const searchTerm = landSearch.value.toLowerCase().trim();


    if (searchTerm) {

        filtered = filtered.filter(land =>

            land.name.toLowerCase().includes(searchTerm) ||

            land.location.toLowerCase().includes(searchTerm) ||

            land.country.toLowerCase().includes(searchTerm)

        );

    }



    // COUNTRY

    if (landCountry.value) {

        filtered = filtered.filter(land =>

            land.country === landCountry.value

        );

    }



    // LOCATION

    if (landLocation.value) {

        filtered = filtered.filter(land =>

            land.location === landLocation.value

        );

    }



    // PRICE

    if (landPrice.value) {

        filtered = filtered.filter(land =>

            land.price <= Number(landPrice.value)

        );

    }



    // LAND SIZE

    if (landSize.value) {

        filtered = filtered.filter(land =>

            land.size >= Number(landSize.value)

        );

    }



    // STATUS

    if (landStatus.value) {

        filtered = filtered.filter(land =>

            land.status === landStatus.value

        );

    }



    // CATEGORY

    if (activeLandCategory !== "all") {

        filtered = filtered.filter(land =>

            land.category === activeLandCategory

        );

    }



    // SORTING

    switch (landSort.value) {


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


        case "size":

            filtered.sort((a, b) =>

                b.size - a.size

            );

            break;


        case "featured":

            filtered.sort((a, b) =>

                Number(b.featured) - Number(a.featured)

            );

            break;

    }



    landGrid.innerHTML = filtered

        .map(createLandCard)

        .join("");


    landResultsCount.textContent =

        `Showing ${filtered.length} land listings`;


    landEmpty.hidden = filtered.length !== 0;

    landGrid.hidden = filtered.length === 0;

}



// =============================================
// SEARCH
// =============================================

document.getElementById("searchLand")

    .addEventListener("click", renderLand);


landSearch.addEventListener("input", renderLand);


landSearch.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        renderLand();

    }

});



// =============================================
// APPLY FILTERS
// =============================================

document.getElementById("applyLandFilters")

    .addEventListener("click", renderLand);


[

    landCountry,

    landLocation,

    landPrice,

    landSize,

    landStatus,

    landSort

].forEach(element => {

    element.addEventListener("change", renderLand);

});



// =============================================
// CATEGORY TABS
// =============================================

landTabs.forEach(tab => {

    tab.addEventListener("click", function() {


        landTabs.forEach(item => {

            item.classList.remove("active");

        });


        this.classList.add("active");


        activeLandCategory = this.dataset.category;


        renderLand();

    });

});



// =============================================
// RESET FILTERS
// =============================================

function resetLandFilters() {


    landSearch.value = "";

    landCountry.value = "";

    landLocation.value = "";

    landPrice.value = "";

    landSize.value = "";

    landStatus.value = "";

    landSort.value = "featured";


    activeLandCategory = "all";


    landTabs.forEach(tab => {

        tab.classList.toggle(

            "active",

            tab.dataset.category === "all"

        );

    });


    renderLand();

}


document.getElementById("resetLandFilters")

    .addEventListener("click", resetLandFilters);


document.getElementById("clearLandSearch")

    .addEventListener("click", resetLandFilters);



// =============================================
// INITIALISE
// =============================================

document.addEventListener("DOMContentLoaded", function() {

    renderLand();

});