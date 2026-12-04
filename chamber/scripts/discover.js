import { places } from "../data/places.mjs";

const VISIT_STORAGE_KEY = "chamberDiscoverLastVisit";
const MS_PER_DAY = 1000 * 60 * 60 * 24;

// 1. Referencias al elemento <dialog> en discover.html
const placeDialog = document.querySelector("#place-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCategory = document.querySelector("#dialog-category");
const dialogAddress = document.querySelector("#dialog-address");
const dialogDescription = document.querySelector("#dialog-description");
const dialogHighlights = document.querySelector("#dialog-highlights");
const closeDialogBtn = document.querySelector("#close-dialog-btn");

function openPlaceModal(place) {
  if (!placeDialog) return;

  dialogTitle.textContent = place.name;
  dialogCategory.textContent = place.category ? `Focus: ${place.category}` : "Lima Landmark";
  dialogAddress.textContent = place.address;
  dialogDescription.textContent = place.description;
  dialogHighlights.textContent = place.highlights || "";
  dialogHighlights.hidden = !place.highlights;

  placeDialog.showModal();
}

if (placeDialog && closeDialogBtn) {
  closeDialogBtn.addEventListener("click", () => placeDialog.close());

  placeDialog.addEventListener("click", (event) => {
    if (event.target === placeDialog) {
      placeDialog.close();
    }
  });
}

function renderVisitMessage(container) {
  if (!container) return;

  const now = Date.now();
  const previousVisitRaw = localStorage.getItem(VISIT_STORAGE_KEY);

  if (!previousVisitRaw) {
    container.textContent = "Welcome! Let us know if you have any questions.";
  } else {
    const previousVisit = Number(previousVisitRaw);
    const elapsedMs = Math.max(0, now - previousVisit);

    if (elapsedMs < MS_PER_DAY) {
      container.textContent = "Back so soon! Awesome!";
    } else {
      const daysAgo = Math.floor(elapsedMs / MS_PER_DAY);
      const unit = daysAgo === 1 ? "day" : "days";
      container.textContent = `You last visited ${daysAgo} ${unit} ago.`;
    }
  }

  localStorage.setItem(VISIT_STORAGE_KEY, String(now));
}

function createPlaceCard(place, index) {
  const card = document.createElement("article");
  card.className = "discover-card";
  card.style.gridArea = `card${index + 1}`;

  const title = document.createElement("h2");
  title.textContent = place.name;

  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.src = place.image;
  img.alt = `${place.name} in Lima`;
  img.width = 300;
  img.height = 201;

  if (index > 0) {
    img.loading = "lazy";
  }

  figure.appendChild(img);

  const address = document.createElement("address");
  address.textContent = place.address;

  const description = document.createElement("p");
  description.textContent = place.description;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Learn More";

  // 2. Conexión del botón con el modal del lugar
  button.addEventListener("click", () => {
    openPlaceModal(place);
  });

  card.append(title, figure, address, description, button);
  return card;
}

function renderPlaces(container, items) {
  if (!container) return;

  const fragment = document.createDocumentFragment();
  items.forEach((place, index) => {
    fragment.appendChild(createPlaceCard(place, index));
  });

  container.replaceChildren(fragment);
}

const visitBanner = document.querySelector("#visit-message");
const cardsContainer = document.querySelector("#discover-cards");

renderVisitMessage(visitBanner);
renderPlaces(cardsContainer, places);