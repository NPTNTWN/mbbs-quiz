// Apply the shared appearance preference before painting.
(function () {
    const key = "mbbsquiz:appearance";
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    let preference = "system";
    let button;

    function apply() {
        const theme = preference === "system" ? (system.matches ? "dark" : "light") : preference;
        document.documentElement.dataset.theme = theme;
        if (button) {
            const label = theme === "dark" ? "Switch to Light appearance" : "Switch to Dark appearance";
            button.setAttribute("aria-label", label);
            button.title = label;
        }
    }

    function readPreference() {
        try {
            const saved = localStorage.getItem(key);
            preference = saved === "light" || saved === "dark" ? saved : "system";
        } catch (e) {}
        apply();
    }

    readPreference();
    if (system.addEventListener) system.addEventListener("change", apply);
    else system.addListener(apply);
    window.addEventListener("pageshow", event => {
        if (event.persisted) readPreference();
    });
    window.addEventListener("storage", event => {
        if (event.key === key) readPreference();
    });

    document.addEventListener("DOMContentLoaded", function () {
        button = document.getElementById("appearance-toggle");
        if (!button) return;
        apply();
        button.addEventListener("click", function () {
            preference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
            apply();
            try { localStorage.setItem(key, preference); } catch (e) {}
        });
    });
})();
