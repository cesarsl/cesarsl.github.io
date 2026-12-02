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
            if (!buttons.length) return;
            selectedIndex = (nextIndex + buttons.length) % buttons.length;
            buttons.forEach((btn, idx) => {
                const active = idx === selectedIndex;
                btn.classList.toggle('is-selected', active);
                btn.setAttribute('aria-selected', String(active));
                if (active) btn.scrollIntoView({ block: 'nearest' });
            });
        }

        function renderResults() {
            const groups = buildGroups(input.value);
            resultsEl.innerHTML = '';
            flatItems = [];
            selectedIndex = 0;

            if (!groups.length) {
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
        }

        async function openPalette() {
            previousFocus = document.activeElement;
            backdrop.hidden = false;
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
        setupPrintButtons();
        setupFooterYear();
    });
})();
