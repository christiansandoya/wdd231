// Navigation menu and wayfinding module
export function initNavigation() {
    const menuButton = document.querySelector("#menu-button");
    const nav = document.querySelector("#navigation");

    if (menuButton && nav) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-controls", "navigation");

        menuButton.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("navigation-expanded");
            menuButton.classList.toggle("navigation-expanded", isOpen);
            menuButton.setAttribute("aria-expanded", String(isOpen));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && nav.classList.contains("navigation-expanded")) {
                nav.classList.remove("navigation-expanded");
                menuButton.classList.remove("navigation-expanded");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.focus();
            }
        });
    }

    markCurrentPageLink();
}

function markCurrentPageLink() {
    const navLinks = document.querySelectorAll("#navigation a");
    if (!navLinks.length) {
        return;
    }

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        const isActive = href === currentPage;
        link.classList.toggle("current-page", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}