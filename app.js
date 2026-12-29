import {firebaseConfig, PARTY, HOST_PIN} from './config.js';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------------- Teksten ---------------- */
const T = {
nl:{
 title:'Oudejaarsspelen', loading:'Laden…', demo:'DEMO met voorbeelddata. Voorbeeldteams hebben pincode 1111, de spelleider {h}.',
 welcomeTxt:'Champagneflessen vol gekke challenges. Meld je duo aan, verzamel punten en word de kampioen van het jaar.',
 join:'Meedoen', haveTeam:'Ik heb al een team', back:'← Terug',
 loginTitle:'Kies je team', loginTxt:'Tik op je team en vul jullie pincode in.', login:'Inloggen', pinFor:'Pincode van {n}', wrongPin:'Die pincode klopt niet.', noTeamsYet:'Er zijn nog geen teams. Kies Meedoen.',
 newTeam:'Meld je duo aan', editTeam:'Team bewerken', teamName:'Teamnaam', teamPh:'De Middernachtknallers', player1:'Speler 1', player2:'Speler 2',
 playersLbl:'Spelers', addPlayer:'+ Speler toevoegen', playerN:'Speler {n}', selfie:'Maak een teamselfie', selfieAgain:'Nieuwe selfie',
 pinNew:'Kies een pincode', pinNewHint:'(4 cijfers, om later weer in te loggen)', pinEdit:'Nieuwe pincode', pinEditHint:'(laat leeg om hem te houden)',
 create:'Team aanmaken', save:'Opslaan', cancel:'Annuleren', needName:'Geef je team eerst een naam.', needPin:'Kies een pincode van 4 cijfers.', nameTaken:'Die teamnaam is al bezet.',
 photoFail:'Die foto lukte niet. Probeer het nog eens.', welcomeTeam:'Welkom, {n}!', saved:'Opgeslagen',
 you:'Je speelt als', tabGame:'Spel', tabTeam:'Mijn team',
 go:'Tijd voor een challenge!', goLeft:'Nog {l} van de {t} flessen dicht', allEmpty:'Alle flessen zijn leeg!', allEmptySub:'Tijd om de kampioenen te kronen',
 scoreboard:'Stand', howPoints:'Hoe werken de punten? ›', hello:'Hoi {n}!', helloHost:'Hoi spelleider!', liveTitle:'Nu bezig: {n}', liveSub:'{d} van de {n} teams klaar · tik om verder te gaan', savedAs:'✓ Opgeslagen: {v}', stepOf:'Challenge {n} van {t}', pointsTxt:'Per challenge: 1e plaats 10 punten, 2e 8, 3e 6, 4e 5, 5e 4, 6e 3, iedereen die meedoet minstens 2. Gelijk = dezelfde plaats.',
 played:'gespeeld', playedSoFar:'Al gespeeld', playedTxt:'Tik erop om de uitslag te bekijken of te verbeteren.', noTeams:'Nog geen teams.',
 crownTitle:'Genoeg gespeeld? Kroon de kampioenen', crownTxt:'Laat het podium op ieders scherm zien. Je kunt daarna gewoon verder spelen.', crownBtn:'Toon het podium', crownAsk:'Het podium nu op ieders scherm tonen?', crownYes:'Ja, kroon ze', notYet:'Nog niet',
 pickTitle:'Kies een fles', pickTxt:'In elke fles zit een challenge. Lees de hints en kies.', close:'Sluiten', played2:'al gespeeld',
 challenge:'Challenge {n}', youNeed:'Nodig:', minis:'Kinderen', countdownTxt:'Aftellen van 60 seconden, met piepjes in de laatste 3 seconden.', stopwatchTxt:'Stopwatch. Typ de tijd van elk team in hun vakje hieronder.',
 start:'Start', stop:'Stop', pause:'Pauze', resume:'Verder', reset:'Reset', timeUp:'Tijd is om!',
 results:'Uitslag', resultsTxt:'Vul de uitslag van elk team in, in {u}. {w} wint.', highest:'Hoogste', lowest:'Laagste', pts:'pnt',
 finish:'Challenge klaar: toon het scorebord', backBoard:'Terug naar de stand', recork:'Verkeerde fles? Kurk erop', recorkAsk:'Kurk er weer op? De fles gaat terug op de plank en de uitslag wordt gewist.', recorkYes:'Kurk erop', keepPlaying:'Verder spelen',
 popOpen:'Plop! {n} is open', notNumber:'Typ een getal, zoals 7 of 23,4',
 champs:'Kampioenen van het jaar', backGames:'Terug naar de spelletjes',
 days:'dagen', hours:'uur', min:'min', sec:'sec', toYear:'tot 2027', happy:'Gelukkig Nieuwjaar!',
 allTeams:'Alle teams', logout:'Uitloggen', edit:'Bewerken', members:'Teamleden',
 hostTitle:'Spelleider', unlock:'Ontgrendelen', wrongHost:'Verkeerde pincode.',
 clearAll:'Alle uitslagen wissen en alle flessen dicht', clearAsk:'Alle flessen weer dicht en alle uitslagen wissen? De teams blijven staan.', clearYes:'Opnieuw beginnen', cleared:'Alle flessen zijn weer dicht.',
 remove:'Verwijder', removeAsk:'{n} en hun uitslagen verwijderen?', keep:'Houden',
 saveFail:'Opslaan mislukt: {e}',
 nowPlaying:'Nu bezig', lockedBottle:'Maak eerst de huidige challenge af.', shelfTitle:'De flessen', shelfTxt:'Tik op een lege fles om de uitslag terug te zien.', toBoard:'← Stand', backCur:'Terug naar de challenge', enterTitle:'Uitslag invullen', yourResult:'Jullie uitslag', filled:'Ingevuld: {d} van de {n} teams', waitAll:'Zodra alle teams hun uitslag hebben ingevuld, kunnen jullie de uitslag bekijken.', showResult:'Toon de uitslag', forceResult:'Toon de uitslag toch ({m} nog niet ingevuld)', resultOf:'Uitslag · challenge {n}', noResult:'geen uitslag', editResults:'Uitslag aanpassen', doneEdit:'Klaar', busyBottle:'Er is net al een fles geopend.', lastRound:'laatste challenge', hostEnters:'Als spelleider kun je de uitslag van elk team invullen of verbeteren.', netFail:'controleer je verbinding',
 hostLink:'Spelleider? Log hier in', hostLogin:'Inloggen als spelleider', hostPinLbl:'Pincode spelleider', hostYou:'Je bent spelleider op deze telefoon. Alleen jij kunt het podium tonen, pincodes resetten, teams verwijderen en het spel wissen.', hostOut:'Uitloggen als spelleider',
 noTeamHost:'Je speelt zelf niet mee met een team.', joinToo:'Zelf ook meedoen', resetPin:'Nieuwe pincode', pinReset:'Pincode aangepast', forgotPin:'Pincode vergeten? Vraag de spelleider om een nieuwe.',
 rulesBtn:'Bekijk alle challenges', rulesTitle:'Alle challenges', podiumWait:'De spelleider kroont de kampioenen.', closeLocal:'Sluiten', youHost:'Spelleider', scoreIn:'Score in', wins:'wint'
},
en:{
 title:"New Year's Eve Games", loading:'Loading…', demo:'DEMO with sample data. Sample teams use PIN 1111, the host {h}.',
 welcomeTxt:'Champagne bottles full of silly challenges. Sign up your duo, collect points and become champion of the year.',
 join:'Join the games', haveTeam:'I already have a team', back:'← Back',
 loginTitle:'Pick your team', loginTxt:'Tap your team and enter your PIN.', login:'Log in', pinFor:'PIN for {n}', wrongPin:"That PIN isn't right.", noTeamsYet:'No teams yet. Choose Join the games.',
 newTeam:'Sign up your duo', editTeam:'Edit team', teamName:'Team name', teamPh:'The Midnight Poppers', player1:'Player 1', player2:'Player 2',
 playersLbl:'Players', addPlayer:'+ Add player', playerN:'Player {n}', selfie:'Take a team selfie', selfieAgain:'New selfie',
 pinNew:'Choose a PIN', pinNewHint:'(4 digits, to log in again later)', pinEdit:'New PIN', pinEditHint:'(leave empty to keep it)',
 create:'Create team', save:'Save', cancel:'Cancel', needName:'Give your team a name first.', needPin:'Choose a 4-digit PIN.', nameTaken:'That team name is taken.',
 photoFail:"That photo didn't work. Try again.", welcomeTeam:'Welcome, {n}!', saved:'Saved',
 you:'Playing as', tabGame:'Game', tabTeam:'My team',
 go:'Time for a challenge!', goLeft:'{l} of {t} bottles still corked', allEmpty:'All bottles are empty!', allEmptySub:'Time to crown the champions',
 scoreboard:'Standings', howPoints:'How do points work? ›', hello:'Hi {n}!', helloHost:'Hi game host!', liveTitle:'Now playing: {n}', liveSub:'{d} of {n} teams done · tap to continue', savedAs:'✓ Saved: {v}', stepOf:'Challenge {n} of {t}', pointsTxt:'Each challenge: 1st place 10 points, 2nd 8, 3rd 6, 4th 5, 5th 4, 6th 3, everyone who played at least 2. Ties share the place.',
 played:'played', playedSoFar:'Played so far', playedTxt:'Tap one to check or fix its results.', noTeams:'No teams yet.',
 crownTitle:'Had enough? Crown the champions', crownTxt:'Shows the podium on every screen. You can keep playing afterwards.', crownBtn:'Show the podium', crownAsk:'Show the podium on every screen now?', crownYes:'Yes, crown them', notYet:'Not yet',
 pickTitle:'Pick a bottle', pickTxt:'Every bottle hides a challenge. Read the hints and choose.', close:'Close', played2:'already played',
 challenge:'Challenge {n}', youNeed:'You need:', minis:'Kids', countdownTxt:'60-second countdown, with beeps for the last 3 seconds.', stopwatchTxt:"Stopwatch. Type each team's time into their box below.",
 start:'Start', stop:'Stop', pause:'Pause', resume:'Resume', reset:'Reset', timeUp:"Time's up!",
 results:'Results', resultsTxt:"Enter each team's result in {u}. {w} wins.", highest:'Highest', lowest:'Lowest', pts:'pts',
 finish:'Challenge done: show the scoreboard', backBoard:'Back to the scoreboard', recork:'Wrong bottle? Put the cork back', recorkAsk:'Put the cork back in? The bottle goes back on the shelf and its results are cleared.', recorkYes:'Re-cork', keepPlaying:'Keep playing',
 popOpen:'Pop! {n} is open', notNumber:'Type a number, like 7 or 23.4',
 champs:'Champions of the year', backGames:'Back to the games',
 days:'days', hours:'hours', min:'min', sec:'sec', toYear:'to 2027', happy:'Happy New Year!',
 allTeams:'All teams', logout:'Log out', edit:'Edit', members:'Members',
 hostTitle:'Game host', unlock:'Unlock', wrongHost:'Wrong PIN.',
 clearAll:'Clear all results and cork every bottle', clearAsk:'Cork every bottle again and wipe all results? Teams stay signed up.', clearYes:'Start over', cleared:'Every bottle is corked again.',
 remove:'Remove', removeAsk:'Remove {n} and their results?', keep:'Keep',
 saveFail:'Could not save: {e}',
 nowPlaying:'Now playing', lockedBottle:'Finish the current challenge first.', shelfTitle:'The bottles', shelfTxt:'Tap an open bottle to see its results.', toBoard:'← Standings', backCur:'Back to the challenge', enterTitle:'Enter results', yourResult:'Your result', filled:'Entered: {d} of {n} teams', waitAll:'As soon as every team has entered its result, you can all see the results.', showResult:'Show the results', forceResult:'Show the results anyway ({m} still missing)', resultOf:'Results · challenge {n}', noResult:'no result', editResults:'Edit results', doneEdit:'Done', busyBottle:'Someone just opened a bottle.', lastRound:'last challenge', hostEnters:'As game host you can enter or fix any team’s result.', netFail:'check your connection',
 hostLink:'Game host? Log in here', hostLogin:'Log in as game host', hostPinLbl:'Host PIN', hostYou:'You are the game host on this phone. Only you can show the podium, reset PINs, remove teams and reset the game.', hostOut:'Log out as host',
 noTeamHost:"You're not playing in a team yourself.", joinToo:'Join a team too', resetPin:'New PIN', pinReset:'PIN changed', forgotPin:'Forgot your PIN? Ask the game host for a new one.',
 rulesBtn:'See all challenges', rulesTitle:'All challenges', podiumWait:'The game host crowns the champions.', closeLocal:'Close', youHost:'Game host', scoreIn:'Score in', wins:'wins'
}};

/* ---------------- Challenges ---------------- */
const CH = [
 {id:'c1',dir:1,timer:60,
  nl:{hint:'Neem je luidste stem mee',name:'Blaas het jaar uit',goal:'Meeste kaarsjes uit in 60 seconden',unit:'kaarsjes',
   how:['Zet 10 waxinelichtjes op een rij op tafel en steek ze aan. Ga achter een lijn staan, ongeveer een meter van de tafel.','Je mag alleen blazen terwijl je “GELUKKIG NIEUWJAAR!” roept. Geen kreet, dan ook niet blazen.','Wissel na elke kreet af met je teamgenoot. Tel hoeveel kaarsjes uit zijn als de tijd om is.'],
   need:'10 waxinelichtjes, een lange aansteker',kid:'mogen een halve meter dichterbij staan.'},
  en:{hint:'Bring your loudest voice',name:'Blow Out the Year',goal:'Most candles out in 60 seconds',unit:'candles',
   how:['Line up 10 tealights on a table and light them. Players stand behind a line about a metre away.','You may only blow while shouting “HAPPY NEW YEAR!” at the candles. No shout, no blow.','Partners take turns, one shout each. Count the candles that are out when time is up.'],
   need:'10 tealights, a long lighter',kid:'may stand half a metre closer.'}},
 {id:'c2',dir:-1,timer:0,
  nl:{hint:'Je gezicht doet al het werk',name:'Koekjesgezicht',goal:'Snelste duo dat allebei het koekje opeet',unit:'sec',
   how:['Doe allebei je hoofd achterover en leg een koekje op je voorhoofd.','Op “start” wiebel je het koekje naar je mond, alleen met je gezichtsspieren. Geen handen, geen hulp.','Valt het koekje? Leg het terug op je voorhoofd. De klok stopt als jullie allebei je koekje op hebben. Niet gelukt binnen 90 seconden? Vul dan 90 in.'],
   need:'2 koekjes per speler, plus reserve'},
  en:{hint:'Your face does all the work',name:'Cookie Face',goal:'Fastest duo to eat both cookies',unit:'sec',
   how:['Both players tilt their head back and put a cookie on their forehead.','On “go”, wiggle the cookie down to your mouth using only your face. No hands, no help.','Dropped it? Back on the forehead. The clock stops when both cookies are eaten. Not done in 90 seconds? Score 90.'],
   need:'2 cookies per player, plus spares'}},
 {id:'c4',dir:1,timer:60,
  nl:{hint:'De hype van 2016 is terug',name:'Flessenflip',goal:'Zo vaak mogelijk rechtop in 60 seconden',unit:'flips',
   how:['Vul een plastic flesje voor een derde met water en draai de dop goed dicht.','Gooi het flesje met één draai omhoog, zodat het rechtop landt. Wissel na elke worp af.','Tel hoe vaak het flesje rechtop blijft staan.'],
   need:'1 klein plastic flesje water'},
  en:{hint:'The 2016 hype is back',name:'Bottle Flip',goal:'Most upright landings in 60 seconds',unit:'flips',
   how:['Fill a plastic bottle about a third with water and close it tight.','Flip it once in the air so it lands standing up. Partners take turns.','Count every flip that lands standing.'],
   need:'1 small plastic water bottle'}},
 {id:'c8',dir:-1,timer:0,
  nl:{hint:'Je komt héél dicht bij je teamgenoot',name:'Buikballonrace',goal:'Snelste rondje over het parcours',unit:'sec',
   how:['Blaas samen een ballon op en klem hem tussen jullie buiken. Handen op je rug.','Loop zo het parcours: rond de eettafel en terug, of de route die de spelleider uitzet.','Valt de ballon? Terug naar de start. De klok stopt bij de finish.'],
   need:'Ballonnen, iets om een parcours uit te zetten'},
  en:{hint:"You'll get very close to your teammate",name:'Belly Balloon Run',goal:'Fastest lap of the course',unit:'sec',
   how:['Blow up a balloon together and hold it between your two bellies. Hands behind your backs.','Walk the course: round the dinner table and back, or whatever route the hosts mark out.','Drop it? Back to the start. The clock stops at the finish.'],
   need:'Balloons, something to mark a course'}},
 {id:'c10',dir:-1,timer:0,
  nl:{hint:'Kweek een snor in 3 seconden',name:'Rietjessnor',goal:'Snelste duo met 5 rietjes in de fles',unit:'sec',
   how:['Leg 5 rietjes op tafel en zet een lege fles een paar stappen verderop.','Pak een rietje op door het als een snor tussen je neus en bovenlip te klemmen. Geen handen, geen voeten en niet in je mond.','Breng het naar de fles en laat het erin vallen. Wissel na elk rietje af. Valt het onderweg? Pak het weer op met je snor. De klok stopt als alle 5 rietjes in de fles zitten.'],
   need:'5 rietjes, een lege fles'},
  en:{hint:'Grow a moustache in 3 seconds',name:'Straw Moustache',goal:'Fastest duo to get 5 straws in the bottle',unit:'sec',
   how:['Put 5 straws on the table and an empty bottle a few steps away.','Pick up a straw by clamping it between your nose and upper lip, like a moustache. No hands, no feet, no putting it in your mouth.','Walk it over and drop it into the bottle. Partners take turns, one straw each. Dropped on the way? Pick it up again, moustache-style. The clock stops when all 5 are in.'],
   need:'5 straws, an empty bottle'}},
 {id:'c11',dir:-1,timer:0,
  nl:{hint:'Picasso, maar dan zonder handen',name:'Mondkunst',goal:'Snelst getekende sneeuwpop',unit:'sec',
   how:['Leg een vel papier op tafel. Neem een stift in je mond en doe je handen op je rug.','Speler 1 tekent de 3 bollen van een sneeuwpop en geeft de stift zonder handen door aan speler 2. Speler 2 tekent 2 ogen, een wortelneus en een hoed.','De klok stopt als de sneeuwpop af is. De groep beslist of het echt een sneeuwpop is.'],
   need:'Een stift per team (of veeg hem schoon), papier'},
  en:{hint:'Picasso, but hands-free',name:'Mouth Art',goal:'Fastest finished snowman',unit:'sec',
   how:['Put a sheet of paper on the table. Hold a marker in your mouth. Hands behind your back.','Draw a snowman together: player 1 draws the 3 snowballs, then passes the marker (no hands!) to player 2, who adds 2 eyes, a carrot nose and a hat.','The clock stops when the snowman is complete. The group decides if it counts as a snowman.'],
   need:'A marker per team (or wipe it clean), paper'}},
 {id:'c12',dir:-1,timer:0,
  nl:{hint:'Puffen, blazen en tillen',name:'Ballonlift',goal:'Snelste duo dat alle 6 bekers in elkaar zet',unit:'sec',
   how:['Zet 6 bekers rechtop op een rij. Ieder krijgt een ballon.','Stop je ballon in een beker en blaas hem op tot hij de beker van binnen vastklemt. Til de beker zo op en zet hem in de laatste beker van de rij.','Ga door tot alle 6 bekers in één stapel staan. Raak de bekers nooit met je handen aan. Wissel na elke beker af. Valt er een? Blaas opnieuw en probeer het nog eens.'],
   need:'6 plastic bekers, een ballon per speler'},
  en:{hint:'Huff, puff and lift',name:'Balloon Lift',goal:'Fastest duo to nest all 6 cups',unit:'sec',
   how:['Put 6 cups upright in a row on the table. Each player gets a balloon.','Put the balloon in a cup and blow until it grips the cup from the inside. Lift the cup and drop it into the last cup of the row.','Keep going until all 6 cups sit inside each other in one stack. Never touch a cup with your hands. Partners take turns, one cup each. Dropped one? Blow it back up and try again.'],
   need:'6 plastic cups, a balloon per player'}},
 {id:'c13',dir:-1,timer:0,
  nl:{hint:'Er wordt vanavond gebeten',name:'Uit vissen',goal:'Snelste duo dat het koekje vangt',unit:'sec',
   how:['Knoop een koekje aan een touwtje en maak het touwtje vast aan een zwembadnoodle: dat is je hengel.','De visser wordt geblinddoekt en houdt de hengel vast. De ander zit op een stoel en mag niet naar het koekje toe bewegen of iets aanraken. Alleen aanwijzingen geven mag: links, lager, stop!','De klok stopt als het koekje eraf gebeten is.'],
   need:'Zwembadnoodle, touw, koekjes, een blinddoek of sjaal, een stoel'},
  en:{hint:"Something's biting tonight",name:'Gone Fishing',goal:'Fastest duo to land the cookie',unit:'sec',
   how:["Tie a cookie to a string on the end of a pool noodle: that's your fishing rod.",'The angler is blindfolded and holds the rod. The partner sits on a chair and may not move towards the cookie or touch anything. Only directions allowed: left, lower, stop!','The clock stops when the seated partner bites off the cookie.'],
   need:'Pool noodle, string, cookies, a blindfold or scarf, a chair'}}
];
const PTS = [10,8,6,5,4,3];
const COLS = ['teams','rounds','scores','game'];

/* ---------------- Status ---------------- */
let lang = (() => { try { return localStorage.getItem('nye-lang') } catch { return null } })() || 'nl';
let S = {teams:{}, rounds:{}, scores:{}, game:{}};
let api = null, uid = null, myTeam = null, memberKnown = false, got = new Set(), demo = false;
let screen = 'welcome', tab = 'game', picking = false, view = null, ask = null, formMode = 'join', photo = null, loginSel = null, podiumSeen = null;
const HOSTKEY = 'nye-host:' + PARTY;
let hostOk = (() => { try { return localStorage.getItem(HOSTKEY) === '1' } catch { return false } })();
let editRes = false, peek = false;
let T0 = {cid:null, run:false, t0:0, acc:0, last:-1}, AC = null, wake = null;
const mine = new Set();

const t = (k, v = {}) => String(T[lang][k] ?? T.nl[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
const L = c => c[lang] || c.nl;

function toast(m){ const el = $('#toast'); el.textContent = m; el.style.display = 'block'; clearTimeout(toast.h); toast.h = setTimeout(() => el.style.display = 'none', 3200) }
function fail(e){ console.error(e); toast(t('saveFail', {e: (e && (e.code || e.message)) || t('netFail')})) }
function put(c, id, d){ S[c] = {...S[c], [id]: d}; render(); Promise.resolve().then(() => api.put(c, id, d)).catch(fail) }
function del(c, id){ const o = {...S[c]}; delete o[id]; S[c] = o; render(); return Promise.resolve().then(() => api.del(c, id)).catch(fail) }
function setMember(id){ myTeam = id; render(); Promise.resolve().then(() => api.member(id)).catch(fail) }

/* ---------------- Opslag: Firebase of demo ---------------- */
async function initFirebase(){
  const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const [{initializeApp}, {getAuth, signInAnonymously, onAuthStateChanged}, fs] = await Promise.all([
    import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]);
  const {getFirestore, doc, collection, setDoc, deleteDoc, onSnapshot, runTransaction} = fs;
  const app = initializeApp(firebaseConfig), auth = getAuth(app), db = getFirestore(app);
  const p = (...a) => [db, 'parties', PARTY, ...a];
  api = {
    put: (c, id, d) => setDoc(doc(...p(c, id)), d),
    del: (c, id) => deleteDoc(doc(...p(c, id))),
    claim: cid => runTransaction(db, async tx => {
      const st = doc(...p('game', 'state')), s = await tx.get(st), act = s.exists() ? s.data().active : null;
      if (act && act !== cid) { const r0 = await tx.get(doc(...p('rounds', act))); if (r0.exists() && !r0.data().done) throw new Error('busy') }
      const now = Date.now(); tx.set(st, {active: cid, at: now}); tx.set(doc(...p('rounds', cid)), {at: now, done: false});
    }),
    member: id => id ? setDoc(doc(...p('members', uid)), {teamId: id, at: Date.now()}) : deleteDoc(doc(...p('members', uid)))
  };
  onAuthStateChanged(auth, u => {
    if (!u) { signInAnonymously(auth).catch(fail); return }
    if (uid === u.uid) return;
    uid = u.uid;
    onSnapshot(doc(...p('members', uid)), s => { myTeam = s.exists() ? s.data().teamId : null; memberKnown = true; render() }, fail);
    COLS.forEach(c => onSnapshot(collection(...p(c)), s => { const o = {}; s.forEach(d => o[d.id] = d.data()); onData(c, o) }, fail));
  });
}
async function initDemo(){
  demo = true;
  let o = null; try { o = JSON.parse(localStorage.getItem('nye-demo') || 'null') } catch {}
  if (!o) {
    const now = Date.now(), seed = [['td1', 'De Middernachtknallers', ['Anna', 'Bas', 'Lotte']], ['td2', 'Bubbels & Co', ['Sanne', 'Tim']], ['td3', 'Team Oliebol', ['Mark', 'Eva']]];
    o = {teams: {}, rounds: {c1: {at: now - 3e6, done: true}, c11: {at: now - 2e6, done: true}}, scores: {}, game: {}};
    for (const [id, name, players] of seed) o.teams[id] = {name, players, photo: '', pinHash: await pinHash(id, '1111'), at: now - 4e6 + seed.findIndex(s => s[0] === id)};
    [['c1', 'td1', 7], ['c1', 'td2', 9], ['c1', 'td3', 4], ['c11', 'td1', 39.5], ['c11', 'td2', 61], ['c11', 'td3', 48.2]].forEach(([cid, tid, v]) => o.scores[cid + '_' + tid] = {cid, tid, v});
  }
  COLS.forEach(c => S[c] = o[c] || {});
  uid = 'demo'; myTeam = o.me || null; memberKnown = true; COLS.forEach(c => got.add(c));
  const save = () => { try { localStorage.setItem('nye-demo', JSON.stringify({...S, me: myTeam})) } catch {} };
  api = { put: async () => save(), del: async () => save(), member: async () => save(), claim: async cid => { if (current()) throw new Error('busy'); S.rounds = {...S.rounds, [cid]: {at: Date.now(), done: false}}; save() } };
  render();
}
function onData(c, o){
  if (c === 'rounds' && got.has('rounds')) {
    const fresh = Object.keys(o).filter(k => !S.rounds[k] && !mine.has(k));
    const ch = CH.find(x => fresh.includes(x.id));
    if (ch && !o[ch.id].done) { view = null; peek = false; picking = false; tab = 'game'; toast(t('popOpen', {n: L(ch).name})); scrollTo(0, 0) }
    const fin = CH.find(x => S.rounds[x.id] && !S.rounds[x.id].done && o[x.id] && o[x.id].done);
    if (fin) { view = fin.id; editRes = false; tab = 'game'; scrollTo(0, 0) }
  }
  S[c] = o; got.add(c); render();
}

/* ---------------- Hulpjes ---------------- */
const teamList = () => Object.entries(S.teams).map(([id, x]) => ({id, ...x})).sort((a, b) => (a.at || 0) - (b.at || 0));
const photoOf = x => typeof x.photo === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x.photo) ? x.photo : '';
const initials = n => esc(String(n || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?');
const av = x => { const p = photoOf(x); return p ? `<img class="av" src="${p}" alt="">` : `<div class="av">${initials(x.name)}</div>` };
const plist = x => (Array.isArray(x.players) ? x.players : [x.p1, x.p2, x.p3]).filter(Boolean);
const members = x => { const a = plist(x).map(esc); return a.length > 1 ? a.slice(0, -1).join(', ') + ' & ' + a[a.length - 1] : (a[0] || '') };
const num = v => Number.isFinite(v) ? (Math.round(v * 10) / 10).toString().replace('.', lang === 'nl' ? ',' : '.') : '';
const opened = () => CH.filter(c => S.rounds[c.id]).sort((a, b) => (S.rounds[a.id].at || 0) - (S.rounds[b.id].at || 0));
const current = () => opened().filter(c => !S.rounds[c.id].done).pop();
const roundNo = c => opened().indexOf(c) + 1;
async function hash(s){ const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('') }
const pinHash = (id, pin) => hash(PARTY + ':' + id + ':' + pin);
const me = () => myTeam && S.teams[myTeam] ? {id: myTeam, ...S.teams[myTeam]} : null;

function ranks(cid){
  const c = CH.find(x => x.id === cid);
  const rows = Object.values(S.scores).filter(s => s && s.cid === cid && S.teams[s.tid] && Number.isFinite(s.v));
  rows.sort((a, b) => c.dir * (b.v - a.v));
  const out = {}; let prev = null, place = 0;
  rows.forEach((r, i) => { if (r.v !== prev) { place = i; prev = r.v } out[r.tid] = PTS[place] ?? 2 });
  return out;
}
function totals(){
  const tt = {}, n = {}; teamList().forEach(x => { tt[x.id] = 0; n[x.id] = 0 });
  CH.forEach(c => { if (!S.rounds[c.id]) return; const r = ranks(c.id); for (const k in r) { tt[k] += r[k]; n[k]++ } });
  return teamList().map(x => ({...x, pts: tt[x.id], played: n[x.id]})).sort((a, b) => b.pts - a.pts);
}

/* ---------------- Geluid & scherm ---------------- */
function audio(){ try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch {} try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC } catch { return null } }
addEventListener('pointerdown', function unlock(){ const a = audio(); if (a) { const b = a.createBuffer(1, 1, 22050), s = a.createBufferSource(); s.buffer = b; s.connect(a.destination); s.start(0) } removeEventListener('pointerdown', unlock) }, {once: true});
function sound(){ const a = audio(); if (!a) return; const t1 = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(900, t1); o.frequency.exponentialRampToValueAtTime(110, t1 + .12); g.gain.setValueAtTime(.7, t1); g.gain.exponentialRampToValueAtTime(.001, t1 + .16); o.connect(g).connect(a.destination); o.start(t1); o.stop(t1 + .17); const len = Math.floor(a.sampleRate * .5), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3) * .35; const n = a.createBufferSource(); n.buffer = buf; const f = a.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 2500; n.connect(f).connect(a.destination); n.start(t1 + .06) }
function beep(fr, dur){ const a = audio(); if (!a) return; const t1 = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.frequency.value = fr; g.gain.setValueAtTime(.35, t1); g.gain.exponentialRampToValueAtTime(.001, t1 + dur); o.connect(g).connect(a.destination); o.start(t1); o.stop(t1 + dur) }
async function keepAwake(on){ try { if (on && !wake && navigator.wakeLock) wake = await navigator.wakeLock.request('screen'); if (!on && wake) { await wake.release(); wake = null } } catch {} }

/* ---------------- Tekenen ---------------- */
function applyLang(){
  document.documentElement.lang = lang;
  document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
}

function clockTick(){
  const d = new Date(2027, 0, 1) - new Date(), m = $('#clock'), pill = $('#cpill'), p = $('#pmid');
  if (d <= 0) { m.className = 'clock ny'; m.textContent = t('happy'); pill.textContent = '2027!'; if (p) p.textContent = t('happy'); return }
  const s = Math.floor(d / 1000), v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
  const lb = [t('days'), t('hours'), t('min'), t('sec')], pad = x => String(x).padStart(2, '0');
  m.className = 'clock';
  m.innerHTML = v.map((x, i) => `<div><b>${i ? pad(x) : x}</b><span>${lb[i]}</span></div>`).join('');
  pill.innerHTML = (v[0] ? `<b>${v[0]}d</b> ` : '') + `${pad(v[1])}:${pad(v[2])}:${pad(v[3])}`;
  pill.setAttribute('aria-label', `${v[0]} ${t('days')} ${v[1]} ${t('hours')} ${v[2]} ${t('min')} ${t('toYear')}`);
  if (p) p.textContent = (v[0] ? v[0] + ' ' + t('days') + ' ' : '') + `${v[1]}:${pad(v[2])}:${pad(v[3])} ${t('toYear')}`;
}

function bottleSVG(){ return `<svg viewBox="0 0 60 170" aria-hidden="true"><g class="cork"><rect x="22" y="1" width="16" height="19" rx="5" fill="#d9a066"/><rect x="22" y="12" width="16" height="3" fill="#b57f45"/></g><path d="M24 18h12v32c0 9 15 15 15 36v70a8 8 0 0 1-8 8H17a8 8 0 0 1-8-8V86c0-21 15-27 15-36z" fill="#2B6A55"/><path class="foil" d="M23 16h14v34c0 4-14 4-14 0z" fill="#FFC94D"/><path d="M15 94c2-9 5-14 8-18" stroke="#ffffff55" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="13" y="104" width="34" height="38" rx="4" fill="#FFF7EA"/><text x="30" y="133" text-anchor="middle" font-size="26" font-weight="800" fill="#FF4D8D" font-family="Fredoka,sans-serif">?</text></svg>` }

function bottles(shelf){
  const cur = current();
  return CH.map((c, i) => {
    const rd = S.rounds[c.id], x = L(c);
    let cls = '', lb = '“' + esc(x.hint) + '”', dis = false;
    if (rd && !rd.done) { cls = ' cur'; lb = `<b>${t('nowPlaying')}</b><br>${esc(x.name)}`; dis = !shelf }
    else if (rd) { cls = ' open'; lb = esc(x.name); dis = !shelf }
    else if (cur) cls = ' lock';
    return `<button class="b k${i % 4}${cls}" data-b="${c.id}" style="--d:${(i * .37) % 3}s" ${dis ? 'disabled' : ''}>${bottleSVG()}<span class="lb">${lb}</span></button>`;
  }).join('');
}
function renderRack(){ $('#rack').innerHTML = bottles(false) }

function pop(c, b){
  sound(); mine.add(c.id);
  document.querySelectorAll('.b').forEach(x => x.disabled = true);
  if (b) { b.classList.add('popping'); for (let i = 0; i < 16; i++) { const s = document.createElement('span'); s.className = 'fz'; const a = -Math.PI / 2 + (Math.random() - .5) * 1.8, r = 50 + Math.random() * 80; s.style.setProperty('--x', Math.cos(a) * r + 'px'); s.style.setProperty('--y', Math.sin(a) * r + 'px'); s.style.animationDelay = Math.random() * .15 + 's'; b.appendChild(s) } }
  const claimed = api.claim(c.id).then(() => true, e => { mine.delete(c.id); if (String(e && e.message) === 'busy') toast(t('busyBottle')); else fail(e); return false });
  setTimeout(async () => { const ok = await claimed; picking = false; view = null; peek = false; if (ok) { if (!S.rounds[c.id]) S.rounds = {...S.rounds, [c.id]: {at: Date.now(), done: false}}; T0 = {cid: c.id, run: false, t0: 0, acc: 0, last: -1} } render(); scrollTo(0, 0) }, 900);
}

const required = c => teamList().filter(x => (x.at || 0) <= ((S.rounds[c.id] || {}).at || Infinity));
const scoreOf = (cid, tid) => S.scores[cid + '_' + tid];
const resultTxt = (c, s) => s ? num(s.v) + ' ' + esc(L(c).unit) : `<span class="muted">${t('noResult')}</span>`;
function scoreRow(c, tm){ const s = scoreOf(c.id, tm.id); return `<div class="sc${s ? ' ok' : ''}">${av(tm)}<div class="tn">${esc(tm.name)}<span>${members(tm)}</span></div><input class="live" data-t="${tm.id}" data-c="${c.id}" inputmode="decimal" aria-label="${esc(tm.name)}" value="${s ? num(s.v) : ''}" placeholder="${esc(L(c).unit)}"></div>` }
const winTxt = c => `${t('scoreIn')} ${esc(L(c).unit)} · ${c.dir > 0 ? t('highest') : t('lowest')} ${t('wins')}`;

function renderCard(){
  const el = $('#card'), cur = current(), c = view ? CH.find(x => x.id === view) : (peek ? null : cur);
  $('#home').hidden = !!c; el.hidden = !c;
  if (!c) { el.innerHTML = ''; return }
  const x = L(c), done = !!(S.rounds[c.id] && S.rounds[c.id].done), m = me();
  let h = '';
  if (done) {
    const r = ranks(c.id), rows = teamList().map(tm => ({tm, s: scoreOf(c.id, tm.id), p: r[tm.id]}));
    rows.sort((a, b) => (b.p ?? -1) - (a.p ?? -1));
    h += `<button class="back" data-act="backhome">${t('toBoard')}</button><div class="res-hero"><div class="n">${t('resultOf', {n: roundNo(c)})}</div><h2>${esc(x.name)}</h2><span class="goal">${esc(x.goal)}</span></div>`;
    if (editRes && hostOk) h += `<div class="entry">${teamList().map(tm => scoreRow(c, tm)).join('')}<button class="btn done" data-act="editres">${t('doneEdit')}</button></div>`;
    else {
      let place = 0, prev = null;
      h += rows.map((o, i) => { if (o.p !== prev) { place = i + 1; prev = o.p } return `<div class="rr${o.p != null && place === 1 ? ' first' : ''}${o.tm.id === myTeam ? ' me' : ''}"><div class="pl">${o.p != null ? place : '–'}</div>${av(o.tm)}<div class="tn">${esc(o.tm.name)}<span>${resultTxt(c, o.s)}</span></div><div class="gain">+${o.p || 0}</div></div>` }).join('');
      if (hostOk) h += `<button class="ghost wide" data-act="editres" style="margin-top:8px">${t('editResults')}</button>`;
    }
    h += `<button class="btn done" data-act="backhome">${t('backBoard')}</button>`;
  } else {
    const req = required(c), filled = req.filter(tm => scoreOf(c.id, tm.id)), missing = req.length - filled.length;
    h += `<div class="ctop"><button class="back" data-act="peek">${t('toBoard')}</button><span class="n">${t('stepOf', {n: roundNo(c), t: CH.length})}</span></div>`;
    h += `<div class="chero"><div class="hint">“${esc(x.hint)}”</div><h2>${esc(x.name)}</h2><span class="goal">${esc(x.goal)}</span></div>`;
    h += `<ol class="steps">${x.how.map(y => `<li>${esc(y)}</li>`).join('')}</ol><div class="facts" style="margin-top:14px"><div class="fact"><b>${t('youNeed')}</b><span>${esc(x.need)}</span></div>${x.kid ? `<div class="fact"><b>${t('minis')}</b><span>${esc(x.kid)}</span></div>` : ''}</div>`;
    h += `<div class="timer"><div id="tclock"></div><div class="bs"><button class="btn" data-act="tgo" id="tgo"></button><button class="ghost" data-act="treset">${t('reset')}</button></div><p>${c.timer ? t('countdownTxt') : t('stopwatchTxt').split('.')[0] + '.'}</p></div>`;
    h += `<div class="entry"><h3>${hostOk ? t('enterTitle') : t('yourResult')}</h3><p class="sub">${hostOk ? t('hostEnters') + ' ' : ''}${winTxt(c)}</p>`;
    if (hostOk) h += teamList().map(tm => scoreRow(c, tm)).join('');
    else if (m) { const s = scoreOf(c.id, m.id); h += `<div class="mine"><label class="unitbox"><input id="myscore" inputmode="decimal" value="${s ? num(s.v) : ''}" placeholder="0" aria-label="${t('yourResult')}"><span>${esc(x.unit)}</span></label><button class="btn" data-act="savemine">${t('save')}</button></div>${s ? `<p class="saved">${t('savedAs', {v: num(s.v) + ' ' + esc(x.unit)})}</p>` : ''}` }
    h += `<div class="prog"><b>${t('filled', {d: filled.length, n: req.length})}</b><div class="bar"><i style="width:${req.length ? Math.round(filled.length / req.length * 100) : 0}%"></i></div><div class="chips">${req.map(tm => `<span class="chip${scoreOf(c.id, tm.id) ? ' ok' : ''}">${scoreOf(c.id, tm.id) ? '✓ ' : ''}${esc(tm.name)}</span>`).join('')}</div></div>`;
    if (!missing && req.length) h += `<button class="btn co done" data-act="finish">${t('showResult')}</button>`;
    else { h += `<p class="wait">${t('waitAll')}</p>`; if (hostOk) h += `<button class="ghost done" data-act="finish">${t('forceResult', {m: missing})}</button>` }
    h += '</div>';
    const anyScore = Object.values(S.scores).some(s => s.cid === c.id);
    if (hostOk || !anyScore) h += ask && ask.k === 'recork' ? `<div class="ask"><p>${t('recorkAsk')}</p><div><button class="btn co" data-act="recorkyes">${t('recorkYes')}</button><button class="ghost" data-act="nope">${t('keepPlaying')}</button></div></div>` : `<button class="link" data-act="recork" style="display:block;margin:14px auto 0">${t('recork')}</button>`;
  }
  el.innerHTML = h;
  if (T0.cid !== c.id) T0 = {cid: c.id, run: false, t0: 0, acc: 0, last: -1};
  tDraw();
}

const fmt = s => { s = Math.ceil(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') };
const tEl = () => T0.acc + (T0.run ? performance.now() - T0.t0 : 0);
function tDraw(){
  const el = $('#tclock'), b = $('#tgo'); if (!el) return; const c = CH.find(x => x.id === T0.cid); if (!c) return;
  const e = tEl() / 1000;
  if (c.timer) {
    const left = Math.max(0, c.timer - e); el.textContent = fmt(left); el.classList.toggle('hot', left <= 10 && left > 0);
    if (T0.run) { const s = Math.ceil(left); if (s !== T0.last) { T0.last = s; if (s <= 3 && s > 0) beep(880, .15) } if (left <= 0) { T0.run = false; T0.acc = c.timer * 1000; beep(520, .9); toast(t('timeUp')); keepAwake(false) } }
  } else el.textContent = e.toFixed(1).replace('.', lang === 'nl' ? ',' : '.') + 's';
  b.textContent = T0.run ? (c.timer ? t('pause') : t('stop')) : (tEl() > 0 && !(c.timer && e >= c.timer) ? t('resume') : t('start'));
}
setInterval(() => { if (T0.run) tDraw() }, 100);

function lastGain(tid){ const done = opened().filter(c => S.rounds[c.id].done), c = done[done.length - 1]; if (!c) return ''; const g = ranks(c.id)[tid]; return `<small${g ? '' : ' class="z"'} title="${t('lastRound')}">+${g || 0}</small>` }
function renderHome(){
  const m = me(), left = CH.length - opened().length, cur = current();
  $('#who').innerHTML = m ? `${av(m)}<div><b>${t('hello', {n: esc(m.name)})}</b><span>${members(m)}${hostOk ? ` · <span class="star">★ ${t('youHost')}</span>` : ''}</span></div>` : hostOk ? `<div><b>${t('helloHost')}</b><span class="star">★ ${t('youHost')}</span></div>` : '';
  const mini = `<svg viewBox="0 0 60 170" aria-hidden="true"><path d="M24 18h12v32c0 9 15 15 15 36v70a8 8 0 0 1-8 8H17a8 8 0 0 1-8-8V86c0-21 15-27 15-36z" fill="#2B6A55"/><path d="M23 16h14v34c0 4-14 4-14 0z" fill="#FFC94D"/><rect x="13" y="104" width="34" height="38" rx="4" fill="#FFFFFF"/></svg>`;
  if (cur) { const req = required(cur), d = req.filter(tm => scoreOf(cur.id, tm.id)).length; $('#status').innerHTML = `<button class="cta live" data-act="tocur"><strong>${t('liveTitle', {n: esc(L(cur).name)})}</strong><span>${t('liveSub', {d, n: req.length})}</span>${mini}</button>` }
  else if (left) $('#status').innerHTML = `<button class="cta" data-act="openpick"><strong>${t('go')}</strong><span>${t('goLeft', {l: left, t: CH.length})}</span>${mini}</button>`;
  else $('#status').innerHTML = `<div class="cta off"><strong>${t('allEmpty')}</strong><span>${t('allEmptySub')}</span></div>`;
  $('#shelf').innerHTML = bottles(true);
  const tt = totals();
  let place = 0, prev = null;
  $('#board').innerHTML = tt.length ? tt.map((x, i) => { if (x.pts !== prev) { place = i + 1; prev = x.pts } return `<div class="row${x.pts && place <= 3 ? ' p' + place : ''}${x.id === myTeam ? ' me' : ''}"><div class="rk">${place}</div>${av(x)}<div class="tn">${esc(x.name)}<span>${members(x)}</span></div><div class="tot">${x.pts}${lastGain(x.id)}</div></div>` }).join('') : `<div class="empty">${t('noTeams')}</div>`;
  $('#crownbox').innerHTML = !hostOk ? '' : `<div class="crown"><h2>${t('crownTitle')}</h2><p>${t('crownTxt')}</p>${ask && ask.k === 'crown' ? `<p style="color:var(--ink);font-weight:700;margin:0 0 10px">${t('crownAsk')}</p><div class="acts" style="margin:0"><button class="btn" data-act="crownyes">${t('crownYes')}</button><button class="ghost" data-act="nope">${t('notYet')}</button></div>` : `<button class="btn" data-act="crown">${t('crownBtn')}</button>`}</div>`;
}

function renderTeamTab(){
  const m = me(), editing = formMode === 'edit' && screen === 'app', box = $('#mybox');
  box.hidden = editing;
  if (!editing) box.innerHTML = m
    ? `<div class="me-card">${av(m)}<div><h2>${esc(m.name)}</h2><div class="muted">${members(m)}</div></div></div><div class="acts"><button class="btn" data-act="edit">${t('edit')}</button><button class="ghost" data-act="logout">${t('logout')}</button></div>`
    : `<p style="margin:0">${t('noTeamHost')}</p><div class="acts"><button class="btn" data-act="tojoin">${t('joinToo')}</button></div>`;
  const tl = teamList();
  $('#teamlist').innerHTML = tl.length ? tl.map(x => {
    let extra = '';
    if (ask && ask.id === x.id && ask.k === 'del') extra = `<div class="ask"><p>${t('removeAsk', {n: esc(x.name)})}</p><div><button class="btn co" data-act="delyes">${t('remove')}</button><button class="ghost" data-act="nope">${t('keep')}</button></div></div>`;
    if (ask && ask.id === x.id && ask.k === 'pin') extra = `<div class="ask"><p>${t('resetPin')}: ${esc(x.name)}</p><div><input type="tel" id="rpin" class="pin" inputmode="numeric" maxlength="4" autocomplete="off" style="width:140px;height:44px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg)"><button class="btn" data-act="pinyes">${t('save')}</button><button class="ghost" data-act="nope">${t('cancel')}</button></div></div>`;
    return `<div class="tl">${av(x)}<div class="tn">${esc(x.name)}<span>${members(x)}</span></div><div class="hb">${hostOk ? `<button class="ghost" data-act="pin" data-t="${x.id}">${t('resetPin')}</button><button class="ghost" data-act="deltm" data-t="${x.id}">${t('remove')}</button>` : ''}</div>${extra}</div>`;
  }).join('') : `<div class="empty">${t('noTeams')}</div>`;
  const hb = $('#hostbox'); hb.hidden = !hostOk;
  if (hostOk) hb.innerHTML = `<h2>${t('youHost')}</h2><p class="muted small" style="margin:0">${t('hostYou')}</p><div class="acts"><button class="btn" data-act="rules">${t('rulesBtn')}</button>${ask && ask.k === 'clear' ? '' : `<button class="ghost" data-act="clear">${t('clearAll')}</button>`}<button class="ghost" data-act="hostout">${t('hostOut')}</button></div>${ask && ask.k === 'clear' ? `<div class="ask"><p>${t('clearAsk')}</p><div><button class="btn co" data-act="clearyes">${t('clearYes')}</button><button class="ghost" data-act="nope">${t('cancel')}</button></div></div>` : ''}`;
}

function renderRules(on){
  const el = $('#rules'); el.hidden = !on; if (!on) { el.innerHTML = ''; return }
  el.innerHTML = `<div class="in"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px"><h2 style="font-size:clamp(34px,9vw,46px);color:var(--ch)">${t('rulesTitle')}</h2><button class="ghost" data-act="rulesclose">${t('close')}</button></div>${CH.map((c, i) => { const x = L(c); return `<div class="rc"><div class="hint">${i + 1} · “${esc(x.hint)}”</div><h3>${esc(x.name)}</h3><span class="goal">${esc(x.goal)}</span><ol>${x.how.map(y => `<li>${esc(y)}</li>`).join('')}</ol><div class="facts"><div class="fact"><b>${t('youNeed')}</b><span>${esc(x.need)}</span></div>${x.kid ? `<div class="fact"><b>${t('minis')}</b><span>${esc(x.kid)}</span></div>` : ''}<div class="fact"><b>${t('scoreIn')}</b><span>${esc(x.unit)} · ${c.dir > 0 ? t('highest') : t('lowest')} ${t('wins')} · ${c.timer ? '60 s' : 'stopwatch'}</span></div></div></div>` }).join('')}<button class="btn" data-act="rulesclose" style="width:100%;min-height:52px">${t('close')}</button></div>`;
}

function renderLogin(){
  const tl = teamList();
  $('#loginpick').innerHTML = tl.length ? tl.map(x => `<button data-act="lsel" data-t="${x.id}" class="${loginSel === x.id ? 'on' : ''}">${av(x)}${esc(x.name)}</button>`).join('') : `<div class="empty" style="grid-column:1/-1">${t('noTeamsYet')}</div>`;
  const s = loginSel && S.teams[loginSel];
  $('#loginpin').hidden = !s;
  if (s) $('#lpinlab').textContent = t('pinFor', {n: s.name});
}

function placeForm(){
  const f = $('#tf'), home = screen === 'join' ? $('#formhome') : $('#formapp');
  const show = screen === 'join' || (screen === 'app' && formMode === 'edit');
  f.hidden = !show;
  if (show && f.parentElement !== home) home.appendChild(f);
  const edit = formMode === 'edit';
  $('#ft').textContent = edit ? t('editTeam') : t('newTeam');
  $('#fsave').textContent = edit ? t('save') : t('create');
  $('#pinlab').textContent = edit ? t('pinEdit') : t('pinNew');
  $('#pinhint').textContent = edit ? t('pinEditHint') : t('pinNewHint');
  $('#fcancel').hidden = !edit;
  document.querySelector('[data-act="photo"]').textContent = photo ? t('selfieAgain') : t('selfie');
}

let confettiOn = false;
function renderPodium(){
  const meta = S.game.meta || {}, el = $('#podium'), on = screen === 'app' && !!meta.podium && podiumSeen !== meta.at;
  el.hidden = !on;
  if (!on) { document.querySelectorAll('.cf').forEach(x => x.remove()); confettiOn = false; return }
  const tt = totals(), [a, b, c] = tt;
  const st = (x, p) => x ? `<div class="st p${p}">${av(x)}<div class="nm">${esc(x.name)}</div><div class="pt">${x.pts} ${t('pts')}</div><div class="block">${p}</div></div>` : '<div></div>';
  el.innerHTML = `<h2>${t('champs')}</h2><div class="sub" id="pmid"></div><div class="pod">${st(b, 2)}${st(a, 1)}${st(c, 3)}</div>${tt.length > 3 ? `<div class="rest">${tt.slice(3).map((x, i) => `<div><span>${i + 4}. ${esc(x.name)}</span><b>${x.pts}</b></div>`).join('')}</div>` : ''}<div class="acts" style="justify-content:center;margin-top:28px">${hostOk ? `<button class="btn" data-act="back">${t('backGames')}</button>` : `<button class="ghost" data-act="podclose">${t('closeLocal')}</button>`}</div>`;
  if (!confettiOn) { confettiOn = true; const cols = ['#FFC94D', '#FF4D8D', '#FFFFFF', '#2ED3B7', '#8A7BFF']; for (let i = 0; i < 40; i++) { const s = document.createElement('i'); s.className = 'cf'; s.style.left = Math.random() * 100 + 'vw'; s.style.background = cols[i % 4]; s.style.animationDuration = 3 + Math.random() * 4 + 's'; s.style.animationDelay = -Math.random() * 6 + 's'; document.body.appendChild(s) } }
  clockTick();
}

const busy = s => { const a = document.activeElement; return a && a.tagName === 'INPUT' && a.closest(s) };
function render(){
  const ready = memberKnown && COLS.every(c => got.has(c));
  $('#loading').hidden = ready;
  $('#demo').hidden = !demo;
  if (demo) $('#demo').innerHTML = `${esc(t('demo', {h: HOST_PIN}))} <button data-act="rules">${t('rulesBtn')}</button>`;
  const m = me();
  if (ready) {
    if (m && screen !== 'app' && screen !== 'join') { screen = 'app'; formMode = 'view' }
    if (m && screen === 'join' && formMode === 'join') { screen = 'app'; formMode = 'view' }
    if (!m && !hostOk && screen === 'app') { screen = 'welcome'; formMode = 'join' }
  }
  ['welcome', 'join', 'login', 'host', 'app'].forEach(s => $('#s-' + s).hidden = !ready || screen !== s);
  $('#nav').hidden = !(ready && screen === 'app');
  if (!ready) return;
  placeForm();
  if (screen === 'login') renderLogin();
  if (screen === 'app') {
    document.querySelectorAll('[data-tab]').forEach(s => s.hidden = s.dataset.tab !== tab);
    document.querySelectorAll('[data-tab-btn]').forEach(b => b.classList.toggle('on', b.dataset.tabBtn === tab));
    if (view && !S.rounds[view]) view = null;
    if (current()) picking = false;
    $('#pick').hidden = !picking; if (picking) renderRack();
    if (!busy('#card')) renderCard();
    renderHome();
    if (!busy('#teamlist')) renderTeamTab();
  } else $('#pick').hidden = true;
  renderPodium();
}

/* ---------------- Formulier ---------------- */
function showPrev(){ $('#prev').innerHTML = photo ? `<img class="av" src="${photo}" alt="" style="width:76px;height:76px">` : '?'; placeForm() }
function setPlayers(arr){
  const a = [...arr]; while (a.length < 2) a.push('');
  const box = $('#players');
  box.innerHTML = a.map((_, i) => `<input type="text" class="pl" maxlength="24" aria-label="${t('playerN', {n: i + 1})}" placeholder="${t('playerN', {n: i + 1})}">`).join('');
  box.querySelectorAll('.pl').forEach((el, i) => el.value = a[i]);
  $('#addpl').hidden = a.length >= 6;
}
const getPlayers = () => [...document.querySelectorAll('#players .pl')].map(el => el.value.trim());
function resetForm(mode){ formMode = mode; photo = null; $('#tf').reset(); $('#ferr').textContent = ''; setPlayers([]); showPrev() }
function shrink(file){ return new Promise((res, rej) => { const img = new Image(), u = URL.createObjectURL(file); img.onload = () => { const s = Math.min(img.naturalWidth, img.naturalHeight), cv = document.createElement('canvas'); cv.width = cv.height = 240; cv.getContext('2d').drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, 240, 240); URL.revokeObjectURL(u); res(cv.toDataURL('image/jpeg', .75)) }; img.onerror = () => { URL.revokeObjectURL(u); rej() }; img.src = u }) }
function takePhoto(){
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.setAttribute('capture', 'user'); i.style.display = 'none';
  i.onchange = async () => { const f = i.files[0]; i.remove(); if (!f) return; try { photo = await shrink(f); showPrev() } catch { $('#ferr').textContent = t('photoFail') } };
  document.body.appendChild(i); i.click();
}
$('#tf').addEventListener('submit', async e => {
  e.preventDefault();
  const name = $('#tn').value.trim(), pin = $('#pin').value.trim(), edit = formMode === 'edit', err = $('#ferr');
  if (!name) { err.textContent = t('needName'); $('#tn').focus(); return }
  const id = edit ? myTeam : 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  if (teamList().some(x => x.id !== id && x.name.trim().toLowerCase() === name.toLowerCase())) { err.textContent = t('nameTaken'); return }
  if ((!edit || pin) && !/^\d{4}$/.test(pin)) { err.textContent = t('needPin'); $('#pin').focus(); return }
  const old = S.teams[id] || {};
  const data = {name, players: getPlayers().filter(Boolean), photo: photo || '', pinHash: pin ? await pinHash(id, pin) : old.pinHash, at: old.at || Date.now()};
  put('teams', id, data);
  if (!edit) { setMember(id); tab = 'game'; toast(t('welcomeTeam', {n: name})); scrollTo(0, 0) } else toast(t('saved'));
  resetForm('view'); render();
});

async function doLogin(){
  const s = loginSel && S.teams[loginSel], pin = $('#lpin').value.trim();
  if (!s) return;
  if (await pinHash(loginSel, pin) !== s.pinHash) { $('#lerr').textContent = t('wrongPin'); $('#lpin').select(); return }
  const n = s.name; $('#lpin').value = ''; $('#lerr').textContent = ''; loginSel = null; tab = 'game';
  setMember(Object.keys(S.teams).find(k => S.teams[k] === s)); toast(t('welcomeTeam', {n})); scrollTo(0, 0);
}
$('#lpin').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin() });
$('#hpin').addEventListener('keydown', e => { if (e.key === 'Enter') document.querySelector('[data-act=host]').click() });

/* ---------------- Klikken ---------------- */
document.addEventListener('click', e => {
  const lb = e.target.closest('[data-lang]');
  if (lb) { lang = lb.dataset.lang; try { localStorage.setItem('nye-lang', lang) } catch {} applyLang(); clockTick(); render(); return }
  const tb = e.target.closest('[data-tab-btn]');
  if (tb) { tab = tb.dataset.tabBtn; ask = null; if (formMode === 'edit') resetForm('view'); render(); scrollTo(0, 0); return }
  const bt = e.target.closest('[data-b]');
  if (bt) {
    if (bt.disabled) return; const c = CH.find(x => x.id === bt.dataset.b); if (!c) return; const rd = S.rounds[c.id];
    if (rd && !rd.done) { peek = false; view = null; render(); scrollTo(0, 0); return }
    if (rd) { view = c.id; editRes = false; render(); scrollTo(0, 0); return }
    if (current()) { toast(t('lockedBottle')); return }
    pop(c, bt); return }
  const a = e.target.closest('[data-act]'); if (!a) return; const k = a.dataset.act;
  const act = {
    tojoin(){ screen = 'join'; resetForm('join'); render(); setTimeout(() => $('#tn').focus(), 50) },
    tologin(){ screen = 'login'; loginSel = null; render() },
    towelcome(){ screen = hostOk ? 'app' : 'welcome'; render() },
    tohost(){ screen = 'host'; render(); setTimeout(() => $('#hpin').focus(), 50) },
    lsel(){ loginSel = a.dataset.t; $('#lerr').textContent = ''; render(); setTimeout(() => $('#lpin').focus(), 50) },
    dologin(){ doLogin() },
    photo(){ takePhoto() },
    addpl(){ setPlayers([...getPlayers(), '']); const l = document.querySelectorAll('#players .pl'); l[l.length - 1].focus() },
    edit(){ const m = me(); if (!m) return; resetForm('edit'); $('#tn').value = m.name || ''; setPlayers(plist(m)); photo = photoOf(m) || null; showPrev(); render() },
    canceledit(){ resetForm('view'); render() },
    logout(){ resetForm('join'); screen = hostOk ? 'app' : 'welcome'; setMember(null) },
    nope(){ ask = null; render() },
    openpick(){ if (a.disabled) return; picking = true; ask = null; render(); $('#pick').scrollTo(0, 0) },
    closepick(){ picking = false; render() },
    tgo(){ const c = CH.find(x => x.id === T0.cid); if (T0.run) { T0.acc = tEl(); T0.run = false; keepAwake(false) } else { if (c.timer && tEl() >= c.timer * 1000) T0.acc = 0; T0.t0 = performance.now(); T0.run = true; T0.last = -1; beep(660, .12); keepAwake(true) } tDraw() },
    treset(){ T0 = {cid: T0.cid, run: false, t0: 0, acc: 0, last: -1}; keepAwake(false); tDraw() },
    finish(){ const c = current(); if (!c) return; T0.run = false; keepAwake(false); ask = null; view = c.id; editRes = false; put('rounds', c.id, {...S.rounds[c.id], done: true}); scrollTo(0, 0) },
    peek(){ peek = true; render(); scrollTo(0, 0) },
    tocur(){ peek = false; view = null; render(); scrollTo(0, 0) },
    savemine(){ saveMine() },
    editres(){ editRes = !editRes; renderCard() },
    view(){ view = a.dataset.c; render(); scrollTo(0, 0) },
    backhome(){ view = null; editRes = false; render(); scrollTo(0, 0) },
    recork(){ ask = {k: 'recork'}; renderCard() },
    recorkyes(){ const c = current(); ask = null; if (!c) return; mine.delete(c.id); view = null; Object.keys(S.scores).filter(x => S.scores[x].cid === c.id).forEach(x => del('scores', x)); del('rounds', c.id); if (S.game.state) del('game', 'state') },
    crown(){ if (!hostOk) return; ask = {k: 'crown'}; renderHome() },
    crownyes(){ ask = null; put('game', 'meta', {podium: true, at: Date.now()}) },
    back(){ put('game', 'meta', {podium: false, at: Date.now()}) },
    host(){ if ($('#hpin').value.trim() === String(HOST_PIN)) { hostOk = true; try { localStorage.setItem(HOSTKEY, '1') } catch {} $('#hpin').value = ''; screen = 'app'; tab = 'team'; render(); scrollTo(0, 0) } else toast(t('wrongHost')) },
    hostout(){ hostOk = false; ask = null; try { localStorage.removeItem(HOSTKEY) } catch {} if (!me()) screen = 'welcome'; render() },
    pin(){ ask = {k: 'pin', id: a.dataset.t}; renderTeamTab(); setTimeout(() => $('#rpin') && $('#rpin').focus(), 50) },
    async pinyes(){ const id = ask.id, v = $('#rpin').value.trim(); if (!/^\d{4}$/.test(v)) { toast(t('needPin')); return } ask = null; put('teams', id, {...S.teams[id], pinHash: await pinHash(id, v)}); toast(t('pinReset')) },
    rules(){ renderRules(true); $('#rules').scrollTo(0, 0) },
    rulesclose(){ renderRules(false) },
    podclose(){ podiumSeen = (S.game.meta || {}).at; render() },
    deltm(){ ask = {k: 'del', id: a.dataset.t}; renderTeamTab() },
    delyes(){ const id = ask.id; ask = null; Object.keys(S.scores).filter(x => S.scores[x].tid === id).forEach(x => del('scores', x)); del('teams', id) },
    clear(){ ask = {k: 'clear'}; renderTeamTab() },
    async clearyes(){ ask = null; view = null; mine.clear(); for (const x of Object.keys(S.scores)) await del('scores', x); for (const x of Object.keys(S.rounds)) await del('rounds', x); if (S.game.meta) await del('game', 'meta'); if (S.game.state) await del('game', 'state'); toast(t('cleared')) }
  };
  act[k] && act[k]();
});

document.addEventListener('change', e => {
  const i = e.target; if (!i.classList.contains('live')) return;
  const cid = i.dataset.c, tid = i.dataset.t, raw = i.value.trim().replace(',', '.');
  if (raw === '') { if (S.scores[cid + '_' + tid]) del('scores', cid + '_' + tid); return }
  const v = parseFloat(raw); if (!Number.isFinite(v)) { toast(t('notNumber')); return }
  put('scores', cid + '_' + tid, {cid, tid, v});
});
$('#card').addEventListener('focusout', () => setTimeout(() => { if (!busy('#card')) renderCard() }, 0));
$('#card').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('live')) e.target.blur(); if (e.key === 'Enter' && e.target.id === 'myscore') saveMine() });
function saveMine(){
  const c = current(), m = me(), i = $('#myscore'); if (!c || !m || !i) return;
  const raw = i.value.trim().replace(',', '.');
  if (raw === '') { if (scoreOf(c.id, m.id)) del('scores', c.id + '_' + m.id); return }
  const v = parseFloat(raw); if (!Number.isFinite(v)) { toast(t('notNumber')); return }
  i.blur(); put('scores', c.id + '_' + m.id, {cid: c.id, tid: m.id, v});
}

/* ---------------- Start ---------------- */
applyLang(); clockTick(); setInterval(clockTick, 1000); render();
if (firebaseConfig.apiKey && firebaseConfig.projectId) initFirebase().catch(err => { fail(err) });
else initDemo();
