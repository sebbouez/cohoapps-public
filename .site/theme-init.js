// Applique le thème (Day / Night / System) avant l'affichage de la page, pour éviter un flash de couleurs.
(function () {
    var stored = 'system';
    try {
        stored = localStorage.getItem('theme') || 'system';
    } catch (e) {
        // Stockage indisponible (navigation privée) : thème du système.
    }
    var theme = stored === 'system'
        ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : stored;
    document.documentElement.setAttribute('data-bs-theme', theme);
})();
