/* zona-tensionada-shared.js
   Shared data and calculator logic for municipality and CCAA hub pages.
   Edit this file monthly when INE publishes the new IRAV value.
*/

// ── MUNICIPIOS ZONA TENSIONADA ────────────────────────────────────────────────
// Fuente: Resoluciones MIVAU (BOE). Actualizado junio 2026.
const MUNICIPIOS = [
  // CATALUÑA — Resolución 14/03/2024 (131 municipios)
  ...["Abrera","Alella","Amposta","Arenys de Mar","Arenys de Munt","Argentona","Badalona","Badia del Vallès",
    "Balaguer","Banyoles","Barberà del Vallès","Barcelona","Berga","la Bisbal d'Empordà","Blanes","Cabrera de Mar",
    "Cabrils","Caldes de Montbui","Caldes d'Estrac","Calella","Calldetenes","Cambrils","Canet de Mar","la Canonja",
    "Canovelles","Cardedeu","Castellar del Vallès","Castellbisbal","Castelldefels","Cerdanyola del Vallès","Cervelló",
    "Cervera","Corbera de Llobregat","Cornellà de Llobregat","Cubelles","Esparreguera","Esplugues de Llobregat",
    "Falset","Figueres","les Franqueses del Vallès","la Garriga","Gavà","Girona","Granollers","Guissona",
    "l'Hospitalet de Llobregat","Igualada","la Llagosta","Lleida","Llinars del Vallès","Lloret de Mar","Malgrat de Mar",
    "Manlleu","Manresa","el Masnou","Matadepera","Mataró","Molins de Rei","Mollerussa","Mollet del Vallès",
    "Montcada i Reixac","Montgat","Montmeló","Montornès del Vallès","Móra la Nova","Olesa de Montserrat","Olot",
    "Palafolls","Palafrugell","Palamós","Palau-solità i Plegamans","el Papiol","Parets del Vallès","Pineda de Mar",
    "Polinyà","Porqueres","el Prat de Llobregat","Premià de Dalt","Premià de Mar","Puigcerdà","Reus","Ripoll",
    "Ripollet","la Roca del Vallès","Roquetes","Rubí","Sabadell","Salou","Salt","Sant Adrià de Besòs",
    "Sant Andreu de Llavaneres","Sant Boi de Llobregat","Sant Celoni","Sant Climent de Llobregat","Sant Cugat del Vallès",
    "Sant Esteve Sesrovires","Sant Feliu de Guíxols","Sant Feliu de Llobregat","Sant Fost de Campsentelles",
    "Sant Fruitós de Bages","Sant Joan Despí","Sant Just Desvern","Sant Pere de Ribes","Sant Pol de Mar",
    "Sant Quirze del Vallès","Sant Sadurní d'Anoia","Sant Vicenç de Montalt","Sant Vicenç dels Horts",
    "Santa Coloma de Cervelló","Santa Coloma de Farners","Santa Coloma de Gramenet","Santa Margarida de Montbui",
    "Santa Perpètua de Mogoda","Santa Susanna","Sarrià de Ter","la Seu d'Urgell","Sitges","Solsona","Sort","Tarragona",
    "Tàrrega","Teià","Terrassa","Tiana","Tona","Torelló","Torredembarra","Torrelles de Llobregat","Tortosa","Tremp",
    "Vallirana","Valls","el Vendrell","Vic","Viladecans","Vilafranca del Penedès","Vilanova del Camí",
    "Vilanova i la Geltrú","Vilassar de Dalt","Vilassar de Mar"
  ].map(n => ({ n, p:"Cataluña", c:"Cataluña", t:true, d:"2024-03" })),

  // CATALUÑA — Resolución 08/10/2024 (140 municipios)
  ...["Aiguafreda","Albinyana","Alcanar","Alcarràs","Alcover","l'Aldea","Almacelles","Alpicat","Altafulla",
    "l'Ametlla de Mar","l'Ametlla del Vallès","l'Ampolla","Anglès","l'Arboç","Arbúcies","Artés","Artesa de Segre",
    "Bagà","Begues","Begur","Bellpuig","Bellver de Cerdanya","Besalú","Bigues i Riells del Fai","la Bisbal del Penedès",
    "les Borges Blanques","Breda","Cadaqués","Calaf","Calafell","Caldes de Malavella","Calonge i Sant Antoni",
    "Canyelles","Cassà de la Selva","Castellet i la Gornal","Castellgalí","Castelló d'Empúries",
    "Castell d'Aro, Platja d'Aro i S'Agaró","Castellterçol","Celrà","Centelles","Creixell","Cunit","Deltebre","Dosrius",
    "l'Escala","l'Esquirol","Folgueroles","Fornells de la Selva","Gelida","Gironella","Hostalric","Linyola","Llançà",
    "Lliçà d'Amunt","Lliçà de Vall","Maçanet de la Selva","Masquefa","Moià","Monistrol de Montserrat","Montblanc",
    "Montbrió del Camp","Mont-roig del Camp","Móra d'Ebre","el Morell","Navàs","Òdena","Olèrdola",
    "Olesa de Bonesvalls","Olivella","Pallejà","la Palma de Cervelló","Pals","Peralada","Piera",
    "la Pobla de Montornès","el Pont de Suert","Ponts","Prats de Lluçanès","Puig-reig","la Ràpita",
    "Riells i Viabrea","Riudarenes","Riudoms","Roda de Berà","Roda de Ter","Roses","Sant Antoni de Vilamajor",
    "Sant Cebrià de Vallalta","Sant Esteve de Palautordera","Sant Feliu de Codines","Sant Hipòlit de Voltregà",
    "Sant Jaume dels Domenys","Sant Jaume d'Enveja","Sant Joan de Vilatorrada","Sant Julià de Ramis",
    "Sant Llorenç d'Hortons","Sant Llorenç Savall","Sant Martí Sarroca","Sant Pere de Riudebitlles",
    "Sant Pere de Torelló","Sant Pere de Vilamajor","Sant Pere Pescador","Sant Quirze de Besora","Santa Bàrbara",
    "Santa Coloma de Queralt","Santa Cristina d'Aro","Santa Eulàlia de Ronçana","Santa Maria de Palautordera",
    "Santa Oliva","Santpedor","la Selva del Camp","la Sénia","Sentmenat","Seva","Sils","Súria","Taradell",
    "Torrelles de Foix","Torroella de Montgrí","Tossa de Mar","Ulldecona","Vacarisses","Vallgorguina","Vidreres",
    "Vielha e Mijaran","Viladecavalls","Vilafant","Vilanova del Vallès","Vilobí d'Onyar","Vinyols i els Arcs"
  ].map(n => ({ n, p:"Cataluña", c:"Cataluña", t:true, d:"2024-10" })),

  // PAÍS VASCO — múltiples resoluciones 2025-2026
  { n:"Errenteria",             p:"Gipuzkoa", c:"País Vasco", t:true, d:"2025-01" },
  { n:"Lasarte-Oria",           p:"Gipuzkoa", c:"País Vasco", t:true, d:"2025-04" },
  { n:"Zumaia",                 p:"Gipuzkoa", c:"País Vasco", t:true, d:"2025-04" },
  { n:"Barakaldo",              p:"Bizkaia",  c:"País Vasco", t:true, d:"2025-04" },
  { n:"Irun",                   p:"Gipuzkoa", c:"País Vasco", t:true, d:"2025-04" },
  { n:"Galdakao",               p:"Bizkaia",  c:"País Vasco", t:true, d:"2025-07", nota:"Declarada solo en el Distrito 2 del municipio." },
  { n:"Donostia/San Sebastián", p:"Gipuzkoa", c:"País Vasco", t:true, d:"2025-07" },
  { n:"Astigarraga",            p:"Gipuzkoa", c:"País Vasco", t:true, d:"2025-10" },
  { n:"Bilbao",                 p:"Bizkaia",  c:"País Vasco", t:true, d:"2025-10" },
  { n:"Usurbil",                p:"Gipuzkoa", c:"País Vasco", t:true, d:"2025-10" },
  { n:"Vitoria-Gasteiz",        p:"Álava",    c:"País Vasco", t:true, d:"2025-10", nota:"Excepto la zona rural constituida por entidades locales menores no incluida en la trama urbana." },
  { n:"Hernani",                p:"Gipuzkoa", c:"País Vasco", t:true, d:"2026-02" },
  { n:"Lezo",                   p:"Gipuzkoa", c:"País Vasco", t:true, d:"2026-02" },
  { n:"Tolosa",                 p:"Gipuzkoa", c:"País Vasco", t:true, d:"2026-02" },
  { n:"Pasaia",                 p:"Gipuzkoa", c:"País Vasco", t:true, d:"2026-04" },
  { n:"Zestoa",                 p:"Gipuzkoa", c:"País Vasco", t:true, d:"2026-04" },
  { n:"Arrasate/Mondragón",     p:"Gipuzkoa", c:"País Vasco", t:true, d:"2026-04" },

  // NAVARRA — Resolución 28/07/2025 (21 municipios)
  ...["Pamplona/Iruña","Tudela","Valle de Egüés/Eguesibar","Burlada/Burlata","Barañáin/Barañain","Zizur Mayor",
    "Estella-Lizarra","Aranguren","Berriozar","Tafalla","Ansoáin/Antsoain","Villava/Atarrabia","Corella",
    "Valle de Elorz/Elortzibar","Cintruénigo","Baztan","Altsasu/Alsasua","Huarte/Uharte","Berrioplano/Berriobeiti",
    "San Adrián","Peralta/Azkoien"
  ].map(n => ({ n, p:"Navarra", c:"Navarra", t:true, d:"2025-07" })),

  // GALICIA — Resolución 28/07/2025 + Resolución 24/07/2026
  { n:"A Coruña", p:"A Coruña", c:"Galicia", t:true, d:"2025-07" },
  { n:"Santiago de Compostela", p:"A Coruña", c:"Galicia", t:true, d:"2026-07" },

  // ASTURIAS — Resolución 24/07/2026 (5 municipios, BOE-A-2026-16532)
  { n:"Gijón",   p:"Asturias", c:"Asturias", t:true, d:"2026-07", nota:"Declarada solo en los barrios de La Arena y Cimadevilla, no todo el municipio." },
  { n:"Avilés",  p:"Asturias", c:"Asturias", t:true, d:"2026-07", nota:"Declarada solo en el barrio de La Magdalena, no todo el municipio." },
  { n:"Llanes",  p:"Asturias", c:"Asturias", t:true, d:"2026-07", nota:"Incluye el núcleo urbano y los núcleos de Posada de Llanes, Nueva, Poo, Barro y Celorio." },
  { n:"Gozón",   p:"Asturias", c:"Asturias", t:true, d:"2026-07" },
  { n:"Cabrales",p:"Asturias", c:"Asturias", t:true, d:"2026-07", nota:"Incluye los núcleos de Arenas y Poo." },
];

// PAÍS VASCO — Resolución 24/07/2026 añade Basauri (Bizkaia)
MUNICIPIOS.push({ n:"Basauri", p:"Bizkaia", c:"País Vasco", t:true, d:"2026-07" });

// ── PROVINCIA REAL PARA MUNICIPIOS CATALANES ──────────────────────────────────
// Corrige p:"Cataluña" → provincia real (Barcelona / Girona / Tarragona / Lleida).
const PROVINCIA_CATALUNYA = {
  // Barcelona (159)
  "Abrera":"Barcelona","Alella":"Barcelona","Arenys de Mar":"Barcelona","Arenys de Munt":"Barcelona",
  "Argentona":"Barcelona","Badalona":"Barcelona","Badia del Vallès":"Barcelona","Barberà del Vallès":"Barcelona",
  "Barcelona":"Barcelona","Berga":"Barcelona","Cabrera de Mar":"Barcelona","Cabrils":"Barcelona",
  "Caldes de Montbui":"Barcelona","Caldes d'Estrac":"Barcelona","Calella":"Barcelona","Calldetenes":"Barcelona",
  "Canet de Mar":"Barcelona","Canovelles":"Barcelona","Cardedeu":"Barcelona","Castellar del Vallès":"Barcelona",
  "Castellbisbal":"Barcelona","Castelldefels":"Barcelona","Cerdanyola del Vallès":"Barcelona","Cervelló":"Barcelona",
  "Corbera de Llobregat":"Barcelona","Cornellà de Llobregat":"Barcelona","Cubelles":"Barcelona",
  "Esparreguera":"Barcelona","Esplugues de Llobregat":"Barcelona","les Franqueses del Vallès":"Barcelona",
  "la Garriga":"Barcelona","Gavà":"Barcelona","Granollers":"Barcelona","l'Hospitalet de Llobregat":"Barcelona",
  "Igualada":"Barcelona","la Llagosta":"Barcelona","Llinars del Vallès":"Barcelona","Malgrat de Mar":"Barcelona",
  "Manlleu":"Barcelona","Manresa":"Barcelona","el Masnou":"Barcelona","Matadepera":"Barcelona","Mataró":"Barcelona",
  "Molins de Rei":"Barcelona","Mollet del Vallès":"Barcelona","Montcada i Reixac":"Barcelona","Montgat":"Barcelona",
  "Montmeló":"Barcelona","Montornès del Vallès":"Barcelona","Olesa de Montserrat":"Barcelona","Palafolls":"Barcelona",
  "Palau-solità i Plegamans":"Barcelona","el Papiol":"Barcelona","Parets del Vallès":"Barcelona",
  "Pineda de Mar":"Barcelona","Polinyà":"Barcelona","el Prat de Llobregat":"Barcelona","Premià de Dalt":"Barcelona",
  "Premià de Mar":"Barcelona","Ripollet":"Barcelona","la Roca del Vallès":"Barcelona","Rubí":"Barcelona",
  "Sabadell":"Barcelona","Sant Adrià de Besòs":"Barcelona","Sant Andreu de Llavaneres":"Barcelona",
  "Sant Boi de Llobregat":"Barcelona","Sant Celoni":"Barcelona","Sant Climent de Llobregat":"Barcelona",
  "Sant Cugat del Vallès":"Barcelona","Sant Esteve Sesrovires":"Barcelona","Sant Feliu de Llobregat":"Barcelona",
  "Sant Fost de Campsentelles":"Barcelona","Sant Fruitós de Bages":"Barcelona","Sant Joan Despí":"Barcelona",
  "Sant Just Desvern":"Barcelona","Sant Pere de Ribes":"Barcelona","Sant Pol de Mar":"Barcelona",
  "Sant Quirze del Vallès":"Barcelona","Sant Sadurní d'Anoia":"Barcelona","Sant Vicenç de Montalt":"Barcelona",
  "Sant Vicenç dels Horts":"Barcelona","Santa Coloma de Cervelló":"Barcelona","Santa Coloma de Gramenet":"Barcelona",
  "Santa Margarida de Montbui":"Barcelona","Santa Perpètua de Mogoda":"Barcelona","Santa Susanna":"Barcelona",
  "Sitges":"Barcelona","Teià":"Barcelona","Terrassa":"Barcelona","Tiana":"Barcelona","Tona":"Barcelona",
  "Torelló":"Barcelona","Torrelles de Llobregat":"Barcelona","Vallirana":"Barcelona","Vic":"Barcelona",
  "Viladecans":"Barcelona","Vilafranca del Penedès":"Barcelona","Vilanova del Camí":"Barcelona",
  "Vilanova i la Geltrú":"Barcelona","Vilassar de Dalt":"Barcelona","Vilassar de Mar":"Barcelona",
  "Aiguafreda":"Barcelona","l'Ametlla del Vallès":"Barcelona","Artés":"Barcelona","Bagà":"Barcelona",
  "Begues":"Barcelona","Bigues i Riells del Fai":"Barcelona","Calaf":"Barcelona","Canyelles":"Barcelona",
  "Castellet i la Gornal":"Barcelona","Castellgalí":"Barcelona","Castellterçol":"Barcelona","Centelles":"Barcelona",
  "Dosrius":"Barcelona","l'Esquirol":"Barcelona","Folgueroles":"Barcelona","Gelida":"Barcelona",
  "Gironella":"Barcelona","Lliçà d'Amunt":"Barcelona","Lliçà de Vall":"Barcelona","Masquefa":"Barcelona",
  "Moià":"Barcelona","Monistrol de Montserrat":"Barcelona","Navàs":"Barcelona","Òdena":"Barcelona",
  "Olèrdola":"Barcelona","Olesa de Bonesvalls":"Barcelona","Olivella":"Barcelona","Pallejà":"Barcelona",
  "la Palma de Cervelló":"Barcelona","Piera":"Barcelona","Prats de Lluçanès":"Barcelona","Puig-reig":"Barcelona",
  "Roda de Ter":"Barcelona","Sant Antoni de Vilamajor":"Barcelona","Sant Cebrià de Vallalta":"Barcelona",
  "Sant Esteve de Palautordera":"Barcelona","Sant Feliu de Codines":"Barcelona","Sant Hipòlit de Voltregà":"Barcelona",
  "Sant Joan de Vilatorrada":"Barcelona","Sant Llorenç d'Hortons":"Barcelona","Sant Llorenç Savall":"Barcelona",
  "Sant Martí Sarroca":"Barcelona","Sant Pere de Riudebitlles":"Barcelona","Sant Pere de Torelló":"Barcelona",
  "Sant Pere de Vilamajor":"Barcelona","Sant Quirze de Besora":"Barcelona","Santa Eulàlia de Ronçana":"Barcelona",
  "Santa Maria de Palautordera":"Barcelona","Santpedor":"Barcelona","Sentmenat":"Barcelona","Seva":"Barcelona",
  "Súria":"Barcelona","Taradell":"Barcelona","Torrelles de Foix":"Barcelona","Vacarisses":"Barcelona",
  "Vallgorguina":"Barcelona","Viladecavalls":"Barcelona","Vilanova del Vallès":"Barcelona",
  // Girona (47)
  "la Bisbal d'Empordà":"Girona","Blanes":"Girona","Banyoles":"Girona","Figueres":"Girona","Girona":"Girona",
  "Lloret de Mar":"Girona","Olot":"Girona","Palafrugell":"Girona","Palamós":"Girona","Porqueres":"Girona",
  "Puigcerdà":"Girona","Ripoll":"Girona","Salt":"Girona","Sant Feliu de Guíxols":"Girona",
  "Santa Coloma de Farners":"Girona","Sarrià de Ter":"Girona","Anglès":"Girona","Arbúcies":"Girona",
  "Begur":"Girona","Besalú":"Girona","Breda":"Girona","Cadaqués":"Girona","Caldes de Malavella":"Girona",
  "Calonge i Sant Antoni":"Girona","Cassà de la Selva":"Girona","Castelló d'Empúries":"Girona",
  "Castell d'Aro, Platja d'Aro i S'Agaró":"Girona","Celrà":"Girona","l'Escala":"Girona",
  "Fornells de la Selva":"Girona","Hostalric":"Girona","Llançà":"Girona","Maçanet de la Selva":"Girona",
  "Pals":"Girona","Peralada":"Girona","Riells i Viabrea":"Girona","Riudarenes":"Girona","Roses":"Girona",
  "Sant Julià de Ramis":"Girona","Sant Pere Pescador":"Girona","Santa Cristina d'Aro":"Girona","Sils":"Girona",
  "Torroella de Montgrí":"Girona","Tossa de Mar":"Girona","Vidreres":"Girona","Vilafant":"Girona","Vilobí d'Onyar":"Girona",
  // Tarragona (44)
  "Amposta":"Tarragona","Cambrils":"Tarragona","la Canonja":"Tarragona","Falset":"Tarragona",
  "Móra la Nova":"Tarragona","Reus":"Tarragona","Roquetes":"Tarragona","Salou":"Tarragona",
  "Tarragona":"Tarragona","Torredembarra":"Tarragona","Tortosa":"Tarragona","Valls":"Tarragona",
  "el Vendrell":"Tarragona","Albinyana":"Tarragona","Alcanar":"Tarragona","Alcover":"Tarragona",
  "l'Aldea":"Tarragona","Altafulla":"Tarragona","l'Ametlla de Mar":"Tarragona","l'Ampolla":"Tarragona",
  "l'Arboç":"Tarragona","la Bisbal del Penedès":"Tarragona","Calafell":"Tarragona","Creixell":"Tarragona",
  "Cunit":"Tarragona","Deltebre":"Tarragona","Montblanc":"Tarragona","Montbrió del Camp":"Tarragona",
  "Mont-roig del Camp":"Tarragona","Móra d'Ebre":"Tarragona","el Morell":"Tarragona",
  "la Pobla de Montornès":"Tarragona","la Ràpita":"Tarragona","Riudoms":"Tarragona","Roda de Berà":"Tarragona",
  "Sant Jaume dels Domenys":"Tarragona","Sant Jaume d'Enveja":"Tarragona","Santa Bàrbara":"Tarragona",
  "Santa Coloma de Queralt":"Tarragona","Santa Oliva":"Tarragona","la Selva del Camp":"Tarragona",
  "la Sénia":"Tarragona","Ulldecona":"Tarragona","Vinyols i els Arcs":"Tarragona",
  // Lleida (21)
  "Balaguer":"Lleida","Cervera":"Lleida","Guissona":"Lleida","Lleida":"Lleida","Mollerussa":"Lleida",
  "la Seu d'Urgell":"Lleida","Solsona":"Lleida","Sort":"Lleida","Tàrrega":"Lleida","Tremp":"Lleida",
  "Alcarràs":"Lleida","Almacelles":"Lleida","Alpicat":"Lleida","Artesa de Segre":"Lleida","Bellpuig":"Lleida",
  "Bellver de Cerdanya":"Lleida","les Borges Blanques":"Lleida","Linyola":"Lleida","el Pont de Suert":"Lleida",
  "Ponts":"Lleida","Vielha e Mijaran":"Lleida",
};
MUNICIPIOS.forEach(m => {
  if (m.c === 'Cataluña' && PROVINCIA_CATALUNYA[m.n]) m.p = PROVINCIA_CATALUNYA[m.n];
});

// ── IRAV — Valores mensuales publicados por el INE ────────────────────────────
// Fuente: INE tabla 72975, variación anual definitiva.
// https://www.ine.es/jaxiT3/Datos.htm?t=72975
// Actualizar con `node scripts/update-irav.js` (o la GitHub Action mensual, días 13-18).
// Si un mes no está en este objeto, la calculadora muestra el último disponible
// CON aviso explícito — nunca un fallback numérico silencioso.
const IRAV = {
  "2024-11": 2.20, "2024-12": 2.28,
  "2025-01": 2.19, "2025-02": 2.08, "2025-03": 1.98, "2025-04": 2.09,
  "2025-05": 1.99, "2025-06": 2.10, "2025-07": 2.15, "2025-08": 2.19,
  "2025-09": 2.22, "2025-10": 2.25, "2025-11": 2.29, "2025-12": 2.32,
  "2026-01": 2.14, "2026-02": 2.16, "2026-03": 2.47, "2026-04": 2.40,
  "2026-05": 2.48, "2026-06": 2.44, "2026-07": 2.49, "2026-08": 2.47,
  "2026-09": 2.54, "2026-10": 2.57, "2026-11": 2.32,
  // 2026-12: aún no publicado por el INE a 2026-12-17.
};
const IRAV_ULTIMO_MES_DISPONIBLE = "2026-11";
const IRAV_EJEMPLO_RENTA = 900;
const IPC_2026 = 3.2;

const MESES_ES = [
  'enero','febrero','marzo','abril','mayo','junio',
  'julio','agosto','septiembre','octubre','noviembre','diciembre'
];

// ── UTILITY FUNCTIONS ─────────────────────────────────────────────────────────
function normalize(s) {
  return s.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[''']/g, "'");
}

function fmt(n) {
  return n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}

function fmtPct(n) {
  return n.toFixed(2).replace('.', ',');
}

function mesOffset(yyyyMm, delta) {
  const [y, m] = yyyyMm.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function mesLabelEs(yyyyMm) {
  const [y, m] = yyyyMm.split('-').map(Number);
  return `${MESES_ES[m - 1]} ${y}`;
}

function iravVigente() {
  const key = IRAV_ULTIMO_MES_DISPONIBLE;
  const valor = IRAV[key];
  const subida = IRAV_EJEMPLO_RENTA * valor / 100;
  const nueva = IRAV_EJEMPLO_RENTA + subida;
  return {
    pct: fmtPct(valor) + '%',
    pctNum: fmtPct(valor),
    mes: mesLabelEs(key),
    aplicacion: mesLabelEs(mesOffset(key, 1)),
    ejemploSubida: '+' + fmt(subida) + '/mes',
    ejemploNueva: fmt(nueva) + '/mes',
    ejemploAnual: '+' + fmt(subida * 12) + '/año',
    ejemploSubidaFaq: fmt(subida) + '/mes adicionales',
    ejemploNuevaFaq: fmt(nueva) + '/mes',
  };
}

function hydrateIravCopy() {
  const v = iravVigente();
  document.querySelectorAll('[data-irav]').forEach(el => {
    const key = el.getAttribute('data-irav');
    if (v[key] != null) el.textContent = v[key];
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hydrateIravCopy);
} else {
  hydrateIravCopy();
}

// ── CALCULATOR INITIALIZER ────────────────────────────────────────────────────
// Call once per page to wire up the IRAV calculator.
// opts: { rentaId, tipoId, mesId, mesGroupId, btnId, resultId,
//         pctId, mesRefId, rentaDisplayId, subidaId, nuevaRentaId, difAnualId, notaId }
function initCalculadoraIRAV(opts) {
  const tipoContrato  = document.getElementById(opts.tipoId);
  const mesRenovacion = document.getElementById(opts.mesId);
  const mesGroup      = document.getElementById(opts.mesGroupId);

  const nowKey = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
  if ([...mesRenovacion.options].some(o => o.value === nowKey)) {
    mesRenovacion.value = nowKey;
  }

  [...mesRenovacion.options].forEach(opt => {
    const prev = mesOffset(opt.value, -1);
    if (IRAV[prev] === undefined && !opt.dataset.iravPendiente) {
      opt.textContent += ' (índice pendiente)';
      opt.dataset.iravPendiente = '1';
    }
  });

  tipoContrato.addEventListener('change', () => {
    mesGroup.style.display = tipoContrato.value === 'pre2023' ? 'none' : '';
  });

  document.getElementById(opts.btnId).addEventListener('click', () => {
    const renta = parseFloat(document.getElementById(opts.rentaId).value);
    if (!renta || renta <= 0) {
      alert('Introduce la renta mensual actual.');
      return;
    }

    const tipo = tipoContrato.value;
    const mes  = mesRenovacion.value;
    let indice, indiceLabel, nota, pendiente = false;

    if (tipo === 'pre2023') {
      indice      = IPC_2026;
      indiceLabel = `IPC estimado 2026: ${fmtPct(indice)}%`;
      nota        = 'Contrato anterior al 26/05/2023: se aplica el IPC como índice de referencia. El dato es orientativo; consulta el IPC del mes anterior a tu renovación en ine.es.';
    } else {
      const prevMonth = mesOffset(mes, -1);
      const prevLabel = mesLabelEs(prevMonth);

      if (IRAV[prevMonth] !== undefined) {
        indice      = IRAV[prevMonth];
        indiceLabel = `IRAV ${prevLabel} (INE): ${fmtPct(indice)}%`;
        nota        = `El IRAV aplicable es el del mes anterior a la renovación (${prevLabel}). Desde el 29/04/2026 no existe tope extraordinario — se aplica el IRAV completo.`;
      } else {
        pendiente   = true;
        indice      = IRAV[IRAV_ULTIMO_MES_DISPONIBLE];
        const ultimoLabel = mesLabelEs(IRAV_ULTIMO_MES_DISPONIBLE);
        indiceLabel = `IRAV ${ultimoLabel} (INE): ${fmtPct(indice)}% — último dato disponible`;
        nota        = `El INE aún no ha publicado el IRAV de ${prevLabel}. Mostrando el último dato disponible (${ultimoLabel}, ${fmtPct(indice)}%) como referencia — verifica en ine.es antes de aplicar la subida.`;
      }
    }

    const subida     = renta * indice / 100;
    const nuevaRenta = renta + subida;
    const difAnual   = subida * 12;

    document.getElementById(opts.pctId).textContent          = fmtPct(indice);
    document.getElementById(opts.mesRefId).textContent       = indiceLabel;
    document.getElementById(opts.rentaDisplayId).textContent = fmt(renta);
    document.getElementById(opts.subidaId).textContent       = '+' + fmt(subida) + '/mes';
    document.getElementById(opts.nuevaRentaId).textContent   = fmt(nuevaRenta);
    document.getElementById(opts.difAnualId).textContent     = '+' + fmt(difAnual) + '/año';
    document.getElementById(opts.notaId).textContent         = nota;

    const resultEl = document.getElementById(opts.resultId);
    resultEl.classList.add('visible');
    resultEl.classList.toggle('irav-pendiente', pendiente);
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    renderCartaActualizacion({
      resultEl, renta, nuevaRenta, subida, indice, tipo, mes, pendiente,
    });
  });
}

function municipioDesdePagina() {
  const bc = document.querySelector('.breadcrumb .bc-current');
  if (bc) {
    const t = bc.textContent.trim();
    if (t) return t;
  }
  const tensionada = document.getElementById('resultTensionada');
  const nombre = document.getElementById('resultMunicipioNombre');
  if (tensionada && tensionada.classList.contains('visible') && nombre) {
    return nombre.textContent.split(',')[0].trim();
  }
  return '';
}

function fechaCartaLarga(d) {
  return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

function fmtCarta(n) {
  return n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}

function textoCartaActualizacion(d) {
  const inquilino = d.inquilino || 'arrendatario/a';
  const arrendador = d.arrendador || 'El/la arrendador/a';
  const vivienda = d.direccion
    ? `la vivienda sita en ${d.direccion}`
    : 'la vivienda objeto del contrato de arrendamiento';
  const loc = d.municipio ? `${d.municipio}, a ${d.fecha}` : `A ${d.fecha}`;
  const indiceLinea = d.tipo === 'pre2023'
    ? `IPC ${fmtPct(d.indice)} % (contratos anteriores al 26/05/2023). Antes de enviar, sustituya este porcentaje por el IPC oficial del mes anterior a la renovación publicado en ine.es`
    : `${d.indiceNombre}`;

  return [
    loc + '.',
    '',
    `Estimado/a ${inquilino}:`,
    '',
    `Me dirijo a usted como arrendador/a de ${vivienda} para comunicarle la actualización anual de la renta, de conformidad con el artículo 18 de la Ley 29/1994, de 24 de noviembre, de Arrendamientos Urbanos, y con la cláusula de actualización prevista en el contrato.`,
    '',
    `• Renta actual: ${fmtCarta(d.renta)}/mes`,
    `• Índice aplicado: ${indiceLinea}`,
    `• Incremento: ${fmtPct(d.indice)} % (${fmtCarta(d.subida)}/mes)`,
    `• Nueva renta: ${fmtCarta(d.nuevaRenta)}/mes`,
    '',
    `Esta actualización se corresponde con la anualidad que se cumple en ${d.mesAniversario}. Según el artículo 18.2 de la LAU, la renta actualizada será exigible a partir del mes siguiente a esta notificación por escrito. La notificación también es válida mediante nota en el recibo de la mensualidad precedente.`,
    '',
    'Si lo desea, puede solicitar la certificación del Instituto Nacional de Estadística acreditativa del índice aplicado.',
    '',
    'Atentamente,',
    arrendador,
  ].join('\n');
}

function ensureCartaActualizacion(resultEl) {
  let wrap = document.getElementById('cartaUpdate');
  if (wrap) return wrap;

  wrap = document.createElement('div');
  wrap.id = 'cartaUpdate';
  wrap.className = 'carta-update';
  wrap.hidden = true;
  wrap.innerHTML = `
    <div class="carta-label">Siguiente paso</div>
    <h3>Carta de actualización de renta</h3>
    <p class="carta-lead">Texto listo para enviar al inquilino. Completa los datos si quieres personalizarlo; si los dejas en blanco, el escrito lleva huecos para rellenar a mano.</p>
    <div class="carta-aviso" id="cartaAviso" hidden></div>
    <div class="carta-fields" id="cartaFields">
      <div class="field-group">
        <label for="cartaArrendador">Tu nombre (arrendador)</label>
        <input type="text" id="cartaArrendador" placeholder="Opcional" autocomplete="name">
      </div>
      <div class="field-group">
        <label for="cartaInquilino">Nombre del inquilino</label>
        <input type="text" id="cartaInquilino" placeholder="Opcional" autocomplete="off">
      </div>
      <div class="field-group carta-field-wide">
        <label for="cartaDireccion">Dirección de la vivienda</label>
        <input type="text" id="cartaDireccion" placeholder="Opcional — calle, número, piso" autocomplete="street-address">
      </div>
    </div>
    <label for="cartaTexto">Texto de la comunicación</label>
    <textarea id="cartaTexto" rows="16" readonly></textarea>
    <div class="carta-actions" id="cartaActions">
      <button type="button" class="btn" id="cartaCopiar">Copiar texto</button>
      <button type="button" class="btn btn-secondary" id="cartaDescargar">Descargar .txt</button>
    </div>
    <p class="carta-legal">La renta actualizada es exigible <strong>a partir del mes siguiente</strong> a la notificación por escrito (art. 18.2 LAU). Solo procede si el contrato tiene cláusula de actualización (art. 18.1). Plantilla orientativa: no constituye asesoramiento jurídico.</p>
  `;

  const card = resultEl.closest('.card') || resultEl.parentElement;
  const grid = card && card.parentElement && card.parentElement.classList.contains('tools-grid')
    ? card.parentElement
    : null;
  (grid || card).insertAdjacentElement('afterend', wrap);

  const redraw = () => {
    if (wrap._datos) pintarCarta(wrap._datos);
  };
  ['cartaArrendador', 'cartaInquilino', 'cartaDireccion'].forEach(id => {
    wrap.querySelector('#' + id).addEventListener('input', redraw);
  });

  wrap.querySelector('#cartaCopiar').addEventListener('click', async () => {
    const text = wrap.querySelector('#cartaTexto').value;
    if (!text) return;
    const btn = wrap.querySelector('#cartaCopiar');
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const ta = wrap.querySelector('#cartaTexto');
      ta.removeAttribute('readonly');
      ta.select();
      ok = document.execCommand('copy');
      ta.setAttribute('readonly', '');
    }
    btn.textContent = ok ? 'Copiado' : 'No se pudo copiar';
    setTimeout(() => { btn.textContent = 'Copiar texto'; }, 1800);
  });

  wrap.querySelector('#cartaDescargar').addEventListener('click', () => {
    const text = wrap.querySelector('#cartaTexto').value;
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'actualizacion-renta-' + (wrap._datos && wrap._datos.mes ? wrap._datos.mes : 'alquiler') + '.txt';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  return wrap;
}

function pintarCarta(datos) {
  const wrap = document.getElementById('cartaUpdate');
  if (!wrap) return;
  wrap._datos = datos;

  const aviso = wrap.querySelector('#cartaAviso');
  const fields = wrap.querySelector('#cartaFields');
  const ta = wrap.querySelector('#cartaTexto');
  const actions = wrap.querySelector('#cartaActions');
  const taLabel = wrap.querySelector('label[for="cartaTexto"]');

  wrap.hidden = false;

  const lead = wrap.querySelector('.carta-lead');

  if (datos.pendiente) {
    aviso.hidden = false;
    aviso.textContent = `El INE aún no ha publicado el IRAV de ${mesLabelEs(mesOffset(datos.mes, -1))}. No generamos la carta con un índice provisional: espera a la publicación oficial (~día 12-15) o verifica el dato en ine.es antes de notificar al inquilino.`;
    if (lead) lead.hidden = true;
    fields.hidden = true;
    ta.hidden = true;
    if (taLabel) taLabel.hidden = true;
    actions.hidden = true;
    return;
  }

  aviso.hidden = true;
  if (lead) lead.hidden = false;
  fields.hidden = false;
  ta.hidden = false;
  if (taLabel) taLabel.hidden = false;
  actions.hidden = false;

  const arrendador = wrap.querySelector('#cartaArrendador').value.trim();
  const inquilino = wrap.querySelector('#cartaInquilino').value.trim();
  const direccion = wrap.querySelector('#cartaDireccion').value.trim();
  const municipio = municipioDesdePagina();
  const prevMonth = mesOffset(datos.mes, -1);

  ta.value = textoCartaActualizacion({
    fecha: fechaCartaLarga(new Date()),
    municipio,
    inquilino,
    arrendador,
    direccion,
    renta: datos.renta,
    nuevaRenta: datos.nuevaRenta,
    subida: datos.subida,
    indice: datos.indice,
    tipo: datos.tipo,
    mesAniversario: mesLabelEs(datos.mes),
    indiceNombre: datos.tipo === 'pre2023'
      ? `IPC estimado ${fmtPct(datos.indice)} %`
      : `IRAV de ${mesLabelEs(prevMonth)} publicado por el INE (${fmtPct(datos.indice)} %)`,
  });
}

function renderCartaActualizacion(datos) {
  ensureCartaActualizacion(datos.resultEl);
  pintarCarta(datos);
}
