/* =========================================================================
   step2part – zentrale Layout-Bausteine
   Einzige Datenquelle für Header, Mega-Menü, Footer und Sprachumschalter.
   Jede Seite lädt nur diese Datei; Header/Footer werden injiziert.
   ========================================================================= */
(function () {
  "use strict";

  // Bei direktem Öffnen liegt der Sprachpfad unterhalb des lokalen Projektordners.
  var localRoot = location.protocol === "file:" ? new URL("../", document.currentScript.src).pathname : "";
  var path = location.pathname.replace(/\\/g, "/");
  if (localRoot && path.startsWith(localRoot)) path = "/" + path.slice(localRoot.length);
  var isEN = path.startsWith("/en/");
  var lang = isEN ? "en" : "de";
  var file = path.slice(isEN ? 4 : 1).replace(/(^|\/)index\.html$/, "$1");
  var assetBase = isEN ? "../" : "";
  var homeHref = "./";

  // Nested pages resolve relative navigation through their locale-root base element.
  function pageHref(href) { return href; }

  // ---- Sitemap (einzige Quelle) ----------------------------------------
  // Jede Gruppe = ein Mega-Menü. items: [href, {de,en} label, {de,en} desc]
  var NAV = [
    {
      id: "zerspanung",
      label: { de: "Leistungen", en: "Services" },
      title: { de: "CNC-Zerspanung", en: "CNC Machining" },
      items: [
        ["leistungen/",           {de:"Leistungsübersicht",en:"Services overview"},{de:"Verfahren und Fertigungsarten",en:"Machining processes and production types"}],
        ["zerspanung.html",       {de:"CNC-Zerspanung",   en:"CNC machining"},   {de:"Lohnfertigung nach Zeichnung",en:"Contract machining to drawing"}],
        ["cnc-fraesen.html",      {de:"CNC-Fräsen",       en:"CNC Milling"},     {de:"3- und 5-Achs-Fräsen",         en:"3- and 5-axis milling"}],
        ["cnc-drehen.html",       {de:"CNC-Drehen",       en:"CNC Turning"},     {de:"Drehteile nach Zeichnung",     en:"Turned parts to drawing"}],
        ["weitere-verfahren.html",{de:"Weitere Verfahren",en:"More Processes"},  {de:"Bohren, Schleifen, Erodieren", en:"Drilling, grinding, EDM"}],
        ["materialien.html",      {de:"Werkstoffe",       en:"Materials"},       {de:"Werkstoffauswahl für CNC-Teile",en:"Material selection for machined parts"}],
        ["qualitaet.html",        {de:"Qualität & Messtechnik", en:"Quality & Metrology"}, {de:"Prüfplanung und Dokumentation", en:"Inspection planning and reports"}],
        ["prototypen-serie.html", {de:"Prototyp bis Serie",en:"Prototype to Series"},{de:"Einzelteil & Serie",       en:"One-off & series"}]
      ]
    },
    {
      id: "maschinenpark",
      label: { de: "Maschinenpark", en: "Machine Park" },
      direct: "maschinenpark/"
    },
    {
      id: "automatisierung",
      label: { de: "Technologien", en: "Technology" },
      title: { de: "Digitale Fertigung", en: "Digital manufacturing" },
      items: [
        ["technologien/",          {de:"Technologieübersicht",en:"Technology overview"},{de:"CAD/CAM, Robotik und Software",en:"CAD/CAM, robotics and software"}],
        ["automatisierung.html",   {de:"Automatisierung",en:"Automation"},     {de:"Maschinenbeschickung und Prozesse",en:"Machine tending and processes"}],
        ["roboterzellen.html",     {de:"Roboterzellen",   en:"Robot Cells"},    {de:"KUKA KR210 Ultra",            en:"KUKA KR210 Ultra"}],
        ["step2calc/",             {de:"step2calc",       en:"step2calc"},      {de:"Digitale Bauteilkalkulation", en:"Digital CNC cost estimation"}],
        ["digitalisierung.html",  {de:"Digitalisierung", en:"Digital workflow"},{de:"Daten in der Fertigung",    en:"Manufacturing data"}],
        ["steuerungstechnik.html", {de:"Steuerung & SPS", en:"Control & PLC"},  {de:"Siemens, Beckhoff, OPC UA",   en:"Siemens, Beckhoff, OPC UA"}],
        ["vision-sensorik.html",   {de:"Vision & Sensorik",en:"Vision & Sensors"},{de:"Kamera & Inline-Prüfung",   en:"Camera & inline check"}]
      ]
    },
    {
      id: "luftfahrt",
      label: { de: "Branchen", en: "Industries" },
      title: { de: "Industrielle Anwendungen", en: "Industrial applications" },
      items: [
        ["branchen/",                 {de:"Branchenübersicht",en:"Industry overview"},{de:"Anforderungen je Anwendung",en:"Requirements by application"}],
        ["luftfahrt.html",            {de:"Luftfahrt",     en:"Aerospace"},      {de:"Bauteile & Prozesse",         en:"Parts & processes"}],
        ["luftfahrt-inspektion.html", {de:"Inspektion & KI",en:"Inspection & AI"},{de:"Fehlererkennung in CATIA",   en:"Defect detection in CATIA"}]
      ]
    },
    {
      id: "wissen",
      label: { de: "Wissen", en: "Guidance" },
      direct: "wissen/"
    },
    {
      id: "company",
      label: { de: "Unternehmen", en: "Company" },
      title: { de: "step2part", en: "step2part" },
      items: [
        ["ueber-uns.html", {de:"Über uns",     en:"About us"},   {de:"Wer wir sind",             en:"Who we are"}],
        ["prozess.html",   {de:"Unser Prozess",en:"Our Process"},{de:"Vom 3D-Modell zum Bauteil",en:"From CAD to part"}],
        ["team.html",      {de:"Team",         en:"Team"},       {de:"Menschen & Kompetenzen",   en:"People & skills"}],
        ["karriere.html",  {de:"Karriere",     en:"Careers"},    {de:"Offene Stellen",           en:"Open positions"}],
        ["projekte.html",  {de:"Projekte",     en:"Projects"},   {de:"Referenzen & Cases",       en:"References & cases"}],
        ["standort.html",  {de:"Standort",     en:"Location"},   {de:"Anfahrt & Kontaktdaten",   en:"Directions & details"}]
      ]
    }
  ];

  var T = {
    de: {
      quote: "Bauteil anfragen", menu: "Menü",
      footerAbout: "Die step2part GmbH verbindet CNC-Zerspanung, Automatisierung, Luftfahrt und digitale Prozesse – von der ersten Idee bis zum montagefertigen Bauteil.",
      colServices: "Leistungen", colCompany: "Unternehmen", colContact: "Kontakt",
      holdingLabel: "STEP2 Industries Unternehmensgruppe", holdingUrl: "https://step2industries.de/unternehmensgruppe/",
      groupLabel: "Software und Oberflächentechnik",
      groupKicker: "Software und Oberflächentechnik",
      impressum: "Impressum", datenschutz: "Datenschutz", agb: "Vertragsinformationen",
      rights: "Alle Rechte vorbehalten.", location: "Standort & Anfahrt", email: "E-Mail schreiben",
      home: "step2part GmbH – Startseite", nav: "Hauptnavigation"
    },
    en: {
      quote: "Request a quote", menu: "Menu",
      footerAbout: "step2part GmbH combines CNC machining, automation, aerospace and digital processes – from first idea to assembly-ready part.",
      colServices: "Services", colCompany: "Company", colContact: "Contact",
      holdingLabel: "STEP2 Industries Group", holdingUrl: "https://step2industries.de/en/group/",
      groupLabel: "Software and surface technology",
      groupKicker: "Software and surface technology",
      impressum: "Legal notice", datenschutz: "Privacy", agb: "Contract information",
      rights: "All rights reserved.", location: "Location & directions", email: "Write email",
      home: "step2part GmbH – Home", nav: "Main navigation"
    }
  }[lang];

  function labelMarkup(text){
    return String(text).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+/gu, '<span class="keep-word">$&</span>');
  }

  function logoMarkup(modifier) {
    var extraClass = modifier ? " " + modifier : "";
    return '<a class="logo'+extraClass+'" href="'+homeHref+'" aria-label="'+T.home+'">'
      + '<img src="'+assetBase+'assets/brand/step2part-logo.png" width="410" height="123" alt="">'
      + '</a>';
  }

  // ---- HEADER -----------------------------------------------------------
  function buildMega(group){
    var megaId = "mega-" + group.id;
    var rows = group.items.map(function(it){
      var active = it[0] === file ? " aria-current=\"page\"" : "";
      return '<a href="'+pageHref(it[0])+'"'+active+'>'+labelMarkup(it[1][lang])+'<small>'+labelMarkup(it[2][lang])+'</small></a>';
    }).join("");
    return '<li class="has-mega" data-group="'+group.id+'">'
      + '<a class="nav-link" href="'+pageHref(group.items[0][0])+'" aria-controls="'+megaId+'" aria-expanded="false">'+labelMarkup(group.label[lang])+'<i class="chev" aria-hidden="true"></i></a>'
      + '<div class="mega" id="'+megaId+'"><div class="mega-grid"><span class="mega-title">'+labelMarkup(group.title[lang])+'</span>'+rows+'</div></div>'
      + '</li>';
  }

  function buildNav(group){
    if (!group.direct) return buildMega(group);
    var active = file.startsWith(group.direct) ? " active" : "";
    var current = file === group.direct ? " aria-current=\"page\"" : "";
    return '<li data-group="'+group.id+'"><a class="nav-link'+active+'" href="'+pageHref(group.direct)+'"'+current+'>'+labelMarkup(group.label[lang])+'</a></li>';
  }

  var enHref = (isEN ? "./" : "en/") + file;
  var deHref = (isEN ? "../" : "./") + file;

  var header =
    '<div class="container header-inner">'
    + logoMarkup("logo--header")
    + '<button class="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="'+T.menu+'"><span></span></button>'
    + '<nav id="main-nav" class="main-nav" aria-label="'+T.nav+'">'
    +   '<div class="mobile-nav-brand">'+logoMarkup("logo--menu")+'</div>'
    +   '<ul>' + NAV.map(buildNav).join("") + '</ul>'
    +   '<div class="header-actions">'
    +     '<div class="lang-switch">'
    +       '<a href="'+deHref+'" hreflang="de" lang="de" class="'+(!isEN?"active":"")+'"'+(!isEN?' aria-current="page"':'')+'>DE</a>'
    +       '<a href="'+enHref+'" hreflang="en" lang="en" class="'+(isEN?"active":"")+'"'+(isEN?' aria-current="page"':'')+'>EN</a>'
    +     '</div>'
    +     '<a class="btn btn-sm" href="'+pageHref("kontakt.html#anfrageformular")+'">'+T.quote+'</a>'
    +   '</div>'
    + '</nav>'
    + '</div>';

  var headerEl = document.getElementById("site-header") || (function(){
    var h = document.createElement("header"); document.body.insertBefore(h, document.body.firstChild); return h;
  })();
  headerEl.className = "site-header";
  headerEl.innerHTML = header;

  var mainEl = document.querySelector("main");
  if (mainEl) {
    if (!mainEl.id) mainEl.id = "main-content";
    var skipLink = document.createElement("a");
    skipLink.className = "skip-link";
    skipLink.href = new URL("#" + mainEl.id, location.href).href;
    skipLink.textContent = lang === "en" ? "Skip to content" : "Zum Inhalt springen";
    document.body.insertBefore(skipLink, headerEl);
  }

  // ---- FOOTER -----------------------------------------------------------
  function footerLinks(groupId){
    var g = NAV.filter(function(x){return x.id===groupId;})[0];
    return g.items.map(function(it){ return '<li><a href="'+pageHref(it[0])+'">'+labelMarkup(it[1][lang])+'</a></li>'; }).join("");
  }
  var footer =
    '<div class="container">'
    + '<div class="footer-top">'
    +   '<div class="footer-brand">'
    +     logoMarkup("logo--footer")
    +     '<p>'+labelMarkup(T.footerAbout)+'</p>'
    +     '<div class="footer-social" style="margin-top:18px">'
    +       '<a href="mailto:office@step2part.de" aria-label="'+T.email+'">@</a>'
    +     '</div>'
    +   '</div>'
    +   '<div class="footer-col"><h2>'+T.colServices+'</h2><ul>'
    +     '<li><a href="'+pageHref("leistungen/")+'">'+ T.colServices +'</a></li>'
    +     '<li><a href="'+pageHref("automatisierung.html")+'">'+ (lang==="de"?"Automatisierung":"Automation") +'</a></li>'
    +     '<li><a href="'+pageHref("luftfahrt.html")+'">'+ (lang==="de"?"Luftfahrt":"Aerospace") +'</a></li>'
    +     '<li><a href="'+pageHref("digitalisierung.html")+'">'+ (lang==="de"?"Digitalisierung":"Digital & AI") +'</a></li>'
    +     '<li><a href="'+pageHref("maschinenpark/")+'">'+ (lang==="de"?"Maschinenpark":"Machine park") +'</a></li>'
    +   '</ul></div>'
    +   '<div class="footer-col"><h2>'+T.colCompany+'</h2><ul><li><a href="'+T.holdingUrl+'">'+T.holdingLabel+'</a></li>'+footerLinks("company")+'</ul></div>'
    +   '<div class="footer-col" data-footer-contact><h2>'+T.colContact+'</h2><ul>'
    +     '<li><a href="'+pageHref("standort.html")+'">'+T.location+'</a></li>'
    +     '<li><a href="mailto:office@step2part.de">office@step2part.de</a></li>'
    +     '<li><a href="'+pageHref("kontakt.html")+'">'+T.quote+'</a></li>'
    +   '</ul></div>'
    + '</div>'
    + '<div class="footer-group" role="group" aria-label="'+T.groupLabel+'">'
    +   '<span>'+T.groupKicker+'</span>'
    +   '<div class="footer-group-links">'
    +     '<a href="'+pageHref("step2calc/")+'">step2calc<small>'+ (lang==="de"?"CNC-Kalkulationssoftware":"CNC cost estimation software") +'</small></a>'
    +     '<a href="https://step2elox.de/" rel="noopener">step2elox<small>'+ (lang==="de"?"Oberflächentechnik":"Surface technology") +'</small></a>'
    +   '</div>'
    + '</div>'
    + '<div class="footer-bottom">'
    +   '<span>© step2part GmbH · '+T.rights+'</span>'
    +   '<nav><a href="'+pageHref("impressum.html")+'">'+T.impressum+'</a><a href="'+pageHref("datenschutz.html")+'">'+T.datenschutz+'</a><a href="'+pageHref("agb.html")+'">'+T.agb+'</a></nav>'
    + '</div>'
    + '</div>';

  var footerEl = document.getElementById("site-footer") || (function(){
    var f = document.createElement("footer"); document.body.appendChild(f); return f;
  })();
  var address = footerEl.querySelector("[data-company-address]");
  footerEl.className = "site-footer";
  footerEl.innerHTML = footer;
  if (address) footerEl.querySelector("[data-footer-contact]").appendChild(address);

  if (localRoot) {
    // HTTP serves index.html for directory URLs; file URLs need the explicit filename.
    document.querySelectorAll("a[href]").forEach(function (link) {
      if (!link.href.startsWith("file:")) return;
      var target = new URL(link.href);
      if (target.pathname.startsWith(localRoot) && target.pathname.endsWith("/")) {
        target.pathname += "index.html";
        link.href = target.href;
      }
    });
  }

  // ---- Active-Link markieren -------------------------------------------
  NAV.forEach(function(g){
    var isActive = g.direct ? file.startsWith(g.direct) : g.items.some(function(it){ return it[0] === file; });
    if (isActive){
      var li = headerEl.querySelector('[data-group="'+g.id+'"] .nav-link');
      if (li) li.classList.add("active");
    }
  });

  // ---- Interaktion: Mobile-Toggle, Mega-Accordion, Scroll-Shadow --------
  var toggle = headerEl.querySelector(".nav-toggle");
  var nav = headerEl.querySelector(".main-nav");
  function setNavOpen(open, returnFocus) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (mainEl && "inert" in mainEl) mainEl.inert = open;
    if (footerEl && "inert" in footerEl) footerEl.inert = open;
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", function(){
    var open = !nav.classList.contains("open");
    setNavOpen(open, false);
    if (open) {
      var firstLink = nav.querySelector("a");
      if (firstLink) firstLink.focus();
    }
  });

  // Auf Mobile: Mega-Menü als Akkordeon
  headerEl.querySelectorAll(".has-mega > .nav-link").forEach(function(link){
    var group = link.parentElement;
    function openDesktop() {
      if (window.matchMedia("(min-width:1024px)").matches) {
        group.classList.remove("is-dismissed");
        link.setAttribute("aria-expanded", "true");
      }
    }
    group.addEventListener("mouseenter", openDesktop);
    group.addEventListener("focusin", openDesktop);
    group.addEventListener("mouseleave", function () {
      if (!group.contains(document.activeElement)) link.setAttribute("aria-expanded", "false");
    });
    group.addEventListener("focusout", function (event) {
      if (!group.contains(event.relatedTarget)) {
        link.setAttribute("aria-expanded", "false");
        group.classList.remove("is-dismissed");
      }
    });
    group.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && window.matchMedia("(min-width:1024px)").matches) {
        event.preventDefault();
        link.focus();
        group.classList.add("is-dismissed");
        link.setAttribute("aria-expanded", "false");
      }
    });
    link.addEventListener("click", function(e){
      if (window.matchMedia("(max-width:1023px)").matches){
        e.preventDefault();
        var open = link.parentElement.classList.toggle("open");
        link.setAttribute("aria-expanded", String(open));
      }
    });
  });

  nav.addEventListener("click", function (e) {
    if (window.matchMedia("(max-width:1023px)").matches && e.target.closest(".mega a, .header-actions a")) setNavOpen(false, false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) setNavOpen(false, true);
  });

  var onScroll = function(){ headerEl.classList.toggle("scrolled", window.scrollY > 8); };
  onScroll(); window.addEventListener("scroll", onScroll, { passive:true });

  // Menü bei Resize zurücksetzen
  window.addEventListener("resize", function(){
    if (window.innerWidth > 1023){ setNavOpen(false, false); }
  });

  // globale Referenz für andere Skripte
  window.S2P = { lang: lang, base: assetBase, file: file };
})();
