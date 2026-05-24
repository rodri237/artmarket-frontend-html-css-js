/**
 * ArtMarket - JavaScript Principal
 * Gestion de l'état, du routage et de la logique métier
 * 
 * Architecture simple SPA (Single Page Application) sans framework
 * pour rester accessible à un étudiant de 2ème année
 */

// =============================================
// DONNÉES DE DÉMONSTRATION
// =============================================

// Catégories avec images de fond pour le dashboard artiste
const CATEGORIES = [
  { id: 'peinture',        name: 'Peinture',        emoji: '🎨', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80' },
  { id: 'sculpture',       name: 'Sculpture',       emoji: '🗿', img: 'https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=800&q=80' },
  { id: 'art-plastique',   name: 'Art Plastique',   emoji: '🖼️', img: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&q=80' },
  { id: 'art-contemporain',name: 'Art Contemporain',emoji: '✨', img: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&q=80' },
  { id: 'poesie',          name: 'Poésie',          emoji: '📜', img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80' },
];

// Artistes de démonstration
const ARTISTS = [
  { id: 1, name: 'Marie Dubois',   email: 'artist1@example.com', password: 'artist123', role: 'artist' },
  { id: 2, name: 'Pierre Martin',  email: 'artist2@example.com', password: 'artist123', role: 'artist' },
];

// Œuvres de démonstration
const ARTWORKS_DEMO = [
  {
    id: 1,
    title: 'Symphonie en Bleu',
    category: 'peinture',
    artist: 'Marie Dubois',
    artistId: 1,
    description: 'Une œuvre abstraite qui capture l\'essence du mouvement et de l\'émotion à travers des nuances de bleu.',
    originalIdea: 'Inspirée par les nuits de Lagos, cette peinture cherche à retranscrire le rythme de la ville et la mélancolie douce du crépuscule africain.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&q=80',
    likes: 45,
    status: 'available',
    createdAt: '10/05/2023',
    exposedAt: '15/01/2024',
    type: 'physical',
  },
  {
    id: 2,
    title: 'Harmonie Chromatique',
    category: 'peinture',
    artist: 'Pierre Martin',
    artistId: 2,
    description: 'Peinture à l\'huile explorant les relations entre les couleurs.',
    originalIdea: 'Un hommage au paysage du Sahel à la saison des pluies, quand la terre rouge retrouve son manteau vert.',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    likes: 71,
    status: 'available',
    createdAt: '03/08/2023',
    exposedAt: '20/02/2024',
    type: 'physical',
  },
  {
    id: 3,
    title: 'Fragments de Réalité',
    category: 'art-plastique',
    artist: 'Marie Dubois',
    artistId: 1,
    description: 'Art plastique mêlant différents matériaux pour créer une œuvre unique.',
    originalIdea: 'Une réflexion sur les identités multiples de la femme africaine moderne, entre tradition et modernité.',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1573521193826-58c7dc2e13e3?w=800&q=80',
    likes: 54,
    status: 'available',
    createdAt: '15/11/2023',
    exposedAt: '01/03/2024',
    type: 'physical',
  },
  {
    id: 4,
    title: 'Installation Lumineuse',
    category: 'art-contemporain',
    artist: 'Pierre Martin',
    artistId: 2,
    description: 'Une installation contemporaine jouant avec la lumière et les ombres.',
    originalIdea: 'Explorer comment la lumière artificielle transforme notre perception de l\'espace dans les mégalopoles africaines.',
    price: 5000,
    image: 'https://images.unsplash.com/photo-1594608661623-aa0bd3a69d98?w=800&q=80',
    likes: 89,
    status: 'available',
    createdAt: '20/01/2024',
    exposedAt: '10/04/2024',
    type: 'physical',
  },
  {
    id: 5,
    title: 'Vers l\'Infini',
    category: 'poesie',
    artist: 'Marie Dubois',
    artistId: 1,
    description: 'Recueil de poèmes explorant les thèmes de l\'amour et de la nature.',
    originalIdea: 'Un voyage poétique inspiré des griots d\'Afrique de l\'Ouest, gardiens de la mémoire collective.',
    price: 25,
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80',
    likes: 32,
    status: 'available',
    createdAt: '05/03/2024',
    exposedAt: '15/04/2024',
    type: 'digital',
  },
  {
    id: 6,
    title: 'L\'Éternité Figée',
    category: 'sculpture',
    artist: 'Pierre Martin',
    artistId: 2,
    description: 'Sculpture contemporaine en bronze représentant la fluidité du temps.',
    originalIdea: 'Réinterprétation des masques ancestraux Yoruba dans un langage sculptural contemporain.',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=80',
    likes: 67,
    status: 'available',
    createdAt: '10/02/2023',
    exposedAt: '30/06/2024',
    type: 'physical',
  },
];

// Utilisateurs de démonstration
const USERS_DEMO = [
  { id: 1, name: 'Marie Dubois',    email: 'artist1@example.com', password: 'artist123', role: 'artist'  },
  { id: 2, name: 'Sophie Laurent',  email: 'buyer1@example.com',  password: 'buyer123',  role: 'buyer'   },
  { id: 3, name: 'Admin ArtMarket', email: 'admin@artmarket.com', password: 'admin123',  role: 'admin'   },
  { id: 4, name: 'Pierre Martin',   email: 'artist2@example.com', password: 'artist123', role: 'artist'  },
];

// =============================================
// ÉTAT DE L'APPLICATION
// =============================================

// On garde l'état en mémoire (pas de localStorage comme dans les spécifications)
let AppState = {
  currentUser: null,
  currentPage: 'home',
  currentParams: {},

  // Données
  artworks: [...ARTWORKS_DEMO],
  users: [...USERS_DEMO],
  cart: [],
  favorites: [],
  orders: [],

  // Filtres du catalogue
  filters: {
    search: '',
    category: 'all',
    price: 'all',
    sort: 'recent',
  },
};

// =============================================
// ROUTEUR SIMPLE
// =============================================

/**
 * Navigate to a page
 * @param {string} page - Page name
 * @param {object} params - Optional parameters
 */
function navigateTo(page, params = {}) {
  AppState.currentPage = page;
  AppState.currentParams = params;
  renderApp();
  // Scroll vers le haut
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =============================================
// AUTHENTIFICATION
// =============================================

function login(email, password) {
  const user = AppState.users.find(u => u.email === email && u.password === password);
  if (!user) return false;
  AppState.currentUser = user;
  return true;
}

function logout() {
  AppState.currentUser = null;
  AppState.cart = [];
  AppState.favorites = [];
  navigateTo('home');
}

function register(name, email, password, role) {
  // Vérifier si l'email existe déjà
  if (AppState.users.find(u => u.email === email)) return false;

  const newUser = {
    id: AppState.users.length + 1,
    name,
    email,
    password,
    role,
  };
  AppState.users.push(newUser);
  AppState.currentUser = newUser;
  return true;
}

// =============================================
// LOGIQUE PANIER
// =============================================

function addToCart(artworkId) {
  const artwork = AppState.artworks.find(a => a.id === artworkId);
  if (!artwork || artwork.status === 'sold') return false;

  // Vérifier si déjà dans le panier
  if (AppState.cart.find(item => item.artworkId === artworkId)) {
    showToast('Cette œuvre est déjà dans votre panier', 'info');
    return false;
  }

  // Réserver temporairement l'œuvre (logique uniqueness)
  artwork.status = 'reserved';

  AppState.cart.push({
    artworkId,
    addedAt: new Date(),
    // Réservation temporaire de 15 minutes
    reservedUntil: new Date(Date.now() + 15 * 60 * 1000),
  });

  showToast('Œuvre ajoutée au panier !', 'success');
  renderNavbar();
  return true;
}

function removeFromCart(artworkId) {
  const idx = AppState.cart.findIndex(item => item.artworkId === artworkId);
  if (idx === -1) return;

  // Libérer la réservation
  const artwork = AppState.artworks.find(a => a.id === artworkId);
  if (artwork && artwork.status === 'reserved') {
    artwork.status = 'available';
  }

  AppState.cart.splice(idx, 1);
  renderNavbar();
}

function getCartTotal() {
  return AppState.cart.reduce((total, item) => {
    const artwork = AppState.artworks.find(a => a.id === item.artworkId);
    return total + (artwork ? artwork.price : 0);
  }, 0);
}

// =============================================
// LOGIQUE FAVORIS
// =============================================

function toggleFavorite(artworkId) {
  const idx = AppState.favorites.indexOf(artworkId);
  if (idx === -1) {
    AppState.favorites.push(artworkId);
    showToast('Ajouté aux favoris ❤️', 'success');
  } else {
    AppState.favorites.splice(idx, 1);
    showToast('Retiré des favoris', 'info');
  }
}

function isFavorite(artworkId) {
  return AppState.favorites.includes(artworkId);
}

// =============================================
// LOGIQUE COMMANDE
// =============================================

function placeOrder() {
  if (AppState.cart.length === 0) return null;

  const orderId = 'INV-' + Date.now();
  const order = {
    id: orderId,
    userId: AppState.currentUser.id,
    items: AppState.cart.map(item => ({ ...item })),
    total: getCartTotal(),
    date: new Date().toLocaleDateString('fr-FR'),
    status: 'confirmed',
  };

  // Marquer les œuvres comme vendues
  AppState.cart.forEach(item => {
    const artwork = AppState.artworks.find(a => a.id === item.artworkId);
    if (artwork) artwork.status = 'sold';
  });

  AppState.orders.push(order);
  AppState.cart = [];
  renderNavbar();

  return order;
}

// =============================================
// FILTRES CATALOGUE
// =============================================

function getFilteredArtworks() {
  let result = AppState.artworks.filter(a => a.status !== 'sold');

  const { search, category, price, sort } = AppState.filters;

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.artist.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q)
    );
  }

  if (category !== 'all') {
    result = result.filter(a => a.category === category);
  }

  if (price === 'low')    result = result.filter(a => a.price < 1000);
  if (price === 'mid')    result = result.filter(a => a.price >= 1000 && a.price <= 3000);
  if (price === 'high')   result = result.filter(a => a.price > 3000);

  if (sort === 'recent')       result.sort((a, b) => b.id - a.id);
  if (sort === 'popular')      result.sort((a, b) => b.likes - a.likes);
  if (sort === 'price_asc')    result.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc')   result.sort((a, b) => b.price - a.price);

  return result;
}

// =============================================
// GESTION DES ŒUVRES (ARTISTE)
// =============================================

function addArtwork(data) {
  const newArtwork = {
    id: AppState.artworks.length + 1,
    ...data,
    artistId: AppState.currentUser.id,
    artist: AppState.currentUser.name,
    likes: 0,
    status: 'available',
  };
  AppState.artworks.push(newArtwork);
  return newArtwork;
}

function deleteArtwork(artworkId) {
  const idx = AppState.artworks.findIndex(a => a.id === artworkId);
  if (idx !== -1) AppState.artworks.splice(idx, 1);
}

function getArtistArtworks(artistId, category = null) {
  let result = AppState.artworks.filter(a => a.artistId === artistId);
  if (category) result = result.filter(a => a.category === category);
  return result;
}

// =============================================
// TOAST NOTIFICATIONS
// =============================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const iconMap = { success: 'ti-circle-check', error: 'ti-circle-x', info: 'ti-info-circle' };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="ti ${iconMap[type] || iconMap.info}"></i><span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = '0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// =============================================
// RENDU DE LA NAVBAR
// =============================================

function renderNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const user = AppState.currentUser;
  const cartCount = AppState.cart.length;

  if (!user) {
    // Navbar visiteur
    navbar.innerHTML = `
      <a class="navbar-brand" onclick="navigateTo('home')">
        <div class="brand-icon">🎨</div>
        <span>ArtMarket</span>
      </a>
      <ul class="navbar-nav">
        <li><a onclick="navigateTo('explore')" class="${AppState.currentPage === 'explore' ? 'active' : ''}">
          <i class="ti ti-compass nav-icon"></i> Explorer
        </a></li>
        <li><a onclick="navigateTo('login')" class="btn btn-outline btn-sm">Se connecter</a></li>
        <li><a onclick="navigateTo('register')" class="btn btn-primary btn-sm">S'inscrire</a></li>
      </ul>
    `;
  } else if (user.role === 'buyer') {
    // Navbar acheteur
    navbar.innerHTML = `
      <a class="navbar-brand" onclick="navigateTo('buyer-dashboard')">
        <div class="brand-icon">🎨</div>
        <span>ArtMarket</span>
      </a>
      <ul class="navbar-nav">
        <li><a onclick="navigateTo('explore')" class="${AppState.currentPage === 'explore' ? 'active' : ''}">
          <i class="ti ti-compass nav-icon"></i> Explorer
        </a></li>
        <li><a onclick="navigateTo('favorites')" class="${AppState.currentPage === 'favorites' ? 'active' : ''}">
          <i class="ti ti-heart nav-icon"></i> Favoris
        </a></li>
        <li>
          <a onclick="navigateTo('cart')" class="cart-badge ${AppState.currentPage === 'cart' ? 'active' : ''}">
            <i class="ti ti-shopping-cart nav-icon"></i> Panier
            ${cartCount > 0 ? `<span class="badge">${cartCount}</span>` : ''}
          </a>
        </li>
        <li>
          <div class="navbar-user" onclick="navigateTo('buyer-dashboard')">
            <div class="user-avatar">${user.name.charAt(0)}</div>
            <span>${user.name.split(' ')[0]}</span>
          </div>
        </li>
        <li><button class="btn-logout" onclick="logout()"><i class="ti ti-logout"></i> Déconnexion</button></li>
      </ul>
    `;
  } else if (user.role === 'artist') {
    // Navbar artiste
    navbar.innerHTML = `
      <a class="navbar-brand" onclick="navigateTo('artist-dashboard')">
        <div class="brand-icon">🎨</div>
        <span>ArtMarket</span>
      </a>
      <ul class="navbar-nav">
        <li><a onclick="navigateTo('explore')" class="${AppState.currentPage === 'explore' ? 'active' : ''}">
          <i class="ti ti-compass nav-icon"></i> Explorer
        </a></li>
        <li>
          <div class="navbar-user" onclick="navigateTo('artist-dashboard')">
            <div class="user-avatar">${user.name.charAt(0)}</div>
            <span>${user.name.split(' ')[0]}</span>
          </div>
        </li>
        <li><button class="btn-logout" onclick="logout()"><i class="ti ti-logout"></i> Déconnexion</button></li>
      </ul>
    `;
  } else if (user.role === 'admin') {
    // Navbar admin
    navbar.innerHTML = `
      <a class="navbar-brand" onclick="navigateTo('admin-dashboard')">
        <div class="brand-icon">🎨</div>
        <span>ArtMarket</span>
      </a>
      <ul class="navbar-nav">
        <li><a onclick="navigateTo('admin-dashboard')" class="${AppState.currentPage === 'admin-dashboard' ? 'active' : ''}">
          <i class="ti ti-layout-dashboard nav-icon"></i> Admin
        </a></li>
        <li>
          <div class="navbar-user">
            <div class="user-avatar" style="background:#EF4444">${user.name.charAt(0)}</div>
            <span>${user.name.split(' ')[0]}</span>
          </div>
        </li>
        <li><button class="btn-logout" onclick="logout()"><i class="ti ti-logout"></i> Déconnexion</button></li>
      </ul>
    `;
  }
}

// =============================================
// COMPOSANT CARTE ŒUVRE
// =============================================

function renderArtworkCard(artwork, showActions = true) {
  const inCart = AppState.cart.some(item => item.artworkId === artwork.id);
  const liked = isFavorite(artwork.id);
  const isSold = artwork.status === 'sold';
  const isReserved = artwork.status === 'reserved';

  return `
    <div class="artwork-card">
      <div class="artwork-card-image">
        <img src="${artwork.image}" alt="${artwork.title}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=60'">
        ${isSold ? '<span class="artwork-card-status status-sold">Vendu</span>' : ''}
        ${isReserved ? '<span class="artwork-card-status status-reserved">Réservé</span>' : ''}
        <button class="artwork-card-like ${liked ? 'active' : ''}"
                onclick="handleLike(${artwork.id}, event)">
          <i class="ti ${liked ? 'ti-heart-filled' : 'ti-heart'}"></i>
        </button>
      </div>
      <div class="artwork-card-body">
        <span class="artwork-card-category">${getCategoryName(artwork.category)}</span>
        <h3 class="artwork-card-title">${artwork.title}</h3>
        <p class="artwork-card-artist">Par ${artwork.artist}</p>
        <p class="artwork-card-desc">${artwork.description}</p>
        <div class="artwork-card-footer">
          <span class="artwork-price">${artwork.price.toLocaleString('fr-FR')}€</span>
          <span class="artwork-likes"><i class="ti ti-heart"></i> ${artwork.likes}</span>
        </div>
        ${showActions ? `
        <div class="artwork-card-actions">
          <button class="btn btn-outline" onclick="navigateTo('product-detail', {id: ${artwork.id}})">
            Détails
          </button>
          ${!isSold && !isReserved ? `
          <button class="btn btn-dark ${inCart ? 'disabled' : ''}" 
                  onclick="handleAddToCart(${artwork.id})"
                  ${inCart ? 'disabled' : ''}>
            <i class="ti ti-shopping-cart"></i>
            ${inCart ? 'Dans le panier' : 'Ajouter'}
          </button>
          ` : `<button class="btn btn-outline" disabled style="opacity:0.5;flex:1">
            ${isSold ? 'Vendu' : 'Réservé'}
          </button>`}
        </div>` : ''}
      </div>
    </div>
  `;
}

function getCategoryName(catId) {
  const cat = CATEGORIES.find(c => c.id === catId);
  return cat ? cat.name : catId;
}

function handleLike(artworkId, event) {
  event.stopPropagation();
  if (!AppState.currentUser) {
    showToast('Connectez-vous pour ajouter aux favoris', 'info');
    return;
  }
  toggleFavorite(artworkId);
  // Re-render la page courante pour mettre à jour l'UI
  renderCurrentPage();
}

function handleAddToCart(artworkId) {
  if (!AppState.currentUser) {
    showToast('Connectez-vous pour acheter', 'info');
    navigateTo('login');
    return;
  }
  addToCart(artworkId);
  renderCurrentPage();
}

// =============================================
// RENDU DES PAGES
// =============================================

function renderApp() {
  renderNavbar();
  renderCurrentPage();
}

function renderCurrentPage() {
  const main = document.getElementById('main-content');
  if (!main) return;

  const page = AppState.currentPage;

  // Rediriger si non connecté sur pages protégées
  const protectedPages = ['buyer-dashboard', 'favorites', 'cart', 'checkout', 'artist-dashboard', 'artist-category'];
  if (protectedPages.includes(page) && !AppState.currentUser) {
    navigateTo('login');
    return;
  }

  // Rediriger selon le rôle
  if (page === 'home' && AppState.currentUser) {
    if (AppState.currentUser.role === 'buyer')  { navigateTo('buyer-dashboard'); return; }
    if (AppState.currentUser.role === 'artist') { navigateTo('artist-dashboard'); return; }
    if (AppState.currentUser.role === 'admin')  { navigateTo('admin-dashboard'); return; }
  }

  switch (page) {
    case 'home':               main.innerHTML = renderHomePage(); break;
    case 'login':              main.innerHTML = renderLoginPage(); break;
    case 'register':           main.innerHTML = renderRegisterPage(); break;
    case 'explore':            main.innerHTML = renderExplorePage(); break;
    case 'product-detail':     main.innerHTML = renderProductDetailPage(); break;
    case 'buyer-dashboard':    main.innerHTML = renderBuyerDashboard(); break;
    case 'favorites':          main.innerHTML = renderFavoritesPage(); break;
    case 'cart':               main.innerHTML = renderCartPage(); break;
    case 'checkout':           main.innerHTML = renderCheckoutPage(); break;
    case 'order-success':      main.innerHTML = renderOrderSuccessPage(); break;
    case 'artist-dashboard':   main.innerHTML = renderArtistDashboard(); break;
    case 'artist-category':    main.innerHTML = renderArtistCategoryPage(); break;
    case 'admin-dashboard':    main.innerHTML = renderAdminDashboard(); break;
    default:                   main.innerHTML = renderHomePage();
  }

  // Attacher les événements après le rendu
  attachPageEvents();
}

// =============================================
// PAGE D'ACCUEIL
// =============================================

function renderHomePage() {
  return `
    <div class="page-wrapper">
      <div class="landing-page">
        <h1 class="landing-title">Bienvenue sur ArtMarket</h1>

        <div class="landing-story">
          <h2>Notre Histoire</h2>
          <p>
            ArtMarket est une plateforme innovante qui connecte les artistes talentueux avec les amateurs 
            d'art du monde entier. Née de la passion pour l'art africain contemporain, notre marketplace 
            offre un espace unique où les créateurs peuvent exposer leurs œuvres et les collectionneurs 
            peuvent découvrir des pièces exceptionnelles.
          </p>
          <p>
            Que vous soyez peintre, sculpteur, photographe ou artiste contemporain, ArtMarket vous offre 
            une vitrine professionnelle pour partager votre talent. Pour les acheteurs, c'est l'opportunité 
            de posséder des œuvres uniques tout en soutenant directement les artistes.
          </p>
        </div>

        <div class="landing-pillars">
          <div class="pillar-card">
            <div class="pillar-icon">🎨</div>
            <h3>Pour les Artistes</h3>
            <p>Exposez vos œuvres au monde entier et gérez facilement vos ventes</p>
          </div>
          <div class="pillar-card">
            <div class="pillar-icon">🛍️</div>
            <h3>Pour les Acheteurs</h3>
            <p>Découvrez et achetez des œuvres uniques directement auprès des artistes</p>
          </div>
          <div class="pillar-card">
            <div class="pillar-icon">🤝</div>
            <h3>Communauté</h3>
            <p>Rejoignez une communauté passionnée d'art et de créativité</p>
          </div>
        </div>

        <div class="landing-cta">
          <button class="btn btn-primary btn-lg" onclick="navigateTo('register')">S'inscrire</button>
          <button class="btn btn-outline btn-lg" onclick="navigateTo('login')">Se connecter</button>
        </div>
      </div>
    </div>
  `;
}

// =============================================
// PAGE CONNEXION
// =============================================

function renderLoginPage() {
  return `
    <div class="auth-page">
      <div class="auth-back" onclick="navigateTo('home')">
        <i class="ti ti-arrow-left"></i> Retour
      </div>
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-logo">
            <div class="brand-icon" style="width:52px;height:52px;font-size:1.4rem">🎨</div>
          </div>
          <h1 class="auth-title">Connexion</h1>
          <p class="auth-subtitle">Connectez-vous à votre compte ArtMarket</p>

          <div id="login-error" class="hidden" 
               style="background:#FEE2E2;color:#991B1B;padding:0.75rem 1rem;border-radius:8px;font-size:0.85rem;margin-bottom:1rem;">
            Email ou mot de passe incorrect
          </div>

          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" class="form-input" id="login-email" placeholder="votre@email.com">
          </div>
          <div class="form-group">
            <label class="form-label">Mot de passe</label>
            <input type="password" class="form-input" id="login-password" placeholder="••••••••">
          </div>

          <button class="btn btn-primary btn-block btn-lg" onclick="handleLogin()" style="margin-top:0.5rem">
            Se connecter
          </button>

          <div class="demo-box">
            <strong>Comptes de démonstration :</strong>
            <p>
              <span>Artiste:</span> artist1@example.com / artist123<br>
              <span>Acheteur:</span> buyer1@example.com / buyer123<br>
              <span>Admin:</span> admin@artmarket.com / admin123
            </p>
          </div>

          <p class="auth-link">
            Pas encore de compte ? <a onclick="navigateTo('register')">S'inscrire</a>
          </p>
        </div>
      </div>
    </div>
  `;
}

function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const errorEl = document.getElementById('login-error');

  if (!email || !password) {
    errorEl.textContent = 'Veuillez remplir tous les champs';
    errorEl.classList.remove('hidden');
    return;
  }

  if (login(email, password)) {
    showToast(`Bienvenue, ${AppState.currentUser.name} !`, 'success');
    // Rediriger selon le rôle
    const roleMap = { buyer: 'buyer-dashboard', artist: 'artist-dashboard', admin: 'admin-dashboard' };
    navigateTo(roleMap[AppState.currentUser.role] || 'home');
  } else {
    errorEl.textContent = 'Email ou mot de passe incorrect';
    errorEl.classList.remove('hidden');
  }
}

// =============================================
// PAGE INSCRIPTION
// =============================================

function renderRegisterPage() {
  return `
    <div class="auth-page">
      <div class="auth-back" onclick="navigateTo('home')">
        <i class="ti ti-arrow-left"></i> Retour
      </div>
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-logo">
            <div class="brand-icon" style="width:52px;height:52px;font-size:1.4rem">🎨</div>
          </div>
          <h1 class="auth-title">Inscription</h1>
          <p class="auth-subtitle">Créez votre compte ArtMarket</p>

          <div id="register-error" class="hidden"
               style="background:#FEE2E2;color:#991B1B;padding:0.75rem 1rem;border-radius:8px;font-size:0.85rem;margin-bottom:1rem;">
          </div>

          <div class="form-group">
            <label class="form-label">Nom complet</label>
            <input type="text" class="form-input" id="reg-name" placeholder="Votre nom">
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" class="form-input" id="reg-email" placeholder="votre@email.com">
          </div>
          <div class="form-group">
            <label class="form-label">Mot de passe</label>
            <input type="password" class="form-input" id="reg-password" placeholder="••••••••">
          </div>

          <div class="form-group">
            <label class="form-label">Type de compte</label>
            <div class="role-selector">
              <label class="role-option selected" id="role-buyer">
                <input type="radio" name="role" value="buyer" checked>
                <span>Acheteur — Je veux découvrir et acheter des œuvres d'art</span>
              </label>
              <label class="role-option" id="role-artist">
                <input type="radio" name="role" value="artist">
                <span>Artiste — Je veux vendre mes œuvres</span>
              </label>
            </div>
          </div>

          <button class="btn btn-primary btn-block btn-lg" onclick="handleRegister()" style="margin-top:0.5rem">
            S'inscrire
          </button>

          <p class="auth-link">
            Déjà un compte ? <a onclick="navigateTo('login')">Se connecter</a>
          </p>
        </div>
      </div>
    </div>
  `;
}

function handleRegister() {
  const name     = document.getElementById('reg-name').value.trim();
  const email    = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  const role     = document.querySelector('input[name="role"]:checked')?.value || 'buyer';
  const errorEl  = document.getElementById('register-error');

  if (!name || !email || !password) {
    errorEl.textContent = 'Veuillez remplir tous les champs';
    errorEl.classList.remove('hidden');
    return;
  }

  if (password.length < 6) {
    errorEl.textContent = 'Le mot de passe doit faire au moins 6 caractères';
    errorEl.classList.remove('hidden');
    return;
  }

  if (register(name, email, password, role)) {
    showToast(`Bienvenue sur ArtMarket, ${name} !`, 'success');
    const roleMap = { buyer: 'buyer-dashboard', artist: 'artist-dashboard' };
    navigateTo(roleMap[role] || 'home');
  } else {
    errorEl.textContent = 'Cet email est déjà utilisé';
    errorEl.classList.remove('hidden');
  }
}

// =============================================
// PAGE EXPLORER (CATALOGUE)
// =============================================

function renderExplorePage() {
  const artworks = getFilteredArtworks();
  const { search, category, price, sort } = AppState.filters;

  const categoriesOptions = CATEGORIES.map(c =>
    `<option value="${c.id}" ${category === c.id ? 'selected' : ''}>${c.name}</option>`
  ).join('');

  const cardsHTML = artworks.length > 0
    ? artworks.map(a => renderArtworkCard(a)).join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-muted)">
        <i class="ti ti-mood-sad" style="font-size:2rem;display:block;margin-bottom:0.75rem"></i>
        Aucune œuvre ne correspond à vos filtres
       </div>`;

  return `
    <div class="page-wrapper">
      <div class="page-header">
        <h1>Explorer les œuvres</h1>
        <p>${artworks.length} œuvre(s) disponible(s)</p>
      </div>

      <div class="filters-bar">
        <div class="search-input-wrapper">
          <i class="ti ti-search"></i>
          <input type="text" class="search-input" id="filter-search"
                 placeholder="Rechercher..." value="${search}"
                 oninput="updateFilter('search', this.value)">
        </div>

        <div class="custom-select">
          <select id="filter-category" onchange="updateFilter('category', this.value)">
            <option value="all" ${category === 'all' ? 'selected' : ''}>Toutes les catégories</option>
            ${categoriesOptions}
          </select>
        </div>

        <div class="custom-select">
          <select id="filter-price" onchange="updateFilter('price', this.value)">
            <option value="all"  ${price === 'all'  ? 'selected' : ''}>Tous les prix</option>
            <option value="low"  ${price === 'low'  ? 'selected' : ''}>Moins de 1000€</option>
            <option value="mid"  ${price === 'mid'  ? 'selected' : ''}>1000€ - 3000€</option>
            <option value="high" ${price === 'high' ? 'selected' : ''}>Plus de 3000€</option>
          </select>
        </div>

        <div class="custom-select">
          <select id="filter-sort" onchange="updateFilter('sort', this.value)">
            <option value="recent"     ${sort === 'recent'     ? 'selected' : ''}>Plus récent</option>
            <option value="popular"    ${sort === 'popular'    ? 'selected' : ''}>Popularité</option>
            <option value="price_asc"  ${sort === 'price_asc'  ? 'selected' : ''}>Prix croissant</option>
            <option value="price_desc" ${sort === 'price_desc' ? 'selected' : ''}>Prix décroissant</option>
          </select>
        </div>
      </div>

      <div class="artwork-grid">
        ${cardsHTML}
      </div>
    </div>
  `;
}

function updateFilter(key, value) {
  AppState.filters[key] = value;
  renderCurrentPage();
}

// =============================================
// FICHE PRODUIT DÉTAIL
// =============================================

function renderProductDetailPage() {
  const { id } = AppState.currentParams;
  const artwork = AppState.artworks.find(a => a.id === id);

  if (!artwork) {
    return `<div class="page-wrapper" style="padding:4rem;text-align:center">
      <p>Œuvre introuvable.</p>
      <button class="btn btn-primary" onclick="navigateTo('explore')">Retour au catalogue</button>
    </div>`;
  }

  const inCart = AppState.cart.some(item => item.artworkId === artwork.id);
  const liked  = isFavorite(artwork.id);
  const isSold = artwork.status === 'sold';

  // Déterminer d'où vient l'utilisateur pour le bouton retour
  const backPage = AppState.currentUser?.role === 'buyer' ? 'buyer-dashboard' : 'explore';
  const backLabel = AppState.currentUser?.role === 'buyer' ? 'Retour au tableau de bord' : 'Retour au catalogue';

  return `
    <div class="page-wrapper">
      <div class="product-detail">
        <div class="product-detail-back" onclick="navigateTo('${backPage}')">
          <i class="ti ti-arrow-left"></i> ${backLabel}
        </div>

        <div class="product-detail-grid">
          <!-- Image -->
          <div>
            <div class="product-detail-image">
              <img src="${artwork.image}" alt="${artwork.title}"
                   onerror="this.src='https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'">
            </div>
          </div>

          <!-- Infos -->
          <div class="product-detail-info">
            <span class="product-detail-category">${getCategoryName(artwork.category)}</span>
            <h1 class="product-detail-title">${artwork.title}</h1>
            <p class="product-detail-artist">Par <strong>${artwork.artist}</strong></p>

            <div class="product-detail-price">${artwork.price.toLocaleString('fr-FR')}€</div>

            <div class="product-detail-dates">
              <div class="product-detail-date">
                <i class="ti ti-calendar"></i>
                <span>Date de création : <strong>${artwork.createdAt}</strong></span>
              </div>
              <div class="product-detail-date">
                <i class="ti ti-calendar-event"></i>
                <span>Date d'exposition : <strong>${artwork.exposedAt}</strong></span>
              </div>
            </div>

            ${!isSold ? `
            <div class="product-detail-actions">
              <button class="btn btn-dark" style="flex:1" onclick="handleAddToCart(${artwork.id})"
                      ${inCart ? 'disabled' : ''}>
                <i class="ti ti-shopping-cart"></i>
                ${inCart ? 'Dans le panier' : 'Ajouter au panier'}
              </button>
              <button class="btn ${liked ? 'btn-danger' : 'btn-outline'} btn-icon"
                      onclick="handleLike(${artwork.id}, event)">
                <i class="ti ${liked ? 'ti-heart-filled' : 'ti-heart'}"></i>
              </button>
            </div>
            ` : `<div style="padding:0.75rem 1rem;background:#F3F4F6;border-radius:8px;text-align:center;color:#6B7280;font-size:0.875rem">Cette œuvre a été vendue</div>`}

            <div class="product-detail-section">
              <h3>À propos de cette œuvre</h3>
              <p>${artwork.description}</p>
            </div>

            <div class="product-detail-section">
              <h3>Idée originale de l'artiste</h3>
              <p style="font-style:italic">"${artwork.originalIdea}"</p>
            </div>
          </div>
        </div>

        <!-- Commentaires -->
        <div class="comments-section">
          <h2>Commentaires</h2>
          ${AppState.currentUser ? `
          <div class="comment-form">
            <textarea id="comment-text" placeholder="Partagez votre avis sur cette œuvre..."></textarea>
            <button class="btn btn-dark" onclick="submitComment(${artwork.id})">
              Publier le commentaire
            </button>
          </div>
          ` : `<p style="font-size:0.875rem;color:var(--text-muted);margin-bottom:1rem">
            <a onclick="navigateTo('login')" style="color:var(--primary);cursor:pointer">Connectez-vous</a> pour laisser un commentaire.
          </p>`}
          <div class="comment-empty">
            <p>Aucun commentaire pour le moment. Soyez le premier à commenter !</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function submitComment(artworkId) {
  const text = document.getElementById('comment-text')?.value.trim();
  if (!text) return;
  showToast('Commentaire publié !', 'success');
  document.getElementById('comment-text').value = '';
}

// =============================================
// DASHBOARD ACHETEUR
// =============================================

function renderBuyerDashboard() {
  const user = AppState.currentUser;
  const availableCount = AppState.artworks.filter(a => a.status === 'available').length;

  const catCards = CATEGORIES.map(cat => {
    const count = AppState.artworks.filter(a => a.category === cat.id && a.status === 'available').length;
    return `
      <div class="category-card" onclick="navigateTo('explore')">
        <div class="category-card-icon">${cat.emoji}</div>
        <div class="category-card-name">${cat.name}</div>
        <div class="category-card-count">${count} œuvre(s)</div>
      </div>
    `;
  }).join('');

  return `
    <div class="page-wrapper buyer-dashboard">
      <div class="page-header">
        <h1>Tableau de bord</h1>
        <p>Bienvenue, ${user.name} — Explorez l'art africain</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card" onclick="navigateTo('explore')">
          <div class="stat-card-header">
            <span class="stat-card-label">Œuvres disponibles</span>
            <div class="stat-card-icon icon-purple"><i class="ti ti-palette"></i></div>
          </div>
          <div class="stat-card-value">${availableCount}</div>
        </div>
        <div class="stat-card" onclick="navigateTo('favorites')">
          <div class="stat-card-header">
            <span class="stat-card-label">Mes favoris</span>
            <div class="stat-card-icon icon-red"><i class="ti ti-heart"></i></div>
          </div>
          <div class="stat-card-value">${AppState.favorites.length}</div>
        </div>
        <div class="stat-card" onclick="navigateTo('cart')">
          <div class="stat-card-header">
            <span class="stat-card-label">Mon panier</span>
            <div class="stat-card-icon icon-amber"><i class="ti ti-shopping-cart"></i></div>
          </div>
          <div class="stat-card-value">${AppState.cart.length}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Commandes</span>
            <div class="stat-card-icon icon-green"><i class="ti ti-package"></i></div>
          </div>
          <div class="stat-card-value">${AppState.orders.filter(o => o.userId === user.id).length}</div>
        </div>
      </div>

      <div class="categories-section">
        <h2>Catégories d'art</h2>
        <div class="categories-grid">
          ${catCards}
        </div>
      </div>
    </div>
  `;
}

// =============================================
// PAGE FAVORIS
// =============================================

function renderFavoritesPage() {
  const favoriteArtworks = AppState.artworks.filter(a => AppState.favorites.includes(a.id));

  if (favoriteArtworks.length === 0) {
    return `
      <div class="page-wrapper">
        <div class="page-header">
          <h1>Mes Favoris</h1>
          <p>0 œuvre(s) favorite(s)</p>
        </div>
        <div style="padding:0 2rem">
          <div class="empty-state">
            <i class="ti ti-heart" style="font-size:3rem;color:var(--border)"></i>
            <p>Vous n'avez pas encore de favoris</p>
            <button class="btn btn-dark" onclick="navigateTo('explore')">Découvrir des œuvres</button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="page-wrapper">
      <div class="page-header">
        <h1>Mes Favoris</h1>
        <p>${favoriteArtworks.length} œuvre(s) favorite(s)</p>
      </div>
      <div class="artwork-grid">
        ${favoriteArtworks.map(a => renderArtworkCard(a)).join('')}
      </div>
    </div>
  `;
}

// =============================================
// PAGE PANIER
// =============================================

function renderCartPage() {
  const cartItems = AppState.cart.map(item => {
    return {
      ...item,
      artwork: AppState.artworks.find(a => a.id === item.artworkId),
    };
  }).filter(item => item.artwork);

  const total = getCartTotal();

  if (cartItems.length === 0) {
    return `
      <div class="page-wrapper">
        <div class="page-header">
          <h1>Mon Panier</h1>
        </div>
        <div style="padding:0 2rem">
          <div class="empty-state">
            <i class="ti ti-shopping-cart" style="font-size:3rem;color:var(--border)"></i>
            <p>Votre panier est vide</p>
            <button class="btn btn-dark" onclick="navigateTo('explore')">Découvrir des œuvres</button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="page-wrapper">
      <div class="page-header">
        <h1>Mon Panier</h1>
      </div>
      <div class="cart-page">
        ${cartItems.map(item => `
          <div class="cart-item">
            <img class="cart-item-image" 
                 src="${item.artwork.image}" 
                 alt="${item.artwork.title}"
                 onerror="this.src='https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=60'">
            <div class="cart-item-info">
              <h3>${item.artwork.title}</h3>
              <p class="artist">Par ${item.artwork.artist}</p>
              <p class="category">${getCategoryName(item.artwork.category)}</p>
              <p class="desc">${item.artwork.description}</p>
              <p class="cart-item-qty">Quantité : 1</p>
            </div>
            <div class="cart-item-right">
              <button class="btn-remove-cart" onclick="handleRemoveFromCart(${item.artworkId})">
                <i class="ti ti-trash"></i>
              </button>
              <span class="cart-item-price">${item.artwork.price.toLocaleString('fr-FR')}€</span>
            </div>
          </div>
        `).join('')}

        <div class="cart-summary">
          <h3>Récapitulatif</h3>
          <div class="cart-summary-row">
            <span>Nombre d'articles</span>
            <span>${cartItems.length}</span>
          </div>
          <div class="cart-summary-row">
            <span>Sous-total</span>
            <span>${total.toLocaleString('fr-FR')}€</span>
          </div>
          <div class="cart-summary-total">
            <span>Total</span>
            <span class="total-price">${total.toLocaleString('fr-FR')}€</span>
          </div>
          <button class="btn btn-dark btn-block btn-lg" style="margin-top:1rem"
                  onclick="navigateTo('checkout')">
            Valider la commande
          </button>
        </div>
      </div>
    </div>
  `;
}

function handleRemoveFromCart(artworkId) {
  removeFromCart(artworkId);
  renderCurrentPage();
}

// =============================================
// PAGE PAIEMENT
// =============================================

function renderCheckoutPage() {
  const total = getCartTotal();

  return `
    <div class="page-wrapper">
      <div class="page-header">
        <h1>Paiement</h1>
      </div>
      <div class="checkout-page">

        <div class="checkout-section">
          <h3>Adresse de facturation</h3>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Prénom</label>
              <input type="text" class="form-input" value="${AppState.currentUser.name.split(' ')[0]}">
            </div>
            <div class="form-group">
              <label class="form-label">Nom</label>
              <input type="text" class="form-input" value="${AppState.currentUser.name.split(' ')[1] || ''}">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Adresse</label>
            <input type="text" class="form-input" placeholder="Votre adresse complète">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Ville</label>
              <input type="text" class="form-input" placeholder="Abidjan">
            </div>
            <div class="form-group">
              <label class="form-label">Code postal</label>
              <input type="text" class="form-input" placeholder="00225">
            </div>
          </div>
        </div>

        <div class="checkout-section">
          <h3>Mode de paiement</h3>
          <div class="payment-methods">
            <label class="payment-method-option selected" id="pay-card">
              <input type="radio" name="payment" value="card" checked>
              <span class="method-icon">💳</span>
              <span class="method-name">Carte bancaire</span>
            </label>
            <label class="payment-method-option" id="pay-wave">
              <input type="radio" name="payment" value="wave">
              <span class="method-icon">🌊</span>
              <span class="method-name">Wave</span>
            </label>
            <label class="payment-method-option" id="pay-orange">
              <input type="radio" name="payment" value="orange">
              <span class="method-icon">🟠</span>
              <span class="method-name">Orange Money</span>
            </label>
            <label class="payment-method-option" id="pay-mtn">
              <input type="radio" name="payment" value="mtn">
              <span class="method-icon">🟡</span>
              <span class="method-name">MTN Mobile Money</span>
            </label>
          </div>
        </div>

        <div class="checkout-section">
          <h3>Récapitulatif</h3>
          <div class="cart-summary-row">
            <span>Sous-total</span>
            <span>${total.toLocaleString('fr-FR')}€</span>
          </div>
          <div class="cart-summary-row">
            <span>TVA (20%)</span>
            <span>${(total * 0.2).toFixed(2)}€</span>
          </div>
          <div class="cart-summary-total">
            <span>Total TTC</span>
            <span class="total-price">${(total * 1.2).toFixed(2)}€</span>
          </div>
          <button class="btn btn-dark btn-block btn-lg" style="margin-top:1rem"
                  onclick="handlePlaceOrder()">
            <i class="ti ti-lock"></i> Confirmer et payer
          </button>
        </div>

      </div>
    </div>
  `;
}

function handlePlaceOrder() {
  const order = placeOrder();
  if (!order) return;
  AppState.currentParams = { order };
  navigateTo('order-success');
}

// =============================================
// PAGE CONFIRMATION COMMANDE
// =============================================

function renderOrderSuccessPage() {
  const order = AppState.currentParams.order;
  const user  = AppState.currentUser;

  if (!order) { navigateTo('buyer-dashboard'); return ''; }

  return `
    <div class="page-wrapper">
      <div class="order-success">
        <div class="order-success-icon">✓</div>
        <div style="background:#D1FAE5;color:#065F46;padding:0.6rem 1.25rem;border-radius:8px;
                    display:inline-flex;align-items:center;gap:8px;font-size:0.875rem;font-weight:500;
                    margin-bottom:1.25rem">
          <i class="ti ti-circle-check"></i> Commande validée avec succès !
        </div>
        <h1>Commande confirmée !</h1>
        <p>Merci pour votre achat</p>

        <div class="invoice-card">
          <div class="invoice-header">
            <div>
              <h3>Facture</h3>
              <p>N° ${order.id}</p>
              <p>Date : ${order.date}</p>
            </div>
            <button class="btn btn-outline btn-sm" onclick="showToast('Téléchargement en cours...', 'info')">
              <i class="ti ti-download"></i> Télécharger
            </button>
          </div>

          <div class="invoice-section">
            <h4>Informations client</h4>
            <p>${user.name}<br>${user.email}</p>
          </div>

          <div class="invoice-section">
            <h4>Articles commandés</h4>
            ${order.items.map(item => {
              const artwork = AppState.artworks.find(a => a.id === item.artworkId);
              return artwork ? `<p style="font-size:0.875rem;color:var(--text-muted)">${artwork.title}</p>` : '';
            }).join('')}
          </div>

          <div class="invoice-totals">
            <div class="invoice-total-row">
              <span>Sous-total</span>
              <span>${order.total.toLocaleString('fr-FR')}€</span>
            </div>
            <div class="invoice-total-row">
              <span>TVA (20%)</span>
              <span>${(order.total * 0.2).toFixed(2)}€</span>
            </div>
            <div class="invoice-total-final">
              <span>Total TTC</span>
              <span class="price">${(order.total * 1.2).toFixed(2)}€</span>
            </div>
          </div>
        </div>

        <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:1.25rem">
          Vous recevrez un email de confirmation à ${user.email}
        </p>

        <button class="btn btn-dark btn-lg" onclick="navigateTo('buyer-dashboard')">
          <i class="ti ti-home"></i> Retour au tableau de bord
        </button>
      </div>
    </div>
  `;
}

// =============================================
// DASHBOARD ARTISTE
// =============================================

function renderArtistDashboard() {
  const user = AppState.currentUser;
  const myArtworks = getArtistArtworks(user.id);
  const totalLikes = myArtworks.reduce((sum, a) => sum + a.likes, 0);
  const totalValue = myArtworks.reduce((sum, a) => sum + a.price, 0);

  const catCards = CATEGORIES.map(cat => {
    const count = myArtworks.filter(a => a.category === cat.id).length;
    return `
      <div class="artist-cat-card" onclick="navigateTo('artist-category', {category: '${cat.id}'})">
        <img src="${cat.img}" alt="${cat.name}"
             onerror="this.src='https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=60'">
        <div class="artist-cat-overlay">
          <h3>${cat.name}</h3>
          <p>${count} œuvre(s)</p>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="page-wrapper artist-dashboard">
      <div class="page-header">
        <h1>Tableau de bord Vendeur</h1>
        <p>Bienvenue ${user.name} — Gérez vos œuvres d'art</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card" onclick="navigateTo('explore')">
          <div class="stat-card-header">
            <span class="stat-card-label">Mes œuvres</span>
            <div class="stat-card-icon icon-purple"><i class="ti ti-palette"></i></div>
          </div>
          <div class="stat-card-value">${myArtworks.length}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Total des likes</span>
            <div class="stat-card-icon icon-red"><i class="ti ti-heart"></i></div>
          </div>
          <div class="stat-card-value">${totalLikes}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Valeur totale</span>
            <div class="stat-card-icon icon-amber"><i class="ti ti-coin"></i></div>
          </div>
          <div class="stat-card-value">${totalValue.toLocaleString('fr-FR')}€</div>
        </div>
      </div>

      <div style="padding:0 2rem 1rem">
        <h2 style="font-family:var(--font-display);font-size:1.3rem;font-weight:600;margin-bottom:0.3rem">Catégories d'art</h2>
        <p style="color:var(--text-muted);font-size:0.875rem;margin-bottom:1rem">Sélectionnez une catégorie pour gérer vos œuvres</p>
      </div>

      <div class="cat-grid" style="padding:0 2rem 2rem;display:grid;grid-template-columns:repeat(3,1fr);gap:1rem">
        ${catCards}
      </div>
    </div>
  `;
}

// =============================================
// PAGE CATÉGORIE ARTISTE
// =============================================

function renderArtistCategoryPage() {
  const { category } = AppState.currentParams;
  const user = AppState.currentUser;
  const cat = CATEGORIES.find(c => c.id === category);
  const artworks = getArtistArtworks(user.id, category);

  const artworksHTML = artworks.length > 0
    ? `<div class="artwork-grid">
        ${artworks.map(artwork => `
          <div class="artist-artwork-card">
            <div class="artist-artwork-card-image">
              <img src="${artwork.image}" alt="${artwork.title}"
                   onerror="this.src='https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=60'">
              <button class="btn-delete-artwork" onclick="handleDeleteArtwork(${artwork.id})">
                <i class="ti ti-trash"></i>
              </button>
            </div>
            <div class="artist-artwork-card-body">
              <h3>${artwork.title}</h3>
              <p>${artwork.description}</p>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.4rem">
                <span class="artwork-price">${artwork.price.toLocaleString('fr-FR')}€</span>
                <span class="artwork-likes"><i class="ti ti-heart"></i> ${artwork.likes}</span>
              </div>
              <p class="artwork-meta">Créée le : ${artwork.createdAt}</p>
              <p class="artwork-meta">Exposition : ${artwork.exposedAt}</p>
              <button class="btn btn-outline btn-sm btn-block" style="margin-top:0.75rem"
                      onclick="navigateTo('product-detail', {id: ${artwork.id}})">
                Voir les détails
              </button>
            </div>
          </div>
        `).join('')}
       </div>`
    : `<div class="empty-state" style="margin:0">
        <p>Vous n'avez pas encore d'œuvres dans cette catégorie</p>
        <button class="btn btn-dark" onclick="openAddArtworkModal('${category}')">
          <i class="ti ti-plus"></i> Ajouter votre première œuvre
        </button>
       </div>`;

  return `
    <div class="page-wrapper">
      <div style="padding:1.5rem 2rem">
        <div class="product-detail-back" onclick="navigateTo('artist-dashboard')">
          <i class="ti ti-arrow-left"></i> Retour au tableau de bord
        </div>
        <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:1.5rem">
          <div>
            <h1 style="font-family:var(--font-display);font-size:2rem;font-weight:600">${cat ? cat.name : category}</h1>
            <p style="color:var(--text-muted);font-size:0.875rem;margin-top:0.2rem">Gérez vos œuvres dans cette catégorie</p>
          </div>
          <button class="btn btn-dark" onclick="openAddArtworkModal('${category}')">
            <i class="ti ti-plus"></i> Ajouter une œuvre
          </button>
        </div>
        ${artworksHTML}
      </div>
    </div>

    <!-- Modal Ajout Œuvre -->
    <div class="modal-overlay hidden" id="add-artwork-modal">
      <div class="modal">
        <button class="modal-close" onclick="closeAddArtworkModal()">
          <i class="ti ti-x"></i>
        </button>
        <h2 class="modal-title">Ajouter une nouvelle œuvre</h2>
        <p class="modal-subtitle">Remplissez les informations de votre œuvre</p>

        <div class="form-group">
          <label class="form-label">Titre de l'œuvre *</label>
          <input type="text" class="form-input" id="aw-title" placeholder="">
        </div>
        <div class="form-group">
          <label class="form-label">Description / Histoire *</label>
          <textarea class="form-input form-textarea" id="aw-desc" placeholder=""></textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Idée originale *</label>
          <textarea class="form-input form-textarea" id="aw-idea" placeholder="L'inspiration derrière cette œuvre..."></textarea>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Prix (€) *</label>
            <input type="number" class="form-input" id="aw-price" placeholder="1500">
          </div>
          <div class="form-group">
            <label class="form-label">URL de l'image</label>
            <input type="url" class="form-input" id="aw-image" placeholder="https://...">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Date de création *</label>
            <input type="date" class="form-input" id="aw-created">
          </div>
          <div class="form-group">
            <label class="form-label">Date d'exposition *</label>
            <input type="date" class="form-input" id="aw-exposed">
          </div>
        </div>

        <button class="btn btn-dark btn-block btn-lg" onclick="handleAddArtwork('${category}')">
          Ajouter l'œuvre
        </button>
      </div>
    </div>
  `;
}

function openAddArtworkModal(category) {
  const modal = document.getElementById('add-artwork-modal');
  if (modal) modal.classList.remove('hidden');
  // Stocker la catégorie dans l'état
  AppState._pendingCategory = category;
}

function closeAddArtworkModal() {
  const modal = document.getElementById('add-artwork-modal');
  if (modal) modal.classList.add('hidden');
}

function handleAddArtwork(category) {
  const title   = document.getElementById('aw-title')?.value.trim();
  const desc    = document.getElementById('aw-desc')?.value.trim();
  const idea    = document.getElementById('aw-idea')?.value.trim();
  const price   = parseFloat(document.getElementById('aw-price')?.value);
  const image   = document.getElementById('aw-image')?.value.trim();
  const created = document.getElementById('aw-created')?.value;
  const exposed = document.getElementById('aw-exposed')?.value;

  if (!title || !desc || !price || !created || !exposed) {
    showToast('Veuillez remplir tous les champs obligatoires', 'error');
    return;
  }

  addArtwork({
    title,
    description: desc,
    originalIdea: idea || 'Une œuvre née de la passion pour l\'art africain.',
    price,
    image: image || 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    category,
    createdAt: new Date(created).toLocaleDateString('fr-FR'),
    exposedAt: new Date(exposed).toLocaleDateString('fr-FR'),
    type: 'physical',
  });

  closeAddArtworkModal();
  showToast('Œuvre publiée avec succès !', 'success');
  renderCurrentPage();
}

function handleDeleteArtwork(artworkId) {
  if (!confirm('Supprimer définitivement cette œuvre ?')) return;
  deleteArtwork(artworkId);
  showToast('Œuvre supprimée', 'info');
  renderCurrentPage();
}

// =============================================
// DASHBOARD ADMIN
// =============================================

function renderAdminDashboard() {
  const totalArtworks  = AppState.artworks.length;
  const totalSellers   = AppState.users.filter(u => u.role === 'artist').length;
  const totalBuyers    = AppState.users.filter(u => u.role === 'buyer').length;
  const totalRevenue   = AppState.orders.reduce((sum, o) => sum + o.total, 0);

  // Stats ventes par catégorie (simulées)
  const catStats = [
    { name: 'Peinture',         sales: 15 },
    { name: 'Sculpture',        sales: 8  },
    { name: 'Art Plastique',    sales: 6  },
    { name: 'Art Contemporain', sales: 5  },
    { name: 'Poésie',           sales: 8  },
  ];

  return `
    <div class="page-wrapper">
      <div class="page-header">
        <h1>Tableau de bord Administrateur</h1>
        <p>Gérez votre plateforme ArtMarket</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card" onclick="showToast('Gestion des vendeurs — bientôt disponible', 'info')">
          <div class="stat-card-header">
            <span class="stat-card-label">Vendeurs</span>
            <div class="stat-card-icon icon-purple"><i class="ti ti-users"></i></div>
          </div>
          <div class="stat-card-value">${totalSellers}</div>
        </div>
        <div class="stat-card" onclick="showToast('Gestion des acheteurs — bientôt disponible', 'info')">
          <div class="stat-card-header">
            <span class="stat-card-label">Acheteurs</span>
            <div class="stat-card-icon icon-blue"><i class="ti ti-users"></i></div>
          </div>
          <div class="stat-card-value">${totalBuyers}</div>
        </div>
        <div class="stat-card" onclick="navigateTo('explore')">
          <div class="stat-card-header">
            <span class="stat-card-label">Œuvres</span>
            <div class="stat-card-icon icon-green"><i class="ti ti-package"></i></div>
          </div>
          <div class="stat-card-value">${totalArtworks}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">Revenus Total</span>
            <div class="stat-card-icon icon-amber"><i class="ti ti-trending-up"></i></div>
          </div>
          <div class="stat-card-value">${totalRevenue > 0 ? totalRevenue.toLocaleString('fr-FR') + '€' : '58 500€'}</div>
        </div>
      </div>

      <!-- Actions rapides -->
      <div style="padding:0 2rem">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem">
          <div class="admin-action-card" onclick="showToast('Ajouter un vendeur — bientôt disponible', 'info')">
            <i class="ti ti-user-plus"></i>
            <h3>Ajouter un vendeur</h3>
            <p>Créer un nouveau compte vendeur</p>
          </div>
          <div class="admin-action-card" onclick="showToast('Interface vendeur — bientôt disponible', 'info')">
            <i class="ti ti-eye"></i>
            <h3>Interface vendeur</h3>
            <p>Voir l'interface vendeur</p>
          </div>
          <div class="admin-action-card" onclick="showToast('Interface acheteur — bientôt disponible', 'info')">
            <i class="ti ti-eye-heart"></i>
            <h3>Interface acheteur</h3>
            <p>Voir l'interface acheteur</p>
          </div>
        </div>

        <!-- Statistiques de vente -->
        <div class="admin-stats-section">
          <h2>Statistiques de vente</h2>
          <p class="subtitle">Performance de la plateforme</p>

          <div class="admin-stat-row">
            <span>Total des ventes</span>
            <span class="value">42</span>
          </div>
          <div class="admin-stat-row">
            <span>Œuvres vendues</span>
            <span class="value">38</span>
          </div>
          <div class="admin-stat-row">
            <span>Catégorie la plus populaire</span>
            <span class="value" style="color:var(--text)">Peinture</span>
          </div>

          <h3 style="font-weight:600;font-size:0.95rem;margin-top:1.25rem;margin-bottom:0.75rem">
            Ventes par catégorie
          </h3>
          <div class="category-stats">
            ${catStats.map(stat => `
              <div class="category-stat-row">
                <span class="category-stat-name">${stat.name}</span>
                <span class="category-stat-value">${stat.sales} ventes</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Liste utilisateurs simplifiée -->
        <div class="admin-stats-section">
          <h2>Utilisateurs récents</h2>
          <p class="subtitle">Gestion des comptes</p>
          ${AppState.users.map(u => `
            <div class="admin-stat-row">
              <div style="display:flex;align-items:center;gap:10px">
                <div style="width:32px;height:32px;background:var(--primary-light);border-radius:50%;
                            display:flex;align-items:center;justify-content:center;
                            font-size:0.8rem;font-weight:600;color:var(--primary)">
                  ${u.name.charAt(0)}
                </div>
                <div>
                  <div style="font-size:0.875rem;font-weight:500">${u.name}</div>
                  <div style="font-size:0.75rem;color:var(--text-muted)">${u.email}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                <span style="padding:0.2rem 0.6rem;border-radius:99px;font-size:0.7rem;font-weight:600;
                             background:${u.role === 'admin' ? '#FEE2E2' : u.role === 'artist' ? 'var(--primary-light)' : '#D1FAE5'};
                             color:${u.role === 'admin' ? '#991B1B' : u.role === 'artist' ? 'var(--primary)' : '#065F46'}">
                  ${u.role}
                </span>
                <button class="btn btn-outline btn-sm" onclick="showToast('Action admin — bientôt disponible', 'info')">
                  <i class="ti ti-dots"></i>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// =============================================
// ÉVÉNEMENTS PAGE
// =============================================

function attachPageEvents() {
  // Gérer la sélection des rôles sur la page d'inscription
  const roleOptions = document.querySelectorAll('.role-option');
  roleOptions.forEach(option => {
    option.addEventListener('click', () => {
      roleOptions.forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
    });
  });

  // Méthodes de paiement
  const paymentOptions = document.querySelectorAll('.payment-method-option');
  paymentOptions.forEach(option => {
    option.addEventListener('click', () => {
      paymentOptions.forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
    });
  });

  // Touche Entrée sur les champs de connexion
  const loginEmail = document.getElementById('login-email');
  const loginPass  = document.getElementById('login-password');
  if (loginEmail) loginEmail.addEventListener('keyup', e => { if (e.key === 'Enter') handleLogin(); });
  if (loginPass)  loginPass.addEventListener('keyup',  e => { if (e.key === 'Enter') handleLogin(); });

  // Fermer modal en cliquant à l'extérieur
  const modalOverlay = document.getElementById('add-artwork-modal');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', e => {
      if (e.target === modalOverlay) closeAddArtworkModal();
    });
  }
}

// =============================================
// INITIALISATION
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  // Afficher la page d'accueil par défaut
  renderApp();

  // Écouter le bouton précédent du navigateur (basique)
  window.addEventListener('popstate', () => renderApp());
});
