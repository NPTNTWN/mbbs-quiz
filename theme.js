// Apply the shared appearance preference before painting.
(function () {
    const key = "mbbsquiz:appearance";
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    let preference = "system";
    try {
        const saved = localStorage.getItem(key);
        if (saved === "light" || saved === "dark") preference = saved;
    } catch (e) {}

    function apply() {
        document.documentElement.dataset.theme = preference === "system"
            ? (system.matches ? "dark" : "light") : preference;
    }
    apply();
    if (system.addEventListener) system.addEventListener("change", apply);
    else system.addListener(apply);

    document.addEventListener("DOMContentLoaded", function () {
        const select = document.getElementById("appearance-select");
        select.value = preference;
        select.addEventListener("change", function () {
            preference = select.value;
            apply();
            try { localStorage.setItem(key, preference); } catch (e) {}
        });
    });
})();
