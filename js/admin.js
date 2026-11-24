// =============================================
// VELORA ESTATES
// ADMIN DASHBOARD ENGINE
// DEMONSTRATION VERSION
// =============================================


const STORAGE_SOURCES = [

    {
        key: "velora_contact_enquiries",
        type: "General"
    },

    {
        key: "velora_land_enquiries",
        type: "Land"
    },

    {
        key: "velora_development_enquiries",
        type: "Development"
    },

    {
        key: "velora_location_enquiries",
        type: "Location"
    },

    {
        key: "velora_appointment_requests",
        type: "Appointment"
    }

];


let allRecords = [];

let selectedRecord = null;


// =============================================
// SAFE STORAGE READER
// =============================================

function readStorage(key) {

    try {

        const data = JSON.parse(localStorage.getItem(key));

        return Array.isArray(data) ? data : [];

    } catch (error) {

        console.warn("Could not read storage:", key);

        return [];

    }

}


// =============================================
// LOAD ALL RECORDS
// =============================================

function loadAllRecords() {

    allRecords = [];


    STORAGE_SOURCES.forEach(source => {

        const records = readStorage(source.key);


        records.forEach((record, index) => {

            const category = source.type === "General"
                ? record.category || "General"
                : source.type;


            allRecords.push({

                ...record,

                reference:
                    record.id || `${source.type.toUpperCase()}-${index + 1}`,

                sourceKey: source.key,

                sourceIndex: index,

                category: category,

                isAppointment:
                    source.type === "Appointment"

            });

        });

    });


    allRecords.sort((a, b) => {

        const dateA = new Date(
            a.submittedAt || a.createdAt || 0
        ).getTime();

        const dateB = new Date(
            b.submittedAt || b.createdAt || 0
        ).getTime();

        return dateB - dateA;

    });


    updateDashboard();

}


// =============================================
// CATEGORY NORMALISATION
// =============================================

function normaliseCategory(category) {

    const value = String(category || "").toLowerCase();


    if (value.includes("land")) return "Land";

    if (value.includes("development") || value.includes("construction")) {
        return "Development";
    }

    if (value.includes("location")) return "Location";

    if (
        value.includes("property") ||
        value.includes("residential") ||
        value.includes("commercial")
    ) {
        return "Property";
    }

    if (value.includes("appointment")) return "Appointment";

    return "General";

}


// =============================================
// STATUS NORMALISATION
// =============================================

function getStatus(record) {

    if (record.status) return record.status;

    if (record.isAppointment) return "Pending Review";

    return "New";

}


function getStatusClass(status) {

    switch (status) {

        case "In Progress":
            return "status-progress";

        case "Contacted":
            return "status-contacted";

        case "Resolved":
            return "status-resolved";

        case "Pending Review":
            return "status-pending";

        default:
            return "status-new";

    }

}


// =============================================
// DATE FORMAT
// =============================================

function formatDate(dateValue) {

    if (!dateValue) return "—";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString(undefined, {

        day: "2-digit",
        month: "short",
        year: "numeric"

    });

}


// =============================================
// SAFE TEXT
// =============================================

function safeText(value) {

    if (value === null || value === undefined || value === "") {
        return "—";
    }

    return String(value);

}


// =============================================
// DASHBOARD STATISTICS
// =============================================

function updateDashboard() {

    const enquiries = allRecords.filter(
        record => !record.isAppointment
    );

    const appointments = allRecords.filter(
        record => record.isAppointment
    );


    const newCount = enquiries.filter(
        record => getStatus(record) === "New"
    ).length;


    const progressCount = allRecords.filter(
        record => getStatus(record) === "In Progress"
    ).length;


    document.getElementById("totalEnquiries").textContent =
        enquiries.length;


    document.getElementById("newEnquiries").textContent =
        newCount;


    document.getElementById("totalAppointments").textContent =
        appointments.length;


    document.getElementById("inProgressEnquiries").textContent =
        progressCount;


    document.getElementById("sidebarEnquiryCount").textContent =
        enquiries.length;


    document.getElementById("appointmentTotal").textContent =
        appointments.length;


    document.getElementById("appointmentPending").textContent =
        appointments.filter(record =>
            getStatus(record) === "Pending Review"
        ).length;


    renderRecentEnquiries();

    renderCategoryBreakdown();

    renderEnquiriesTable();

    renderAppointmentsTable();

}


// =============================================
// RECENT ENQUIRIES
// =============================================

function renderRecentEnquiries() {

    const tbody = document.getElementById(
        "recentEnquiriesBody"
    );


    const recent = allRecords
        .filter(record => !record.isAppointment)
        .slice(0, 5);


    if (!recent.length) {

        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="empty-cell">
                    No enquiries recorded yet.
                </td>
            </tr>
        `;

        return;

    }


    tbody.replaceChildren();


    recent.forEach(record => {

        const row = document.createElement("tr");


        const customerCell = document.createElement("td");

        customerCell.className = "customer-cell";


        const customerName = document.createElement("strong");

        customerName.textContent = safeText(record.name);


        const customerEmail = document.createElement("small");

        customerEmail.textContent = safeText(record.email);


        customerCell.append(customerName, customerEmail);


        const categoryCell = document.createElement("td");

        categoryCell.textContent = normaliseCategory(record.category);


        const dateCell = document.createElement("td");

        dateCell.textContent = formatDate(record.submittedAt);


        const statusCell = document.createElement("td");

        statusCell.append(createStatusBadge(getStatus(record)));


        row.append(
            customerCell,
            categoryCell,
            dateCell,
            statusCell
        );


        tbody.appendChild(row);

    });

}


// =============================================
// STATUS BADGE
// =============================================

function createStatusBadge(status) {

    const badge = document.createElement("span");

    badge.className = `status-badge ${getStatusClass(status)}`;

    badge.textContent = status;

    return badge;

}


// =============================================
// CATEGORY BREAKDOWN
// =============================================

function renderCategoryBreakdown() {

    const container = document.getElementById(
        "categoryBreakdown"
    );


    const enquiries = allRecords.filter(
        record => !record.isAppointment
    );


    const categories = [

        "Property",
        "Land",
        "Development",
        "Location",
        "General"

    ];


    if (!enquiries.length) {

        container.textContent = "No category data available.";

        return;

    }


    container.replaceChildren();


    categories.forEach(category => {

        const count = enquiries.filter(record => {

            return normaliseCategory(record.category) === category;

        }).length;


        const percentage = enquiries.length
            ? (count / enquiries.length) * 100
            : 0;


        const row = document.createElement("div");

        row.className = "category-row";


        const top = document.createElement("div");

        top.className = "category-row-top";


        const label = document.createElement("span");

        label.textContent = category;


        const number = document.createElement("span");

        number.textContent = count;


        top.append(label, number);


        const track = document.createElement("div");

        track.className = "category-track";


        const fill = document.createElement("div");

        fill.className = "category-fill";

        fill.style.width = `${percentage}%`;


        track.appendChild(fill);

        row.append(top, track);

        container.appendChild(row);

    });

}


// =============================================
// ENQUIRY TABLE
// =============================================

function renderEnquiriesTable() {

    const tbody = document.getElementById(
        "enquiriesTableBody"
    );


    const search = document.getElementById(
        "enquirySearch"
    ).value.toLowerCase().trim();


    const category = document.getElementById(
        "enquiryCategoryFilter"
    ).value;


    const status = document.getElementById(
        "enquiryStatusFilter"
    ).value;


    const enquiries = allRecords.filter(record => {

        if (record.isAppointment) return false;


        const customerText = [

            record.name,
            record.email,
            record.reference,
            record.subject,
            record.message

        ].join(" ").toLowerCase();


        const matchesSearch = customerText.includes(search);


        const matchesCategory =
            category === "all" ||
            normaliseCategory(record.category) === category;


        const matchesStatus =
            status === "all" ||
            getStatus(record) === status;


        return matchesSearch &&
               matchesCategory &&
               matchesStatus;

    });


    tbody.replaceChildren();


    if (!enquiries.length) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 6;

        cell.className = "empty-cell";

        cell.textContent = "No matching enquiries found.";

        row.appendChild(cell);

        tbody.appendChild(row);

    }


    enquiries.forEach(record => {

        const row = document.createElement("tr");


        const values = [

            record.reference,

            record.name,

            normaliseCategory(record.category),

            formatDate(record.submittedAt)

        ];


        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = safeText(value);

            row.appendChild(cell);

        });


        const statusCell = document.createElement("td");

        statusCell.appendChild(
            createStatusBadge(getStatus(record))
        );


        const actionCell = document.createElement("td");

        const button = document.createElement("button");

        button.className = "view-details-button";

        button.textContent = "View Details";

        button.addEventListener("click", () => {
            openDetails(record);
        });


        actionCell.appendChild(button);


        row.append(statusCell, actionCell);

        tbody.appendChild(row);

    });


    document.getElementById("enquiryResultCount").textContent =
        `${enquiries.length} enquiries`;

}


// =============================================
// APPOINTMENT TABLE
// =============================================

function renderAppointmentsTable() {

    const tbody = document.getElementById(
        "appointmentsTableBody"
    );


    const appointments = allRecords.filter(
        record => record.isAppointment
    );


    tbody.replaceChildren();


    if (!appointments.length) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 7;

        cell.className = "empty-cell";

        cell.textContent = "No appointment requests available.";

        row.appendChild(cell);

        tbody.appendChild(row);

        return;

    }


    appointments.forEach(record => {

        const row = document.createElement("tr");


        const values = [

            record.reference,

            record.name,

            record.appointmentType,

            formatDate(record.date),

            record.time

        ];


        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = safeText(value);

            row.appendChild(cell);

        });


        const statusCell = document.createElement("td");

        statusCell.appendChild(
            createStatusBadge(getStatus(record))
        );


        const actionCell = document.createElement("td");

        const button = document.createElement("button");

        button.className = "view-details-button";

        button.textContent = "View Details";

        button.addEventListener("click", () => {
            openDetails(record);
        });


        actionCell.appendChild(button);

        row.append(statusCell, actionCell);

        tbody.appendChild(row);

    });

}


// =============================================
// OPEN DETAILS MODAL
// =============================================

function setModalText(id, value) {

    document.getElementById(id).textContent = safeText(value);

}


function openDetails(record) {

    selectedRecord = record;


    setModalText("modalCustomerName", record.name);

    setModalText("modalReference", record.reference);

    setModalText("modalCategory",
        record.isAppointment
            ? record.appointmentType
            : record.category
    );

    setModalText("modalEmail", record.email);

    setModalText("modalPhone", record.phone);

    setModalText("modalLocation", record.location);

    setModalText(
        "modalDate",
        formatDate(record.submittedAt || record.date)
    );

    setModalText(
        "modalMessage",
        record.message
    );


    document.getElementById("modalStatus").value =
        getStatus(record);


    document.getElementById("detailsModal").classList.add("active");

}


// =============================================
// CLOSE MODAL
// =============================================

function closeModal() {

    document.getElementById("detailsModal").classList.remove("active");

    selectedRecord = null;

}


document.getElementById("closeDetailsModal")
    .addEventListener("click", closeModal);


document.getElementById("detailsModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeModal();
        }

    });


// =============================================
// SAVE STATUS
// =============================================

document.getElementById("saveEnquiryStatus")
    .addEventListener("click", function() {

        if (!selectedRecord) return;


        const newStatus = document.getElementById(
            "modalStatus"
        ).value;


        const records = readStorage(selectedRecord.sourceKey);


        const original = records[selectedRecord.sourceIndex];


        if (!original) {

            alert("The original record could not be found.");

            return;

        }


        original.status = newStatus;


        try {

            localStorage.setItem(
                selectedRecord.sourceKey,
                JSON.stringify(records)
            );

        } catch (error) {

            alert("The status could not be saved.");

            return;

        }


        closeModal();

        loadAllRecords();

        alert("Enquiry status updated successfully.");

    });


// =============================================
// SECTION NAVIGATION
// =============================================

function openSection(sectionName) {

    document.querySelectorAll(".admin-section")
        .forEach(section => {
            section.classList.remove("active");
        });


    document.querySelectorAll(".admin-nav-link")
        .forEach(link => {
            link.classList.remove("active");
        });


    const targetSection = document.getElementById(
        `${sectionName}Section`
    );


    if (targetSection) {
        targetSection.classList.add("active");
    }


    const matchingLink = document.querySelector(
        `[data-section="${sectionName}"]`
    );


    if (matchingLink) {
        matchingLink.classList.add("active");
    }


    const headings = {

        overview: "Dashboard Overview",

        enquiries: "All Enquiries",

        appointments: "Appointment Requests"

    };


    document.getElementById("pageHeading").textContent =
        headings[sectionName] || "Dashboard";


    document.getElementById("adminSidebar")
        .classList.remove("open");

}


document.querySelectorAll("[data-section]").forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        openSection(this.dataset.section);

    });

});


document.querySelectorAll("[data-open-section]").forEach(button => {

    button.addEventListener("click", function() {

        openSection(this.dataset.openSection);

    });

});


// =============================================
// CATEGORY SHORTCUTS
// =============================================

document.querySelectorAll("[data-category]").forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        openSection("enquiries");


        const category = this.dataset.category;

        const filter = document.getElementById(
            "enquiryCategoryFilter"
        );


        filter.value = category;

        renderEnquiriesTable();

    });

});


// =============================================
// SEARCH AND FILTER EVENTS
// =============================================

document.getElementById("enquirySearch")
    .addEventListener("input", renderEnquiriesTable);


document.getElementById("enquiryCategoryFilter")
    .addEventListener("change", renderEnquiriesTable);


document.getElementById("enquiryStatusFilter")
    .addEventListener("change", renderEnquiriesTable);


// =============================================
// EXPORT CSV
// =============================================

function exportEnquiriesCSV() {

    const records = allRecords.filter(
        record => !record.isAppointment
    );


    if (!records.length) {

        alert("There are no enquiries to export.");

        return;

    }


    const headers = [

        "Reference",
        "Name",
        "Email",
        "Phone",
        "Category",
        "Location",
        "Message",
        "Status",
        "Date Received"

    ];


    function escapeCSV(value) {

        let text = String(value ?? "");

        // Prevent spreadsheet formula execution.

        if (/^[\s]*[=+\-@]/.test(text)) {
            text = "'" + text;
        }

        return `"${text.replace(/"/g, '""')}"`;

    }


    const rows = records.map(record => [

        record.reference,

        record.name,

        record.email,

        record.phone,

        record.category,

        record.location,

        record.message,

        getStatus(record),

        record.submittedAt

    ]);


    const csv = [

        headers,

        ...rows

    ].map(row => row.map(escapeCSV).join(",")).join("\n");


    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );


    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "velora-enquiries.csv";

    link.click();

    URL.revokeObjectURL(url);

}


document.getElementById("exportEnquiries")
    .addEventListener("click", exportEnquiriesCSV);


document.getElementById("exportEnquiriesTwo")
    .addEventListener("click", exportEnquiriesCSV);


// =============================================
// SIDEBAR TOGGLE
// =============================================

document.getElementById("sidebarToggle")
    .addEventListener("click", function() {

        document.getElementById("adminSidebar")
            .classList.toggle("open");

    });


// =============================================
// CURRENT DATE
// =============================================

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString(undefined, {

        weekday: "long",

        day: "numeric",

        month: "long",

        year: "numeric"

    });


// =============================================
// INITIALISE DASHBOARD
// =============================================

loadAllRecords();