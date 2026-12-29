/* Contenuti di "Il Segreto di Ester" (italiano). Modifica qui: audio, comunità, testi. */
window.DATA = (function () {
  const APP_NAME = 'Il Segreto di Ester';
  /* true = with the dove, false = without her. ?dove=1 or ?dove=0 in the address overrides it for testing. */
  let DOVE = true;
  const asked = new URLSearchParams(location.search).get('dove'); if (asked) DOVE = asked === '1';
  if (!DOVE) document.documentElement.classList.add('nodove');
  const ACCESS_CODE = '';
  /* Incolla qui il link di invito alla comunità (vuoto = non compare) */
  const COMMUNITY_LINK = '';

  const WEEKS = [
    { n: 1, name: 'Preparare', range: [1, 7] },
    { n: 2, name: 'Accelerare', range: [8, 14] },
    { n: 3, name: 'Fiorire', range: [15, 21] },
  ];

  /* [titolo, durata, file audio (es. 'assets/audio/01.mp3'), intenzione, minuti] */
  const AUDIOS = [
    ['Respira e Affida', '4 min', '', 'Lascia andare la fretta del mattino e consegna la tua giornata nelle mani di Dio.', 4],
    ['Il Cuore che Perdona', '5 min', '', 'Apri la porta al perdono: verso gli altri e con tenerezza verso te stessa.', 5],
    ['Libertà dalla Paura', '5 min', '', 'Dai un nome alle tue paure e affidale a Colui che non dorme mai.', 5],
    ['Deporre il Senso di Colpa', '5 min', '', 'Accogli la grazia che copre ciò che non puoi riparare da sola.', 5],
    ['Il Valore che Dio Ti Dona', '5 min', '', 'Ricorda chi sei davvero: scelta, chiamata, profondamente amata.', 5],
    ['Fidarsi della Sua Provvidenza', '6 min', '', 'Allena il cuore a confidare: Dio provvede un passo alla volta.', 6],
    ['Un Cuore Aperto e Grato', '5 min', '', 'Chiudi il ciclo con gratitudine e un cuore pronto a ricevere.', 5],
  ];
  /* L'audio della lezione 1 è assets/audio/licao-01.mp3, e così via */
  AUDIOS.forEach((a, i) => { const f = `licao-0${i + 1}.mp3`; a[2] = window.AUDIO_FILES.includes(f) ? `assets/audio/${f}` : ''; });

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
    ['Crea in me, o Dio, un cuore puro, rinnova in me uno spirito saldo.', 'Salmo 51:12'],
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
  /* Il versetto di ogni lezione (posizione in VERSES) */
  const LESSON_VERSE = [3, 12, 8, 10, 6, 2, 18];

  /* When each prayer helps (same order as PRAYERS) */
  const PRAYER_FOR = ['Quando il mattino ti travolge', 'Quando qualcuno ti ha ferita', 'Quando hai paura', 'Quando torna il senso di colpa', 'Quando ti senti piccola', 'Quando sei nel bisogno', 'Quando vuoi dire grazie'];

  /* Onboarding questions. Each: key, question, helper, options [text, icon, color]. The heavier ones come last. */
  const QUIZ = [
    ['goal', 'Che cosa vuoi che Dio restauri?', 'Scegli ciò che conta di più in questo momento.', [['Le mie finanze', 'coin', 'gold'], ['La mia pace', 'leaf', 'sage'], ['La mia famiglia', 'house', 'sky'], ['Il mio cuore', 'heart', 'rose'], ['Il senso della mia vita', 'star', 'clay']]],
    ['why', 'Per chi lo fai?', 'Pensaci nelle mattine difficili.', [['Per me stessa', 'person', 'clay'], ['Per i miei figli', 'people', 'sky'], ['Per il mio matrimonio', 'rings', 'gold'], ['Per tutta la mia famiglia', 'house', 'sage'], ['Per il mio cammino con Dio', 'sun', 'rose']]],
    ['feel', 'Tra 21 giorni, come vuoi svegliarti?', 'Immagina quella mattina.', [['Con calma', 'leaf', 'sage'], ['Con speranza', 'sunrise', 'gold'], ['Con il cuore perdonato e leggero', 'feather', 'sky'], ['Con fiducia nella Sua provvidenza', 'shield', 'clay']]],
    ['since', 'Da quanto tempo porti questo peso?', 'Non c’è una risposta sbagliata.', [['Da qualche settimana', 1, 'sage'], ['Da diversi mesi', 2, 'sky'], ['Da più di un anno', 3, 'gold'], ['Da quando ho memoria', 4, 'clay']]],
    ['root', 'Che cosa ti pesa di più oggi?', 'Scegli ciò che senti più vicino.', [['Il risentimento', 'flame', 'clay'], ['La paura del domani', 'cloud', 'sky'], ['Il senso di colpa', 'chain', 'gold'], ['La vergogna', 'eye', 'rose'], ['La sfiducia', 'broken', 'rose'], ['Il bisogno di controllo', 'key', 'sage']]],
    ['time', 'Quando incontrerai Dio?', 'Scegli un momento e custodiscilo.', [['Appena sveglia', 'alarm', 'gold'], ['Con il caffè del mattino', 'cup', 'clay'], ['Prima di uscire di casa', 'door', 'sage']]],
  ];
  /* The same answers, spoken back to her */
  const ECHO = {
    goal: ['le tue finanze', 'la tua pace', 'la tua famiglia', 'il tuo cuore', 'il senso della tua vita'],
    since: ['da qualche settimana', 'da diversi mesi', 'da più di un anno', 'da quando hai memoria'],
    time: ['appena sveglia', 'con il caffè del mattino', 'prima di uscire di casa'],
    why: ['te stessa', 'i tuoi figli', 'il tuo matrimonio', 'tutta la tua famiglia', 'il tuo cammino con Dio'],
  };
  /* Lesson that answers each goal (index in AUDIOS and PRAYERS) */
  const GOAL_VERSE = [5, 0, 1, 1, 4];

  /* Everything the dove says. The order gives the file name: pomba-01.mp3, pomba-02.mp3... Add new lines at the END. */
  const VOICE = {
    email: 'Benvenuta! Scrivi l’email che hai usato per l’acquisto e cominciamo.',
    hello: 'Hai fatto il primo passo! Rispondi a qualche domanda e preparerò i tuoi 21 giorni. Ci vuole circa un minuto.',
    goal: QUIZ[0][1], goal0: 'Pregherò con te per le tue finanze.', goal1: 'Pregherò con te per la tua pace.', goal2: 'Pregherò con te per la tua famiglia.', goal3: 'Pregherò con te per il tuo cuore.', goal4: 'Pregherò con te per il senso della tua vita.',
    why: QUIZ[1][1], why0: 'Che bello. Lo faremo per te stessa.', why1: 'Che bello. Lo faremo per i tuoi figli.', why2: 'Che bello. Lo faremo per il tuo matrimonio.', why3: 'Che bello. Lo faremo per tutta la tua famiglia.', why4: 'Che bello. Lo faremo per il tuo cammino con Dio.',
    feel: QUIZ[2][1], feelR: 'Immagino già quella mattina.',
    heard: 'Ti ascolto. Dio conosce già ciò che gli chiedi.',
    since: QUIZ[3][1], sinceR: 'Grazie per avermelo detto.',
    root: QUIZ[4][1], rootR: 'Lo deporremo insieme.',
    known: 'Ti riconosci in queste parole? Da oggi non lo porterai più da sola.',
    road: 'Ecco il cammino che ti aspetta.',
    time: QUIZ[5][1], timeR: 'Perfetto. Io ci sarò.',
    plan: 'Il tuo piano è pronto!',
    tour1: 'Benvenuta! Questa è casa tua. Vieni, te la faccio vedere.',
    tour2: 'Questa è la tua settimana. Ogni giorno completato diventa una spunta verde.',
    tour3: 'Questi sono i tuoi libri. Leggi con calma, un capitolo alla volta.',
    tour4: 'Da qui raggiungi le lezioni, i libri, le preghiere e il diario. Home ti riporta sempre qui.',
    tour5: 'Ora cominciamo. Tocca il pulsante e io vengo con te.',
    lessons: 'Ecco le tue 7 lezioni. Apri quella di oggi, oppure torna a una che hai amato.',
    library: 'Qui ci sono i tuoi libri. Quando ti fermi, io tengo il segno.',
    roots: 'Ecco le 6 radici. Toccane una per capire come riconoscerla e come sradicarla.',
    prayers: 'Quando la giornata si fa pesante, vieni qui. Scegli la preghiera di questo momento.',
    journal: 'Scrivi qui ciò che Dio fa nella tua vita. Resta tutto su questo telefono.',
    path: 'Ecco il tuo cammino di 21 giorni. Ogni mattina si apre un nuovo giorno.',
    listen: 'Prima fai silenzio e ascolta.',
    quiet: 'Prima fai silenzio. Leggi queste parole con calma.',
    pray: 'Ora prega con la tua voce.',
    write: 'Che cosa hai notato di buono? Anche le piccole cose contano.',
    done: 'Giorno completato! Sono felice per te.',
    helpStart: 'Quando vuoi, tocca il pulsante e io vengo con te.',
    helpHalf: 'Hai già cominciato. Manca solo un piccolo passo.',
    helpDone: 'Per oggi hai finito. Ci vediamo domani.',
    helpEnd: 'Hai percorso tutti i 21 giorni. Che gioia per me!',
    guide: 'Tre piccoli passi, pochi minuti al giorno.',
  };

  return { DOVE, QUIZ, ECHO, GOAL_VERSE, LESSON_VERSE, PRAYER_FOR, VERSES, VOICE, APP_NAME, ACCESS_CODE, COMMUNITY_LINK, WEEKS, AUDIOS, STEPS, ROOTS, PRAYERS };
})();
