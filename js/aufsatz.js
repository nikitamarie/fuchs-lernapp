/* Schreibwerkstatt „Rezept-Aufsatz“ (Klasse 3, Niedersachsen).
   Grundlage: Kerncurriculum Deutsch Grundschule Niedersachsen (Landtagsfassung 2025), „Texte verfassen“:
   – Schreibstrategie PIRSCH+ (Planen, Ideen sammeln, Reihenfolge festlegen, Schreiben, + Überprüfen und Überarbeiten)
   – Rezept als Anleitung mit sinnvoller Reihenfolge, Wortspeicher mit passenden Verben
   – Bewertung nach Verständlichkeit, Genauigkeit, Folgerichtigkeit, Adressatenorientierung, sprachlicher Richtigkeit
   Das Kind schreibt auf Papier (Schreibschrift), fotografiert und bekommt eine kindgerechte Rückmeldung (Gemini, kostenlos).
   Die Übungsaufgaben „planen und überarbeiten“ entstehen in der App selbst – ohne KI. */
(function () {
  var az = F.az = {};
  var rz = F.rz;
  var pick = F.rand, R = F.randInt;
  var auswahl = function (frage, richtig, falsch, hilfe, erkl) {
    var opts = [richtig];
    falsch.forEach(function (f) { if (opts.indexOf(f) < 0) opts.push(f); });
    return { typ: 'auswahl', frage: frage, optionen: opts, antwort: richtig, hilfe: hilfe || '', erklaerung: erkl || '', loesungsweg: [] };
  };
  var ordnen = function (frage, teile, sep, start, hilfe, erkl) {
    return { typ: 'ordnen', frage: frage, teile: teile, sep: sep, start: start || '', antwort: teile.join(sep), hilfe: hilfe || '', erklaerung: erkl || '', loesungsweg: [] };
  };

  /* ---------------- Schreibaufgaben: Bilderfolge mit Stichwörtern ----------------
     Schritt: [Bild, Stichwort, Verb (du), Verb (er/man), Satzrest, zweiter Verbteil] */
  az.REZ = [
    { id: 'obstsalat', titel: 'Obstsalat', e: '🥗', zutaten: ['1 Apfel', '1 Banane', '1 Orange', '100 g Weintrauben', '1 EL Zitronensaft'], material: ['Schneidebrett', 'Messer', 'Schüssel', 'Löffel'],
      schritte: [['🚰', 'Obst waschen', 'wäschst', 'wäscht', 'das Obst', ''], ['🍌', 'Banane und Orange schälen', 'schälst', 'schält', 'die Banane und die Orange', ''],
        ['🔪', 'Obst in kleine Stücke schneiden', 'schneidest', 'schneidet', 'das Obst in kleine Stücke', ''], ['🥣', 'Stücke in die Schüssel geben', 'gibst', 'gibt', 'die Stücke in die Schüssel', ''],
        ['🍋', 'Zitronensaft dazugeben', 'gibst', 'gibt', 'den Zitronensaft', 'dazu'], ['🥄', 'alles vorsichtig umrühren', 'rührst', 'rührt', 'alles vorsichtig', 'um']] },
    { id: 'pfannkuchen', titel: 'Pfannkuchen', e: '🥞', zutaten: ['250 g Mehl', '3 Eier', '500 ml Milch', '1 Prise Salz', '2 EL Öl'], material: ['Schüssel', 'Schneebesen', 'Pfanne', 'Kelle', 'Pfannenwender', 'Teller'],
      schritte: [['🥣', 'Mehl, Eier, Milch und Salz in die Schüssel geben', 'gibst', 'gibt', 'Mehl, Eier, Milch und Salz in die Schüssel', ''], ['🌀', 'alles mit dem Schneebesen verrühren', 'verrührst', 'verrührt', 'alles mit dem Schneebesen', ''],
        ['🔥', 'Öl in der Pfanne erhitzen', 'erhitzt', 'erhitzt', 'das Öl in der Pfanne', ''], ['🥄', 'eine Kelle Teig in die Pfanne gießen', 'gießt', 'gießt', 'eine Kelle Teig in die Pfanne', ''],
        ['🔄', 'Pfannkuchen nach zwei Minuten umdrehen', 'drehst', 'dreht', 'den Pfannkuchen nach zwei Minuten', 'um'], ['🍽️', 'Pfannkuchen auf einen Teller legen', 'legst', 'legt', 'den Pfannkuchen auf einen Teller', '']] },
    { id: 'bananenmilch', titel: 'Bananenmilch', e: '🍌', zutaten: ['1 Banane', '250 ml Milch', '1 TL Honig'], material: ['Schneidebrett', 'Messer', 'Messbecher', 'Mixer', 'Glas'],
      schritte: [['🍌', 'Banane schälen', 'schälst', 'schält', 'die Banane', ''], ['🔪', 'Banane in Stücke schneiden', 'schneidest', 'schneidet', 'die Banane in Stücke', ''],
        ['🥛', 'Milch abmessen', 'misst', 'misst', '250 ml Milch', 'ab'], ['🌀', 'Banane, Milch und Honig in den Mixer geben', 'gibst', 'gibt', 'die Banane, die Milch und den Honig in den Mixer', ''],
        ['⚡', 'alles schaumig mixen', 'mixt', 'mixt', 'alles schaumig', ''], ['🥤', 'Bananenmilch in ein Glas gießen', 'gießt', 'gießt', 'die Bananenmilch in ein Glas', '']] },
    { id: 'kraeuterquark', titel: 'Kräuterquark', e: '🌿', zutaten: ['250 g Quark', '3 EL Milch', '1 Bund Schnittlauch', '1 Prise Salz'], material: ['Schere', 'Schüssel', 'Löffel'],
      schritte: [['🚰', 'Schnittlauch waschen', 'wäschst', 'wäscht', 'den Schnittlauch', ''], ['✂️', 'Schnittlauch mit der Schere klein schneiden', 'schneidest', 'schneidet', 'den Schnittlauch mit der Schere', 'klein'],
        ['🥣', 'Quark und Milch in die Schüssel geben', 'gibst', 'gibt', 'den Quark und die Milch in die Schüssel', ''], ['🥄', 'alles glatt rühren', 'rührst', 'rührt', 'alles glatt', ''],
        ['🧂', 'Schnittlauch und Salz unterrühren', 'rührst', 'rührt', 'den Schnittlauch und das Salz', 'unter']] },
    { id: 'muesli', titel: 'Apfel-Müsli', e: '🍎', zutaten: ['4 EL Haferflocken', '1 Apfel', '1 TL Honig', '150 ml Milch'], material: ['Reibe', 'Schale', 'Löffel'],
      schritte: [['🚰', 'Apfel waschen', 'wäschst', 'wäscht', 'den Apfel', ''], ['🍏', 'Apfel mit der Reibe reiben', 'reibst', 'reibt', 'den Apfel mit der Reibe', ''],
        ['🥣', 'Haferflocken in die Schale füllen', 'füllst', 'füllt', 'die Haferflocken in die Schale', ''], ['🍯', 'Apfel und Honig dazugeben', 'gibst', 'gibt', 'den Apfel und den Honig', 'dazu'],
        ['🥛', 'Milch darübergießen', 'gießt', 'gießt', 'die Milch', 'darüber']] },
    { id: 'kakao', titel: 'Heißer Kakao', e: '☕', zutaten: ['250 ml Milch', '2 TL Kakaopulver', '1 TL Zucker'], material: ['Topf', 'Löffel', 'Tasse'],
      schritte: [['🥛', 'Milch in den Topf gießen', 'gießt', 'gießt', 'die Milch in den Topf', ''], ['🔥', 'Milch auf dem Herd erwärmen', 'erwärmst', 'erwärmt', 'die Milch auf dem Herd', ''],
        ['🍫', 'Kakaopulver und Zucker einrühren', 'rührst', 'rührt', 'das Kakaopulver und den Zucker', 'ein'], ['☕', 'Kakao in eine Tasse gießen', 'gießt', 'gießt', 'den Kakao in eine Tasse', '']] },
    { id: 'pizzatoast', titel: 'Pizza-Toast', e: '🍕', zutaten: ['4 Scheiben Toast', '4 EL Tomatensoße', '4 Scheiben Schinken', '100 g geriebener Käse'], material: ['Backblech', 'Löffel', 'Topflappen'],
      schritte: [['🍞', 'Toastscheiben auf das Backblech legen', 'legst', 'legt', 'die Toastscheiben auf das Backblech', ''], ['🍅', 'Toast mit Tomatensoße bestreichen', 'bestreichst', 'bestreicht', 'den Toast mit Tomatensoße', ''],
        ['🥓', 'Schinken auf den Toast legen', 'legst', 'legt', 'den Schinken auf den Toast', ''], ['🧀', 'Käse darüberstreuen', 'streust', 'streut', 'den Käse', 'darüber'],
        ['♨️', 'Toasts zehn Minuten im Ofen backen', 'bäckst', 'bäckt', 'die Toasts zehn Minuten im Ofen', '']] },
    { id: 'obstspiesse', titel: 'Obst-Spieße', e: '🍓', zutaten: ['6 Erdbeeren', '1 Banane', '10 Weintrauben'], material: ['Schneidebrett', 'Messer', '4 Holzspieße', 'Teller'],
      schritte: [['🚰', 'Erdbeeren und Weintrauben waschen', 'wäschst', 'wäscht', 'die Erdbeeren und die Weintrauben', ''], ['🍌', 'Banane schälen', 'schälst', 'schält', 'die Banane', ''],
        ['🔪', 'Banane in Scheiben schneiden', 'schneidest', 'schneidet', 'die Banane in Scheiben', ''], ['🍢', 'Obst abwechselnd auf die Spieße stecken', 'steckst', 'steckt', 'das Obst abwechselnd auf die Spieße', ''],
        ['🍽️', 'Spieße auf einen Teller legen', 'legst', 'legt', 'die Spieße auf einen Teller', '']] },
    { id: 'brotgesicht', titel: 'Lustiges Brot-Gesicht', e: '🥪', zutaten: ['1 Scheibe Brot', '1 EL Frischkäse', '1 Stück Gurke', '1 Tomate', '1 Kästchen Kresse'], material: ['Schneidebrett', 'Messer', 'Teller'],
      schritte: [['🍞', 'Brot mit Frischkäse bestreichen', 'bestreichst', 'bestreicht', 'die Brotscheibe mit Frischkäse', ''], ['🥒', 'Gurke waschen', 'wäschst', 'wäscht', 'die Gurke', ''],
        ['🔪', 'Gurke in Scheiben schneiden', 'schneidest', 'schneidet', 'die Gurke in Scheiben', ''], ['👀', 'zwei Gurkenscheiben als Augen auflegen', 'legst', 'legt', 'zwei Gurkenscheiben als Augen', 'auf'],
        ['🍅', 'aus Tomatenstücken einen Mund legen', 'legst', 'legt', 'aus Tomatenstücken einen Mund', ''], ['🌱', 'Kresse als Haare an den Rand streuen', 'streust', 'streut', 'die Kresse als Haare an den Rand', '']] }
  ];
  az.get = function (id) { for (var i = 0; i < az.REZ.length; i++) if (az.REZ[i].id === id) return az.REZ[i]; return null; };
  az.MITTE = ['Dann', 'Danach', 'Anschließend', 'Als Nächstes', 'Jetzt', 'Nun'];
  az.anfaenge = function (n) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(i === 0 ? 'Zuerst' : i === n - 1 ? 'Zum Schluss' : az.MITTE[(i - 1) % az.MITTE.length]);
    return out;
  };
  az.satz = function (st, anfang) {
    var teil = st[5] ? ' ' + st[5] : '';
    return anfang ? anfang + ' ' + st[2] + ' du ' + st[4] + teil + '.' : 'Du ' + st[2] + ' ' + st[4] + teil + '.';
  };
  az.satzHtml = function (st, anfang) {
    return '<span class="az-sa">' + F.esc(anfang) + '</span> <span class="az-v">' + F.esc(st[2]) + '</span> <span class="az-du">du</span> ' + F.esc(st[4]) +
      (st[5] ? ' <span class="az-v">' + F.esc(st[5]) + '</span>' : '') + '.';
  };
  /* was das Kind beim Abschreiben schreibt: Überschrift + Zubereitung */
  az.abschreibText = function (r) {
    var an = az.anfaenge(r.schritte.length);
    return r.titel + '\n' + r.schritte.map(function (st, i) { return az.satz(st, an[i]); }).join('\n') + '\nGuten Appetit!';
  };
  var nomen = function (z) { return z.replace(/^[\d\/]+\s*(g|kg|ml|l|EL|TL|Prise|Bund|Scheiben?|Stück|Kästchen)?\s*/, ''); };

  /* ---------------- Übungsaufgaben „Rezept-Aufsatz: planen und überarbeiten“ ---------------- */
  az.TOPIC = { id: 'aufsatz', name: 'Rezept-Aufsatz: planen und überarbeiten', n: 24 };
  var NAMEN = ['Lena', 'Tim', 'Emma', 'Ben', 'Mila', 'Ali', 'Paul', 'Lina'];
  var FEHLT = { ueberschrift: 'die Überschrift', mengen: 'die Mengenangaben bei den Zutaten', material: 'das Material', zubereitung: 'die Arbeitsschritte (Zubereitung)' };
  var ZEIT = [
    ['Du schälst die Banane.', 'Du schältest die Banane.', 'Du hast die Banane geschält.'],
    ['Du rührst den Teig um.', 'Du rührtest den Teig um.', 'Du hast den Teig umgerührt.'],
    ['Du gießt die Milch in den Topf.', 'Du gossest die Milch in den Topf.', 'Du hast die Milch in den Topf gegossen.'],
    ['Du schneidest den Apfel in Stücke.', 'Du schnittest den Apfel in Stücke.', 'Du hast den Apfel in Stücke geschnitten.'],
    ['Du gibst das Mehl in die Schüssel.', 'Du gabst das Mehl in die Schüssel.', 'Du hast das Mehl in die Schüssel gegeben.'],
    ['Du wäschst das Obst.', 'Du wuschest das Obst.', 'Du hast das Obst gewaschen.'],
    ['Du legst den Toast auf das Blech.', 'Du legtest den Toast auf das Blech.', 'Du hast den Toast auf das Blech gelegt.'],
    ['Du streust den Käse darüber.', 'Du streutest den Käse darüber.', 'Du hast den Käse darübergestreut.']
  ];
  var GENAU = [
    ['Du schneidest den Apfel mit dem Messer in kleine Stücke.', 'Du machst den Apfel klein.', 'Du tust was mit dem Apfel.'],
    ['Du verrührst den Teig mit dem Schneebesen.', 'Du machst den Teig.', 'Du machst etwas in die Schüssel.'],
    ['Du gießt 250 ml Milch in den Topf.', 'Du tust Milch rein.', 'Du machst die Milch.'],
    ['Du schälst die Kartoffeln mit dem Sparschäler.', 'Du machst die Kartoffeln.', 'Du machst was mit den Kartoffeln.'],
    ['Du reibst den Käse mit der Reibe.', 'Du machst den Käse klein.', 'Du tust den Käse.'],
    ['Du bestreichst das Brot mit Frischkäse.', 'Du machst Frischkäse drauf.', 'Du tust das Brot.'],
    ['Du drehst den Pfannkuchen mit dem Pfannenwender um.', 'Du machst den Pfannkuchen anders.', 'Du tust den Pfannkuchen.'],
    ['Du heizt den Backofen auf 200 Grad vor.', 'Du machst den Ofen an.', 'Du machst was mit dem Ofen.']
  ];
  var FREMD = ['Gestern war ich mit Oma im Zoo.', 'Mein Bruder heißt Ben.', 'Ich mag Pferde sehr gerne.', 'Am Wochenende spiele ich Handball.', 'Der Hund bellt laut.', 'Mein Lieblingsfach ist Sport.'];
  var WISSEN = [
    ['Wofür steht das „R“ bei PIRSCH+?', 'Reihenfolge festlegen', ['Rechtschreibung üben', 'Rezept malen', 'Ruhe bewahren'], 'P – I – R – SCH – +: Planen, Ideen sammeln, Reihenfolge festlegen, Schreiben, Überprüfen.'],
    ['Wofür steht das „I“ bei PIRSCH+?', 'Ideen sammeln', ['Im Kopf rechnen', 'Immer schnell schreiben', 'In die Küche gehen'], 'Beim „I“ sammelst du Ideen und Wörter: Zutaten, Material, Verben.'],
    ['Was machst du beim „+“ von PIRSCH+?', 'Ich überprüfe meinen Text und verbessere ihn.', ['Ich schreibe noch ein zweites Rezept.', 'Ich male ein Bild dazu.', 'Ich mache eine lange Pause.'], 'Das „+“ heißt: überprüfen und überarbeiten – mit der Checkliste.'],
    ['Was ist die Klangprobe?', 'Ich lese meinen Text leise vor und höre, ob alles gut klingt.', ['Ich singe mein Rezept.', 'Ich klopfe auf den Tisch.', 'Ich lese nur die Überschrift.'], 'Bei der Klangprobe hörst du, ob ein Wort fehlt oder ein Satz komisch klingt.'],
    ['Was machst du beim Planen zuerst?', 'Ich überlege, was ich schreiben soll und für wen.', ['Ich schreibe sofort los.', 'Ich male die Überschrift bunt an.', 'Ich zähle die Wörter.'], 'Planen heißt: Erst überlegen, dann schreiben.'],
    ['Was schreibst du auf deinen Notizzettel, bevor du das Rezept schreibst?', 'Zutaten, Material und die Schritte als Stichwörter', ['eine lange Geschichte', 'nur meinen Namen', 'gar nichts'], 'Auf dem Notizzettel sammelst du Stichwörter und nummerierst die Schritte.'],
    ['Für wen schreibst du ein Rezept?', 'Für jemanden, der das Gericht nachmachen möchte', ['Nur für mich, damit es niemand lesen kann', 'Für meinen Hund', 'Für niemanden'], 'Ein Rezept ist eine Anleitung für andere. Sie müssen es ohne Fragen nachmachen können.'],
    ['Woran merkst du, dass dein Rezept gut ist?', 'Jemand kann es ohne Fragen nachmachen.', ['Es ist ganz kurz.', 'Es hat viele bunte Farben.', 'Jeder Satz fängt mit „Dann“ an.'], 'Ein gutes Rezept ist verständlich, genau und hat die richtige Reihenfolge.'],
    ['Was ist die Umstellprobe?', 'Ich stelle Satzteile um, damit nicht jeder Satz gleich anfängt.', ['Ich stelle den Stuhl um.', 'Ich schreibe alles rückwärts.', 'Ich streiche alle Verben.'], 'Aus „Du gibst dann das Mehl dazu.“ wird „Dann gibst du das Mehl dazu.“'],
    ['Was ist die Ergänzungsprobe?', 'Ich schaue, ob etwas fehlt, und schreibe es dazu.', ['Ich lasse Wörter weg.', 'Ich schreibe alles zweimal.', 'Ich male ein Bild.'], 'Zum Beispiel: „Du schneidest den Apfel.“ → „Du schneidest den Apfel mit dem Messer in Stücke.“']
  ];
  var ichForm = function () {
    return F.shuffle(rz.DU.slice()).slice(0, 3).map(function (d) { return 'Ich ' + d[2] + ' ' + d[4] + '.'; });
  };
  var GA = {};
  GA.wasFehlt = function (leicht) {
    var r = pick(az.REZ), keys = leicht ? ['ueberschrift', 'material', 'zubereitung'] : ['ueberschrift', 'mengen', 'material', 'zubereitung'];
    var fehlt = pick(keys), an = az.anfaenge(r.schritte.length);
    var teile = [];
    if (fehlt !== 'ueberschrift') teile.push('„' + r.titel + '“');
    teile.push('Zutaten: ' + (fehlt === 'mengen' ? r.zutaten.map(nomen) : r.zutaten).join(', '));
    if (fehlt !== 'material') teile.push('Material: ' + r.material.join(', '));
    if (fehlt !== 'zubereitung') teile.push(az.satz(r.schritte[0], an[0]) + ' ' + az.satz(r.schritte[1], an[1]) + ' …');
    var opts = [FEHLT.ueberschrift, FEHLT.mengen, FEHLT.material, FEHLT.zubereitung];
    return auswahl(pick(NAMEN) + ' hat angefangen: ' + teile.join(' – ') + '  Was fehlt noch?', FEHLT[fehlt], F.shuffle(opts.filter(function (o) { return o !== FEHLT[fehlt]; })),
      'Geh die Teile durch: Überschrift? Zutaten mit Mengen? Material? Zubereitung?', 'Es fehlt ' + FEHLT[fehlt] + '.');
  };
  GA.dannDann = function () {
    var r = pick(az.REZ), st = r.schritte.slice(1, 4), n = pick(NAMEN);
    return auswahl(n + ' hat geschrieben: „' + st.map(function (s) { return az.satz(s, 'Dann'); }).join(' ') + '“ Was kann ' + n + ' besser machen?', 'verschiedene Satzanfänge benutzen',
      ['noch mehr „Dann“ schreiben', 'die Überschrift weglassen', 'alles in einen einzigen Satz schreiben'],
      'Schau auf den Anfang jedes Satzes.', 'Besser: „Danach …“, „Anschließend …“, „Zum Schluss …“ – so sieht man die Reihenfolge.');
  };
  GA.ichForm = function () {
    var n = pick(NAMEN);
    return auswahl(n + ' hat geschrieben: „' + ichForm().join(' ') + '“ Was muss ' + n + ' im Rezept ändern?', 'die Du-Form benutzen',
      ['die Ich-Form lassen', 'keine Satzanfänge benutzen', 'die Zutaten weglassen'],
      'Wen spricht ein Rezept an?', 'Im Rezept sprichst du den Leser an: „Du schälst …“, „Du gibst …“.');
  };
  GA.stichwortStil = function () {
    var r = pick(az.REZ), n = pick(NAMEN);
    return auswahl(n + ' hat geschrieben: „' + r.schritte.slice(0, 3).map(function (s) { return s[1].charAt(0).toUpperCase() + s[1].slice(1) + '.'; }).join(' ') + '“ Was fehlt im Aufsatz?',
      'ganze Sätze in der Du-Form', ['noch kürzere Stichwörter', 'mehr Bilder', 'eine Unterschrift'],
      'Sind das ganze Sätze?', 'Stichwörter sind gut für den Notizzettel. Im Aufsatz schreibst du ganze Sätze: „Zuerst wäschst du …“');
  };
  GA.stichwortSatz = function (schwer) {
    var r = pick(az.REZ), i = R(0, r.schritte.length - 1), st = r.schritte[i];
    if (schwer) { var mit = r.schritte.filter(function (s) { return s[5]; }); if (mit.length) { st = pick(mit); i = r.schritte.indexOf(st); } }
    var A = i === 0 ? 'Zuerst' : i === r.schritte.length - 1 ? 'Zum Schluss' : pick(az.MITTE);
    var teil = st[5] ? ' ' + st[5] : '';
    var richtig = az.satz(st, A);
    var falsch = [A + ' ' + st[1] + '.', A + ' ' + st[3] + ' man ' + st[4] + teil + '.', A + ' du ' + st[2] + ' ' + st[4] + teil + '.'];
    if (st[5]) falsch[2] = A + ' ' + st[5] + st[2] + ' du ' + st[4] + '.';
    return auswahl('Mach aus dem Stichwort einen ganzen Satz in der Du-Form. Fang mit „' + A + '“ an: ' + st[0] + ' „' + st[1] + '“', richtig, F.shuffle(falsch),
      'Nach „' + A + '“ kommt zuerst das Verb, dann „du“.' + (st[5] ? ' Der kleine Teil „' + st[5] + '“ kommt ans Satzende.' : ''), richtig);
  };
  GA.satzBauen = function () {
    var cands = [];
    az.REZ.forEach(function (r) { r.schritte.forEach(function (st, i) { if (st[5] || / (in|auf|mit|nach|an) /.test(st[4])) cands.push([r, st, i]); }); });
    var c = pick(cands), r = c[0], st = c[1], i = c[2];
    var A = i === 0 ? 'Zuerst' : i === r.schritte.length - 1 ? 'Zum Schluss' : pick(az.MITTE);
    var rest = st[4], m = rest.match(/^(.+?) ((in|auf|mit|nach|an) .+)$/);
    var teile = [st[2], 'du'].concat(m && m[1].split(' ').length > 1 ? [m[1], m[2]] : [rest]);
    if (st[5]) teile.push(st[5]);
    teile[teile.length - 1] += '.';
    return ordnen('Stichwort: ' + st[0] + ' „' + st[1] + '“ – Bau daraus einen Satz für dein Rezept. Er beginnt mit „' + A + '“.', teile, ' ', A,
      'Nach „' + A + '“: Verb – du – der Rest.' + (st[5] ? ' „' + st[5] + '“ steht am Ende.' : ''), az.satz(st, A));
  };
  GA.zeit = function () {
    var z = pick(ZEIT);
    return auswahl('Ein Rezept schreibt man in der Gegenwart. Welcher Satz passt?', z[0], [z[1], z[2]], 'Was tust du JETZT beim Kochen?', 'Gegenwart: „' + z[0] + '“');
  };
  GA.gross = function () {
    var cands = [];
    az.REZ.forEach(function (r) { r.schritte.forEach(function (st, i) { if (/(^| )[A-ZÄÖÜ]/.test(st[4])) cands.push([st, i, r]); }); });
    var c = pick(cands), A = c[1] === 0 ? 'Zuerst' : pick(az.MITTE);
    var s = az.satz(c[0], A);
    var klein = s.split(' ').map(function (w, k) { return k === 0 ? w : w.charAt(0).toLowerCase() + w.slice(1); }).join(' ');
    var falsch = [klein, s.replace(/\.$/, ''), s.charAt(0).toLowerCase() + s.slice(1)];
    return auswahl('Welcher Satz ist richtig geschrieben?', s, F.shuffle(falsch), 'Satzanfang groß, Nomen groß, Punkt am Ende.', s);
  };
  GA.genau = function () {
    var g = pick(GENAU);
    return auswahl('Welcher Satz erklärt am genauesten, was man tun muss?', g[0], [g[1], g[2]], 'Ein genaues Verb und ein Gerät helfen dem Leser.', g[0]);
  };
  GA.fremd = function () {
    var r = pick(az.REZ), an = az.anfaenge(r.schritte.length), f = pick(FREMD);
    var richtige = F.shuffle(r.schritte.map(function (st, i) { return az.satz(st, an[i]); })).slice(0, 3);
    return auswahl('Welcher Satz gehört NICHT in das Rezept „' + r.titel + '“?', f, richtige, 'Ein Rezept erklärt nur, wie man das Gericht macht.', '„' + f + '“ hat mit dem Rezept nichts zu tun.');
  };
  GA.menge = function () {
    var r = pick(az.REZ), z = pick(r.zutaten.filter(function (x) { return /^\d/.test(x) && nomen(x) !== x; }));
    var n = nomen(z);
    return auswahl('Welche Zutaten-Angabe ist am genauesten?', z, [n, 'etwas ' + n, 'ganz viel ' + n], 'Zahl und Maß machen es genau.', 'Mit Mengenangabe weiß jeder, wie viel er braucht: „' + z + '“.');
  };
  GA.schluss = function () {
    return auswahl('Womit kann ein Rezept schön enden?', 'Guten Appetit!', ['Es war einmal ein König.', 'Liebe Grüße, deine Oma', 'Wie alt bist du?'], 'Was sagt man vor dem Essen?', 'Ein schöner Schluss: „Guten Appetit!“ oder „Lass es dir schmecken!“');
  };
  GA.wissen = function () {
    var w = pick(WISSEN);
    return auswahl(w[0], w[1], w[2], 'Denk an PIRSCH+ und die Überarbeitungs-Tipps.', w[3]);
  };
  rz.GEN_FN.aufsatz = function (s) {
    var f;
    if (s === 'leicht') { f = pick(['wasFehltL', 'schluss', 'menge', 'fremd', 'stichwortStil', 'dannDann']); return f === 'wasFehltL' ? GA.wasFehlt(true) : GA[f](); }
    if (s === 'mittel') { f = pick(['stichwortSatz', 'zeit', 'gross', 'ichForm', 'wasFehlt', 'genau', 'wissen']); return GA[f](false); }
    f = pick(['stichwortSatzS', 'satzBauen', 'satzBauen', 'wissen', 'genau', 'wasFehlt']);
    return f === 'stichwortSatzS' ? GA.stichwortSatz(true) : GA[f](false);
  };
  if (!rz.TOPICS.some(function (t) { return t.id === az.TOPIC.id; })) rz.TOPICS.push(az.TOPIC);
  rz.THEMEN.push(
    { titel: 'PIRSCH+: So schreibst du dein Rezept', text: 'Mit PIRSCH+ gehst du Schritt für Schritt vor – so vergisst du nichts.',
      schritte: ['P – Planen: Was soll ich schreiben? Für wen?', 'I – Ideen sammeln: Zutaten, Material und Verben auf einen Notizzettel', 'R – Reihenfolge festlegen: Nummeriere die Schritte 1, 2, 3 …',
        'SCH – Schreiben: Überschrift, Zutaten, Material, dann die Zubereitung in ganzen Sätzen', '+ – Überprüfen und überarbeiten: Lies alles nochmal mit der Checkliste'],
      beispiel: 'Tipp', beispielSchritte: ['Nach dem Planen: kurze Bewegungspause!', 'Zum Schluss liest du dein Rezept leise vor (Klangprobe).'] },
    { titel: 'Überarbeiten wie ein Profi', text: 'Ein erster Entwurf darf Fehler haben. Beim Überarbeiten machst du ihn besser.',
      schritte: ['Klangprobe: Lies leise vor. Klingt jeder Satz gut?', 'Umstellprobe: Stell Satzteile um, damit nicht jeder Satz gleich anfängt.',
        'Ergänzungsprobe: Fehlt etwas? Zum Beispiel eine Menge oder ein Gerät (mit dem Messer, 200 g …).', 'Rechtschreib-Check: Satzanfang groß, Nomen groß, Punkt am Ende.'],
      beispiel: 'vorher → nachher', beispielSchritte: ['Dann machst du das Obst.', '→ Danach schneidest du das Obst mit dem Messer in kleine Stücke.'] }
  );

  /* ---------------- Bewertungskriterien ---------------- */
  az.KRIT = [
    { id: 'ueberschrift', e: '📌', name: 'Überschrift', gruppe: 'Aufbau', w: 1, thema: 'Aufbau eines Rezepts', d: 'Das Rezept hat eine passende Überschrift (Name des Gerichts).' },
    { id: 'zutaten', e: '🥚', name: 'Zutaten mit Mengen', gruppe: 'Aufbau', w: 1, thema: 'Materialien und Zutaten', d: 'Alle nötigen Zutaten sind aufgelistet – mit Mengenangaben (z. B. 200 g Mehl, 2 Eier).' },
    { id: 'material', e: '🥄', name: 'Material', gruppe: 'Aufbau', w: 1, thema: 'Materialien und Zutaten', d: 'Die Küchengeräte/Materialien sind aufgelistet.' },
    { id: 'reihenfolge', e: '🔢', name: 'Arbeitsschritte & Reihenfolge', gruppe: 'Aufbau', w: 2, thema: 'Aufbau eines Rezepts', d: 'Alle wichtigen Arbeitsschritte sind da, in sinnvoller Reihenfolge und so genau, dass man das Rezept nachmachen kann (Verständlichkeit, Genauigkeit, Folgerichtigkeit).' },
    { id: 'duform', e: '👉', name: 'Du-Form', gruppe: 'Sprache', w: 1, thema: 'Du-Form', d: 'Alle Arbeitsschritte stehen in der Du-Form (du schälst, du gibst …), kein Wechsel zu ich/man/wir.' },
    { id: 'verben', e: '🎯', name: 'Sinnvolle Verben', gruppe: 'Sprache', w: 1, thema: 'Sinnvolle Verben', d: 'Genaue, passende Verben (schälen, schneiden, rühren, gießen …) statt „machen“ oder „tun“.' },
    { id: 'zweiteilig', e: '✂️', name: 'Zweigeteilte Verben', gruppe: 'Sprache', w: 1, thema: 'Zweigeteilte Verben', d: 'Trennbare Verben richtig benutzt, der zweite Teil steht am Satzende (Du rührst den Teig um.). Kommt keines vor: 1 Punkt und der Tipp, eines einzubauen.' },
    { id: 'satzanfaenge', e: '🔀', name: 'Satzanfänge', gruppe: 'Sprache', w: 1, thema: 'Satzanfänge', d: 'Verschiedene Satzanfänge, die die Reihenfolge zeigen (Zuerst, Dann, Danach, Anschließend, Zum Schluss) – nicht immer „Dann“.' },
    { id: 'saetze', e: '📏', name: 'Ganze Sätze', gruppe: 'Sprache', w: 1, thema: az.TOPIC.name, d: 'Vollständige Sätze in der Gegenwart, das Verb steht an zweiter Stelle (Danach schneidest du …), Punkt am Satzende.' },
    { id: 'rechtschreibung', e: '✏️', name: 'Rechtschreibung', gruppe: 'Form', w: 1, thema: '', d: 'Satzanfänge und Nomen groß, häufige Wörter richtig geschrieben (für Klasse 3 angemessen bewerten).' },
    { id: 'form', e: '🧾', name: 'Übersichtliche Form', gruppe: 'Form', w: 1, thema: '', d: 'Übersichtlich gegliedert (Überschrift, Zutaten, Material, Zubereitung getrennt; Schritte untereinander), gut lesbar.' }
  ];
  az.MAX = az.KRIT.reduce(function (s, k) { return s + 2 * k.w; }, 0);
  az.krit = function (id) { for (var i = 0; i < az.KRIT.length; i++) if (az.KRIT[i].id === id) return az.KRIT[i]; return null; };
  az.STUFEN = [
    { id: 'gruen', e: '🟢', name: 'Mit viel Hilfe', info: 'Bilder, Stichwörter, Zutaten, Material und Wortspeicher' },
    { id: 'gelb', e: '🟡', name: 'Mit wenig Hilfe', info: 'Bilder, Stichwörter, Zutaten und Material – Wortspeicher nur zum Aufklappen' },
    { id: 'rot', e: '🔴', name: 'Wie in der Arbeit', info: 'Nur Bilder und Stichwörter – Mengen und Material überlegst du selbst' }
  ];
  az.stufe = 'gruen';
  az.ck = {};

  /* ---------------- KI-Auftrag ---------------- */
  az.aufgabeText = function (r, stufe) {
    if (!r) return 'Schreibe ein Rezept für dein Lieblingsessen oder etwas, das du gerne zubereitest.';
    return 'Schreibe ein Rezept für „' + r.titel + '“. Die Bilder zeigen dir die Arbeitsschritte.' +
      (stufe === 'rot' ? ' Überlege dir selbst die Zutaten mit Mengenangaben und das Material.' : '') +
      ' Denke an die Überschrift, die Zutaten mit Mengen, das Material und die Zubereitung in der Du-Form mit verschiedenen Satzanfängen.';
  };
  az.prompt = function (r, stufe, prev) {
    var aufgabe = r ? 'Rezept „' + r.titel + '“. Vorgegebene Arbeitsschritte (Bilder/Stichwörter): ' + r.schritte.map(function (s, i) { return (i + 1) + '. ' + s[1]; }).join('; ') + '. ' +
      (stufe === 'rot' ? 'Zutaten und Material waren NICHT vorgegeben – das Kind musste sie selbst überlegen (sinnvolle Angaben gelten als richtig).' :
        'Vorgegeben waren die Zutaten (' + r.zutaten.join(', ') + ') und das Material (' + r.material.join(', ') + ').') :
      'Freie Aufgabe: ein Rezept für ein Lieblingsessen (das Kind hat das Gericht selbst gewählt).';
    return 'Du bist eine freundliche, erfahrene Grundschul-Lehrerin in Niedersachsen. Ein Kind (' + F.prompts.kind() + ') übt für eine Deutscharbeit und hat ein Rezept per Hand auf Papier geschrieben (oft in Schreibschrift). Die Fotos zeigen den Text.\n\n' +
      'AUFGABE DES KINDES: ' + aufgabe + '\n\n' +
      'Grundlage: Kerncurriculum Deutsch Grundschule Niedersachsen, Bereich „Texte verfassen“: eine Anleitung bzw. ein Rezept schreiben und eine sinnvolle Reihenfolge berücksichtigen; verständlich, strukturiert und genau für den Leser schreiben; vollständige Sätze; sprachliche Richtigkeit. ' +
      'Auf der Checkliste der Lehrerin stehen: Aufbau eines Rezepts, Materialien und Zutaten, sinnvolle Verben, zweigeteilte Verben, Du-Form, Satzanfänge.\n\n' +
      'So gehst du vor:\n' +
      '1. Lies die Handschrift sehr sorgfältig. Schreibe in "erkannt" genau ab, was dasteht – mit allen Fehlern, NICHT verbessern. Zeilenumbrüche als \\n. Ein Wort, das du nicht sicher lesen kannst, setzt du in [eckige Klammern]. ' +
      'Wenn auf den Fotos kein Rezept zu erkennen ist oder der Text nicht lesbar ist: "lesbar": false (die anderen Felder dürfen dann leer sein).\n' +
      '2. Bewerte jedes Kriterium mit 0, 1 oder 2 Punkten (2 = gut erfüllt, 1 = teilweise, 0 = fehlt noch). Bewerte fair und altersgemäß für die 3. Klasse – nicht zu streng, aber ehrlich. Unordentliche Schrift allein ist kein Fehler. Kriterien:\n' +
      az.KRIT.map(function (k) { return '- ' + k.id + ': ' + k.d; }).join('\n') + '\n' +
      '3. Schreibe zu jedem Kriterium einen kurzen Kommentar direkt an das Kind (Du-Ansprache, ein kurzer Satz, ermutigend, nie das Wort "falsch"). Bei weniger als 2 Punkten: in "beispiel" eine Stelle aus dem Text des Kindes (wörtlich) und in "besser" die verbesserte Fassung.\n' +
      '4. "rechtschreibung": höchstens 8 wichtige, echte Rechtschreibfehler mit "ist", "soll" und "tipp" (kindgerecht, mit Strategie aus der Schule: Silben schwingen, Verlängern, Ableiten, Nomen-Probe, Merkwort).\n' +
      '5. "staerken": 2–3 konkrete Dinge, die schon richtig gut sind. "naechsterSchritt": DER eine wichtigste Tipp fürs nächste Mal (1–2 kurze Sätze an das Kind). "lob": ein ehrlicher, warmer Satz. ' +
      '"eltern": 2–3 Sätze für die Eltern: was gut klappt und was bis zur Arbeit noch geübt werden sollte.\n' +
      (prev ? '6. Das ist eine ÜBERARBEITETE Fassung. Beim letzten Versuch war noch zu üben: ' + prev + '. Schreibe in "verbessert" konkret und freundlich, was jetzt besser ist (leer, wenn nichts besser ist).\n' : '') +
      '\nAntworte NUR mit JSON in genau diesem Format:\n' +
      '{"lesbar": true, "erkannt": "…", "kriterien": [{"id": "ueberschrift", "punkte": 2, "kommentar": "…", "beispiel": "", "besser": ""}], ' +
      '"rechtschreibung": [{"ist": "…", "soll": "…", "tipp": "…"}], "staerken": ["…"], "naechsterSchritt": "…", "lob": "…", "eltern": "…"' + (prev ? ', "verbessert": "…"' : '') + '}\n' +
      'In "kriterien" steht für JEDES dieser ' + az.KRIT.length + ' Kriterien genau ein Eintrag: ' + az.KRIT.map(function (k) { return k.id; }).join(', ') + '.';
  };
  /* Antwort der KI absichern und Punkte selbst ausrechnen */
  az.auswerten = function (j) {
    var krit = az.KRIT.map(function (k) {
      var x = (j.kriterien || []).filter(function (y) { return y && y.id === k.id; })[0] || {};
      var p = parseInt(x.punkte, 10);
      if (isNaN(p)) p = 1;
      p = Math.max(0, Math.min(2, p));
      return { id: k.id, punkte: p, kommentar: String(x.kommentar || '').slice(0, 300), beispiel: String(x.beispiel || '').slice(0, 300), besser: String(x.besser || '').slice(0, 300) };
    });
    var punkte = krit.reduce(function (s, x) { return s + x.punkte * az.krit(x.id).w; }, 0);
    var txt = function (a, n) { return (a || []).map(function (t) { return typeof t === 'string' ? t : (t && (t.text || t.titel)) || ''; }).filter(Boolean).slice(0, n); };
    return {
      krit: krit, punkte: punkte, max: az.MAX, prozent: Math.round(punkte / az.MAX * 100),
      rs: (j.rechtschreibung || []).filter(function (f) { return f && f.soll; }).slice(0, 8).map(function (f) { return { ist: String(f.ist || ''), soll: String(f.soll || ''), tipp: String(f.tipp || '') }; }),
      staerken: txt(j.staerken, 3), naechster: String(j.naechsterSchritt || ''), lob: String(j.lob || ''), eltern: String(j.eltern || ''),
      erkannt: String(j.erkannt || '').slice(0, 4000), verbessert: String(j.verbessert || '')
    };
  };
  az.noteText = function (p) {
    var n = p >= 92 ? '1' : p >= 81 ? '2' : p >= 67 ? '3' : p >= 50 ? '4' : p >= 25 ? '5' : '6';
    return 'ungefähr Note ' + n;
  };
  az.list = function () { return (F.state.aufsaetze || []).slice().sort(function (a, b) { return b.date - a.date; }); };
  az.getRes = function (id) { return (F.state.aufsaetze || []).filter(function (x) { return x.id === id; })[0] || null; };
  az.examFor = function () {
    var p = rz.find(), e = p && p.examId && F.getExam ? F.getExam(p.examId) : null;
    return e && F.daysUntil(e.datum) >= 0 ? e : null;
  };
  az.examLine = function () {
    var e = az.examFor();
    return e ? '📅 ' + F.esc(e.titel) + ': ' + F.formatDate(e.datum) + ' (' + F.whenText(e.datum) + ')' : '';
  };

  /* ---------------- Einstiege ---------------- */
  az.bigBtn = function (sub) {
    return '<button class="tile fuchs-tile wide mb" data-action="go" data-view="azHome" data-params="{}">' +
      '<span class="emoji">✍️</span><span class="label">Schreibwerkstatt: Rezept-Aufsatz</span><span class="sub">' + (sub || 'Rezept auf Papier schreiben, fotografieren – der Fuchs gibt dir Tipps') + '</span></button>';
  };

  /* ---------------- Ansichten ---------------- */
  var pirschHtml = function (kurz) {
    var rows = [['P', 'Planen', 'Lies die Aufgabe. Was soll ich schreiben? Für wen?'], ['I', 'Ideen sammeln', 'Notizzettel: Zutaten mit Mengen, Material, passende Verben.'],
      ['R', 'Reihenfolge festlegen', 'Nummeriere die Schritte: 1, 2, 3 …'], ['SCH', 'Schreiben', 'Überschrift – Zutaten – Material – Zubereitung. Ein Schritt = ein ganzer Satz. In Schreibschrift.'],
      ['+', 'Überprüfen & überarbeiten', 'Lies leise vor (Klangprobe) und hak die Checkliste ab.']];
    return '<div class="az-pirsch">' + rows.map(function (r) {
      return '<div class="az-p-row"><span class="az-p-b">' + r[0] + '</span><span><b>' + r[1] + '</b>' + (kurz ? '' : '<br><span class="small">' + r[2] + '</span>') + '</span></div>';
    }).join('') + '</div>';
  };
  var CHECK = ['Überschrift', 'Zutaten mit Mengenangaben', 'Material', 'Alle Schritte in der richtigen Reihenfolge', 'Jeder Schritt ist ein ganzer Satz in der Du-Form',
    'Verschiedene Satzanfänge (Zuerst, Dann, Danach …)', 'Genaue Verben – kein „machen“', 'Zweigeteilte Verben: kleiner Teil am Satzende', 'Satzanfang und Nomen groß, Punkt am Ende', 'Laut gelesen: Klingt alles gut?'];

  F.views.azHome = function () {
    var res = az.list(), line = az.examLine();
    var html = F.topbar('✍️ Schreibwerkstatt', { home: true }) +
      '<div class="card fuchs center"><div style="font-size:3rem">✍️🦊</div><h1>Rezept-Aufsatz üben</h1>' +
      '<p>In der Arbeit schreibst du ein ganzes Rezept. Hier übst du das: Du schreibst <b>auf Papier</b>, fotografierst es, und ' + F.esc(F.fox()) +
      ' sagt dir, was schon toll ist und was du noch besser machen kannst.</p>' + (line ? '<p class="small"><b>' + line + '</b></p>' : '') + '</div>' +
      '<details class="card"><summary><b>🧭 So gehst du vor: PIRSCH+</b></summary><div class="mt">' + pirschHtml(false) + '</div></details>' +
      F.goBtn('azMuster', {}, '📖 Muster-Rezept anschauen & abschreiben', 'btn big block light') +
      '<h2 class="mt">1. Wie viel Hilfe möchtest du?</h2><div class="az-stufen">' + az.STUFEN.map(function (s) {
        return '<button class="list-item' + (az.stufe === s.id ? ' az-on' : '') + '" data-action="azStufe" data-val="' + s.id + '"><span class="li-emoji">' + s.e + '</span>' +
          '<span class="li-main"><span class="li-title">' + s.name + '</span><span class="li-sub">' + s.info + '</span></span>' + (az.stufe === s.id ? '<span class="li-emoji">✓</span>' : '') + '</button>';
      }).join('') + '</div>' +
      '<h2 class="mt">2. Welches Rezept schreibst du?</h2><div class="az-grid">' +
      az.REZ.map(function (r) {
        var n = res.filter(function (x) { return x.rid === r.id && x.modus === 'aufsatz'; }).length;
        return '<button class="az-rez" data-action="go" data-view="azTask" data-params="' + F.esc(JSON.stringify({ r: r.id })) + '"><span class="az-rez-e">' + r.e + '</span>' + F.esc(r.titel) +
          (n ? '<span class="az-rez-n">✓ ' + n + '×</span>' : '') + '</button>';
      }).join('') +
      '<button class="az-rez" data-action="azZufall"><span class="az-rez-e">🎲</span>Überraschung</button>' +
      '<button class="az-rez" data-action="go" data-view="azTask" data-params="' + F.esc(JSON.stringify({ r: 'frei' })) + '"><span class="az-rez-e">💛</span>Mein Lieblingsrezept</button></div>';
    if (!F.ai.hasKey()) html += '<div class="card hinweis mt"><p><b>Für Eltern:</b> Für die Foto-Rückmeldung braucht die App den kostenlosen KI-Schlüssel (⚙️ Mehr → KI-Schlüssel). ' +
      'Ohne Schlüssel könnt ihr das Rezept gemeinsam mit der Checkliste prüfen.</p></div>';
    if (res.length) {
      html += '<h2 class="mt">📒 Meine Rezepte</h2>' + res.slice(0, 15).map(function (x) {
        var d = new Date(x.date);
        return '<button class="list-item" data-action="go" data-view="azResult" data-params="' + F.esc(JSON.stringify({ id: x.id })) + '"><span class="li-emoji">' + (x.modus === 'abschreiben' ? '📝' : '✍️') + '</span>' +
          '<span class="li-main"><span class="li-title">' + F.esc(x.titel) + (x.prevId ? ' (überarbeitet)' : '') + '</span><span class="li-sub">' + d.getDate() + '.' + (d.getMonth() + 1) + '. · ' +
          (x.modus === 'abschreiben' ? (x.fehlerN ? x.fehlerN + ' Fehler' : 'fehlerfrei! 🌟') : az.sterne(x.prozent) + ' ' + x.punkte + ' von ' + x.max + ' Punkten') + '</span></span><span class="li-arrow">›</span></button>';
      }).join('');
    }
    return html;
  };
  az.sterne = function (p) { return p >= 85 ? '⭐⭐⭐' : p >= 65 ? '⭐⭐' : '⭐'; };
  F.actions.azStufe = function (el) { az.stufe = el.getAttribute('data-val'); F.render(); };
  F.actions.azZufall = function () {
    var done = az.list().map(function (x) { return x.rid; });
    var frei = az.REZ.filter(function (r) { return done.indexOf(r.id) < 0; });
    F.go('azTask', { r: pick(frei.length ? frei : az.REZ).id });
  };

  F.views.azTask = function (p) {
    var r = p.r === 'frei' ? null : az.get(p.r);
    var stufe = p.stufe || az.stufe;
    var prev = p.prevId ? az.getRes(p.prevId) : null;
    var imgs = F.pendingImages.aufsatz || [];
    var st = az.STUFEN.filter(function (s) { return s.id === stufe; })[0] || az.STUFEN[0];
    var html = F.topbar('✍️ ' + (r ? r.titel : 'Mein Lieblingsrezept'), { home: true }) +
      (prev ? '<div class="card gut"><p><b>✍️ Überarbeiten:</b> Schreib dein Rezept nochmal – diesmal mit dem Tipp: <i>' + F.esc(prev.naechster || '') + '</i></p></div>' : '') +
      '<div class="card"><p class="small muted">' + st.e + ' ' + st.name + '</p><h2>📝 Deine Aufgabe</h2><p class="az-auftrag">' + F.esc(az.aufgabeText(r, stufe)) + '</p>' +
      '<button class="btn small light" data-action="azRead" data-r="' + (r ? r.id : 'frei') + '" data-s="' + stufe + '">🔊 Vorlesen</button>';
    if (r) {
      html += '<ol class="az-bilder">' + r.schritte.map(function (s) { return '<li><span class="az-b-e">' + s[0] + '</span><span>' + F.esc(s[1]) + '</span></li>'; }).join('') + '</ol>';
      if (stufe !== 'rot') html += '<div class="az-zm"><div><b>Zutaten</b><br>' + r.zutaten.map(F.esc).join('<br>') + '</div><div><b>Material</b><br>' + r.material.map(F.esc).join('<br>') + '</div></div>';
    } else {
      html += '<div class="card soft"><p><b>Dein Notizzettel (erst planen!):</b></p><ol class="small"><li>Wie heißt dein Rezept?</li><li>Welche Zutaten brauchst du – wie viel?</li><li>Welches Material brauchst du?</li><li>Welche Schritte? Als Stichwörter aufschreiben und nummerieren.</li></ol></div>';
    }
    html += '</div>';
    if (stufe !== 'rot') {
      var verben = [];
      if (r) r.schritte.forEach(function (s) { var v = s[2] + (s[5] ? ' … ' + s[5] : ''); if (verben.indexOf(v) < 0) verben.push(v); });
      else verben = ['schälst', 'schneidest', 'gibst … dazu', 'rührst … um', 'gießt', 'wäschst', 'legst', 'streust', 'mischst', 'wiegst … ab'];
      var ws = '<p><b>Satzanfänge:</b> Zuerst · Als Erstes · Dann · Danach · Anschließend · Als Nächstes · Jetzt · Nun · Zum Schluss · Zuletzt</p>' +
        '<p><b>Verben (du):</b> ' + verben.map(F.esc).join(' · ') + '</p>' +
        '<p><b>So baust du den Satz:</b> <span class="az-sa">Danach</span> <span class="az-v">schneidest</span> <span class="az-du">du</span> den Apfel in Stücke.</p>' +
        '<p><b>Zum Schluss:</b> Guten Appetit!</p>';
      html += stufe === 'gruen' ? '<div class="card soft"><h3>🧺 Wortspeicher</h3>' + ws + '</div>' :
        '<details class="card soft"><summary><b>🧺 Wortspeicher</b> (nur, wenn du nicht weiterkommst)</summary><div class="mt">' + ws + '</div></details>';
    }
    html += '<div class="card"><h3>🧭 PIRSCH+</h3>' + pirschHtml(stufe === 'rot') +
      '<p class="small muted">Nimm dir ein Blatt und schreib in Schreibschrift. Du hast Zeit – nach dem Planen darfst du eine kleine Bewegungspause machen. 🥊</p></div>';
    var ck = az.ck[p.r] = az.ck[p.r] || {};
    html += '<div class="card"><h3>➕ Überprüfen: Hast du an alles gedacht?</h3>' + CHECK.map(function (c, i) {
      return '<button class="list-item az-ck' + (ck[i] ? ' az-ck-on' : '') + '" data-action="azCk" data-r="' + F.esc(p.r) + '" data-i="' + i + '"><span class="li-emoji">' + (ck[i] ? '✅' : '⬜') + '</span><span class="li-main"><span class="li-title" style="font-weight:600">' + F.esc(c) + '</span></span></button>';
    }).join('') + '</div>';
    html += '<div class="card"><h2>📸 Fertig? Foto machen</h2><p>Fotografiere dein Rezept – alle Seiten. Deinen Namen bitte abdecken.</p>' + F.photoPicker('aufsatz', 'Rezept fotografieren') + '</div>' +
      (F.ai.hasKey() ? '<button class="btn big block fuchs" data-action="azSend" data-r="' + F.esc(p.r) + '" data-s="' + stufe + '" data-prev="' + F.esc(p.prevId || '') + '" ' + (imgs.length ? '' : 'disabled') + '>🦊 ' + F.esc(F.fox()) + ', schau dir mein Rezept an!</button>' :
        '<div class="card hinweis"><p>Für die Rückmeldung vom Fuchs braucht die App den KI-Schlüssel (⚙️ Mehr). Prüft das Rezept bis dahin zusammen mit der Checkliste oben.</p></div>');
    return html;
  };
  F.actions.azCk = function (el) {
    var k = el.getAttribute('data-r'), i = el.getAttribute('data-i');
    az.ck[k] = az.ck[k] || {};
    az.ck[k][i] = !az.ck[k][i];
    var y = window.pageYOffset;
    F.render();
    window.scrollTo(0, y);
  };
  F.actions.azRead = function (el) {
    var id = el.getAttribute('data-r'), r = id === 'frei' ? null : az.get(id);
    var t = az.aufgabeText(r, el.getAttribute('data-s'));
    if (r) t += ' Die Schritte: ' + r.schritte.map(function (s, i) { return (i + 1) + '. ' + s[1]; }).join('. ') + '.';
    F.speech.speak(t);
  };
  F.actions.azSend = function (el) {
    var imgs = F.pendingImages.aufsatz || [];
    if (!imgs.length) return;
    var rid = el.getAttribute('data-r'), stufe = el.getAttribute('data-s'), prevId = el.getAttribute('data-prev') || '';
    var r = rid === 'frei' ? null : az.get(rid), prev = prevId ? az.getRes(prevId) : null;
    var prevTxt = prev ? az.KRIT.filter(function (k) { var x = (prev.krit || []).filter(function (y) { return y.id === k.id; })[0]; return x && x.punkte < 2; })
      .map(function (k) { return k.name; }).join(', ') + (prev.naechster ? ' – Tipp: ' + prev.naechster : '') : '';
    document.getElementById('app').innerHTML = F.loadingHtml('Anschauen', F.fox() + ' liest dein Rezept … Das dauert ein bisschen.');
    F.ai.generateJSON(az.prompt(r, stufe, prev ? prevTxt || 'nichts Besonderes' : ''), imgs).then(function (j) {
      if (j.lesbar === false || !(j.kriterien || []).length) {
        var e = new Error('Ich konnte auf dem Foto leider kein Rezept lesen. Fotografiere es bitte nochmal – gerade, hell und nah genug.');
        e.status = ''; F.showAiError(e); return;
      }
      F.pendingImages.aufsatz = [];
      var a = az.auswerten(j);
      a.id = F.uid(); a.date = Date.now(); a.modus = 'aufsatz'; a.rid = r ? r.id : 'frei'; a.stufe = stufe; a.titel = r ? r.titel : 'Mein Lieblingsrezept'; a.prevId = prevId;
      var tore = 20 + (a.prozent >= 75 ? 10 : a.prozent >= 50 ? 5 : 0);
      if (prev && a.prozent > prev.prozent) { tore += 10; a.besserAls = prev.prozent; }
      a.tore = tore;
      a.awards = [F.giveAward('schreibfuchs')];
      F.state.aufsaetze = (F.state.aufsaetze || []).concat([a]).slice(-40);
      var belt = F.addTore(tore, 'deutsch');
      a.belt = belt ? belt.name : '';
      az.ck[rid] = {};
      F.save();
      F.go('azResult', { id: a.id, fresh: true }, { replace: true });
    }).catch(function (e) { F.showAiError(e); });
  };

  /* Muster-Rezept mit farbigen Markierungen + Abschreiben */
  F.views.azMuster = function (p) {
    var r = az.get(p.r || 'pfannkuchen') || az.REZ[1];
    var an = az.anfaenge(r.schritte.length);
    var imgs = F.pendingImages.abschreiben || [];
    return F.topbar('📖 Muster-Rezept', { home: true }) +
      '<div class="chips">' + az.REZ.map(function (x) {
        return '<button class="chip' + (x.id === r.id ? ' on' : '') + '" data-action="goReplace" data-view="azMuster" data-params="' + F.esc(JSON.stringify({ r: x.id })) + '">' + x.e + ' ' + F.esc(x.titel) + '</button>';
      }).join('') + '</div>' +
      '<div class="card az-muster"><h1 class="az-m-t">' + F.esc(r.titel) + ' <span class="az-tag">Überschrift</span></h1>' +
      '<div class="az-zm"><div><b>Zutaten</b> <span class="az-tag">mit Mengen</span><br>' + r.zutaten.map(function (z) {
        var m = z.match(/^([\d\/]+\s*(?:g|kg|ml|l|EL|TL|Prise|Bund|Scheiben?|Stück|Kästchen)?)(\s.*)$/);
        return m ? '<span class="az-menge">' + F.esc(m[1]) + '</span>' + F.esc(m[2]) : F.esc(z);
      }).join('<br>') + '</div><div><b>Material</b><br>' + r.material.map(F.esc).join('<br>') + '</div></div>' +
      '<p class="mt"><b>Zubereitung</b></p><p class="az-m-z">' + r.schritte.map(function (st, i) { return az.satzHtml(st, an[i]); }).join('<br>') + '<br>Guten Appetit!</p></div>' +
      '<div class="card soft small"><p><b>So liest du die Farben:</b></p><p><span class="az-sa">Satzanfang</span> zeigt die Reihenfolge · <span class="az-v">Verb</span> (genau, in Du-Form – bei zweigeteilten Verben steht der zweite Teil am Ende) · ' +
      '<span class="az-du">du</span> spricht den Leser an · <span class="az-menge">Menge</span> macht es genau</p></div>' +
      '<div class="card"><h2>📝 Abschreiben üben</h2><p>Schreib die <b>Überschrift und die Zubereitung</b> in Schreibschrift ab (mit „Guten Appetit!“). Dann fotografieren – ' + F.esc(F.fox()) + ' prüft, ob alles richtig abgeschrieben ist.</p>' +
      F.photoPicker('abschreiben', 'Abschrift fotografieren') + '</div>' +
      (F.ai.hasKey() ? '<button class="btn big block fuchs" data-action="azSendAb" data-r="' + r.id + '" ' + (imgs.length ? '' : 'disabled') + '>🦊 Abschrift prüfen</button>' : '') +
      F.goBtn('azHome', {}, '✍️ Jetzt selbst ein Rezept schreiben', 'btn big block mt');
  };
  F.actions.azSendAb = function (el) {
    var imgs = F.pendingImages.abschreiben || [];
    if (!imgs.length) return;
    var r = az.get(el.getAttribute('data-r'));
    document.getElementById('app').innerHTML = F.loadingHtml('Anschauen', F.fox() + ' vergleicht deine Abschrift …');
    F.ai.generateJSON(F.prompts.diktatCheck(az.abschreibText(r)), imgs).then(function (j) {
      F.pendingImages.abschreiben = [];
      var fehler = (j.fehler || []).filter(function (f) { return f && (f.soll || f.ist); }).slice(0, 15).map(function (f) {
        return { soll: String(f.soll || ''), ist: String(f.ist || ''), tipp: String(f.tipp || ''), unsicher: !!f.unsicher };
      });
      var echte = fehler.filter(function (f) { return !f.unsicher; });
      // Wörter für das Diktat-Training merken (wie beim Diktat)
      echte.forEach(function (f) {
        var wort = F.spell.clean(f.soll);
        if (!wort || wort.length < 3 || wort.indexOf(' ') >= 0) return;
        if (F.state.trainWords.some(function (t) { return t.wort === wort; })) return;
        F.state.trainWords.push({ wort: wort, tipp: f.tipp, kategorie: 'Sonstiges', added: Date.now(), richtigInFolge: 0 });
      });
      var a = { id: F.uid(), date: Date.now(), modus: 'abschreiben', rid: r.id, titel: r.titel + ' (abgeschrieben)', fehler: fehler, fehlerN: echte.length,
        lob: String(j.lob || ''), eltern: String(j.muster || ''), erkannt: String(j.erkannt || '').slice(0, 3000) };
      a.tore = 10 + (echte.length === 0 ? 10 : echte.length <= 3 ? 5 : 0);
      a.awards = [F.giveAward('schreibfuchs')];
      F.state.aufsaetze = (F.state.aufsaetze || []).concat([a]).slice(-40);
      var belt = F.addTore(a.tore, 'deutsch');
      a.belt = belt ? belt.name : '';
      F.save();
      F.go('azResult', { id: a.id, fresh: true }, { replace: true });
    }).catch(function (e) { F.showAiError(e); });
  };

  F.views.azResult = function (p) {
    var a = az.getRes(p.id);
    if (!a) return F.topbar('Rezept') + '<p>Nicht gefunden.</p>';
    if (p.fresh) {
      p.fresh = false;
      F.afterRender = function () { F.confetti(); F.speech.speak(a.lob || 'Super, dass du geschrieben hast!'); };
    }
    var pack = rz.find();
    var html = F.topbar('✍️ ' + a.titel, { home: true }) +
      '<div class="card fuchs center"><div style="font-size:2.6rem">' + (a.modus === 'abschreiben' ? (a.fehlerN ? '📝' : '🌟') : az.sterne(a.prozent)) + '</div>' +
      '<h2>' + F.esc(a.lob || 'Toll, dass du geschrieben hast!') + '</h2>' +
      '<p>+' + a.tore + ' Tore ⚽ in 📖 Deutsch' + (a.belt ? ' · 🥋 Neuer Gürtel: ' + F.esc(a.belt) : '') + '</p>' +
      (a.besserAls != null ? '<p><b>📈 Besser als beim letzten Mal!</b></p>' : '') +
      (a.verbessert ? '<p>' + F.esc(a.verbessert) + '</p>' : '') + '</div>' +
      (F.awardCardsHtml ? F.awardCardsHtml(a.awards || []) : '');
    if (a.modus === 'abschreiben') {
      html += a.fehler.length ? '<h2>🔍 Schau mal genau hin</h2>' + a.fehler.map(function (f) {
        return '<div class="card"><p><b>' + F.esc(f.soll) + '</b>' + (f.ist ? ' <span class="muted">– du hast geschrieben: „' + F.esc(f.ist) + '“</span>' : ' <span class="muted">– vergessen</span>') +
          (f.unsicher ? ' <span class="small muted">(schwer zu lesen)</span>' : '') + '</p>' + (f.tipp ? '<p class="small">💡 ' + F.esc(f.tipp) + '</p>' : '') + '</div>';
      }).join('') + '<p class="small muted">Die Wörter sind jetzt auch im 📝 Diktat-Training.</p>' : '<div class="card gut center"><h2>🌟 Alles richtig abgeschrieben!</h2></div>';
    } else {
      var weak = a.krit.filter(function (x) { return x.punkte < 2; }).sort(function (x, y) { return x.punkte - y.punkte; });
      if (a.staerken.length) html += '<div class="card gut"><h3>💪 Das kannst du schon super</h3><ul>' + a.staerken.map(function (s) { return '<li>' + F.esc(s) + '</li>'; }).join('') + '</ul></div>';
      if (a.naechster) html += '<div class="card hinweis"><h3>🎯 Dein nächster Schritt</h3><p>' + F.esc(a.naechster) + '</p></div>';
      ['Aufbau', 'Sprache', 'Form'].forEach(function (g) {
        html += '<h2 class="mt">' + (g === 'Aufbau' ? '🏗️ Aufbau & Inhalt' : g === 'Sprache' ? '🗣️ Sprache' : '✏️ Rechtschreibung & Form') + '</h2>' +
          a.krit.filter(function (x) { return az.krit(x.id).gruppe === g; }).map(function (x) {
            var k = az.krit(x.id);
            return '<div class="card az-k"><p><span class="az-k-s">' + (x.punkte === 2 ? '⭐⭐' : x.punkte === 1 ? '⭐' : '○') + '</span> <b>' + k.e + ' ' + k.name + '</b></p>' +
              (x.kommentar ? '<p class="small">' + F.esc(x.kommentar) + '</p>' : '') +
              (x.punkte < 2 && x.besser ? '<p class="small az-vn">' + (x.beispiel ? '<span class="muted">Du: „' + F.esc(x.beispiel) + '“</span><br>' : '') + '✨ Besser: „' + F.esc(x.besser) + '“</p>' : '') + '</div>';
          }).join('');
      });
      if (a.rs.length) html += '<h2 class="mt">🔤 Diese Wörter schreibst du so</h2>' + a.rs.map(function (f) {
        return '<div class="list-item" style="cursor:default"><span class="li-main"><span class="li-title">' + F.esc(f.soll) + (f.ist ? ' <span class="muted small">(du: ' + F.esc(f.ist) + ')</span>' : '') + '</span>' +
          (f.tipp ? '<span class="li-sub">💡 ' + F.esc(f.tipp) + '</span>' : '') + '</span></div>';
      }).join('');
      // passende Übungen zu den schwächsten Punkten
      var themen = [];
      weak.forEach(function (x) { var t = az.krit(x.id).thema; if (t && themen.indexOf(t) < 0) themen.push(t); });
      if (pack && themen.length) html += '<h2 class="mt">🦊 Üben, was noch nicht so gut geklappt hat</h2><div class="g2">' + themen.slice(0, 2).map(function (t) {
        return '<button class="btn big" data-action="startPack" data-id="' + pack.id + '" data-mode="runde" data-thema="' + F.esc(t) + '">⚡ ' + F.esc(t) + '</button>';
      }).join('') + '</div>';
      html += F.goBtn('azTask', { r: a.rid, stufe: a.stufe, prevId: a.id }, '✍️ Überarbeiten & nochmal fotografieren', 'btn big block fuchs mt');
    }
    html += '<details class="card mt"><summary>👀 Das hat ' + F.esc(F.fox()) + ' auf dem Foto gelesen</summary><p class="small az-erk">' + F.esc(a.erkannt || '').replace(/\n/g, '<br>') + '</p>' +
      '<p class="small muted">Wenn hier etwas anders steht als auf deinem Blatt, lag es an der Handschrift auf dem Foto – kein Problem.</p></details>';
    html += '<details class="card"><summary>👪 Für Eltern</summary><div class="mt small">' +
      (a.modus === 'aufsatz' ? '<p><b>' + a.punkte + ' von ' + a.max + ' Punkten (' + a.prozent + ' %)</b> – grobe Orientierung: ' + az.noteText(a.prozent) + '. ' +
        'Bewertet nach den Kriterien des Kerncurriculums Niedersachsen (Texte verfassen: Anleitung/Rezept) und der Checkliste der Lehrerin. Die Lehrerin bewertet mit ihrem eigenen Bogen – das kann abweichen.</p>' : '') +
      (a.eltern ? '<p>' + F.esc(a.eltern) + '</p>' : '') + '</div></details>' +
      F.goBtnR('azHome', {}, '✍️ Zur Schreibwerkstatt', 'btn big block light');
    return html;
  };

  /* Auszeichnung fürs Schreiben */
  if (F.AWARDS && !F.award('schreibfuchs')) F.AWARDS.push({ id: 'schreibfuchs', e: '✍️', name: 'Schreib-Fuchs', how: 'Einen Aufsatz oder eine Abschrift geschrieben und dem Fuchs gezeigt' });
})();
