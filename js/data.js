/* Contenuti dell'app "Il Segreto di Ester" (italiano). Modifica qui: codice accesso, audio, testi. */
window.DATA = (function () {
  const APP_NAME = 'Il Segreto di Ester';
  /* Codice di accesso (vuoto = nessun blocco). Nota: blocco locale sul dispositivo, non sicurezza avanzata. */
  const ACCESS_CODE = '';
  /* Incolla qui il link di invito alla comunità (vuoto = schermata invito/condivisione) */
  const COMMUNITY_LINK = '';

  const WEEKS = [
    { n: 1, name: 'Preparare', range: [1, 7] },
    { n: 2, name: 'Accelerare', range: [8, 14] },
    { n: 3, name: 'Fiorire', range: [15, 21] },
  ];

  /* [titolo, durata, file audio (es. 'assets/audio/01.mp3'), intenzione, minuti] */
  const AUDIOS = [
    ['Respira e Affida', '5 min', '', 'Lascia andare la fretta del mattino e consegna la tua giornata nelle mani di Dio.', 5],
    ['Il Cuore che Perdona', '6 min', '', 'Apri la porta al perdono: verso gli altri e con tenerezza verso te stessa.', 6],
    ['Libertà dalla Paura', '6 min', '', 'Dai un nome alle tue paure e affidale a Colui che non dorme mai.', 6],
    ['Deporre il Senso di Colpa', '5 min', '', 'Accogli la grazia che copre ciò che non puoi riparare da sola.', 5],
    ['Il Valore che Dio Ti Dona', '6 min', '', 'Ricorda chi sei davvero: scelta, chiamata, profondamente amata.', 6],
    ['Fidarsi della Sua Provvidenza', '7 min', '', 'Allena il cuore a confidare: Dio provvede un passo alla volta.', 7],
    ['Un Cuore Aperto e Grato', '6 min', '', 'Chiudi il ciclo con gratitudine e un cuore pronto a ricevere.', 6],
  ];

  const STEPS = [
    ['Ascolta', 'Ogni mattina, prima di ogni altra attività (telefono, notizie, messaggi), trova un angolo tranquillo e segui l’audio o la guida di respirazione e silenzio del giorno.'],
    ['Prega', 'Subito dopo l’ascolto, prenditi un minuto per la preghiera del giorno. Pronunciala lentamente, oppure usa le tue parole con semplicità.'],
    ['Diario', 'Alla sera, annota una benedizione o un piccolo cambiamento che hai notato. Anche i dettagli più semplici contano molto.'],
  ];

  /* Bonus 1: [nome, come riconoscerla, come sradicarla] */
  const ROOTS = [
    ['Risentimento', 'Continui a rivedere nella mente un torto subito e quel ricordo ti stringe il petto.', 'Scegli una persona e prega per lei per sette giorni. Il perdono è prima una decisione, poi un sentimento.'],
    ['Paura del Domani', 'Ti svegli con il pensiero fisso su tutto ciò che potrebbe andare storto.', 'Ogni volta che affiora la paura, trasformala in una richiesta a Dio e nomina una cosa per cui oggi sei grata.'],
    ['Senso di Colpa', 'Ti senti in debito verso Dio e verso te stessa per gli errori del passato.', 'Confessa tutto con semplicità a Dio, leggi ad alta voce un versetto sulla grazia e non riaprire più quel processo.'],
    ['Vergogna', 'Credi di non meritare il bene e di non essere mai abbastanza.', 'Scrivi tre verità che Dio dice di te e rileggile ogni mattina davanti allo specchio.'],
    ['Sfiducia', 'Preghi, ma dentro di te dubiti che Dio si prenda davvero cura della tua storia.', 'Annota tre momenti in cui Dio ti ha sostenuta. La memoria nutre la fede nei giorni incerti.'],
    ['Bisogno di Controllo', 'Vuoi risolvere tutto da sola e fatichi a lasciare le redini nelle mani di Dio.', 'Scegli una preoccupazione e consegnala ad alta voce ogni giorno. Poi fai soltanto il passo che spetta a te.'],
  ];

  /* Bonus 2: una preghiera dopo ciascun audio */
  const PRAYERS = [
    'Signore, questa mattina Ti consegno la mia giornata. Insegnami a confidare in Te per il pane di oggi e a camminare in pace. Amen.',
    'Padre, perdono chi mi ha ferita e chiedo di essere perdonata. Libera il mio cuore da ogni peso e riempilo della Tua dolcezza. Amen.',
    'Dio fedele, Tu conosci le mie paure prima ancora che io le pronunci. Le affido alle Tue mani e ricevo la Tua pace. Amen.',
    'Gesù, grazie perché la Tua grazia copre le mie mancanze. Aiutami a ricominciare oggi con speranza rinnovata. Amen.',
    'Signore, mi hai creata con uno scopo prezioso. Aiutami a vivere nel valore e nella dignità che Tu mi hai donato. Amen.',
    'Padre, Tu provvedi con amore ai Tuoi figli. Apri le mie mani e la mia mente a ciò che hai preparato e insegnami a custodirlo con saggezza. Amen.',
    'Grazie, Signore, per questo cammino e per ogni segno della Tua bontà. Mantieni il mio cuore aperto, umile e grato. Amen.',
  ];

  /* 21 versetti biblici (uno per ogni giorno del percorso) */
  const VERSES = [
    ['Io infatti conosco i progetti che ho fatto a vostro riguardo, oracolo del Signore: progetti di pace e non di sventura.', 'Geremia 29:11'],
    ['Chi sa che non sia proprio per un tempo come questo che sei giunta alla dignità regale?', 'Ester 4:14'],
    ['Il mio Dio provvederà ad ogni vostro bisogno secondo la sua ricchezza gloriosa in Cristo Gesù.', 'Filippesi 4:19'],
    ['Vi lascio la pace, vi do la mia pace. Non sia turbato il vostro cuore e non abbia timore.', 'Giovanni 14:27'],
    ['Il Signore è il mio pastore: non manco di nulla. Mi fa riposare su pascoli erbosi e ristora l’anima mia.', 'Salmo 23:1-3'],
    ['Gettando in lui ogni vostra preoccupazione, perché egli ha cura di voi.', '1 Pietro 5:7'],
    ['È vestita di forza e di decoro e sorride pensando all’avvenire.', 'Proverbi 31:25'],
    ['Confida nel Signore con tutto il cuore e non appoggiarti sulla tua intelligenza.', 'Proverbi 3:5'],
    ['Sii forte e coraggiosa; non temere, perché il Signore tuo Dio sarà con te ovunque andrai.', 'Giosuè 1:9'],
    ['Nulla è impossibile a Dio.', 'Luca 1:37'],
    ['Crea in me, o Dio, un cuore puro, rinnova in me uno spirito saldo.', 'Salmo 51:10'],
    ['Ti benedica il Signore e ti custodisca. Il Signore faccia risplendere per te il suo volto.', 'Numeri 6:24-25'],
    ['Sopportatevi a vicenda e perdonatevi gli uni gli altri, come anche il Signore vi ha perdonato.', 'Colossesi 3:13'],
    ['Noi sappiamo che tutto concorre al bene per coloro che amano Dio.', 'Romani 8:28'],
    ['Tutto posso in colui che mi dà la forza.', 'Filippesi 4:13'],
    ['La gioia del Signore è la vostra forza.', 'Neemia 8:10'],
    ['Beata colei che ha creduto nell’adempimento di ciò che il Signore le ha detto.', 'Luca 1:45'],
    ['Venite a me, voi tutti che siete stanchi e oppressi, e io vi darò ristoro.', 'Matteo 11:28'],
    ['In ogni cosa rendete grazie: questa infatti è la volontà di Dio per voi.', '1 Tessalonicesi 5:18'],
    ['Lampada per i miei passi è la tua parola, luce sul mio cammino.', 'Salmo 119:105'],
    ['Colui che ha iniziato in voi questa opera buona, la porterà a compimento.', 'Filippesi 1:6'],
  ];

  const INTENTIONS = [
    { id: 'peace', label: 'Pace e Perdono', desc: 'Lasciare andare risentimento, ansia e pensieri pesanti.', icon: 'leaf' },
    { id: 'purpose', label: 'Scopo e Valore', desc: 'Riscoprire chi Dio mi ha chiamata e creata ad essere.', icon: 'crown' },
    { id: 'provision', label: 'Provvidenza e Fede', desc: 'Aprire il cuore ai Suoi tempi e alle Sue benedizioni.', icon: 'sun' },
    { id: 'family', label: 'Famiglia e Guarigione', desc: 'Ritrovare amore, grazia e armonia nella mia casa.', icon: 'heart' },
  ];

  const RHYTHMS = [
    { id: 'early', label: 'Prima Mattina', time: '06:00 – 08:00', desc: 'Prima che inizi la giornata' },
    { id: 'morning', label: 'Metà Mattina', time: '08:00 – 10:00', desc: 'Insieme al caffè del mattino' },
    { id: 'midday', label: 'Pausa di Mezzogiorno', time: '12:00 – 14:00', desc: 'Un respiro di quiete a metà dì' },
    { id: 'evening', label: 'Sera Tranquilla', time: '20:00 – 22:00', desc: 'Per chiudere il giorno in pace' },
  ];

  const JOURNAL_CATEGORIES = [
    { id: 'blessing', label: 'Benedizione', icon: 'sun' },
    { id: 'prayer', label: 'Preghiera', icon: 'heart' },
    { id: 'gratitude', label: 'Gratitudine', icon: 'sparkle' },
    { id: 'reflection', label: 'Riflessione', icon: 'book' },
  ];

  return { APP_NAME, ACCESS_CODE, COMMUNITY_LINK, WEEKS, AUDIOS, STEPS, ROOTS, PRAYERS, VERSES, INTENTIONS, RHYTHMS, JOURNAL_CATEGORIES };
})();
