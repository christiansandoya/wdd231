// Handle URLSearchParams on confirmation page and prefill selected service from localStorage
import { getSelectedService } from "./storage.js";

export function initContactPage() {
    const serviceSelect = document.querySelector("#service-interest");
    if (serviceSelect) {
        const savedService = getSelectedService();
        if (savedService) {
            const matchedOption = Array.from(serviceSelect.options).find(
                (opt) => savedService.toLowerCase().includes(opt.value.toLowerCase()) && opt.value !== ""
            );
            if (matchedOption) {
                serviceSelect.value = matchedOption.value;
            }
        }
    }

    const detailsContainer = document.querySelector("#submitted-details");
    if (detailsContainer) {
        renderSearchParams(detailsContainer);
    }
}

function renderSearchParams(container) {
    const params = new URLSearchParams(window.location.search);
    const fields = [
        { key: "fullName", label: "Full Name" },
        { key: "email", label: "Work Email" },
        { key: "company", label: "Company / Venture" },
        { key: "serviceInterest", label: "Area of Interest" },
        { key: "timeline", label: "Target Timeline" },
        { key: "message", label: "Project Details" }
    ];

    fields.forEach((field) => {
        const rawValue = params.get(field.key);
        const value = rawValue && rawValue.trim() ? rawValue.trim() : "Not provided";
        const row = document.createElement("div");
        const label = document.createElement("dt");
        const detail = document.createElement("dd");
        label.textContent = field.label;
        detail.textContent = value;
        row.append(label, detail);
        container.append(row);
    });
}
