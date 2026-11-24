// =====================================
// VELORA ESTATES
// CONTACT PAGE
// =====================================


// =====================================
// BUSINESS CONTACT SETTINGS
// =====================================

// Replace these with the verified business contact details.

const VELORA_CONTACT = {

    whatsapp: "",

    email: ""

};


// =====================================
// WHATSAPP CONTACT
// =====================================

const whatsappLink = document.getElementById(
    "whatsappContactLink"
);

if (whatsappLink) {

    if (VELORA_CONTACT.whatsapp) {

        whatsappLink.href =
            `https://wa.me/${VELORA_CONTACT.whatsapp.replace(/\D/g, "")}`;

        whatsappLink.target = "_blank";

        whatsappLink.rel = "noopener noreferrer";

    } else {

        whatsappLink.addEventListener("click", function(event) {

            event.preventDefault();

            alert(
                "Please configure the Velora Estates WhatsApp number in js/contact.js."
            );

        });

    }

}


// =====================================
// CONTACT FORM
// =====================================

const contactForm = document.getElementById(
    "veloraContactForm"
);


if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const formData = new FormData(contactForm);


        const enquiry = {

            id: Date.now(),

            name: formData.get("name"),

            email: formData.get("email"),

            phone: formData.get("phone"),

            category: formData.get("category"),

            location: formData.get("location"),

            subject: formData.get("subject"),

            message: formData.get("message"),

            submittedAt: new Date().toISOString(),

            status: "New"

        };


        const STORAGE_KEY = "velora_contact_enquiries";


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


        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(enquiries)
            );

        } catch (error) {

            const message = document.getElementById(
                "contactFormMessage"
            );

            message.textContent =
                "Your enquiry could not be saved. Please try again.";

            message.style.color = "#b42318";

            return;

        }


        const message = document.getElementById(
            "contactFormMessage"
        );


        message.textContent =
            "Your demonstration enquiry has been saved successfully in this browser. It has not been transmitted to Velora Estates.";

        message.style.color = "#277443";


        contactForm.reset();

    });

}