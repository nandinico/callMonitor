// Dummy Call Data
const callData = [
    {
        caller: "John Doe",
        number: "9876543210",
        time: "10:30 AM",
        status: "Answered",
        duration: 5
    },
    {
        caller: "Jane Smith",
        number: "9123456789",
        time: "11:00 AM",
        status: "Missed",
        duration: 0
    },
    {
        caller: "Alex Brown",
        number: "9988776655",
        time: "11:45 AM",
        status: "Answered",
        duration: 8
    },
    {
        caller: "Riya Sharma",
        number: "9090909090",
        time: "12:10 PM",
        status: "Answered",
        duration: 6
    }
];

// DOM Elements
const totalCallsEl = document.getElementById("totalCalls");
const answeredCallsEl = document.getElementById("answeredCalls");
const missedCallsEl = document.getElementById("missedCalls");
const totalDurationEl = document.getElementById("totalDuration");
const tableBody = document.getElementById("callTableBody");

// Calculate Summary
function updateSummary() {
    const totalCalls = callData.length;
    const answeredCalls = callData.filter(call => call.status === "Answered").length;
    const missedCalls = callData.filter(call => call.status === "Missed").length;
    const totalDuration = callData.reduce((sum, call) => sum + call.duration, 0);

    totalCallsEl.textContent = totalCalls;
    answeredCallsEl.textContent = answeredCalls;
    missedCallsEl.textContent = missedCalls;
    totalDurationEl.textContent = totalDuration + " min";
}

// Populate Table
function loadCallTable() {
    tableBody.innerHTML = "";

    callData.forEach(call => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${call.caller}</td>
            <td>${call.number}</td>
            <td>${call.time}</td>
            <td class="${call.status === 'Answered' ? 'text-success' : 'text-danger'}">
                ${call.status}
            </td>
        `;

        tableBody.appendChild(row);
    });
}

// Initialize Dashboard
updateSummary();
loadCallTable();
