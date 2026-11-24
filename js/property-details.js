// =============================================
// VELORA ESTATES
// INDIVIDUAL PROPERTY DETAILS ENGINE
// =============================================


// =============================================
// PROPERTY INFORMATION
// =============================================

// These are illustrative property listings.
// Replace with verified property information.

const PROPERTY_DETAILS = {


    1: {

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

        reference: "VE-UK-001",

        date: "20 November 2026",

        yearBuilt: "2019",

        description: `Discover an elegant contemporary residence in the prestigious Kensington district of London.

This thoughtfully designed apartment combines sophisticated interiors, generous living spaces and an excellent residential location.

The property features beautifully appointed living areas, modern kitchen facilities and carefully selected interior finishes.

An excellent opportunity for buyers seeking a distinguished London residence.

All property details and availability are subject to verification.`,

        locationDescription: "Kensington is one of London's established residential districts, known for its architecture, cultural attractions, gardens and convenient access to central London.",

        images: [

            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",

            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",

            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",

            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"

        ],

        amenities: [

            "Modern Kitchen",

            "Private Balcony",

            "Central Heating",

            "Underground Parking",

            "Security System",

            "Lift Access",

            "Built-in Wardrobes",

            "Contemporary Interiors",

            "Double Glazing"

        ]

    },


    2: {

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

        reference: "VE-ES-002",

        date: "18 November 2026",

        yearBuilt: "2021",

        description: `Experience Mediterranean living in this impressive hillside villa in Marbella.

The property offers generous indoor and outdoor living spaces, contemporary architectural details and an attractive setting.

Designed for comfortable residential living, the villa features multiple bedrooms, spacious entertaining areas and an outdoor leisure environment.

Its location provides access to the wider Marbella area, including shopping, dining and coastal attractions.

Property specifications and availability must be independently verified.`,

        locationDescription: "Marbella is a well-known Costa del Sol destination, offering Mediterranean beaches, residential communities, golf facilities and an established hospitality scene.",

        images: [

            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200",

            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",

            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",

            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900"

        ],

        amenities: [

            "Private Swimming Pool",

            "Landscaped Garden",

            "Outdoor Terrace",

            "Modern Kitchen",

            "Private Parking",

            "Security System",

            "Guest Accommodation",

            "Air Conditioning",

            "Outdoor Entertainment Area"

        ]

    },


    3: {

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

        reference: "VE-FR-003",

        date: "15 November 2026",

        yearBuilt: "2018",

        description: `Discover a refined residential opportunity in the heart of Paris.

This elegant apartment combines sophisticated living spaces with contemporary comforts and an attractive urban setting.

The residence offers two bedrooms, carefully designed interiors and generous living accommodation.

Ideal for buyers seeking a Parisian home with convenient access to the city's cultural, commercial and lifestyle attractions.

All specifications and availability require verification.`,

        locationDescription: "Paris offers an exceptional combination of architecture, culture, dining, shopping and established residential neighbourhoods.",

        images: [

            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",

            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",

            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",

            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"

        ],

        amenities: [

            "Contemporary Kitchen",

            "Elevator Access",

            "Security Entry",

            "Central Heating",

            "Premium Flooring",

            "Built-in Storage",

            "Modern Bathrooms",

            "Double Glazing",

            "City Views"

        ]

    },


    4: {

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

        reference: "VE-MC-004",

        date: "10 November 2026",

        yearBuilt: "2022",

        description: `A contemporary penthouse opportunity in the prestigious Monte Carlo property market.

This spacious residence features elegant interiors, generous accommodation and carefully designed living spaces.

The property offers four bedrooms, modern bathrooms and a sophisticated residential layout.

Buyers are invited to contact our property team for further specifications and viewing arrangements.

All listing details remain subject to verification.`,

        locationDescription: "Monte Carlo is internationally recognised for its luxury residential environment, Mediterranean setting, hospitality and cultural attractions.",

        images: [

            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200",

            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",

            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",

            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900"

        ],

        amenities: [

            "Private Terrace",

            "Contemporary Kitchen",

            "Premium Interiors",

            "Lift Access",

            "Security System",

            "Air Conditioning",

            "Private Parking",

            "Modern Bathrooms",

            "Panoramic Views"

        ]

    },


    5: {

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

        reference: "VE-ES-005",

        date: "8 November 2026",

        yearBuilt: "2020",

        description: `An attractive contemporary apartment in Barcelona, offering comfortable accommodation and modern residential features.

The property features three bedrooms, two bathrooms and spacious living areas.

Its location provides access to Barcelona's diverse residential districts, dining, shopping and transport connections.

Contact our team for further property information and availability.`,

        locationDescription: "Barcelona is a major European city celebrated for its architecture, Mediterranean lifestyle, culture and established residential market.",

        images: [

            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",

            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",

            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",

            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900"

        ],

        amenities: [

            "Modern Kitchen",

            "Balcony",

            "Lift Access",

            "Security Entry",

            "Air Conditioning",

            "Built-in Storage",

            "Modern Bathrooms",

            "Double Glazing",

            "Contemporary Interiors"

        ]

    },


    6: {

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

        reference: "VE-IT-006",

        date: "5 November 2026",

        yearBuilt: "2017",

        description: `A substantial Italian residential estate offering generous accommodation and a distinctive countryside-inspired setting.

The property features six bedrooms, five bathrooms and extensive interior living spaces.

Its design provides an appealing combination of traditional residential character and contemporary comfort.

The listing is currently marked as under offer. Contact our team to confirm its latest status.`,

        locationDescription: "The wider Rome region offers a combination of historic architecture, established residential communities and access to the Italian countryside.",

        images: [

            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200",

            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900",

            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",

            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900"

        ],

        amenities: [

            "Landscaped Grounds",

            "Private Garden",

            "Outdoor Terrace",

            "Spacious Kitchen",

            "Private Parking",

            "Guest Accommodation",

            "Security System",

            "Storage Facilities",

            "Outdoor Dining Area"

        ]

    },


    7: {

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

        reference: "VE-PT-007",

        date: "2 November 2026",

        yearBuilt: "2021",

        description: `An appealing contemporary apartment in Lisbon, offering comfortable residential accommodation and a convenient city setting.

The property features two bedrooms, modern bathrooms and thoughtfully arranged living spaces.

The surrounding area offers access to Lisbon's dining, cultural and commercial destinations.

Further information is available upon enquiry.`,

        locationDescription: "Lisbon is Portugal's capital, known for its historic districts, waterfront setting, architecture and growing international appeal.",

        images: [

            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",

            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",

            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",

            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"

        ],

        amenities: [

            "Modern Kitchen",

            "Balcony",

            "Elevator",

            "Security Entry",

            "Air Conditioning",

            "Modern Bathrooms",

            "Built-in Storage",

            "Double Glazing",

            "Contemporary Flooring"

        ]

    },


    8: {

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

        reference: "VE-CH-008",

        date: "28 October 2026",

        yearBuilt: "2019",

        description: `A contemporary residential property in Zurich, featuring generous living spaces and modern architectural details.

The property provides four bedrooms, three bathrooms and a carefully considered residential layout.

An attractive opportunity for buyers interested in the Zurich residential market.

Contact Velora Estates for further details and property documentation.`,

        locationDescription: "Zurich is Switzerland's largest city and an established centre for business, culture, education and residential living.",

        images: [

            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",

            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",

            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",

            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900"

        ],

        amenities: [

            "Modern Kitchen",

            "Private Garden",

            "Private Parking",

            "Central Heating",

            "Security System",

            "Contemporary Interiors",

            "Storage Facilities",

            "Modern Bathrooms",

            "Outdoor Terrace"

        ]

    },


    9: {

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

        reference: "VE-NL-009",

        date: "20 October 2026",

        yearBuilt: "2016",

        description: `A residential property previously listed in Amsterdam.

This property is retained in the demonstration catalogue to illustrate how sold listings can be displayed.

Please contact our team for information about other available properties in the Amsterdam market.`,

        locationDescription: "Amsterdam is known for its historic canal districts, architecture, cultural attractions and international business environment.",

        images: [

            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",

            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",

            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",

            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900"

        ],

        amenities: [

            "Modern Kitchen",

            "Central Heating",

            "Security Entry",

            "Contemporary Interiors",

            "Storage Facilities",

            "Modern Bathrooms"

        ]

    },


    10: {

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

        reference: "VE-UK-010",

        date: "15 October 2026",

        yearBuilt: "2018",

        description: `An illustrative commercial property listing in Manchester.

The property offers substantial floor space and a layout suitable for consideration by prospective commercial buyers.

Interested parties should contact our team for detailed specifications, permitted use and supporting documentation.`,

        locationDescription: "Manchester is a major UK commercial and cultural centre with established business districts and diverse property markets.",

        images: [

            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200",

            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",

            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900",

            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900"

        ],

        amenities: [

            "Reception Area",

            "Commercial Parking",

            "Security System",

            "Modern Facilities",

            "Flexible Floor Space",

            "Service Access"

        ]

    }

};



// =============================================
// GET PROPERTY ID
// =============================================

const urlParameters = new URLSearchParams(window.location.search);

const propertyId = urlParameters.get("id");

const property = PROPERTY_DETAILS[propertyId];



// =============================================
// PRICE FORMATTER
// =============================================

function formatDetailsPrice(price) {

    return new Intl.NumberFormat("en-GB", {

        style: "currency",

        currency: "EUR",

        maximumFractionDigits: 0

    }).format(price);

}



// =============================================
// PROPERTY NOT FOUND
// =============================================

function showPropertyNotFound() {

    document.querySelector(".property-details-section").innerHTML = `

        <div class="container no-properties">

            <i class="fas fa-house-circle-xmark"></i>

            <h3>Property Not Found</h3>

            <p>

                The property you are looking for may have been removed
                or the reference may be incorrect.

            </p>

            <a href="properties.html" class="btn btn-primary">

                Browse Properties

                <i class="fas fa-arrow-right"></i>

            </a>

        </div>

    `;

}



// =============================================
// LOAD PROPERTY INFORMATION
// =============================================

function loadPropertyDetails() {


    if (!property) {

        showPropertyNotFound();

        return;

    }


    document.title = property.name + " | Velora Estates";


    // HEADING

    document.getElementById("propertyName").textContent = property.name;


    document.getElementById("propertyLocation").innerHTML = `

        <i class="fas fa-location-dot"></i>

        ${property.location}, ${property.country}

    `;


    document.getElementById("propertyPrice").textContent =

        formatDetailsPrice(property.price);


    const statusElement = document.getElementById("propertyStatus");

    statusElement.textContent = property.status.toUpperCase();


    if (property.status === "Sold") {

        statusElement.style.background = "#e8e8e8";

        statusElement.style.color = "#666";

    }


    if (property.status === "Under Offer") {

        statusElement.style.background = "#f5ead5";

        statusElement.style.color = "#94702f";

    }



    // SUMMARY

    document.getElementById("summaryBedrooms").textContent =

        property.bedrooms || "N/A";


    document.getElementById("summaryBathrooms").textContent =

        property.bathrooms;


    document.getElementById("summaryArea").textContent =

        property.area + " m²";


    document.getElementById("summaryType").textContent =

        property.type;



    // DESCRIPTION

    document.getElementById("propertyDescription").textContent =

        property.description;



    // LOCATION

    document.getElementById("locationDescription").textContent =

        property.locationDescription;


    document.getElementById("locationName").textContent =

        property.location;


    document.getElementById("locationCountry").textContent =

        property.country;


    const mapQuery = encodeURIComponent(

        property.location + ", " + property.country

    );


    document.getElementById("mapLink").href =

        "https://www.google.com/maps/search/?api=1&query=" + mapQuery;



    // REFERENCE

    document.getElementById("propertyReference").textContent =

        property.reference;


    document.getElementById("referenceType").textContent =

        property.type;


    document.getElementById("referenceStatus").textContent =

        property.status;


    document.getElementById("referenceDate").textContent =

        property.date;



    // SPECIFICATIONS

    const specifications = [

        ["Property Reference", property.reference],

        ["Property Type", property.type],

        ["Bedrooms", property.bedrooms || "N/A"],

        ["Bathrooms", property.bathrooms],

        ["Internal Area", property.area + " m²"],

        ["Year Built", property.yearBuilt],

        ["Location", property.location],

        ["Country", property.country]

    ];


    document.getElementById("propertySpecifications").innerHTML =

        specifications.map(item => `

            <div class="specification-item">

                <span>${item[0]}</span>

                <strong>${item[1]}</strong>

            </div>

        `).join("");



    // AMENITIES

    document.getElementById("propertyAmenities").innerHTML =

        property.amenities.map(amenity => `

            <div class="amenity-item">

                <i class="fas fa-check"></i>

                ${amenity}

            </div>

        `).join("");



    // IMAGE GALLERY

    loadPropertyGallery();



    // RELATED PROPERTIES

    loadRelatedProperties();



    // ENQUIRY PROPERTY REFERENCE

    document.getElementById("enquiryProperty").value =

        property.reference;


    // PURCHASE BUTTON FOR SOLD PROPERTIES

    if (property.status === "Sold") {

        const purchaseButton = document.querySelector(".outline-action");

        purchaseButton.disabled = true;

        purchaseButton.textContent = "Currently Unavailable";

        purchaseButton.style.opacity = ".5";

        purchaseButton.style.cursor = "not-allowed";

    }

}



// =============================================
// IMAGE GALLERY
// =============================================

function loadPropertyGallery() {


    const mainImage = document.getElementById("mainPropertyImage");

    const thumbnails = document.getElementById("galleryThumbnails");


    mainImage.src = property.images[0];


    thumbnails.innerHTML = property.images.slice(1).map((image, index) => `

        <button class="gallery-thumb"

            onclick="changeMainImage('${image}', this)"

            aria-label="View property image ${index + 2}">

            <img src="${image}" alt="${property.name}" loading="lazy">

        </button>

    `).join("");


    const firstThumb = thumbnails.querySelector(".gallery-thumb");

    if (firstThumb) {

        firstThumb.classList.add("active");

    }

}


function changeMainImage(image, button) {


    const mainImage = document.getElementById("mainPropertyImage");


    mainImage.src = image;


    document.querySelectorAll(".gallery-thumb").forEach(item => {

        item.classList.remove("active");

    });


    button.classList.add("active");

}



// =============================================
// RELATED PROPERTIES
// =============================================

function loadRelatedProperties() {


    const relatedContainer = document.getElementById("relatedProperties");


    const related = Object.values(PROPERTY_DETAILS)

        .filter(item => item.id !== property.id && item.status !== "Sold")

        .filter(item =>

            item.country === property.country ||

            item.type === property.type

        )

        .slice(0, 3);


    if (related.length === 0) {

        relatedContainer.innerHTML = "<p>More properties coming soon.</p>";

        return;

    }


    relatedContainer.innerHTML = related.map(item => `

        <div class="property-card">


            <div class="property-image">

                <img src="${item.images[0]}" alt="${item.name}" loading="lazy">

                <span class="property-badge">

                    ${item.status.toUpperCase()}

                </span>

            </div>


            <div class="property-info">


                <span class="property-location">

                    <i class="fas fa-location-dot"></i>

                    ${item.location}, ${item.country}

                </span>


                <h3>${item.name}</h3>


                <p class="property-type">${item.type}</p>


                <div class="property-bottom">

                    <h4>${formatDetailsPrice(item.price)}</h4>


                    <a href="property-details.html?id=${item.id}">

                        View Details

                        <i class="fas fa-arrow-right"></i>

                    </a>

                </div>


            </div>

        </div>

    `).join("");

}



// =============================================
// ENQUIRY MODAL
// =============================================

function openPropertyModal(type) {


    if (!property || property.status === "Sold") {

        return;

    }


    const modal = document.getElementById("propertyModal");


    document.getElementById("enquiryType").value = type;


    const titles = {

        "Enquiry": "Property Enquiry",

        "Viewing": "Schedule a Viewing",

        "Purchase Interest": "Express Purchase Interest"

    };


    const descriptions = {

        "Enquiry": "Tell us more about your property enquiry.",

        "Viewing": "Share your preferred viewing date and contact details.",

        "Purchase Interest": "Let us know that you are interested in purchasing this property. This is an expression of interest, not a purchase agreement."

    };


    document.getElementById("modalTitle").textContent = titles[type];


    document.getElementById("modalDescription").textContent = descriptions[type];


    const dateGroup = document.getElementById("viewingDateGroup");

    dateGroup.classList.toggle("show", type === "Viewing");


    document.getElementById("propertyEnquiryForm").hidden = false;

    document.getElementById("formSuccess").hidden = true;


    modal.classList.add("active");

    document.body.style.overflow = "hidden";

}


function closePropertyModal() {


    document.getElementById("propertyModal").classList.remove("active");

    document.body.style.overflow = "";


    document.getElementById("propertyEnquiryForm").reset();

}



// =============================================
// ENQUIRY FORM SUBMISSION
// =============================================

document.getElementById("propertyEnquiryForm")

    .addEventListener("submit", function(event) {


        event.preventDefault();


        if (!property) {

            return;

        }


        const enquiry = {

            id: Date.now(),

            property: property.reference,

            propertyName: property.name,

            propertyLocation: property.location,

            enquiryType: document.getElementById("enquiryType").value,

            name: document.getElementById("customerName").value.trim(),

            email: document.getElementById("customerEmail").value.trim(),

            phone: document.getElementById("customerPhone").value.trim(),

            viewingDate: document.getElementById("viewingDate").value,

            message: document.getElementById("customerMessage").value.trim(),

            submittedAt: new Date().toISOString()

        };


        const savedEnquiries = JSON.parse(

            localStorage.getItem("velora_enquiries") || "[]"

        );


        savedEnquiries.push(enquiry);


        localStorage.setItem(

            "velora_enquiries",

            JSON.stringify(savedEnquiries)

        );


        document.getElementById("propertyEnquiryForm").hidden = true;


        document.getElementById("formSuccess").hidden = false;

    });



// =============================================
// CLOSE MODAL ON BACKGROUND CLICK
// =============================================

document.getElementById("propertyModal")

    .addEventListener("click", function(event) {


        if (event.target === this) {

            closePropertyModal();

        }

    });



// =============================================
// INITIALISE
// =============================================

document.addEventListener("DOMContentLoaded", function() {

    loadPropertyDetails();

});