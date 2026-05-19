// ─── PREMIUM MULTILINGUAL SEO & SCHEMA ENGINE (FINAL GÜVENLİ SÜRÜM) ───

const urlParams = new URLSearchParams(window.location.search);
let activeLang = urlParams.get("lang") || localStorage.getItem("sheki_active_lang") || "az";
localStorage.setItem("sheki_active_lang", activeLang);

const globalMenuDict = {
    az: { navHome:"Ana Səhifə", navTours:"Turlar", navHotels:"Otellər", navHomes:"Günlük Evlər", navRestaurants:"Restoranlar", navShop:"Mağaza", navEnt:"Əyləncə", navBlog:"Bloq" },
    en: { navHome:"Home", navTours:"Tours", navHotels:"Hotels", navHomes:"Daily Houses", navRestaurants:"Restaurants", navShop:"Shop", navEnt:"Entertainment", navBlog:"Blog" }
};

const globalFooterDict = {
    az: {
        about: "Şəki şəhərinin ağıllı transformasiya portalı. Komissiyasız yerli iqtisadiyyat, premium turizm və esnaf ekosistemi.",
        navTitle: "Naviqasiya", linesTitle: "Mühüm Xətlər", formTitle: "Vətəndaş Müraciəti",
        placeholderEmail: "E-poçt ünvanınız", placeholderMsg: "Şikayət, təklif və ya rəyiniz...", btnSend: "Göndər",
        line1: "Fövqəladə Hallar", line2: "Təcili Tibbi Yardım", line3: "Polis Şöbəsi", line4: "Turizm İnformasiya"
    },
    en: {
        about: "Smart transformation portal of Sheki city. Commission-free local economy, premium tourism, and artisan ecosystem.",
        navTitle: "Navigation", linesTitle: "Essential Lines", formTitle: "Citizen Request",
        placeholderEmail: "Your email address", placeholderMsg: "Your complaints, suggestions, or feedback...", btnSend: "Submit",
        line1: "Emergency Situations", line2: "Ambulance Medics", line3: "Police Department", line4: "Tourism Information"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    injectGlobalFooter();
    executeSEORuntime();
    syncGlobalElements();
    bindGlobalMobileMenu();

    // 🚀 SIRALAMA ÇÖZÜMÜ: Sayfa içi fonksiyonların (renderArticles vb.) 
    // tarayıcı belleğine yerleşmesi için 50 milisaniye bekleyip öyle tetikliyoruz.
    setTimeout(() => {
        if (typeof renderArticles === "function") {
            try { renderArticles(); } catch(e) { console.error("Render hatası:", e); }
        }
    }, 50);
});

function changeLanguage(lang) {
    localStorage.setItem("sheki_active_lang", lang);
    const currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set("lang", lang);
    window.location.href = currentUrl.toString();
}

function executeSEORuntime() {
    document.documentElement.lang = activeLang;
    const cleanUrl = window.location.href.split('?')[0];
    
    const linkAz = document.createElement('link'); linkAz.rel = 'alternate'; linkAz.hreflang = 'az'; linkAz.href = `${cleanUrl}?lang=az`;
    const linkEn = document.createElement('link'); linkEn.rel = 'alternate'; linkEn.hreflang = 'en'; linkEn.href = `${cleanUrl}?lang=en`;
    const linkDefault = document.createElement('link'); linkDefault.rel = 'alternate'; linkDefault.hreflang = 'x-default'; linkDefault.href = `${cleanUrl}?lang=az`;

    document.head.appendChild(linkAz);
    document.head.appendChild(linkEn);
    document.head.appendChild(linkDefault);
}

function injectGoogleSchema(schemaData) {
    const oldSchema = document.getElementById("sheki-dynamic-schema");
    if(oldSchema) oldSchema.remove();

    const script = document.createElement('script');
    script.id = 'sheki-dynamic-schema';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);
}

function syncGlobalElements() {
    document.querySelectorAll(".nav-links a, .mobile-nav-links a").forEach(link => {
        const href = link.getAttribute("href");
        if(href && href !== "#" && !href.includes("?lang=")) {
            link.setAttribute("href", `${href}?lang=${activeLang}`);
        }
    });

    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        if (globalMenuDict[activeLang][key]) el.innerText = globalMenuDict[activeLang][key];
    });

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.id === `btn-lang-${activeLang}`) btn.classList.add("active");
    });

    const fDict = globalFooterDict[activeLang];
    const footerAbout = document.getElementById("footer-about");
    const footerNavTitle = document.getElementById("footer-nav-title");
    const footerLinesTitle = document.getElementById("footer-lines-title");
    const lblFTitle = document.getElementById("lbl-f-title");
    const footerEmail = document.getElementById("footer-email");
    const footerMsg = document.getElementById("footer-msg");
    const lblFBtn = document.getElementById("lbl-f-btn");

    if(footerAbout) footerAbout.innerText = fDict.about;
    if(footerNavTitle) footerNavTitle.innerText = fDict.navTitle;
    if(footerLinesTitle) footerLinesTitle.innerText = fDict.linesTitle;
    if(lblFTitle) lblFTitle.innerText = fDict.formTitle;
    if(footerEmail) footerEmail.placeholder = fDict.placeholderEmail;
    if(footerMsg) footerMsg.placeholder = fDict.placeholderMsg;
    if(lblFBtn) lblFBtn.innerText = fDict.btnSend;
    
    const l1 = document.getElementById("line-sub-1"); if(l1) l1.innerText = fDict.line1;
    const l2 = document.getElementById("line-sub-2"); if(l2) l2.innerText = fDict.line2;
    const l3 = document.getElementById("line-sub-3"); if(l3) l3.innerText = fDict.line3;
    const l4 = document.getElementById("line-sub-4"); if(l4) l4.innerText = fDict.line4;
}

function bindGlobalMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const mobileMenu = document.getElementById('mobileMenu');
    if(menuToggle && menuClose && mobileMenu) {
        menuToggle.onclick = () => { mobileMenu.classList.add('open'); document.body.style.overflow = 'hidden'; };
        menuClose.onclick = () => { mobileMenu.classList.remove('open'); document.body.style.overflow = 'auto'; };
    }
}

function injectGlobalFooter() {
    const footerMount = document.getElementById("global-footer-mount");
    if(!footerMount) return;
    footerMount.innerHTML = `
        <footer class="main-footer">
            <div class="footer-content">
                <div class="footer-brand-col">
                    <h3>Sheki<span style="color:var(--sheki-red)">Digital</span></h3>
                    <p id="footer-about"></p>
                    <div class="social-icons"><a href="#"><i class="fa-brands fa-instagram"></i></a><a href="#"><i class="fa-brands fa-telegram"></i></a><a href="#"><i class="fa-brands fa-youtube"></i></a></div>
                </div>
                <div class="footer-links-col">
                    <h4 id="footer-nav-title"></h4>
                    <ul>
                        <li><a href="index.html?lang=${activeLang}">Ana Səhifə</a></li>
                        <li><a href="tours.html?lang=${activeLang}">Turlar</a></li>
                        <li><a href="hotels.html?lang=${activeLang}">Otellər</a></li>
                        <li><a href="rent-homes.html?lang=${activeLang}">Günlük Evlər</a></li>
                    </ul>
                </div>
                <div class="footer-emergency-col">
                    <h4 id="footer-lines-title"></h4>
                    <ul>
                        <li>112 <span id="line-sub-1"></span></li>
                        <li>103 <span id="line-sub-2"></span></li>
                        <li>102 <span id="line-sub-3"></span></li>
                        <li>+994 (24) 244-00-00 <span id="line-sub-4"></span></li>
                    </ul>
                </div>
                <div class="footer-form-col">
                    <h4 id="lbl-f-title"></h4>
                    <form action="#">
                        <input type="email" id="footer-email" required>
                        <textarea id="footer-msg" required></textarea>
                        <button type="submit" class="btn-primary" style="padding: 12px 24px; width:100%;" id="lbl-f-btn"></button>
                    </form>
                </div>
            </div>
            <div class="footer-bottom"><p>&copy; 2026 Sheki Digital. All rights reserved.</p><p style="color:var(--text-gray);">Smart City Core Ecosystem</p></div>
        </footer>
    `;
}