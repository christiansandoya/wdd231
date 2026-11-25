document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);

    const fieldMap = {
        first: "first",
        last: "last",
        email: "email",
        phone: "phone",
        organization: "organization",
        timestamp: "timestamp"
    };

    Object.entries(fieldMap).forEach(([paramKey, elementId]) => {
        const target = document.getElementById(elementId);
        const value = params.get(paramKey);

        if (target && value) {
            target.textContent = value;
        }
    });
});