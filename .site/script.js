// Script du site Coho Apps : thème Day/Night/System, recherche, sommaire de page, sélecteur de version,
// filtres de tableaux, blocs de code, bloc de téléchargement et onglets verticaux de l'accueil.

// =========================================================
// Onglets verticaux de l'accueil : élément <coho-vertical-tabs>
//
//   <coho-vertical-tabs>
//     <coho-vertical-tab id="annotations" title="…" subtitle="…" detail-title="…" link-text="…" link-url="…"
//                        image-src="…" image-alt="…" badge-text="…" active>description</coho-vertical-tab>
//   </coho-vertical-tabs>
// =========================================================
class CohoVerticalTabs extends HTMLElement {
    connectedCallback() {
        if (this.classList.contains('is-enhanced')) return;

        const tabs = Array.from(this.querySelectorAll(':scope > coho-vertical-tab')).map((tab, index) => ({
            key: tab.id || `tab-${index + 1}`,
            title: tab.getAttribute('title') || '',
            subtitle: tab.getAttribute('subtitle') || '',
            detailTitle: tab.getAttribute('detail-title') || tab.getAttribute('title') || '',
            linkText: tab.getAttribute('link-text') || 'Explore',
            linkUrl: tab.getAttribute('link-url') || '',
            imageSrc: tab.getAttribute('image-src') || '',
            imageAlt: tab.getAttribute('image-alt') || '',
            badgeText: tab.getAttribute('badge-text') || '',
            active: tab.hasAttribute('active'),
            description: tab.innerHTML.trim()
        }));
        if (tabs.length === 0) return;
        if (!tabs.some(tab => tab.active)) tabs[0].active = true;

        const element = (tag, className, text) => {
            const node = document.createElement(tag);
            if (className) node.className = className;
            if (text) node.textContent = text;
            return node;
        };

        const nav = element('div', 'nav flex-column coho-feature-nav gap-2');
        nav.setAttribute('role', 'tablist');
        nav.setAttribute('aria-orientation', 'vertical');
        const content = element('div', 'tab-content coho-feature-content h-100');

        tabs.forEach(tab => {
            const buttonId = `tab-${tab.key}`;
            const paneId = `pane-${tab.key}`;

            const button = element('button', `nav-link${tab.active ? ' active' : ''} text-start d-flex align-items-center justify-content-between p-3 rounded-3`);
            button.id = buttonId;
            button.type = 'button';
            button.setAttribute('data-bs-toggle', 'pill');
            button.setAttribute('data-bs-target', `#${paneId}`);
            button.setAttribute('role', 'tab');
            button.setAttribute('aria-controls', paneId);
            button.setAttribute('aria-selected', tab.active ? 'true' : 'false');
            const label = element('div', 'feature-nav-text flex-grow-1');
            label.appendChild(element('div', 'feature-nav-title fw-semibold', tab.title));
            if (tab.subtitle) label.appendChild(element('div', 'feature-nav-subtitle small text-muted', tab.subtitle));
            button.appendChild(label);
            button.appendChild(element('i', 'bi bi-chevron-right feature-nav-arrow ms-2'));
            nav.appendChild(button);

            const pane = element('div', `tab-pane fade${tab.active ? ' show active' : ''} h-100`);
            pane.id = paneId;
            pane.setAttribute('role', 'tabpanel');
            pane.setAttribute('aria-labelledby', buttonId);
            pane.tabIndex = 0;
            const card = element('div', 'coho-feature-detail-card p-3 p-md-4 rounded-3 h-100 d-flex flex-column');
            const top = element('div', 'd-flex align-items-center justify-content-between mb-3');
            top.appendChild(tab.badgeText ? element('span', 'badge bg-primary', tab.badgeText) : element('span'));
            if (tab.linkUrl) {
                const link = element('a', 'text-decoration-none small fw-semibold text-primary d-flex align-items-center gap-1', `${tab.linkText} `);
                link.href = siteUrl(tab.linkUrl);
                link.appendChild(element('i', 'bi bi-arrow-right'));
                top.appendChild(link);
            }
            card.appendChild(top);
            card.appendChild(element('h3', 'h4 fw-bold mb-2', tab.detailTitle));
            if (tab.description) {
                const text = element('p', 'text-muted mb-4');
                text.innerHTML = tab.description;
                card.appendChild(text);
            }
            if (tab.imageSrc) {
                const media = element('div', 'feature-media-wrapper mb-4 rounded-3 overflow-hidden border');
                const image = element('img', 'img-fluid w-100');
                image.src = siteUrl(tab.imageSrc);
                image.alt = tab.imageAlt || tab.detailTitle;
                media.appendChild(image);
                card.appendChild(media);
            }
            pane.appendChild(card);
            content.appendChild(pane);
        });

        const row = element('div', 'row g-4');
        const navColumn = element('div', 'col-12 col-lg-4 col-xl-4');
        navColumn.appendChild(nav);
        const contentColumn = element('div', 'col-12 col-lg-8 col-xl-8');
        contentColumn.appendChild(content);
        row.appendChild(navColumn);
        row.appendChild(contentColumn);

        this.replaceChildren(row);
        this.classList.add('is-enhanced', 'container-lg', 'mb-5');
    }
}

// Adresse d'une ressource du site : « /images/a.png » part de la racine du site (attribut data-site-url de <html>).
function siteUrl(url) {
    const base = document.documentElement.getAttribute('data-site-url') || '/';
    return url.startsWith('/') && !url.startsWith('//') ? base + url.substring(1) : url;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', () => {
    // Défini une fois la page lue : les onglets enfants sont alors présents.
    if (window.customElements && !customElements.get('coho-vertical-tabs')) {
        customElements.define('coho-vertical-tabs', CohoVerticalTabs);
    }

    // =========================================================
    // 1. Sélecteur de thème (Day / Night / System)
    // =========================================================
    const getStoredTheme = () => {
        try {
            return localStorage.getItem('theme') || 'system';
        } catch (e) {
            return 'system';
        }
    };
    const setStoredTheme = (theme) => {
        try {
            localStorage.setItem('theme', theme);
        } catch (e) {
            // Stockage indisponible (navigation privée) : le choix vaut pour la page.
        }
    };

    const getSystemTheme = () => window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

    const updateThemeUI = (themeSetting) => {
        const iconMap = {light: 'bi-sun', dark: 'bi-moon-stars', system: 'bi-circle-half'};
        const textMap = {light: 'Day', dark: 'Night', system: 'Auto'};

        const activeIcon = document.getElementById('themeActiveIcon');
        const activeText = document.getElementById('themeActiveText');
        if (activeIcon) activeIcon.className = `bi ${iconMap[themeSetting] || iconMap.system}`;
        if (activeText) activeText.textContent = textMap[themeSetting] || 'Auto';

        document.querySelectorAll('[data-theme-value]').forEach(btn => {
            const selected = btn.getAttribute('data-theme-value') === themeSetting;
            const check = btn.querySelector('.checkmark');
            btn.classList.toggle('active', selected);
            if (check) check.classList.toggle('d-none', !selected);
        });
    };

    const applyTheme = (themeSetting) => {
        const effectiveTheme = themeSetting === 'system' ? getSystemTheme() : themeSetting;
        document.documentElement.setAttribute('data-bs-theme', effectiveTheme);
        updateThemeUI(themeSetting);
    };

    applyTheme(getStoredTheme());

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (getStoredTheme() === 'system') applyTheme('system');
    });

    document.querySelectorAll('[data-theme-value]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedTheme = btn.getAttribute('data-theme-value');
            setStoredTheme(selectedTheme);
            applyTheme(selectedTheme);
        });
    });

    // =========================================================
    // 2. Onglet actif de la barre du haut : celui dont l'adresse contient la page affichée
    // =========================================================
    const currentPath = decodeURIComponent(window.location.pathname);
    let activeLink = null;
    let activeLength = 0;
    document.querySelectorAll('.coho-navbar .navbar-nav a[href]:not([href^="#"])').forEach(link => {
        const url = new URL(link.href, window.location.href);
        if (url.origin !== window.location.origin) return;
        const path = decodeURIComponent(url.pathname);
        // La racine du site contient toutes les pages : elle ne désigne aucune section.
        if (path.length <= siteUrl('/').length || !path.endsWith('/')) return;
        if (currentPath.startsWith(path) && path.length > activeLength) {
            activeLink = link;
            activeLength = path.length;
        }
    });
    if (activeLink) {
        activeLink.classList.add('active');
        const toggle = activeLink.closest('.dropdown')?.querySelector('.dropdown-toggle');
        if (toggle) toggle.classList.add('active');
    }

    // =========================================================
    // 3. Recherche : index JSON généré à la publication, filtré dans le navigateur
    //    [{ "title": "…", "description": "…", "url": "…", "category": "…" }]
    // =========================================================
    const searchInput = document.getElementById('docSearchInput');
    const searchResults = document.getElementById('searchResults');
    const SEARCH_INDEX = 'search.json';
    const MAX_RESULTS = 10;

    if (searchInput && searchResults) {
        let indexPromise = null;
        let debounceTimer;

        // Sans accents ni majuscules : « resume » trouve « Résumé ».
        const normalize = (text) => (text || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

        const loadIndex = () => {
            if (!indexPromise) {
                indexPromise = fetch(siteUrl('/' + SEARCH_INDEX))
                    .then(response => response.ok ? response.json() : [])
                    .then(items => (Array.isArray(items) ? items : []).map(item => ({
                        url: item.url || '',
                        title: item.title || '',
                        category: item.category || '',
                        description: item.description || '',
                        titleText: normalize(item.title),
                        text: normalize(`${item.title} ${item.category} ${item.description}`)
                    })))
                    .catch(() => []);
            }
            return indexPromise;
        };

        const showMessage = (message) => {
            searchResults.innerHTML = `<div class="p-3 text-muted small text-center">${escapeHtml(message)}</div>`;
            searchResults.style.display = 'block';
        };

        const search = async (query) => {
            const terms = normalize(query).split(/\s+/).filter(Boolean);
            const items = await loadIndex();
            // La saisie a changé pendant le chargement de l'index.
            if (searchInput.value.trim() !== query) return;

            const matches = items
                .filter(item => terms.every(term => item.text.includes(term)))
                .map(item => ({item, score: terms.filter(term => item.titleText.includes(term)).length}))
                .sort((a, b) => b.score - a.score)
                .slice(0, MAX_RESULTS);

            if (matches.length === 0) {
                showMessage('No result found');
                return;
            }

            searchResults.innerHTML = matches.map(({item}) => `
                <a href="${escapeHtml(/^(?:[a-z]+:)?\/\//i.test(item.url) ? item.url : siteUrl('/' + item.url.replace(/^\//, '')))}" class="search-result-item">
                    <div class="search-result-title">
                        <span>${escapeHtml(item.title)}</span>
                        <span class="search-result-category">${escapeHtml(item.category)}</span>
                    </div>
                    ${item.description ? `<div class="search-result-desc">${escapeHtml(item.description)}</div>` : ''}
                </a>`).join('');
            searchResults.style.display = 'block';
        };

        searchInput.addEventListener('focus', loadIndex, {once: true});
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            clearTimeout(debounceTimer);

            if (query.length < 2) {
                searchResults.style.display = 'none';
                searchResults.innerHTML = '';
                return;
            }
            debounceTimer = setTimeout(() => search(query), 150);
        });

        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }

    // =========================================================
    // 4. Sommaire « On this page » : les titres de niveau 2 et 3 de l'article, suivis au défilement
    // =========================================================
    const tocBlock = document.getElementById('docOnThisPage');
    const tocList = tocBlock ? tocBlock.querySelector('.on-this-page-list') : null;
    if (tocList) {
        const headings = Array.from(document.querySelectorAll('.markdown-body h2[id], .markdown-body h3[id]'));
        const entries = headings.map(heading => {
            const item = document.createElement('li');
            item.className = `nav-item ${heading.tagName === 'H3' ? 'heading-level-3' : 'heading-level-2'}`;
            const link = document.createElement('a');
            link.className = 'nav-link';
            link.href = `#${heading.id}`;
            link.textContent = heading.textContent.trim();
            item.appendChild(link);
            tocList.appendChild(item);
            return {link, target: heading};
        });

        if (entries.length > 0) {
            tocBlock.hidden = false;
            const observer = new IntersectionObserver((observed) => {
                observed.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    const current = entries.find(h => h.target === entry.target);
                    if (current) {
                        entries.forEach(h => h.link.classList.remove('active'));
                        current.link.classList.add('active');
                    }
                });
            }, {rootMargin: '0px 0px -70% 0px'});
            entries.forEach(h => observer.observe(h.target));
        }
    }

    // =========================================================
    // 5. Sélecteur de version : la même page dans l'autre version si elle existe, sinon l'accueil de la version
    //    (les options portent l'adresse d'une page de chaque version : /dev/vista/_26.9.0.0/…)
    // =========================================================
    const versionSelect = document.getElementById('docVersionSelect');
    if (versionSelect) {
        const versionOf = (path) => decodeURIComponent(path).split('/').find(s => s.length > 1 && s.startsWith('_')) || '';
        const segments = currentPath.split('/');
        const versionIndex = segments.findIndex(s => s.length > 1 && s.startsWith('_'));

        if (versionIndex >= 0) {
            Array.from(versionSelect.options).forEach(option => {
                option.selected = versionOf(option.value) === segments[versionIndex];
            });
        }

        versionSelect.addEventListener('change', async () => {
            const target = versionSelect.value;
            const targetVersion = versionOf(target);
            if (!target.startsWith('/') || target.startsWith('//')) return;

            if (versionIndex >= 0 && targetVersion) {
                const samePage = segments.map((s, i) => i === versionIndex ? targetVersion : s).map(encodeURIComponent).join('/');
                try {
                    const response = await fetch(samePage, {method: 'HEAD'});
                    if (response.ok) {
                        window.location.href = samePage;
                        return;
                    }
                } catch (e) {
                    // Réseau indisponible : l'accueil de la version.
                }
            }
            window.location.href = target;
        });
    }

    // =========================================================
    // 6. Liens d'ancrage avec copie d'adresse au survol des titres
    // =========================================================
    const copyText = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
        } catch (err) {
            // Contexte non sécurisé ou ancien navigateur.
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.left = '-9999px';
            textarea.style.top = '0';
            document.body.appendChild(textarea);
            textarea.focus();
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
        }
    };

    document.querySelectorAll('.markdown-body h1, .markdown-body h2, .markdown-body h3, .markdown-body h4, .markdown-body h5, .markdown-body h6').forEach(heading => {
        if (!heading.id) {
            const rawText = heading.textContent.trim().toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .replace(/\s+/g, '-');
            if (rawText) heading.id = rawText;
        }
        if (!heading.id) return;

        const anchor = document.createElement('a');
        anchor.className = 'heading-anchor';
        anchor.href = `#${heading.id}`;
        anchor.setAttribute('aria-label', 'Copy hyperlink to this position');
        anchor.title = 'Copy hyperlink to this position';
        anchor.innerHTML = '<i class="bi bi-link-45deg"></i>';

        anchor.addEventListener('click', async (e) => {
            e.preventDefault();
            history.pushState(null, '', `#${heading.id}`);
            await copyText(`${window.location.origin}${window.location.pathname}#${heading.id}`);

            anchor.innerHTML = '<i class="bi bi-check2"></i>';
            anchor.classList.add('copied');
            setTimeout(() => {
                anchor.innerHTML = '<i class="bi bi-link-45deg"></i>';
                anchor.classList.remove('copied');
            }, 1500);
        });

        heading.prepend(anchor);
    });

    // =========================================================
    // 7. Menu de section (tiroir sur mobile) et retour en haut de page
    // =========================================================
    document.querySelectorAll('.doc-sidebar-offcanvas a[href^="#"]').forEach(link => {
        link.addEventListener('click', () => {
            const offcanvasEl = document.getElementById('docSidebarNav');
            if (offcanvasEl && window.bootstrap && bootstrap.Offcanvas) {
                const instance = bootstrap.Offcanvas.getInstance(offcanvasEl);
                if (instance) instance.hide();
            }
        });
    });

    document.querySelectorAll('[data-back-to-top]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({top: 0, behavior: 'smooth'});
        });
    });

    // =========================================================
    // 8. Filtrage des tableaux par produit / colonne (<productfilter />)
    // =========================================================
    const initTableFilters = () => {
        const filterSelects = document.querySelectorAll('select[data-table-filter]');
        const tables = document.querySelectorAll('.markdown-body table');
        if (filterSelects.length === 0 || tables.length === 0) return;

        // Rang de la colonne visée dans un tableau, ou -1.
        const columnIndex = (table, name) => {
            let index = -1;
            table.querySelectorAll('thead th').forEach((th, idx) => {
                const text = th.textContent.trim().toLowerCase();
                if (text === name || text.includes(name)) index = idx;
            });
            return index;
        };

        filterSelects.forEach(select => {
            const targetColName = (select.getAttribute('data-table-filter') || 'products').toLowerCase();
            const uniqueValues = new Set();

            tables.forEach(table => {
                const index = columnIndex(table, targetColName);
                if (index === -1) return;
                table.querySelectorAll('tbody tr').forEach(row => {
                    const cell = row.children[index];
                    if (!cell) return;
                    // Plusieurs produits dans une cellule : séparés par un point-virgule ou une virgule.
                    (cell.textContent || '').split(/[;,]/).map(p => p.trim()).filter(Boolean).forEach(p => uniqueValues.add(p));
                });
            });

            Array.from(uniqueValues).sort((a, b) => a.localeCompare(b, undefined, {sensitivity: 'base'})).forEach(val => {
                const opt = document.createElement('option');
                opt.value = val;
                opt.textContent = val;
                select.appendChild(opt);
            });

            select.addEventListener('change', (e) => {
                const filterVal = e.target.value.trim().toLowerCase();
                tables.forEach(table => {
                    const index = columnIndex(table, targetColName);
                    if (index === -1) return;
                    table.querySelectorAll('tbody tr').forEach(row => {
                        const cell = row.children[index];
                        if (!cell) return;
                        row.style.display = !filterVal || cell.textContent.toLowerCase().includes(filterVal) ? '' : 'none';
                    });
                });
            });
        });
    };

    initTableFilters();

    // =========================================================
    // 9. Barre d'en-tête et bouton Copier des blocs de code
    // =========================================================
    const initCodeBlocks = () => {
        document.querySelectorAll('.markdown-body pre').forEach(preEl => {
            if (preEl.parentElement && preEl.parentElement.classList.contains('code-block-wrapper')) return;

            const codeEl = preEl.querySelector('code') || preEl;

            // Langage d'après la classe (language-json, language-csharp…).
            let lang = '';
            const langMatch = (codeEl.className + ' ' + preEl.className).match(/\blanguage-([\w#+-]+)\b/i);
            if (langMatch) lang = langMatch[1].toLowerCase();

            if (lang === 'cs') lang = 'csharp';
            else if (lang === 'js') lang = 'javascript';
            else if (lang === 'ts') lang = 'typescript';
            else if (lang === 'yml') lang = 'yaml';
            else if (lang === 'md') lang = 'markdown';
            else if (lang === 'sh') lang = 'bash';
            else if (!lang || lang === 'none') lang = 'code';

            const wrapper = document.createElement('div');
            wrapper.className = 'code-block-wrapper';

            const header = document.createElement('div');
            header.className = 'code-block-header';

            const langSpan = document.createElement('span');
            langSpan.className = 'code-block-lang';
            langSpan.textContent = lang;

            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.className = 'code-block-copy-btn';
            copyBtn.setAttribute('aria-label', 'Copy code to clipboard');
            copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> <span>Copy</span>';

            let resetTimer = null;
            copyBtn.addEventListener('click', async () => {
                await copyText(codeEl.textContent || '');

                copyBtn.innerHTML = '<i class="bi bi-check2"></i> <span>Copied!</span>';
                copyBtn.classList.add('copied');

                if (resetTimer) clearTimeout(resetTimer);
                resetTimer = setTimeout(() => {
                    copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> <span>Copy</span>';
                    copyBtn.classList.remove('copied');
                }, 2000);
            });

            header.appendChild(langSpan);
            header.appendChild(copyBtn);

            preEl.parentNode.insertBefore(wrapper, preEl);
            wrapper.appendChild(header);
            wrapper.appendChild(preEl);
        });
    };

    initCodeBlocks();

    // =========================================================
    // 10. Infobulles
    // =========================================================
    if (window.bootstrap && bootstrap.Tooltip) {
        document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => {
            new bootstrap.Tooltip(el, {customClass: 'coho-tooltip'});
        });
    }

    // =========================================================
    // 11. Bloc de téléchargement multi-plateforme (<downloadblock>)
    //     La liste déroulante est construite d'après les plateformes du bloc ; celle du visiteur est présélectionnée.
    // =========================================================
    const initDownloadBlocks = () => {
        const blocks = document.querySelectorAll('[data-download-block]');
        if (blocks.length === 0) return;

        const detectPlatformKey = () => {
            const uaData = navigator.userAgentData;
            if (uaData && uaData.platform) {
                const p = uaData.platform.toLowerCase();
                if (p.includes('win')) return 'windows';
                if (p.includes('mac')) return 'macos';
                if (p.includes('linux')) return 'linux';
                if (p.includes('android')) return 'android';
            }

            const ua = (navigator.userAgent || '').toLowerCase();
            const platform = (navigator.platform || '').toLowerCase();

            if (/android/.test(ua)) return 'android';
            if (/iphone|ipad|ipod/.test(ua)) return 'ios';
            if (/win/.test(platform) || /windows/.test(ua)) return 'windows';
            if (/mac/.test(platform) || /macintosh|mac os x/.test(ua)) return 'macos';
            if (/linux/.test(platform) || /linux/.test(ua)) return 'linux';

            return null;
        };

        const platformNames = {windows: 'Windows', linux: 'Linux', macos: 'macOS', android: 'Android', ios: 'iOS'};
        const platformIcons = {windows: 'bi-windows', linux: 'bi-ubuntu', macos: 'bi-apple', android: 'bi-android2', ios: 'bi-apple'};
        const detectedKey = detectPlatformKey();

        blocks.forEach(block => {
            const dropdown = block.querySelector('[data-download-dropdown]');
            const menu = block.querySelector('[data-download-menu]');
            const btnIcon = block.querySelector('[data-download-btn-icon]');
            const btnLabel = block.querySelector('[data-download-btn-label]');
            const unsupportedPane = block.querySelector('[data-download-unsupported-pane]');
            const panes = Array.from(block.querySelectorAll('[data-download-pane][data-download-platform]'));
            if (!dropdown || !menu || panes.length === 0) return;

            const show = (pane, label, icon) => {
                if (btnLabel) btnLabel.textContent = label;
                if (btnIcon) btnIcon.className = `bi ${icon}`;
                panes.concat(unsupportedPane ? [unsupportedPane] : []).forEach(p => p.classList.toggle('d-none', p !== pane));
            };

            // Une entrée de la liste par plateforme.
            const items = panes.map(pane => {
                const label = pane.getAttribute('data-download-label') || '';
                const icon = pane.getAttribute('data-download-icon') || 'bi-box-seam';

                const item = document.createElement('li');
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'dropdown-item d-flex align-items-center gap-2';
                const glyph = document.createElement('i');
                glyph.className = `bi ${icon} me-1`;
                const text = document.createElement('span');
                text.textContent = label;
                button.appendChild(glyph);
                button.appendChild(text);
                item.appendChild(button);
                menu.appendChild(item);

                const select = () => {
                    items.forEach(other => other.button.classList.toggle('active', other.button === button));
                    show(pane, label, icon);
                };
                button.addEventListener('click', select);
                return {button, select, key: pane.getAttribute('data-download-platform')};
            });

            block.classList.add('is-enhanced');
            dropdown.classList.remove('d-none');

            const detected = detectedKey ? items.find(item => item.key === detectedKey) : null;
            if (detectedKey && !detected && unsupportedPane) {
                // La plateforme du visiteur n'est pas proposée pour ce produit.
                show(unsupportedPane, platformNames[detectedKey] || detectedKey, platformIcons[detectedKey] || 'bi-box-seam');
            } else {
                (detected || items[0]).select();
            }
        });
    };

    initDownloadBlocks();
});
