console.log('PinBot script loaded!');

// ── Typewriter ────────────────────────────────────────────────────────────────
function typewriterEffect(elementId, text, speed = 25) {
    const element = document.getElementById(elementId);
    if (!element) return;
    let index = 0;
    element.textContent = '';
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ── Commands Data ─────────────────────────────────────────────────────────────
const commands = [
    // Core Pinterest
    { name: 'pfp',          category: 'core',      description: 'Search Pinterest for profile pictures matching any query.',       usage: ',pfp <query>' },
    { name: 'banner_search',category: 'core',      description: 'Search Pinterest for Discord banner images.',                     usage: ',banner_search <query>' },
    { name: 'gif',          category: 'core',      description: 'Search Pinterest for animated GIFs.',                            usage: ',gif <query>' },
    { name: 'wallpaper',    category: 'core',      description: 'Search Pinterest for phone or desktop wallpapers.',              usage: ',wallpaper [query]' },
    { name: 'random',       category: 'core',      description: 'Get a completely random Pinterest image from a surprise topic.', usage: ',random' },
    { name: 'trending',     category: 'core',      description: 'Show a list of trending Pinterest search topics.',              usage: ',trending' },
    { name: 'saves',        category: 'core',      description: 'Show how many results were found for a query.',                 usage: ',saves <query>' },
    { name: 'pfpinfo',      category: 'core',      description: 'Get detailed info about the first Pinterest result for a query.',usage: ',pfpinfo <query>' },
    { name: 'pfppage',      category: 'core',      description: 'Jump straight to a specific page of Pinterest results.',        usage: ',pfppage <page> <query>' },

    // Aesthetics
    { name: 'aesthetic',    category: 'aesthetic', description: 'Browse aesthetic Pinterest images.',                            usage: ',aesthetic [query]' },
    { name: 'dark',         category: 'aesthetic', description: 'Search Pinterest for dark aesthetic images.',                   usage: ',dark [query]' },
    { name: 'pastel',       category: 'aesthetic', description: 'Browse soft pastel aesthetic images.',                          usage: ',pastel [query]' },
    { name: 'vintage',      category: 'aesthetic', description: 'Find vintage and retro styled images.',                         usage: ',vintage [query]' },
    { name: 'minimalist',   category: 'aesthetic', description: 'Browse clean minimalist design images.',                        usage: ',minimalist [query]' },
    { name: 'grunge',       category: 'aesthetic', description: 'Search Pinterest for grunge aesthetic images.',                 usage: ',grunge [query]' },
    { name: 'cottagecore',  category: 'aesthetic', description: 'Browse cottagecore and fairycore aesthetic images.',            usage: ',cottagecore [query]' },
    { name: 'y2k',          category: 'aesthetic', description: 'Browse y2k and early 2000s aesthetic images.',                 usage: ',y2k [query]' },
    { name: 'dreamcore',    category: 'aesthetic', description: 'Browse dreamcore and surreal aesthetic images.',               usage: ',dreamcore [query]' },
    { name: 'dark_academia',category: 'aesthetic', description: 'Browse dark academia aesthetic images.',                       usage: ',dark_academia [query]' },
    { name: 'light_academia',category:'aesthetic', description: 'Browse light academia aesthetic images.',                      usage: ',light_academia [query]' },
    { name: 'goblincore',   category: 'aesthetic', description: 'Browse goblincore and mushroom aesthetic images.',             usage: ',goblincore [query]' },
    { name: 'neon',         category: 'aesthetic', description: 'Browse neon, cyberpunk, and vaporwave aesthetic images.',      usage: ',neon [query]' },
    { name: 'black_white',  category: 'aesthetic', description: 'Browse black and white photography from Pinterest.',           usage: ',black_white [query]' },

    // Colors
    { name: 'pink',         category: 'color',     description: 'Browse pink and girly aesthetic images.',                      usage: ',pink [query]' },
    { name: 'blue',         category: 'color',     description: 'Browse blue aesthetic images from Pinterest.',                 usage: ',blue [query]' },
    { name: 'red',          category: 'color',     description: 'Browse red aesthetic images from Pinterest.',                  usage: ',red [query]' },
    { name: 'green',        category: 'color',     description: 'Browse green and nature aesthetic images.',                    usage: ',green [query]' },
    { name: 'purple',       category: 'color',     description: 'Browse purple and lavender aesthetic images.',                 usage: ',purple [query]' },
    { name: 'brown',        category: 'color',     description: 'Browse brown and earthy aesthetic images.',                    usage: ',brown [query]' },

    // Art & Design
    { name: 'art',          category: 'art',       description: 'Search Pinterest for digital or traditional art.',             usage: ',art [query]' },
    { name: 'anime',        category: 'art',       description: 'Search Pinterest for anime fan art and screenshots.',          usage: ',anime [query]' },
    { name: 'logo',         category: 'art',       description: 'Browse logo and brand design inspiration.',                    usage: ',logo [query]' },
    { name: 'icon',         category: 'art',       description: 'Find icon and UI design references.',                         usage: ',icon [query]' },
    { name: 'collage',      category: 'art',       description: 'Browse collage-style images from Pinterest.',                  usage: ',collage [query]' },
    { name: 'moodboard',    category: 'art',       description: 'Search Pinterest for moodboard inspiration.',                  usage: ',moodboard [query]' },
    { name: 'pixel',        category: 'art',       description: 'Browse pixel art and 8-bit images from Pinterest.',            usage: ',pixel [query]' },
    { name: 'sketch',       category: 'art',       description: 'Search Pinterest for sketches and line art.',                  usage: ',sketch [query]' },

    // Fashion
    { name: 'outfit',       category: 'fashion',   description: 'Browse outfit inspiration from Pinterest.',                    usage: ',outfit [query]' },
    { name: 'streetwear',   category: 'fashion',   description: 'Find streetwear fashion images from Pinterest.',               usage: ',streetwear [query]' },
    { name: 'nails',        category: 'fashion',   description: 'Browse nail art and nail design ideas.',                       usage: ',nails [query]' },
    { name: 'hair',         category: 'fashion',   description: 'Search Pinterest for hairstyle inspiration.',                  usage: ',hair [query]' },
    { name: 'makeup',       category: 'fashion',   description: 'Browse makeup looks and tutorials from Pinterest.',            usage: ',makeup [query]' },
    { name: 'tattoo',       category: 'fashion',   description: 'Search Pinterest for tattoo designs and ideas.',               usage: ',tattoo [query]' },
    { name: 'jewelry',      category: 'fashion',   description: 'Browse jewelry and accessory inspiration from Pinterest.',     usage: ',jewelry [query]' },
    { name: 'shoes',        category: 'fashion',   description: 'Browse shoe and sneaker inspiration from Pinterest.',          usage: ',shoes [query]' },

    // Lifestyle & Nature
    { name: 'food',         category: 'lifestyle', description: 'Find food photography and recipe images on Pinterest.',       usage: ',food [query]' },
    { name: 'nature',       category: 'lifestyle', description: 'Explore nature photography from Pinterest.',                  usage: ',nature [query]' },
    { name: 'architecture', category: 'lifestyle', description: 'Browse architecture and interior design from Pinterest.',     usage: ',architecture [query]' },
    { name: 'travel',       category: 'lifestyle', description: 'Explore travel photography from Pinterest.',                  usage: ',travel [query]' },
    { name: 'room',         category: 'lifestyle', description: 'Browse room décor and interior design ideas.',                usage: ',room [query]' },
    { name: 'cafe',         category: 'lifestyle', description: 'Browse aesthetic café and coffee shop images.',               usage: ',cafe [query]' },
    { name: 'city',         category: 'lifestyle', description: 'Browse cityscape and urban photography.',                     usage: ',city [query]' },
    { name: 'sunset',       category: 'lifestyle', description: 'Browse sunset, sunrise, and sky photography.',                usage: ',sunset [query]' },
    { name: 'forest',       category: 'lifestyle', description: 'Browse forest and woodland photography.',                     usage: ',forest [query]' },
    { name: 'ocean',        category: 'lifestyle', description: 'Browse ocean, beach, and sea photography.',                   usage: ',ocean [query]' },
    { name: 'space',        category: 'lifestyle', description: 'Browse space and galaxy photography.',                        usage: ',space [query]' },
    { name: 'winter',       category: 'lifestyle', description: 'Browse winter and cozy aesthetic images.',                    usage: ',winter [query]' },
    { name: 'autumn',       category: 'lifestyle', description: 'Browse autumn and fall aesthetic images.',                    usage: ',autumn [query]' },
    { name: 'spring',       category: 'lifestyle', description: 'Browse spring and floral aesthetic images.',                  usage: ',spring [query]' },
    { name: 'summer',       category: 'lifestyle', description: 'Browse summer and tropical aesthetic images.',                usage: ',summer [query]' },
    { name: 'night',        category: 'lifestyle', description: 'Browse night and midnight aesthetic images.',                 usage: ',night [query]' },
    { name: 'rain',         category: 'lifestyle', description: 'Browse rainy day and storm aesthetic images.',                usage: ',rain [query]' },
];

// ── Categories ────────────────────────────────────────────────────────────────
const categories = [
    { key: 'all',       label: 'All',       desc: 'Browse all PinBot commands. Explore the full command library.',           icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3.5" y="3.5" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5"/><rect x="14.5" y="3.5" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5"/><rect x="3.5" y="14.5" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5"/><rect x="14.5" y="14.5" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5"/></svg>' },
    { key: 'core',      label: 'Core',      desc: 'Core Pinterest search commands.',                                          icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="11" cy="7" r="4" stroke="currentColor" stroke-width="1.5"/><path d="M11 11v10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M8 14l3-3 3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { key: 'aesthetic', label: 'Aesthetics',desc: 'Aesthetic-themed Pinterest searches.',                                     icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" stroke-width="1.5"/><path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/></svg>' },
    { key: 'color',     label: 'Colors',    desc: 'Browse Pinterest images by color theme.',                                  icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="10" r="2" fill="currentColor" opacity="0.6"/><circle cx="15" cy="10" r="2" fill="currentColor" opacity="0.6"/><circle cx="12" cy="15" r="2" fill="currentColor" opacity="0.6"/></svg>' },
    { key: 'art',       label: 'Art',       desc: 'Art, design, anime, and creative content.',                               icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 12C2 6.48 6.48 2 12 2s10 4.48 10 10c0 2-1.5 3-3 3-1.5 0-2.5-1.5-2.5-1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="7" cy="12" r="1.5" fill="currentColor"/><circle cx="10" cy="8" r="1.5" fill="currentColor"/><circle cx="14" cy="8" r="1.5" fill="currentColor"/><circle cx="17" cy="12" r="1.5" fill="currentColor"/></svg>' },
    { key: 'fashion',   label: 'Fashion',   desc: 'Outfits, beauty, nails, hair, and more.',                                 icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L8 6H4l2 14h12L20 6h-4L12 2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>' },
    { key: 'lifestyle', label: 'Lifestyle', desc: 'Travel, nature, food, seasons, and more.',                               icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12Z" stroke="currentColor" stroke-width="1.5"/><path d="M3 12H21" stroke="currentColor" stroke-width="1.5"/><path d="M12 3C14 5 15 8 15 12C15 16 14 19 12 21" stroke="currentColor" stroke-width="1.5"/><path d="M12 3C10 5 9 8 9 12C9 16 10 19 12 21" stroke="currentColor" stroke-width="1.5"/></svg>' },
];

// ── Translations ──────────────────────────────────────────────────────────────
const translations = {
    en: {
        hero_title_1: 'Search', hero_title_2: 'Pinterest Inside Discord',
        hero_btn_invite: 'Invite PinBot', hero_btn_commands: 'View Commands',
        stat_commands: 'Commands', stat_categories: 'Categories', stat_customize: 'Searches',
        section_categories: 'Explore Categories',
        command_heading: 'Commands', command_subtitle: 'Explore all PinBot commands organized by category.',
        search_placeholder: 'Search commands...',
        no_results: 'No commands found matching your search.',
        footer_copy: '© 2026 PinBot. Made with ❤️ and 📌',
        total_views: 'Total Views',
        cookie_banner_text: 'We use cookies to enhance your experience. Please accept cookies to continue.',
        cookie_accept: 'Accept Cookies', cookie_decline: 'Decline',
        all: 'All', core: 'Core', aesthetic: 'Aesthetics', color: 'Colors',
        art: 'Art', fashion: 'Fashion', lifestyle: 'Lifestyle',
    },
    es: {
        hero_title_1: 'Busca', hero_title_2: 'Pinterest en Discord',
        hero_btn_invite: 'Invitar PinBot', hero_btn_commands: 'Ver Comandos',
        stat_commands: 'Comandos', stat_categories: 'Categorías', stat_customize: 'Búsquedas',
        section_categories: 'Explorar Categorías',
        command_heading: 'Comandos', command_subtitle: 'Explora todos los comandos de PinBot.',
        search_placeholder: 'Buscar comandos...',
        no_results: 'No se encontraron comandos.',
        footer_copy: '© 2026 PinBot. Hecho con ❤️ y 📌',
        total_views: 'Vistas Totales',
        cookie_banner_text: 'Usamos cookies para mejorar tu experiencia.',
        cookie_accept: 'Aceptar', cookie_decline: 'Rechazar',
        all: 'Todos', core: 'Principal', aesthetic: 'Estéticas', color: 'Colores',
        art: 'Arte', fashion: 'Moda', lifestyle: 'Estilo de vida',
    },
    fr: {
        hero_title_1: 'Cherchez', hero_title_2: 'Pinterest dans Discord',
        hero_btn_invite: 'Inviter PinBot', hero_btn_commands: 'Voir les Commandes',
        stat_commands: 'Commandes', stat_categories: 'Catégories', stat_customize: 'Recherches',
        section_categories: 'Explorer les Catégories',
        command_heading: 'Commandes', command_subtitle: 'Explorez toutes les commandes PinBot par catégorie.',
        search_placeholder: 'Rechercher des commandes...',
        no_results: 'Aucune commande trouvée.',
        footer_copy: '© 2026 PinBot. Fait avec ❤️ et 📌',
        total_views: 'Vues Totales',
        cookie_banner_text: 'Nous utilisons des cookies pour améliorer votre expérience.',
        cookie_accept: 'Accepter', cookie_decline: 'Refuser',
        all: 'Tout', core: 'Principal', aesthetic: 'Esthétiques', color: 'Couleurs',
        art: 'Art', fashion: 'Mode', lifestyle: 'Style de vie',
    },
    de: {
        hero_title_1: 'Suche', hero_title_2: 'Pinterest in Discord',
        hero_btn_invite: 'PinBot einladen', hero_btn_commands: 'Befehle anzeigen',
        stat_commands: 'Befehle', stat_categories: 'Kategorien', stat_customize: 'Suchen',
        section_categories: 'Kategorien erkunden',
        command_heading: 'Befehle', command_subtitle: 'Alle PinBot-Befehle nach Kategorie.',
        search_placeholder: 'Befehle suchen...',
        no_results: 'Keine Befehle gefunden.',
        footer_copy: '© 2026 PinBot. Gemacht mit ❤️ und 📌',
        total_views: 'Gesamtaufrufe',
        cookie_banner_text: 'Wir verwenden Cookies, um Ihre Erfahrung zu verbessern.',
        cookie_accept: 'Akzeptieren', cookie_decline: 'Ablehnen',
        all: 'Alle', core: 'Kern', aesthetic: 'Ästhetiken', color: 'Farben',
        art: 'Kunst', fashion: 'Mode', lifestyle: 'Lebensstil',
    },
    ja: {
        hero_title_1: 'Discordで', hero_title_2: 'Pinterestを検索',
        hero_btn_invite: 'PinBotを招待', hero_btn_commands: 'コマンドを見る',
        stat_commands: 'コマンド', stat_categories: 'カテゴリー', stat_customize: '検索',
        section_categories: 'カテゴリーを探索',
        command_heading: 'コマンド', command_subtitle: 'PinBotの全コマンドをカテゴリー別に閲覧。',
        search_placeholder: 'コマンドを検索...',
        no_results: 'コマンドが見つかりません。',
        footer_copy: '© 2026 PinBot. ❤️と📌で作られました',
        total_views: '総閲覧数',
        cookie_banner_text: 'Cookieを使用して体験を向上させています。',
        cookie_accept: '承認', cookie_decline: '拒否',
        all: 'すべて', core: 'コア', aesthetic: '美学', color: '色',
        art: 'アート', fashion: 'ファッション', lifestyle: 'ライフスタイル',
    },
    ko: {
        hero_title_1: 'Discord에서', hero_title_2: 'Pinterest 검색',
        hero_btn_invite: 'PinBot 초대', hero_btn_commands: '명령어 보기',
        stat_commands: '명령어', stat_categories: '카테고리', stat_customize: '검색',
        section_categories: '카테고리 탐색',
        command_heading: '명령어', command_subtitle: 'PinBot의 모든 명령어를 카테고리별로 탐색하세요.',
        search_placeholder: '명령어 검색...',
        no_results: '명령어를 찾을 수 없습니다.',
        footer_copy: '© 2026 PinBot. ❤️와 📌로 만들어졌습니다',
        total_views: '총 조회수',
        cookie_banner_text: '경험 향상을 위해 쿠키를 사용합니다.',
        cookie_accept: '수락', cookie_decline: '거부',
        all: '전체', core: '핵심', aesthetic: '미학', color: '색상',
        art: '아트', fashion: '패션', lifestyle: '라이프스타일',
    },
    pt: {
        hero_title_1: 'Pesquise', hero_title_2: 'Pinterest no Discord',
        hero_btn_invite: 'Convidar PinBot', hero_btn_commands: 'Ver Comandos',
        stat_commands: 'Comandos', stat_categories: 'Categorias', stat_customize: 'Pesquisas',
        section_categories: 'Explorar Categorias',
        command_heading: 'Comandos', command_subtitle: 'Explore todos os comandos do PinBot por categoria.',
        search_placeholder: 'Pesquisar comandos...',
        no_results: 'Nenhum comando encontrado.',
        footer_copy: '© 2026 PinBot. Feito com ❤️ e 📌',
        total_views: 'Visualizações Totais',
        cookie_banner_text: 'Usamos cookies para melhorar sua experiência.',
        cookie_accept: 'Aceitar', cookie_decline: 'Recusar',
        all: 'Todos', core: 'Principal', aesthetic: 'Estéticas', color: 'Cores',
        art: 'Arte', fashion: 'Moda', lifestyle: 'Estilo de vida',
    },
    zh: {
        hero_title_1: '在Discord中', hero_title_2: '搜索Pinterest',
        hero_btn_invite: '邀请PinBot', hero_btn_commands: '查看命令',
        stat_commands: '命令', stat_categories: '分类', stat_customize: '搜索',
        section_categories: '探索分类',
        command_heading: '命令', command_subtitle: '按分类浏览所有PinBot命令。',
        search_placeholder: '搜索命令...',
        no_results: '未找到匹配的命令。',
        footer_copy: '© 2026 PinBot. 用❤️和📌制作',
        total_views: '总浏览量',
        cookie_banner_text: '我们使用Cookie来增强您的体验。',
        cookie_accept: '接受', cookie_decline: '拒绝',
        all: '全部', core: '核心', aesthetic: '美学', color: '颜色',
        art: '艺术', fashion: '时尚', lifestyle: '生活方式',
    },
};

// ── Language system ───────────────────────────────────────────────────────────
let currentLang = 'en';

function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) ||
           (translations['en'] && translations['en'][key]) ||
           key;
}

function applyTranslations() {
    const lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.placeholder = t('search_placeholder');
}

function initLanguage() {
    const saved = localStorage.getItem('pinbotLang') || 'en';
    currentLang = saved;
    const select = document.getElementById('languageSelect');
    if (select) {
        select.value = saved;
        select.addEventListener('change', e => {
            currentLang = e.target.value;
            localStorage.setItem('pinbotLang', currentLang);
            applyTranslations();
            renderCategoryButtons();
            renderCommands(currentCategory);
        });
    }
    applyTranslations();
}

// ── Category buttons ──────────────────────────────────────────────────────────
let currentCategory = 'all';

function renderCategoryButtons() {
    const container = document.getElementById('categoryButtons');
    if (!container) return;
    container.innerHTML = '';
    categories.forEach(cat => {
        const count = cat.key === 'all' ? commands.length : commands.filter(c => c.category === cat.key).length;
        const btn = document.createElement('button');
        btn.className = 'category-btn' + (cat.key === currentCategory ? ' active' : '');
        btn.innerHTML = `
            <span class="cat-icon">${cat.icon}</span>
            <span class="cat-label">${t(cat.key) || cat.label}</span>
            <span class="cat-count">${count}</span>
        `;
        btn.addEventListener('click', () => {
            currentCategory = cat.key;
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderCommands(cat.key);
        });
        container.appendChild(btn);
    });
}

function renderHomeCategoryButtons() {
    const container = document.getElementById('homeCategoryButtons');
    if (!container) return;
    container.innerHTML = '';
    categories.filter(c => c.key !== 'all').forEach(cat => {
        const count = commands.filter(c => c.category === cat.key).length;
        const card = document.createElement('a');
        card.href = `commands.html#${cat.key}`;
        card.className = 'category-home-card';
        card.innerHTML = `
            <div class="cat-home-icon">${cat.icon}</div>
            <div class="cat-home-label">${t(cat.key) || cat.label}</div>
            <div class="cat-home-count">${count} commands</div>
            <div class="cat-home-desc">${cat.desc}</div>
        `;
        container.appendChild(card);
    });
}

// ── Commands rendering ────────────────────────────────────────────────────────
function renderCommands(categoryKey, searchQuery = '') {
    const container = document.getElementById('commandsContainer');
    const noResults = document.getElementById('noResults');
    if (!container) return;

    let filtered = commands;
    if (categoryKey && categoryKey !== 'all') {
        filtered = filtered.filter(c => c.category === categoryKey);
    }
    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(c =>
            c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
        );
    }

    updateCommandCount(filtered.length);

    if (filtered.length === 0) {
        container.innerHTML = '';
        if (noResults) noResults.style.display = 'block';
        return;
    }
    if (noResults) noResults.style.display = 'none';

    // Group by category
    const groups = {};
    filtered.forEach(cmd => {
        if (!groups[cmd.category]) groups[cmd.category] = [];
        groups[cmd.category].push(cmd);
    });

    container.innerHTML = '';
    Object.entries(groups).forEach(([catKey, cmds]) => {
        const cat = categories.find(c => c.key === catKey);
        const groupEl = document.createElement('div');
        groupEl.className = 'command-group';
        groupEl.id = catKey;
        groupEl.innerHTML = `
            <div class="command-group-header">
                <h3>${cat ? (t(catKey) || cat.label) : catKey}</h3>
                <span class="command-group-pill">${cmds.length} command${cmds.length !== 1 ? 's' : ''}</span>
            </div>
            <div class="command-group-grid">
                ${cmds.map(cmd => `
                    <div class="command-card">
                        <div class="command-name">,${cmd.name}</div>
                        <div class="command-desc">${cmd.description}</div>
                        <div class="command-usage"><code>${cmd.usage}</code></div>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(groupEl);
    });
}

// ── Search ────────────────────────────────────────────────────────────────────
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', e => {
            renderCommands(currentCategory, e.target.value.trim());
        });
    }

    // Scroll progress bar
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / docHeight) * 100;
        const bar = document.getElementById('progressBar');
        if (bar) bar.style.width = progress + '%';

        // Navbar scroll class
        const navbar = document.querySelector('.navbar');
        if (navbar) navbar.classList.toggle('scrolled', scrollTop > 20);

        // Back to top
        const backToTop = document.getElementById('backToTop');
        if (backToTop) backToTop.classList.toggle('visible', scrollTop > 400);
    });

    // Back to top button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
}

// ── Stats ─────────────────────────────────────────────────────────────────────
function updateCommandCount(count) {
    const commandCount = document.getElementById('commandCount');
    const commandStatus = document.getElementById('commandStatus');
    if (commandCount) commandCount.textContent = count;
    if (commandStatus) commandStatus.textContent = `Showing ${count} command${count === 1 ? '' : 's'}`;
}

function updateHomepageStats() {
    const statCommands = document.getElementById('stat-commands');
    const statCategories = document.getElementById('stat-categories');
    const aboutCommandCount = document.getElementById('aboutCommandCount');
    const aboutCategoryCount = document.getElementById('aboutCategoryCount');
    if (statCommands) statCommands.textContent = commands.length + '+';
    if (statCategories) statCategories.textContent = String(categories.length - 1);
    if (aboutCommandCount) aboutCommandCount.textContent = commands.length + '+';
    if (aboutCategoryCount) aboutCategoryCount.textContent = String(categories.length - 1);
}

// ── Cookie consent ────────────────────────────────────────────────────────────
function initCookieConsent() {
    const banner = document.getElementById('cookieBanner');
    if (!banner) return;
    const consent = localStorage.getItem('pinbotCookieConsent');
    if (consent === 'accepted' || consent === 'declined') { banner.style.display = 'none'; return; }
    setTimeout(() => {
        banner.style.display = 'flex';
        banner.offsetHeight;
        banner.classList.add('visible');
    }, 1500);
    document.getElementById('acceptCookies')?.addEventListener('click', () => setCookieConsent('accepted'));
    document.getElementById('declineCookies')?.addEventListener('click', () => setCookieConsent('declined'));
}

function setCookieConsent(value) {
    localStorage.setItem('pinbotCookieConsent', value);
    const banner = document.getElementById('cookieBanner');
    if (banner) {
        banner.classList.remove('visible');
        banner.classList.add('hidden');
        setTimeout(() => { banner.style.display = 'none'; }, 300);
    }
}

// ── View counter ──────────────────────────────────────────────────────────────
async function initViewCounter() {
    const viewCountEl = document.getElementById('viewCount');
    if (!viewCountEl) return;
    try {
        const res = await fetch('https://api.counterapi.dev/v1/pinbot-discord/visits/up');
        if (res.ok) {
            const data = await res.json();
            animateCounter(viewCountEl, 0, (data.count || 0) + 1, 2000);
        } else {
            viewCountEl.textContent = '---';
        }
    } catch {
        const mock = Math.floor(Math.random() * 200) + 1200;
        animateCounter(viewCountEl, 0, mock, 2000);
    }
}

function animateCounter(element, start, end, duration) {
    let startTime = null;
    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start).toLocaleString();
        if (progress < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
}

// ── Reveal on scroll ──────────────────────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    initLanguage();

    typewriterEffect('typewriterText',
        'Type ,pfp <anything> in Discord — browse Pinterest image results with ◀ ▶ page buttons. 55+ aesthetic commands included.',
        22
    );

    renderHomeCategoryButtons();

    if (document.getElementById('categoryButtons')) {
        renderCategoryButtons();
        renderCommands('all');
    }

    setupEventListeners();
    initCookieConsent();
    initViewCounter();
});

window.addEventListener('load', () => {
    updateHomepageStats();
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
