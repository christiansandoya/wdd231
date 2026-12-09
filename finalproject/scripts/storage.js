// LocalStorage helper module for client-side persistence
const KEYS = {
    VISIT_INFO: "virtualia_visit_info",
    SAVED_IDS: "virtualia_saved_solutions",
    SELECTED_SERVICE: "virtualia_selected_service"
};

export function recordVisit(pageName) {
    const previous = readJson(KEYS.VISIT_INFO, {});
    const updated = {
        lastPage: pageName,
        lastVisit: new Date().toISOString(),
        visits: (previous.visits || 0) + 1
    };
    writeJson(KEYS.VISIT_INFO, updated);
    return updated;
}

export function getSavedSolutionIds() {
    return readJson(KEYS.SAVED_IDS, []);
}

export function toggleSavedSolutionId(id) {
    const current = getSavedSolutionIds();
    const exists = current.includes(id);
    const next = exists ? current.filter((item) => item !== id) : [...current, id];
    writeJson(KEYS.SAVED_IDS, next);
    return next;
}

export function saveSelectedService(serviceName) {
    try {
        localStorage.setItem(KEYS.SELECTED_SERVICE, serviceName);
    } catch {
        // Ignore storage restrictions
    }
}

export function getSelectedService() {
    try {
        return localStorage.getItem(KEYS.SELECTED_SERVICE) || "";
    } catch {
        return "";
    }
}

function readJson(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function writeJson(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Ignore storage restrictions
    }
}