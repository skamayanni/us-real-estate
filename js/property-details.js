// =====================================================
// VELORA ESTATES
// AMERICAN PROPERTY DETAILS ENGINE
// =====================================================


// =====================================================
// CURRENCY FORMATTER
// =====================================================

function formatDetailsPrice(price) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0
    }).format(Number(price) || 0);
}


// =====================================================
// HTML ESCAPE
// =====================================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


// =====================================================
// PROPERTY DESCRIPTIONS
// =====================================================

function getPropertyDescription(property) {

    const descriptions = {

        Hawaii: `Discover an exceptional residence in ${property.location}, Hawaii. This property combines distinctive island character with thoughtfully designed living spaces. Enjoy the surrounding scenery, generous accommodation and the appeal of Hawaii's unique coastal lifestyle.`,

        Colorado: `Experience elevated living in ${property.location}, Colorado. This residence offers an opportunity to enjoy the region's remarkable mountain scenery, outdoor lifestyle and distinctive residential character.`,

        Texas: `Discover an impressive residence in ${property.location}, Texas. Featuring generous accommodation and an attractive residential setting, this property offers space, comfort and the character of Texas living.`,

        Arizona: `Explore desert-inspired luxury in ${property.location}, Arizona. This residence brings together spacious interiors, distinctive architectural character and the remarkable surroundings of the Arizona desert.`,

        California: `Discover exceptional California living in ${property.location}. This property offers an appealing combination of residential comfort, distinctive design and access to the area's renowned lifestyle and surroundings.`,

        Florida: `Enjoy the appeal of Florida living with this residence in ${property.location}. Its generous accommodation and attractive setting offer an opportunity to experience the region's distinctive lifestyle.`,

        Virginia: `Explore this distinguished residence in ${property.location}, Virginia. Combining generous living space with the character of its surroundings, this property offers an appealing residential opportunity.`,

        Tennessee: `Discover a remarkable home in ${property.location}, Tennessee. With its spacious accommodation and distinctive residential character, this property offers an opportunity to enjoy the appeal of Tennessee living.`
    };

    return descriptions[property.state] ||
        `Discover this property in ${property.location}, ${property.state}, United States.`;
}


// =====================================================
// PROPERTY AMENITIES
// =====================================================

function getPropertyAmenities(property) {

    const common = [
        "Spacious living areas",
        "Modern kitchen",
        "Private parking",
        "Outdoor living space",
        "Quality interior finishes",
        "Landscaped surroundings"
    ];

    const typeAmenities = {

        Estate: [
            "Expansive private grounds",
            "Multiple entertaining spaces",
            "Dedicated guest accommodation"
        ],

        Mansion: [
            "Grand reception areas",
            "Luxury primary suite",
            "Multiple living spaces"
        ],

        Villa: [
            "Private outdoor terrace",
            "Open-plan living",
            "Private garden"
        ],

        Penthouse: [
            "Elevated views",
            "Private terrace",
            "Premium residential setting"
        ],

        Beachfront: [
            "Coastal setting",
            "Outdoor entertaining area",
            "Scenic views"
        ],

        Waterfront: [
            "Waterfront setting",
            "Outdoor entertaining space",
            "Scenic surroundings"
        ],

        "Mountain Retreat": [
            "Mountain surroundings",
            "Scenic outdoor spaces",
            "Private retreat setting"
        ],

        "Modern Home": [
            "Contemporary architecture",
            "Open-plan interiors",
            "Modern finishes"
        ],

        House: [
            "Comfortable family spaces",
            "Private outdoor area",
            "Residential neighbourhood"
        ]
    };

    return [
        ...common,
        ...(typeAmenities[property.type] || [])
    ];
}


// =====================================================
// PROPERTY GALLERY
// =====================================================

function getPropertyGallery(property) {

    const images = Array.isArray(property.gallery) && property.gallery.length
        ? property.gallery
        : [property.image];

    return [...new Set(images.filter(Boolean))].slice(0, 5);

}


// =====================================================
// SET TEXT HELPER
// =====================================================

function setDetailsText(id, value) {

    const element = document.getElementById(id);

    if (element) {
        element.textContent = value ?? "";
    }
}


// =====================================================
// LOAD PROPERTY DETAILS
// =====================================================

function loadPropertyDetails() {

    const params = new URLSearchParams(window.location.search);
    const propertyId = Number(params.get("id"));

    const property = VELORA_PROPERTIES.find(
        item => Number(item.id) === propertyId
    );

    // PROPERTY NOT FOUND

    if (!property) {

        document.title = "Property Not Found | Velora Estates";

        const section = document.querySelector(".property-details-section");

        if (section) {
            section.innerHTML = `
                <div class="container" style="padding:100px 20px;text-align:center;">

                    <span class="section-label">VELORA ESTATES</span>

                    <h1>Property Not Found</h1>

                    <p>
                        We couldn't find the property you're looking for.
                        It may have been removed or the link may be incorrect.
                    </p>

                    <a href="properties.html" class="btn btn-primary">
                        Browse Properties
                    </a>

                </div>
            `;
        }

        return;
    }


    // PAGE TITLE

    document.title = `${property.name} | Velora Estates`;


    // BASIC INFORMATION

    setDetailsText("propertyName", property.name);

    setDetailsText(
        "propertyLocation",
        `${property.location}, ${property.state}, USA`
    );

    setDetailsText(
        "propertyPrice",
        formatDetailsPrice(property.price)
    );

    setDetailsText("propertyReference", property.reference);
    setDetailsText("referenceType", property.type);
    setDetailsText("referenceStatus", property.status);
    setDetailsText("referenceDate", property.date);


    // PROPERTY STATUS

    const statusElement = document.getElementById("propertyStatus");

    if (statusElement) {

        statusElement.textContent = property.status;

        statusElement.className = "details-status";

        if (property.status === "Available") {
            statusElement.classList.add("available");
        }

        if (property.status === "Under Contract") {
            statusElement.classList.add("under-contract");
        }

        if (property.status === "Sold") {
            statusElement.classList.add("sold");
        }
    }


    // MAIN IMAGE

    const gallery = getPropertyGallery(property);
    const mainImage = document.getElementById("mainPropertyImage");

    if (mainImage && gallery.length) {

        mainImage.src = gallery[0];
        mainImage.alt = property.name;
        mainImage.loading = "eager";
    }


    // GALLERY THUMBNAILS

    const thumbnails = document.getElementById("galleryThumbnails");

    if (thumbnails) {

        thumbnails.innerHTML = gallery.map((image, index) => `
            <button
                type="button"
                class="gallery-thumbnail ${index === 0 ? "active" : ""}"
                data-gallery-image="${escapeHTML(image)}"
                aria-label="View property image ${index + 1}"
                aria-pressed="${index === 0}"
            >
                <img
                    src="${escapeHTML(image)}"
                    alt="${escapeHTML(property.name)} photograph ${index + 1}"
                    loading="lazy"
                >
            </button>
        `).join("");

        thumbnails.querySelectorAll(".gallery-thumbnail").forEach(button => {

            button.addEventListener("click", function () {

                changeMainImage(
                    this.dataset.galleryImage,
                    this
                );

            });

        });
    }


    // PROPERTY SUMMARY

    setDetailsText("summaryBedrooms", property.bedrooms);
    setDetailsText("summaryBathrooms", property.bathrooms);

    setDetailsText(
        "summaryArea",
        `${Number(property.area).toLocaleString("en-US")} sq ft`
    );

    setDetailsText("summaryType", property.type);


    // PROPERTY DESCRIPTION

    setDetailsText(
        "propertyDescription",
        getPropertyDescription(property)
    );


    // PROPERTY SPECIFICATIONS

    const specifications = document.getElementById("propertySpecifications");

    if (specifications) {

        const specs = [
            ["Property Reference", property.reference],
            ["Property Type", property.type],
            ["Location", property.location],
            ["State", property.state],
            ["Country", "United States"],
            ["Bedrooms", property.bedrooms],
            ["Bathrooms", property.bathrooms],
            [
                "Interior Area",
                `${Number(property.area).toLocaleString("en-US")} sq ft`
            ],
            ["Land Size", `${property.lotSize} acres`],
            ["Year Built", property.yearBuilt],
            ["Availability", property.status]
        ];

        specifications.innerHTML = specs.map(([label, value]) => `
            <div class="specification-item">
                <span>${escapeHTML(label)}</span>
                <strong>${escapeHTML(value)}</strong>
            </div>
        `).join("");
    }


    // PROPERTY AMENITIES

    const amenities = document.getElementById("propertyAmenities");

    if (amenities) {

        amenities.innerHTML = getPropertyAmenities(property).map(item => `
            <li>
                <i class="fas fa-check"></i>
                ${escapeHTML(item)}
            </li>
        `).join("");
    }


    // LOCATION INFORMATION

    setDetailsText("locationName", property.location);

    setDetailsText(
        "locationCountry",
        `${property.state}, United States`
    );

    setDetailsText(
        "locationDescription",
        `This property is located in ${property.location}, ${property.state}, United States. Contact our team for further information about the surrounding area and property location.`
    );


    // GOOGLE MAPS LINK

    const mapLink = document.getElementById("mapLink");

    if (mapLink) {

        const mapQuery = encodeURIComponent(
            `${property.location}, ${property.state}, USA`
        );

        mapLink.href =
            `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

        mapLink.target = "_blank";
        mapLink.rel = "noopener noreferrer";
    }


    // RELATED PROPERTIES

    loadRelatedProperties(property);


    // ENQUIRY PROPERTY

    const enquiryProperty = document.getElementById("enquiryProperty");

    if (enquiryProperty) {

        enquiryProperty.value =
            `${property.name} (${property.reference})`;
    }


    // PROPERTY ACTION BUTTONS

    const actionButtons = document.querySelectorAll(".details-action");

    actionButtons.forEach(button => {

        if (property.status === "Sold") {

            if (button.getAttribute("onclick")?.includes("Purchase Interest")) {

                button.disabled = true;
                button.innerHTML = "Property Sold";
            }

        }

        if (property.status === "Under Contract") {

            if (button.getAttribute("onclick")?.includes("Purchase Interest")) {

                button.innerHTML =
                    `Under Contract <i class="fas fa-info-circle"></i>`;
            }

        }

    });

}


// =====================================================
// CHANGE MAIN GALLERY IMAGE
// =====================================================

function changeMainImage(image, button) {

    const mainImage = document.getElementById("mainPropertyImage");

    if (mainImage) {
        mainImage.src = image;
    }

    document.querySelectorAll(".gallery-thumbnail").forEach(item => {

        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");

    });

    if (button) {

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

    }
}


// =====================================================
// RELATED PROPERTIES
// =====================================================

function loadRelatedProperties(currentProperty) {

    const container = document.getElementById("relatedProperties");

    if (!container) return;

    const related = VELORA_PROPERTIES

        .filter(property => {

            return (
                property.id !== currentProperty.id &&
                property.status !== "Sold" &&
                (
                    property.state === currentProperty.state ||
                    property.type === currentProperty.type
                )
            );

        })

        .sort((a, b) => Number(b.featured) - Number(a.featured))

        .slice(0, 3);


    if (!related.length) {

        container.innerHTML = `
            <p>No similar properties are currently listed.</p>
        `;

        return;
    }


    container.innerHTML = related.map(property => `

        <article class="property-card">

            <div class="property-image">

                <img
                    src="${escapeHTML(property.image)}"
                    alt="${escapeHTML(property.name)}"
                    loading="lazy"
                >

                <span class="property-status ${property.status === "Under Contract" ? "under-contract" : "available"}">
                    ${escapeHTML(property.status)}
                </span>

            </div>

            <div class="property-info">

                <span class="property-location">
                    <i class="fas fa-location-dot"></i>
                    ${escapeHTML(property.location)}, ${escapeHTML(property.state)}
                </span>

                <h3>${escapeHTML(property.name)}</h3>

                <div class="property-features">
                    <span>${property.bedrooms} Beds</span>
                    <span>${property.bathrooms} Baths</span>
                    <span>${Number(property.area).toLocaleString("en-US")} sq ft</span>
                </div>

                <div class="property-bottom">

                    <h4>${formatDetailsPrice(property.price)}</h4>

                    <a href="property-details.html?id=${encodeURIComponent(property.id)}">
                        View Details
                        <i class="fas fa-arrow-right"></i>
                    </a>

                </div>

            </div>

        </article>

    `).join("");

}


// =====================================================
// PROPERTY ENQUIRY MODAL
// =====================================================

function openPropertyModal(type) {

    const modal = document.getElementById("propertyModal");

    if (!modal) return;

    const propertyId = Number(
        new URLSearchParams(window.location.search).get("id")
    );

    const property = VELORA_PROPERTIES.find(
        item => Number(item.id) === propertyId
    );

    if (!property) return;


    // PREVENT PURCHASE INTEREST FOR SOLD PROPERTIES

    if (property.status === "Sold" && type === "Purchase Interest") {

        alert("This property is marked as sold. You can still enquire about similar properties.");

        return;
    }


    const enquiryType = document.getElementById("enquiryType");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const viewingDateGroup = document.getElementById("viewingDateGroup");
    const viewingDate = document.getElementById("viewingDate");


    if (enquiryType) {
        enquiryType.value = type;
    }

    if (modalTitle) {
        modalTitle.textContent = type;
    }

    if (modalDescription) {

        modalDescription.textContent =
            `Submit your ${type.toLowerCase()} request concerning ${property.name}.`;
    }

    if (viewingDateGroup) {

        viewingDateGroup.style.display =
            type === "Viewing" ? "block" : "none";
    }

    if (viewingDate) {

        viewingDate.required = type === "Viewing";

        const today = new Date().toISOString().split("T")[0];

        viewingDate.min = today;
    }


    // RESET SUCCESS MESSAGE

    const success = document.getElementById("formSuccess");

    if (success) {
        success.hidden = true;
    }

    const form = document.getElementById("propertyEnquiryForm");

    if (form) {
        form.hidden = false;
    }


    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


// =====================================================
// CLOSE PROPERTY MODAL
// =====================================================

function closePropertyModal() {

    const modal = document.getElementById("propertyModal");

    if (modal) {

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");

    }

    document.body.style.overflow = "";

}


// =====================================================
// MODAL CLICK EVENTS
// =====================================================

document.addEventListener("click", function (event) {

    const modal = document.getElementById("propertyModal");

    if (!modal) return;

    if (event.target === modal) {
        closePropertyModal();
    }

});


// =====================================================
// ESCAPE KEY
// =====================================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closePropertyModal();
    }

});


// =====================================================
// PROPERTY ENQUIRY FORM - WEB3FORMS
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("propertyEnquiryForm");

    if (!form) return;

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!form.reportValidity()) return;

        const submitButton = form.querySelector('[type="submit"]');
        const originalButtonText = submitButton ? submitButton.innerHTML : "";

        const customerName = document.getElementById("customerName");
        const customerEmail = document.getElementById("customerEmail");
        const customerPhone = document.getElementById("customerPhone");
        const viewingDate = document.getElementById("viewingDate");
        const customerMessage = document.getElementById("customerMessage");
        const enquiryType = document.getElementById("enquiryType");
        const enquiryProperty = document.getElementById("enquiryProperty");


        // INFORMATION TO SEND TO WEB3FORMS

        const payload = {

            access_key: "9f5949af-95c2-4274-a38b-6a31458d8313",

            subject: `New ${enquiryType?.value || "Property"} Enquiry - Velora Estates`,

            from_name: "VELORA ESTATES Website",

            name: customerName?.value.trim() || "",

            email: customerEmail?.value.trim() || "",

            replyto: customerEmail?.value.trim() || "",

            phone: customerPhone?.value.trim() || "",

            viewing_date: viewingDate?.value || "Not specified",

            enquiry_type: enquiryType?.value || "General Enquiry",

            property: enquiryProperty?.value || "Not specified",

            message: customerMessage?.value.trim() || "No additional message provided",

            submitted_at: new Date().toLocaleString()

        };


        try {

            // DISABLE BUTTON WHILE SENDING

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Sending Enquiry...";
            }


            // SEND TO WEB3FORMS

            const response = await fetch("https://api.web3forms.com/submit", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },

                body: JSON.stringify(payload)

            });


            const result = await response.json();


            // CHECK RESPONSE

            if (!response.ok || !result.success) {

                throw new Error(
                    result.message || "The enquiry could not be sent."
                );

            }


            // SHOW SUCCESS ONLY AFTER WEB3FORMS CONFIRMS SUBMISSION

            form.hidden = true;

            const success = document.getElementById("formSuccess");

            if (success) {

                success.hidden = false;

                const successHeading = success.querySelector("h3");
                const successParagraph = success.querySelector("p");

                if (successHeading) {

                    successHeading.textContent =
                        "Enquiry Sent Successfully";

                }

                if (successParagraph) {

                    successParagraph.textContent =
                        "Thank you for contacting Velora Estates. Your enquiry has been submitted to our property team.";

                }

            } else {

                alert(
                    "Thank you. Your enquiry has been submitted successfully."
                );

            }


        } catch (error) {

            console.error("Web3Forms submission error:", error);

            alert(
                "We couldn't send your enquiry just now. Please check your internet connection and try again."
            );


            // RESTORE BUTTON IF SUBMISSION FAILS

            if (submitButton) {

                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;

            }

        }

    });

});


// =====================================================
// INITIALISE PROPERTY DETAILS
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    if (
        typeof VELORA_PROPERTIES === "undefined" ||
        typeof PROPERTY_IMAGES === "undefined"
    ) {

        console.error(
            "Velora property database was not loaded. Check the script order in property-details.html."
        );

        return;
    }

    loadPropertyDetails();

});