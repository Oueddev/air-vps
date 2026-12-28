/* ==========================================================================
   AIR-VPS — interactions, mouvement et correcteur typographique
   ========================================================================== */
(function () {
  "use strict";

  var WA = "22670206265";
  function waLink(text) {
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  }

  /* ---------- 1. Fiches services (contenu repris du site d'origine) ---------- */
  var SERVICES = {
    famille: {
      img: "img/famille.jpg?v=5",
      title: "Enquête familiale",
      intro: "Nos enquêtes familiales sont menées avec rigueur et discrétion pour vous fournir les preuves nécessaires à la défense de vos droits. Que ce soit dans le cadre d'une procédure de divorce, de garde d'enfant ou de révision de pension alimentaire, notre équipe d'enquêteurs privés agréés vous accompagne du début à la fin de votre procédure. Conformément à l'article 9 du Code de procédure civile, « il incombe à chaque partie de prouver, conformément à la loi, les faits nécessaires au succès de sa prétention ».",
      sub: "Ce que nous prenons en charge",
      items: ["Constat d'adultère / Infidélité", "Vie en communauté", "Révision de pension alimentaire", "Révision de prestation compensatoire", "Organisation d'insolvabilité", "Garde des enfants", "Carences éducatives", "Contrôle des fréquentations", "Recherche de personne"]
    },
    civile: {
      img: "img/civile.jpg?v=5",
      title: "Enquête civile",
      intro: "Notre service d'enquête civile vous accompagne dans la recherche d'informations fiables, précises et confidentielles pour résoudre vos litiges civils et faire valoir vos droits. Que ce soit pour des affaires de voisinage, des différends familiaux, des vérifications de moralité ou des litiges fonciers, notre équipe vous fournit des rapports détaillés et exploitables devant les juridictions compétentes.",
      sub: "Nos domaines d'intervention",
      items: ["Conflits de voisinage", "Affaires familiales", "Enquête de moralité", "Litiges fonciers", "Collecte d'informations : entretiens, observations, documents", "Analyse juridique des éléments exploitables", "Rapport final structuré"]
    },
    entreprise: {
      img: "img/entreprise.jpg?v=5",
      title: "Enquête d'entreprise",
      intro: "Nos investigations recoupent les diverses méthodologies utilisées par les Agents de Recherches Privées (ARP) ainsi qu'en intelligence économique (IE) : enquête terrain et surveillance, veille, enquêtes financières et commerciales. Nous maîtrisons l'ensemble de la chaîne du renseignement pour répondre efficacement à vos attentes et protéger votre entreprise contre toute atteinte à sa sûreté.",
      sub: "Ce que nous prenons en charge",
      items: ["Vol de fichiers clients", "Vol et fraudes internes", "Débauchage de salariés", "Non-respect de clauses contractuelles", "Dénigrement concurrentiel", "Contrôle d'activité du personnel"]
    },
    assurance: {
      img: "img/assurance.jpg?v=5",
      title: "Enquête pour les assurances",
      intro: "L'Agence privée d'Investigation et de Recherche – Vigie Protect SARL (AIR-VPS) fournit une assistance précieuse aux sociétés d'assurance dans la vérification des déclarations des assurés et dans l'identification des fraudes. Grâce à des enquêtes de terrain rigoureuses et à une analyse minutieuse des documents, nous garantissons des informations précises, contribuant ainsi à l'équité du système d'assurance et à la réduction des pertes financières liées aux fraudes.",
      sub: "Ce que nous prenons en charge",
      items: ["Vérification d'un sinistre", "Recherche de fraudes à l'assurance", "Contrôle des factures produites pour indemnisation", "Enquêtes de terrain rigoureuses", "Analyse des documents d'assurance"]
    },
    finance: {
      img: "img/finance.jpg?v=5",
      title: "Enquête financière",
      intro: "Nos enquêtes financières permettent de répertorier les actifs et les états financiers d'un individu ou d'une société, au Burkina Faso comme à l'étranger. Dans un monde où l'incertitude économique est croissante, disposer d'informations financières fiables sur un client, un concurrent, un fournisseur ou un associé est une nécessité stratégique.",
      sub: "Ce que nous prenons en charge",
      items: ["Recherche d'actifs", "Recherche d'éléments financiers", "Recherche de patrimoine", "Recherche de débiteurs", "Analyse ciblée à partir de bases spécialisées", "Interventions nationales et internationales"]
    },
    cyber: {
      img: "img/cyber.jpg?v=5",
      title: "Investigations cybernétiques",
      intro: "Les Nouvelles Technologies de l'Information et de la Communication ont facilité les échanges d'informations et la digitalisation des processus, mais elles ont également exposé les entreprises à des menaces invisibles et complexes à maîtriser. Face à cette vulnérabilité, le pôle « cyber-investigations » de AIR-VPS met à votre disposition des services techniques avancés pour vous aider à surmonter ces défis sécuritaires.",
      sub: "Ce que nous prenons en charge",
      items: ["Cyberharcèlement", "Diffamation sur Internet", "Contrefaçons", "Désinformation numérique", "Pré-embauche de salarié ou partenaire", "Recueil de preuves numériques", "Audit de sécurité et mesures de protection"]
    },
    renseignement: {
      img: "img/renseignement.jpg?v=5",
      title: "Renseignements commerciaux",
      intro: "Dans un contexte économique tendu, savoir permet d'éviter les déconvenues et d'anticiper les risques potentiels. Le chef d'entreprise doit connaître son environnement et les acteurs avec lesquels il collabore. Le renseignement commercial se définit comme la recherche et l'interprétation systématique de l'information ouverte et confidentielle afin de décrypter les intentions des acteurs et de connaître leurs capacités.",
      sub: "Ce que nous prenons en charge",
      items: ["Gestion du risque client et fournisseur", "Analyse financière", "Analyse de l'activité réelle", "Analyse des produits et du marketing concurrents", "Pratiques commerciales", "Client mystère"]
    },
    audit: {
      img: "img/audit.jpg?v=5",
      title: "Audits",
      intro: "Notre service d'audit vise à évaluer la conformité, l'efficacité et la performance de vos processus internes. Grâce à une équipe d'experts, nous identifions les points d'amélioration et vous accompagnons dans la mise en œuvre de solutions durables. Que ce soit pour un audit financier, organisationnel ou de sécurité informatique, notre approche rigoureuse garantit des résultats fiables et exploitables.",
      sub: "Ce que nous prenons en charge",
      items: ["Audit financier", "Audit organisationnel", "Audit de sécurité", "Audit des risques", "Analyse des processus internes", "Rapport clair avec un plan d'actions"]
    }
  };

  /* ---------- 2. Correcteur typographique français ---------- */
  /* Normalise apostrophes, espaces insécables et doubles espaces dans les textes visibles. */
  function frenchFix(text) {
    var t = text;
    t = t.replace(/\s+/g, " ");
    t = t.replace(/(\S)'(?=[A-Za-zÀ-ÿŒœ])/g, "$1’");
    t = t.replace(/ ?([;:!?%»])/g, "\u00A0$1");
    t = t.replace(/« ?/g, "«\u00A0");
    t = t.replace(/ ?([,.])(?= |$)/g, "$1");
    t = t.replace(/\u00A0\u00A0+/g, "\u00A0");
    return t;
  }
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, CODE: 1, PRE: 1 };
  function fixTree(root) {
    if (!root || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT;
        if (!n.nodeValue || !/[À-ÿa-z]/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var fixed = frenchFix(node.nodeValue);
      if (fixed !== node.nodeValue) node.nodeValue = fixed;
    });
  }

  /* ---------- 3. Révélation au défilement ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 4. Compteurs animés (jamais à zéro) ---------- */
  function initCounters() {
    var nodes = document.querySelectorAll("[data-count]");
    if (!nodes.length) return;
    function run(el) {
      var target = parseFloat(el.getAttribute("data-count")) || 0;
      var prefix = el.getAttribute("data-prefix") || "";
      var suffix = el.getAttribute("data-suffix") || "";
      if (!target) return;
      var start = Math.round(target * 0.6);
      var t0 = null;
      function frame(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / 1400);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = Math.max(start, Math.round(start + (target - start) * eased));
        el.textContent = prefix + val + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    nodes.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 5. En-tête, menu mobile, retour en haut ---------- */
  function initChrome() {
    var header = document.getElementById("siteHeader");
    var burger = document.getElementById("burger");
    var nav = document.getElementById("nav");
    var toTop = document.getElementById("toTop");
    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-stuck", y > 40);
      if (toTop) toTop.classList.toggle("show", y > 700);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (burger && nav) {
      burger.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        burger.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      });
      nav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          nav.classList.remove("open"); burger.classList.remove("open");
          burger.setAttribute("aria-expanded", "false");
        });
      });
    }
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ---------- 6. Modale de service ---------- */
  function initModal() {
    var modal = document.getElementById("modal");
    if (!modal) return;
    var img = document.getElementById("modalImg");
    var title = document.getElementById("modalTitle");
    var intro = document.getElementById("modalIntro");
    var sub = document.getElementById("modalSub");
    var list = document.getElementById("modalList");
    var wa = document.getElementById("modalWa");
    var lastFocus = null;

    function open(key) {
      var d = SERVICES[key];
      if (!d) return;
      lastFocus = document.activeElement;
      img.src = d.img; img.alt = d.title;
      title.textContent = d.title;
      intro.textContent = d.intro;
      sub.textContent = d.sub;
      list.innerHTML = "";
      d.items.forEach(function (item, i) {
        var li = document.createElement("li");
        var b = document.createElement("b");
        b.textContent = ("0" + (i + 1)).slice(-2);
        li.appendChild(b);
        li.appendChild(document.createTextNode(frenchFix(item)));
        list.appendChild(li);
      });
      wa.href = waLink("Bonjour AIR-VPS, je souhaite un devis pour : " + d.title + ".");
      modal.classList.add("open");
      document.body.classList.add("modal-open");
      modal.querySelector(".modal__close").focus();
    }
    function close() {
      modal.classList.remove("open");
      document.body.classList.remove("modal-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    document.querySelectorAll("[data-service]").forEach(function (btn) {
      btn.addEventListener("click", function () { open(btn.getAttribute("data-service")); });
    });
    modal.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("open")) close();
    });
  }

  /* ---------- 7. Formulaire : WhatsApp ou e-mail ---------- */
  function initForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    function message() {
      var nom = (form.nom.value || "").trim() || "—";
      var tel = (form.tel.value || "").trim() || "—";
      var service = form.service.value || "—";
      var msg = (form.msg.value || "").trim() || "—";
      return "Bonjour AIR-VPS,%0A" +
        "Nom : " + nom + "%0A" +
        "Téléphone : " + tel + "%0A" +
        "Objet : " + service + "%0A" +
        "Message : " + msg;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.nom.value.trim() || !form.msg.value.trim()) {
        form.reportValidity();
        return;
      }
      var plain = message().replace(/%0A/g, "\n");
      window.open(waLink(plain), "_blank", "noopener");
    });
    var mail = document.getElementById("byMail");
    if (mail) mail.addEventListener("click", function () {
      var plain = message().replace(/%0A/g, "\n");
      window.location.href = "mailto:contact@air-vps.com?subject=" + encodeURIComponent("Demande d'investigation — " + (form.service.value || "")) + "&body=" + encodeURIComponent(plain);
    });
  }

  /* ---------- 8. Photo du président : agrandissement au clic ---------- */
  function initPresidentLightbox() {
    var btn = document.getElementById("presidentZoom");
    if (!btn) return;
    var box = document.createElement("div");
    box.className = "president-lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Photo de Monsieur le Président Gompiga Cyprien OUEDRAOGO");
    box.innerHTML = '<button type="button" class="president-lightbox__close" aria-label="Fermer">✕</button><img src="img/president.jpg?v=6" alt="Monsieur le Président Gompiga Cyprien OUEDRAOGO à son bureau"><div class="president-lightbox__cap">Monsieur le Président Gompiga Cyprien OUEDRAOGO</div>';
    document.body.appendChild(box);
    function open() { box.classList.add("open"); document.body.classList.add("modal-open"); box.querySelector("button").focus(); }
    function close() { box.classList.remove("open"); document.body.classList.remove("modal-open"); btn.focus(); }
    btn.addEventListener("click", open);
    box.addEventListener("click", function (e) { if (e.target === box || e.target.closest(".president-lightbox__close")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("open")) close(); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initCounters();
    initChrome();
    initModal();
    initForm();
    initPresidentLightbox();
    fixTree(document.body);
  });
})();
