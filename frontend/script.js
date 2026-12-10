const API_URL = "http://localhost:5000/api/leads";
let editingLeadId = null;

const authHeaders = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${localStorage.getItem("adminToken")}`
};

if (!localStorage.getItem("adminToken")) {
    window.location.href = "login.html";
}
// Check follow-up date status
function formatFollowUpDate(dateValue) {
    if (!dateValue) return "-";

    const [year, month, day] = dateValue.split("T")[0]
        .split("-").map(Number);

    const followUp = new Date(year, month - 1, day);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const dateText = followUp.toLocaleDateString();

    if (followUp < today) {
    return `<span class="followup-overdue">Overdue - ${dateText}</span>`;
}

if (followUp.getTime() === today.getTime()) {
    return `<span class="followup-today">Due Today - ${dateText}</span>`;
}

return `<span class="followup-upcoming">Upcoming - ${dateText}</span>`;
}
// Load leads from MongoDB
async function loadLeads() {
    try {
        const response = await fetch(API_URL, {
    headers: authHeaders
});

      if (response.status === 401) {
    localStorage.removeItem("adminToken");
    window.location.href = "login.html";
    return;
}

if (!response.ok) {
    throw new Error("Failed to fetch leads");
}

        const leads = await response.json();

        // Update dashboard statistics
        document.getElementById("totalLeads").textContent = leads.length;

        document.getElementById("newLeads").textContent =
            leads.filter(lead => lead.status === "New").length;
        document.getElementById("contactedLeads").textContent =
            leads.filter(lead => lead.status === "Contacted").length;
        document.getElementById("interestedLeads").textContent =
            leads.filter(lead => lead.status === "Interested").length;
        document.getElementById("lostLeads").textContent =
            leads.filter(lead => lead.status === "Lost").length;

        document.getElementById("convertedLeads").textContent =
            leads.filter(lead => lead.status === "Converted").length;
        const convertedLeads = leads.filter(lead => lead.status === "Converted").length;
        const totalLeads = leads.length;
        const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(2) : 0;
        document.getElementById("conversionRate").textContent = `${conversionRate}%`;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

const dueToday = leads.filter(lead => {
    if (!lead.followUpDate) return false;

    const followUp = new Date(lead.followUpDate);
    followUp.setHours(0, 0, 0, 0);

    return followUp.getTime() === today.getTime();
});

document.getElementById("followUpsToday").textContent =
    dueToday.length;
    const overdueFollowUps = leads.filter(lead => {
    if (!lead.followUpDate) return false;

    const followUp = new Date(lead.followUpDate);
    followUp.setHours(0, 0, 0, 0);

    return followUp < today;
});

document.getElementById("overdueFollowUps").textContent =
    overdueFollowUps.length;
        // Display leads in the table
        const tableBody = document.getElementById("leadsTableBody");

        if (leads.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6">No leads found.</td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = leads.map(lead => `
            <tr>
                <td>${escapeHTML(lead.name)}</td>
                <td>${escapeHTML(lead.email)}</td>
                <td>${escapeHTML(lead.phone)}</td>
                <td>${escapeHTML(lead.company || "-")}</td>
                <td>${escapeHTML(lead.status)}</td>
                <td>${formatFollowUpDate(lead.followUpDate)}</td>
                <td>${escapeHTML(lead.notes || "-")}</td>
                <td>
                    <button class="edit-btn" data-id="${lead._id}">Edit</button>
    <button class="delete-btn" data-id="${lead._id}">Delete</button>
</td>
            </tr>
        `).join("");

    } catch (error) {
        console.error("Error loading leads:", error);
    }
}

// Protect table content from HTML injection
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Load dashboard when page opens
loadLeads();
// Show the Add Lead form
document.getElementById("addLeadBtn").addEventListener("click", () => {
    document.getElementById("leadFormContainer").style.display = "block";
});

// Hide the form when Cancel is clicked
document.getElementById("cancelLeadBtn").addEventListener("click", () => {
    document.getElementById("leadFormContainer").style.display = "none";
    document.getElementById("leadForm").reset();
    document.querySelector("#leadFormContainer h3").textContent = "Add New Lead";
document.querySelector("#leadForm button[type='submit']").textContent = "Save Lead";
});

// Save a new lead
document.getElementById("leadForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const newLead = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        company: document.getElementById("company").value,
        status: document.getElementById("status").value,
        notes: document.getElementById("notes").value,
        followUpDate: document.getElementById("followUpDate").value
    };
    // Validate lead information
if (!newLead.name.trim()) {
    alert("Please enter the lead's name.");
    return;
}

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newLead.email)) {
    alert("Please enter a valid email address.");
    return;
}

if (!newLead.phone.trim()) {
    alert("Please enter a phone number.");
    return;
}

    try {
        const url = editingLeadId
    ? `${API_URL}/${editingLeadId}`
    : API_URL;

const method = editingLeadId ? "PUT" : "POST";

const response = await fetch(url, {
    method: method,
           headers: authHeaders,
            body: JSON.stringify(newLead)
        });

        if (!response.ok) {
            throw new Error("Failed to save lead");
        }

        alert(editingLeadId ? "Lead updated successfully!" : "Lead added successfully!");
        editingLeadId = null;

        document.getElementById("leadForm").reset();
        document.getElementById("leadFormContainer").style.display = "none";

        loadLeads();

    } catch (error) {
        console.error(error);
        alert("Could not add lead. Please try again.");
    }
});
// Delete a lead
document.getElementById("leadsTableBody").addEventListener("click", async (event) => {
    if (event.target.classList.contains("delete-btn")) {
        const leadId = event.target.dataset.id;

        if (!confirm("Are you sure you want to delete this lead?")) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/${leadId}`, {
                method: "DELETE",
                headers: authHeaders
            });

            if (!response.ok) {
                throw new Error("Failed to delete lead");
            }

            alert("Lead deleted successfully!");
            loadLeads();

        } catch (error) {
            console.error(error);
            alert("Could not delete lead.");
        }
    }
});
// Edit an existing lead
document.getElementById("leadsTableBody").addEventListener("click", async (event) => {
    if (event.target.classList.contains("edit-btn")) {
        const leadId = event.target.dataset.id;

        try {
            const response = await fetch(`${API_URL}/${leadId}`, {
    headers: authHeaders
});
            if (!response.ok) {
                throw new Error("Failed to fetch lead");
            }

            const lead = await response.json();
            editingLeadId = leadId;

            document.getElementById("name").value = lead.name;
            document.getElementById("email").value = lead.email;
            document.getElementById("phone").value = lead.phone;
            document.getElementById("company").value = lead.company || "";
            document.getElementById("status").value = lead.status;
            document.getElementById("notes").value = lead.notes || "";
document.getElementById("followUpDate").value =
    lead.followUpDate ? lead.followUpDate.split("T")[0] : "";
            document.getElementById("leadFormContainer").style.display = "block";
            document.querySelector("#leadFormContainer h3").textContent = "Edit Lead";
            document.querySelector("#leadForm button[type='submit']").textContent = "Update Lead";

        } catch (error) {
            console.error(error);
            alert("Could not load lead details.");
        }
    }
});
// Search and filter leads together
function applyFilters() {
    const searchTerm = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const selectedStatus = document
        .getElementById("statusFilter")
        .value;

    const rows = document.querySelectorAll("#leadsTableBody tr");

    rows.forEach(row => {
        const rowText = row.textContent.toLowerCase();
        const status = row.cells[4]?.textContent.trim();

        const matchesSearch = rowText.includes(searchTerm);

        const matchesStatus =
            selectedStatus === "All" || status === selectedStatus;

        row.style.display =
            matchesSearch && matchesStatus ? "" : "none";
    });
}

// Search listener
document.getElementById("searchInput")
    .addEventListener("input", applyFilters);

// Status filter listener
document.getElementById("statusFilter")
    .addEventListener("change", applyFilters);
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("adminToken");
    window.location.href = "login.html";
});