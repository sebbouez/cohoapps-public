// PowerDocs Pages : onglets du Markdown (# [Windows](#tab/windows)). Sans ce script, tous les panneaux restent visibles.
(function () {
    var KEY = 'pwp.tab.';
    var groups = document.querySelectorAll('[data-pwp-tabs]');

    function read(id) {
        try { return localStorage.getItem(KEY + id); } catch (e) { return null; }
    }

    function write(id, value) {
        try { localStorage.setItem(KEY + id, value); } catch (e) { /* stockage indisponible : le choix vaut pour cette page */ }
    }

    // Affiche l'onglet de ce nom dans le groupe, s'il en a un ; renvoie vrai si c'est le cas.
    function show(group, name, focus) {
        var tabs = group.querySelectorAll(':scope > .pwp-tablist > .pwp-tab');
        var found = null;
        tabs.forEach(function (tab) {
            if (tab.dataset.tab === name && !found) { found = tab; }
        });
        if (!found) { return false; }
        tabs.forEach(function (tab) {
            var active = tab === found;
            tab.setAttribute('aria-selected', active ? 'true' : 'false');
            tab.tabIndex = active ? 0 : -1;
            document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
        });
        if (focus) { found.focus(); }
        return true;
    }

    // Choisir un onglet l'affiche dans tous les groupes de la page qui en ont un du même nom.
    function select(name, source, focus) {
        groups.forEach(function (group) { show(group, name, focus && group === source); });
        write('last', name);
    }

    groups.forEach(function (group) {
        group.classList.add('pwp-tabs-ready');
        var tabs = Array.prototype.slice.call(group.querySelectorAll(':scope > .pwp-tablist > .pwp-tab'));
        var remembered = read('last');
        if (!remembered || !show(group, remembered, false)) { show(group, tabs[0].dataset.tab, false); }

        tabs.forEach(function (tab, index) {
            tab.addEventListener('click', function () { select(tab.dataset.tab, group, false); });
            tab.addEventListener('keydown', function (event) {
                var next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
                if (next === undefined) { return; }
                event.preventDefault();
                select(tabs[(next + tabs.length) % tabs.length].dataset.tab, group, true);
            });
        });
    });
})();
