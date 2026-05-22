const icons = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.2v13.6l10.8-6.8L8 5.2Z"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M7 4.5h10v15l-5-3.2-5 3.2v-15Z"/></svg>',
    bookmarkFilled: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5h10v15l-5-3.2-5 3.2v-15Z"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="m6 6 12 12M18 6 6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m21 3-6.5 18-3.7-7.8L3 9.5 21 3Z"/></svg>'
};

const titles = [
    {
        id: 'michael',
        type: 'Movie',
        title: 'Michael',
        year: 2026,
        image: 'img/movies/michael-movie.png',
        rating: 39,
        consensus: 'While Jaafar Jackson brings the King of Pop to uncanny life, this musical biopic plays more like a greatest hits album than a revealing portrait.',
        synopsis: 'A cinematic portrait of the life and legacy of Michael Jackson, following the artist from family stages to global icon status.',
        starring: 'Jaafar Jackson, Miles Teller, Colman Domingo, Nia Long',
        director: 'Antoine Fuqua'
    },
    {
        id: 'project-hail-mary',
        type: 'Movie',
        title: 'Project Hail Mary',
        year: 2026,
        image: 'img/movies/project-hailmary.png',
        rating: 94,
        consensus: 'A visually dazzling space odyssey carried by Ryan Gosling at his most winning, fusing smarts and heart.',
        synopsis: 'Science teacher Ryland Grace wakes on a spaceship light years from home with no memory and a mission that may decide Earth\'s survival.',
        starring: 'Ryan Gosling, Sandra Huller, James Ortiz, Lionel Boyce',
        director: 'Phil Lord, Christopher Miller'
    },
    {
        id: 'punisher',
        type: 'Movie',
        title: 'The Punisher: One Last Kill',
        year: 2026,
        image: 'img/movies/punisher-marvel.png',
        rating: 76,
        consensus: 'A pared-down actioner that cements Jon Bernthal as a definitive Frank Castle in a self-contained revenge story.',
        synopsis: 'As Frank Castle searches for meaning beyond revenge, an unexpected force pulls him back into the fight.',
        starring: 'Jon Bernthal, Jason R. Moore, Roe Rancell, Mila Jaymes',
        director: 'Reinaldo Marcus Green'
    },
    {
        id: 'sheep-detectives',
        type: 'Movie',
        title: 'The Sheep Detectives',
        year: 2026,
        image: 'img/movies/the-sheep-detectives.png',
        rating: 94,
        consensus: 'Drolly funny and sweet, this family mystery wraps disarmingly thoughtful themes in a cozy package.',
        synopsis: 'A shepherd reads detective novels to his sheep every night, then discovers his flock may be better at solving mysteries than anyone expected.',
        starring: 'Hugh Jackman, Nicholas Braun, Emma Thompson, Nicholas Galitzine',
        director: 'Kyle Balda'
    },
    {
        id: 'mortal-kombat',
        type: 'Movie',
        title: 'Mortal Kombat II',
        year: 2026,
        image: 'img/movies/mortal-kombat-2.png',
        rating: 64,
        consensus: 'A self-aware slugfest that plays directly to franchise fans and keeps the tournament moving.',
        synopsis: 'The next high-stakes installment in the video game franchise returns with brutal fights, new champions, and bigger realms.',
        starring: 'Karl Urban, Adeline Rudolph, Jessica McNamee, Josh Lawson',
        director: 'Simon McQuoid'
    },
    {
        id: 'bright-creatures',
        type: 'Movie',
        title: 'Remarkably Bright Creatures',
        year: 2026,
        image: 'img/movies/remarkably-bright-creatures.png',
        rating: 83,
        consensus: 'Grounded by Sally Field, this restrained melodrama is sweet without losing its bite.',
        synopsis: 'A widow working at a local aquarium finds an unlikely source of connection and begins rebuilding her life.',
        starring: 'Sally Field, Lewis Pullman, Colm Meaney, Joan Chen',
        director: 'Olivia Newman'
    },
    {
        id: 'send-help',
        type: 'Movie',
        title: 'Send Help',
        year: 2026,
        image: 'img/movies/send-help.png',
        rating: 92,
        consensus: 'A viciously clever survival thriller that lets Sam Raimi turn workplace tension into island mayhem.',
        synopsis: 'Two colleagues survive a plane crash and become stranded on a deserted island where old resentments become immediate threats.',
        starring: 'Rachel McAdams, Dylan O\'Brien, Edyll Ismail, Dennis Haysbert',
        director: 'Sam Raimi'
    },
    {
        id: 'is-god-is',
        type: 'Movie',
        title: 'Is God Is',
        year: 2026,
        image: 'img/movies/is-god-is.png',
        rating: 98,
        consensus: 'A freewheeling revenge thriller fueled by righteous fury and confident direction.',
        synopsis: 'Two sisters begin an epic quest for revenge that forces them to confront a charged family history.',
        starring: 'Kara Young, Mallori Johnson, Vivica A. Fox, Janelle Monae',
        director: 'Aleshea Harris'
    },
    {
        id: 'mandalorian',
        type: 'Movie',
        title: 'The Mandalorian and Grogu',
        year: 2026,
        image: 'img/movies/mandalorian.png',
        rating: 63,
        consensus: 'A compact Star Wars adventure built around familiar faces, frontier danger, and a galaxy still settling after the Empire.',
        synopsis: 'Imperial warlords remain scattered as the New Republic works to protect everything the Rebellion fought to win.',
        starring: 'Pedro Pascal, Sigourney Weaver, Jeremy Allen White, Jonathan Coyne',
        director: 'Jon Favreau'
    },
    {
        id: 'legends',
        type: 'Series',
        title: 'Legends',
        year: 2026,
        image: 'img/series/legends.jpg',
        rating: 88,
        consensus: 'A gripping ensemble drama balancing personal relationships with high-stakes power plays.',
        synopsis: 'Intertwined legendary figures navigate power, ambition, and destiny as every episode reveals new layers of their lives.',
        starring: 'Ensemble Cast',
        director: 'Showrunner TBA'
    },
    {
        id: 'lord-of-the-flies',
        type: 'Series',
        title: 'Lord of the Flies',
        year: 2026,
        image: 'img/series/lord-of-the-flies.jpg',
        rating: 75,
        consensus: 'A dark reimagining that captures the psychological descent at the heart of the classic tale.',
        synopsis: 'Students stranded on a remote island watch civilization crumble as survival, fear, and power reshape the group.',
        starring: 'Young Ensemble Cast',
        director: 'Showrunner TBA'
    },
    {
        id: 'off-campus',
        type: 'Series',
        title: 'Off-Campus',
        year: 2026,
        image: 'img/series/off-campus.jpg',
        rating: 82,
        consensus: 'A witty series about post-college life with warmth, messy ambition, and strong performances.',
        synopsis: 'Four friends navigate careers, relationships, and the realization that adulthood is not what they expected.',
        starring: 'Young Adult Cast',
        director: 'Showrunner TBA'
    },
    {
        id: 'widows-bay',
        type: 'Series',
        title: 'Widow\'s Bay',
        year: 2026,
        image: 'img/series/widow\'s-bay.jpg',
        rating: 86,
        consensus: 'A sophisticated mystery drama with intricate character dynamics and addictive twists.',
        synopsis: 'In a coastal town, a widow uncovers secrets about her late husband that lead to deception, revenge, and unexpected alliances.',
        starring: 'Mystery Ensemble',
        director: 'Showrunner TBA'
    }
];

const titleMap = new Map(titles.map((title) => [title.id, title]));
const movies = titles.filter((title) => title.type === 'Movie');
const series = titles.filter((title) => title.type === 'Series');

const collections = {
    trending: ['project-hail-mary', 'send-help', 'is-god-is', 'mandalorian', 'legends', 'sheep-detectives', 'punisher', 'bright-creatures'],
    'new-releases': ['mandalorian', 'michael', 'mortal-kombat', 'send-help', 'off-campus', 'widows-bay', 'project-hail-mary', 'bright-creatures'],
    'top-picks': ['is-god-is', 'project-hail-mary', 'sheep-detectives', 'send-help', 'legends', 'widows-bay', 'bright-creatures', 'off-campus'],
    'popular-movies': movies.map((title) => title.id),
    recommended: ['project-hail-mary', 'send-help', 'sheep-detectives', 'bright-creatures', 'is-god-is', 'punisher', 'mandalorian', 'mortal-kombat'],
    classics: ['michael', 'mandalorian', 'mortal-kombat', 'punisher', 'is-god-is', 'bright-creatures', 'project-hail-mary', 'sheep-detectives'],
    'trending-series': series.map((title) => title.id),
    'new-series': ['widows-bay', 'off-campus', 'lord-of-the-flies', 'legends'],
    'top-rated': ['legends', 'widows-bay', 'off-campus', 'lord-of-the-flies']
};

const WATCHLIST_KEY = 'kingflix-watchlist';

function getRatingClass(rating) {
    if (rating >= 75) return 'rating';
    if (rating >= 50) return 'rating mid';
    return 'rating low';
}

function getWatchlist() {
    try {
        const parsed = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function setWatchlist(ids) {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(ids));
}

function isSaved(id) {
    return getWatchlist().includes(id);
}

function toggleSaved(id) {
    const saved = getWatchlist();
    const next = saved.includes(id) ? saved.filter((savedId) => savedId !== id) : [...saved, id];
    setWatchlist(next);
    updateSaveButtons();
    renderSavedTitles();
}

function applyButtonIcons(scope = document) {
    scope.querySelectorAll('[data-icon]').forEach((button) => {
        const iconName = button.getAttribute('data-icon');
        if (!icons[iconName] || button.querySelector('svg')) return;
        button.insertAdjacentHTML('afterbegin', icons[iconName]);
    });
}

function createSaveButton(item) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'icon-button save-button';
    button.dataset.saveId = item.id;
    button.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleSaved(item.id);
    });
    return button;
}

function createCard(item) {
    const card = document.createElement('article');
    card.className = 'title-card';
    card.dataset.titleId = item.id;

    const poster = document.createElement('button');
    poster.type = 'button';
    poster.className = 'poster-button';
    poster.style.backgroundImage = `url("${item.image}")`;
    poster.setAttribute('aria-label', `View details for ${item.title}`);
    poster.innerHTML = `<span class="poster-play">${icons.play}</span>`;
    poster.addEventListener('click', () => openMovieModal(item));

    const body = document.createElement('div');
    body.className = 'card-body';

    const copy = document.createElement('div');
    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = item.title;

    const meta = document.createElement('div');
    meta.className = 'card-meta';
    meta.innerHTML = `<span>${item.type}</span><span>${item.year}</span><span class="${getRatingClass(item.rating)}">${item.rating}%</span>`;

    copy.append(title, meta);
    body.append(copy, createSaveButton(item));
    card.append(poster, body);

    return card;
}

function populateRail(id, items) {
    const container = document.getElementById(id);
    if (!container) return;

    container.innerHTML = '';
    items.forEach((item) => container.appendChild(createCard(item)));
}

function populateCollections() {
    Object.entries(collections).forEach(([id, itemIds]) => {
        populateRail(id, itemIds.map((itemId) => titleMap.get(itemId)).filter(Boolean));
    });
}

function ensureModal() {
    if (document.getElementById('movieModal')) return;

    const modal = document.createElement('div');
    modal.id = 'movieModal';
    modal.className = 'modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = '<div class="modal-content" id="modalMovieContent"></div>';
    document.body.appendChild(modal);

    modal.addEventListener('click', (event) => {
        if (event.target === modal) closeMovieModal();
    });
}

function openMovieModal(item) {
    ensureModal();

    const modal = document.getElementById('movieModal');
    const content = document.getElementById('modalMovieContent');
    content.innerHTML = `
        <div class="modal-body">
            <img class="modal-poster" src="${item.image}" alt="${item.title}">
            <div class="modal-details">
                <button class="icon-button modal-close" type="button" aria-label="Close details">${icons.close}</button>
                <h2>${item.title}</h2>
                <div class="modal-meta">
                    <span>${item.type}</span>
                    <span>${item.year}</span>
                    <span class="${getRatingClass(item.rating)}">${item.rating}% rating</span>
                </div>
                <p>${item.synopsis}</p>
                <div class="modal-section">
                    <h3>Critics consensus</h3>
                    <p>${item.consensus}</p>
                </div>
                <div class="modal-section">
                    <h3>Cast</h3>
                    <p>${item.starring}</p>
                </div>
                <div class="modal-section">
                    <h3>Director</h3>
                    <p>${item.director}</p>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-primary" type="button" data-icon="play">Start watching</button>
                    <button class="btn btn-secondary modal-save" type="button" data-save-id="${item.id}" data-icon="bookmark">Save to list</button>
                </div>
            </div>
        </div>
    `;

    content.querySelector('.modal-close').addEventListener('click', closeMovieModal);
    content.querySelector('.modal-save').addEventListener('click', () => toggleSaved(item.id));
    applyButtonIcons(content);
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    updateSaveButtons();
}

function closeMovieModal() {
    const modal = document.getElementById('movieModal');
    if (!modal) return;
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function updateSaveButtons() {
    const saved = getWatchlist();
    document.querySelectorAll('[data-save-id]').forEach((button) => {
        const savedNow = saved.includes(button.dataset.saveId);
        const compact = button.classList.contains('icon-button');
        button.classList.toggle('is-saved', savedNow);
        button.setAttribute('aria-pressed', savedNow ? 'true' : 'false');
        button.setAttribute('aria-label', savedNow ? 'Remove from my list' : 'Save to my list');

        if (compact) {
            button.innerHTML = savedNow ? icons.bookmarkFilled : icons.bookmark;
        } else {
            button.innerHTML = `${savedNow ? icons.bookmarkFilled : icons.bookmark}${savedNow ? 'Saved' : 'Save to list'}`;
        }
    });
}

function renderSavedTitles() {
    const grid = document.getElementById('saved-grid');
    const empty = document.getElementById('empty-list');
    if (!grid || !empty) return;

    const savedItems = getWatchlist().map((id) => titleMap.get(id)).filter(Boolean);
    grid.innerHTML = '';
    savedItems.forEach((item) => grid.appendChild(createCard(item)));
    empty.hidden = savedItems.length > 0;
    updateSaveButtons();
}

function setupTheme() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.documentElement.classList.add('light-theme');
    }

    toggle.setAttribute('aria-pressed', document.documentElement.classList.contains('light-theme') ? 'true' : 'false');
    toggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('light-theme');
        const isLight = document.documentElement.classList.contains('light-theme');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        toggle.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    });
}

function setupNavigation() {
    const page = document.body.dataset.page;
    document.querySelectorAll(`[data-nav="${page}"]`).forEach((link) => {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
    });
}

function setupContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (!form || !status) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        status.hidden = false;
        form.reset();
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMovieModal();
});

document.addEventListener('DOMContentLoaded', () => {
    applyButtonIcons();
    setupNavigation();
    setupTheme();
    ensureModal();
    populateCollections();
    renderSavedTitles();
    setupContactForm();
    updateSaveButtons();
});
