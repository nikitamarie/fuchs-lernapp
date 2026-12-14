/* Eingebautes Übungspaket „2. Deutscharbeit: Rezept“ (Klasse 3, Niedersachsen – Texte schreiben: Anleitung/Rezept).
   Checkliste der Lehrerin: sinnvolle Verben, zweigeteilte Verben, Du-Form, Satzanfänge, Aufbau eines Rezepts, Materialien und Zutaten.
   Die App denkt sich die Aufgaben selbst aus – ohne KI, ohne Internet, beliebig viele. */
(function () {
  var rz = F.rz = {};
  rz.GEN = 'rezept';
  rz.TITEL = '2. Deutscharbeit: Rezept';
  rz.FACH = 'deutsch';
  rz.TOPICS = [
    { id: 'aufbau', name: 'Aufbau eines Rezepts', n: 18 },
    { id: 'zutaten', name: 'Materialien und Zutaten', n: 20 },
    { id: 'verben', name: 'Sinnvolle Verben', n: 20 },
    { id: 'zweiteilig', name: 'Zweigeteilte Verben', n: 20 },
    { id: 'duform', name: 'Du-Form', n: 20 },
    { id: 'satzanfang', name: 'Satzanfänge', n: 18 }
  ];
  var R = F.randInt, pick = F.rand;
  var sample = function (arr, n, not) { return F.shuffle(arr.filter(function (x) { return (not || []).indexOf(x) < 0; })).slice(0, n); };
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  var auswahl = function (frage, richtig, falsch, hilfe, erkl) {
    var opts = [richtig];
    falsch.forEach(function (f) { if (opts.indexOf(f) < 0) opts.push(f); });
    return { typ: 'auswahl', frage: frage, optionen: opts, antwort: richtig, hilfe: hilfe || '', erklaerung: erkl || '', loesungsweg: [] };
  };
  var eingabe = function (frage, antwort, hilfe, erkl) {
    return { typ: 'eingabe', frage: frage, optionen: [], antwort: antwort, hilfe: hilfe || '', erklaerung: erkl || '', loesungsweg: [] };
  };
  /* Teile in die richtige Reihenfolge bringen (antippen) */
  var ordnen = function (frage, teile, sep, start, hilfe, erkl) {
    return { typ: 'ordnen', frage: frage, teile: teile, sep: sep, start: start || '', antwort: teile.join(sep), hilfe: hilfe || '', erklaerung: erkl || '', loesungsweg: [] };
  };

  /* ---------------- Wortschatz ---------------- */
  rz.ZUTATEN = ['Mehl', 'Zucker', 'Eier', 'Milch', 'Butter', 'Salz', 'Äpfel', 'Bananen', 'Quark', 'Honig', 'Haferflocken', 'Nudeln', 'Käse', 'Tomaten',
    'Kakaopulver', 'Backpulver', 'Zitronensaft', 'Sahne', 'Erdbeeren', 'Joghurt', 'Schinken', 'Öl'];
  rz.MATERIAL = ['Schüssel', 'Messer', 'Schneidebrett', 'Schneebesen', 'Löffel', 'Topf', 'Pfanne', 'Backblech', 'Messbecher', 'Waage', 'Reibe',
    'Sparschäler', 'Pfannenwender', 'Kelle', 'Mixer', 'Schere', 'Teller', 'Gabel', 'Nudelholz', 'Sieb'];
  rz.GERAET = [
    ['das Mehl abzuwiegen', 'Waage'], ['die Kartoffeln zu schälen', 'Sparschäler'], ['den Käse zu reiben', 'Reibe'], ['den Teig auszurollen', 'Nudelholz'],
    ['250 ml Milch abzumessen', 'Messbecher'], ['den Pfannkuchen zu wenden', 'Pfannenwender'], ['die Nudeln abzugießen', 'Sieb'],
    ['die Sahne steif zu schlagen', 'Mixer'], ['den Teig glatt zu rühren', 'Schneebesen'], ['die Gurke in Scheiben zu schneiden', 'Messer'],
    ['den Schnittlauch klein zu schneiden', 'Schere'], ['die Suppe in den Teller zu füllen', 'Kelle'], ['die Plätzchen im Ofen zu backen', 'Backblech']
  ];
  rz.MENGEN = [['g', 'Gramm'], ['kg', 'Kilogramm'], ['ml', 'Milliliter'], ['l', 'Liter'], ['EL', 'Esslöffel'], ['TL', 'Teelöffel'], ['Stk.', 'Stück']];

  /* sinnvolle (genaue) Verben: Satz, richtiges Verb, unpassende Verben */
  rz.SINN = [
    ['Du ___ die Kartoffeln mit dem Sparschäler.', 'schälst', ['backst', 'trinkst', 'gießt']],
    ['Du ___ die Gurke mit dem Messer in Scheiben.', 'schneidest', ['rührst', 'gießt', 'kochst']],
    ['Du ___ die Milch in den Messbecher.', 'gießt', ['schneidest', 'schälst', 'knetest']],
    ['Du ___ den Teig mit dem Schneebesen glatt.', 'rührst', ['schneidest', 'schälst', 'wäschst']],
    ['Du ___ den Kuchen 30 Minuten im Ofen.', 'bäckst', ['schälst', 'gießt', 'schneidest']],
    ['Du ___ das Obst unter kaltem Wasser.', 'wäschst', ['bäckst', 'knetest', 'rührst']],
    ['Du ___ den Brotteig mit den Händen.', 'knetest', ['gießt', 'schälst', 'trinkst']],
    ['Du ___ die Nudeln zehn Minuten in Salzwasser.', 'kochst', ['schälst', 'knetest', 'schneidest']],
    ['Du ___ den Käse mit der Reibe.', 'reibst', ['gießt', 'kochst', 'trinkst']],
    ['Du ___ etwas Öl in der Pfanne.', 'erhitzt', ['schälst', 'knetest', 'wäschst']],
    ['Du ___ Zucker über die Erdbeeren.', 'streust', ['schälst', 'knetest', 'kochst']],
    ['Du ___ die Sahne mit dem Mixer steif.', 'schlägst', ['schälst', 'schneidest', 'gießt']],
    ['Du ___ die Tomatensoße auf dem Pizzateig.', 'verteilst', ['trinkst', 'schälst', 'wäschst']],
    ['Du ___ die Zwiebel in kleine Würfel.', 'schneidest', ['gießt', 'rührst', 'trinkst']],
    ['Du ___ Mehl, Zucker und Eier in einer großen Schüssel.', 'mischst', ['schälst', 'schneidest', 'trinkst']],
    ['Du ___ den Pfannkuchen mit dem Pfannenwender.', 'wendest', ['schälst', 'reibst', 'knetest']],
    ['Du ___ die Bananen mit der Gabel.', 'zerdrückst', ['gießt', 'kochst', 'wäschst']],
    ['Du ___ den Topf auf den Herd.', 'stellst', ['schälst', 'reibst', 'knetest']],
    ['Du ___ die Apfelstücke auf den Teig.', 'legst', ['trinkst', 'reibst', 'gießt']],
    ['Du ___ den Teig mit dem Nudelholz dünn.', 'rollst', ['gießt', 'schälst', 'trinkst']]
  ];
  /* zweigeteilte (trennbare) Verben */
  rz.TRENN = [
    ['umrühren', 'rührst', 'um', 'den Teig gut', 'rühren'], ['abwiegen', 'wiegst', 'ab', '200 g Mehl', 'wiegen'], ['hinzufügen', 'fügst', 'hinzu', 'zwei Eier', 'fügen'],
    ['dazugeben', 'gibst', 'dazu', 'eine Prise Salz', 'geben'], ['einfüllen', 'füllst', 'ein', 'den Teig in die Form', 'füllen'], ['abgießen', 'gießt', 'ab', 'die Nudeln', 'gießen'],
    ['vorheizen', 'heizt', 'vor', 'den Backofen', 'heizen'], ['umdrehen', 'drehst', 'um', 'den Pfannkuchen', 'drehen'], ['abwaschen', 'wäschst', 'ab', 'das Obst', 'waschen'],
    ['aufschneiden', 'schneidest', 'auf', 'die Melone', 'schneiden'], ['ausrollen', 'rollst', 'aus', 'den Teig', 'rollen'], ['aufschlagen', 'schlägst', 'auf', 'die Eier', 'schlagen'],
    ['abschmecken', 'schmeckst', 'ab', 'die Soße mit Salz', 'schmecken'], ['hineinlegen', 'legst', 'hinein', 'die Bananenscheiben', 'legen'],
    ['ausstechen', 'stichst', 'aus', 'die Plätzchen', 'stechen'], ['auspressen', 'presst', 'aus', 'die Zitrone', 'pressen'], ['abtrocknen', 'trocknest', 'ab', 'die Äpfel', 'trocknen'],
    ['zudecken', 'deckst', 'zu', 'den Topf', 'decken'], ['anbraten', 'brätst', 'an', 'die Zwiebeln', 'braten'], ['einschalten', 'schaltest', 'ein', 'den Herd', 'schalten']
  ];
  rz.NICHT_TRENN = ['schälen', 'waschen', 'backen', 'schneiden', 'kochen', 'rühren', 'mischen', 'kneten', 'würzen', 'reiben', 'verteilen', 'erhitzen'];
  /* Du-Form: Grundform, du, ich, er/sie/man, Satzrest */
  rz.DU = [
    ['waschen', 'wäschst', 'wasche', 'wäscht', 'die Äpfel'], ['schälen', 'schälst', 'schäle', 'schält', 'die Kartoffeln'], ['schneiden', 'schneidest', 'schneide', 'schneidet', 'die Gurke in Scheiben'],
    ['mischen', 'mischst', 'mische', 'mischt', 'Mehl und Zucker'], ['geben', 'gibst', 'gebe', 'gibt', 'das Mehl in die Schüssel'], ['nehmen', 'nimmst', 'nehme', 'nimmt', 'eine große Schüssel'],
    ['rühren', 'rührst', 'rühre', 'rührt', 'den Teig'], ['kneten', 'knetest', 'knete', 'knetet', 'den Teig'], ['gießen', 'gießt', 'gieße', 'gießt', 'die Milch in den Topf'],
    ['streuen', 'streust', 'streue', 'streut', 'Zucker auf den Kuchen'], ['verteilen', 'verteilst', 'verteile', 'verteilt', 'die Soße auf der Pizza'], ['legen', 'legst', 'lege', 'legt', 'die Äpfel auf das Blech'],
    ['braten', 'brätst', 'brate', 'brät', 'das Spiegelei in der Pfanne'], ['halten', 'hältst', 'halte', 'hält', 'die Schüssel mit einer Hand'], ['füllen', 'füllst', 'fülle', 'füllt', 'den Teig in die Form'],
    ['reiben', 'reibst', 'reibe', 'reibt', 'den Käse'], ['stellen', 'stellst', 'stelle', 'stellt', 'den Topf auf den Herd'], ['schlagen', 'schlägst', 'schlage', 'schlägt', 'die Sahne steif'],
    ['wiegen', 'wiegst', 'wiege', 'wiegt', 'das Mehl'], ['essen', 'isst', 'esse', 'isst', 'den Obstsalat'], ['lassen', 'lässt', 'lasse', 'lässt', 'den Kuchen abkühlen'],
    ['würzen', 'würzt', 'würze', 'würzt', 'die Suppe mit Salz'], ['schmelzen', 'schmilzt', 'schmelze', 'schmilzt', 'die Schokolade im Topf']
  ];
  rz.ANFANG = { erst: ['Zuerst', 'Als Erstes', 'Am Anfang'], mitte: ['Dann', 'Danach', 'Anschließend', 'Als Nächstes', 'Jetzt', 'Nun'], ende: ['Zum Schluss', 'Zuletzt', 'Am Ende'] };
  /* kleine Rezepte: Zutaten, Material, Schritte in fester Reihenfolge */
  rz.REZEPTE = [
    { titel: 'Obstsalat', zutaten: ['1 Apfel', '1 Banane', '1 Orange', '100 g Weintrauben', '1 EL Zitronensaft'], material: ['Schneidebrett', 'Messer', 'Schüssel', 'Löffel'],
      schritte: ['Du wäschst den Apfel und die Weintrauben.', 'Du schneidest den Apfel, die Banane und die Orange in kleine Stücke.', 'Du gibst alle Stücke in die Schüssel.', 'Du träufelst den Zitronensaft darüber und rührst um.'] },
    { titel: 'Pfannkuchen', zutaten: ['250 g Mehl', '3 Eier', '500 ml Milch', '1 Prise Salz', '2 EL Öl'], material: ['Schüssel', 'Schneebesen', 'Pfanne', 'Kelle', 'Pfannenwender'],
      schritte: ['Du gibst Mehl, Eier, Milch und Salz in die Schüssel.', 'Du verrührst alles mit dem Schneebesen zu einem glatten Teig.', 'Du erhitzt etwas Öl in der Pfanne.', 'Du gibst eine Kelle Teig in die Pfanne.', 'Du wendest den Pfannkuchen nach zwei Minuten.'] },
    { titel: 'Bananenmilch', zutaten: ['1 Banane', '250 ml Milch', '1 TL Honig'], material: ['Messer', 'Messbecher', 'Mixer', 'Glas'],
      schritte: ['Du schälst die Banane.', 'Du schneidest die Banane in Stücke.', 'Du gibst die Bananenstücke, die Milch und den Honig in den Mixer.', 'Du mixt alles schaumig.', 'Du gießt die Bananenmilch in ein Glas.'] },
    { titel: 'Kräuterquark', zutaten: ['250 g Quark', '3 EL Milch', '1 Bund Schnittlauch', '1 Prise Salz'], material: ['Schüssel', 'Löffel', 'Schere'],
      schritte: ['Du wäschst den Schnittlauch.', 'Du schneidest den Schnittlauch mit der Schere klein.', 'Du rührst Quark, Milch und Schnittlauch in der Schüssel glatt.', 'Zum Schluss schmeckst du den Quark mit Salz ab.'] },
    { titel: 'Apfel-Müsli', zutaten: ['4 EL Haferflocken', '1 Apfel', '150 ml Milch'], material: ['Reibe', 'Schale', 'Löffel'],
      schritte: ['Du wäschst den Apfel.', 'Du reibst den Apfel mit der Reibe.', 'Du mischst den Apfel mit den Haferflocken in der Schale.', 'Du gießt die Milch darüber.'] },
    { titel: 'Kakao', zutaten: ['250 ml Milch', '2 TL Kakaopulver', '1 TL Zucker'], material: ['Topf', 'Löffel', 'Tasse'],
      schritte: ['Du gießt die Milch in den Topf.', 'Du erwärmst die Milch auf dem Herd.', 'Du rührst das Kakaopulver und den Zucker hinein.', 'Du gießt den Kakao in eine Tasse.'] },
    { titel: 'Nudeln mit Tomatensoße', zutaten: ['250 g Nudeln', '1 Glas Tomatensoße', '1 TL Salz', '50 g Käse'], material: ['großer Topf', 'Sieb', 'Reibe', 'Teller'],
      schritte: ['Du kochst Wasser mit Salz in einem großen Topf.', 'Du gibst die Nudeln in das kochende Wasser.', 'Du gießt die Nudeln nach zehn Minuten in das Sieb ab.', 'Du verteilst die Soße über die Nudeln.', 'Zum Schluss streust du geriebenen Käse darüber.'] },
    { titel: 'Pizza-Toast', zutaten: ['4 Scheiben Toast', '4 EL Tomatensoße', '4 Scheiben Schinken', '100 g Käse'], material: ['Backblech', 'Löffel', 'Reibe'],
      schritte: ['Du legst die Toastscheiben auf das Backblech.', 'Du bestreichst den Toast mit Tomatensoße.', 'Du belegst den Toast mit Schinken und Käse.', 'Du backst die Toasts zehn Minuten im Ofen.'] }
  ];
  var TEILE = ['Überschrift', 'Zutaten', 'Material', 'Zubereitung'];

  /* ---------------- Generatoren ---------------- */
  var G = rz.GEN_FN = {};

  G.aufbau = function (s) {
    var r = pick(rz.REZEPTE), f;
    if (s === 'leicht') {
      f = R(0, 2);
      if (f === 0) return auswahl('Was steht in einem Rezept ganz oben?', 'die Überschrift (der Name des Gerichts)', ['die Zubereitung', 'die Zutaten', 'ein Bild vom Koch'],
        'Woran erkennst du sofort, was gekocht wird?', 'Ganz oben steht die Überschrift, z. B. „' + r.titel + '“. Dann kommen Zutaten und Material, zum Schluss die Zubereitung.');
      if (f === 1) return ordnen('Bring die Teile eines Rezepts in die richtige Reihenfolge.', ['Überschrift', 'Zutaten und Material', 'Zubereitung (Arbeitsschritte)'], ' → ', '',
        'Erst steht da, was es gibt. Dann, was du brauchst. Dann, wie es geht.', 'Ein Rezept hat drei Teile: Überschrift → Zutaten und Material („Das brauchst du“) → Zubereitung („So geht’s“).');
      var x = pick([[pick(r.zutaten), 'Zutaten'], [pick(r.material), 'Material'], [r.titel, 'Überschrift'], [pick(r.schritte), 'Zubereitung']]);
      return auswahl('In welchen Teil des Rezepts gehört: „' + x[0] + '“?', x[1], TEILE.filter(function (t) { return t !== x[1]; }),
        'Ist es etwas zum Essen, ein Gerät, der Name oder ein Arbeitsschritt?', '„' + x[0] + '“ gehört zu: ' + x[1] + '.');
    }
    if (s === 'mittel') {
      f = R(0, 2);
      if (f === 0) {
        var n = Math.min(4, r.schritte.length), st = r.schritte.slice(0, n);
        return ordnen('Rezept „' + r.titel + '“: Bring die Arbeitsschritte in die richtige Reihenfolge.', st, ' → ', '',
          'Überlege: Was muss man zuerst machen, damit man weitermachen kann?', 'Richtige Reihenfolge: ' + st.join(' ') );
      }
      if (f === 1) return auswahl('Warum stehen bei den Zutaten Mengenangaben wie „' + pick(r.zutaten) + '“?', 'Damit man weiß, wie viel man braucht.',
        ['Damit das Rezept länger ist.', 'Damit man weiß, wie es schmeckt.', 'Damit man weiß, wer es gekocht hat.'], 'Was passiert, wenn du zu viel Salz nimmst?', 'Mit Mengenangaben gelingt das Rezept: Man weiß genau, wie viel man nimmt.');
      return auswahl('Was gehört NICHT in ein Rezept?', pick(['Es war einmal eine Prinzessin.', 'Gestern war ich im Zoo.', 'Mein Hund heißt Bello.', 'Ich spiele gern Handball.']),
        [pick(r.zutaten), pick(r.material), pick(r.schritte)], 'Ein Rezept erklärt nur, wie man etwas kocht oder backt.', 'In ein Rezept gehören nur Überschrift, Zutaten, Material und Arbeitsschritte – keine Geschichten.');
    }
    // schwer: was fehlt?
    var fehlt = pick(['Zutaten', 'Material', 'Überschrift']);
    var txt = (fehlt === 'Überschrift' ? '' : r.titel + ' – ') + (fehlt === 'Zutaten' ? '' : 'Zutaten: ' + r.zutaten.slice(0, 3).join(', ') + '. ') +
      (fehlt === 'Material' ? '' : 'Material: ' + r.material.slice(0, 3).join(', ') + '. ') + 'Zubereitung: ' + r.schritte[0] + ' …';
    return auswahl('Lies das Rezept: „' + txt + '“ Welcher Teil fehlt?', fehlt, TEILE.filter(function (t) { return t !== fehlt; }),
      'Prüfe der Reihe nach: Überschrift? Zutaten? Material? Zubereitung?', 'Es fehlt: ' + fehlt + '. Ein vollständiges Rezept hat Überschrift, Zutaten, Material und Zubereitung.');
  };

  G.zutaten = function (s) {
    var f;
    if (s === 'leicht') {
      f = R(0, 2);
      if (f === 0) {
        var z = R(0, 1) ? pick(rz.ZUTATEN) : pick(rz.MATERIAL), istZ = rz.ZUTATEN.indexOf(z) >= 0;
        return auswahl('Ist „' + z + '“ eine Zutat oder ein Material (Gerät)?', istZ ? 'Zutat' : 'Material (Gerät)', [istZ ? 'Material (Gerät)' : 'Zutat'],
          'Zutaten kann man essen oder trinken. Material braucht man zum Arbeiten.', z + (istZ ? ' kann man essen – es ist eine Zutat.' : ' ist ein Gerät zum Arbeiten – es gehört zum Material.'));
      }
      if (f === 1) return auswahl('Welches Wort ist eine Zutat?', pick(rz.ZUTATEN), sample(rz.MATERIAL, 3), 'Was davon kann man essen?', 'Zutaten sind Lebensmittel, z. B. Mehl, Milch oder Äpfel.');
      return auswahl('Welches Wort gehört zum Material (Geräte)?', pick(rz.MATERIAL), sample(rz.ZUTATEN, 3), 'Was davon kann man NICHT essen?', 'Material sind Geräte, z. B. Schüssel, Löffel oder Messer.');
    }
    if (s === 'mittel') {
      f = R(0, 1);
      if (f === 0) {
        var g = pick(rz.GERAET);
        return auswahl('Was brauchst du, um ' + g[0] + '?', g[1], sample(rz.GERAET.map(function (x) { return x[1]; }), 3, [g[1]]),
          'Stell dir vor, du stehst in der Küche. Welches Gerät nimmst du?', 'Um ' + g[0] + ', brauchst du: ' + g[1] + '.');
      }
      var m = pick(rz.MENGEN);
      return auswahl('Im Rezept steht „' + R(2, 5) * (m[0] === 'g' || m[0] === 'ml' ? 50 : 1) + ' ' + m[0] + '“. Was bedeutet „' + m[0] + '“?', m[1],
        sample(rz.MENGEN.map(function (x) { return x[1]; }), 3, [m[1]]), 'Das ist eine Abkürzung für eine Mengenangabe.', '„' + m[0] + '“ ist die Abkürzung für ' + m[1] + '.');
    }
    // schwer: Welche Zutat fehlt in der Liste? (steht in der Zubereitung)
    var wortOf = function (z) { return z.replace(/^[\d\s]+(g|ml|EL|TL|kg|l|Prise|Bund|Glas|Scheiben)?\s*/, ''); };
    var norm = function (x) { return x.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u'); };
    var kand = [];
    rz.REZEPTE.forEach(function (rr) { rr.zutaten.forEach(function (z, i) { if (rr.schritte.join(' ').indexOf(wortOf(z)) >= 0) kand.push([rr, i]); }); });
    var k = pick(kand), r = k[0], idx = k[1], fehlt = r.zutaten[idx], wort = wortOf(fehlt);
    var rest = r.zutaten.filter(function (x, i) { return i !== idx; });
    var alles = norm(r.zutaten.join(' ') + ' ' + r.schritte.join(' '));
    var andere = sample(rz.ZUTATEN.filter(function (z) { return alles.indexOf(norm(z).slice(0, 4)) < 0; }), 3);
    return auswahl('Rezept „' + r.titel + '“. Zutaten: ' + rest.join(', ') + '. Zubereitung: ' + r.schritte.join(' ') + ' – Welche Zutat fehlt in der Liste?',
      wort, andere, 'Lies die Zubereitung genau: Welche Zutat kommt dort vor, steht aber nicht in der Liste?', 'In der Liste fehlt: ' + fehlt + '.');
  };

  G.verben = function (s) {
    var v = pick(rz.SINN);
    if (s === 'leicht') return auswahl('Welches Verb passt? „' + v[0] + '“', v[1], v[2], 'Was macht man mit dem Gerät oder der Zutat?', '„' + v[0].replace('___', v[1]) + '“');
    if (s === 'mittel') return auswahl('Im Rezept steht: „' + v[0].replace('___', 'machst') + '“ Das klingt ungenau. Welches Verb ist genauer?', v[1], v[2],
      '„machen“ sagt nicht, WAS du tust. Welches Verb beschreibt es genau?', 'Genauer: „' + v[0].replace('___', v[1]) + '“ – sinnvolle Verben sagen genau, was du tun musst.');
    // schwer: Grundform des genauen Verbs eintippen
    var du = rz.DU.filter(function (d) { return d[1] === v[1]; })[0];
    if (du && R(0, 1)) return eingabe('Welches Verb passt? Schreib die Grundform (wie im Wörterbuch): „' + v[0] + '“ (Es fängt mit „' + du[0].charAt(0) + '“ an.)', du[0],
      'Die Grundform endet auf -en, z. B. „schneiden“.', '„' + v[0].replace('___', v[1]) + '“ – Grundform: ' + du[0]);
    var falsch = pick(['macht', 'tut']);
    return auswahl('Welcher Satz ist für ein Rezept am besten?', v[0].replace('___', v[1]), [v[0].replace('___', falsch === 'macht' ? 'machst' : 'tust'), v[0].replace('___', v[2][0]), v[0].replace('___', 'hast')],
      'Nimm das Verb, das genau sagt, was zu tun ist.', '„' + v[0].replace('___', v[1]) + '“ ist genau und passt.');
  };

  G.zweiteilig = function (s) {
    var t = pick(rz.TRENN), inf = t[0], du = t[1], teil = t[2], obj = t[3];
    var richtig = 'Du ' + du + ' ' + obj + ' ' + teil + '.';
    if (s === 'leicht') {
      if (R(0, 1)) return auswahl('Welcher Satz ist richtig?', richtig,
        ['Du ' + teil + du + ' ' + obj + '.', 'Du ' + du + ' ' + teil + ' ' + obj + '.', 'Du ' + t[4] + ' ' + obj + ' ' + teil + '.'],
        '„' + inf + '“ ist ein zweigeteiltes Verb. Ein Teil kommt ans Satzende.', 'Bei „' + inf + '“ wandert „' + teil + '“ ans Ende: ' + richtig);
      return auswahl('Welches Verb ist ein zweigeteiltes Verb?', inf, sample(rz.NICHT_TRENN, 3, [t[4]]),
        'Zweigeteilte Verben haben vorne einen kleinen Teil, z. B. um-, ab-, ein-, aus-, dazu-.', '„' + inf + '“ teilt sich im Satz: „' + richtig + '“');
    }
    if (s === 'mittel') {
      if (R(0, 1)) return eingabe('Welches Wort fehlt am Satzende? „Du ' + du + ' ' + obj + ' ___.“ (' + inf + ')', teil,
        'Schau dir die Grundform „' + inf + '“ an. Welcher Teil steht vorne?', '„' + inf + '“: ' + richtig);
      return eingabe('Wie heißt die Grundform von „' + du + ' … ' + teil + '“? Satz: „' + richtig + '“', inf,
        'Setze den Teil vom Satzende vorne an das Verb und mach daraus die Grundform auf -en.', 'Aus „' + du + ' … ' + teil + '“ wird die Grundform „' + inf + '“.');
    }
    // schwer: Satz mit Satzanfang aus Wörtern bauen
    var anf = pick(rz.ANFANG.mitte.concat(['Zuerst', 'Zum Schluss']));
    return ordnen('Bau den Satz richtig zusammen. Er beginnt mit „' + anf + '“. (Verb: ' + inf + ')', [du, 'du', obj, teil + '.'], ' ', anf,
      'Nach „' + anf + '“ kommt zuerst das Verb, dann „du“. Der zweite Teil des Verbs steht ganz am Ende.', anf + ' ' + du + ' du ' + obj + ' ' + teil + '.');
  };

  G.duform = function (s) {
    var d = pick(rz.DU), inf = d[0], du = d[1], ich = d[2], er = d[3], rest = d[4];
    if (s === 'leicht') {
      if (R(0, 1)) return auswahl('Welcher Satz steht in der Du-Form?', 'Du ' + du + ' ' + rest + '.', ['Ich ' + ich + ' ' + rest + '.', 'Wir ' + inf + ' ' + rest + '.', 'Man ' + er + ' ' + rest + '.'],
        'Im Rezept sprichst du den Leser direkt an: „Du …“', 'Rezepte schreibst du in der Du-Form: „Du ' + du + ' ' + rest + '.“');
      return auswahl('Welche Form ist richtig? „Du ___ ' + rest + '.“ (' + inf + ')', du, [er, inf, ich],
        'Bei „du“ endet das Verb meistens auf -st.', '„Du ' + du + ' ' + rest + '.“');
    }
    if (s === 'mittel') return eingabe('Schreib das Verb in der Du-Form: „Du ___ ' + rest + '.“ (' + inf + ')', du,
      'Bei „du“ endet das Verb meistens auf -st. Achtung: Manche Verben ändern den Vokal (geben → gibst, waschen → wäschst).', '„Du ' + du + ' ' + rest + '.“');
    var anf = pick(rz.ANFANG.erst.concat(rz.ANFANG.mitte, rz.ANFANG.ende));
    if (R(0, 1)) return eingabe('Schreib das Verb in der Du-Form: „' + anf + ' ___ du ' + rest + '.“ (' + inf + ')', du,
      'Auch nach einem Satzanfang wie „' + anf + '“ heißt es: ' + du + ' du.', '„' + anf + ' ' + du + ' du ' + rest + '.“');
    return auswahl('Verbessere in die Du-Form: „Ich ' + ich + ' ' + rest + '.“', 'Du ' + du + ' ' + rest + '.', ['Du ' + ich + ' ' + rest + '.', 'Du ' + er + ' ' + rest + '.', 'Du ' + inf + ' ' + rest + '.'],
      'Aus „ich“ wird „du“ – und das Verb bekommt die Endung -st.', '„Ich ' + ich + '“ → „Du ' + du + '“');
  };

  G.satzanfang = function (s) {
    var A = rz.ANFANG, d = pick(rz.DU);
    if (s === 'leicht') {
      var f = R(0, 3);
      if (f === 0) return auswahl('Mit welchem Satzanfang beginnst du den ersten Arbeitsschritt?', pick(A.erst), [pick(A.ende), 'Danach', 'Anschließend'],
        'Welches Wort heißt „ganz am Anfang“?', 'Der erste Schritt beginnt z. B. mit „Zuerst“ oder „Als Erstes“.');
      if (f === 1) return auswahl('Mit welchem Satzanfang beginnst du den letzten Arbeitsschritt?', pick(A.ende), [pick(A.erst), 'Danach', 'Dann'],
        'Welches Wort heißt „ganz am Ende“?', 'Der letzte Schritt beginnt z. B. mit „Zum Schluss“ oder „Zuletzt“.');
      if (f === 2) return auswahl('Welcher Satzanfang passt in die Mitte des Rezepts?', pick(A.mitte), [pick(A.erst), pick(A.ende), 'Als Erstes'],
        'In der Mitte geht es weiter – nicht am Anfang und nicht am Ende.', 'In der Mitte passen: Dann, Danach, Anschließend, Als Nächstes, Jetzt, Nun.');
      return auswahl('Welcher Satzanfang passt NICHT in ein Rezept?', pick(['Es war einmal', 'Gestern', 'Plötzlich']), sample(A.mitte.concat(A.erst, A.ende), 3),
        'Ein Rezept ist keine Geschichte.', '„Es war einmal“, „Gestern“ oder „Plötzlich“ passen zu Geschichten – nicht zu Rezepten.');
    }
    if (s === 'mittel') {
      if (R(0, 1)) {
        var m = pick(A.mitte.filter(function (x) { return x !== 'Dann'; }));
        return auswahl('Immer nur „Dann“ ist langweilig. Was passt hier? „Zuerst wäschst du die Äpfel. Dann schälst du sie. ___ schneidest du sie klein.“', m, [pick(A.erst), 'Als Erstes', 'Am Anfang'],
          'Der Satz steht in der Mitte. Nimm einen anderen Satzanfang als „Dann“.', 'Abwechslung macht das Rezept schöner: „' + m + ' schneidest du sie klein.“');
      }
      var anf = pick(A.mitte.concat(A.erst, A.ende));
      return auswahl('Welcher Satz ist richtig?', anf + ' ' + d[1] + ' du ' + d[4] + '.', [anf + ' du ' + d[1] + ' ' + d[4] + '.', anf + ' du ' + d[4] + ' ' + d[1] + '.', anf + ' ' + d[0] + ' du ' + d[4] + '.'],
        'Nach dem Satzanfang kommt zuerst das Verb, dann „du“.', '„' + anf + ' ' + d[1] + ' du ' + d[4] + '.“ – Satzanfang, Verb, du.');
    }
    // schwer: Rezept-Schritte mit Satzanfängen ordnen
    var r = pick(rz.REZEPTE), n = Math.min(4, r.schritte.length);
    var anf2 = [pick(A.erst), pick(['Dann', 'Danach']), pick(['Anschließend', 'Als Nächstes']), pick(A.ende)];
    var st = r.schritte.slice(0, n).map(function (x, i) {
      var t = x.replace(/^Zum Schluss (\S+) du /, 'Du $1 ');
      var m2 = t.match(/^Du (\S+) (.*)$/);
      return m2 ? anf2[i] + ' ' + m2[1] + ' du ' + m2[2] : t;
    });
    return ordnen('Rezept „' + r.titel + '“: Bring die Sätze in die richtige Reihenfolge. Achte auf die Satzanfänge!', st, ' → ', '',
      'Zuerst / Als Erstes → Dann / Danach → Anschließend / Als Nächstes → Zum Schluss / Zuletzt', st.join(' '));
  };

  /* ---------------- Erklärungen (Nachlesen) ---------------- */
  rz.THEMEN = [
    { titel: 'Aufbau eines Rezepts', text: 'Ein Rezept ist eine Anleitung zum Kochen oder Backen. Es hat immer denselben Aufbau.',
      schritte: ['Überschrift: Name des Gerichts, z. B. „Obstsalat“', 'Zutaten: was du essen kannst – mit Mengenangaben (200 g Mehl, 2 Eier)', 'Material: Geräte, die du brauchst (Schüssel, Messer, Löffel)', 'Zubereitung: die Arbeitsschritte in der richtigen Reihenfolge'],
      beispiel: 'Bananenmilch', beispielSchritte: ['Zutaten: 1 Banane, 250 ml Milch, 1 TL Honig', 'Material: Messer, Messbecher, Mixer, Glas', 'Zuerst schälst du die Banane.', 'Dann schneidest du sie in Stücke.', 'Danach gibst du alles in den Mixer und mixt es.', 'Zum Schluss gießt du die Bananenmilch in ein Glas.'] },
    { titel: 'Materialien und Zutaten', text: 'Zutaten kann man essen oder trinken. Material (Geräte) braucht man zum Arbeiten. Bei Zutaten stehen Mengenangaben.',
      schritte: ['Zutaten: Mehl, Milch, Eier, Äpfel, Zucker …', 'Material: Schüssel, Messer, Schneebesen, Topf, Waage …', 'g = Gramm, kg = Kilogramm, ml = Milliliter, l = Liter', 'EL = Esslöffel, TL = Teelöffel, 1 Prise = eine ganz kleine Menge'],
      beispiel: 'Pfannkuchen', beispielSchritte: ['Zutaten: 250 g Mehl, 3 Eier, 500 ml Milch, 1 Prise Salz', 'Material: Schüssel, Schneebesen, Pfanne, Kelle, Pfannenwender'] },
    { titel: 'Sinnvolle Verben', text: 'Nimm genaue Verben, die sagen, was man tun muss. „machen“ oder „tun“ sind zu ungenau.',
      schritte: ['schälen – mit dem Sparschäler', 'schneiden – mit dem Messer', 'rühren – mit dem Löffel oder Schneebesen', 'gießen – Flüssiges wie Milch', 'kneten – Teig mit den Händen', 'reiben – mit der Reibe', 'backen – im Ofen, kochen – im Topf'],
      beispiel: '„Du machst die Kartoffeln.“', beispielSchritte: ['Das ist ungenau.', 'Besser: „Du schälst die Kartoffeln.“'] },
    { titel: 'Zweigeteilte Verben', text: 'Manche Verben teilen sich im Satz. Der kleine vordere Teil wandert ans Satzende.',
      schritte: ['umrühren → Du rührst den Teig um.', 'dazugeben → Du gibst das Salz dazu.', 'abwiegen → Du wiegst das Mehl ab.', 'kleinschneiden → Du schneidest die Äpfel klein.', 'vorheizen → Du heizt den Ofen vor.', 'Achtung: nicht „Du umrührst“!'],
      beispiel: 'einfüllen', beispielSchritte: ['Grundform: einfüllen', 'Im Satz: Du füllst den Teig in die Form ein.'] },
    { titel: 'Du-Form', text: 'Im Rezept sprichst du den Leser direkt an. Das Verb hat bei „du“ meistens die Endung -st.',
      schritte: ['ich schäle → du schälst', 'ich rühre → du rührst', 'Manche Verben ändern sich: geben → du gibst, nehmen → du nimmst, waschen → du wäschst, backen → du bäckst (oder backst)', 'Endet das Verb auf -ß oder -z: gießen → du gießt, würzen → du würzt', 'Nicht wechseln! Nicht „ich“, „wir“ oder „man“ schreiben.'],
      beispiel: 'waschen', beispielSchritte: ['Du wäschst die Äpfel.', 'Zuerst wäschst du die Äpfel.'] },
    { titel: 'Satzanfänge', text: 'Verschiedene Satzanfänge zeigen die Reihenfolge und machen dein Rezept schöner. Nicht jeden Satz mit „Dann“ anfangen!',
      schritte: ['Am Anfang: Zuerst, Als Erstes', 'In der Mitte: Dann, Danach, Anschließend, Als Nächstes, Jetzt, Nun', 'Am Ende: Zum Schluss, Zuletzt', 'Nach dem Satzanfang kommt das Verb, dann „du“: „Danach schneidest du …“'],
      beispiel: 'Obstsalat', beispielSchritte: ['Zuerst wäschst du das Obst.', 'Danach schälst du die Banane.', 'Anschließend schneidest du alles klein.', 'Zum Schluss gibst du alles in die Schüssel.'] },
    { titel: 'Checkliste: So schreibst du ein Rezept', text: 'Prüfe dein Rezept am Ende mit dieser Liste.',
      schritte: ['Hat es eine Überschrift?', 'Stehen alle Zutaten mit Mengenangaben da?', 'Steht das Material da?', 'Sind die Arbeitsschritte in der richtigen Reihenfolge?', 'Habe ich überall die Du-Form benutzt?', 'Habe ich verschiedene Satzanfänge benutzt?', 'Habe ich genaue Verben benutzt (nicht „machen“)?', 'Stehen bei zweigeteilten Verben beide Teile im Satz?'] }
  ];

  /* ---------------- Paket ---------------- */
  rz.make = function (topic, stufe) {
    var a = G[topic.id](stufe);
    if (!a) return null;
    a.id = F.uid(); a.thema = topic.name; a.stufe = stufe;
    return a;
  };
  rz.fill = function (pack, topic, n) {
    var keys = {}, out = 0, tries = 0, stufen = ['leicht', 'mittel', 'schwer'];
    pack.aufgaben.forEach(function (a) { keys[F.taskKey(a)] = 1; });
    while (out < n && tries < n * 40) {
      tries++;
      var a = rz.make(topic, stufen[out % 3]);
      if (!a) continue;
      var k = F.taskKey(a);
      if (keys[k]) continue;
      keys[k] = 1; pack.aufgaben.push(a); out++;
    }
    return out;
  };
  rz.find = function () { return (F.state.packs || []).filter(function (x) { return x.gen === rz.GEN; })[0] || null; };
  rz.isFest = function (name) { return rz.TOPICS.some(function (t) { return F.sameThema(t.name, name); }); };
  rz.nextExam = function () {
    var list = (F.nextExams ? F.nextExams() : []).filter(function (e) { return e.fach === 'deutsch' && F.artOf(e) !== 'diktat'; });
    return list.filter(function (e) { return /rezept|2/i.test(e.titel + ' ' + (e.themen || []).join(' ')); })[0] || list[0] || null;
  };
  rz.autoLink = function (pack) {
    pack = pack || rz.find();
    if (!pack || pack.examId || pack.linkManual) return;
    var e = rz.nextExam();
    if (e) { pack.examId = e.id; rz.repair(pack); F.save(); }
  };
  rz.create = function () {
    var pack = { id: F.uid(), gen: rz.GEN, fach: rz.FACH, titel: rz.TITEL, aufgaben: [], created: Date.now(), best: null, quelle: 'checkliste',
      fuer: 'Klasse 3 · Niedersachsen · Texte schreiben: Rezept (Anleitung)', stats: {}, examId: '', material: [], build: null, checkliste: [], plan: [], themen: [] };
    F.state.packs.push(pack);
    rz.repair(pack);
    rz.autoLink(pack);
    F.save();
    return pack;
  };
  /* fehlende Themen, Aufgaben, Erklärungen und Merkkarten ergänzen */
  rz.repair = function (pack) {
    var fehlte = [];
    var merk = function (n) { if (fehlte.indexOf(n) < 0) fehlte.push(n); };
    pack.checkliste = pack.checkliste || []; pack.plan = pack.plan || []; pack.themen = pack.themen || [];
    rz.TOPICS.forEach(function (t, i) {
      if (pack.checkliste.indexOf(t.name) < 0) { pack.checkliste.splice(Math.min(i, pack.checkliste.length), 0, t.name); merk(t.name); }
      if (!pack.plan.some(function (p) { return p.name === t.name; })) pack.plan.splice(Math.min(i, pack.plan.length), 0, { name: t.name, fotos: [], formate: [], anzahl: t.n });
      var have = pack.aufgaben.filter(function (a) { return a.thema === t.name; }).length;
      if (have < t.n) { rz.fill(pack, t, t.n - have); merk(t.name); }
    });
    rz.THEMEN.forEach(function (t) {
      if (!pack.themen.some(function (x) { return x.titel === t.titel; })) { pack.themen.push({ titel: t.titel, text: t.text, schritte: t.schritte, beispiel: t.beispiel, beispielSchritte: t.beispielSchritte }); merk(t.titel); }
      if (!F.state.notes.some(function (n) { return n.titel === t.titel && n.quelle === rz.TITEL; })) {
        F.state.notes.push({ id: F.uid(), fach: rz.FACH, titel: t.titel, text: t.text, schritte: t.schritte, beispiel: t.beispiel, beispielSchritte: t.beispielSchritte, created: Date.now(), quelle: rz.TITEL });
        merk(t.titel);
      }
    });
    var e = pack.examId && F.getExam ? F.getExam(pack.examId) : null;
    if (e) {
      e.themen = e.themen || [];
      rz.TOPICS.forEach(function (t) { if (!e.themen.some(function (x) { return F.sameThema(x, t.name); })) e.themen.push(t.name); });
    }
    F.save();
    return fehlte;
  };
  rz.ensurePack = function () {
    var pack = rz.find();
    if (!pack) return { pack: rz.create(), neu: true, repariert: [] };
    var rep = rz.repair(pack);
    rz.autoLink(pack);
    return { pack: pack, neu: false, repariert: rep };
  };
  rz.more = function (pack, n) {
    var per = Math.max(2, Math.round(n / rz.TOPICS.length)), added = 0;
    rz.TOPICS.forEach(function (t) {
      added += rz.fill(pack, t, per);
      var pl = (pack.plan || []).filter(function (x) { return x.name === t.name; })[0];
      if (pl) pl.anzahl = pack.aufgaben.filter(function (a) { return a.thema === t.name; }).length;
    });
    F.save();
    return added;
  };

  F.GENS = F.GENS || {};
  F.GENS[rz.GEN] = rz;
})();
