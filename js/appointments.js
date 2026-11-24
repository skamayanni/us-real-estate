// =====================================
// VELORA ESTATES
// APPOINTMENTS SYSTEM
// =====================================


// =====================================
// ELEMENTS
// =====================================

const appointmentForm = document.getElementById(
    "veloraAppointmentForm"
);

const appointmentDate = document.getElementById(
    "appointmentDate"
);

const appointmentType = document.getElementById(
    "appointmentType"
);

const appointmentMessage = document.getElementById(
    "appointmentFormMessage"
);


// =====================================
// SET MINIMUM APPOINTMENT DATE
// =====================================

function getLocalDateString() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


if (appointmentDate) {

    appointmentDate.min = getLocalDateString();

}


// =====================================
// APPOINTMENT TYPE SHORTCUTS
// =====================================

const appointmentShortcuts = document.querySelectorAll(
    "[data-appointment]"
);

appointmentShortcuts.forEach(link => {

    link.addEventListener("click", function() {

        const selectedType = this.dataset.appointment;

        if (appointmentType) {

            appointmentType.value = selectedType;

        }

    });

});


// =====================================
// FORM SUBMISSION
// =====================================

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const formData = new FormData(appointmentForm);


        // Recheck the selected date.

        if (formData.get("date") < getLocalDateString()) {

            appointmentMessage.textContent =
                "Please select today or a future date.";

            appointmentMessage.style.color = "#b42318";

            return;

        }


        // Build appointment request.

        const appointment = {

            id: "VELORA-" + Date.now(),

            appointmentType: formData.get("appointmentType"),

            name: formData.get("name"),

            email: formData.get("email"),

            phone: formData.get("phone"),

            meetingMethod: formData.get("meetingMethod"),

            location: formData.get("location"),

            reference: formData.get("reference"),

            date: formData.get("date"),

            time: formData.get("time"),

            message: formData.get("message"),

            status: "Pending Review",

            submittedAt: new Date().toISOString()

        };


        // Local storage key.

        const STORAGE_KEY = "velora_appointment_requests";


        let appointments = [];


        try {

            appointments = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || [];

            if (!Array.isArray(appointments)) {

                appointments = [];

            }

        } catch (error) {

            appointments = [];

        }


        // Save request.

        appointments.push(appointment);


        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(appointments)
            );

        } catch (error) {

            appointmentMessage.textContent =
                "We couldn't save your request. Please try again.";

            appointmentMessage.style.color = "#b42318";

            return;

        }


        // Display confirmation.

        appointmentMessage.textContent =
            `Your demonstration appointment request (${appointment.id}) has been saved locally. It is pending review and has not been confirmed or transmitted to Velora Estates.`;

        appointmentMessage.style.color = "#277443";


        // Reset form.

        appointmentForm.reset();


        // Restore minimum date.

        appointmentDate.min = getLocalDateString();

    });

}