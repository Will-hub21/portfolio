/* ================================================================
   HÄR ÄNDRAR DU INNEHÅLLET PÅ SIDAN.
   Text står inom "citattecken". Glöm inte kommatecknet efter varje rad.
   Rader som är tomma ("") syns inte på sidan.
   ================================================================ */

const SIDA = {
  namn: "William Markl",
  titel: "3D-grafiker och produktvisualiserare",
  intro: "Jag studerar till produktvisualiserare på Yrgo i Göteborg.",

  // Menyn. Ny sida: kopiera mall.html, byt namn på kopian och lägg till en rad här.
  meny: [
    { namn: "Portfolio", fil: "index.html" },
    { namn: "Tester",    fil: "tester.html" },
    { namn: "Skills",    fil: "skills.html" },
  ],

  // Visas längst ner på alla sidor.
  om: "Jag gillar design, bild och att bygga saker för hand. Före Yrgo läste jag design och produktutveckling på Hulebäckgymnasiet och jobbade ett år som snickare. På fritiden tränar jag sprint och fotograferar.",
  portratt: "",      // till exempel "bilder/william.jpg"
  epost: "",
  telefon: "",
  instagram: "",     // hela länken, https://www.instagram.com/...
  linkedin: "",      // hela länken, https://www.linkedin.com/in/...
  cv: "",            // till exempel "cv.pdf"
};

/* PORTFOLIO. Det som står först visas först, så lägg ditt bästa överst.
   filer:  en eller flera bilder/filmer. Den första syns i galleriet, alla syns när man öppnar.
   bredd:  "hel" = över hela sidan, "halv" = två bredvid varandra.            */
const ARBETEN = [
  {
    titel: "Exempelbild, vridknapp",
    program: "",
    text: "Här berättar du kort om vägen från idé till färdig bild.",
    filer: ["bilder/exempel-1.jpg"],
    bredd: "hel",
  },
  {
    titel: "Exempelbild, ring",
    program: "",
    text: "Här berättar du kort om vägen från idé till färdig bild.",
    filer: ["bilder/exempel-2.jpg", "filmer/exempel-film.mp4"],
    bredd: "halv",
  },
  {
    titel: "Exempelbild, former",
    program: "",
    text: "Här berättar du kort om vägen från idé till färdig bild.",
    filer: ["bilder/exempel-3.jpg"],
    bredd: "halv",
  },
  {
    titel: "Exempelfilm, ring som roterar",
    program: "",
    text: "Filmer spelas upp av sig själva i galleriet, utan ljud.",
    filer: ["filmer/exempel-film.mp4"],
    bredd: "hel",
  },
  {
    titel: "Exempelbild, lampa",
    program: "",
    text: "Här berättar du kort om vägen från idé till färdig bild.",
    filer: ["bilder/exempel-4.jpg"],
    bredd: "hel",
  },
];

/* TESTER. Varje test är en egen mapp i "tester" med en index.html i. */
const TESTER = [
  {
    namn: "Ljustest",
    mapp: "ljustest",
    text: "Dra över bilden för att flytta ljuset. Reglaget ändrar hur blank ytan är.",
  },
];

/* SKILLS. En grupp per rubrik. */
const SKILLS = [
  { grupp: "3D", lista: [
    { namn: "Blender", text: "Modellering, ljussättning, rendering och animation" },
    { namn: "Substance Designer", text: "Egna material från grunden" },
  ]},
  { grupp: "Bild", lista: [
    { namn: "Fotografi", text: "Komposition och ljus med riktig kamera" },
  ]},
  { grupp: "Hantverk", lista: [
    { namn: "Snickeri", text: "Känsla för material, mått och hur saker sitter ihop" },
  ]},
];
