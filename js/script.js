
/* =====================================
   WATERWISE - JAVASCRIPT
===================================== */

// Application data
let usageRecords = JSON.parse(
    localStorage.getItem("waterRecords") || "[]"
);

let household = JSON.parse(
    localStorage.getItem("waterHousehold") || "null"
);

let pendingRecord = null;


// =====================================
// 1. INITIALIZATION
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    displayCurrentDate();
    setDefaultDate();
    loadHousehold();
    setupNavigation();
    updateDashboard();
    updateHistory();
    updateAnalytics();

});


// =====================================
// 2. DISPLAY CURRENT DATE
// =====================================

function displayCurrentDate() {

    const dateElement = document.getElementById("current-date");

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}


// =====================================
// 3. SET DEFAULT USAGE DATE
// =====================================

function getLocalDateString() {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function setDefaultDate() {

    document.getElementById("usage-date").value =
        getLocalDateString();

}


// =====================================
// 4. PAGE NAVIGATION
// =====================================

function setupNavigation() {

    const navigationLinks = document.querySelectorAll(".nav-link");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const page = link.dataset.page;

            showPage(page);

        });

    });

    document.querySelectorAll("[data-go]").forEach(function (button) {

        button.addEventListener("click", function () {

            showPage(button.dataset.go);

        });

    });

}


function showPage(pageName) {

    const sections = document.querySelectorAll(".page-section");

    sections.forEach(function (section) {
        section.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    document.querySelectorAll(".nav-link").forEach(function (link) {

        link.classList.toggle(
            "active",
            link.dataset.page === pageName
        );

    });

    const headings = {
        home: "Welcome to WaterWise",
        dashboard: "Household Dashboard",
        calculator: "Water Usage Calculator",
        analytics: "Water Usage Analytics",
        history: "Usage History",
        tips: "Water Saving Tips",
        about: "About Project"
    };

    document.getElementById("page-heading").textContent =
        headings[pageName] || "WaterWise";

    document.getElementById("breadcrumb-name").textContent =
        headings[pageName] || "Home";

    // Refresh page data
    if (pageName === "dashboard") updateDashboard();
    if (pageName === "history") updateHistory();
    if (pageName === "analytics") updateAnalytics();

}


// =====================================
// 5. HOUSEHOLD DETAILS
// =====================================

document.getElementById("save-household")
    .addEventListener("click", function () {

        const name = document.getElementById("household-name").value.trim();

        const members = Number(
            document.getElementById("member-count").value
        );

        const message = document.getElementById("household-message");

        if (!name) {
            message.textContent = "Please enter household name.";
            return;
        }

        if (!Number.isInteger(members) || members < 1) {
            message.textContent = "Enter a valid number of members.";
            return;
        }

        household = {
            name: name,
            members: members
        };

        localStorage.setItem(
            "waterHousehold",
            JSON.stringify(household)
        );

        message.textContent = "Household details saved successfully!";

        updateDashboard();

    });


function loadHousehold() {

    if (household) {

        document.getElementById("household-name").value =
            household.name;

        document.getElementById("member-count").value =
            household.members;

    }

}


// =====================================
// 6. CALCULATION METHOD SELECTION
// =====================================

const methodSelect = document.getElementById("method");

methodSelect.addEventListener("change", function () {

    const method = methodSelect.value;

    document.getElementById("manual-input")
        .classList.toggle("hidden", method !== "manual");

    document.getElementById("activity-input")
        .classList.toggle("hidden", method !== "activity");

});


// =====================================
// 7. WATER USAGE CALCULATION
// =====================================

const waterForm = document.getElementById("water-form");

waterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const activity = document.getElementById("activity").value;

    const method = document.getElementById("method").value;

    const date = document.getElementById("usage-date").value;

    if (!activity || !date) {
        alert("Please complete all required fields.");
        return;
    }

    let waterUsage = 0;

    // Manual calculation
    if (method === "manual") {

        const litres = Number(
            document.getElementById("manual-litres").value
        );

        if (!Number.isFinite(litres) || litres <= 0) {
            alert("Please enter a valid water quantity.");
            return;
        }

        waterUsage = litres;

    }

    // Activity-based calculation
    else {

        const rate = Number(
            document.getElementById("flow-rate").value
        );

        const duration = Number(
            document.getElementById("duration").value
        );

        const frequency = Number(
            document.getElementById("frequency").value
        );

        if (
            !Number.isFinite(rate) || rate <= 0 ||
            !Number.isFinite(duration) || duration <= 0 ||
            !Number.isInteger(frequency) || frequency < 1
        ) {

            alert("Please enter valid activity details.");
            return;

        }

        waterUsage = rate * duration * frequency;

    }

    waterUsage = Number(waterUsage.toFixed(2));

    // Prepare record
    pendingRecord = {

        id: Date.now(),

        activity: activity,

        method: method,

        usage: waterUsage,

        date: date

    };

    // Display result
    document.getElementById("result-value").textContent =
        waterUsage.toLocaleString("en-IN") + " L";

    document.getElementById("result-description").textContent =
        activity + " consumption calculated successfully.";

    document.getElementById("calculation-result")
        .classList.remove("hidden");

});


// =====================================
// 8. SAVE USAGE RECORD
// =====================================

document.getElementById("save-record")
    .addEventListener("click", function () {

        if (!pendingRecord) {
            alert("Please calculate water usage first.");
            return;
        }

        usageRecords.push(pendingRecord);

        localStorage.setItem(
            "waterRecords",
            JSON.stringify(usageRecords)
        );

        alert("Water usage record saved successfully!");

        pendingRecord = null;

        waterForm.reset();

        document.getElementById("calculation-result")
            .classList.add("hidden");

        document.getElementById("manual-input")
            .classList.remove("hidden");

        document.getElementById("activity-input")
            .classList.add("hidden");

        setDefaultDate();

        updateDashboard();
        updateHistory();
        updateAnalytics();

    });


// =====================================
// 9. DASHBOARD STATISTICS
// =====================================

function updateDashboard() {

    const today = getLocalDateString();

    const todayRecords = usageRecords.filter(
        record => record.date === today
    );

    const dailyTotal = todayRecords.reduce(
        (total, record) => total + record.usage,
        0
    );

    const monthlyTotal = usageRecords
        .filter(record => record.date.startsWith(today.substring(0, 7)))
        .reduce((total, record) => total + record.usage, 0);

    const members = household ? household.members : 1;

    document.getElementById("dash-daily").textContent =
        dailyTotal.toLocaleString("en-IN") + " L";

    document.getElementById("dash-monthly").textContent =
        monthlyTotal.toLocaleString("en-IN") + " L";

    document.getElementById("dash-person").textContent =
        (dailyTotal / members).toFixed(2) + " L";

    document.getElementById("dash-activities").textContent =
        todayRecords.length;

    updateBreakdown(todayRecords);

}


// =====================================
// 10. ACTIVITY-WISE BREAKDOWN
// =====================================

function groupByActivity(records) {

    const grouped = {};

    records.forEach(function (record) {

        grouped[record.activity] =
            (grouped[record.activity] || 0) + record.usage;

    });

    return grouped;

}


function updateBreakdown(records) {

    const container = document.getElementById("activity-breakdown");

    const grouped = groupByActivity(records);

    const activities = Object.entries(grouped);

    if (activities.length === 0) {

        container.innerHTML =
            '<p class="empty-message">No usage records available. Add your first calculation.</p>';

        return;

    }

    const total = activities.reduce(
        (sum, item) => sum + item[1],
        0
    );

    container.innerHTML = activities.map(function ([name, value]) {

        const percentage = total > 0
            ? (value / total) * 100
            : 0;

        return `
            <div class="breakdown-item">

                <div class="breakdown-info">
                    <span>${name}</span>
                    <strong>${value.toFixed(2)} L</strong>
                </div>

                <div class="progress-track">
                    <div class="progress-fill"
                         style="width: ${percentage}%">
                    </div>
                </div>

            </div>
        `;

    }).join("");

}


// =====================================
// 11. USAGE HISTORY
// =====================================

function updateHistory() {

    const tbody = document.getElementById("history-body");

    if (usageRecords.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="empty-message">
                    No usage records available.
                </td>
            </tr>
        `;

        return;

    }

    const sortedRecords = [...usageRecords].sort(
        (a, b) => b.date.localeCompare(a.date) || b.id - a.id
    );

    tbody.innerHTML = sortedRecords.map(function (record) {

        const date = new Date(record.date + "T00:00:00");

        const formattedDate = date.toLocaleDateString("en-IN");

        return `
            <tr>
                <td>${formattedDate}</td>
                <td>${record.activity}</td>
                <td>${record.method === "manual" ? "Manual" : "Activity Based"}</td>
                <td><strong>${record.usage.toFixed(2)} L</strong></td>
            </tr>
        `;

    }).join("");

}


// =====================================
// 12. ANALYTICS
// =====================================

function updateAnalytics() {

    const container = document.getElementById("analytics-chart");

    const today = getLocalDateString();

    const todayRecords = usageRecords.filter(
        record => record.date === today
    );

    const grouped = groupByActivity(todayRecords);

    const activities = Object.entries(grouped);

    if (activities.length === 0) {

        container.innerHTML =
            '<p class="empty-message">Add usage records to view analytics.</p>';

        return;

    }

    const maxValue = Math.max(
        ...activities.map(item => item[1])
    );

    container.innerHTML = activities.map(function ([name, value]) {

        const percentage = maxValue > 0
            ? (value / maxValue) * 100
            : 0;

        return `
            <div class="chart-row">

                <span>${name}</span>

                <div class="progress-track">
                    <div class="progress-fill"
                         style="width: ${percentage}%">
                    </div>
                </div>

                <span class="chart-value">
                    ${value.toFixed(2)} L
                </span>

            </div>
        `;

    }).join("");

}
