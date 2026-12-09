// Fetch JSON data with try...catch, render cards via array methods + template literals, and manage <dialog>
import { getSavedSolutionIds, toggleSavedSolutionId, saveSelectedService } from "./storage.js";

const DATA_URL = "data/solutions.json";

export async function fetchSolutions() {
    try {
        const response = await fetch(DATA_URL);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} while loading ${DATA_URL}`);
        }
        const data = await response.json();
        return Array.isArray(data) ? data : (data.solutions || []);
    } catch (error) {
        console.error("Error fetching solutions:", error);
        return [];
    }
}

export function renderSolutionCards(container, items, options = {}) {
    if (!container) {
        return;
    }

    const { limit = null, onSelect = null, onToggleSave = null } = options;
    const savedIds = getSavedSolutionIds();
    const listToRender = typeof limit === "number" ? items.slice(0, limit) : items;

    if (!listToRender.length) {
        container.innerHTML = `<p class="catalog-empty">No solutions match this view right now. Try another filter or contact an advisor.</p>`;
        return;
    }

    container.innerHTML = listToRender
        .map((item) => {
            const isSaved = savedIds.includes(item.id);
            const deliverablesPreview = Array.isArray(item.deliverables)
                ? item.deliverables.slice(0, 2).join(", ")
                : String(item.deliverables || "");

            return `
                <article class="solution-entry" data-id="${item.id}">
                    <div>
                        <h2>${item.name}</h2>
                        <p>${item.summary}</p>
                        <ul class="solution-specs">
                            <li><strong>Category:</strong> ${item.category}</li>
                            <li><strong>Ideal For:</strong> ${item.idealFor}</li>
                            <li><strong>Timeline:</strong> ${item.timeline}</li>
                            <li><strong>Starting Scope:</strong> ${item.startingPrice}</li>
                            <li><strong>Key Deliverables:</strong> ${deliverablesPreview}</li>
                        </ul>
                    </div>
                    <div class="solution-actions">
                        <button type="button" class="secondary-action solution-details" data-id="${item.id}">View Details</button>
                        <button type="button" class="primary-action solution-save" data-id="${item.id}" aria-pressed="${isSaved}">
                            ${isSaved ? "Saved" : "Save"}
                        </button>
                    </div>
                </article>
            `;
        })
        .join("");

    container.querySelectorAll(".solution-details").forEach((btn) => {
        btn.addEventListener("click", () => {
            const found = items.find((entry) => String(entry.id) === btn.dataset.id);
            if (found && typeof onSelect === "function") {
                onSelect(found);
            }
        });
    });

    container.querySelectorAll(".solution-save").forEach((btn) => {
        btn.addEventListener("click", () => {
            const updated = toggleSavedSolutionId(btn.dataset.id);
            const nowSaved = updated.includes(btn.dataset.id);
            btn.textContent = nowSaved ? "Saved" : "Save";
            btn.setAttribute("aria-pressed", String(nowSaved));
            if (typeof onToggleSave === "function") {
                onToggleSave(updated);
            }
        });
    });
}

export function initSolutionModal(modalElement) {
    if (!modalElement) {
        return { open: () => {} };
    }

    const closeButton = modalElement.querySelector("#close-modal");
    const categoryEl = modalElement.querySelector("#modal-category");
    const titleEl = modalElement.querySelector("#modal-title");
    const summaryEl = modalElement.querySelector("#modal-summary");
    const idealEl = modalElement.querySelector("#modal-ideal");
    const timelineEl = modalElement.querySelector("#modal-timeline");
    const priceEl = modalElement.querySelector("#modal-price");
    const deliverablesEl = modalElement.querySelector("#modal-deliverables");
    const requestLink = modalElement.querySelector(".dialog-actions a");

    if (closeButton) {
        closeButton.addEventListener("click", () => modalElement.close());
    }

    modalElement.addEventListener("click", (event) => {
        if (event.target === modalElement) {
            modalElement.close();
        }
    });

    return {
        open(item) {
            if (categoryEl) categoryEl.textContent = item.category;
            if (titleEl) titleEl.textContent = item.name;
            if (summaryEl) summaryEl.textContent = item.summary;
            if (idealEl) idealEl.textContent = item.idealFor;
            if (timelineEl) timelineEl.textContent = item.timeline;
            if (priceEl) priceEl.textContent = item.startingPrice || "Custom scope";
            if (deliverablesEl) {
                deliverablesEl.textContent = Array.isArray(item.deliverables)
                    ? item.deliverables.join(" • ")
                    : String(item.deliverables || "");
            }
            if (requestLink) {
                requestLink.addEventListener("click", () => saveSelectedService(item.name), { once: true });
            }

            if (typeof modalElement.showModal === "function") {
                modalElement.showModal();
            } else {
                modalElement.setAttribute("open", "");
            }
        }
    };
}