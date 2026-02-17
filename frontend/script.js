function cleanText(text) {
    if (!text) return "";
    return text.replace(/\*\*/g, ""); // remove markdown bold
}

async function loadAlerts() {

    const response = await fetch("/alerts");
    const data = await response.json();

    const tableBody = document.getElementById("alerts");
    tableBody.innerHTML = "";

    data.forEach(alert => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${new Date(alert.created_at).toLocaleString()}</td>
            <td>${alert.device_name}</td>
            <td>${alert.temperature}</td>
            <td>${alert.pressure}</td>
            <td>${alert.voltage}</td>
            <td>${alert.alert_type}</td>
            <td class="${alert.severity}">${alert.severity}</td>
            <td class="explanation">${cleanText(alert.ai_explanation)}</td>
        `;

        tableBody.appendChild(row);
    });
}

loadAlerts();
setInterval(loadAlerts, 5000);
