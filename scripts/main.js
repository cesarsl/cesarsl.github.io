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
            description:
                'Opa, tudo certo? Me chamo César Souza Liedke e trabalho como desenvolvedor full stack e UX designer. Entre em contato pelos canais listados aqui.',
            skipLink: 'Ir para o conteúdo principal',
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
        },
        en: {
            title: 'César Souza Liedke | Full Stack Developer & UX Designer',
            description:
                'Bridging full stack engineering and UX design to craft fast, clear, and thoughtful digital products. Get in touch via email, GitHub, or LinkedIn.',
            skipLink: 'Skip to main content',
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
        },
    };

    let currentLang = 'pt-BR';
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
            : [navigator.language || 'pt-BR'];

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
        const dict = translations[lang];

        document.documentElement.lang = lang;
        document.title = dict.title;

        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', dict.description);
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

        // Keep copy button label consistent if currently in copied state
        const copyBtn = document.getElementById('copy-email');
        if (copyBtn && copyBtn.classList.contains('is-copied')) {
            const label = copyBtn.querySelector('.copy-label');
            if (label) label.textContent = dict.copied;
        }

        if (persist) {
            setSavedStorage(LANG_STORAGE_KEY, lang);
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
                // Fallback: open mailto if clipboard is blocked
                window.location.href = `mailto:${email}`;
            }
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
        setupFooterYear();
    });
})();
