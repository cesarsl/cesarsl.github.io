(() => {
    const LANG_STORAGE_KEY = 'cesarsl-lang';
    const THEME_STORAGE_KEY = 'cesarsl-theme';

    const THEME_COLORS = {
        dark: '#222222',
        light: '#f3f4f5',
    };

    const translations = {
        'pt-BR': {
            title: 'César Souza Liedke | Full Stack Developer & UX Designer',
            aboutTitle: 'Sobre | César Souza Liedke',
            usesTitle: 'Setup | César Souza Liedke',
            description:
                'Unindo engenharia full stack e UX design para criar produtos digitais rápidos, claros e bem resolvidos. Entre em contato por e-mail, GitHub ou LinkedIn.',
            skipLink: 'Ir para o conteúdo principal',
            primaryNav: 'Navegação principal',
            navAbout: 'sobre',
            langGroup: 'Selecionar idioma',
            themeToLight: 'Alternar para tema claro',
            themeToDark: 'Alternar para tema escuro',
            contactNav: 'Canais de contato',
            bio: 'Unindo <span class="bio-accent">engenharia full stack</span> e <span class="bio-accent">UX design</span> para criar produtos digitais rápidos, claros e bem resolvidos.',
            emailAria: 'Enviar e-mail para cesarsl@duck.com',
            copyAria: 'Copiar endereço de e-mail',
            copy: 'Copiar',
            copied: 'Copiado!',
            copiedAnnouncement: 'E-mail cesarsl@duck.com copiado para a área de transferência.',
            githubAria: 'GitHub (abre em nova aba)',
            linkedinAria: 'LinkedIn (abre em nova aba)',
            blogSubtitle: 'Notas sobre engenharia full stack, UX design, filosofia e outras coisas legais.',
            blogFilterGroup: 'Filtrar posts por idioma',
            filterAll: 'Todos',
            rssAria: 'Feed RSS do blog',
            noPostsInFilter: 'Nenhum post neste idioma ainda.',
            noPostsYet: 'Nenhum post publicado ainda. Volte em breve!',
            backToBlog: 'Voltar para o blog',
            tocTitle: 'Neste artigo',
            olderPost: 'Anterior',
            newerPost: 'Próximo',
            copyCode: 'Copiar',
            codeCopied: 'Copiado!',
            notFoundTitle: 'Página não encontrada',
            notFoundDesc: 'A página que você procura não existe ou foi movida.',
            goHome: 'Voltar ao início',
            goBlog: 'Ir para o blog',
            cmdTriggerAria: 'Abrir paleta de comandos',
            cmdDialogAria: 'Paleta de comandos',
            cmdPlaceholder: 'Buscar posts ou executar um comando...',
            cmdClose: 'Fechar',
            cmdNavigate: 'Navegar',
            cmdSelect: 'Abrir',
            cmdNoResults: 'Nenhum resultado encontrado.',
            cmdGroupPosts: 'Posts',
            cmdGroupPages: 'Páginas',
            cmdGroupActions: 'Ações',
            cmdHome: 'Início',
            cmdAbout: 'Sobre',
            cmdUses: 'Setup',
            footerUses: 'Setup',
            fetchFont: 'Fonte',
            fetchMemory: 'Memória',
            fetchDisplays: 'Monitores',
            termPlaceholder: "digite 'help' para explorar",
            cmdBlog: 'Blog',
            cmdRss: 'Feed RSS (PT)',
            cmdSwitchLang: 'Mudar idioma para English',
            cmdCopyEmail: 'Copiar e-mail (cesarsl@duck.com)',
            cmdGithub: 'Abrir GitHub',
            cmdLinkedin: 'Abrir LinkedIn',
        },
        en: {
            title: 'César Souza Liedke | Full Stack Developer & UX Designer',
            aboutTitle: 'About | César Souza Liedke',
            usesTitle: 'Uses | César Souza Liedke',
            description:
                'Full stack engineering and UX design for fast, clear, thoughtful digital products. Connect via email, GitHub, or LinkedIn.',
            skipLink: 'Skip to main content',
            primaryNav: 'Primary navigation',
            navAbout: 'about',
            langGroup: 'Select language',
            themeToLight: 'Switch to light theme',
            themeToDark: 'Switch to dark theme',
            contactNav: 'Contact channels',
            bio: 'Bridging <span class="bio-accent">full stack engineering</span> and <span class="bio-accent">UX design</span> to craft fast, clear, and thoughtful digital products.',
            emailAria: 'Send an email to cesarsl@duck.com',
            copyAria: 'Copy email address',
            copy: 'Copy',
            copied: 'Copied!',
            copiedAnnouncement: 'Email address cesarsl@duck.com copied to clipboard.',
            githubAria: 'GitHub (opens in a new tab)',
            linkedinAria: 'LinkedIn (opens in a new tab)',
            blogSubtitle: 'Notes on full stack engineering, UX design, philosophy, and other fun things.',
            blogFilterGroup: 'Filter posts by language',
            filterAll: 'All',
            rssAria: 'Blog RSS feed',
            noPostsInFilter: 'No posts in this language yet.',
            noPostsYet: 'No posts published yet. Check back soon!',
            backToBlog: 'Back to blog',
            tocTitle: 'On this page',
            olderPost: 'Older',
            newerPost: 'Newer',
            copyCode: 'Copy',
            codeCopied: 'Copied!',
            notFoundTitle: 'Page not found',
            notFoundDesc: "The page you are looking for doesn't exist or has moved.",
            goHome: 'Back to home',
            goBlog: 'Visit blog',
            cmdTriggerAria: 'Open command palette',
            cmdDialogAria: 'Command palette',
            cmdPlaceholder: 'Search posts or run a command...',
            cmdClose: 'Close',
            cmdNavigate: 'Navigate',
            cmdSelect: 'Open',
            cmdNoResults: 'No matching results.',
            cmdGroupPosts: 'Posts',
            cmdGroupPages: 'Pages',
            cmdGroupActions: 'Actions',
            cmdHome: 'Home',
            cmdAbout: 'About',
            cmdUses: 'Uses',
            footerUses: 'Uses',
            fetchFont: 'Font',
            fetchMemory: 'Memory',
            fetchDisplays: 'Displays',
            termPlaceholder: "type 'help' to explore",
            cmdBlog: 'Blog',
            cmdRss: 'RSS Feed (EN)',
            cmdSwitchLang: 'Switch language to Português',
            cmdCopyEmail: 'Copy email (cesarsl@duck.com)',
            cmdGithub: 'Open GitHub',
            cmdLinkedin: 'Open LinkedIn',
        },
    };

    let currentLang = 'en';
    let currentTheme = 'dark';
    let copyResetTimer = null;

    function getSavedStorage(key) {
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    }

    function setSavedStorage(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch {
            // Ignore storage access errors in restricted environments
        }
    }

    function detectInitialLanguage() {
        const saved = getSavedStorage(LANG_STORAGE_KEY);
        if (saved && translations[saved]) {
            return saved;
        }

        const browserLangs = navigator.languages && navigator.languages.length
            ? navigator.languages
            : [navigator.language || 'en'];

        for (const lang of browserLangs) {
            if (typeof lang === 'string' && lang.toLowerCase().startsWith('pt')) {
                return 'pt-BR';
            }
        }

        return 'en';
    }

    function detectInitialTheme() {
        const saved = getSavedStorage(THEME_STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') {
            return saved;
        }

        const attr = document.documentElement.dataset.theme;
        if (attr === 'light' || attr === 'dark') {
            return attr;
        }

        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            return 'light';
        }

        return 'dark';
    }

    function updateThemeToggleLabel() {
        const themeBtn = document.getElementById('theme-toggle');
        if (!themeBtn) return;

        const dict = translations[currentLang];
        const label = currentTheme === 'dark' ? dict.themeToLight : dict.themeToDark;
        themeBtn.setAttribute('aria-label', label);
        themeBtn.setAttribute('title', label);
    }

    function applyTheme(theme, persist = false) {
        if (theme !== 'light' && theme !== 'dark') return;

        currentTheme = theme;
        document.documentElement.dataset.theme = theme;

        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute('content', THEME_COLORS[theme]);
        }

        updateThemeToggleLabel();

        if (persist) {
            setSavedStorage(THEME_STORAGE_KEY, theme);
        }
    }

    function applyLanguage(lang, persist = false) {
        if (!translations[lang]) return;

        currentLang = lang;
        const siteLang = lang.toLowerCase().startsWith('pt') ? 'pt' : 'en';
        const dict = translations[lang];

        document.documentElement.lang = lang;
        document.documentElement.dataset.siteLang = siteLang;

        if (persist) {
            setSavedStorage(LANG_STORAGE_KEY, lang);

            // If reading a post that has a linked translation in the selected language, navigate to it
            const article = document.querySelector('.article-container[data-translation-url]');
            if (article) {
                const postLang = article.getAttribute('data-post-lang');
                const translationUrl = article.getAttribute('data-translation-url');
                if (translationUrl && postLang && postLang !== siteLang) {
                    window.location.href = translationUrl;
                    return;
                }
            }
        }

        // Update <title> & meta description on home, or localized <title> on /about/
        if (document.body.classList.contains('is-home')) {
            document.title = dict.title;
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) {
                metaDesc.setAttribute('content', dict.description);
            }
        } else if (document.querySelector('.about-container') && dict.aboutTitle) {
            document.title = dict.aboutTitle;
        } else if (document.querySelector('.uses-container') && dict.usesTitle) {
            document.title = dict.usesTitle;
        }

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (dict[key]) {
                el.innerHTML = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const key = el.getAttribute('data-i18n-aria');
            if (dict[key]) {
                el.setAttribute('aria-label', dict[key]);
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) {
                el.setAttribute('placeholder', dict[key]);
            }
        });

        document.querySelectorAll('.lang-btn').forEach((btn) => {
            const isActive = btn.getAttribute('data-lang') === lang;
            btn.classList.toggle('is-active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        updateThemeToggleLabel();
        syncPostListEmptyState(siteLang);

        // Sync RSS links to the active language feed
        const rssHref = siteLang === 'pt' ? '/blog/pt.xml' : '/blog/en.xml';
        document.querySelectorAll('[data-rss-link]').forEach((link) => {
            link.setAttribute('href', rssHref);
        });

        // Keep copy button label consistent if currently in copied state
        const copyBtn = document.getElementById('copy-email');
        if (copyBtn && copyBtn.classList.contains('is-copied')) {
            const label = copyBtn.querySelector('.copy-label');
            if (label) label.textContent = dict.copied;
        }

        // Keep code copy buttons localized
        document.querySelectorAll('.code-copy-btn').forEach((btn) => {
            btn.textContent = btn.classList.contains('is-copied') ? dict.codeCopied : dict.copyCode;
        });

        const cmdInput = document.getElementById('cmd-input');
        if (cmdInput) {
            cmdInput.setAttribute('placeholder', dict.cmdPlaceholder);
        }
    }

    async function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    }

    function setupCopyButton() {
        const copyBtn = document.getElementById('copy-email');
        const statusEl = document.getElementById('copy-status');
        if (!copyBtn) return;

        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.getAttribute('data-email');
            if (!email) return;

            try {
                await copyToClipboard(email);
                const dict = translations[currentLang];
                const label = copyBtn.querySelector('.copy-label');

                copyBtn.classList.add('is-copied');
                if (label) label.textContent = dict.copied;
                if (statusEl) statusEl.textContent = dict.copiedAnnouncement;

                if (copyResetTimer) clearTimeout(copyResetTimer);
                copyResetTimer = setTimeout(() => {
                    copyBtn.classList.remove('is-copied');
                    if (label) label.textContent = translations[currentLang].copy;
                    if (statusEl) statusEl.textContent = '';
                }, 2200);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    }

    function syncPostListEmptyState(siteLang) {
        const postCards = document.querySelectorAll('#post-list .post-card');
        const emptyState = document.getElementById('empty-filter-state');
        if (!postCards.length || !emptyState) return;

        let visibleCount = 0;
        postCards.forEach((card) => {
            if (card.getAttribute('data-post-lang') === siteLang) {
                visibleCount += 1;
            }
        });
        emptyState.hidden = visibleCount > 0;
    }

    function setupTranslationLinks() {
        document.querySelectorAll('.translation-link[data-target-lang]').forEach((link) => {
            link.addEventListener('click', () => {
                const target = link.getAttribute('data-target-lang');
                if (target) setSavedStorage(LANG_STORAGE_KEY, target);
            });
        });
    }

    function setupCodeCopyButtons() {
        const blocks = document.querySelectorAll('.prose .highlight');
        if (!blocks.length) return;

        blocks.forEach((block) => {
            const codeEl = block.querySelector('pre code');
            if (!codeEl) return;

            const toolbar = document.createElement('div');
            toolbar.className = 'code-toolbar';

            const lang = codeEl.getAttribute('data-lang');
            const insideTabs = Boolean(block.closest('.code-tabs'));
            if (lang && !insideTabs) {
                const langLabel = document.createElement('span');
                langLabel.className = 'code-lang';
                langLabel.textContent = lang;
                toolbar.appendChild(langLabel);
            }

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'code-copy-btn';
            btn.textContent = translations[currentLang].copyCode;

            let timer = null;
            btn.addEventListener('click', async () => {
                try {
                    await copyToClipboard(codeEl.textContent || '');
                    btn.classList.add('is-copied');
                    btn.textContent = translations[currentLang].codeCopied;

                    if (timer) clearTimeout(timer);
                    timer = setTimeout(() => {
                        btn.classList.remove('is-copied');
                        btn.textContent = translations[currentLang].copyCode;
                    }, 1800);
                } catch {
                    // Ignore clipboard failure
                }
            });

            toolbar.appendChild(btn);
            block.appendChild(toolbar);
        });
    }

    function setupCodeTabs() {
        const groups = document.querySelectorAll('.code-tabs');
        if (!groups.length) return;

        groups.forEach((group) => {
            const buttons = Array.from(group.querySelectorAll('.code-tab-btn'));
            const panels = Array.from(group.querySelectorAll('.code-tab-panel'));
            if (!buttons.length || !panels.length) return;

            const activate = (index, focus = false) => {
                buttons.forEach((btn, i) => {
                    const active = i === index;
                    btn.classList.toggle('is-active', active);
                    btn.setAttribute('aria-selected', String(active));
                    btn.setAttribute('tabindex', active ? '0' : '-1');
                    if (active && focus) btn.focus();
                });

                panels.forEach((panel, i) => {
                    panel.hidden = i !== index;
                });
            };

            buttons.forEach((btn, index) => {
                btn.addEventListener('click', () => activate(index, false));
                btn.addEventListener('keydown', (event) => {
                    let next = null;
                    if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
                    else if (event.key === 'ArrowLeft') next = (index - 1 + buttons.length) % buttons.length;
                    else if (event.key === 'Home') next = 0;
                    else if (event.key === 'End') next = buttons.length - 1;

                    if (next !== null) {
                        event.preventDefault();
                        activate(next, true);
                    }
                });
            });
        });
    }

    function setupLanguageButtons() {
        document.querySelectorAll('.lang-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const lang = btn.getAttribute('data-lang');
                if (lang && lang !== currentLang) {
                    applyLanguage(lang, true);
                }
            });
        });
    }

    function setupThemeToggle() {
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
            });
        }

        if (window.matchMedia) {
            const mq = window.matchMedia('(prefers-color-scheme: light)');
            const onChange = (event) => {
                if (!getSavedStorage(THEME_STORAGE_KEY)) {
                    applyTheme(event.matches ? 'light' : 'dark', false);
                }
            };
            if (mq.addEventListener) {
                mq.addEventListener('change', onChange);
            } else if (mq.addListener) {
                mq.addListener(onChange);
            }
        }
    }

    function setupReadingProgress() {
        const bar = document.getElementById('reading-progress');
        const article = document.querySelector('.article-container');
        if (!bar || !article) return;

        let ticking = false;
        const update = () => {
            ticking = false;
            const rect = article.getBoundingClientRect();
            const total = article.offsetHeight - window.innerHeight;
            if (total <= 0) {
                bar.style.transform = 'scaleX(0)';
                return;
            }
            const progress = Math.min(1, Math.max(0, -rect.top / total));
            bar.style.transform = `scaleX(${progress})`;
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        update();
    }

    function setupCommandPalette() {
        const backdrop = document.getElementById('cmd-palette');
        const trigger = document.getElementById('cmd-trigger');
        const kbdEl = document.getElementById('cmd-kbd');
        const input = document.getElementById('cmd-input');
        const resultsEl = document.getElementById('cmd-results');
        const closeBtn = document.getElementById('cmd-close');
        if (!backdrop || !input || !resultsEl) return;

        const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
        if (kbdEl) kbdEl.textContent = isMac ? '⌘K' : 'Ctrl K';
        if (trigger) trigger.title = isMac ? 'Search & commands (⌘K)' : 'Search & commands (Ctrl+K)';

        let postsCache = null;
        let flatItems = [];
        let selectedIndex = 0;
        let previousFocus = null;

        async function loadPosts() {
            if (postsCache !== null) return postsCache;
            try {
                const res = await fetch('/index.json');
                if (res.ok) {
                    const data = await res.json();
                    postsCache = Array.isArray(data) ? data : [];
                } else {
                    postsCache = [];
                }
            } catch {
                postsCache = [];
            }
            return postsCache;
        }

        function normalizeText(value) {
            return String(value || '')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLowerCase();
        }

        function buildGroups(query) {
            const q = normalizeText(query.trim());
            const dict = translations[currentLang];
            const siteLang = currentLang.toLowerCase().startsWith('pt') ? 'pt' : 'en';
            const rssHref = siteLang === 'pt' ? '/blog/pt.xml' : '/blog/en.xml';

            const postItems = (postsCache || [])
                .filter((p) => {
                    if (!q) return p.lang === siteLang;
                    const haystack = normalizeText(`${p.title} ${p.description} ${p.url} ${(p.tags || []).join(' ')}`);
                    return haystack.includes(q);
                })
                .map((p) => ({
                    title: p.title,
                    sub: p.description,
                    meta: p.date,
                    run: () => {
                        if (p.lang && p.lang !== siteLang) {
                            setSavedStorage(LANG_STORAGE_KEY, p.lang === 'pt' ? 'pt-BR' : 'en');
                        }
                        window.location.href = p.url;
                    },
                }));

            const pageItems = [
                {
                    title: dict.cmdHome,
                    sub: '/',
                    meta: 'Page',
                    keywords: 'home inicio index landing',
                    run: () => {
                        window.location.href = '/';
                    },
                },
                {
                    title: dict.cmdAbout,
                    sub: '/about/',
                    meta: 'Page',
                    keywords: 'about sobre bio experience resume cv sap globo neoway',
                    run: () => {
                        window.location.href = '/about/';
                    },
                },
                {
                    title: dict.cmdUses,
                    sub: '/uses/',
                    meta: 'Page',
                    keywords: 'uses setup arch linux xfce ghostty zed hack hardware fastfetch tools',
                    run: () => {
                        window.location.href = '/uses/';
                    },
                },
                {
                    title: dict.cmdBlog,
                    sub: '/blog/',
                    meta: 'Page',
                    keywords: 'blog posts articles artigos',
                    run: () => {
                        window.location.href = '/blog/';
                    },
                },
                {
                    title: dict.cmdRss,
                    sub: rssHref,
                    meta: 'RSS',
                    keywords: 'rss feed xml subscribe',
                    run: () => {
                        window.location.href = rssHref;
                    },
                },
            ].filter((item) => !q || normalizeText(`${item.title} ${item.sub} ${item.keywords}`).includes(q));

            const actionItems = [
                {
                    title: currentTheme === 'dark' ? dict.themeToLight : dict.themeToDark,
                    sub: currentTheme === 'dark' ? 'Light' : 'Dark',
                    meta: 'Theme',
                    keywords: 'theme dark light tema claro escuro',
                    run: () => {
                        applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
                        closePalette();
                    },
                },
                {
                    title: dict.cmdSwitchLang,
                    sub: siteLang === 'pt' ? 'PT -> EN' : 'EN -> PT',
                    meta: 'Lang',
                    keywords: 'language idioma english portugues pt en',
                    run: () => {
                        closePalette();
                        applyLanguage(siteLang === 'pt' ? 'en' : 'pt-BR', true);
                    },
                },
                {
                    title: dict.cmdCopyEmail,
                    sub: 'cesarsl@duck.com',
                    meta: 'Copy',
                    keywords: 'email mail contact contato duck copiar copy',
                    run: async () => {
                        try {
                            await copyToClipboard('cesarsl@duck.com');
                            const activeBtn = resultsEl.querySelector('.cmd-item.is-selected .cmd-item-meta');
                            if (activeBtn) activeBtn.textContent = dict.copied;
                            setTimeout(closePalette, 450);
                        } catch {
                            window.location.href = 'mailto:cesarsl@duck.com';
                            closePalette();
                        }
                    },
                },
                {
                    title: dict.cmdGithub,
                    sub: 'github.com/cesarsl',
                    meta: 'External',
                    keywords: 'github code repos',
                    run: () => {
                        window.open('https://github.com/cesarsl', '_blank', 'noopener,noreferrer');
                        closePalette();
                    },
                },
                {
                    title: dict.cmdLinkedin,
                    sub: 'linkedin.com/in/cesarliedke',
                    meta: 'External',
                    keywords: 'linkedin profile social',
                    run: () => {
                        window.open('https://www.linkedin.com/in/cesarliedke/', '_blank', 'noopener,noreferrer');
                        closePalette();
                    },
                },
            ].filter((item) => !q || normalizeText(`${item.title} ${item.sub} ${item.keywords}`).includes(q));

            const groups = [];
            if (postItems.length) groups.push({ label: dict.cmdGroupPosts, items: postItems });
            if (pageItems.length) groups.push({ label: dict.cmdGroupPages, items: pageItems });
            if (actionItems.length) groups.push({ label: dict.cmdGroupActions, items: actionItems });
            return groups;
        }

        function updateSelection(nextIndex) {
            const buttons = resultsEl.querySelectorAll('.cmd-item');
            if (!buttons.length) {
                input.removeAttribute('aria-activedescendant');
                return;
            }
            selectedIndex = (nextIndex + buttons.length) % buttons.length;
            let activeId = '';
            buttons.forEach((btn, idx) => {
                const active = idx === selectedIndex;
                btn.classList.toggle('is-selected', active);
                btn.setAttribute('aria-selected', String(active));
                if (active) {
                    activeId = btn.id;
                    btn.scrollIntoView({ block: 'nearest' });
                }
            });
            if (activeId) {
                input.setAttribute('aria-activedescendant', activeId);
            } else {
                input.removeAttribute('aria-activedescendant');
            }
        }

        function renderResults() {
            const groups = buildGroups(input.value);
            resultsEl.innerHTML = '';
            flatItems = [];
            selectedIndex = 0;

            if (!groups.length) {
                input.removeAttribute('aria-activedescendant');
                const empty = document.createElement('div');
                empty.className = 'cmd-empty';
                empty.textContent = translations[currentLang].cmdNoResults;
                resultsEl.appendChild(empty);
                return;
            }

            groups.forEach((group) => {
                const heading = document.createElement('div');
                heading.className = 'cmd-group-label';
                heading.textContent = group.label;
                resultsEl.appendChild(heading);

                group.items.forEach((item) => {
                    const idx = flatItems.length;
                    flatItems.push(item);

                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.id = `cmd-option-${idx}`;
                    btn.className = 'cmd-item' + (idx === 0 ? ' is-selected' : '');
                    btn.setAttribute('role', 'option');
                    btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');

                    const main = document.createElement('span');
                    main.className = 'cmd-item-main';

                    const title = document.createElement('span');
                    title.className = 'cmd-item-title';
                    title.textContent = item.title;
                    main.appendChild(title);

                    if (item.sub) {
                        const sub = document.createElement('span');
                        sub.className = 'cmd-item-sub';
                        sub.textContent = item.sub;
                        main.appendChild(sub);
                    }

                    const meta = document.createElement('span');
                    meta.className = 'cmd-item-meta';
                    meta.textContent = item.meta;

                    btn.appendChild(main);
                    btn.appendChild(meta);

                    btn.addEventListener('mouseenter', () => updateSelection(idx));
                    btn.addEventListener('click', () => item.run());

                    resultsEl.appendChild(btn);
                });
            });

            if (flatItems.length) {
                input.setAttribute('aria-activedescendant', 'cmd-option-0');
            } else {
                input.removeAttribute('aria-activedescendant');
            }
        }

        async function openPalette() {
            previousFocus = document.activeElement;
            backdrop.hidden = false;
            input.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            input.value = '';
            input.setAttribute('placeholder', translations[currentLang].cmdPlaceholder);
            renderResults();
            input.focus();
            await loadPosts();
            if (!backdrop.hidden) {
                renderResults();
            }
        }

        function closePalette() {
            if (backdrop.hidden) return;
            backdrop.hidden = true;
            input.setAttribute('aria-expanded', 'false');
            input.removeAttribute('aria-activedescendant');
            document.body.style.overflow = '';
            if (previousFocus && typeof previousFocus.focus === 'function') {
                previousFocus.focus();
            }
        }

        if (trigger) {
            trigger.addEventListener('click', () => openPalette());
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => closePalette());
        }

        backdrop.addEventListener('click', (event) => {
            if (event.target === backdrop) closePalette();
        });

        backdrop.addEventListener('keydown', (event) => {
            if (event.key !== 'Tab' || backdrop.hidden) return;
            const focusables = Array.from(
                backdrop.querySelectorAll('input:not([disabled]), button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'),
            ).filter((node) => node.offsetParent !== null);
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });

        input.addEventListener('input', () => renderResults());

        input.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                updateSelection(selectedIndex + 1);
            } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                updateSelection(selectedIndex - 1);
            } else if (event.key === 'Enter') {
                event.preventDefault();
                const current = flatItems[selectedIndex];
                if (current) current.run();
            } else if (event.key === 'Escape') {
                event.preventDefault();
                closePalette();
            }
        });

        document.addEventListener('keydown', (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                if (backdrop.hidden) openPalette();
                else closePalette();
            } else if (event.key === 'Escape' && !backdrop.hidden) {
                event.preventDefault();
                closePalette();
            }
        });
    }

    function setupInteractiveTerminal() {
        const body = document.getElementById('term-body');
        const output = document.getElementById('term-output');
        const form = document.getElementById('term-form');
        const input = document.getElementById('term-input');
        const initialFetch = document.getElementById('term-initial-fetch');
        if (!body || !output || !form || !input) return;

        const fetchTemplate = initialFetch ? initialFetch.querySelector('.fetch-grid')?.cloneNode(true) : null;
        const history = [];
        let historyIdx = -1;
        let quoteIdx = 0;

        const COMMAND_NAMES = [
            'help',
            'fastfetch',
            'whoami',
            'tools',
            'ls',
            'cat',
            'cd',
            'contact',
            'quote',
            'theme',
            'lang',
            'uname',
            'pwd',
            'echo',
            'clear',
        ];

        const QUOTES = {
            en: [
                '"It is still dark out there." - Carl Sagan',
                '"We suffer more often in imagination than in reality." - Seneca',
                '"You have power over your mind, not outside events. Realize this, and you will find strength." - Marcus Aurelius',
                '"Wonder is the beginning of philosophy." - Plato',
                '"Don\'t Panic." - Douglas Adams, The Hitchhiker\'s Guide to the Galaxy',
                '"The photograph animates the spectator, and the spectator animates it in return." - Roland Barthes',
            ],
            pt: [
                '"Ainda está escuro lá fora." - Carl Sagan',
                '"Sofremos mais na imaginação do que na realidade." - Sêneca',
                '"Você tem poder sobre a sua mente, não sobre eventos externos. Perceba isso e encontrará força." - Marco Aurélio',
                '"O espanto é o começo da filosofia." - Platão',
                '"Não entre em pânico." - Douglas Adams, O Guia do Mochileiro das Galáxias',
                '"A fotografia anima o espectador, e o espectador a anima em retorno." - Roland Barthes',
            ],
        };

        const isPt = () => currentLang.toLowerCase().startsWith('pt');

        function el(tag, className, text) {
            const node = document.createElement(tag);
            if (className) node.className = className;
            if (text !== undefined) node.textContent = text;
            return node;
        }

        function createPromptHeader(cmdText) {
            const row = el('div', 'term-cmd');
            row.appendChild(el('span', 'term-user', 'cesarsl@arch'));
            row.appendChild(el('span', 'term-punct', ':'));
            row.appendChild(el('span', 'term-path', '~'));
            row.appendChild(el('span', 'term-punct', '$'));
            row.appendChild(el('span', 'term-exec', cmdText));
            return row;
        }

        function appendEntry(cmdText, buildResult) {
            const entry = el('div', 'term-entry term-entry--cmd');
            entry.appendChild(createPromptHeader(cmdText));
            if (buildResult) {
                const res = el('div', 'term-res');
                buildResult(res);
                if (res.childNodes.length) {
                    entry.appendChild(res);
                }
            }
            output.appendChild(entry);
            body.scrollTop = body.scrollHeight;
        }

        function addLine(parent, text, variant) {
            const cls = variant ? `term-line term-line--${variant}` : 'term-line';
            parent.appendChild(el('div', cls, text));
        }

        function addLinkRow(parent, label, href, linkText, external) {
            const row = el('div', 'term-help-row');
            row.appendChild(el('span', 'term-help-cmd', label));
            const a = el('a', 'term-link', linkText);
            a.href = href;
            if (external) {
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
            }
            row.appendChild(a);
            parent.appendChild(row);
        }

        function runCommand(raw) {
            const trimmed = raw.trim();
            if (!trimmed) {
                appendEntry('', null);
                return;
            }

            if (history[history.length - 1] !== trimmed) {
                history.push(trimmed);
            }
            historyIdx = history.length;

            const parts = trimmed.split(/\s+/);
            const cmd = parts[0].toLowerCase();
            const args = parts.slice(1);
            const argStr = args.join(' ');
            const pt = isPt();

            if (cmd === 'clear') {
                output.textContent = '';
                return;
            }

            if (cmd === 'fastfetch' || cmd === 'neofetch') {
                appendEntry(trimmed, (res) => {
                    if (fetchTemplate) {
                        const clone = fetchTemplate.cloneNode(true);
                        const dict = translations[currentLang];
                        clone.querySelectorAll('[data-i18n]').forEach((node) => {
                            const key = node.getAttribute('data-i18n');
                            if (dict[key]) node.textContent = dict[key];
                        });
                        res.appendChild(clone);
                    }
                });
                return;
            }

            if (cmd === 'help' || cmd === '?') {
                const rows = pt
                    ? [
                          ['help', 'mostra esta lista de comandos'],
                          ['fastfetch', 'exibe novamente o resumo do sistema'],
                          ['whoami', 'resumo curto sobre mim'],
                          ['tools', 'linguagens, CLI e aplicativos diários'],
                          ['ls', 'lista arquivos e seções do site'],
                          ['cat <arq>', 'lê about.md, uses.md ou contact.txt'],
                          ['cd <dir>', 'navega para about, blog ou ~'],
                          ['contact', 'e-mail, GitHub e LinkedIn'],
                          ['quote', 'uma citação de filosofia ou sci-fi'],
                          ['theme', 'alterna entre tema escuro e claro'],
                          ['lang', 'alterna entre PT e EN'],
                          ['clear', 'limpa o terminal (ou Ctrl+L)'],
                      ]
                    : [
                          ['help', 'show this list of commands'],
                          ['fastfetch', 'replay the Arch Linux system readout'],
                          ['whoami', 'short bio and location'],
                          ['tools', 'languages, CLI tools, and daily apps'],
                          ['ls', 'list files and site sections'],
                          ['cat <file>', 'read about.md, uses.md, or contact.txt'],
                          ['cd <dir>', 'navigate to about, blog, or ~'],
                          ['contact', 'email, GitHub, and LinkedIn links'],
                          ['quote', 'a quote from philosophy or sci-fi'],
                          ['theme', 'toggle dark and light mode'],
                          ['lang', 'switch between EN and PT'],
                          ['clear', 'clear terminal output (or Ctrl+L)'],
                      ];
                appendEntry(trimmed, (res) => {
                    rows.forEach(([name, desc]) => {
                        const row = el('div', 'term-help-row');
                        row.appendChild(el('span', 'term-help-cmd', name));
                        row.appendChild(el('span', 'term-line', desc));
                        res.appendChild(row);
                    });
                    addLine(
                        res,
                        pt ? 'Dica: use Tab para autocompletar e setas para histórico.' : 'Tip: press Tab to autocomplete and Up/Down for history.',
                        'muted',
                    );
                });
                return;
            }

            if (cmd === 'whoami') {
                appendEntry(trimmed, (res) => {
                    addLine(res, 'César Souza Liedke', 'green');
                    addLine(
                        res,
                        pt
                            ? 'Engenheiro Full Stack & UX Designer em Sapucaia do Sul, RS, Brasil.'
                            : 'Full Stack Software Engineer & UX Designer in Sapucaia do Sul, RS, Brazil.',
                    );
                    addLine(
                        res,
                        pt
                            ? 'Mais de 20 anos entre UX design, arquitetura de informação e engenharia.'
                            : '20+ years across UX design, information architecture, and software engineering.',
                        'muted',
                    );
                });
                return;
            }

            if (cmd === 'tools' || cmd === 'stack') {
                appendEntry(trimmed, (res) => {
                    const items = pt
                        ? [
                              ['Linguagens', 'Go, TypeScript, Node.js, Python 3, PHP, Bash'],
                              ['CLI', 'git, gh, rg (ripgrep), jq, make, hugo'],
                              ['Infra/Cloud', 'Podman, Docker, kubectl, Terraform, AWS, GCP'],
                              ['Apps', 'Zed, Ghostty (Hybrid), Chrome, Figma'],
                          ]
                        : [
                              ['Languages', 'Go, TypeScript, Node.js, Python 3, PHP, Bash'],
                              ['CLI', 'git, gh, rg (ripgrep), jq, make, hugo'],
                              ['Infra/Cloud', 'Podman, Docker, kubectl, Terraform, AWS, GCP'],
                              ['Apps', 'Zed, Ghostty (Hybrid), Chrome, Figma'],
                          ];
                    items.forEach(([k, v]) => {
                        const row = el('div', 'term-help-row');
                        row.appendChild(el('span', 'term-help-cmd', k));
                        row.appendChild(el('span', 'term-line', v));
                        res.appendChild(row);
                    });
                });
                return;
            }

            if (cmd === 'ls' || cmd === 'll') {
                appendEntry(trimmed, (res) => {
                    const line = el('div', 'term-line');
                    const entries = [
                        { text: 'about.md', cls: 'term-line--cyan' },
                        { text: 'blog/', cls: 'term-line--blue' },
                        { text: 'uses.md', cls: 'term-line--cyan' },
                        { text: 'contact.txt', cls: '' },
                        { text: 'github@', cls: 'term-line--purple' },
                        { text: 'linkedin@', cls: 'term-line--purple' },
                    ];
                    entries.forEach((item, idx) => {
                        line.appendChild(el('span', item.cls, item.text));
                        if (idx < entries.length - 1) line.appendChild(document.createTextNode('   '));
                    });
                    res.appendChild(line);
                });
                return;
            }

            if (cmd === 'cat') {
                const target = (args[0] || '').toLowerCase();
                appendEntry(trimmed, (res) => {
                    if (!target) {
                        addLine(res, pt ? 'uso: cat <about.md | uses.md | contact.txt>' : 'usage: cat <about.md | uses.md | contact.txt>', 'yellow');
                    } else if (target === 'about.md' || target === 'about') {
                        addLine(
                            res,
                            pt
                                ? 'Buscando resolver problemas com ciência e tecnologia. Mais de 20 anos entre UX, arquitetura de informação e engenharia full stack.'
                                : 'Trying to solve problems with science and technology. 20+ years across UX, information architecture, and full stack engineering.',
                        );
                        addLinkRow(res, pt ? 'Abrir' : 'Open', '/about/', 'cesarsl.com.br/about/', false);
                    } else if (target === 'uses.md' || target === 'uses') {
                        addLine(res, 'Arch Linux + Xfce 4.20 + Ghostty (Hybrid) + Zed + Hack font.');
                    } else if (target === 'contact.txt' || target === 'contact') {
                        addLinkRow(res, 'Email', 'mailto:cesarsl@duck.com', 'cesarsl@duck.com', false);
                        addLinkRow(res, 'GitHub', 'https://github.com/cesarsl', 'github.com/cesarsl', true);
                        addLinkRow(res, 'LinkedIn', 'https://www.linkedin.com/in/cesarliedke/', 'linkedin.com/in/cesarliedke', true);
                    } else {
                        addLine(res, `cat: ${args[0]}: ${pt ? 'Arquivo ou diretório inexistente' : 'No such file or directory'}`, 'red');
                    }
                });
                return;
            }

            if (cmd === 'contact') {
                appendEntry(trimmed, (res) => {
                    addLinkRow(res, 'Email', 'mailto:cesarsl@duck.com', 'cesarsl@duck.com', false);
                    addLinkRow(res, 'GitHub', 'https://github.com/cesarsl', 'github.com/cesarsl', true);
                    addLinkRow(res, 'LinkedIn', 'https://www.linkedin.com/in/cesarliedke/', 'linkedin.com/in/cesarliedke', true);
                });
                return;
            }

            if (cmd === 'cd') {
                const dest = (args[0] || '~').replace(/\/+$/, '').toLowerCase();
                const routes = {
                    '~': '/',
                    '': '/',
                    '/': '/',
                    '..': '/',
                    home: '/',
                    about: '/about/',
                    sobre: '/about/',
                    blog: '/blog/',
                    uses: '/uses/',
                    setup: '/uses/',
                };
                if (routes[dest]) {
                    const url = routes[dest];
                    appendEntry(trimmed, (res) => {
                        addLine(res, `${pt ? 'Navegando para' : 'Navigating to'} ${url}...`, 'green');
                    });
                    if (url !== '/uses/') {
                        setTimeout(() => {
                            window.location.href = url;
                        }, 220);
                    }
                } else {
                    appendEntry(trimmed, (res) => {
                        addLine(res, `bash: cd: ${args[0]}: ${pt ? 'Arquivo ou diretório inexistente' : 'No such file or directory'}`, 'red');
                    });
                }
                return;
            }

            if (cmd === 'quote') {
                const list = pt ? QUOTES.pt : QUOTES.en;
                const q = list[quoteIdx % list.length];
                quoteIdx += 1;
                appendEntry(trimmed, (res) => {
                    addLine(res, q, 'yellow');
                });
                return;
            }

            if (cmd === 'theme') {
                const arg = (args[0] || '').toLowerCase();
                const next = arg === 'light' || arg === 'dark' ? arg : currentTheme === 'dark' ? 'light' : 'dark';
                applyTheme(next, true);
                appendEntry(trimmed, (res) => {
                    addLine(res, `${pt ? 'Tema alterado para' : 'Theme switched to'}: ${next}`, 'green');
                });
                return;
            }

            if (cmd === 'lang') {
                const arg = (args[0] || '').toLowerCase();
                const nextLang = arg === 'pt' || arg === 'pt-br' ? 'pt-BR' : arg === 'en' ? 'en' : pt ? 'en' : 'pt-BR';
                applyLanguage(nextLang, true);
                const nowPt = nextLang === 'pt-BR';
                appendEntry(trimmed, (res) => {
                    addLine(res, nowPt ? 'Idioma alterado para Português (PT).' : 'Language switched to English (EN).', 'green');
                });
                return;
            }

            if (cmd === 'uname') {
                const full = args.includes('-a');
                appendEntry(trimmed, (res) => {
                    addLine(res, full ? 'Linux arch 7.3.6-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux' : 'Linux');
                });
                return;
            }

            if (cmd === 'pwd') {
                appendEntry(trimmed, (res) => {
                    addLine(res, '/home/cesarsl/cesarsl.com.br/uses');
                });
                return;
            }

            if (cmd === 'echo') {
                appendEntry(trimmed, (res) => {
                    addLine(res, argStr);
                });
                return;
            }

            if (cmd === 'sudo') {
                appendEntry(trimmed, (res) => {
                    addLine(res, 'cesarsl is not in the sudoers file. This incident will be reported.', 'red');
                });
                return;
            }

            if (cmd === 'exit') {
                appendEntry(trimmed, (res) => {
                    addLine(res, pt ? "Não há para onde sair. Tente 'cd ~' para voltar ao início." : "Nowhere to exit to. Try 'cd ~' to go home.", 'muted');
                });
                return;
            }

            appendEntry(trimmed, (res) => {
                addLine(
                    res,
                    `bash: ${cmd}: ${pt ? "comando não encontrado (digite 'help')" : "command not found (type 'help')"}`,
                    'red',
                );
            });
        }

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const val = input.value;
            input.value = '';
            runCommand(val);
        });

        input.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowUp') {
                if (!history.length) return;
                event.preventDefault();
                historyIdx = Math.max(0, historyIdx - 1);
                input.value = history[historyIdx] || '';
            } else if (event.key === 'ArrowDown') {
                if (!history.length) return;
                event.preventDefault();
                historyIdx = Math.min(history.length, historyIdx + 1);
                input.value = history[historyIdx] || '';
            } else if (event.key === 'Tab') {
                event.preventDefault();
                const current = input.value.trimStart().toLowerCase();
                if (!current || current.includes(' ')) return;
                const matches = COMMAND_NAMES.filter((c) => c.startsWith(current));
                if (matches.length === 1) {
                    input.value = matches[0];
                } else if (matches.length > 1) {
                    appendEntry(current, (res) => {
                        addLine(res, matches.join('   '), 'muted');
                    });
                }
            } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'l') {
                event.preventDefault();
                output.textContent = '';
            }
        });

        body.addEventListener('click', (event) => {
            if (event.target.closest('a')) return;
            const sel = window.getSelection();
            if (sel && sel.toString().length > 0) return;
            input.focus();
        });
    }

    function setupPrintButtons() {
        document.querySelectorAll('[data-print-btn]').forEach((btn) => {
            btn.addEventListener('click', () => {
                window.print();
            });
        });
    }

    function setupFooterYear() {
        const yearEl = document.getElementById('year');
        if (yearEl) {
            const currentYear = new Date().getFullYear();
            if (currentYear > 2026) {
                yearEl.textContent = String(currentYear);
            }
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(detectInitialTheme(), false);
        applyLanguage(detectInitialLanguage(), false);
        setupThemeToggle();
        setupLanguageButtons();
        setupCopyButton();
        setupTranslationLinks();
        setupCodeCopyButtons();
        setupCodeTabs();
        setupReadingProgress();
        setupCommandPalette();
        setupInteractiveTerminal();
        setupPrintButtons();
        setupFooterYear();
    });
})();
