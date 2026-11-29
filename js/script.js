/* =========================================================
   Wanderly - TripAdvisor Clone | script.js
   Sections: 1 Data | 2 Helpers | 3 Layout | 4 Cards | 5 Listing
   pages | 6 Home | 7 Modals (auth, booking, details, review)
   | 8 Global features
   ========================================================= */
"use strict";

/* ---------- 1. DATA ---------- */
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;

const destinations = [
  {id:"d1",name:"Bali",loc:"Indonesia",region:"Asia",cat:"Beaches",img:U("1537996194471-e657df975ab4"),rating:4.8,reviews:18420,price:850,desc:"Terraced rice fields, temples and surf beaches on the Island of the Gods."},
  {id:"d2",name:"Santorini",loc:"Greece",region:"Europe",cat:"Beaches",img:U("1533105079780-92b9be482077"),rating:4.7,reviews:15210,price:1200,desc:"Whitewashed villages and legendary sunsets above the Aegean caldera."},
  {id:"d3",name:"Swiss Alps",loc:"Switzerland",region:"Europe",cat:"Mountains",img:U("1464822759023-fed622ff2c3b"),rating:4.9,reviews:9650,price:1650,desc:"Snow-capped peaks, scenic trains and cosy alpine villages."},
  {id:"d4",name:"Paris",loc:"France",region:"Europe",cat:"Cities",img:U("1502602898657-3e91760cbb34"),rating:4.6,reviews:32100,price:1100,desc:"Art, cafes and the iconic Eiffel Tower in the city of light."},
  {id:"d5",name:"Tokyo",loc:"Japan",region:"Asia",cat:"Cities",img:U("1493976040374-85c8e12f0c0e"),rating:4.8,reviews:27840,price:1400,desc:"Neon skylines, ancient shrines and the world's best food scene."},
  {id:"d6",name:"Rome",loc:"Italy",region:"Europe",cat:"Historical",img:U("1552832230-c0197dd311b5"),rating:4.7,reviews:29980,price:980,desc:"Walk through the Colosseum, Roman Forum and Vatican City."},
  {id:"d7",name:"Agra",loc:"India",region:"Asia",cat:"Historical",img:U("1548013146-72479768bada"),rating:4.6,reviews:12330,price:520,desc:"Home to the Taj Mahal, a timeless monument of love."},
  {id:"d8",name:"Banff",loc:"Canada",region:"North America",cat:"Mountains",img:U("1501785888041-af3ef285b470"),rating:4.8,reviews:7420,price:1300,desc:"Turquoise lakes and Rocky Mountain trails in Banff National Park."},
  {id:"d9",name:"Dubai",loc:"United Arab Emirates",region:"Middle East",cat:"Cities",img:U("1512453979798-5ea266f8880c"),rating:4.5,reviews:21050,price:1500,desc:"Record-breaking skyscrapers, desert safaris and luxury shopping."},
  {id:"d10",name:"Queenstown",loc:"New Zealand",region:"Oceania",cat:"Adventure",img:U("1469854523086-cc02fe5d8800"),rating:4.8,reviews:6120,price:1750,desc:"The adventure capital: bungee, skydiving, jet boats and skiing."},
  {id:"d11",name:"Maldives",loc:"Maldives",region:"Asia",cat:"Beaches",img:U("1540541338287-41700207dee6"),rating:4.9,reviews:11870,price:2200,desc:"Overwater villas and crystal lagoons in a tropical paradise."},
  {id:"d12",name:"Venice",loc:"Italy",region:"Europe",cat:"Historical",img:U("1523906834658-6e24ef2386f9"),rating:4.5,reviews:19600,price:1050,desc:"Gondolas, canals and centuries of art in a city on water."}
];

const hotels = [
  {id:"h1",name:"Azure Bay Resort & Spa",loc:"Bali, Indonesia",cat:"Resort",img:U("1520250497591-112f2f40a3f4"),rating:4.8,reviews:3240,price:240,stars:5,amen:["Wi-Fi","Swimming Pool","Restaurant","Parking","Spa"],desc:"Beachfront villas with private pools and a world-class spa."},
  {id:"h2",name:"The Grand Aegean",loc:"Santorini, Greece",cat:"Luxury",img:U("1566073771259-6a8506099945"),rating:4.9,reviews:2150,price:420,stars:5,amen:["Wi-Fi","Swimming Pool","Restaurant","Spa"],desc:"Cliffside suites with caldera views and infinity pools."},
  {id:"h3",name:"Alpine Haven Lodge",loc:"Zermatt, Switzerland",cat:"Boutique",img:U("1551882547-ff40c63fe5fa"),rating:4.7,reviews:1480,price:310,stars:4,amen:["Wi-Fi","Restaurant","Parking","Sauna"],desc:"A warm wooden chalet with Matterhorn views and a fireplace lounge."},
  {id:"h4",name:"Maison Lumière",loc:"Paris, France",cat:"Boutique",img:U("1582719508461-905c673771fd"),rating:4.6,reviews:2980,price:285,stars:4,amen:["Wi-Fi","Restaurant","Bar"],desc:"Elegant Haussmann-style boutique hotel steps from the Louvre."},
  {id:"h5",name:"Sakura Central Hotel",loc:"Tokyo, Japan",cat:"Business",img:U("1542314831-068cd1dbfeed"),rating:4.5,reviews:4120,price:165,stars:4,amen:["Wi-Fi","Restaurant","Gym","Parking"],desc:"Modern rooms next to Shinjuku station with skyline views."},
  {id:"h6",name:"Coral Lagoon Villas",loc:"Maldives",cat:"Luxury",img:U("1540541338287-41700207dee6"),rating:4.9,reviews:1760,price:580,stars:5,amen:["Wi-Fi","Swimming Pool","Restaurant","Spa"],desc:"Overwater villas with glass floors and private sundecks."},
  {id:"h7",name:"Roma Budget Inn",loc:"Rome, Italy",cat:"Budget",img:U("1571896349842-33c89424de2d"),rating:4.2,reviews:5230,price:78,stars:3,amen:["Wi-Fi","Parking"],desc:"Clean, friendly and cheap, ten minutes from the Colosseum."},
  {id:"h8",name:"Burj Skyline Suites",loc:"Dubai, UAE",cat:"Luxury",img:U("1512453979798-5ea266f8880c"),rating:4.7,reviews:3890,price:360,stars:5,amen:["Wi-Fi","Swimming Pool","Restaurant","Parking","Gym"],desc:"High-floor suites overlooking Downtown Dubai and the fountains."},
  {id:"h9",name:"Lakeview Rocky Lodge",loc:"Banff, Canada",cat:"Resort",img:U("1551882547-ff40c63fe5fa"),rating:4.6,reviews:1320,price:225,stars:4,amen:["Wi-Fi","Swimming Pool","Restaurant","Parking"],desc:"Lakeside cabins with hot tubs and guided hiking packages."},
  {id:"h10",name:"Taj Heritage Palace",loc:"Agra, India",cat:"Luxury",img:U("1548013146-72479768bada"),rating:4.8,reviews:2640,price:190,stars:5,amen:["Wi-Fi","Swimming Pool","Restaurant","Parking"],desc:"A royal-style palace hotel with Taj Mahal sunrise views."}
];

const restaurants = [
  {id:"r1",name:"Sakura Sushi House",loc:"Tokyo, Japan",cat:"Japanese",img:U("1579871494447-9811cf80d66c"),rating:4.8,reviews:2310,price:3,dishes:["Omakase","Salmon nigiri","Miso ramen"],snippet:"The freshest sushi I have ever tasted. Book ahead!",desc:"Counter-seat omakase prepared by third-generation chefs."},
  {id:"r2",name:"Trattoria Bella Roma",loc:"Rome, Italy",cat:"Italian",img:U("1555396273-367ea4eb4db5"),rating:4.7,reviews:4120,price:2,dishes:["Carbonara","Cacio e pepe","Tiramisu"],snippet:"Authentic pasta like nonna makes it. Generous portions.",desc:"Family-run trattoria serving Roman classics since 1962."},
  {id:"r3",name:"Le Petit Bistro",loc:"Paris, France",cat:"French",img:U("1414235077428-338989a2e8c0"),rating:4.6,reviews:3050,price:3,dishes:["Coq au vin","French onion soup","Creme brulee"],snippet:"Cosy, romantic and the wine list is superb.",desc:"Classic Parisian bistro with seasonal menus and a lovely terrace."},
  {id:"r4",name:"Spice Route",loc:"Delhi, India",cat:"Indian",img:U("1517248135467-4c7edcad34c4"),rating:4.7,reviews:5870,price:2,dishes:["Butter chicken","Garlic naan","Biryani"],snippet:"Rich, balanced flavours and warm service.",desc:"North Indian curries cooked in a traditional clay tandoor."},
  {id:"r5",name:"Warung Sunset",loc:"Bali, Indonesia",cat:"Indonesian",img:U("1504674900247-0877df9cc836"),rating:4.5,reviews:1980,price:1,dishes:["Nasi goreng","Satay","Grilled fish"],snippet:"Beachside dinner with unbeatable sunset views.",desc:"Casual seaside warung with fresh local seafood and cocktails."},
  {id:"r6",name:"The Smokehouse Grill",loc:"Banff, Canada",cat:"Steakhouse",img:U("1544025162-d76694265947"),rating:4.6,reviews:1470,price:3,dishes:["Ribeye steak","Smoked ribs","Poutine"],snippet:"Perfectly cooked steak after a long hike.",desc:"Wood-fired steaks and mountain-sourced ingredients."},
  {id:"r7",name:"Aegean Blue Taverna",loc:"Santorini, Greece",cat:"Greek",img:U("1476224203421-9ac39bcb3327"),rating:4.8,reviews:2260,price:2,dishes:["Moussaka","Greek salad","Grilled octopus"],snippet:"Sunset, seafood and ouzo, perfection.",desc:"Seafront taverna with Mediterranean flavours and caldera views."},
  {id:"r8",name:"Skyline Fine Dining",loc:"Dubai, UAE",cat:"International",img:U("1559339352-11d035aa65de"),rating:4.9,reviews:1190,price:4,dishes:["Wagyu tasting","Saffron risotto","Gold dessert"],snippet:"A show-stopping tasting menu above the city lights.",desc:"Michelin-style tasting menus on the 70th floor."}
];

const activities = [
  {id:"a1",name:"Colosseum Skip-the-Line Tour",loc:"Rome, Italy",cat:"Historical",img:U("1552832230-c0197dd311b5"),rating:4.8,reviews:12840,price:58,dur:"3 hours",desc:"Explore the arena, Forum and Palatine Hill with an expert guide."},
  {id:"a2",name:"Eiffel Tower Summit Access",loc:"Paris, France",cat:"Attractions",img:U("1499856871958-5b9627545d1a"),rating:4.7,reviews:18900,price:42,dur:"2 hours",desc:"Ride to the top for panoramic views of Paris."},
  {id:"a3",name:"Scuba Diving Experience",loc:"Bali, Indonesia",cat:"Adventure",img:U("1544551763-46a013bb70d5"),rating:4.9,reviews:3260,price:95,dur:"Half day",desc:"Dive coral reefs with certified instructors. No experience needed."},
  {id:"a4",name:"Taj Mahal Sunrise Tour",loc:"Agra, India",cat:"Historical",img:U("1548013146-72479768bada"),rating:4.8,reviews:9340,price:45,dur:"4 hours",desc:"Beat the crowds and watch the marble glow at dawn."},
  {id:"a5",name:"Rocky Mountain Guided Hike",loc:"Banff, Canada",cat:"Nature",img:U("1501785888041-af3ef285b470"),rating:4.9,reviews:2180,price:70,dur:"6 hours",desc:"Hike alpine trails to emerald lakes with a local ranger."},
  {id:"a6",name:"Rock Climbing Adventure",loc:"Queenstown, New Zealand",cat:"Adventure",img:U("1522163182402-834f871fd851"),rating:4.7,reviews:1450,price:120,dur:"5 hours",desc:"Guided climbs for beginners and experts with all gear included."},
  {id:"a7",name:"Louvre Museum Guided Visit",loc:"Paris, France",cat:"Museums",img:U("1518998053901-5348d3961a04"),rating:4.6,reviews:14200,price:55,dur:"2.5 hours",desc:"See the Mona Lisa and hidden masterpieces with an art historian."},
  {id:"a8",name:"Tokyo Street Food Walk",loc:"Tokyo, Japan",cat:"Shopping",img:U("1493976040374-85c8e12f0c0e"),rating:4.8,reviews:4370,price:65,dur:"3 hours",desc:"Browse Tsukiji and Harajuku markets, tasting along the way."},
  {id:"a9",name:"Dubai Mall & Fountain Tour",loc:"Dubai, UAE",cat:"Shopping",img:U("1512453979798-5ea266f8880c"),rating:4.5,reviews:7810,price:35,dur:"3 hours",desc:"Shop, visit the aquarium and watch the fountain show."},
  {id:"a10",name:"Island Hopping & Snorkelling",loc:"Maldives",cat:"Nature",img:U("1507525428034-b723cf961d3e"),rating:4.9,reviews:2890,price:110,dur:"Full day",desc:"Visit sandbanks and snorkel with turtles and rays."},
  {id:"a11",name:"Grand Canal Gondola Ride",loc:"Venice, Italy",cat:"Attractions",img:U("1523906834658-6e24ef2386f9"),rating:4.5,reviews:8650,price:40,dur:"40 minutes",desc:"Glide past palaces and bridges with a traditional gondolier."},
  {id:"a12",name:"Alpine Skydiving Tandem",loc:"Interlaken, Switzerland",cat:"Adventure",img:U("1464822759023-fed622ff2c3b"),rating:4.9,reviews:1980,price:280,dur:"2 hours",desc:"Freefall above the Swiss Alps. Photos and video included."}
];

const reviewsSeed = [
  {name:"Aisha Khan",place:"Bali, Indonesia",rating:5,text:"Everything was perfect, from the villa to the diving trip. Reviews here helped me avoid tourist traps."},
  {name:"Daniel Moore",place:"Rome, Italy",rating:5,text:"Found a tiny trattoria through this site, and it became the highlight of our holiday."},
  {name:"Priya Sharma",place:"Swiss Alps",rating:4,text:"Easy to compare hotels and activities. Our family trip was seamless from start to finish."}
];
const inspiration = [
  {t:"Beach escapes",d:"Sun, sand and sea",img:U("1507525428034-b723cf961d3e"),link:"destinations.html?cat=Beaches"},
  {t:"Mountain retreats",d:"Fresh air, big views",img:U("1506905925346-21bda4d32df4"),link:"destinations.html?cat=Mountains"},
  {t:"City breaks",d:"Culture & nightlife",img:U("1502602898657-3e91760cbb34"),link:"destinations.html?cat=Cities"},
  {t:"Adrenaline trips",d:"Dive, climb, fly",img:U("1544551763-46a013bb70d5"),link:"activities.html?cat=Adventure"}
];
const offers = [
  {big:"25% OFF",t:"Summer beach resorts",p:"Save on stays at top beach resorts, booked before the end of next month.",code:"SUN25"},
  {big:"Free Tour",t:"Book 2 activities",p:"Book any two activities and get a city walking tour on us.",code:"EXPLORE2"},
  {big:"$100 OFF",t:"First hotel booking",p:"New members get $100 off their first stay over $400.",code:"WELCOME100"}
];

/* ---------- 2. HELPERS ---------- */
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const PAGE = document.body.dataset.page;
const FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00aa6c"/><stop offset="1" stop-color="#0b3d2e"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><text x="400" y="320" font-size="64" text-anchor="middle" fill="#fff" font-family="Arial">Wanderly</text></svg>');
const imgTag = (src, alt) => `<img src="${src}" alt="${alt}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK}'">`;
const money = n => "$" + Number(n).toLocaleString("en-US");
const fmtNum = n => n.toLocaleString("en-US");
const dots = r => { const f = Math.round(r); return `<span class="dots" aria-label="${r} out of 5">${"●".repeat(f)}<i>${"●".repeat(5 - f)}</i></span>`; };
const starsHtml = n => `<span class="stars" aria-label="${n} stars">${"★".repeat(n)}${"☆".repeat(5 - n)}</span>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
function toast(msg, type = "") {
  const t = document.createElement("div");
  t.className = "toast " + type; t.textContent = msg;
  $("#toast-wrap").appendChild(t);
  setTimeout(() => t.remove(), 3200);
}
const allItems = () => [...destinations.map(x => ({...x, type: "destination"})), ...hotels.map(x => ({...x, type: "hotel"})), ...restaurants.map(x => ({...x, type: "restaurant"})), ...activities.map(x => ({...x, type: "activity"}))];
const findItem = id => allItems().find(x => x.id === id);
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const todayStr = (add = 0) => { const d = new Date(); d.setDate(d.getDate() + add); return d.toISOString().slice(0, 10); };

/* ---------- 3. LAYOUT (header / footer / modals) ---------- */
const navLinks = [
  ["index.html","Home","index"],["destinations.html","Discover","destinations"],["hotels.html","Hotels","hotels"],
  ["restaurants.html","Restaurants","restaurants"],["activities.html","Things to Do","activities"],
  ["#flights","Flights","flights"],["#rentals","Holiday Rentals","rentals"]
];
function buildLayout() {
  const links = navLinks.map(([h, t, k]) => `<a href="${h}" class="${k === PAGE ? "active" : ""}" ${h.startsWith("#") ? `data-soon="${t}"` : ""}>${t}</a>`).join("");
  $("#site-header").innerHTML = `
  <header class="header" id="header"><div class="container nav">
    <a href="index.html" class="logo" aria-label="Wanderly home"><img src="assets/icons/logo.svg" alt="Wanderly logo">Wander<span>ly</span></a>
    <nav class="nav-links" id="navLinks" aria-label="Main navigation">${links}</nav>
    <div class="nav-actions">
      <button class="icon-btn" id="wishBtn" aria-label="View wishlist" title="Wishlist">♥<span class="badge" id="wishCount">0</span></button>
      <button class="btn btn-outline btn-sm" data-action="login">Log in</button>
      <button class="btn btn-primary btn-sm" data-action="signup">Sign up</button>
      <button class="burger" id="burger" aria-label="Toggle menu" aria-expanded="false">☰</button>
    </div>
  </div></header>`;
  const pop = destinations.slice(0, 5).map(d => `<li><a href="destinations.html?q=${encodeURIComponent(d.name)}">${d.name}</a></li>`).join("");
  $("#site-footer").innerHTML = `
  <footer class="footer"><div class="container">
    <div class="footer-grid">
      <div><a href="index.html" class="logo"><img src="assets/icons/logo.svg" alt="">Wander<span>ly</span></a>
        <p>Your trusted guide to hotels, restaurants and experiences worldwide. A student demo project inspired by TripAdvisor.</p>
        <div class="social"><a href="#" data-soon="Facebook" aria-label="Facebook">f</a><a href="#" data-soon="Twitter / X" aria-label="Twitter">X</a><a href="#" data-soon="Instagram" aria-label="Instagram">ig</a><a href="#" data-soon="YouTube" aria-label="YouTube">▶</a><a href="#" data-soon="LinkedIn" aria-label="LinkedIn">in</a></div></div>
      <div><h4>Company</h4><ul><li><a href="#" data-info="about">About Us</a></li><li><a href="#" data-info="contact">Contact Us</a></li><li><a href="#" data-info="help">Help Center</a></li></ul></div>
      <div><h4>Legal</h4><ul><li><a href="#" data-info="privacy">Privacy Policy</a></li><li><a href="#" data-info="terms">Terms and Conditions</a></li></ul></div>
      <div><h4>Popular Destinations</h4><ul>${pop}</ul></div>
    </div>
    <p class="copyright">© ${new Date().getFullYear()} Wanderly. Educational demo, not affiliated with TripAdvisor. No real bookings or payments.</p>
  </div></footer>`;
  $("#site-modals").innerHTML = `
  <div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-box" id="modalBox"></div></div>`;
}

/* ---------- 4. CARD BUILDERS ---------- */
const favs = () => store.get("wl_favs", []);
const favBtn = id => `<button class="fav ${favs().includes(id) ? "on" : ""}" data-fav="${id}" aria-label="Save to wishlist">♥</button>`;
const priceLabel = n => "$".repeat(n) + `<span style="color:#cfd6dd">${"$".repeat(4 - n)}</span>`;

function cardHTML(x, i = 0) {
  const delay = `style="animation-delay:${Math.min(i, 8) * 60}ms"`;
  const head = tag => `<div class="card-img">${imgTag(x.img, esc(x.name) + " - " + esc(x.loc))}<span class="tag">${tag}</span>${favBtn(x.id)}</div>`;
  const rate = `<div class="rate">${dots(x.rating)}<b>${x.rating}</b><span class="muted">(${fmtNum(x.reviews)} reviews)</span></div>`;
  if (x.type === "destination") return `<article class="card" ${delay}>${head(x.cat)}<div class="card-body"><h3>${x.name}</h3><div class="loc">📍 ${x.loc}</div>${rate}<p class="desc">${x.desc}</p>
    <div class="card-foot"><div class="price"><small>from </small>${money(x.price)}</div><div class="btns"><button class="btn btn-primary btn-sm" data-explore="${x.id}">Explore</button></div></div></div></article>`;
  if (x.type === "hotel") return `<article class="card" ${delay}>${head(x.cat)}<div class="card-body"><h3>${x.name}</h3><div class="loc">📍 ${x.loc} &nbsp; ${starsHtml(x.stars)}</div>${rate}<p class="desc">${x.desc}</p>
    <div class="amen">${x.amen.map(a => `<span>${a}</span>`).join("")}</div>
    <div class="card-foot"><div class="price">${money(x.price)}<small> / night</small></div><div class="btns"><button class="btn btn-outline btn-sm" data-details="${x.id}">View Details</button><button class="btn btn-primary btn-sm" data-book="${x.id}">Book Now</button></div></div></div></article>`;
  if (x.type === "restaurant") return `<article class="card" ${delay}>${head(x.cat)}<div class="card-body"><h3>${x.name}</h3><div class="loc">📍 ${x.loc} · ${priceLabel(x.price)}</div>${rate}
    <p class="dishes"><b>Popular:</b> ${x.dishes.join(", ")}</p><p class="snippet">“${x.snippet}”</p>
    <div class="card-foot"><span class="muted">${x.cat} cuisine</span><button class="btn btn-primary btn-sm" data-details="${x.id}">View Restaurant</button></div></div></article>`;
  return `<article class="card" ${delay}>${head(x.cat)}<div class="card-body"><h3>${x.name}</h3><div class="loc">📍 ${x.loc} · ⏱ ${x.dur}</div>${rate}<p class="desc">${x.desc}</p>
    <div class="card-foot"><div class="price">${money(x.price)}<small> / person</small></div><div class="btns"><button class="btn btn-outline btn-sm" data-details="${x.id}">Details</button><button class="btn btn-primary btn-sm" data-book-activity="${x.id}">Reserve</button></div></div></div></article>`;
}
const withType = (arr, type) => arr.map(x => ({...x, type}));
const dataFor = {destinations: withType(destinations, "destination"), hotels: withType(hotels, "hotel"), restaurants: withType(restaurants, "restaurant"), activities: withType(activities, "activity")};

/* ---------- 5. LISTING PAGES (search + filters) ---------- */
function initListing() {
  const items = dataFor[PAGE]; if (!items) return;
  const q = $("#f-q"), cat = $("#f-cat"), loc = $("#f-loc"), price = $("#f-price"), rate = $("#f-rating"), sort = $("#f-sort");
  const fillSelect = (sel, vals) => { if (sel) vals.forEach(v => sel.insertAdjacentHTML("beforeend", `<option value="${v}">${v}</option>`)); };
  if (PAGE === "restaurants") fillSelect(cat, [...new Set(items.map(i => i.cat))].sort());
  const locKey = PAGE === "destinations" ? "region" : "loc";
  const locVal = i => PAGE === "destinations" ? i.region : i.loc.split(",").pop().trim();
  fillSelect(loc, [...new Set(items.map(locVal))].sort());
  const params = new URLSearchParams(location.search);
  if (params.get("q")) q.value = params.get("q");
  if (params.get("cat") && cat) cat.value = params.get("cat");
  const priceOut = $("#f-price-out");
  const isSlider = price && price.type === "range";
  function render() {
    const term = q.value.trim().toLowerCase();
    if (priceOut && isSlider) priceOut.textContent = price.value >= price.max ? "Any" : "up to " + money(price.value);
    let list = items.filter(i => {
      const hay = [i.name, i.loc, i.cat, i.desc, ...(i.amen || []), ...(i.dishes || [])].join(" ").toLowerCase();
      if (term && !hay.includes(term)) return false;
      if (cat && cat.value !== "all" && i.cat !== cat.value) return false;
      if (loc && loc.value !== "all" && locVal(i) !== loc.value) return false;
      if (rate && i.rating < parseFloat(rate.value)) return false;
      if (price && isSlider && i.price > +price.value) return false;
      if (price && !isSlider && +price.value && i.price !== +price.value) return false;
      return true;
    });
    const s = sort ? sort.value : "pop";
    if (s === "priceAsc") list.sort((a, b) => a.price - b.price);
    else if (s === "priceDesc") list.sort((a, b) => b.price - a.price);
    else if (s === "rating") list.sort((a, b) => b.rating - a.rating);
    else if (s === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => b.reviews - a.reviews);
    $("#results").innerHTML = list.map(cardHTML).join("");
    $("#empty").hidden = list.length > 0;
    $("#result-count").textContent = `${list.length} result${list.length === 1 ? "" : "s"} found`;
    renderChips();
  }
  function renderChips() {
    if (!cat) return;
    const opts = [...cat.options];
    $("#chips").innerHTML = opts.map(o => `<button type="button" class="chip ${cat.value === o.value ? "active" : ""}" data-chip="${o.value}">${o.value === "all" ? "All" : o.text}</button>`).join("");
  }
  const reset = () => { q.value = ""; [cat, loc, sort].forEach(e => e && (e.selectedIndex = 0)); if (rate) rate.value = "0"; if (price) price.value = isSlider ? price.max : "0"; render(); };
  $("#filters").addEventListener("input", render);
  $("#filters").addEventListener("change", render);
  $("#f-reset").addEventListener("click", reset);
  $("#empty-reset").addEventListener("click", reset);
  $("#chips").addEventListener("click", e => { const c = e.target.closest("[data-chip]"); if (c) { cat.value = c.dataset.chip; render(); } });
  render();
}

/* ---------- 6. HOME PAGE ---------- */
function initHome() {
  const put = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
  put("#home-destinations", dataFor.destinations.slice(0, 4).map(cardHTML).join(""));
  put("#home-trending", [...dataFor.destinations].sort((a, b) => b.reviews - a.reviews).slice(0, 8).map((d, i) => `
    <div class="trend" data-explore="${d.id}" tabindex="0" role="button" aria-label="Explore ${d.name}"><span class="trend-num">#${i + 1} Trending</span>${imgTag(d.img, d.name + ", " + d.loc)}
    <div class="trend-info"><h3>${d.name}</h3><p>${d.loc} · ★ ${d.rating}</p></div></div>`).join(""));
  put("#home-hotels", dataFor.hotels.filter(h => h.rating >= 4.7).slice(0, 4).map(cardHTML).join(""));
  put("#home-restaurants", dataFor.restaurants.slice(0, 4).map(cardHTML).join(""));
  put("#home-activities", [...dataFor.activities].sort((a, b) => b.rating - a.rating).slice(0, 4).map(cardHTML).join(""));
  put("#home-inspiration", inspiration.map(i => `<a class="insp" href="${i.link}">${imgTag(i.img, i.t)}<div><h3>${i.t}</h3><p>${i.d}</p></div></a>`).join(""));
  put("#home-offers", offers.map(o => `<div class="offer"><big>${o.big}</big><h3>${o.t}</h3><p>${o.p}</p><span class="code">${o.code}</span><br><button class="btn btn-sm" data-copy="${o.code}">Copy code</button></div>`).join(""));
  renderReviews();
  put("#qb-hotel", hotels.map(h => `<option value="${h.id}">${h.name}, ${h.loc} (${money(h.price)}/night)</option>`).join(""));
  $("#suggest").innerHTML = allItems().map(i => `<option value="${esc(i.name)}">`).join("");
  $("#qb-in").min = todayStr(); $("#qb-out").min = todayStr(1);

  let target = "destinations.html";
  $("#heroTabs").addEventListener("click", e => {
    const t = e.target.closest(".tab"); if (!t) return;
    $$(".tab").forEach(b => b.classList.remove("active")); t.classList.add("active"); target = t.dataset.target;
  });
  $("#heroSearch").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#hs-q").value.trim();
    if (!v) { $("#hs-q").classList.add("invalid"); $("#hs-error").hidden = false; return; }
    location.href = `${target}?q=${encodeURIComponent(v)}`;
  });
  $("#hs-q").addEventListener("input", () => { $("#hs-q").classList.remove("invalid"); $("#hs-error").hidden = true; });

  $("#quickBook").addEventListener("submit", e => {
    e.preventDefault();
    const ci = $("#qb-in").value, co = $("#qb-out").value, err = $("#qb-error");
    err.hidden = true;
    if (!ci || !co) { err.textContent = "Please select both check-in and check-out dates."; err.hidden = false; return; }
    if (co <= ci) { err.textContent = "Check-out must be after check-in."; err.hidden = false; return; }
    openBooking($("#qb-hotel").value, ci, co);
  });
  $("#newsletterForm").addEventListener("submit", e => {
    e.preventDefault();
    const inp = $("#nl-email"), err = $("#nl-error");
    if (!validEmail(inp.value.trim())) { err.textContent = "Please enter a valid email address."; err.hidden = false; inp.classList.add("invalid"); return; }
    err.hidden = true; inp.classList.remove("invalid");
    const subs = store.get("wl_subs", []); subs.push(inp.value.trim()); store.set("wl_subs", subs);
    toast("Subscribed! Check your inbox for deals (demo).", "ok"); inp.value = "";
  });
}
function renderReviews() {
  const el = $("#home-reviews"); if (!el) return;
  const all = [...store.get("wl_reviews", []), ...reviewsSeed];
  el.innerHTML = all.map(r => `<article class="card review-card"><div class="who"><div class="avatar">${esc(r.name[0].toUpperCase())}</div><div><b>${esc(r.name)}</b><div class="loc">${esc(r.place)}</div></div></div>${starsHtml(r.rating)}<p>${esc(r.text)}</p></article>`).join("");
}

/* ---------- 7. MODALS ---------- */
let modal, box;
function openModal(html, wide = false) {
  box.className = "modal-box" + (wide ? " wide" : "");
  box.innerHTML = `<button class="modal-close" aria-label="Close dialog" data-close>×</button>${html}`;
  modal.classList.add("open"); document.body.style.overflow = "hidden";
  const f = $("input,select,button:not([data-close])", box); if (f) f.focus();
}
function closeModal() { modal.classList.remove("open"); document.body.style.overflow = ""; }

function setErr(input, msg) {
  input.classList.toggle("invalid", !!msg);
  let e = input.parentElement.querySelector(".form-error");
  if (!e) { e = document.createElement("p"); e.className = "form-error"; input.parentElement.appendChild(e); }
  e.textContent = msg || ""; e.hidden = !msg;
}
function openAuth(mode = "login") {
  const signup = mode === "signup";
  const user = store.get("wl_user", null);
  openModal(`<h3 id="modalTitle">${signup ? "Create your account" : "Welcome back"}</h3><p class="sub">${signup ? "Join to save favourites and write reviews." : "Log in to access your trips and wishlist."}</p>
  <div class="seg"><button data-auth="login" class="${signup ? "" : "active"}">Log in</button><button data-auth="signup" class="${signup ? "active" : ""}">Sign up</button></div>
  <form id="authForm" class="form-grid" novalidate>
    ${signup ? `<div class="field"><label for="au-name">Full name</label><input id="au-name" autocomplete="name"></div>` : ""}
    <div class="field"><label for="au-email">Email</label><input id="au-email" type="email" autocomplete="email"></div>
    <div class="field"><label for="au-pass">Password</label><input id="au-pass" type="password" autocomplete="${signup ? "new-password" : "current-password"}"></div>
    ${signup ? `<div class="field"><label for="au-pass2">Confirm password</label><input id="au-pass2" type="password"></div>` : ""}
    <button class="btn btn-primary btn-block" type="submit">${signup ? "Create account" : "Log in"}</button>
    <p class="muted">Demo only: credentials are not sent anywhere or stored securely.</p>
  </form>`);
  $("#authForm").addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    const name = $("#au-name"), em = $("#au-email"), pw = $("#au-pass"), pw2 = $("#au-pass2");
    if (name) { const bad = name.value.trim().length < 2; setErr(name, bad ? "Please enter your full name." : ""); ok = ok && !bad; }
    { const bad = !validEmail(em.value.trim()); setErr(em, bad ? "Enter a valid email address." : ""); ok = ok && !bad; }
    { const bad = pw.value.length < 6; setErr(pw, bad ? "Password must be at least 6 characters." : ""); ok = ok && !bad; }
    if (pw2) { const bad = pw2.value !== pw.value; setErr(pw2, bad ? "Passwords do not match." : ""); ok = ok && !bad; }
    if (!ok) return;
    const display = name ? name.value.trim() : em.value.split("@")[0];
    store.set("wl_user", {name: display});
    closeModal(); toast(`${signup ? "Account created" : "Logged in"}. Welcome, ${display}!`, "ok"); updateAuthUI();
  });
}
function updateAuthUI() {
  const u = store.get("wl_user", null); if (!u) return;
  const [a, b] = $$(".nav-actions .btn");
  a.textContent = "Hi, " + u.name.split(" ")[0]; a.removeAttribute("data-action");
  b.textContent = "Log out"; b.dataset.action = "logout"; b.className = "btn btn-dark btn-sm";
}

function openDetails(id) {
  const x = findItem(id); if (!x) return;
  const extra = x.type === "hotel" ? `<p><b>Amenities:</b> ${x.amen.join(", ")}</p>` :
    x.type === "restaurant" ? `<p><b>Popular dishes:</b> ${x.dishes.join(", ")}</p><p class="snippet">“${x.snippet}”</p>` :
    x.type === "activity" ? `<p><b>Duration:</b> ${x.dur}</p>` : "";
  const priceTxt = x.type === "restaurant" ? `Price range: ${"$".repeat(x.price)}` : `${money(x.price)}${x.type === "hotel" ? " / night" : x.type === "activity" ? " / person" : " (average trip)"}`;
  const action = x.type === "hotel" ? `<button class="btn btn-primary" data-book="${x.id}">Book Now</button>` :
    x.type === "activity" ? `<button class="btn btn-primary" data-book-activity="${x.id}">Reserve</button>` :
    `<button class="btn btn-primary" data-review="${x.id}">Write a review</button>`;
  openModal(`${imgTag(x.img, esc(x.name)).replace("<img", '<img class="detail-img"')}<h3 id="modalTitle">${x.name}</h3><p class="loc">📍 ${x.loc}</p>
    <div class="rate" style="margin:8px 0">${dots(x.rating)}<b>${x.rating}</b><span class="muted">(${fmtNum(x.reviews)} reviews)</span></div>
    <p style="margin:10px 0">${x.desc}</p>${extra}<p class="price" style="margin:12px 0">${priceTxt}</p>
    <div class="btns">${action}<button class="btn btn-outline" data-fav="${x.id}">♥ Save</button></div>`, true);
}

function openExplore(id) {
  const d = destinations.find(x => x.id === id); if (!d) return;
  const name = d.name.toLowerCase();
  const hs = hotels.filter(h => h.loc.toLowerCase().includes(name)), as = activities.filter(a => a.loc.toLowerCase().includes(name)), rs = restaurants.filter(r => r.loc.toLowerCase().includes(name));
  const li = arr => arr.length ? arr.map(i => `<li>• ${i.name} <span class="muted">(★ ${i.rating})</span></li>`).join("") : `<li class="muted">Nothing listed yet.</li>`;
  openModal(`${imgTag(d.img, d.name + ", " + d.loc).replace("<img", '<img class="detail-img"')}<h3 id="modalTitle">${d.name}, ${d.loc}</h3><p style="margin:8px 0 14px">${d.desc}</p>
    <div class="form-grid"><div><b>🏨 Hotels</b><ul>${li(hs)}</ul></div><div><b>🍽 Restaurants</b><ul>${li(rs)}</ul></div><div><b>🎟 Things to do</b><ul>${li(as)}</ul></div></div>
    <div class="btns" style="margin-top:18px"><a class="btn btn-primary" href="hotels.html?q=${encodeURIComponent(d.name)}">Find hotels</a><a class="btn btn-outline" href="activities.html?q=${encodeURIComponent(d.name)}">Find activities</a></div>`, true);
}

function openBooking(hotelId, ci = "", co = "", activity = null) {
  const list = activity ? activities : hotels;
  const item = list.find(h => h.id === (activity || hotelId)) || hotels[0];
  const isAct = !!activity;
  const rooms = isAct ? [["Standard ticket", 1], ["Premium (priority access)", 1.4]] : [["Standard Room", 1], ["Deluxe Room", 1.35], ["Executive Suite", 1.9]];
  let guests = 2;
  openModal(`<div id="bookStep1"><h3 id="modalTitle">${isAct ? "Reserve" : "Book"}: ${item.name}</h3><p class="sub">📍 ${item.loc}</p>
  <form id="bookForm" class="form-grid" novalidate>
    <div class="field"><label for="bk-dest">${isAct ? "Activity" : "Destination / Hotel"}</label><select id="bk-dest">${list.map(h => `<option value="${h.id}" ${h.id === item.id ? "selected" : ""}>${h.name} – ${h.loc}</option>`).join("")}</select></div>
    <div class="two"><div class="field"><label for="bk-in">${isAct ? "Date" : "Check-in"}</label><input type="date" id="bk-in" min="${todayStr()}" value="${ci}"></div>
    ${isAct ? "" : `<div class="field"><label for="bk-out">Check-out</label><input type="date" id="bk-out" min="${todayStr(1)}" value="${co}"></div>`}</div>
    <div class="two"><div class="field"><label>Guests</label><div class="stepper"><button type="button" data-step="-1" aria-label="Fewer guests">−</button><span id="bk-guests">${guests}</span><button type="button" data-step="1" aria-label="More guests">+</button></div></div>
    <div class="field"><label for="bk-room">${isAct ? "Ticket type" : "Room"}</label><select id="bk-room">${rooms.map(([n, m]) => `<option value="${m}">${n}</option>`).join("")}</select></div></div>
    <div class="field"><label for="bk-name">Full name</label><input id="bk-name" autocomplete="name" value="${esc((store.get("wl_user", {}) || {}).name || "")}"></div>
    <div class="field"><label for="bk-email">Email</label><input id="bk-email" type="email" autocomplete="email"></div>
    <div class="price-box" id="bk-price"></div>
    <div class="notice">⚠ Demo only: no real payment or booking system is connected. Nothing will be charged.</div>
    <button class="btn btn-primary btn-block" type="submit">Confirm booking</button>
  </form></div>`, true);

  const cur = () => list.find(h => h.id === $("#bk-dest").value);
  function calc() {
    const it = cur(), mult = +$("#bk-room").value;
    let units = 1;
    if (!isAct) { const a = $("#bk-in").value, b = $("#bk-out").value; units = a && b ? Math.max(0, Math.round((new Date(b) - new Date(a)) / 864e5)) : 0; }
    const base = isAct ? it.price * mult * guests : it.price * mult * units;
    const tax = Math.round(base * 0.12), total = base + tax;
    $("#bk-price").innerHTML = `<div><span>${money(Math.round(it.price * mult))} × ${isAct ? guests + " guest(s)" : units + " night(s)"}</span><span>${money(Math.round(base))}</span></div><div><span>Taxes &amp; fees (12%)</span><span>${money(tax)}</span></div><div class="total"><span>Total</span><span>${money(Math.round(total))}</span></div>`;
    return {it, units, total: Math.round(total)};
  }
  calc();
  const form = $("#bookForm");
  form.addEventListener("input", calc); form.addEventListener("change", calc);
  form.addEventListener("click", e => { const s = e.target.closest("[data-step]"); if (!s) return; guests = Math.min(10, Math.max(1, guests + +s.dataset.step)); $("#bk-guests").textContent = guests; calc(); });
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    const inD = $("#bk-in"), outD = $("#bk-out"), nm = $("#bk-name"), em = $("#bk-email");
    const chk = (el, bad, msg) => { setErr(el, bad ? msg : ""); if (bad) ok = false; };
    chk(inD, !inD.value || inD.value < todayStr(), "Choose a valid date (today or later).");
    if (outD) chk(outD, !outD.value || outD.value <= inD.value, "Check-out must be after check-in.");
    chk(nm, nm.value.trim().length < 2, "Please enter your name.");
    chk(em, !validEmail(em.value.trim()), "Enter a valid email address.");
    if (!ok) return;
    const {it, total} = calc();
    const ref = "WND-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const bookings = store.get("wl_bookings", []); bookings.push({ref, name: it.name, total}); store.set("wl_bookings", bookings);
    $("#bookStep1").innerHTML = `<div class="confirm"><div class="tick">✓</div><h3 id="modalTitle">Booking confirmed!</h3>
      <p class="sub">Thank you, ${esc(nm.value.trim())}. A confirmation would be sent to ${esc(em.value.trim())}.</p>
      <div class="price-box"><div><span>Reference</span><b>${ref}</b></div><div><span>${isAct ? "Activity" : "Hotel"}</span><b>${it.name}</b></div><div><span>${isAct ? "Date" : "Dates"}</span><b>${inD.value}${outD ? " → " + outD.value : ""}</b></div><div><span>Guests</span><b>${guests}</b></div><div class="total"><span>Total</span><span>${money(total)}</span></div></div>
      <div class="notice">This is a frontend demo. No payment was taken and no real reservation was made.</div>
      <button class="btn btn-primary" data-close>Done</button></div>`;
  });
}

function openReview(targetId) {
  const item = targetId ? findItem(targetId) : null;
  let rating = 0;
  openModal(`<h3 id="modalTitle">Write a review</h3><p class="sub">${item ? "Reviewing " + esc(item.name) : "Share your travel experience."}</p>
  <form id="reviewForm" class="form-grid" novalidate>
    <div class="field"><label>Your rating</label><div class="star-input" id="starInput" role="radiogroup" aria-label="Rating">${[1,2,3,4,5].map(n => `<button type="button" data-star="${n}" aria-label="${n} star${n > 1 ? "s" : ""}">★</button>`).join("")}</div><p class="form-error" id="rv-rerr" hidden>Please select a rating.</p></div>
    <div class="field"><label for="rv-name">Your name</label><input id="rv-name" value="${esc((store.get("wl_user", {}) || {}).name || "")}"></div>
    <div class="field"><label for="rv-place">Place visited</label><input id="rv-place" value="${item ? esc(item.name) : ""}" placeholder="e.g. Bali, Indonesia"></div>
    <div class="field"><label for="rv-text">Your review</label><textarea id="rv-text" rows="4" placeholder="Tell others what you loved (min 15 characters)"></textarea></div>
    <button class="btn btn-primary btn-block" type="submit">Submit review</button></form>`);
  $("#starInput").addEventListener("click", e => {
    const b = e.target.closest("[data-star]"); if (!b) return; rating = +b.dataset.star; $("#rv-rerr").hidden = true;
    $$("#starInput button").forEach(s => s.classList.toggle("on", +s.dataset.star <= rating));
  });
  $("#reviewForm").addEventListener("submit", e => {
    e.preventDefault(); let ok = true;
    const nm = $("#rv-name"), pl = $("#rv-place"), tx = $("#rv-text");
    if (!rating) { $("#rv-rerr").hidden = false; ok = false; }
    [[nm, nm.value.trim().length < 2, "Enter your name."], [pl, pl.value.trim().length < 2, "Enter the place."], [tx, tx.value.trim().length < 15, "Review must be at least 15 characters."]].forEach(([el, bad, m]) => { setErr(el, bad ? m : ""); if (bad) ok = false; });
    if (!ok) return;
    const list = store.get("wl_reviews", []); list.unshift({name: nm.value.trim(), place: pl.value.trim(), rating, text: tx.value.trim()}); store.set("wl_reviews", list);
    closeModal(); toast("Thanks! Your review has been posted.", "ok"); renderReviews();
  });
}

function openWishlist() {
  const items = favs().map(findItem).filter(Boolean);
  openModal(`<h3 id="modalTitle">Your wishlist</h3><p class="sub">${items.length} saved place${items.length === 1 ? "" : "s"}</p>
  ${items.length ? `<ul class="form-grid">${items.map(i => `<li style="display:flex;justify-content:space-between;gap:10px;align-items:center"><span><b>${i.name}</b><br><span class="muted">${i.loc}</span></span><span class="btns"><button class="btn btn-outline btn-sm" data-details="${i.id}">View</button><button class="btn btn-sm btn-dark" data-fav="${i.id}" data-reopen>Remove</button></span></li>`).join("")}</ul>` : `<div class="empty"><div class="empty-icon">♡</div><p>Nothing saved yet. Tap the heart on any card.</p></div>`}`, true);
}

const infoPages = {
  about: ["About Us", "Wanderly is a student project that recreates the look and feel of a travel discovery platform. It uses sample data to show search, filtering, booking and review flows."],
  contact: ["Contact Us", "Email: hello@wanderly.example · Phone: +00 123 456 7890 (sample details). This is a demo, so messages are not delivered."],
  help: ["Help Center", "Use the search bar to find places, filters to narrow results, the heart icon to save favourites, and Book Now to try the booking demo."],
  privacy: ["Privacy Policy", "This demo stores your wishlist, reviews and demo login only in your own browser (localStorage). Nothing is sent to a server."],
  terms: ["Terms and Conditions", "Wanderly is educational only. All hotels, prices and reviews are sample data. No real bookings or payments are processed."]
};

/* ---------- 8. GLOBAL FEATURES ---------- */
function updateWishCount() { const n = favs().length; const b = $("#wishCount"); if (b) { b.textContent = n; b.style.display = n ? "grid" : "none"; } }
function toggleFav(id, btn) {
  let list = favs(); const on = list.includes(id);
  list = on ? list.filter(x => x !== id) : [...list, id]; store.set("wl_favs", list);
  $$(`[data-fav="${id}"]`).forEach(b => b.classList.toggle("on", !on));
  updateWishCount(); toast(on ? "Removed from wishlist" : "Saved to wishlist ♥", on ? "" : "ok");
}

function initGlobal() {
  const burger = $("#burger"), nav = $("#navLinks");
  burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); burger.textContent = o ? "✕" : "☰"; });
  nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); burger.textContent = "☰"; } });

  document.addEventListener("click", e => {
    const t = e.target, c = s => t.closest(s);
    let el;
    if ((el = c("[data-soon]"))) { e.preventDefault(); toast(`${el.dataset.soon} is not available in this demo.`); return; }
    if ((el = c("[data-info]"))) { e.preventDefault(); const [h, p] = infoPages[el.dataset.info]; openModal(`<h3 id="modalTitle">${h}</h3><p class="sub">${p}</p>`); return; }
    if (c("[data-close]") || t === modal) return closeModal();
    if ((el = c("[data-auth]"))) return openAuth(el.dataset.auth);
    if ((el = c("[data-action]"))) {
      const a = el.dataset.action;
      if (a === "login" || a === "signup") return openAuth(a);
      if (a === "review") return openReview();
      if (a === "logout") { localStorage.removeItem("wl_user"); toast("Logged out."); setTimeout(() => location.reload(), 600); return; }
    }
    if ((el = c("[data-fav]"))) { e.stopPropagation(); toggleFav(el.dataset.fav); if (el.hasAttribute("data-reopen")) openWishlist(); return; }
    if ((el = c("[data-details]"))) return openDetails(el.dataset.details);
    if ((el = c("[data-explore]"))) return openExplore(el.dataset.explore);
    if ((el = c("[data-book]"))) return openBooking(el.dataset.book);
    if ((el = c("[data-book-activity]"))) return openBooking(null, "", "", el.dataset.bookActivity);
    if ((el = c("[data-review]"))) return openReview(el.dataset.review);
    if ((el = c("[data-copy]"))) { navigator.clipboard?.writeText(el.dataset.copy).catch(() => {}); toast(`Code ${el.dataset.copy} copied!`, "ok"); return; }
    if (c("#wishBtn")) return openWishlist();
    if (c("#backToTop")) return window.scrollTo({top: 0, behavior: "smooth"});
    if ((el = c('a[href^="#"]:not([data-soon]):not([data-info])')) && el.getAttribute("href").length > 1) {
      const dest = $(el.getAttribute("href")); if (dest) { e.preventDefault(); dest.scrollIntoView({behavior: "smooth"}); }
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
    if (e.key === "Enter" && e.target.classList.contains("trend")) openExplore(e.target.dataset.explore);
  });

  const header = $("#header"), top = $("#backToTop");
  const onScroll = () => { header.classList.toggle("scrolled", scrollY > 10); top.classList.toggle("show", scrollY > 500); };
  addEventListener("scroll", onScroll, {passive: true}); onScroll();

  $$(".section-head, .insp-grid, .offers, .booking-home, .newsletter .container").forEach(el => el.classList.add("reveal"));
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), {threshold: .12}) : null;
  $$(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));
}

buildLayout();
(function start() {
  modal = $("#modal"); box = $("#modalBox");
  initGlobal(); updateWishCount(); updateAuthUI();
  if (PAGE === "index") initHome(); else initListing();
})();
