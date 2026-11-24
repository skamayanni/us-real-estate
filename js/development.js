// =====================================
// VELORA ESTATES
// DEVELOPMENT & CONSTRUCTION
// =====================================

const DEVELOPMENT_SERVICES = [

    {
        title: "Architectural Design",
        description:
            "Explore architectural concepts and thoughtfully designed spaces that reflect your vision and project requirements.",

        image:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Residential Construction",
        description:
            "Plan and develop residential properties, from contemporary private homes to carefully designed luxury residences.",

        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Commercial Development",
        description:
            "Explore development solutions for offices, retail spaces and other commercial property projects.",

        image:
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Renovation & Refurbishment",
        description:
            "Reimagine existing spaces through considered upgrades, modernisation and property improvement projects.",

        image:
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Project Management",
        description:
            "Coordinate development activities, project requirements, timelines and construction stages.",

        image:
            "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Interior Design",
        description:
            "Bring interiors together through considered layouts, materials, finishes and carefully selected design details.",

        image:
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85"
    }

];


// =====================================
// RENDER SERVICES
// =====================================

const developmentGrid = document.getElementById(
    "developmentServicesGrid"
);

function renderDevelopmentServices() {

    if (!developmentGrid) return;

    developmentGrid.innerHTML = DEVELOPMENT_SERVICES.map(service => `

        <article class="development-service-card">

            <div class="development-service-image">

                <img
                    src="${service.image}"
                    alt="${service.title}"
                    loading="lazy"
                >

            </div>

            <div class="development-service-content">

                <h3>${service.title}</h3>

                <p>${service.description}</p>

                <a href="#consultation" class="service-link">
                    Discuss This Service →
                </a>

            </div>

        </article>

    `).join("");

}


// =====================================
// CONSULTATION FORM
// DEMONSTRATION / LOCAL STORAGE
// =====================================

const developmentForm = document.getElementById(
    "developmentForm"
);

if (developmentForm) {

    developmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const formData = new FormData(developmentForm);

        const enquiry = {

            id: Date.now(),

            name: formData.get("name"),

            email: formData.get("email"),

            phone: formData.get("phone"),

            developmentType: formData.get("developmentType"),

            location: formData.get("location"),

            budget: formData.get("budget"),

            message: formData.get("message"),

            submittedAt: new Date().toISOString()

        };


        const STORAGE_KEY = "velora_development_enquiries";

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
            "developmentFormMessage"
        );

        message.textContent =
            "Your demonstration enquiry has been saved in this browser. It has not been sent to Velora Estates.";

        message.style.color = "#277443";


        developmentForm.reset();

    });

}


// =====================================
// INITIALISE
// =====================================

renderDevelopmentServices();