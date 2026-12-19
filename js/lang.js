document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // 1️⃣ Langues disponibles
    // =========================
    const languages = {
        af:"Afrikaans", ar:"Arabic", bg:"Bulgarian", ch:"Chamorro", cs:"Czech",
        da:"Danish", de:"German", en:"English", es:"Español", eu:"Basque",
        fi:"Finnish", fr:"Français", gd:"Scottish Gaelic", he:"Hebrew",
        hr:"Croatian", ht:"Haitian Creole", hu:"Hungarian", it:"Italian",
        ko:"Korean", la:"Latin", lv:"Latvian", mi:"Maori", no:"Norwegian",
        pl:"Polish", pt:"Portuguese", ro:"Romanian", ru:"Russian", sq:"Albanian",
        sv:"Swedish", sw:"Swahili", th:"Thai", tl:"Tagalog", tr:"Turkish",
        vi:"Vietnamese", zh:"Chinese"
    };

    // =========================
    // 2️⃣ DOM
    // =========================
    const currentBtn = document.getElementById("currentLangBtn");
    const menu = document.getElementById("langMenu");

    // =========================
    // 3️⃣ Langue actuelle
    // =========================
    let currentLang = localStorage.getItem("siteLang") ||
                      navigator.language.slice(0,2).toLowerCase();
    if(!languages[currentLang]) currentLang = "fr";

    // =========================
    // 4️⃣ Page actuelle
    // =========================
    const pageName = location.pathname.split("/").pop().replace(/\.html$/i,"");
    const page = !pageName || pageName.toLowerCase()==="index" ? "index" : pageName;

    // =========================
    // 5️⃣ Configuration du menu langue si bouton existe
    // =========================
    if(currentBtn && menu){
        currentBtn.textContent = languages[currentLang]+" ▾";

        // Générer menu
        for(const [code,name] of Object.entries(languages)){
            const li = document.createElement("li");
            li.textContent = name;
            li.dataset.lang = code;
            menu.appendChild(li);

            li.addEventListener("click", ()=>{
                localStorage.setItem("siteLang", code);
                menu.style.display="none";
                location.reload();
            });
        }

        // Ouvrir / fermer menu
        currentBtn.onclick = ()=>{
            menu.style.display = menu.style.display==="block" ? "none" : "block";
        };

        // Fermer menu si clic extérieur
        document.addEventListener("click", e=>{
            if(!currentBtn.contains(e.target) &&
               !menu.contains(e.target)){
                menu.style.display="none";
            }
        });
    }

    // =========================
    // 6️⃣ Charger traductions
    // =========================
    const navToggle = document.querySelector(".nav-toggle");
    const navigation = document.getElementById("site-navigation");
    if (navToggle && navigation) {
        const close = () => {
            navigation.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
        };
        navToggle.addEventListener("click", () => {
            const open = navigation.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(open));
        });
        document.addEventListener("click", event => {
            if (!navigation.contains(event.target) && !navToggle.contains(event.target)) close();
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") close();
        });
    }
    loadTranslations(page,currentLang);
});


// ==================================
// 🔹 CHARGEMENT JSON
// ==================================
async function loadTranslations(page, lang) {

    async function loadJson(path) {
        try {
            const response = await fetch(path);
            return response.ok ? await response.json() : null;
        } catch {
            return null;
        }
    }

    const pageData = page === "bible" ? {} :
        await loadJson(`lang/${page}/${lang}.json`) ||
        await loadJson(`lang/${page}/fr.json`) || {};
    const navData = await loadJson(`lang/nav/${lang}.json`) ||
        await loadJson("lang/nav/fr.json") || {};
    const bibleLabels = {af:"Bybel",ar:"الكتاب المقدس",bg:"Библия",ch:"Biblia",cs:"Bible",da:"Bibel",de:"Bibel",en:"Bible",es:"Biblia",eu:"Biblia",fi:"Raamattu",fr:"Bible",gd:"Bìoball",he:"תנ״ך",hr:"Biblija",ht:"Bib la",hu:"Biblia",it:"Bibbia",ko:"성경",la:"Biblia",lv:"Bībele",mi:"Paipera",no:"Bibel",pl:"Biblia",pt:"Bíblia",ro:"Biblia",ru:"Библия",sq:"Bibla",sv:"Bibel",sw:"Biblia",th:"พระคัมภีร์",tl:"Bibliya",tr:"Kutsal Kitap",vi:"Kinh Thánh",zh:"圣经"};
    const translations = {...pageData, nav: {...navData,bible:bibleLabels[lang] || "Bible"}};

    window.currentLang = lang;

    if(!window.langData){
        window.langData = {};
    }

    window.langData[lang] = translations;


    // Appliquer
    applyTranslations(translations);
}


// ==================================
// 🔹 APPLICATION TEXTE
// ==================================
function applyTranslations(translations) {

    // 🔹 Sauvegarde globale
    window.currentTranslations = translations;


    // Ton code existant (ne supprime rien)
    document.querySelectorAll("[data-i18n]").forEach(el => {

        const key = el.getAttribute("data-i18n");
        const value = key.split(".").reduce(
            (obj, k) => obj && obj[k],
            translations
        );

        if(value){
            el.textContent = value;
        }

    });
}

