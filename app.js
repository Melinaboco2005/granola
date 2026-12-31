/* =====================================================================
   RÉGLAGES À MODIFIER
   ===================================================================== */

// Numéro WhatsApp de la boutique, au format international SANS « + » ni espaces.
// Exemple Bénin : "22997000000". Toutes les commandes y seront envoyées.
const WHATSAPP_NUMBER = "2290166250129"; // +229 01 66 25 01 29

const SHOP_NAME = "Yummy and delicious";

/* ====== DONNÉES ======
   Les prix sont renseignés en FCFA (XOF). price: null => « Prix à renseigner ».
   name = nom en français, en = nom en anglais. */
const PRODUCTS = [
  { id: "granola-flocons-fruits",  name: "Granola flocons et fruits",  en: "Oat flakes & fruit granola", cat: "Granola",     img: "img/granola-flocons-fruits.jpg",   price: 7500 },
  { id: "granola-noix",            name: "Granola noix",               en: "Nut granola",                cat: "Granola",     img: "img/granola-noix.jpg",             price: 7500 },
  { id: "granola-yaourt-fruits",   name: "Granola yaourt et fruits",   en: "Yogurt & fruit granola",     cat: "Granola",     img: "img/granola-yaourt-fruits.jpg",    price: 7500 },
  { id: "granola-cacao-framboise", name: "Granola cacao framboise",    en: "Cocoa raspberry granola",    cat: "Granola",     img: "img/granola-cacao-framboise.jpg",  price: 7500 },
  { id: "granola-choco-cookie",    name: "Granola choco-cookie",       en: "Choco-cookie granola",       cat: "Granola",     img: "img/granola-choco-cookie.jpg",     price: 7500 },
  { id: "granola-sachet-fruits",   name: "Granola sachet aux fruits",  en: "Fruit granola (large bag)",  cat: "Granola",     img: "img/granola-sachet-fruits.jpg",    price: 19000 },
  { id: "fruits-croustillants",    name: "Fruits croustillants",       en: "Crispy fruits",              cat: "Fruits secs", img: "img/fruits-croustillants.jpg",     price: 3500 },
  { id: "buldak-hot-2x",           name: "Buldak Hot 2x",              en: "Buldak Hot 2x",              cat: "Buldak",      img: "img/buldak-hot-2x.jpg",            price: 2200, badge: { fr: "Très épicé", en: "Extra spicy" }, keywords: ["ramen", "nouilles", "noodles", "spicy"] },
  { id: "buldak-noir",             name: "Buldak noir",                en: "Black Buldak",               cat: "Buldak",      img: "img/buldak-noir.jpg",              price: 2200, keywords: ["ramen", "nouilles", "noodles"] },
  { id: "buldak-fromage",          name: "Buldak fromage",             en: "Cheese Buldak",              cat: "Buldak",      img: "img/buldak-fromage.jpg",           price: 2200, keywords: ["ramen", "nouilles", "noodles"] },
  { id: "choco-pie",               name: "Choco Pie",                  en: "Choco Pie",                  cat: "Biscuits",    img: "img/biscuit-choco-pie.jpg",        price: 2000 },
  { id: "egg-roll-cappuccino",     name: "Egg Roll cappuccino",        en: "Cappuccino Egg Roll",        cat: "Biscuits",    img: "img/biscuit-egg-roll-cappuccino.jpg", price: 1500 },
  { id: "danisa",                  name: "Danisa",                     en: "Danisa",                     cat: "Biscuits",    img: "img/biscuit-danisa.jpg",           price: 4000 },
  { id: "my-memories",             name: "My Memories",                en: "My Memories",                cat: "Biscuits",    img: "img/biscuit-my-memories.jpg",      price: 5000 },
  { id: "gateau-moelleux",         name: "Gâteau moelleux",            en: "Soft cake",                  cat: "Biscuits",    img: "img/biscuit-gateau-moelleux.jpg",  price: 4500 },
];

// Catégories : identifiant interne → nom affiché en français et en anglais
const CATEGORY_NAMES = {
  "Granola":     { fr: "Granola",     en: "Granola" },
  "Biscuits":    { fr: "Biscuits",    en: "Cookies" },
  "Buldak":      { fr: "Buldak",      en: "Buldak" },
  "Fruits secs": { fr: "Fruits secs", en: "Dried fruit" },
};
const CATEGORIES = Object.keys(CATEGORY_NAMES);

/* ====== STORIES (vidéos TikTok de la boutique) ======
   Une story = une bulle ronde. Chaque story contient des « slides » qui défilent.
   - video   : nom du fichier dans le dossier « videos » (la vidéo est jouée en entier)
   - img     : ou bien une photo, ex. "img/granola.jpg" (affichée 5 secondes)
   - poster  : image de couverture dans « img/stories » (affichée pendant le chargement)
   - product : produit ajouté au panier par le bouton de la story
   - cat     : OU une catégorie : le bouton devient « Voir tous les … » (vidéo avec plusieurs produits)
   - caption : texte facultatif, ex. { fr: "Nouveau !", en: "New!" } (sinon : nom du produit)
   Pour ajouter une vidéo : mettre le fichier dans « videos » et ajouter une ligne ci-dessous. */
const STORIES = [
  { id: "v-granola", title: CATEGORY_NAMES["Granola"], slides: [
    { video: "granola (4).mp4", poster: "granola-choco.jpg",  product: "granola-choco-cookie" },
    { video: "granola (2).mp4", poster: "granola-caviar.jpg", product: "granola-sachet-fruits" },
    { video: "granola (3).mp4", poster: "granola-bol.jpg",    product: "granola-sachet-fruits" },
    { video: "granola.mp4",     poster: "granola-yaourt.jpg", product: "granola-yaourt-fruits" },
  ]},
  { id: "v-biscuits", title: CATEGORY_NAMES["Biscuits"], slides: [
    { video: "biscuits.mp4",     poster: "biscuits-danisa.jpg",   product: "danisa" },
    { video: "biscuits (2).mp4", poster: "biscuits-moelleux.jpg", product: "gateau-moelleux" },
  ]},
  { id: "v-buldak", title: CATEGORY_NAMES["Buldak"], slides: [
    { video: "buldak.mp4",     poster: "buldak-stock.jpg",       cat: "Buldak" },
    { video: "buldak (2).mp4", poster: "buldak-pots.jpg",        cat: "Buldak" },
    { video: "buldak (3).mp4", poster: "buldak-preparation.jpg", cat: "Buldak" },
  ]},
  { id: "v-fruits", title: CATEGORY_NAMES["Fruits secs"], slides: [
    { video: "fruits secs.mp4", poster: "fruits-secs.jpg", product: "fruits-croustillants" },
  ]},
];
// Chemins complets (les espaces et parenthèses des noms de fichiers sont gérés automatiquement)
STORIES.forEach(s => {
  s.slides.forEach(sl => {
    if (sl.video && !sl.video.includes("/")) sl.video = encodeURI("videos/" + sl.video);
    if (sl.poster && !sl.poster.includes("/")) sl.poster = "img/stories/" + sl.poster;
  });
  s.cover = s.cover || s.slides[0].poster || s.slides[0].img;
});

/* ====== DEVISES ======
   Seulement le Franc CFA et le Naira. Taux indicatif depuis le FCFA. */
const CURRENCIES = {
  XOF: { label: "FCFA", rate: 1,        flag: `<svg viewBox="0 0 30 20" class="flag"><rect width="12" height="20" fill="#008751"/><rect x="12" width="18" height="10" fill="#fcd116"/><rect x="12" y="10" width="18" height="10" fill="#e8112d"/></svg>` },
  NGN: { label: "NGN",  rate: 2.252215, flag: `<svg viewBox="0 0 30 20" class="flag"><rect width="10" height="20" fill="#008751"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#008751"/></svg>` },
};
const STORY_IMAGE_MS = 5000;

/* =====================================================================
   TRADUCTIONS (français / anglais)
   {n}, {q}, {shop}… sont remplacés automatiquement.
   ===================================================================== */
const I18N = {
  fr: {
    contact: "Contactez-nous",
    contactMsg: "Bonjour {shop}, j'aimerais avoir des informations.",
    language: "Langue", currency: "Devise", menu: "Menu", home: "Accueil",
    searchAria: "Rechercher", searchProduct: "Rechercher un produit", searchPh: "Trouver un produit…",
    cartAria: "Panier", close: "Fermer",
    welcome: "Bienvenue sur<br>Yummy and delicious",
    banner: "Bannière", photo: "Photo {n}",
    popular: "Articles les plus populaires", allProducts: "Tous les produits →",
    clearSearch: "Effacer la recherche ✕", resultsFor: "Résultats pour « {q} » ({n})",
    noProduct: "Aucun produit trouvé.", noProductFor: "Aucun produit trouvé pour « {q} ».",
    seeAll: "Voir tous les résultats ({n}) →",
    categories: "Catégories", prev: "Précédent", next: "Suivant",
    available: "{n} articles disponibles",
    add: "Ajouter au panier", inCart: "{n} dans le panier", qtyGroup: "Quantité dans le panier",
    removeOne: "Retirer un", addOne: "Ajouter un", remove: "Retirer",
    item: "article", items: "articles",
    myCart: "Mon panier", subtotal: "Sous-total",
    cartNote: "Conversions indicatives du prix · frais de livraison confirmés sur WhatsApp",
    clear: "Vider", checkout: "Valider le panier", cartEmpty: "Votre panier est vide.",
    priceTbd: "Prix à renseigner",
    tAdded: "Article ajouté au panier", tQty: "Quantité mise à jour", tRemoved: "Article retiré du panier",
    tCleared: "Panier vidé", tEmpty: "Votre panier est vide.", tFill: "Merci de compléter les champs en rouge",
    tLink: "Lien copié",
    stories: "Stories", story: "Story", viewStory: "Voir la story {t}",
    pause: "Pause", play: "Lecture", sound: "Son", soundOn: "Activer le son", soundOff: "Couper le son", share: "Partager", viewCart: "Voir le panier",
    prevStory: "Story précédente", nextStory: "Story suivante",
    addPrice: "Ajouter au panier · {p}", seeCat: "Voir tous les {c} →", shareText: "Découvre {t} sur {shop} !",
    refundTitle: "Politique de remboursement",
    refundText: "Merci de votre achat ! Nous apprécions votre confiance. Veuillez noter que toutes les ventes sont définitives et que nous n'acceptons aucun retour. Nous mettons tout en œuvre pour que chaque produit vous parvienne en parfait état.",
    learnMore: "Apprendre encore plus", returnPolicy: "Politique de retour et de remboursement",
    moreInfo: "Plus d'informations", faq: "Foire aux questions",
    payTitle: "Modes de paiement acceptés", payCards: "Cartes (Mastercard, Visa, Verve)",
    payTransfer: "Virements bancaires", payDebit: "Prélèvement automatique",
    navHome: "Maison", navShop: "Boutique",
    yourInfo: "Vos informations",
    coNote: "🛵 La préparation et la livraison prennent généralement 24 à 48 h. Nous vous confirmons tout sur WhatsApp.",
    editCart: "‹ Modifier le panier", contactDetails: "Vos coordonnées",
    fullName: "Nom complet *", waNumber: "Numéro WhatsApp *", dial: "Indicatif",
    emailOpt: "E-mail (facultatif)", reception: "Réception",
    delivery: "Livraison", pickup: "Retrait sur place",
    city: "Ville / quartier *", cityPh: "Ex. Cotonou, Fidjrossè",
    address: "Adresse de livraison *", addressPh: "Rue, repère, maison…",
    orderNote: "Note pour la commande (facultatif)", orderNotePh: "Heure préférée, précision…",
    askQuestion: "Poser une question", continue: "Continuer",
    summary: "Récapitulatif", free: "Gratuit", toConfirm: "À confirmer",
    client: "Client", editInfo: "Modifier mes informations",
    hint: "En confirmant, WhatsApp s'ouvre avec votre commande déjà rédigée : il vous suffit d'appuyer sur <strong>Envoyer</strong>.",
    total: "Total", plusDelivery: " + livraison", back: "Retour", confirm: "Confirmer la commande",
    confirmed: "Commande confirmée", thanks: "Merci {name} !",
    orderReady: "Votre commande <strong>n° {num}</strong> a bien été préparée.",
    successText: "WhatsApp vient de s'ouvrir avec le détail de votre commande. <strong>Appuyez sur « Envoyer »</strong> pour la transmettre à {shop}. Nous vous répondrons rapidement pour confirmer la livraison et le paiement.",
    itemsLabel: "Articles", reopenWa: "Rouvrir WhatsApp", keepShopping: "Continuer mes achats",
    deliveryTo: "Livraison : {city} — {address}", note: "Note : {note}",
    waHello: "Bonjour {shop} ! 👋", waOrder: "Je souhaite passer la commande *n° {num}* :",
    waTotal: "*Total : {total}*", waFees: " + frais de livraison", waClient: "*Client*",
    waName: "Nom : {v}", waPhone: "WhatsApp : {v}", waEmail: "E-mail : {v}",
    waPickup: "Réception : retrait sur place", waDelivery: "Livraison : {city} — {address}",
    waNote: "Note : {v}", waQuestion: "Bonjour {shop}, j'ai une question sur ces articles :",
    priceToConfirm: "prix à confirmer",
  },
  en: {
    contact: "Contact us",
    contactMsg: "Hello {shop}, I'd like some information.",
    language: "Language", currency: "Currency", menu: "Menu", home: "Home",
    searchAria: "Search", searchProduct: "Search for a product", searchPh: "Find a product…",
    cartAria: "Cart", close: "Close",
    welcome: "Welcome to<br>Yummy and delicious",
    banner: "Banner", photo: "Photo {n}",
    popular: "Most popular items", allProducts: "All products →",
    clearSearch: "Clear search ✕", resultsFor: "Results for “{q}” ({n})",
    noProduct: "No products found.", noProductFor: "No products found for “{q}”.",
    seeAll: "See all results ({n}) →",
    categories: "Categories", prev: "Previous", next: "Next",
    available: "{n} items available",
    add: "Add to cart", inCart: "{n} in cart", qtyGroup: "Quantity in cart",
    removeOne: "Remove one", addOne: "Add one", remove: "Remove",
    item: "item", items: "items",
    myCart: "My cart", subtotal: "Subtotal",
    cartNote: "Indicative price conversions · delivery fees confirmed on WhatsApp",
    clear: "Clear", checkout: "Checkout", cartEmpty: "Your cart is empty.",
    priceTbd: "Price on request",
    tAdded: "Item added to cart", tQty: "Quantity updated", tRemoved: "Item removed from cart",
    tCleared: "Cart cleared", tEmpty: "Your cart is empty.", tFill: "Please fill in the fields in red",
    tLink: "Link copied",
    stories: "Stories", story: "Story", viewStory: "View the {t} story",
    pause: "Pause", play: "Play", sound: "Sound", soundOn: "Turn sound on", soundOff: "Mute", share: "Share", viewCart: "View cart",
    prevStory: "Previous story", nextStory: "Next story",
    addPrice: "Add to cart · {p}", seeCat: "See all {c} →", shareText: "Check out {t} at {shop}!",
    refundTitle: "Refund policy",
    refundText: "Thank you for your purchase! We appreciate your trust. Please note that all sales are final and we do not accept returns. We do everything we can to make sure every product reaches you in perfect condition.",
    learnMore: "Learn more", returnPolicy: "Return and refund policy",
    moreInfo: "More information", faq: "Frequently asked questions",
    payTitle: "Accepted payment methods", payCards: "Cards (Mastercard, Visa, Verve)",
    payTransfer: "Bank transfers", payDebit: "Direct debit",
    navHome: "Home", navShop: "Shop",
    yourInfo: "Your details",
    coNote: "🛵 Preparation and delivery usually take 24 to 48 hours. We'll confirm everything on WhatsApp.",
    editCart: "‹ Edit cart", contactDetails: "Contact details",
    fullName: "Full name *", waNumber: "WhatsApp number *", dial: "Country code",
    emailOpt: "Email (optional)", reception: "How to receive it",
    delivery: "Delivery", pickup: "Pick-up",
    city: "City / area *", cityPh: "e.g. Lagos, Lekki",
    address: "Delivery address *", addressPh: "Street, landmark, house…",
    orderNote: "Order note (optional)", orderNotePh: "Preferred time, details…",
    askQuestion: "Ask a question", continue: "Continue",
    summary: "Order summary", free: "Free", toConfirm: "To be confirmed",
    client: "Customer", editInfo: "Edit my details",
    hint: "When you confirm, WhatsApp opens with your order already written: just tap <strong>Send</strong>.",
    total: "Total", plusDelivery: " + delivery", back: "Back", confirm: "Confirm order",
    confirmed: "Order confirmed", thanks: "Thank you, {name}!",
    orderReady: "Your order <strong>#{num}</strong> is ready.",
    successText: "WhatsApp has just opened with your order details. <strong>Tap “Send”</strong> to send it to {shop}. We'll reply quickly to confirm delivery and payment.",
    itemsLabel: "Items", reopenWa: "Open WhatsApp again", keepShopping: "Continue shopping",
    deliveryTo: "Delivery: {city} — {address}", note: "Note: {note}",
    waHello: "Hello {shop}! 👋", waOrder: "I'd like to place order *#{num}*:",
    waTotal: "*Total: {total}*", waFees: " + delivery fees", waClient: "*Customer*",
    waName: "Name: {v}", waPhone: "WhatsApp: {v}", waEmail: "Email: {v}",
    waPickup: "Pick-up in store", waDelivery: "Delivery: {city} — {address}",
    waNote: "Note: {v}", waQuestion: "Hello {shop}, I have a question about these items:",
    priceToConfirm: "price to be confirmed",
  },
};
const LANGS = { fr: "FR", en: "EN" };

/* =====================================================================
   ÉTAT
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};

const state = {
  filter: "all",
  query: "",
  currency: CURRENCIES[store.get("currency")] ? store.get("currency") : "XOF",
  // Langue : celle choisie avant, sinon anglais si le navigateur est en anglais, sinon français
  lang: I18N[store.get("lang")] ? store.get("lang") : (/^en\b/i.test(navigator.language || "") ? "en" : "fr"),
  cart: {},
};
Object.entries(store.get("cart", {})).forEach(([id, q]) => { if (byId(id) && q > 0) state.cart[id] = q; });
const saveCart = () => store.set("cart", state.cart);

function t(key, vars = {}) {
  let s = I18N[state.lang][key] ?? I18N.fr[key] ?? key;
  vars = { shop: SHOP_NAME, ...vars };
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}
const L = v => (v && typeof v === "object" ? v[state.lang] ?? v.fr : v); // texte {fr, en} → langue choisie
const pname = p => (state.lang === "en" && p.en) || p.name;
const catName = c => L(CATEGORY_NAMES[c]) || c;
const plural = n => `${n} ${t(n > 1 ? "items" : "item")}`;

function byId(id) { return PRODUCTS.find(p => p.id === id); }
const firstOf = cat => PRODUCTS.find(p => p.cat === cat);
const count = cat => PRODUCTS.filter(p => p.cat === cat).length;
const qtyOf = id => state.cart[id] || 0;
const cartEntries = () => Object.entries(state.cart).filter(([id, q]) => q > 0 && byId(id));
const cartCount = () => cartEntries().reduce((s, [, q]) => s + q, 0);
const cartTotal = () => cartEntries().reduce((s, [id, q]) => s + (byId(id).price || 0) * q, 0);
const cartPriced = () => cartEntries().every(([id]) => byId(id).price != null);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const normalize = v => String(v).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

function money(v, cur = state.currency) {
  if (v == null) return t("priceTbd");
  const amount = v * CURRENCIES[cur].rate;
  const locale = state.lang === "en" ? "en-US" : "fr-FR";
  if (cur === "NGN") return new Intl.NumberFormat(locale, { style: "currency", currency: "NGN", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(amount);
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(amount) + " FCFA";
}
const totalText = () => (cartPriced() ? money(cartTotal()) : t("priceTbd"));

// La recherche trouve les produits en français ET en anglais
function searchProducts(query) {
  const q = normalize(query);
  if (!q) return [];
  const words = q.split(/\s+/);
  return PRODUCTS.filter(p => {
    const hay = normalize([p.name, p.en, p.cat, ...Object.values(CATEGORY_NAMES[p.cat] || {}), ...(p.keywords || [])].join(" "));
    return words.every(w => hay.includes(w));
  });
}

const waLink = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/* =====================================================================
   LANGUE — textes fixes de la page (attributs data-i18n dans index.html)
   ===================================================================== */
function applyStaticTexts() {
  document.documentElement.lang = state.lang;
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  $("#contactLink").href = waLink(t("contactMsg"));
  $$("#lang [data-lang]").forEach(b => {
    const on = b.dataset.lang === state.lang;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
  });
}
function setLang(lang) {
  if (!I18N[lang] || lang === state.lang) return;
  if (!$("#checkout").hidden && co.step === 1 && $("#coForm")) readForm($("#coForm")); // garde ce qui a été tapé
  state.lang = lang;
  store.set("lang", lang);
  applyStaticTexts();
  renderCurrency(); renderStories(); renderBento(); renderProducts(); renderCategories(); renderCart();
  if (search.open) renderSearchResults();
  if (sv.open) refreshStoryTexts();
  if (!$("#checkout").hidden) renderCheckout();
  if (window.bannerDots) window.bannerDots();
}
$("#lang").addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b) setLang(b.dataset.lang); });

/* =====================================================================
   BOUTON « AJOUTER AU PANIER » / SÉLECTEUR DE QUANTITÉ
   Un produit déjà choisi affiche « ✓ Dans le panier » avec − quantité +
   ===================================================================== */
function stepperHTML(id, cls = "") {
  return `<div class="stepper ${cls}" role="group" aria-label="${t("qtyGroup")}">
      <button type="button" data-dec="${id}" aria-label="${t("removeOne")}">−</button>
      <span><svg viewBox="0 0 24 24" class="tick"><path d="m5 12 5 5 9-10"/></svg>${t("inCart", { n: qtyOf(id) })}</span>
      <button type="button" data-inc="${id}" aria-label="${t("addOne")}">+</button>
    </div>`;
}
function actionHTML(id, variant = "") {
  if (!qtyOf(id)) return `<button class="add ${variant}" type="button" data-add="${id}">${t("add")}</button>`;
  return stepperHTML(id, variant);
}
function refreshSelections() {
  $$("[data-actions]").forEach(el => {
    const id = el.dataset.actions;
    el.innerHTML = actionHTML(id, el.dataset.variant || "");
    const card = el.closest("[data-card]");
    if (card) {
      card.classList.toggle("in-cart", qtyOf(id) > 0);
      const chip = card.querySelector(".in-cart-chip");
      if (chip) chip.textContent = `✓ ${qtyOf(id)}`;
    }
  });
}

/* =====================================================================
   RENDU
   ===================================================================== */
function renderStories() {
  const seen = store.get("seenStories", []);
  $("#stories").innerHTML = STORIES.map((s, i) => `
    <button type="button" class="story ${seen.includes(s.id) ? "seen" : ""}" data-story="${i}" aria-label="${esc(t("viewStory", { t: L(s.title) }))}">
      <div class="ring"><img src="${s.cover}" alt=""></div><span>${esc(L(s.title))}</span>
    </button>`).join("");
}

function renderBento() {
  const tiles = [
    { f: "Granola", img: "img/granola.jpg" },
    { f: "Buldak", img: "img/photo-buldak.jpg" },
    { f: "Biscuits", img: "img/photo-biscuits.jpg" },
  ];
  $("#bento").innerHTML = tiles.map(x => `
    <a href="#shop" class="tile" data-filter="${x.f}">
      <img src="${x.img}" alt="${esc(catName(x.f))}">
      <span class="corner"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span>
      <div class="label"><strong>${esc(catName(x.f))}</strong><small>${t("available", { n: count(x.f) })}</small></div>
    </a>`).join("");
}

function productCard(p, i = 0) {
  const q = qtyOf(p.id);
  return `
    <article class="product ${q ? "in-cart" : ""}" data-card style="animation-delay:${i * 40}ms">
      <div class="thumb">
        ${p.badge ? `<span class="tag">${esc(L(p.badge))}</span>` : ""}
        <span class="in-cart-chip" aria-hidden="true">✓ ${q}</span>
        <img loading="lazy" src="${p.img}" alt="${esc(pname(p))}">
      </div>
      <div class="name">${esc(pname(p))}</div>
      <div class="pcat">${esc(catName(p.cat))}</div>
      <div class="price">${money(p.price)}</div>
      <div class="actions" data-actions="${p.id}">${actionHTML(p.id)}</div>
    </article>`;
}

function renderProducts() {
  const list = state.query
    ? searchProducts(state.query)
    : PRODUCTS.filter(p => state.filter === "all" || p.cat === state.filter);
  const title = $("#shopTitle"), reset = $("#shopReset");
  if (state.query) {
    title.textContent = t("resultsFor", { q: state.query, n: list.length });
    reset.textContent = t("clearSearch");
  } else if (state.filter !== "all") {
    title.textContent = catName(state.filter);
    reset.textContent = t("allProducts");
  } else {
    title.textContent = t("popular");
    reset.textContent = t("allProducts");
  }
  $("#products").innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p class="empty">${t("noProduct")}</p>`;
}

function renderCategories() {
  const items = [...CATEGORIES.map(c => ({ n: catName(c), img: firstOf(c).img, f: c })),
                 ...PRODUCTS.filter(p => p.cat !== "Granola" && firstOf(p.cat) !== p).map(p => ({ n: pname(p), img: p.img }))];
  $("#catCarousel").innerHTML = items.map(i => `
    <a href="#shop" class="cat" ${i.f ? `data-filter="${esc(i.f)}"` : `data-search="${esc(i.n)}"`}>
      <img loading="lazy" src="${i.img}" alt="${esc(i.n)}"><span>${esc(i.n)}</span>
    </a>`).join("");
}

function renderCart() {
  const entries = cartEntries();
  const n = cartCount();
  [$("#cartCount"), $("#svCartCount")].forEach(b => {
    b.textContent = n;
    b.classList.add("pop"); setTimeout(() => b.classList.remove("pop"), 250);
  });
  $("#cartSub").textContent = n ? plural(n) : "";

  $("#cartItems").innerHTML = entries.length ? entries.map(([id, q]) => {
    const p = byId(id);
    return `<div class="ci">
      <img src="${p.img}" alt="">
      <div><div>${esc(pname(p))}</div><small>${money(p.price)}</small>
        <div class="qty"><button data-dec="${id}" aria-label="${t("removeOne")}">−</button><span>${q}</span><button data-inc="${id}" aria-label="${t("addOne")}">+</button></div></div>
      <button class="rm" data-rm="${id}" aria-label="${t("remove")}">✕</button></div>`;
  }).join("") : `<p class="cart-empty">${t("cartEmpty")}</p>`;

  $("#cartTotal").textContent = !entries.length ? "—" : totalText();
  $("#checkoutBtn").disabled = !entries.length;
  $("#clearCart").hidden = !entries.length;

  $("#cartPill").hidden = !n;
  $("#cartPillText").textContent = `${plural(n)} (${cartPriced() ? money(cartTotal()) : "—"})`;

  refreshSelections();
  if (sv.open) renderStoryAction();
}

function renderAllPrices() {
  renderCurrency(); renderProducts(); renderCart();
  if (search.open) renderSearchResults();
  if (!$("#checkout").hidden && co.step !== 1) renderCheckout();
}

/* ====== DEVISE (menu déroulant) ====== */
function renderCurrency() {
  const c = CURRENCIES[state.currency];
  $("#currencyBtn").innerHTML = `${c.flag}<span>${c.label}</span><svg viewBox="0 0 24 24" class="chev"><path d="m6 9 6 6 6-6"/></svg>`;
  $("#currencyMenu").innerHTML = Object.entries(CURRENCIES).map(([code, x]) => `
    <li role="option" aria-selected="${code === state.currency}"><button type="button" data-currency="${code}">${x.flag}<span>${x.label}</span>${code === state.currency ? "✓" : ""}</button></li>`).join("");
}
function toggleCurrencyMenu(force) {
  const menu = $("#currencyMenu");
  const show = force ?? menu.hidden;
  menu.hidden = !show;
  $("#currencyBtn").setAttribute("aria-expanded", String(show));
}
$("#currencyBtn").onclick = e => { e.stopPropagation(); toggleCurrencyMenu(); };
$("#currencyMenu").addEventListener("click", e => {
  const b = e.target.closest("[data-currency]");
  if (!b) return;
  state.currency = b.dataset.currency;
  store.set("currency", state.currency);
  toggleCurrencyMenu(false);
  renderAllPrices();
});
document.addEventListener("click", e => { if (!e.target.closest("#currency")) toggleCurrencyMenu(false); });

/* =====================================================================
   RECHERCHE — fonctionne comme sur le site de référence :
   un clic sur la barre (bannière) ou sur la loupe ouvre un panneau sous
   l'en-tête, le reste de la page est assombri, les résultats s'affichent
   pendant la frappe (4 max) avec « Voir tous les résultats (N) → ».
   ===================================================================== */
const search = { open: false };

function placeSearchPanel() {
  const top = Math.max(0, $("#header").getBoundingClientRect().bottom);
  document.documentElement.style.setProperty("--search-top", `${top}px`);
}
function openSearch(initial) {
  if (!search.open) {
    search.open = true;
    placeSearchPanel();
    $("#searchPanel").classList.add("open");
    $("#searchPanel").setAttribute("aria-hidden", "false");
    $("#searchOverlay").classList.add("on");
    document.body.classList.add("no-scroll", "searching");
  }
  const input = $("#searchInput");
  if (typeof initial === "string") input.value = initial;
  renderSearchResults();
  // focus immédiat : indispensable pour que le clavier s'ouvre sur iPhone
  input.focus({ preventScroll: true });
  try { const l = input.value.length; input.setSelectionRange(l, l); } catch (e) {}
}
function closeSearch() {
  if (!search.open) return;
  search.open = false;
  $("#searchPanel").classList.remove("open");
  $("#searchPanel").setAttribute("aria-hidden", "true");
  $("#searchOverlay").classList.remove("on");
  document.body.classList.remove("no-scroll", "searching");
  $("#searchInput").blur();
}
function renderSearchResults() {
  const query = $("#searchInput").value.trim();
  const panel = $("#searchResults");
  if (!query) { panel.innerHTML = ""; panel.classList.remove("has-content"); return; }
  const matches = searchProducts(query);
  panel.classList.add("has-content");
  panel.innerHTML = matches.length ? `
    <div class="search-results-grid">${matches.slice(0, 4).map(p => `
      <article class="search-result ${qtyOf(p.id) ? "in-cart" : ""}" data-card>
        <div class="sr-thumb">
          ${p.badge ? `<span class="tag">${esc(L(p.badge))}</span>` : ""}
          <span class="in-cart-chip" aria-hidden="true">✓ ${qtyOf(p.id)}</span>
          <img src="${p.img}" alt="${esc(pname(p))}">
        </div>
        <span class="search-result-name" title="${esc(pname(p))}">${esc(pname(p))}</span>
        <span class="search-result-price">${money(p.price)}</span>
        <div data-actions="${p.id}" data-variant="small">${actionHTML(p.id, "small")}</div>
      </article>`).join("")}</div>
    <button type="button" class="search-see-all" id="seeAllResults">${t("seeAll", { n: matches.length })}</button>`
    : `<p class="search-no-results">${esc(t("noProductFor", { q: query }))}</p>`;
}
function showAllResults() {
  const query = $("#searchInput").value.trim();
  state.query = query;
  state.filter = "all";
  $("#bannerInput").value = query;
  renderProducts();
  closeSearch();
  $("#shop").scrollIntoView({ behavior: "smooth", block: "start" });
}

$("#searchBtn").onclick = () => openSearch($("#bannerInput").value);
$("#bannerInput").addEventListener("focus", e => { e.target.blur(); openSearch(e.target.value); });
$("#bannerInput").addEventListener("mousedown", e => { e.preventDefault(); openSearch(e.target.value); });
$("#bannerSearch").addEventListener("submit", e => { e.preventDefault(); openSearch($("#bannerInput").value); });
$("#searchInput").addEventListener("input", renderSearchResults);
$("#searchForm").addEventListener("submit", e => { e.preventDefault(); if ($("#searchInput").value.trim()) showAllResults(); });
$("#closeSearch").onclick = closeSearch;
$("#searchOverlay").onclick = closeSearch;
$("#searchResults").addEventListener("click", e => { if (e.target.closest("#seeAllResults")) showAllResults(); });
window.addEventListener("resize", () => { if (search.open) placeSearchPanel(); });

/* =====================================================================
   NOTIFICATIONS
   ===================================================================== */
function toast(msg, type = "ok") {
  let el = $(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.append(el); }
  el.classList.toggle("warn", type === "warn");
  el.innerHTML = (type === "warn" ? `<svg viewBox="0 0 24 24"><path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/></svg>` : `<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>`) + esc(msg);
  el.classList.add("on");
  clearTimeout(el._h); el._h = setTimeout(() => el.classList.remove("on"), 1800);
}

/* =====================================================================
   PANIER
   ===================================================================== */
function setQty(id, q) {
  if (q > 0) state.cart[id] = q; else delete state.cart[id];
  saveCart(); renderCart();
}
function addToCart(id) {
  const first = !qtyOf(id);
  setQty(id, qtyOf(id) + 1);
  toast(t(first ? "tAdded" : "tQty"));
}

function openDrawer(id) { $(id).classList.add("open"); $("#overlay").classList.add("on"); $(id).setAttribute("aria-hidden", "false"); }
function closeAll() {
  $$(".drawer").forEach(d => { d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); });
  $("#overlay").classList.remove("on");
}
function setFilter(f) {
  state.filter = f;
  state.query = "";
  $("#bannerInput").value = "";
  $("#searchInput").value = "";
  renderProducts();
}

document.addEventListener("click", e => {
  const el = e.target.closest("[data-add],[data-inc],[data-dec],[data-rm],[data-filter],[data-search],[data-story]");
  if (!el) return;
  const d = el.dataset;
  if (d.add) addToCart(d.add);
  else if (d.inc) setQty(d.inc, qtyOf(d.inc) + 1);
  else if (d.dec) { const q = qtyOf(d.dec) - 1; setQty(d.dec, q); if (q <= 0) toast(t("tRemoved"), "warn"); }
  else if (d.rm) { setQty(d.rm, 0); toast(t("tRemoved"), "warn"); }
  else if (d.filter) { if (el.tagName === "A") e.preventDefault(); setFilter(d.filter); $("#shop").scrollIntoView({ behavior: "smooth" }); }
  else if (d.search) { e.preventDefault(); state.filter = "all"; state.query = d.search; renderProducts(); $("#shop").scrollIntoView({ behavior: "smooth" }); }
  else if (d.story) openStory(+d.story);
});

$("#menuBtn").onclick = () => openDrawer("#drawer");
$("#closeMenu").onclick = $("#closeCart").onclick = $("#overlay").onclick = closeAll;
$("#cartBtn").onclick = () => openDrawer("#cart");
$("#cartPill").onclick = () => openDrawer("#cart");
$("#drawer").addEventListener("click", e => { if (e.target.closest("a")) closeAll(); });
$("#clearCart").onclick = () => { state.cart = {}; saveCart(); renderCart(); toast(t("tCleared")); };
$("#checkoutBtn").onclick = () => { if (!cartCount()) return toast(t("tEmpty"), "warn"); closeAll(); openCheckout(); };

/* =====================================================================
   STORIES — lecteur plein écran façon Instagram
   Clic à droite = suivant, à gauche = précédent, appui long = pause,
   glisser vers le bas = fermer, glisser à gauche/droite = autre story.
   ===================================================================== */
const sv = { open: false, story: 0, slide: 0, start: 0, elapsed: 0, paused: false, raf: 0, muted: false, isVideo: false, duration: STORY_IMAGE_MS };

function markSeen(id) {
  const seen = store.get("seenStories", []);
  if (!seen.includes(id)) { seen.push(id); store.set("seenStories", seen); }
}
function openStory(i) {
  sv.open = true;
  $("#storyViewer").hidden = false;
  document.body.classList.add("no-scroll");
  requestAnimationFrame(() => $("#storyViewer").classList.add("on"));
  showStory(i, 0);
}
function closeStory() {
  if (!sv.open) return;
  sv.open = false;
  cancelAnimationFrame(sv.raf);
  stopVideo();
  $("#storyViewer").classList.remove("on");
  setTimeout(() => { if (!sv.open) $("#storyViewer").hidden = true; }, 250);
  if (!search.open) document.body.classList.remove("no-scroll");
  renderStories();
}
function sidePreview(el, s) {
  if (!s) { el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = `<img src="${s.cover}" alt=""><span>${esc(L(s.title))}</span>`;
}
function slideCaption(sl) {
  if (sl.caption) return L(sl.caption);
  const p = sl.product && byId(sl.product);
  return p ? pname(p) : "";
}
function refreshStoryTexts() {
  const s = STORIES[sv.story];
  $("#svTitle").textContent = L(s.title);
  sidePreview($("#svPrevStory"), STORIES[sv.story - 1]);
  sidePreview($("#svNextStory"), STORIES[sv.story + 1]);
  const cap = slideCaption(s.slides[sv.slide]);
  $("#svCaption").textContent = cap;
  $("#svCaption").hidden = !cap;
  setPauseIcon();
  renderStoryAction();
}
function showStory(i, slide) {
  if (i < 0) { i = 0; slide = 0; }
  if (i >= STORIES.length) return closeStory();
  sv.story = i;
  const s = STORIES[i];
  markSeen(s.id);
  $("#svAvatar").src = s.cover;
  $("#svBars").innerHTML = s.slides.map(() => `<span><i></i></span>`).join("");
  showSlide(slide === "last" ? s.slides.length - 1 : slide);
}
function showSlide(n) {
  const s = STORIES[sv.story];
  if (n < 0) { return sv.story > 0 ? showStory(sv.story - 1, "last") : showSlide(0); }
  if (n >= s.slides.length) return showStory(sv.story + 1, 0);
  sv.slide = n;
  const sl = s.slides[n];
  $$("#svBars span").forEach((b, k) => { b.firstElementChild.style.width = k < n ? "100%" : "0%"; });
  cancelAnimationFrame(sv.raf);
  sv.elapsed = 0; sv.paused = false;

  const { video, img } = storyMedia();
  sv.isVideo = !!sl.video;
  if (sl.video) {
    img.hidden = true;
    video.hidden = false;
    video.poster = sl.poster || "";
    $("#svMedia").classList.add("loading");
    video.src = sl.video;
    playVideo(video);
    $("#svMute").hidden = false;
  } else {
    stopVideo();
    video.hidden = true;
    img.hidden = false;
    img.src = sl.img;
    $("#svMute").hidden = true;
  }
  sv.duration = STORY_IMAGE_MS;
  // précharge l'image de la slide suivante
  const nxt = s.slides[n + 1] || (STORIES[sv.story + 1] && STORIES[sv.story + 1].slides[0]);
  if (nxt && (nxt.poster || nxt.img)) new Image().src = nxt.poster || nxt.img;
  setMuteIcon();
  refreshStoryTexts();
  sv.start = performance.now();
  tick();
}
// Un seul lecteur vidéo réutilisé : le son reste autorisé d'une vidéo à l'autre (iPhone compris)
function storyMedia() {
  const media = $("#svMedia");
  let video = $("#svVideo", media), img = $("#svImg", media);
  if (!video) {
    media.innerHTML = `<video id="svVideo" playsinline preload="auto" hidden></video><img id="svImg" alt="" hidden><div class="sv-spinner" aria-hidden="true"></div>`;
    video = $("#svVideo", media); img = $("#svImg", media);
    video.addEventListener("ended", () => { if (sv.open && sv.isVideo) showSlide(sv.slide + 1); });
    video.addEventListener("waiting", () => media.classList.add("loading"));
    video.addEventListener("playing", () => media.classList.remove("loading"));
    video.addEventListener("error", () => { media.classList.remove("loading"); if (sv.open && sv.isVideo) setTimeout(() => showSlide(sv.slide + 1), 800); });
  }
  return { video, img };
}
function playVideo(v) {
  v.muted = sv.muted;
  const p = v.play();
  // si le navigateur refuse le son, on relance en muet (le client peut réactiver le son)
  if (p) p.catch(() => {
    if (!v.muted && sv.open && sv.isVideo) { sv.muted = true; v.muted = true; setMuteIcon(); v.play().catch(() => {}); }
  });
}
function stopVideo() {
  const v = $("#svVideo");
  if (!v) return;
  v.pause();
  v.removeAttribute("src");
  v.load();
  $("#svMedia").classList.remove("loading");
}

function tick() {
  cancelAnimationFrame(sv.raf);
  const loop = now => {
    if (!sv.open) return;
    if (!sv.paused) {
      const v = sv.isVideo ? $("#svVideo") : null;
      const done = v && v.duration ? v.currentTime / v.duration : (sv.elapsed + now - sv.start) / sv.duration;
      const bar = $$("#svBars span")[sv.slide];
      if (bar) bar.firstElementChild.style.width = `${Math.min(1, done) * 100}%`;
      if (!v && done >= 1) return showSlide(sv.slide + 1);
    }
    sv.raf = requestAnimationFrame(loop);
  };
  sv.raf = requestAnimationFrame(loop);
}
function pauseStory(p) {
  if (p === sv.paused) return;
  const v = sv.isVideo ? $("#svVideo") : null;
  if (p) { sv.elapsed += performance.now() - sv.start; if (v) v.pause(); }
  else { sv.start = performance.now(); if (v) playVideo(v); }
  sv.paused = p;
  setPauseIcon();
}
function setPauseIcon() {
  $("#svPause").innerHTML = sv.paused
    ? `<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`
    : `<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14"/></svg>`;
  $("#svPause").setAttribute("aria-label", t(sv.paused ? "play" : "pause"));
}
function setMuteIcon() {
  $("#svMute").setAttribute("aria-label", t(sv.muted ? "soundOn" : "soundOff"));
  $("#svMute").innerHTML = sv.muted
    ? `<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l4 6M21 9l-4 6"/></svg>`
    : `<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 8a5 5 0 0 1 0 8"/></svg>`;
}
function renderStoryAction() {
  const sl = STORIES[sv.story].slides[sv.slide];
  const box = $("#svAction");
  if (sl && !sl.product && sl.cat) {
    box.innerHTML = `<button type="button" class="sv-add" data-story-cat="${esc(sl.cat)}">${esc(t("seeCat", { c: catName(sl.cat) }))}</button>`;
    return;
  }
  if (!sl || !sl.product || !byId(sl.product)) { box.innerHTML = ""; return; }
  const p = byId(sl.product);
  box.innerHTML = qtyOf(p.id)
    ? stepperHTML(p.id, "story-stepper")
    : `<button type="button" class="sv-add" data-add="${p.id}">${t("addPrice", { p: money(p.price) })}</button>`;
}
$("#svAction").addEventListener("click", e => {
  const b = e.target.closest("[data-story-cat]");
  if (!b) return;
  closeStory();
  setFilter(b.dataset.storyCat);
  $("#shop").scrollIntoView({ behavior: "smooth" });
});

$("#svClose").onclick = closeStory;
$("#svPrevStory").onclick = () => showStory(sv.story - 1, 0);
$("#svNextStory").onclick = () => showStory(sv.story + 1, 0);
$("#svPause").onclick = () => pauseStory(!sv.paused);
$("#svMute").onclick = () => { sv.muted = !sv.muted; const v = $("#svVideo"); if (v) { v.muted = sv.muted; if (!sv.muted && !sv.paused) v.play().catch(() => {}); } setMuteIcon(); };
$("#svCart").onclick = () => { closeStory(); openDrawer("#cart"); };
$("#svShare").onclick = async () => {
  const s = STORIES[sv.story];
  const data = { title: SHOP_NAME, text: t("shareText", { t: L(s.title) }), url: location.href.split("#")[0] };
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(data.url); toast(t("tLink")); }
  } catch (e) {}
};
$("#storyViewer").addEventListener("click", e => { if (e.target.id === "storyViewer") closeStory(); });

// Appui / clic / glissement sur l'image de la story
(() => {
  const media = $("#svMedia");
  let down = null, wasPaused = false;
  media.addEventListener("pointerdown", e => {
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
    wasPaused = sv.paused;
    pauseStory(true);
  });
  const end = e => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y, dt = performance.now() - down.t;
    down = null;
    if (dy > 80 && Math.abs(dy) > Math.abs(dx)) return closeStory();
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) return showStory(sv.story + (dx < 0 ? 1 : -1), 0);
    if (dt < 250) {
      const r = media.getBoundingClientRect();
      return showSlide(sv.slide + (e.clientX - r.left < r.width / 3 ? -1 : 1));
    }
    pauseStory(wasPaused);
  };
  media.addEventListener("pointerup", end);
  media.addEventListener("pointercancel", () => { down = null; pauseStory(wasPaused); });
  media.addEventListener("contextmenu", e => e.preventDefault());
})();
document.addEventListener("visibilitychange", () => { if (sv.open && document.hidden) pauseStory(true); });

/* =====================================================================
   COMMANDE — Panier → Vos informations → Récapitulatif → Confirmation
   La commande est envoyée sur WhatsApp à la boutique, avec un numéro.
   ===================================================================== */
const DIAL_CODES = [
  { code: "229", fr: "Bénin", en: "Benin" }, { code: "234", fr: "Nigeria", en: "Nigeria" }, { code: "228", fr: "Togo", en: "Togo" },
  { code: "225", fr: "Côte d'Ivoire", en: "Côte d'Ivoire" }, { code: "226", fr: "Burkina", en: "Burkina Faso" }, { code: "227", fr: "Niger", en: "Niger" },
  { code: "221", fr: "Sénégal", en: "Senegal" }, { code: "233", fr: "Ghana", en: "Ghana" }, { code: "237", fr: "Cameroun", en: "Cameroon" },
];
const co = {
  step: 1,
  info: Object.assign({ name: "", dial: "229", phone: "", email: "", mode: "livraison", city: "", address: "", note: "" }, store.get("customer", {})),
  order: null,
};

function openCheckout() {
  co.step = 1;
  co.order = null;
  $("#checkout").hidden = false;
  document.body.classList.add("no-scroll");
  requestAnimationFrame(() => $("#checkout").classList.add("on"));
  renderCheckout();
}
function closeCheckout() {
  $("#checkout").classList.remove("on");
  setTimeout(() => { $("#checkout").hidden = true; }, 200);
  document.body.classList.remove("no-scroll");
}
function orderSummaryHTML() {
  return `<div class="co-mini">
      <div class="co-thumbs">${cartEntries().slice(0, 3).map(([id]) => `<img src="${byId(id).img}" alt="">`).join("")}</div>
      <div><small>${plural(cartCount())}</small><strong>${totalText()}</strong></div>
      <button type="button" class="co-link" id="coBackCart">${t("editCart")}</button>
    </div>`;
}
function renderCheckout() {
  const body = $("#coBody"), foot = $("#coFoot");
  $("#coProgress").style.width = `${(co.step / 3) * 100}%`;
  $("#coClose").setAttribute("aria-label", t("close"));
  const i = co.info;

  if (co.step === 1) {
    $("#coTitle").textContent = t("yourInfo");
    body.innerHTML = `
      <div class="co-note">${t("coNote")}</div>
      ${orderSummaryHTML()}
      <form id="coForm" class="co-form" novalidate>
        <h4>${t("contactDetails")}</h4>
        <label class="field"><span>${t("fullName")}</span><input name="name" autocomplete="name" value="${esc(i.name)}" required></label>
        <label class="field"><span>${t("waNumber")}</span>
          <div class="phone-row">
            <select name="dial" aria-label="${t("dial")}">${DIAL_CODES.map(d => `<option value="${d.code}" ${d.code === i.dial ? "selected" : ""}>${esc(d[state.lang] || d.fr)} +${d.code}</option>`).join("")}</select>
            <input name="phone" type="tel" inputmode="tel" autocomplete="tel-national" value="${esc(i.phone)}" placeholder="01 97 00 00 00" required>
          </div>
        </label>
        <label class="field"><span>${t("emailOpt")}</span><input name="email" type="email" autocomplete="email" value="${esc(i.email)}"></label>

        <h4>${t("reception")}</h4>
        <div class="seg" role="radiogroup">
          <label><input type="radio" name="mode" value="livraison" ${i.mode === "livraison" ? "checked" : ""}><span>🚚 ${t("delivery")}</span></label>
          <label><input type="radio" name="mode" value="retrait" ${i.mode === "retrait" ? "checked" : ""}><span>🏪 ${t("pickup")}</span></label>
        </div>
        <div class="delivery-fields" ${i.mode === "retrait" ? "hidden" : ""}>
          <label class="field"><span>${t("city")}</span><input name="city" value="${esc(i.city)}" placeholder="${esc(t("cityPh"))}"></label>
          <label class="field"><span>${t("address")}</span><input name="address" autocomplete="street-address" value="${esc(i.address)}" placeholder="${esc(t("addressPh"))}"></label>
        </div>
        <label class="field"><span>${t("orderNote")}</span><textarea name="note" rows="2" placeholder="${esc(t("orderNotePh"))}">${esc(i.note)}</textarea></label>
      </form>`;
    foot.innerHTML = `
      <div class="co-total"><span>${t("subtotal")}</span><strong>${totalText()}</strong></div>
      <div class="co-buttons">
        <button type="button" class="ghost" id="coEnquiry">${t("askQuestion")}</button>
        <button type="submit" class="primary" form="coForm">${t("continue")}</button>
      </div>`;
    const form = $("#coForm");
    form.addEventListener("change", e => {
      if (e.target.name === "mode") form.querySelector(".delivery-fields").hidden = e.target.value === "retrait";
    });
    form.addEventListener("input", e => e.target.closest(".field")?.classList.remove("error"));
    form.addEventListener("submit", e => { e.preventDefault(); submitInfo(form); });
    $("#coEnquiry").onclick = () => {
      const lines = cartEntries().map(([id, q]) => `• ${q} × ${pname(byId(id))}`).join("\n");
      window.open(waLink(`${t("waQuestion")}\n${lines}`), "_blank");
    };
  }

  if (co.step === 2) {
    $("#coTitle").textContent = t("summary");
    const lines = cartEntries().map(([id, q]) => {
      const p = byId(id);
      return `<div class="co-line"><img src="${p.img}" alt=""><div><div>${esc(pname(p))}</div><small>${q} × ${money(p.price)}</small></div><strong>${p.price == null ? "—" : money(p.price * q)}</strong></div>`;
    }).join("");
    body.innerHTML = `
      <div class="co-lines">${lines}</div>
      <div class="co-recap">
        <div><span>${t("subtotal")}</span><strong>${totalText()}</strong></div>
        <div><span>${t(i.mode === "retrait" ? "pickup" : "delivery")}</span><strong>${t(i.mode === "retrait" ? "free" : "toConfirm")}</strong></div>
      </div>
      <div class="co-client">
        <h4>${t("client")}</h4>
        <p><strong>${esc(i.name)}</strong><br>+${esc(i.dial)} ${esc(i.phone)}${i.email ? `<br>${esc(i.email)}` : ""}</p>
        <p>${i.mode === "retrait" ? t("pickup") : esc(t("deliveryTo", { city: i.city, address: i.address }))}</p>
        ${i.note ? `<p class="muted">${esc(t("note", { note: i.note }))}</p>` : ""}
        <button type="button" class="co-link" id="coEdit">${t("editInfo")}</button>
      </div>
      <p class="co-hint">${t("hint")}</p>`;
    foot.innerHTML = `
      <div class="co-total"><span>${t("total")}</span><strong>${totalText()}${i.mode === "livraison" ? `<small>${t("plusDelivery")}</small>` : ""}</strong></div>
      <div class="co-buttons">
        <button type="button" class="ghost" id="coBack">${t("back")}</button>
        <button type="button" class="primary" id="coConfirm">${t("confirm")}</button>
      </div>`;
    $("#coBack").onclick = $("#coEdit").onclick = () => { co.step = 1; renderCheckout(); };
    $("#coConfirm").onclick = confirmOrder;
  }

  if (co.step === 3) {
    const o = co.order;
    $("#coTitle").textContent = t("confirmed");
    body.innerHTML = `
      <div class="co-success">
        <div class="co-check"><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg></div>
        <h3>${esc(t("thanks", { name: o.firstName }))}</h3>
        <p>${t("orderReady", { num: o.number })}</p>
        <p class="muted">${t("successText")}</p>
        <div class="co-recap">
          <div><span>${t("itemsLabel")}</span><strong>${o.count}</strong></div>
          <div><span>${t("total")}</span><strong>${o.total}</strong></div>
        </div>
      </div>`;
    foot.innerHTML = `
      <div class="co-buttons">
        <a class="ghost btn-link" href="${o.link}" target="_blank" rel="noopener">${t("reopenWa")}</a>
        <button type="button" class="primary" id="coDone">${t("keepShopping")}</button>
      </div>`;
    $("#coDone").onclick = closeCheckout;
  }

  const back = $("#coBackCart");
  if (back) back.onclick = () => { closeCheckout(); openDrawer("#cart"); };
  body.scrollTop = 0;
}

function readForm(form) {
  const f = Object.fromEntries(new FormData(form).entries());
  Object.keys(f).forEach(k => { f[k] = String(f[k]).trim(); });
  co.info = { ...co.info, ...f };
  return f;
}
function submitInfo(form) {
  const f = readForm(form);
  const errors = [];
  if (f.name.length < 2) errors.push("name");
  if (f.phone.replace(/\D/g, "").length < 8) errors.push("phone");
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) errors.push("email");
  if (f.mode === "livraison") {
    if (!f.city) errors.push("city");
    if (!f.address) errors.push("address");
  }
  $$(".field", form).forEach(el => el.classList.remove("error"));
  if (errors.length) {
    errors.forEach(n => form.querySelector(`[name="${n}"]`).closest(".field").classList.add("error"));
    form.querySelector(`[name="${errors[0]}"]`).focus();
    toast(t("tFill"), "warn");
    return;
  }
  store.set("customer", co.info);
  co.step = 2;
  renderCheckout();
}

function confirmOrder() {
  if (!cartCount()) { closeCheckout(); return toast(t("tEmpty"), "warn"); }
  const i = co.info;
  const d = new Date();
  const number = `YD-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
  const total = totalText();
  const totalXof = state.currency !== "XOF" && cartPriced() ? ` (≈ ${money(cartTotal(), "XOF")})` : "";
  const items = cartEntries().map(([id, q]) => {
    const p = byId(id);
    return `• ${q} × ${pname(p)} — ${p.price == null ? t("priceToConfirm") : money(p.price * q)}`;
  }).join("\n");
  const text = [
    t("waHello"),
    t("waOrder", { num: number }),
    ``,
    items,
    ``,
    t("waTotal", { total }) + totalXof + (i.mode === "livraison" ? t("waFees") : ""),
    ``,
    t("waClient"),
    t("waName", { v: i.name }),
    t("waPhone", { v: `+${i.dial} ${i.phone}` }),
    i.email ? t("waEmail", { v: i.email }) : null,
    i.mode === "retrait" ? t("waPickup") : t("waDelivery", { city: i.city, address: i.address }),
    i.note ? t("waNote", { v: i.note }) : null,
  ].filter(l => l !== null).join("\n");

  const link = waLink(text);
  window.open(link, "_blank"); // ouvert directement au clic pour ne pas être bloqué

  co.order = { number, link, total, count: cartCount(), firstName: i.name.split(" ")[0] };
  const history = store.get("orders", []);
  history.unshift({ number, date: d.toISOString(), cart: { ...state.cart }, total, lang: state.lang });
  store.set("orders", history.slice(0, 20));

  state.cart = {};
  saveCart();
  renderCart();
  co.step = 3;
  renderCheckout();
}

$("#coClose").onclick = closeCheckout;
$("#checkout").addEventListener("click", e => { if (e.target.id === "checkout") closeCheckout(); });

/* =====================================================================
   CLAVIER & CARROUSEL
   ===================================================================== */
document.addEventListener("keydown", e => {
  if (sv.open) {
    if (e.key === "Escape") closeStory();
    else if (e.key === "ArrowRight") showSlide(sv.slide + 1);
    else if (e.key === "ArrowLeft") showSlide(sv.slide - 1);
    else if (e.key === " ") { e.preventDefault(); pauseStory(!sv.paused); }
    return;
  }
  if (e.key !== "Escape") return;
  if (!$("#checkout").hidden) return closeCheckout();
  if (search.open) return closeSearch();
  toggleCurrencyMenu(false);
  closeAll();
});

const car = $("#catCarousel");
const step = () => car.clientWidth * 0.8;
$("#next").onclick = () => car.scrollBy({ left: step(), behavior: "smooth" });
$("#prev").onclick = () => car.scrollBy({ left: -step(), behavior: "smooth" });

/* =====================================================================
   DIAPORAMA DE LA BANNIÈRE — les photos défilent toutes les 5 secondes
   (pour ajouter une photo : ajouter une balise <img> dans .banner-track)
   ===================================================================== */
(() => {
  const banner = $(".banner"), track = $(".banner-track");
  const slides = $$("img", track);
  if (slides.length < 2) return;
  track.append(slides[0].cloneNode(true)); // copie de la 1re photo pour boucler sans retour en arrière
  const dots = document.createElement("div");
  dots.className = "banner-dots";
  dots.innerHTML = slides.map(() => `<button type="button"></button>`).join("");
  banner.append(dots);
  window.bannerDots = () => $$("button", dots).forEach((b, k) => b.setAttribute("aria-label", t("photo", { n: k + 1 })));
  window.bannerDots();
  let i = 0, timer;
  const go = (n, anim = true) => {
    i = n;
    track.classList.toggle("no-anim", !anim);
    track.style.transform = `translateX(${-i * 100}%)`;
    $$("button", dots).forEach((d, k) => d.classList.toggle("on", k === i % slides.length));
  };
  track.addEventListener("transitionend", () => {
    if (i === slides.length) { go(0, false); track.offsetWidth; track.classList.remove("no-anim"); }
  });
  const start = () => { clearInterval(timer); timer = setInterval(() => { if (!document.hidden) go(i + 1); }, 5000); };
  dots.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    go($$("button", dots).indexOf(b)); start();
  });
  go(0, false); start();
})();

applyStaticTexts();
renderCurrency(); renderStories(); renderBento(); renderProducts(); renderCategories(); renderCart();
