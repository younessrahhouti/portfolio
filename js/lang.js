/* =========================================================
   LANGUAGES - English / French
   ---------------------------------------------------------
   How it works:
   1. In the HTML, every text to translate has a "data-i18n"
      attribute with a name, for example:
        <a href="work.html" data-i18n="nav.work">Work</a>
   2. Below, each language has a list of all these names
      with the text to show.
   3. setLanguage("fr") replaces every text with the French one.

   To change a translation: edit the text below.
   To translate a new text: add data-i18n="a.name" in the HTML,
   then add "a.name" in BOTH lists below.
   ========================================================= */

const translations = {

  /* ---------------- ENGLISH ---------------- */
  en: {
    // page titles (browser tab)
    "title.home": "Youness Rahhouti | Home",
    "title.work": "Youness Rahhouti | Work",
    "title.about": "Youness Rahhouti | About",
    "title.contact": "Youness Rahhouti | Contact",

    // header + menu
    "topbar.job": "Video editor &amp; graphic designer",
    "topbar.age": "21 years old",
    "nav.home": "Home",
    "nav.work": "Work",
    "nav.about": "About",
    "nav.contact": "Contact",

    // home page
    "home.intro": "Youness Rahhouti is a creative video editor and graphic designer who brings stories to life through powerful visuals, dynamic editing, and thoughtful design. He turns ideas into captivating visual experiences.",
    "home.button": "Learn more",

    // work page
    "work.videos": "Videos",
    "work.slides4": "4 slides",
    "work.frontBack": "Front / Back",
    "work.itz": "ITZ – Motivation series",
    "work.jersey": "Bouknadel jersey",
    "work.hoodie": "Hoodie Berserk",
    "work.card": "Business card – GetFit DarkyStore",

    // about page
    "about.title": "Youness Rahhouti is a passionate video editor and graphic designer specializing in visual storytelling, creative video editing, motion graphics, and digital design.",
    "about.p1": "I'm a 21-year-old Moroccan creative currently based in France, pursuing my studies in Multimedia and Internet Technologies (BUT MMI).",
    "about.p2": "My passion for visual creativity began with video editing, where I discovered the power of transforming simple footage into engaging stories. Over time, I expanded my skills into graphic design, combining creativity, storytelling, and technical expertise to produce impactful digital content.",
    "about.p3": "Throughout my journey, I've worked on various personal, academic, and professional projects, including promotional videos, social media content, visual identities, and digital communication campaigns.",
    "about.p4": "I've gained practical experience through my internship at Seomaniak, where I contributed to video editing, web design, and visual content creation. I've also collaborated on communication projects such as Union Cycliste Le Puy-en-Velay (UCPV), contributing to promotional video production, graphic design, and social media communication.",
    "about.p5": "Today, I'm continuously developing my creative skills, exploring new editing techniques and design trends, and looking for opportunities to collaborate on exciting projects.",

    // contact page
    "contact.banner": "Enough scrolling.<br>Let's make something<br>amazing together.",
    "contact.info": "For creative collaborations,<br>freelance projects,<br>or just to say hello,<br>reach out at:<br><a href=\"mailto:rahhoutiyouness@gmail.com\">rahhoutiyouness@gmail.com</a>",
    "contact.drop": "Or drop me a message using the form below.",
    "contact.formTitle": "Contact",
    "contact.firstName": "First name",
    "contact.lastName": "Last name",
    "contact.email": "Email *",
    "contact.message": "Write a message *",
    "contact.submit": "Submit",
    // used by js/contact.js
    "contact.sending": "Sending...",
    "contact.success": "Message sent! I'll get back to you soon.",
    "contact.error": "Oops, something went wrong: ",
    "contact.offline": "The message could not be sent. Please email me directly."
  },

  /* ---------------- FRANÇAIS ---------------- */
  fr: {
    "title.home": "Youness Rahhouti | Accueil",
    "title.work": "Youness Rahhouti | Projets",
    "title.about": "Youness Rahhouti | À propos",
    "title.contact": "Youness Rahhouti | Contact",

    "topbar.job": "Monteur vidéo &amp; graphiste",
    "topbar.age": "21 ans",
    "nav.home": "Accueil",
    "nav.work": "Projets",
    "nav.about": "À propos",
    "nav.contact": "Contact",

    "home.intro": "Youness Rahhouti est un monteur vidéo et graphiste créatif qui donne vie aux histoires grâce à des visuels percutants, un montage dynamique et un design réfléchi. Il transforme les idées en expériences visuelles captivantes.",
    "home.button": "En savoir plus",

    "work.videos": "Vidéos",
    "work.slides4": "4 diapos",
    "work.frontBack": "Devant / Dos",
    "work.itz": "ITZ – Série motivation",
    "work.jersey": "Maillot Bouknadel",
    "work.hoodie": "Sweat à capuche Berserk",
    "work.card": "Carte de visite – GetFit DarkyStore",

    "about.title": "Youness Rahhouti est un monteur vidéo et graphiste passionné, spécialisé dans la narration visuelle, le montage vidéo créatif, le motion design et le design digital.",
    "about.p1": "J'ai 21 ans, je suis un créatif marocain installé en France, où je poursuis mes études en Métiers du Multimédia et de l'Internet (BUT MMI).",
    "about.p2": "Ma passion pour la création visuelle a commencé avec le montage vidéo, où j'ai découvert le pouvoir de transformer de simples images en histoires captivantes. Avec le temps, j'ai élargi mes compétences au graphisme, en alliant créativité, storytelling et expertise technique pour créer des contenus digitaux percutants.",
    "about.p3": "Tout au long de mon parcours, j'ai travaillé sur divers projets personnels, académiques et professionnels : vidéos promotionnelles, contenus pour les réseaux sociaux, identités visuelles et campagnes de communication digitale.",
    "about.p4": "J'ai acquis une expérience concrète lors de mon stage chez Seomaniak, où j'ai participé au montage vidéo, au web design et à la création de contenus visuels. J'ai aussi collaboré à des projets de communication comme l'Union Cycliste Le Puy-en-Velay (UCPV), en contribuant à la production de vidéos promotionnelles, au graphisme et à la communication sur les réseaux sociaux.",
    "about.p5": "Aujourd'hui, je continue de développer mes compétences créatives, d'explorer de nouvelles techniques de montage et tendances design, et je recherche des opportunités pour collaborer sur des projets passionnants.",

    "contact.banner": "Assez scrollé.<br>Créons ensemble<br>quelque chose d'incroyable.",
    "contact.info": "Pour des collaborations créatives,<br>des projets freelance,<br>ou simplement pour dire bonjour,<br>écrivez-moi à :<br><a href=\"mailto:rahhoutiyouness@gmail.com\">rahhoutiyouness@gmail.com</a>",
    "contact.drop": "Ou laissez-moi un message avec le formulaire.",
    "contact.formTitle": "Contact",
    "contact.firstName": "Prénom",
    "contact.lastName": "Nom",
    "contact.email": "Email *",
    "contact.message": "Votre message *",
    "contact.submit": "Envoyer",
    "contact.sending": "Envoi...",
    "contact.success": "Message envoyé ! Je vous réponds très vite.",
    "contact.error": "Oups, une erreur est survenue : ",
    "contact.offline": "Le message n'a pas pu être envoyé. Écrivez-moi directement par email."
  }
};


// The language currently shown ("en" or "fr")
let currentLanguage = "en";

/* ---------- Get one translated text (used by js/contact.js) ---------- */
function t(key) {
  return translations[currentLanguage][key];
}

/* ---------- Change the language of the whole page ---------- */
function setLanguage(lang) {
  currentLanguage = lang;

  // 1. replace every text that has a data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.getAttribute("data-i18n");
    element.innerHTML = translations[lang][key];
  });

  // 2. tell the browser which language the page is in
  document.documentElement.lang = lang;

  // 3. highlight the button of the chosen language
  document.querySelectorAll(".lang-btn").forEach(function (button) {
    if (button.getAttribute("data-lang") === lang) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });

  // 4. remember the choice, so the next page opens in the same language
  localStorage.setItem("language", lang);
}

/* ---------- When the page opens: use the saved language ----------
   (English if the visitor never chose one) */
setLanguage(localStorage.getItem("language") || "en");
