/* =========================================================
   1. MA'LUMOTLAR BAZASI (30 TA XIZMAT VA 65 TA USTA)
   ========================================================= */

const SERVICES = [
  { id: 1, name: "Santexnik xizmati", price: 80000, popular: true, desc: "Kran, rakovina, unitaz, dush kabinasi o‘rnatish va suv oqishlarini bartaraf etish.", details: "Barcha turdagi santexnika uskunalarini o‘rnatish, tiqilib qolgan quvurlarni tozalash va suv bosimini sozlash xizmati. Kafolat 6 oy.", img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=800&q=80" },
  { id: 2, name: "Elektrik xizmati", price: 90000, popular: true, desc: "Rozetka, viklyuchatel, lyustra o‘rnatish, qisqa tutashuv va shitlarni ta'mirlash.", details: "Uy va ofis elektr tarmoqlarini noldan montaj qilish, avtomat o‘rnatish, kuchlanish stabilizatorlarini ulash. Xavfsizlik 100% kafolatlangan.", img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80" },
  { id: 3, name: "Mebel ta'mirlash", price: 100000, popular: false, desc: "Shkaf, divan, stol-stul mexanizmlari va qoplamalarini qayta tiklash.", details: "Singan mebel qismlarini almashtirish, furnitura va tortma mexanizmlarini sozlash, yumshoq mebellarni ta'mirlash.", img: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=800&q=80" },
  { id: 4, name: "Mebel yig‘ish", price: 120000, popular: false, desc: "Har qanday murakkablikdagi yotoqxona, mehmonxona va ofis mebellarini yig‘ish.", details: "Yangi sotib olingan yoki ko‘chirilgan mebellarni chizma asosida sifatli yig‘ish va devorga mahkamlash.", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80" },
  { id: 5, name: "Konditsioner o‘rnatish", price: 250000, popular: true, desc: "Barcha turdagi split va inverter konditsionerlarni professional montaj qilish.", details: "Mis quvurlar yotqizish, vakuum qilish, tashqi va ichki bloklarni xavfsiz o‘rnatish hamda ishga tushirish.", img: "https://images.unsplash.com/photo-1631545806609-35d4ae440431?auto=format&fit=crop&w=800&q=80" },
  { id: 6, name: "Konditsioner ta'mirlash", price: 150000, popular: false, desc: "Freon quyish, kompressor, plata va sovutish tizimi nosozliklarini tuzatish.", details: "Sovutmay qolgan yoki suv oqizayotgan konditsionerlarni diagnostika qilish, R410/R32 freon to‘ldirish.", img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80" },
  { id: 7, name: "Kir yuvish mashinasi ta'mirlash", price: 110000, popular: true, desc: "Podshipnik, nasos (pompa), TEN va elektron modullarni joyida ta'mirlash.", details: "Samsung, LG, Artel, Bosch va boshqa barcha brend kir yuvish mashinalarini asl ehtiyot qismlar bilan ta'mirlash.", img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80" },
  { id: 8, name: "Muzlatkich ta'mirlash", price: 130000, popular: false, desc: "Motor-kompressor, termostat, No-Frost tizimi va freon muammolarini hal qilish.", details: "Muzlatkich va muzlatish kameralarini uyingizning o‘zida tezkor diagnostika va ta'mirlash.", img: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=80" },
  { id: 9, name: "Televizor ta'mirlash", price: 140000, popular: false, desc: "LED yoritgichlar, quvvat bloki, plata va ekran ulanishlarini ta'mirlash.", details: "Smart TV, LED, OLED televizorlarning tasvir va ovoz muammolarini kafolatli tuzatish.", img: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80" },
  { id: 10, name: "Kompyuter ta'mirlash", price: 85000, popular: false, desc: "Noutbuk va kompyuterlarni changdan tozalash, Windows o‘rnatish va ta'mirlash.", details: "Termopasta almashtirish, SSD o‘rnatish, viruslardan tozalash va apparat nosozliklarini bartaraf etish.", img: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80" },
  { id: 11, name: "Telefon ta'mirlash", price: 95000, popular: false, desc: "Ekran, batareya, zaryad uyasi va dinamiklarni tezkor almashtirish.", details: "iPhone, Samsung, Xiaomi va boshqa smartfonlar uchun sifatli ehtiyot qismlar va tezkor xizmat.", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80" },
  { id: 12, name: "Eshik ta'mirlash", price: 90000, popular: false, desc: "Temir va MDF eshiklarni sozlash, petlya va tutqichlarni almashtirish.", details: "Osilib qolgan yoki yopilmayotgan kirish va xona eshiklarini aniq sozlash hamda ovoz izolyatsiyasini yaxshilash.", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" },
  { id: 13, name: "Deraza ta'mirlash", price: 80000, popular: false, desc: "Akfa va plastik deraza rezinalarini almashtirish, furnitura sozlash.", details: "Shamol o‘tishini to‘xtatish, oyna paketlarini almashtirish va chivin to‘rlarini o‘rnatish.", img: "https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=800&q=80" },
  { id: 14, name: "Qulf ochish va almashtirish", price: 100000, popular: false, desc: "Eshik va seyf qulflarini shikast yetkazmasdan ochish hamda yangisini o‘rnatish.", details: "24/7 tezkor qulf ochish xizmati, zamonaviy elektron va mexanik qulflarni o‘rnatish.", img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80" },
  { id: 15, name: "Bo‘yoqchilik", price: 150000, popular: false, desc: "Devor va shiftlarni emulsiya, dekorativ bo‘yoq va lak bilan bo‘yash.", details: "Yuzalarni tayyorlash, gruntovka surish va zamonaviy uslubda tekis bo‘yash ishlari.", img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=800&q=80" },
  { id: 16, name: "Devor suvoq qilish", price: 140000, popular: false, desc: "Devorlarni mayak asosida tekislash, gips va sement suvoq ishlari.", details: "Sifatli shpaklyovka, rotband va travertin qoplamalarini professional bajarish.", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" },
  { id: 17, name: "Kafel terish", price: 180000, popular: false, desc: "Hammom, oshxona va pol uchun kafel hamda keramogranit terish.", details: "45 gradus burchak kesish, epoksid zatirka va lazer daraja yordamida ideal tekislik.", img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80" },
  { id: 18, name: "Pol yotqizish", price: 160000, popular: false, desc: "Laminat, parket, tarket va linoleum pol qoplamalarini yotqizish.", details: "Pol asosini tekislash, podlojka to‘shash va plintuslarni chiroyli o‘rnatish.", img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80" },
  { id: 19, name: "Tom ta'mirlash", price: 250000, popular: false, desc: "Profnastil, cherepitsa va yumshoq tomlarning chakka o‘tishini bartaraf etish.", details: "Tom yopish, gidroizolyatsiya qilish va tarnov tizimlarini ta'mirlash.", img: "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=800&q=80" },
  { id: 20, name: "Payvandlash", price: 170000, popular: false, desc: "Darvoza, panjara, naves va metall konstruksiyalarni payvandlash (svarka).", details: "Ko‘chma argon va elektrod payvandlash uskunalari bilan manzilingizga borib ishlash.", img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80" },
  { id: 21, name: "Avtomobil ta'mirlash", price: 150000, popular: false, desc: "Joyiga borib akkumulyator ulash, kompyuter diagnostika va mayda ta'mir.", details: "Yo‘lda qolgan avtomobillar uchun tezkor avtoelektrik va mexanik yordam.", img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80" },
  { id: 22, name: "Uy tozalash", price: 200000, popular: false, desc: "Kvartira, hovli va ofislarni ta'mirdan keyingi yoki general tozalash.", details: "Ekologik toza vositalar yordamida deraza, oshxona va barcha xonalarni chuqur tozalash.", img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80" },
  { id: 23, name: "Gilam yuvish", price: 90000, popular: false, desc: "Gilam va yumshoq mebellarni joyida yoki olib ketib professional yuvish.", details: "Dog‘larni ketkazish, antibakterial ishlov berish va quritib yetkazib berish.", img: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=800&q=80" },
  { id: 24, name: "Konditsioner tozalash", price: 120000, popular: false, desc: "Konditsioner filtr va radiatorlarini maxsus bosim ostida yuvish va dezinfeksiya.", details: "Yoqimsiz hidlarni yo‘qotish va sovutish samaradorligini 40% gacha oshirish.", img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80" },
  { id: 25, name: "Internet va Wi-Fi sozlash", price: 75000, popular: false, desc: "Wi-Fi router o‘rnatish, signal kuchaytirish va lokal tarmoq tortish.", details: "Katta uylar uchun Mesh Wi-Fi tizimini sozlash va internet tezligini optimallashtirish.", img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80" },
  { id: 26, name: "Oshxona mebellarini ta'mirlash", price: 110000, popular: false, desc: "Oshxona shkaflari, stoleshnitsa, petlya va moyka atrofini ta'mirlash.", details: "Namlikdan shishgan qismlarni almashtirish, zamonaviy dovodchik mexanizmlar o‘rnatish.", img: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80" },
  { id: 27, name: "Santexnika quvurlarini almashtirish", price: 190000, popular: false, desc: "Eski temir quvurlarni zamonaviy plastik (PPR) quvurlarga almashtirish.", details: "Issiq va sovuq suv hamda kanalizatsiya tizimlarini to‘liq yangilash.", img: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=800&q=80" },
  { id: 28, name: "Qurilish xizmatlari", price: 300000, popular: false, desc: "G‘isht terish, beton quyish, devor buzish va kapital qurilish ishlari.", details: "Tajribali quruvchilar brigadasi tomonidan loyiha asosida barcha qurilish ishlari.", img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80" },
  { id: 29, name: "Uyni ta'mirlash", price: 350000, popular: false, desc: "Kvartira va hovlilarni kosmetik hamda 'pod klyuch' yevrota'mir qilish.", details: "Dizayn asosida elektr, santexnika, gipsokarton, obiy va pol ishlarini kompleks bajarish.", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" },
  { id: 30, name: "Usta chaqirish va boshqa xizmatlar", price: 70000, popular: false, desc: "Karniz, televizor kronshteyni, rasm ilish va har qanday 'Erkak kishi ishi'.", details: "Bir soatlik universal usta xizmati: uydagi barcha mayda ta'mirlash ishlarini bir tashrifda hal qiling.", img: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80" }
];

const REGIONS_DATA = {
  "Toshkent shahri": ["Chilonzor", "Yunusobod", "Mirzo Ulug‘bek", "Shayxontohur", "Yakkasaroy", "Sergeli", "Olmazor", "Uchtepa", "Mirobod", "Yashnobod"],
  "Toshkent viloyati": ["Chirchiq", "Olmaliq", "Angren", "Nurafshon", "Zangiota", "Qibray", "Yangiyo‘l"],
  "Samarqand viloyati": ["Samarqand shahri", "Urgut", "Kattaqo‘rg‘on", "Pastdarg‘om", "Bulung‘ur"],
  "Farg‘ona viloyati": ["Farg‘ona shahri", "Qo‘qon", "Marg‘ilon", "Quva", "Rishton"],
  "Andijon viloyati": ["Andijon shahri", "Asaka", "Shahrixon", "Xo‘jaobod", "Qo‘rg‘ontepa"],
  "Namangan viloyati": ["Namangan shahri", "Chust", "Pop", "Kosonsoy", "To‘raqo‘rg‘on"],
  "Buxoro viloyati": ["Buxoro shahri", "G‘ijduvon", "Kogon", "Qorako‘l", "Vobkent"],
  "Xorazm viloyati": ["Urganch", "Xiva", "Xonqa", "Hazorasp", "Shovot"],
  "Qashqadaryo viloyati": ["Qarshi", "Shahrisabz", "Kitob", "Koson", "Muborak"],
  "Surxondaryo viloyati": ["Termiz", "Denov", "Sherobod", "Jarqo‘rg‘on", "Boysun"],
  "Navoiy viloyati": ["Navoiy shahri", "Zarafshon", "Karmana", "Qiziltepa", "Nurota"],
  "Jizzax viloyati": ["Jizzax shahri", "Zomin", "G‘allaorol", "Do‘stlik", "Paxtakor"],
  "Sirdaryo viloyati": ["Guliston", "Yangiyer", "Shirin", "Sirdaryo tumani", "Boyovut"],
  "Qoraqalpog‘iston Respublikasi": ["Nukus", "Xo‘jayli", "Qo‘ng‘irot", "Beruniy", "To‘rtko‘l"]
};

// 65 TA NAMUNAVIY USTA GENERATSIYASI
const FIRST_NAMES = ["Azizbek", "Sardor", "Jasur", "Bobur", "Ulug‘bek", "Sherzod", "Otabek", "Dilshod", "Farrux", "Rustam", "Alisher", "Sanjar", "Bekzod", "Shohrux", "Javohir", "Akmal", "Bahrom", "Zafar", "Mirjalol", "Nodir", "Islom", "Kamoliddin", "Jamshid", "Ravshan", "Doston"];
const LAST_NAMES = ["Karimov", "Toshmatov", "Raximov", "Abdullayev", "Yusupov", "Nazarov", "Qodirov", "Ergashev", "Mirzayev", "Xolmatov", "Sultonov", "Ismoilov", "Umarov", "Tursunov", "Sharipov", "Normatov", "Sobirov", "Mamatov", "Jo‘rayev", "Aliyev"];
const SAMPLE_REVIEWS = [
  "Juda tezkor va ozoda ishlashdi. Vaqtida kelib muammoni 20 daqiqada hal qildilar!",
  "O‘z ishining haqiqiy ustasi ekan, narxi ham juda hamyonbop. Tavsiya qilaman.",
  "Barcha kerakli asboblari o‘zi bilan keldi, sifatiga gap yo‘q, kafolat ham berdi.",
  "Oldin boshqa ustalarga ko‘rsatgandim, tuzata olishmagandi. Bu usta bir zumda sozladi!",
  "Muomalasi madaniyatli, ishini puxta bajaradigan mutaxassis. Rahmat!"
];

const REGION_KEYS = Object.keys(REGIONS_DATA);

const MASTERS = Array.from({ length: 65 }, (_, i) => {
  const service = SERVICES[i % SERVICES.length];
  const region = REGION_KEYS[i % REGION_KEYS.length];
  const fName = FIRST_NAMES[i % FIRST_NAMES.length];
  const lName = LAST_NAMES[(i * 3) % LAST_NAMES.length];
  const exp = 3 + (i % 16);
  const rating = (4.6 + ((i % 5) * 0.1)).toFixed(1);
  const price = service.price + ((i % 4) * 15000);
  const isAvailable = i % 5 !== 0; // 80% bo'sh, 20% band
  const avatarId = (i % 70) + 1;

  return {
    id: i + 1,
    name: `${fName} ${lName}`,
    serviceId: service.id,
    serviceName: service.name,
    experience: exp,
    rating: parseFloat(rating),
    reviewsCount: 18 + (i * 4) % 140,
    price: price,
    region: region,
    available: isAvailable,
    avatar: `https://i.pravatar.cc/200?img=${avatarId}`,
    reviews: [
      { author: "Malika S.", text: SAMPLE_REVIEWS[i % SAMPLE_REVIEWS.length], rating: 5 },
      { author: "Davron K.", text: SAMPLE_REVIEWS[(i + 2) % SAMPLE_REVIEWS.length], rating: 5 }
    ]
  };
});

const CAROUSEL_SLIDES = [
  {
    badge: "Tezkor va Kafolatlangan Xizmat",
    title: "Uyingizdagi barcha ta'mirlash ishlari uchun malakali ustalar",
    desc: "Santexnik, elektrik, konditsioner va maishiy texnika ustalarini 30 daqiqa ichida eshigingizga chaqiring.",
    serviceId: 1,
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=80"
  },
  {
    badge: "Yozgi va Qishki Mavsum Tayyorgarligi",
    title: "Konditsioner o‘rnatish, tozalash va ta'mirlash xizmati",
    desc: "Sertifikatlangan ustalar tomonidan barcha brend konditsionerlarni kafolatli montaj qilish.",
    serviceId: 5,
    img: "https://images.unsplash.com/photo-1631545806609-35d4ae440431?auto=format&fit=crop&w=1400&q=80"
  },
  {
    badge: "24/7 Favqulodda Yordam",
    title: "Professional Elektrik va Santexnika Brigadasi",
    desc: "Qisqa tutashuv, quvur yorilishi yoki qulf buzilishi — kunning istalgan vaqtida tezkor yechim.",
    serviceId: 2,
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=80"
  }
];

/* =========================================================
   2. STATE VA LOCALSTORAGE BOSHQARUVI
   ========================================================= */

let state = {
  theme: localStorage.getItem("qy_theme") || "light",
  cart: JSON.parse(localStorage.getItem("qy_cart")) || [],
  orders: JSON.parse(localStorage.getItem("qy_orders")) || [],
  user: JSON.parse(localStorage.getItem("qy_user")) || null,
  currentSlide: 0,
  masterPage: 1,
  mastersPerPage: 9,
  activeOrderTab: "all"
};

function saveState() {
  localStorage.setItem("qy_theme", state.theme);
  localStorage.setItem("qy_cart", JSON.stringify(state.cart));
  localStorage.setItem("qy_orders", JSON.stringify(state.orders));
  if (state.user) {
    localStorage.setItem("qy_user", JSON.stringify(state.user));
  }
}

function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:#10b981"></i> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* =========================================================
   3. INITIALIZATION & THEME
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Hide loader
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 550);

  applyTheme(state.theme);
  initCarousel();
  renderPopularServices();
  renderServices(SERVICES);
  renderTopMasters();
  populateFilterDropdowns();
  renderMasters();
  renderTestimonials();
  updateCartUI();
  renderOrders();
  updateAuthUI();
  setupEventListeners();

  // Set default booking date to today
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("bookDate").value = today;
  document.getElementById("bookDate").min = today;
});

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const icon = document.getElementById("themeIcon");
  icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

/* =========================================================
   4. CAROUSEL
   ========================================================= */

function initCarousel() {
  const track = document.getElementById("carouselTrack");
  const dots = document.getElementById("carouselDots");

  track.innerHTML = CAROUSEL_SLIDES.map((s) => `
    <div class="carousel-slide" style="background-image: url('${s.img}')">
      <div class="slide-content">
        <span class="slide-badge">${s.badge}</span>
        <h1>${s.title}</h1>
        <p>${s.desc}</p>
        <div class="slide-actions">
          <button class="btn btn-success btn-lg" onclick="openBookingModal(${s.serviceId})">
            <i class="fa-solid fa-calendar-check"></i> Hoziroq buyurtma berish
          </button>
          <a href="#services" class="btn btn-ghost btn-lg" style="background:rgba(255,255,255,0.15);color:#fff;border-color:rgba(255,255,255,0.4);">
            Xizmatlarni ko‘rish
          </a>
        </div>
      </div>
    </div>
  `).join("");

  dots.innerHTML = CAROUSEL_SLIDES.map((_, idx) => `
    <button class="dot ${idx === 0 ? "active" : ""}" onclick="goToSlide(${idx})" aria-label="Slayd ${idx + 1}"></button>
  `).join("");

  setInterval(() => {
    goToSlide((state.currentSlide + 1) % CAROUSEL_SLIDES.length);
  }, 5500);
}

window.goToSlide = function (index) {
  state.currentSlide = index;
  document.getElementById("carouselTrack").style.transform = `translateX(-${index * 100}%)`;
  document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === index));
};

/* =========================================================
   5. SERVICES RENDERING & DETAILS
   ========================================================= */

function renderPopularServices() {
  const popular = SERVICES.filter((s) => s.popular).slice(0, 4);
  document.getElementById("popularServicesGrid").innerHTML = popular.map((s) => `
    <div class="service-card">
      <div class="service-img-wrap">
        <img src="${s.img}" alt="${s.name}" loading="lazy" />
        <div class="service-price-badge">Dan: <span>${formatPrice(s.price)}</span></div>
      </div>
      <div class="service-body">
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <button class="btn btn-primary btn-sm btn-block" onclick="openBookingModal(${s.id})">Buyurtma berish</button>
      </div>
    </div>
  `).join("");
}

function renderServices(list) {
  const grid = document.getElementById("servicesGrid");
  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted);">So‘rovingiz bo‘yicha xizmat topilmadi.</p>`;
    return;
  }

  grid.innerHTML = list.map((s) => `
    <div class="service-card">
      <div class="service-img-wrap">
        <img src="${s.img}" alt="${s.name}" loading="lazy" />
        <div class="service-price-badge">Boshlang‘ich: <span>${formatPrice(s.price)}</span></div>
      </div>
      <div class="service-body">
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <div class="service-actions">
          <button class="btn btn-primary btn-sm" onclick="openBookingModal(${s.id})">Buyurtma</button>
          <button class="btn btn-ghost btn-sm" onclick="openServiceDetails(${s.id})">Batafsil</button>
          <button class="btn btn-success btn-sm btn-cart-icon" onclick="addToCart(${s.id})" title="Savatchaga qo‘shish">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

window.openServiceDetails = function (serviceId) {
  const s = SERVICES.find((item) => item.id === serviceId);
  if (!s) return;
  document.getElementById("detailServiceTitle").textContent = s.name;
  document.getElementById("serviceDetailBody").innerHTML = `
    <img src="${s.img}" alt="${s.name}" style="width:100%;height:230px;object-fit:cover;border-radius:14px;margin-bottom:16px;" />
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
      <span class="section-tag">Kafolatlangan xizmat</span>
      <strong style="font-size:1.2rem;color:var(--primary);">${formatPrice(s.price)} dan</strong>
    </div>
    <p style="margin-bottom:14px;">${s.details}</p>
    <ul class="feature-list">
      <li><i class="fa-solid fa-check"></i> Bepul maslahat va tezkor yetib borish</li>
      <li><i class="fa-solid fa-check"></i> Sifatli ehtiyot qismlar va rasmiy kafolat</li>
    </ul>
    <div style="display:flex;gap:10px;">
      <button class="btn btn-primary btn-block" onclick="closeModal('serviceDetailModal');openBookingModal(${s.id})">Buyurtma berish</button>
      <button class="btn btn-success" onclick="addToCart(${s.id});closeModal('serviceDetailModal')"><i class="fa-solid fa-cart-plus"></i> Savatchaga</button>
    </div>
  `;
  openModal("serviceDetailModal");
};

/* =========================================================
   6. MASTERS RENDERING, FILTERING & PAGINATION
   ========================================================= */

function createMasterCardHTML(m) {
  return `
    <div class="master-card">
      <div class="master-top">
        <img src="${m.avatar}" alt="${m.name}" class="master-avatar" loading="lazy" />
        <div class="master-info">
          <h3>${m.name}</h3>
          <span class="master-specialty">${m.serviceName}</span>
        </div>
        <span class="status-badge ${m.available ? "free" : "busy"}">
          ${m.available ? "● Bo‘sh" : "● Band"}
        </span>
      </div>

      <div class="master-stats">
        <div>
          <strong>⭐ ${m.rating}</strong>
          <span>(${m.reviewsCount} fikr)</span>
        </div>
        <div>
          <strong>${m.experience} yil</strong>
          <span>Tajriba</span>
        </div>
        <div>
          <strong>${formatPrice(m.price).replace(" so‘m", "")}</strong>
          <span>so‘m/xizmat</span>
        </div>
      </div>

      <div class="master-region">
        <i class="fa-solid fa-location-dot" style="color:var(--primary)"></i>
        <span>Hudud: <strong>${m.region}</strong></span>
      </div>

      <div class="master-review-snippet">
        "${m.reviews[0].text}" — <strong>${m.reviews[0].author}</strong>
      </div>

      <div class="master-card-actions">
        <button class="btn btn-primary btn-sm" onclick="openBookingModal(${m.serviceId}, ${m.id})">
          <i class="fa-solid fa-wrench"></i> Ustaga buyurtma berish
        </button>
        <button class="btn btn-ghost btn-sm" onclick="openMasterDetails(${m.id})" title="Mijozlar fikrlari">
          <i class="fa-solid fa-comments"></i>
        </button>
      </div>
    </div>
  `;
}

function renderTopMasters() {
  const top = [...MASTERS].sort((a, b) => b.rating - a.rating || b.experience - a.experience).slice(0, 3);
  document.getElementById("topMastersGrid").innerHTML = top.map(createMasterCardHTML).join("");
}

function populateFilterDropdowns() {
  const serviceFilter = document.getElementById("masterServiceFilter");
  const bookServiceSelect = document.getElementById("bookServiceSelect");

  SERVICES.forEach((s) => {
    serviceFilter.insertAdjacentHTML("beforeend", `<option value="${s.id}">${s.name}</option>`);
    bookServiceSelect.insertAdjacentHTML("beforeend", `<option value="${s.id}">${s.name} (${formatPrice(s.price)})</option>`);
  });

  const regionFilter = document.getElementById("masterRegionFilter");
  const bookRegionSelect = document.getElementById("bookRegionSelect");

  REGION_KEYS.forEach((reg) => {
    regionFilter.insertAdjacentHTML("beforeend", `<option value="${reg}">${reg}</option>`);
    bookRegionSelect.insertAdjacentHTML("beforeend", `<option value="${reg}">${reg}</option>`);
  });

  updateDistrictDropdown(REGION_KEYS[0]);
  updateBookingMastersDropdown(SERVICES[0].id);
}

function getFilteredMasters() {
  const nameQuery = document.getElementById("masterNameSearch").value.trim().toLowerCase();
  const serviceId = document.getElementById("masterServiceFilter").value;
  const region = document.getElementById("masterRegionFilter").value;
  const priceRange = document.getElementById("masterPriceFilter").value;
  const sortBy = document.getElementById("masterSortSelect").value;

  let filtered = MASTERS.filter((m) => {
    const matchName = m.name.toLowerCase().includes(nameQuery);
    const matchService = serviceId === "all" || m.serviceId === parseInt(serviceId);
    const matchRegion = region === "all" || m.region === region;

    let matchPrice = true;
    if (priceRange === "0-100000") matchPrice = m.price <= 100000;
    else if (priceRange === "100000-200000") matchPrice = m.price > 100000 && m.price <= 200000;
    else if (priceRange === "200000-500000") matchPrice = m.price > 200000;

    return matchName && matchService && matchRegion && matchPrice;
  });

  if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);
  else if (sortBy === "experience") filtered.sort((a, b) => b.experience - a.experience);
  else if (sortBy === "price-asc") filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === "available") filtered = filtered.filter((m) => m.available);

  return filtered;
}

function renderMasters() {
  const filtered = getFilteredMasters();
  const totalPages = Math.ceil(filtered.length / state.mastersPerPage) || 1;
  if (state.masterPage > totalPages) state.masterPage = 1;

  const start = (state.masterPage - 1) * state.mastersPerPage;
  const paginated = filtered.slice(start, start + state.mastersPerPage);

  document.getElementById("mastersCountInfo").textContent = `Topildi: ${filtered.length} ta usta (Sahifa ${state.masterPage}/${totalPages})`;

  const grid = document.getElementById("mastersGrid");
  grid.innerHTML = paginated.length
    ? paginated.map(createMasterCardHTML).join("")
    : `<p style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted);">Tanlangan filtrlarga mos usta topilmadi.</p>`;

  // Pagination buttons
  const pagBar = document.getElementById("mastersPagination");
  pagBar.innerHTML = "";
  for (let i = 1; i <= totalPages; i++) {
    pagBar.insertAdjacentHTML(
      "beforeend",
      `<button class="page-btn ${i === state.masterPage ? "active" : ""}" onclick="changeMasterPage(${i})">${i}</button>`
    );
  }
}

window.changeMasterPage = function (page) {
  state.masterPage = page;
  renderMasters();
  document.getElementById("masters").scrollIntoView({ behavior: "smooth" });
};

window.openMasterDetails = function (masterId) {
  const m = MASTERS.find((item) => item.id === masterId);
  if (!m) return;
  document.getElementById("detailMasterTitle").textContent = `${m.name} — Mijozlar fikrlari`;
  document.getElementById("masterDetailBody").innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
      <img src="${m.avatar}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;" />
      <div>
        <h4>${m.name}</h4>
        <p style="color:var(--primary);font-weight:600;">${m.serviceName} • ${m.experience} yil tajriba</p>
        <p style="font-size:0.88rem;color:var(--text-muted);">Hudud: ${m.region} | Reyting: ⭐ ${m.rating}</p>
      </div>
    </div>
    <h4 style="margin-bottom:10px;">So‘nggi mijozlar fikrlari:</h4>
    <div style="display:grid;gap:10px;margin-bottom:18px;">
      ${m.reviews.map((r) => `
        <div style="background:var(--surface-alt);padding:12px;border-radius:10px;">
          <strong>${r.author}</strong> <span style="color:#f59e0b;">★★★★★</span>
          <p style="font-size:0.9rem;margin-top:4px;">${r.text}</p>
        </div>
      `).join("")}
    </div>
    <button class="btn btn-primary btn-block" onclick="closeModal('masterDetailModal');openBookingModal(${m.serviceId}, ${m.id})">Ushbu ustaga buyurtma berish</button>
  `;
  openModal("masterDetailModal");
};

/* =========================================================
   7. BOOKING SYSTEM & MY ORDERS
   ========================================================= */

function updateDistrictDropdown(region) {
  const districtSelect = document.getElementById("bookDistrictSelect");
  const districts = REGIONS_DATA[region] || [];
  districtSelect.innerHTML = districts.map((d) => `<option value="${d}">${d}</option>`).join("");
}

function updateBookingMastersDropdown(serviceId, selectedMasterId = null) {
  const masterSelect = document.getElementById("bookMasterSelect");
  const matchingMasters = MASTERS.filter((m) => m.serviceId === parseInt(serviceId));
  const list = matchingMasters.length ? matchingMasters : MASTERS.slice(0, 10);

  masterSelect.innerHTML = list.map((m) => `
    <option value="${m.id}" ${selectedMasterId === m.id ? "selected" : ""}>
      ${m.name} (${m.region} • ⭐${m.rating} • ${formatPrice(m.price)})
    </option>
  `).join("");

  updateBookingEstimate();
}

function updateBookingEstimate() {
  const masterId = parseInt(document.getElementById("bookMasterSelect").value);
  const master = MASTERS.find((m) => m.id === masterId);
  const serviceId = parseInt(document.getElementById("bookServiceSelect").value);
  const service = SERVICES.find((s) => s.id === serviceId);
  const price = master ? master.price : service ? service.price : 0;
  document.getElementById("bookingEstimatedPrice").textContent = formatPrice(price);
}

window.openBookingModal = function (serviceId = 1, masterId = null) {
  const serviceSelect = document.getElementById("bookServiceSelect");
  serviceSelect.value = serviceId;
  updateBookingMastersDropdown(serviceId, masterId);

  if (masterId) {
    const master = MASTERS.find((m) => m.id === masterId);
    if (master) {
      document.getElementById("bookRegionSelect").value = master.region;
      updateDistrictDropdown(master.region);
    }
  }

  if (state.user) {
    document.getElementById("bookFullName").value = `${state.user.firstName} ${state.user.lastName}`;
    document.getElementById("bookPhone").value = state.user.phone;
  }

  openModal("bookingModal");
};

function renderOrders() {
  const statuses = ["Yangi", "Kutilayotgan", "Qabul qilingan", "Bajarilgan", "Bekor qilingan"];
  document.getElementById("ordersBadge").textContent = state.orders.length;
  document.getElementById("count-all").textContent = state.orders.length;

  statuses.forEach((st) => {
    const count = state.orders.filter((o) => o.status === st).length;
    const el = document.getElementById(`count-${st}`);
    if (el) el.textContent = count;
  });

  const list = state.activeOrderTab === "all"
    ? state.orders
    : state.orders.filter((o) => o.status === state.activeOrderTab);

  const container = document.getElementById("ordersList");
  if (!list.length) {
    container.innerHTML = `
      <div style="text-align:center;padding:48px 20px;background:var(--surface);border-radius:16px;border:1px solid var(--border);">
        <i class="fa-solid fa-clipboard-list" style="font-size:2.5rem;color:var(--text-muted);margin-bottom:12px;"></i>
        <h3>Hozircha bu bo‘limda buyurtmalar yo‘q</h3>
        <p style="color:var(--text-muted);margin:8px 0 18px;">Kerakli xizmatni tanlang va malakali ustaga onlayn buyurtma bering.</p>
        <button class="btn btn-primary" onclick="openBookingModal()">Yangi buyurtma berish</button>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map((o) => {
    const statusClass = "status-" + o.status.split(" ")[0];
    const stepIndex = statuses.indexOf(o.status);
    const canCancel = o.status === "Yangi" || o.status === "Kutilayotgan";

    return `
      <div class="order-card">
        <div class="order-card-top">
          <div>
            <span style="font-size:0.8rem;color:var(--text-muted);">Buyurtma ID: #${o.id}</span>
            <h3 style="margin-top:2px;">${o.serviceName}</h3>
          </div>
          <span class="order-status-pill ${statusClass}">${o.status}</span>
        </div>

        ${o.status !== "Bekor qilingan" ? `
          <div class="order-tracker">
            <div class="track-step ${stepIndex >= 0 ? "done" : ""}"><div class="track-bar"></div>Yangi</div>
            <div class="track-step ${stepIndex >= 1 ? "done" : ""}"><div class="track-bar"></div>Kutilayotgan</div>
            <div class="track-step ${stepIndex >= 2 ? "done" : ""}"><div class="track-bar"></div>Qabul qilingan</div>
            <div class="track-step ${stepIndex >= 3 ? "done" : ""}"><div class="track-bar"></div>Bajarilgan</div>
          </div>
        ` : ""}

        <div class="order-details-grid">
          <div><strong>Usta:</strong> ${o.masterName}</div>
          <div><strong>Sana va vaqt:</strong> ${o.date} | ${o.time}</div>
          <div><strong>Narxi:</strong> <span style="color:var(--primary);font-weight:700;">${formatPrice(o.price)}</span></div>
          <div><strong>Hudud:</strong> ${o.region}, ${o.district}</div>
          <div><strong>Manzil:</strong> ${o.address}</div>
          <div><strong>Mijoz:</strong> ${o.fullName} (${o.phone})</div>
        </div>

        <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:14px;"><strong>Muammo:</strong> ${o.description}</p>

        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          ${canCancel ? `<button class="btn btn-danger btn-sm" onclick="cancelOrder('${o.id}')"><i class="fa-solid fa-xmark"></i> Buyurtmani bekor qilish</button>` : ""}
          ${o.status === "Yangi" ? `<button class="btn btn-ghost btn-sm" onclick="advanceOrderStatus('${o.id}', 'Kutilayotgan')">Holatni yangilash (Demo)</button>` : ""}
          ${o.status === "Kutilayotgan" ? `<button class="btn btn-ghost btn-sm" onclick="advanceOrderStatus('${o.id}', 'Qabul qilingan')">Usta qabul qildi (Demo)</button>` : ""}
          ${o.status === "Qabul qilingan" ? `<button class="btn btn-success btn-sm" onclick="advanceOrderStatus('${o.id}', 'Bajarilgan')">Bajarildi deb belgilash</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

window.cancelOrder = function (orderId) {
  const order = state.orders.find((o) => o.id === orderId);
  if (order) {
    order.status = "Bekor qilingan";
    saveState();
    renderOrders();
    showToast(`Buyurtma #${orderId} bekor qilindi.`);
  }
};

window.advanceOrderStatus = function (orderId, nextStatus) {
  const order = state.orders.find((o) => o.id === orderId);
  if (order) {
    order.status = nextStatus;
    saveState();
    renderOrders();
    showToast(`Buyurtma holati "${nextStatus}" ga o‘zgardi.`);
  }
};

/* =========================================================
   8. CART SYSTEM
   ========================================================= */

window.addToCart = function (serviceId) {
  const service = SERVICES.find((s) => s.id === serviceId);
  if (!service) return;

  if (state.cart.some((item) => item.id === serviceId)) {
    showToast("Bu xizmat allaqachon savatchada mavjud!");
    return;
  }

  state.cart.push(service);
  saveState();
  updateCartUI();
  showToast(`"${service.name}" savatchaga qo‘shildi!`);
};

window.removeFromCart = function (serviceId) {
  state.cart = state.cart.filter((item) => item.id !== serviceId);
  saveState();
  updateCartUI();
};

function updateCartUI() {
  document.getElementById("cartCount").textContent = state.cart.length;
  const container = document.getElementById("cartItemsContainer");
  const totalEl = document.getElementById("cartTotalPrice");

  if (!state.cart.length) {
    container.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:40px 0;">Savatchangiz hozircha bo‘sh.</p>`;
    totalEl.textContent = "0 so‘m";
    return;
  }

  const total = state.cart.reduce((sum, item) => sum + item.price, 0);
  totalEl.textContent = formatPrice(total);

  container.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <h4 style="font-size:0.95rem;">${item.name}</h4>
        <span style="color:var(--primary);font-weight:700;font-size:0.88rem;">${formatPrice(item.price)}</span>
      </div>
      <button class="icon-btn" onclick="removeFromCart(${item.id})" title="O‘chirish">
        <i class="fa-solid fa-trash" style="color:#ef4444;"></i>
      </button>
    </div>
  `).join("");
}

/* =========================================================
   9. TESTIMONIALS & AUTH UI
   ========================================================= */

function renderTestimonials() {
  const reviews = [
    { name: "Dilnoza Abdullayeva", city: "Toshkent sh.", text: "Konditsionerimiz yozning issig‘ida ishlamay qolgandi. Qulay-yordam_uz orqali usta chaqirdik — 40 daqiqada kelib, freon quyib, tozalab berdi!" },
    { name: "Jahongir Mirzayev", city: "Samarqand", text: "Yangi uyimizga mebel yig‘ish va lyustralar o‘rnatish uchun 2 nafar usta buyurtma qildik. Hammasi juda tartibli va sifatli bajarildi." },
    { name: "Nargiza Karimova", city: "Farg‘ona", text: "Kir yuvish mashinamiz suv chiqarmay qolgan edi. Usta nasosini joyida almashtirib berdi va 6 oylik kafolat yozib berdi." }
  ];

  document.getElementById("testimonialsGrid").innerHTML = reviews.map((r) => `
    <div class="testimonial-card">
      <div class="stars">★★★★★</div>
      <p style="margin-bottom:14px;">"${r.text}"</p>
      <strong>${r.name}</strong>
      <span style="display:block;font-size:0.84rem;color:var(--text-muted);">${r.city}</span>
    </div>
  `).join("");
}

function updateAuthUI() {
  const btnText = document.getElementById("authBtnText");
  if (state.user) {
    btnText.textContent = state.user.firstName;
  } else {
    btnText.textContent = "Ro‘yxatdan o‘tish";
  }
}

/* =========================================================
   10. MODALS & EVENT LISTENERS
   ========================================================= */

function openModal(id) {
  document.getElementById(id).classList.add("open");
}

window.closeModal = function (id) {
  document.getElementById(id).classList.remove("open");
};

function setupEventListeners() {
  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme(state.theme);
    saveState();
  });

  // Mobile Hamburger
  document.getElementById("hamburgerBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("navLinks").classList.remove("open");
    });
  });

  // Carousel arrows
  document.getElementById("carouselPrev").addEventListener("click", () => {
    goToSlide((state.currentSlide - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  });
  document.getElementById("carouselNext").addEventListener("click", () => {
    goToSlide((state.currentSlide + 1) % CAROUSEL_SLIDES.length);
  });

  // Service search & sort
  const filterServicesHandler = () => {
    const q = document.getElementById("serviceSearchInput").value.trim().toLowerCase();
    const sort = document.getElementById("serviceSortSelect").value;
    let list = SERVICES.filter((s) => s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q));
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "popular") list.sort((a, b) => Number(b.popular) - Number(a.popular));
    renderServices(list);
  };

  document.getElementById("serviceSearchInput").addEventListener("input", filterServicesHandler);
  document.getElementById("serviceSortSelect").addEventListener("change", filterServicesHandler);
  document.getElementById("resetServiceFilter").addEventListener("click", () => {
    document.getElementById("serviceSearchInput").value = "";
    document.getElementById("serviceSortSelect").value = "default";
    renderServices(SERVICES);
  });

  // Master filters
  ["masterNameSearch", "masterServiceFilter", "masterRegionFilter", "masterPriceFilter", "masterSortSelect"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      state.masterPage = 1;
      renderMasters();
    });
  });

  document.getElementById("resetMasterFilters").addEventListener("click", () => {
    document.getElementById("masterNameSearch").value = "";
    document.getElementById("masterServiceFilter").value = "all";
    document.getElementById("masterRegionFilter").value = "all";
    document.getElementById("masterPriceFilter").value = "all";
    document.getElementById("masterSortSelect").value = "rating";
    state.masterPage = 1;
    renderMasters();
  });

  // Booking form dynamic selects
  document.getElementById("bookServiceSelect").addEventListener("change", (e) => {
    updateBookingMastersDropdown(e.target.value);
  });
  document.getElementById("bookMasterSelect").addEventListener("change", updateBookingEstimate);
  document.getElementById("bookRegionSelect").addEventListener("change", (e) => {
    updateDistrictDropdown(e.target.value);
  });

  // Photo upload preview
  document.getElementById("bookPhoto").addEventListener("change", (e) => {
    const file = e.target.files[0];
    const preview = document.getElementById("photoPreview");
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        preview.innerHTML = `<img src="${ev.target.result}" alt="Yuklangan rasm" />`;
      };
      reader.readAsDataURL(file);
    } else {
      preview.innerHTML = "";
    }
  });

  // Submit booking
  document.getElementById("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const serviceId = parseInt(document.getElementById("bookServiceSelect").value);
    const masterId = parseInt(document.getElementById("bookMasterSelect").value);
    const service = SERVICES.find((s) => s.id === serviceId);
    const master = MASTERS.find((m) => m.id === masterId);

    const newOrder = {
      id: "QY-" + Math.floor(100000 + Math.random() * 900000),
      fullName: document.getElementById("bookFullName").value,
      phone: document.getElementById("bookPhone").value,
      serviceName: service.name,
      masterName: master ? master.name : "Tayinlanmoqda",
      region: document.getElementById("bookRegionSelect").value,
      district: document.getElementById("bookDistrictSelect").value,
      address: document.getElementById("bookAddress").value,
      date: document.getElementById("bookDate").value,
      time: document.getElementById("bookTime").value,
      description: document.getElementById("bookDescription").value,
      price: master ? master.price : service.price,
      status: "Yangi"
    };

    state.orders.unshift(newOrder);
    saveState();
    renderOrders();
    closeModal("bookingModal");
    e.target.reset();
    document.getElementById("photoPreview").innerHTML = "";
    showToast(`Buyurtmangiz (#${newOrder.id}) muvaffaqiyatli yuborildi!`);
    document.getElementById("orders").scrollIntoView({ behavior: "smooth" });
  });

  // Order tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeOrderTab = btn.dataset.status;
      renderOrders();
    });
  });

  // Cart modal & checkout
  document.getElementById("openCartBtn").addEventListener("click", () => openModal("cartModal"));
  document.getElementById("checkoutCartBtn").addEventListener("click", () => {
    if (!state.cart.length) {
      showToast("Savatchangiz bo‘sh!");
      return;
    }
    const firstService = state.cart[0];
    closeModal("cartModal");
    openBookingModal(firstService.id);
    document.getElementById("bookDescription").value =
      "Savatchadagi xizmatlar: " + state.cart.map((c) => c.name).join(", ");
    state.cart = [];
    saveState();
    updateCartUI();
  });

  // Auth modal & tabs
  document.getElementById("openAuthBtn").addEventListener("click", () => openModal("authModal"));
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const mode = tab.dataset.auth;
      document.getElementById("registerForm").classList.toggle("hidden", mode !== "register");
      document.getElementById("loginForm").classList.toggle("hidden", mode !== "login");
      document.getElementById("authModalTitle").textContent =
        mode === "register" ? "Ro‘yxatdan o‘tish" : "Tizimga kirish";
    });
  });

  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const pass = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regPasswordConfirm").value;
    if (pass !== confirm) {
      showToast("Parollar mos kelmadi! Qayta tekshiring.");
      return;
    }
    state.user = {
      firstName: document.getElementById("regFirstName").value,
      lastName: document.getElementById("regLastName").value,
      phone: document.getElementById("regPhone").value,
      email: document.getElementById("regEmail").value
    };
    saveState();
    updateAuthUI();
    closeModal("authModal");
    showToast(`Xush kelibsiz, ${state.user.firstName}! Ro‘yxatdan o‘tish yakunlandi.`);
  });

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const identifier = document.getElementById("loginIdentifier").value;
    state.user = state.user || {
      firstName: identifier.split("@")[0],
      lastName: "Foydalanuvchi",
      phone: "+998 90 000 00 00",
      email: identifier
    };
    saveState();
    updateAuthUI();
    closeModal("authModal");
    showToast("Tizimga muvaffaqiyatli kirdingiz!");
  });

  // FAQ Accordion
  document.querySelectorAll(".accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
      header.parentElement.classList.toggle("active");
    });
  });

  // Contact form
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    showToast("Xabaringiz yuborildi! Tez orada operatorimiz bog‘lanadi.");
  });

  // Close modals
  document.querySelectorAll(".close-modal").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  });
}