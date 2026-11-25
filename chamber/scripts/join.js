document.addEventListener("DOMContentLoaded", () => {
    const timestampInput = document.querySelector("#timestamp");
    if (timestampInput) {
        timestampInput.value = new Date().toLocaleString("en-US", {
            dateStyle: "medium",
            timeStyle: "medium"
        });
    }

    const openButtons = document.querySelectorAll(".open-modal-btn[data-modal]");
    openButtons.forEach((button) => {
        const modalId = button.dataset.modal;
        const dialog = document.getElementById(modalId);

        if (dialog && typeof dialog.showModal === "function") {
            button.addEventListener("click", () => {
                dialog.showModal();
            });

            const closeButton = dialog.querySelector(".close-modal-btn");
            if (closeButton) {
                closeButton.addEventListener("click", () => {
                    dialog.close();
                });
            }
        }
    });
});