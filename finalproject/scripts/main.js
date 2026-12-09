// Shared entry ES module across index.html, services.html, and contact.html
import { initNavigation } from "./navigation.js";
import { recordVisit, getSavedSolutionIds } from "./storage.js";
import { fetchSolutions, renderSolutionCards, initSolutionModal } from "./solutions.js";
import { initContactPage } from "./contact.js";

document.addEventListener("DOMContentLoaded", async () => {
    initNavigation();
    setCurrentYear();
    initContactPage();

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    recordVisit(currentPage);

    const featuredContainer = document.querySelector("#featured-list");
    const catalogContainer = document.querySelector("#solutions-list");
    const modal = document.querySelector("#solution-modal");
    const modalController = initSolutionModal(modal);

    if (featuredContainer) {
        const solutions = await fetchSolutions();
        renderSolutionCards(featuredContainer, solutions, {
            limit: 3,
            onSelect: (item) => modalController.open(item)
        });
    }

    if (catalogContainer) {
        const solutions = await fetchSolutions();
        initCatalogView(catalogContainer, solutions, modalController);
    }
});

function initCatalogView(container, solutions, modalController) {
    const filterButtons = document.querySelectorAll(".catalog-filter");
    const statusEl = document.querySelector("#catalog-status");
    const savedCountEl = document.querySelector("#saved-count");
    let currentFilter = "all";

    const updateSavedCounter = (savedIds) => {
        if (savedCountEl) {
            savedCountEl.textContent = String(savedIds.length);
        }
    };

    const applyFilter = (filterValue) => {
        currentFilter = filterValue;
        const savedIds = getSavedSolutionIds();
        updateSavedCounter(savedIds);

        let filtered = solutions;
        if (filterValue === "saved") {
            filtered = solutions.filter((item) => savedIds.includes(item.id));
        } else if (filterValue !== "all") {
            filtered = solutions.filter((item) => item.category === filterValue);
        }

        if (statusEl) {
            const label = filterValue === "all"
                ? "All Solutions"
                : filterValue === "saved"
                    ? "Saved Solutions"
                    : filterValue;
            statusEl.textContent = `Showing ${filtered.length} of ${solutions.length} solutions (${label}).`;
        }

        renderSolutionCards(container, filtered, {
            onSelect: (item) => modalController.open(item),
            onToggleSave: (updatedIds) => {
                updateSavedCounter(updatedIds);
                if (currentFilter === "saved") {
                    applyFilter("saved");
                }
            }
        });
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => {
                const isSelected = b === btn;
                b.classList.toggle("current-filter", isSelected);
                b.classList.toggle("primary-action", isSelected);
                b.classList.toggle("secondary-action", !isSelected);
                b.setAttribute("aria-pressed", String(isSelected));
            });
            applyFilter(btn.dataset.filter);
        });
    });

    applyFilter("all");
}

function setCurrentYear() {
    const yearEl = document.querySelector("#currentyear");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}