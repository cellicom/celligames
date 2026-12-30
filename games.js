// Elenco giochi: modifica qui (formato JSON).
// I testi tradotti (description e ogni genere) sono oggetti { "it": ..., "en": ... }.
// "genres" è un elenco: ogni genere diventa un chip colorato.
// "color": colore del titolo sull'insegna del cabinato.
// "video" (facoltativo): link YouTube o file .mp4/.webm. Se c'è, ha la priorità sugli screenshot.
window.GAMES = {
  "games": [
    {
      "id": "cluehunter",
      "name": "Clue Hunter",
      "url": "https://cluehunter.vercel.app",
      "players": 4,
      "genres": [
        { "it": "Avventura", "en": "Adventure" },
        { "it": "Educativo", "en": "Educational" }
      ],
      "languages": ["it", "en"],
      "color": "#22e1ff",
      "video": "https://youtu.be/SfmyL_80xDw",
      "description": {
        "it": "Avventura retrò in pixel art: vola tra oltre 200 città reali, segui gli indizi e trova più di 400 tesori storici prima dei tuoi avversari.",
        "en": "A retro pixel-art travel adventure: fly across 200+ real cities, follow the clues and find over 400 historical treasures before your opponents do."
      }
    },
    {
      "id": "wordsquest",
      "name": "Words Quest",
      "url": "https://wordsquest.vercel.app",
      "players": 1,
      "genres": [
        { "it": "Puzzle", "en": "Puzzle" },
        { "it": "Parole", "en": "Words" },
        { "it": "Daily", "en": "Daily" }
      ],
      "languages": ["it", "en"],
      "color": "#ffd84a",
      "description": {
        "it": "Ogni giorno una nuova sfida: indovina le parole in 6 tentativi, con indizi che si sbloccano strada facendo. Solo parole vere, da dizionario.",
        "en": "A new challenge every day: guess the words in 6 attempts, with hints unlocking along the way. Only real words, straight from the dictionary."
      },
      "screens": [
        "assets/wordsquest/screen-1.png"
      ]
    },
    {
      "id": "journey",
      "name": "Journey",
      "url": "https://play.google.com/store/apps/details?id=com.cellicomsoft.rmmv_dnd",
      "players": 1,
      "genres": [
        { "it": "RPG", "en": "RPG" },
        { "it": "A turni", "en": "Turn-based" },
        { "it": "Fantasy", "en": "Fantasy" }
      ],
      "languages": ["it", "en"],
      "color": "#18e07a",
      "description": {
        "it": "Un master e quattro amici al tavolo di D&D: può succedere di tutto! La mia prima campagna da master trasformata in un RPG classico a turni. Demo per Android.",
        "en": "A Dungeon Master and four friends around a D&D table: anything can happen! My first campaign as a DM turned into a classic turn-based RPG. Android demo."
      },
      "screens": [
        "assets/journey/screen-1.jpg"
      ]
    },
    {
      "id": "puntoxpunto",
      "name": "Punto per Punto",
      "url": "https://puntoxpunto-web.vercel.app",
      "players": 4,
      "genres": [
        { "it": "Da tavolo", "en": "Board game" },
        { "it": "Mini-giochi", "en": "Mini-games" },
        { "it": "Retrò", "en": "Retro" }
      ],
      "languages": ["it"],
      "color": "#ffcc00",
      "video": "https://youtu.be/LfHEcYgJaWc",
      "description": {
        "it": "Porting web del celebre gioco promozionale di Fiat e Quattroruote: fino a 4 giocatori guidano la loro Punto lungo il percorso della plancia, tra imprevisti e mini-giochi in stile arcade.",
        "en": "A web port of the famous promotional game by Fiat and Quattroruote: up to 4 players drive their Punto along the board path, through surprises and arcade-style mini-games."
      }
    },
    {
      "id": "webalchemy",
      "name": "WebAlchemy",
      "url": "https://webalchemygame.vercel.app",
      "players": 1,
      "genres": [
        { "it": "Puzzle", "en": "Puzzle" },
        { "it": "Sandbox", "en": "Sandbox" }
      ],
      "languages": ["it", "en"],
      "color": "#b57bff",
      "description": {
        "it": "Combina gli elementi trascinandoli uno sull'altro e scopri centinaia di creazioni: dall'acqua e dal fuoco fino a ciò che non immagini. Modalità libera, obiettivi e fornace.",
        "en": "Combine elements by dragging one onto another and discover hundreds of creations, from water and fire to things you never imagined. Free mode, goals and forge."
      },
      "screens": [
        "assets/webalchemy/screen-1.png"
      ]
    },
    {
      "id": "cortocircuito",
      "name": "Corto Circuito",
      "url": "https://cortocircuitogame.vercel.app",
      "players": 4,
      "genres": [
        { "it": "Corse", "en": "Racing" },
        { "it": "A turni", "en": "Turn-based" },
        { "it": "Retrò", "en": "Retro" }
      ],
      "languages": ["it", "en", "es", "fr"],
      "color": "#ff4d4d",
      "description": {
        "it": "Corse a 8 bit a turni per 2-4 giocatori: tira il dado, schiva l'olio, usa boost e NOS e taglia per primo il traguardo. In locale o online con gli amici.",
        "en": "Turn-based 8-bit racing for 2-4 players: roll the dice, dodge the oil, use boosts and NOS and cross the finish line first. Local or online with friends."
      },
      "screens": [
        "assets/cortocircuito/screen-1.png"
      ]
    },
    {
      "id": "thetimemachine",
      "name": "The Time Machine",
      "url": "https://thetimemachinegame.vercel.app",
      "players": 4,
      "genres": [
        { "it": "Carte", "en": "Cards" },
        { "it": "Educativo", "en": "Educational" },
        { "it": "Retrò", "en": "Retro" }
      ],
      "languages": ["it", "en"],
      "color": "#f0c850",
      "description": {
        "it": "Gioco di carte educativo in pixel art sulla storia: pesca un evento o un'invenzione e piazzalo nel punto giusto della tua linea del tempo, senza conoscerne l'anno. Da 1 a 4 giocatori, in locale o online.",
        "en": "Educational pixel-art card game about history: draw an event or invention and place it in the right spot on your timeline, without knowing its year. 1-4 players, local or online."
      },
      "screens": [
        "assets/thetimemachine/screen-1.png"
      ]
    }
  ],
  // Sezione Tool: ogni voce ha la sua grafica in tools.css (classe "tool--<id>").
  // "props": immagini appoggiate sul tavolo.
  "tools": [
    {
      "id": "wow-lifecounter",
      "name": "WoW TCG Lifecounter",
      "url": "https://wowtcg.cellicomsoft.com",
      "languages": ["en"],
      "kind": { "it": "Segnapunti per il gioco di carte", "en": "Life counter for the card game" },
      "description": {
        "it": "Scegli il tuo eroe e tieni il conto dei danni durante la partita, con timer, vibrazione e lato dell'avversario ruotato.",
        "en": "Pick your hero and track damage during the match, with a timer, vibration and a rotated opponent side."
      },
      "screen": "assets/wow-lifecounter/screen-1.png"
    },
    {
      "id": "pago",
      "name": "P.A.G.O.",
      "url": "https://cellicom.github.io/pago/",
      "source": "https://github.com/cellicom/pago",
      "languages": ["it"],
      "kind": { "it": "Progetta Avventure per Green Oaks", "en": "Adventure designer for Green Oaks" },
      "description": {
        "it": "Per il Narratore del gioco di ruolo con gli anziani di una casa di riposo: genera avventure, prepara la sessione e gestiscila al tavolo. Serve il manuale.",
        "en": "For the Narrator of the role-playing game about retirement home residents: generate adventures, prepare the session and run it at the table. Requires the rulebook."
      },
      "screen": "assets/pago/screen-1.png",
      "props": ["assets/pago/carta-0.jpg", "assets/pago/carta-16.jpg", "assets/pago/carta-39.jpg"]
    },
    {
      "id": "cago",
      "name": "C.A.G.O.",
      "url": "https://cellicom.github.io/cago/",
      "source": "https://github.com/cellicom/cago",
      "languages": ["it"],
      "kind": { "it": "Companion Aggiornato per Green Oaks", "en": "Player companion for Green Oaks" },
      "description": {
        "it": "Per i giocatori: la scheda del tuo Anziano, il mazzo per le prove e i generatori di descrittori, eventi e pettegolezzi. Serve il manuale.",
        "en": "For players: your resident's character sheet, the deck for checks and generators for traits, events and gossip. Requires the rulebook."
      },
      "screen": "assets/cago/screen-1.png",
      "props": ["assets/cago/anziano.jpg"]
    },
    {
      "id": "morcarquest",
      "name": "MorcarQuest",
      "url": "https://morcarquest.vercel.app",
      "languages": ["it", "en"],
      "kind": { "it": "HeroQuest senza Master", "en": "HeroQuest without a game master" },
      "description": {
        "it": "Tiene la plancia al posto del Master: rivela stanze, mostri e trappole, legge le missioni e tira i dadi. Progetto amatoriale non ufficiale.",
        "en": "Runs the board in place of the game master: reveals rooms, monsters and traps, reads the quests and rolls the dice. Unofficial fan project."
      },
      "screen": "assets/morcarquest/screen-1.png"
    },
    {
      "id": "onesecond",
      "name": "One Second Has Passed",
      "url": "https://onesecondhaspassed.vercel.app",
      "languages": ["en"],
      "kind": { "it": "Il web inutile", "en": "The useless web" },
      "description": {
        "it": "Conta i secondi che passano, in parole, con la massima tensione possibile. Non serve a niente.",
        "en": "Counts the passing seconds, in words, with as much menace as possible. It is good for nothing."
      },
      "screen": "assets/onesecond/screen-1.png"
    }
  ],
  // Sezione Boardgames: stessa struttura dei tool, più "logo", "players", "age", "duration".
  "boardgames": [
    {
      "id": "rollageddon",
      "name": "Rollageddon",
      "url": "https://www.cellicomsoft.com/progetti/rollageddon/",
      "languages": ["it", "en", "fr", "es", "de", "ru", "ja", "zh"],
      "players": "4–12",
      "age": "12+",
      "duration": "30–45 min",
      "kind": { "it": "Battaglia a squadre con dadi e carte", "en": "Team battle with dice and cards" },
      "description": {
        "it": "Non si tratta solo di fortuna: con i tuoi compagni pianifichi tattiche che combinano la casualità dei dadi con la strategia delle carte. Vince la squadra più affiatata.",
        "en": "It is not just luck: you and your team plan tactics that combine the randomness of dice with the strategy of cards. The tightest team wins."
      },
      "screen": "assets/rollageddon/cover.jpg",
      "logo": "assets/rollageddon/logo.png",
      "comingSoon": true,
      "props": ["assets/rollageddon/foto.jpg"]
    },
    {
      "id": "rollageddon-duel",
      "name": "Rollageddon Duel",
      "url": "https://www.cellicomsoft.com/progetti/rollageddon-duel/",
      "languages": ["it", "en", "fr", "es", "de", "ru", "ja", "zh"],
      "players": "2",
      "age": "14+",
      "duration": "20–40 min",
      "kind": { "it": "Duello tra due campioni", "en": "A duel between two champions" },
      "description": {
        "it": "Guida l'ascesa del tuo campione: in una corsa contro il tempo lo potenzi per schiacciare il rivale, abbattere la sua torre e dominare il territorio.",
        "en": "Lead your champion's rise: race against time to power up, crush your rival, bring down their tower and rule the land."
      },
      "screen": "assets/rollageddon-duel/cover.jpg",
      "logo": "assets/rollageddon-duel/logo.png",
      "comingSoon": true,
      "props": ["assets/rollageddon-duel/foto.jpg"]
    }
  ]
}
;
