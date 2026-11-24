// =====================================
// VELORA ESTATES
// LOCATIONS DIRECTORY
// =====================================


const VELORA_LOCATIONS = [

    {
        id: 1,
        city: "Lisbon",
        country: "Portugal",
        category: ["city", "investment"],
        description:
            "Discover the character of Portugal's capital, with its historic neighbourhoods, contemporary architecture and distinctive city lifestyle.",

        image:
            "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1000&q=85",

        tags: ["City Living", "Residential", "Investment"]
    },


    {
        id: 2,
        city: "Algarve",
        country: "Portugal",
        category: ["coastal", "investment"],
        description:
            "Explore a coastal destination known for its beaches, scenic surroundings and relaxed residential atmosphere.",

        image:
            "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85",

        tags: ["Coastal Living", "Luxury", "Land"]
    },


    {
        id: 3,
        city: "Marbella",
        country: "Spain",
        category: ["coastal", "investment"],
        description:
            "A Mediterranean destination associated with luxury residences, coastal scenery and an established international lifestyle.",

        image:
            "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=85",

        tags: ["Luxury", "Coastal", "Residential"]
    },


    {
        id: 4,
        city: "London",
        country: "United Kingdom",
        category: ["city", "investment"],
        description:
            "Explore a globally recognised city offering diverse neighbourhoods, architectural character and varied property styles.",

        image:
            "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=85",

        tags: ["City Living", "Residential", "Commercial"]
    },


    {
        id: 5,
        city: "Dubai",
        country: "United Arab Emirates",
        category: ["city", "investment"],
        description:
            "Discover an internationally recognised destination featuring contemporary architecture and a wide range of property developments.",

        image:
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",

        tags: ["Luxury", "City Living", "Development"]
    },


    {
        id: 6,
        city: "Lake Como",
        country: "Italy",
        category: ["countryside", "investment"],
        description:
            "Explore an iconic Italian destination characterised by lakeside settings, mountain scenery and distinctive residential properties.",

        image:
            "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=85",

        tags: ["Countryside", "Luxury", "Residential"]
    },


    {
        id: 7,
        city: "Paris",
        country: "France",
        category: ["city", "investment"],
        description:
            "Experience a destination recognised for its historic architecture, established neighbourhoods and distinctive urban character.",

        image:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85",

        tags: ["City Living", "Luxury", "Residential"]
    },


    {
        id: 8,
        city: "Tuscany",
        country: "Italy",
        category: ["countryside"],
        description:
            "Discover countryside settings, traditional architecture and scenic surroundings in one of Italy's best-known regions.",

        image:
            "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=85",

        tags: ["Countryside", "Land", "Residential"]
    }

];


// =====================================
// ELEMENTS
// =====================================

const locationsGrid = document.getElementById("locationsGrid");

const locationSearch = document.getElementById("locationSearch");

const locationSearchBtn = document.getElementById("locationSearchBtn");

const locationFilters = document.querySelectorAll(".location-filter");

const locationEmpty = document.getElementById("locationEmpty");

const resetLocations = document.getElementById("resetLocations");


// =====================================
// STATE
// =====================================

let activeLocationCategory = "all";


// =====================================
// RENDER LOCATIONS
// =====================================

function renderLocations() {

    if (!locationsGrid) return;

    const searchTerm = locationSearch.value
        .trim()
        .toLowerCase();


    const filteredLocations = VELORA_LOCATIONS.filter(location => {

        const searchableText = [

            location.city,
            location.country,
            location.description,
            ...location.tags

        ].join(" ").toLowerCase();


        const matchesSearch =
            searchableText.includes(searchTerm);


        const matchesCategory =
            activeLocationCategory === "all" ||
            location.category.includes(activeLocationCategory);


        return matchesSearch && matchesCategory;

    });


    locationsGrid.innerHTML = filteredLocations.map(location => `

        <article class="location-card">

            <div class="location-card-image">

                <img
                    src="${location.image}"
                    alt="${location.city}, ${location.country}"
                    loading="lazy"
                >

                <span class="location-country">
                    ${location.country}
                </span>

            </div>


            <div class="location-card-content">

                <h3>${location.city}</h3>

                <p>${location.description}</p>


                <div class="location-tags">

                    ${location.tags.map(tag => `
                        <span class="location-tag">
                            ${tag}
                        </span>
                    `).join("")}

                </div>


                <a
                    href="properties.html?location=${encodeURIComponent(location.city)}"
                    class="location-card-link"
                >
                    Explore Properties →
                </a>

                <a
                    href="land.html?location=${encodeURIComponent(location.city)}"
                    class="location-card-link"
                >
                    Explore Land →
                </a>

            </div>

        </article>

    `).join("");


    if (filteredLocations.length === 0) {

        locationEmpty.style.display = "block";

    } else {

        locationEmpty.style.display = "none";

    }

}


// =====================================
// CATEGORY FILTERS
// =====================================

locationFilters.forEach(button => {

    button.addEventListener("click", function() {

        locationFilters.forEach(filter => {
            filter.classList.remove("active");
        });


        this.classList.add("active");

        activeLocationCategory = this.dataset.filter;

        renderLocations();

    });

});


// =====================================
// SEARCH
// =====================================

if (locationSearch) {

    locationSearch.addEventListener("input", renderLocations);

}


if (locationSearchBtn) {

    locationSearchBtn.addEventListener("click", renderLocations);

}


// =====================================
// RESET
// =====================================

if (resetLocations) {

    resetLocations.addEventListener("click", function() {

        locationSearch.value = "";

        activeLocationCategory = "all";


        locationFilters.forEach(filter => {

            filter.classList.remove("active");

            if (filter.dataset.filter === "all") {
                filter.classList.add("active");
            }

        });


        renderLocations();

    });

}


// =====================================
// LOCATION ENQUIRY FORM
// =====================================

const locationEnquiryForm = document.getElementById(
    "locationEnquiryForm"
);


if (locationEnquiryForm) {

    locationEnquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const formData = new FormData(locationEnquiryForm);


        const enquiry = {

            id: Date.now(),

            name: formData.get("name"),

            email: formData.get("email"),

            preferredLocation: formData.get("preferredLocation"),

            interest: formData.get("interest"),

            message: formData.get("message"),

            submittedAt: new Date().toISOString()

        };


        const STORAGE_KEY = "velora_location_enquiries";


        let enquiries = [];


        try {

            enquiries = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || [];

            if (!Array.isArray(enquiries)) {
                enquiries = [];
            }

        } catch (error) {

            enquiries = [];

        }


        enquiries.push(enquiry);


        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(enquiries)
        );


        const message = document.getElementById(
            "locationFormMessage"
        );


        message.textContent =
            "Your demonstration enquiry has been saved in this browser. It has not been sent to Velora Estates.";

        message.style.color = "#277443";


        locationEnquiryForm.reset();

    });

}


// =====================================
// INITIALISE
// =====================================

renderLocations();