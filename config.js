/*
 * Qui-Trekking – configurazione
 */
window.QT_CONFIG = {
  // Versione dell'app, mostrata in fondo alla pagina Elenco. Aumentala a ogni aggiornamento.
  versione: "48",

  // Immagine satellitare Sentinel-2 della zona del percorso (Copernicus Data Space, Sentinel Hub WMS).
  // L'ID è di una configurazione «Simple Sentinel-2 L2A template»: è visibile a tutti e ogni immagine usa la quota gratuita dell'account.
  sentinelInstanceId: "6d349c7e-dc3e-4fa4-bfcf-76c008dbeee8",
  sentinelLayer: "TRUE_COLOR",
  // giorni indietro in cui cercare immagini (se non ce ne sono, si allarga a 30) e nuvole massime in %
  sentinelGiorni: 10,
  sentinelMaxNuvole: 30,

  // Raggio di ricerca iniziale in metri (modificabile anche dall'app)
  raggioMetri: 15000,

  // Ricentra e ricalcola quando ti sposti di più di questi metri
  ricaricaDopoMetri: 500,

  // Cosa mostrare all'inizio: sentieri per difficoltà (DT turistici, DE escursionistici, DEE per esperti,
  // DEEA attrezzati, DEAI su neve, DND difficoltà non indicata) e punti (R rifugi, B bivacchi, W fontanelle, S sorgenti, C bar e ristoranti vicino ai sentieri, F funivie e seggiovie)
  categorie: ["DT", "DE", "DEE", "DEEA", "DEAI", "DND", "R", "B"],

  // Massimo di segnaposto sulla mappa (i più vicini): oltre, la mappa diventa lenta sul telefono
  maxSegnaposto: 800,

  // Server Overpass (OpenStreetMap), in ordine di preferenza
  overpass: [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter"
  ],

  // Quote del terreno per calcolare il dislivello quando su OpenStreetMap manca (Open-Meteo, gratuito)
  quote: "https://api.open-meteo.com/v1/elevation",

  // Auto-refresh a ogni avvio, in secondi (0 = spento: l'app riparte dall'ultima posizione). Si cambia dalla pagina elenco, solo per quella volta.
  autoRefreshSecondi: 0
};
