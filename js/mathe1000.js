/* Eingebautes Übungspaket „Mathearbeit: Zahlen bis 1000“ (Checkliste der Fuchsklasse, wie Flex und Flo blau S. 13–35).
   Die App denkt sich alle Aufgaben selbst aus – ohne KI, ohne Internet, beliebig viele.
   Themen: Hundertertafel, Geheimschrift, Zahlenstrahl, Nachbarzahlen, größer/kleiner/gleich,
   Plus und Minus über den Zehner (Schwerpunkt), Zahlenrätsel. */
F.zb = {};
F.zb.GEN = 'zb1000';
F.zb.TITEL = 'Mathearbeit: Zahlen bis 1000';

F.zb.TOPICS = [
  { id: 'tafel', name: 'Hundertertafel', n: 15 },
  { id: 'geheim', name: 'Geheimschrift', n: 15 },
  { id: 'strahl', name: 'Zahlenstrahl', n: 15 },
  { id: 'nachbar', name: 'Nachbarzahlen', n: 15 },
  { id: 'vgl', name: 'Größer, kleiner, gleich', n: 15 },
  { id: 'plus', name: 'Plus über den Zehner', n: 30 },
  { id: 'minus', name: 'Minus über den Zehner', n: 30 },
  { id: 'begriffe', name: 'Rechenbegriffe: plus, minus, mal, geteilt', n: 24 },
  { id: 'raetsel', name: 'Zahlenrätsel', n: 15 }
];

var R = function (a, b) { return F.randInt(a, b); };
F.zb.fehlt = function (n) { return n === 1 ? ' fehlt 1' : ' fehlen ' + n; };

/* ---------------- Rechenwege ---------------- */
/* a + b: erst die Zehner, dann bis zum nächsten Zehner, dann den Rest */
F.zb.plusWeg = function (a, b) {
  var st = [], x = a;
  var tens = Math.floor(b / 10) * 10, e = b % 10;
  if (tens && e) st.push('Zerlege ' + b + ' in ' + tens + ' und ' + e + '.');
  if (tens) { st.push(x + ' + ' + tens + ' = ' + (x + tens) + '   (erst die Zehner)'); x += tens; }
  if (e) {
    var bis = 10 - x % 10;
    if (x % 10 !== 0 && e > bis) {
      var y = x + bis;
      st.push('Bis zum nächsten ' + (y % 100 === 0 ? 'Hunderter' : 'Zehner') + F.zb.fehlt(bis) + ': ' + x + ' + ' + bis + ' = ' + y);
      st.push('Jetzt noch den Rest: ' + e + ' − ' + bis + ' = ' + (e - bis) + ', also ' + y + ' + ' + (e - bis) + ' = ' + (y + e - bis));
    } else st.push(x + ' + ' + e + ' = ' + (x + e));
  }
  st.push('Ergebnis: ' + a + ' + ' + b + ' = ' + (a + b));
  return st;
};
/* a − b: erst die Zehner weg, dann zurück bis zum Zehner, dann den Rest */
F.zb.minusWeg = function (a, b) {
  var st = [], x = a;
  var tens = Math.floor(b / 10) * 10, e = b % 10;
  if (tens && e) st.push('Zerlege ' + b + ' in ' + tens + ' und ' + e + '.');
  if (tens) { st.push(x + ' − ' + tens + ' = ' + (x - tens) + '   (erst die Zehner weg)'); x -= tens; }
  if (e) {
    var zur = x % 10;
    if (zur !== 0 && e > zur) {
      var y = x - zur;
      st.push('Zurück bis zum ' + (y % 100 === 0 ? 'Hunderter' : 'Zehner') + ': ' + x + ' − ' + zur + ' = ' + y);
      st.push('Jetzt noch den Rest: ' + e + ' − ' + zur + ' = ' + (e - zur) + ', also ' + y + ' − ' + (e - zur) + ' = ' + (y - e + zur));
    } else st.push(x + ' − ' + e + ' = ' + (x - e));
  }
  st.push('Ergebnis: ' + a + ' − ' + b + ' = ' + (a - b));
  return st;
};
/* von a bis c ergänzen (für Platzhalter-Aufgaben): Sprünge zum Zehner, Zehner, Rest */
F.zb.ergWeg = function (a, c) {
  var hops = [], st = [], x = a;
  if (x % 10) {
    var t = 10 - x % 10;
    if (x + t <= c) { hops.push(t); st.push(x + ' → ' + (x + t) + '   (+' + t + ' bis zum Zehner)'); x += t; }
  }
  var tens = Math.floor((c - x) / 10) * 10;
  if (tens) { hops.push(tens); st.push(x + ' → ' + (x + tens) + '   (+' + tens + ')'); x += tens; }
  if (c - x) { hops.push(c - x); st.push(x + ' → ' + c + '   (+' + (c - x) + ')'); }
  st.push('Zusammen: ' + (hops.length > 1 ? hops.join(' + ') + ' = ' : '') + (c - a));
  return st;
};

/* ---------------- Aufgaben-Bausteine ---------------- */
F.zb.rech = function (aufgabe, frage, hilfe, weg) {
  return { typ: 'rechnung', aufgabe: aufgabe, frage: frage || 'Rechne.', hilfe: hilfe || '', loesungsweg: weg || [] };
};
/* Zahl-Aufgabe: zeile mit "_" = Eingabefeld, dar = Bild (Hundertertafel, Geheimschrift, Zahlenstrahl) */
F.zb.zahl = function (frage, antwort, zeile, dar, hilfe, weg) {
  return { typ: 'zahl', frage: frage, antwort: String(antwort), zeile: zeile || '', dar: dar || null, hilfe: hilfe || '', loesungsweg: weg || [] };
};
F.zb.hz = function (n) { return { h: Math.floor(n / 100), z: Math.floor(n / 10) % 10, e: n % 10 }; };

/* ---------------- Generatoren je Thema ---------------- */
F.zb.GEN_FN = {};

F.zb.GEN_FN.tafel = function (s) {
  var c = R(1, 9) * 100 + R(1, 8) * 10 + R(2, 9);
  if (c + 11 > 1000) c -= 100;
  var OFF = [-11, -10, -9, -1, 0, 1, 9, 10, 11];
  var NAME = { '-11': 'links oben', '-10': 'direkt darüber', '-9': 'rechts oben', '-1': 'links daneben', '1': 'rechts daneben', '9': 'links unten', '10': 'direkt darunter', '11': 'rechts unten' };
  var target, show;
  if (s === 'leicht') { target = F.rand([-1, 1]); show = [0, -10, 10, -1, 1]; }
  else if (s === 'mittel') { target = F.rand([-10, 10]); show = [0, -1, 1]; }
  else { target = F.rand([-11, -9, 9, 11]); show = [0]; }
  show = show.filter(function (o) { return o !== target; });
  var t = OFF.indexOf(target);
  var dar = { art: 'tafel', z: OFF.map(function (o) { return c + o; }), show: OFF.map(function (o) { return show.indexOf(o) >= 0; }), t: t };
  var ziel = c + target, weg = ['Die Zahl in der Mitte ist ' + c + '.'];
  if (Math.abs(target) === 1) weg.push('Das Feld ist ' + NAME[target] + ': ' + c + (target > 0 ? ' + 1 = ' : ' − 1 = ') + ziel);
  else if (Math.abs(target) === 10) weg.push('Das Feld ist ' + NAME[target] + ': ' + c + (target > 0 ? ' + 10 = ' : ' − 10 = ') + ziel + ' (eine Reihe = 10)');
  else {
    var v = target > 0 ? 10 : -10, h = target - v, m = c + v;
    weg.push('Das Feld ist ' + NAME[target] + '.');
    weg.push('Erst ' + (v > 0 ? 'nach unten: ' + c + ' + 10 = ' : 'nach oben: ' + c + ' − 10 = ') + m);
    weg.push('Dann ' + (h > 0 ? 'nach rechts: ' + m + ' + 1 = ' : 'nach links: ' + m + ' − 1 = ') + ziel);
  }
  return F.zb.zahl('Ausschnitt aus der Hundertertafel: Welche Zahl gehört in das orange Feld?', ziel, '', dar,
    'Nach rechts +1, nach links −1, nach unten +10, nach oben −10.', weg);
};

F.zb.GEN_FN.geheim = function (s) {
  var LEG = 'In der Geheimschrift ist ▢ ein Hunderter (100), | ein Zehner (10) und • ein Einer (1).';
  var h, z, e, dar, n;
  if (s === 'leicht') {
    h = R(1, 9); z = R(1, 9); e = R(1, 9); n = h * 100 + z * 10 + e;
    return F.zb.zahl('Geheimschrift: Welche Zahl ist das?', n, '= _', { art: 'geheim', h: h, z: z, e: e }, LEG,
      [h + ' Hunderter = ' + h * 100, z + ' Zehner = ' + z * 10, e + ' Einer = ' + e, h * 100 + ' + ' + z * 10 + ' + ' + e + ' = ' + n]);
  }
  if (s === 'mittel') {
    var art = R(0, 2);
    if (art === 2) {
      n = R(1, 9) * 100 + R(1, 9) * 10 + R(0, 9);
      var p = F.zb.hz(n), was = F.rand(['h', 'z', 'e']);
      if (was === 'e' && !p.e) was = 'z';
      var name = { h: ['Quadrate ▢ (Hunderter)', p.h], z: ['Striche | (Zehner)', p.z], e: ['Punkte • (Einer)', p.e] }[was];
      return F.zb.zahl('Du schreibst ' + n + ' in Geheimschrift. Wie viele ' + name[0] + ' brauchst du?', name[1], '_', null, LEG,
        [n + ' hat ' + p.h + ' Hunderter, ' + p.z + ' Zehner und ' + p.e + ' Einer.', 'Also ' + name[1] + ' ' + name[0] + '.']);
    }
    h = R(1, 9); z = R(0, 9); e = R(0, 9);
    if (art === 0) { if (R(0, 1)) z = 0; else e = 0; }
    if (!z && !e) e = R(1, 9);
    n = h * 100 + z * 10 + e;
    dar = { art: 'geheim', h: h, z: z, e: e };
    if (art === 1) {
      var seq = [];
      for (var i = 0; i < h; i++) seq.push('h');
      for (i = 0; i < z; i++) seq.push('z');
      for (i = 0; i < e; i++) seq.push('e');
      dar.mix = F.shuffle(seq).join('');
    }
    return F.zb.zahl('Geheimschrift: Welche Zahl ist das?' + (art === 1 ? ' Achtung, durcheinander!' : ''), n, '= _', dar, LEG + (art === 1 ? ' Zähle jede Sorte einzeln.' : ' Fehlt eine Sorte, schreibst du dort eine 0.'),
      [h + ' Hunderter, ' + z + ' Zehner, ' + e + ' Einer', (z === 0 ? 'Keine Zehner → an die Zehnerstelle kommt eine 0. ' : '') + (e === 0 ? 'Keine Einer → an die Einerstelle kommt eine 0. ' : '') + 'Die Zahl heißt ' + n + '.']);
  }
  // schwer: bündeln (mehr als 9 Zehner oder Einer)
  h = R(1, 7); z = R(1, 9); e = R(1, 9);
  if (R(0, 1)) z = R(10, 14); else e = R(10, 16);
  n = h * 100 + z * 10 + e;
  var weg = [h + ' Hunderter = ' + h * 100, z + ' Zehner = ' + z * 10 + (z > 9 ? '  (' + z + ' Zehner sind 1 Hunderter und ' + (z - 10) + ' Zehner!)' : ''),
    e + ' Einer = ' + e + (e > 9 ? '  (' + e + ' Einer sind 1 Zehner und ' + (e - 10) + ' Einer!)' : ''),
    h * 100 + ' + ' + z * 10 + ' + ' + e + ' = ' + n];
  return F.zb.zahl('Geheimschrift: Welche Zahl ist das? Tipp: Hier musst du bündeln!', n, '= _', { art: 'geheim', h: h, z: z, e: e }, LEG + ' 10 Einer sind 1 Zehner, 10 Zehner sind 1 Hunderter.', weg);
};

F.zb.GEN_FN.strahl = function (s) {
  var von, bis, step, big, labels, p;
  var frage = 'Auf welche Zahl zeigt der Pfeil?';
  if (s === 'leicht') {
    von = R(0, 9) * 100; bis = von + 100; step = 10; big = 50; labels = [von, von + 50, bis];
    do { p = von + R(1, 9) * 10; } while (p === von + 50);
  } else if (s === 'mittel') {
    if (R(0, 1)) {
      von = R(0, 9) * 100 + R(0, 9) * 10; bis = von + 10; step = 1; big = 5; labels = [von, bis];
      p = von + R(1, 9);
    } else {
      von = R(0, 9) * 100; bis = von + 100; step = 5; big = 10; labels = [von, von + 50, bis];
      do { p = von + R(1, 19) * 5; } while (p % 10 === 0);
    }
  } else {
    if (R(0, 2) === 0) {
      var a = R(1, 9) * 100, w = F.rand([100, 20, 200]);
      if (w === 20) a = R(10, 97) * 10;
      if (a + w > 1000) a = 1000 - w;
      var m = a + w / 2;
      return F.zb.zahl('Welche Zahl liegt am Zahlenstrahl genau in der Mitte zwischen ' + a + ' und ' + (a + w) + '?', m, 'Mitte: _', null,
        'Wie weit ist es von ' + a + ' bis ' + (a + w) + '? Die Hälfte davon gehst du von ' + a + ' aus weiter.',
        ['Von ' + a + ' bis ' + (a + w) + ' sind es ' + w + '.', 'Die Hälfte von ' + w + ' ist ' + (w / 2) + '.', a + ' + ' + (w / 2) + ' = ' + m]);
    }
    von = 0; bis = 1000; step = 50; big = 100; labels = [0, 500, 1000];
    do { p = R(1, 19) * 50; } while (p === 500);
  }
  var k = (p - von) / step;
  return F.zb.zahl(frage, p, 'Der Pfeil zeigt auf _', { art: 'strahl', von: von, bis: bis, step: step, big: big, labels: labels, p: p },
    'Von einem Strich zum nächsten sind es immer ' + step + '. Zähle die Striche ab ' + von + '.',
    ['Von Strich zu Strich: +' + step, 'Der Pfeil steht ' + k + ' Striche nach ' + von + '.', von + ' + ' + k + ' · ' + step + ' = ' + p]);
};

F.zb.GEN_FN.nachbar = function (s) {
  var n, art;
  if (s === 'leicht') {
    do { n = R(101, 989); } while (n % 10 === 0 || n % 10 === 9);
    if (R(0, 1)) return F.zb.zahl('Wie heißt der Nachfolger von ' + n + '?', n + 1, n + ' → _', null, 'Der Nachfolger ist 1 mehr.', [n + ' + 1 = ' + (n + 1)]);
    return F.zb.zahl('Wie heißt der Vorgänger von ' + n + '?', n - 1, '_ ← ' + n, null, 'Der Vorgänger ist 1 weniger.', [n + ' − 1 = ' + (n - 1)]);
  }
  if (s === 'mittel') {
    art = R(0, 2);
    if (art === 0) {
      n = R(1, 9) * 100 + F.rand([0, R(1, 9) * 10]);
      return F.zb.zahl('Wie heißt der Vorgänger von ' + n + '? Vorsicht!', n - 1, '_ ← ' + n, null, 'Der Vorgänger ist 1 weniger. Was kommt direkt vor ' + n + '?', [n + ' − 1 = ' + (n - 1)]);
    }
    if (art === 1) {
      n = R(1, 9) * 100 + R(0, 9) * 10 + 9;
      if (R(0, 2) === 0) n = R(1, 9) * 100 + 99;
      if (n >= 999) n = 899;
      return F.zb.zahl('Wie heißt der Nachfolger von ' + n + '? Vorsicht!', n + 1, n + ' → _', null, 'Der Nachfolger ist 1 mehr. Was kommt direkt nach ' + n + '?', [n + ' + 1 = ' + (n + 1)]);
    }
    do { n = R(101, 989); } while (n % 10 === 0);
    var u = n - n % 10, o = u + 10;
    if (R(0, 1)) return F.zb.zahl('Ergänze die Nachbarzehner.', o, u + ' < ' + n + ' < _', null, 'Nachbarzehner enden auf 0. Welcher Zehner kommt nach ' + n + '?', ['Der Zehner vor ' + n + ' ist ' + u + '.', 'Der nächste Zehner danach ist ' + u + ' + 10 = ' + o + '.']);
    return F.zb.zahl('Ergänze die Nachbarzehner.', u, '_ < ' + n + ' < ' + o, null, 'Nachbarzehner enden auf 0. Welcher Zehner kommt vor ' + n + '?', ['Mach die Einer zu 0: aus ' + n + ' wird ' + u + '.', u + ' < ' + n + ' < ' + o]);
  }
  art = R(0, 2);
  if (art === 2) {
    // Nachbarzehner über den Hunderter
    n = R(1, 8) * 100 + 90 + R(1, 9);
    return F.zb.zahl('Ergänze die Nachbarzehner. Vorsicht!', n - n % 10 + 10, (n - n % 10) + ' < ' + n + ' < _', null, 'Nach ' + (n - n % 10) + ' kommt der nächste Zehner: +10.',
      ['Der Zehner vor ' + n + ' ist ' + (n - n % 10) + '.', (n - n % 10) + ' + 10 = ' + (n - n % 10 + 10) + ' – das ist sogar ein Hunderter!']);
  }
  do { n = R(101, 989); } while (n % 100 === 0);
  var hu = n - n % 100, ho = hu + 100;
  if (art === 0) return F.zb.zahl('Ergänze die Nachbarhunderter.', ho, hu + ' < ' + n + ' < _', null, 'Nachbarhunderter enden auf 00.', ['Der Hunderter vor ' + n + ' ist ' + hu + '.', 'Der nächste Hunderter: ' + hu + ' + 100 = ' + ho]);
  return F.zb.zahl('Ergänze die Nachbarhunderter.', hu, '_ < ' + n + ' < ' + ho, null, 'Nachbarhunderter enden auf 00. Mach Zehner und Einer zu 0.', ['Aus ' + n + ' wird ' + hu + ' (Zehner und Einer werden 0).', hu + ' < ' + n + ' < ' + ho]);
};

F.zb.GEN_FN.vgl = function (s) {
  var l, r, a, b;
  if (s === 'leicht') {
    a = R(1, 9) * 100 + R(0, 9) * 10 + R(0, 9);
    var p = F.zb.hz(a);
    if (R(0, 1) && p.z !== p.e) b = p.h * 100 + p.e * 10 + p.z;          // 432 und 423
    else { do { b = R(1, 9) * 100 + p.z * 10 + p.e; } while (b === a); }   // anderer Hunderter
    l = String(a); r = String(b);
  } else if (s === 'mittel') {
    var art = R(0, 3);
    a = R(1, 9) * 100 + R(0, 9) * 10 + R(0, 9);
    if (art === 0) { b = a - a % 10 + R(0, 9); if (b === a) b = a - a % 10 + (a % 10 + 3) % 10; }   // nur Einer anders
    else if (art === 1) b = R(10, 99);                                                         // zweistellig
    else if (art === 2) b = a;                                                                 // gleich
    else { b = a - a % 100 + R(0, 9) * 10 + a % 10; if (b === a) b = a + (a % 100 < 90 ? 10 : -10); }   // nur Zehner anders
    if (R(0, 1)) { var t = a; a = b; b = t; }
    l = String(a); r = String(b);
  } else {
    var h = R(1, 8) * 100, x = R(11, 89), art2 = R(0, 2);
    if (art2 === 0) { l = h + ' + ' + x; r = String(h + x + F.rand([0, 0, 1, -1, 10, -10, 9])); }
    else if (art2 === 1) { a = R(1, 8) * 100 + R(0, 8) * 10 + R(3, 9); b = R(10 - a % 10 + 1, 9); l = a + ' + ' + b; r = String(a + b + F.rand([0, 1, -1, 10, -10])); }
    else { a = R(2, 9) * 100 + R(1, 9) * 10 + R(0, 6); b = R(a % 10 + 1, 9); l = a + ' − ' + b; r = String(a - b + F.rand([0, 1, -1, 10, -10])); }
    if (R(0, 1)) { var t2 = l; l = r; r = t2; }
  }
  return F.mtask.normalize({ typ: 'vergleich', links: l, rechts: r, frage: 'Setze <, > oder = ein.', hilfe: 'Vergleiche zuerst die Hunderter, dann die Zehner, dann die Einer. Steht eine Rechnung da, rechne sie zuerst aus.' });
};

/* Plus über den Zehner */
F.zb.GEN_FN.plus = function (s) {
  var a, b, c, H, Z, E, art;
  var hilfeE = function (x, y) { var bis = 10 - x % 10; return 'Bis zum nächsten Zehner' + F.zb.fehlt(bis) + '. Zerlege die ' + y + ' in ' + bis + ' und ' + (y - bis) + '.'; };
  if (s === 'leicht') {
    if (R(0, 3) === 0) {
      // Päckchen: Zehnerübergang mit demselben Hunderter
      H = R(1, 9); Z = R(0, 8);
      var rows = [], used = {};
      while (rows.length < 4) {
        E = R(2, 9); b = R(11 - E, 9);
        a = H * 100 + Z * 10 + E;
        if (used[a + '+' + b]) continue;
        used[a + '+' + b] = 1;
        rows.push({ aufgabe: a + ' + ' + b + ' = _', antwort: String(a + b) });
      }
      return { typ: 'paeckchen', frage: 'Rechne das Päckchen. Immer über den Zehner!', zeilen: rows, hilfe: 'Rechne erst bis zum nächsten Zehner, dann den Rest.',
        loesungsweg: F.zb.plusWeg(+rows[0].aufgabe.split(' ')[0], +rows[0].aufgabe.split(' ')[2]).slice(0, -1).concat(['Die anderen gehen genauso.']) };
    }
    E = R(2, 9); a = R(1, 9) * 100 + R(0, 8) * 10 + E; b = R(11 - E, 9);
    return F.zb.rech(a + ' + ' + b + ' = _', 'Rechne. Denk an den Zehner!', hilfeE(a, b), F.zb.plusWeg(a, b));
  }
  if (s === 'mittel') {
    art = R(0, 3);
    if (art <= 1) {
      // HZE + ZE mit Zehnerübergang (ohne Hunderter)
      H = R(1, 9); E = R(2, 9); var e2 = R(11 - E, 9), z2 = R(1, 6); Z = R(0, 8 - z2);
      a = H * 100 + Z * 10 + E; b = z2 * 10 + e2;
      return F.zb.rech(a + ' + ' + b + ' = _', 'Rechne. Erst die Zehner, dann die Einer.', 'Rechne erst ' + a + ' + ' + z2 * 10 + '. Dann die ' + e2 + ' über den Zehner.', F.zb.plusWeg(a, b));
    }
    E = R(2, 9); a = R(1, 9) * 100 + R(0, 8) * 10 + E; b = R(11 - E, 9); c = a + b;
    if (art === 2) return F.zb.rech(a + ' + _ = ' + c, 'Welche Zahl fehlt?', 'Wie viel fehlt von ' + a + ' bis ' + c + '? Rechne erst bis zum Zehner ' + (a - a % 10 + 10) + '.', F.zb.ergWeg(a, c));
    return F.zb.rech('_ + ' + b + ' = ' + c, 'Welche Zahl fehlt? Tipp: Rechne rückwärts.', 'Rechne rückwärts mit Minus: ' + c + ' − ' + b + '.', ['Umkehraufgabe: ' + c + ' − ' + b + ' = _'].concat(F.zb.minusWeg(c, b)));
  }
  art = R(0, 2);
  if (art === 0) {
    // über den Hunderter: 395 + 8
    E = R(2, 9); a = R(1, 8) * 100 + 90 + E; b = R(11 - E, 9);
    return F.zb.rech(a + ' + ' + b + ' = _', 'Rechne. Vorsicht, Hunderter!', 'Bis zum nächsten Hunderter' + F.zb.fehlt(10 - E) + '.', F.zb.plusWeg(a, b));
  }
  if (art === 1) {
    // HZE + ZE über den Hunderter: 386 + 27
    E = R(2, 9); Z = R(5, 9); a = R(1, 8) * 100 + Z * 10 + E;
    var ee = R(11 - E, 9), zz = R(Math.max(1, 9 - Z), 6);
    b = zz * 10 + ee;
    return F.zb.rech(a + ' + ' + b + ' = _', 'Rechne. Erst die Zehner, dann die Einer.', 'Rechne erst ' + a + ' + ' + zz * 10 + '. Dann die ' + ee + ' über den Zehner.', F.zb.plusWeg(a, b));
  }
  // Platzhalter mit ZE: 465 + _ = 492
  E = R(2, 9); var z3 = R(1, 5); Z = R(0, 8 - z3); a = R(1, 9) * 100 + Z * 10 + E; b = z3 * 10 + R(11 - E, 9); c = a + b;
  return F.zb.rech(a + ' + _ = ' + c, 'Welche Zahl fehlt?', 'Springe von ' + a + ' erst zum nächsten Zehner, dann in Zehnerschritten, dann den Rest.', F.zb.ergWeg(a, c));
};

/* Minus über den Zehner */
F.zb.GEN_FN.minus = function (s) {
  var a, b, c, H, Z, E, art;
  var hilfeE = function (x, y) { var zur = x % 10; return zur ? 'Zurück bis zum Zehner ' + (zur === 1 ? 'ist es 1' : 'sind es ' + zur) + '. Zerlege die ' + y + ' in ' + zur + ' und ' + (y - zur) + '.' : 'Von ' + x + ' gehst du ' + y + ' zurück.'; };
  if (s === 'leicht') {
    if (R(0, 3) === 0) {
      H = R(1, 9); Z = R(1, 9);
      var rows = [], used = {};
      while (rows.length < 4) {
        E = R(1, 8); b = R(E + 1, 9);
        a = H * 100 + Z * 10 + E;
        if (used[a + '-' + b]) continue;
        used[a + '-' + b] = 1;
        rows.push({ aufgabe: a + ' − ' + b + ' = _', antwort: String(a - b) });
      }
      return { typ: 'paeckchen', frage: 'Rechne das Päckchen. Immer über den Zehner!', zeilen: rows, hilfe: 'Rechne erst zurück bis zum Zehner, dann den Rest.',
        loesungsweg: F.zb.minusWeg(+rows[0].aufgabe.split(' ')[0], +rows[0].aufgabe.split(' ')[2]).slice(0, -1).concat(['Die anderen gehen genauso.']) };
    }
    E = R(1, 8); a = R(1, 9) * 100 + R(1, 9) * 10 + E; b = R(E + 1, 9);
    return F.zb.rech(a + ' − ' + b + ' = _', 'Rechne. Denk an den Zehner!', hilfeE(a, b), F.zb.minusWeg(a, b));
  }
  if (s === 'mittel') {
    art = R(0, 3);
    if (art <= 1) {
      // HZE − ZE mit Zehnerübergang (ohne Hunderter)
      E = R(0, 8); var e2 = R(E + 1, 9), z2 = R(1, 5); Z = R(z2 + 1, 9);
      a = R(1, 9) * 100 + Z * 10 + E; b = z2 * 10 + e2;
      return F.zb.rech(a + ' − ' + b + ' = _', 'Rechne. Erst die Zehner weg, dann die Einer.', 'Rechne erst ' + a + ' − ' + z2 * 10 + '. Dann die ' + e2 + ' über den Zehner zurück.', F.zb.minusWeg(a, b));
    }
    E = R(1, 8); a = R(1, 9) * 100 + R(1, 9) * 10 + E; b = R(E + 1, 9); c = a - b;
    if (art === 2) return F.zb.rech(a + ' − _ = ' + c, 'Welche Zahl fehlt?', 'Wie weit ist es von ' + c + ' bis ' + a + '? Rechne von ' + c + ' aus hoch.', ['Tipp: Rechne von ' + c + ' bis ' + a + ' hoch.'].concat(F.zb.ergWeg(c, a)));
    // Umkehraufgabe: _ − 8 = 345
    return F.zb.rech('_ − ' + b + ' = ' + c, 'Welche Zahl fehlt? Tipp: Rechne rückwärts.', 'Rechne rückwärts mit Plus: ' + c + ' + ' + b + '.', ['Umkehraufgabe: ' + c + ' + ' + b + ' = _'].concat(F.zb.plusWeg(c, b)));
  }
  art = R(0, 2);
  if (art === 0) {
    // über den Hunderter zurück: 403 − 8
    E = R(1, 8); a = R(2, 9) * 100 + E; b = R(E + 1, 9);
    return F.zb.rech(a + ' − ' + b + ' = _', 'Rechne. Vorsicht, Hunderter!', 'Zurück bis zum Hunderter ' + (a - E) + ' ' + (E === 1 ? 'ist es 1' : 'sind es ' + E) + '.', F.zb.minusWeg(a, b));
  }
  if (art === 1) {
    // HZE − ZE über den Hunderter: 512 − 27
    E = R(0, 7); Z = R(0, 3); a = R(2, 9) * 100 + Z * 10 + E;
    var ee = R(E + 1, 9), zz = R(Z + 1, 6);
    b = zz * 10 + ee;
    return F.zb.rech(a + ' − ' + b + ' = _', 'Rechne. Erst die Zehner weg, dann die Einer.', 'Rechne erst ' + a + ' − ' + zz * 10 + '. Dann die ' + ee + ' über den Zehner zurück.', F.zb.minusWeg(a, b));
  }
  // Platzhalter mit ZE: 432 − _ = 414
  E = R(0, 7); var z3 = R(1, 4); Z = R(z3 + 1, 9); a = R(1, 9) * 100 + Z * 10 + E; b = z3 * 10 + R(E + 1, 9); c = a - b;
  return F.zb.rech(a + ' − _ = ' + c, 'Welche Zahl fehlt?', 'Wie weit ist es von ' + c + ' bis ' + a + '? Rechne von ' + c + ' aus hoch.', ['Tipp: Rechne von ' + c + ' bis ' + a + ' hoch.'].concat(F.zb.ergWeg(c, a)));
};

F.zb.GEN_FN.raetsel = function (s) {
  var n, p, art, Z = 'Meine Zahl: _';
  var teile = function (q) {
    return [{ t: q.h + ' Hunderter', w: q.h * 100 }, { t: q.z + ' Zehner', w: q.z * 10 }, { t: q.e + ' Einer', w: q.e }];
  };
  if (s === 'leicht') {
    n = R(1, 9) * 100 + R(0, 9) * 10 + R(1, 9); p = F.zb.hz(n);
    return F.zb.zahl('Zahlenrätsel: Meine Zahl hat ' + p.h + ' Hunderter, ' + p.z + ' Zehner und ' + p.e + ' Einer.', n, Z, null,
      'Schreibe Hunderter, Zehner und Einer in die Stellentafel: H Z E.', [p.h * 100 + ' + ' + p.z * 10 + ' + ' + p.e + ' = ' + n]);
  }
  if (s === 'mittel') {
    art = R(0, 4);
    if (art === 0) {
      n = R(1, 9) * 100 + R(0, 9) * 10 + R(1, 9); p = F.zb.hz(n);
      var tt = F.shuffle(teile(p));
      return F.zb.zahl('Zahlenrätsel: Meine Zahl hat ' + tt[0].t + ', ' + tt[1].t + ' und ' + tt[2].t + '. Vorsicht, durcheinander!', n, Z, null,
        'Ordne zuerst: Hunderter, dann Zehner, dann Einer.', ['Geordnet: ' + p.h + ' Hunderter, ' + p.z + ' Zehner, ' + p.e + ' Einer', p.h * 100 + ' + ' + p.z * 10 + ' + ' + p.e + ' = ' + n]);
    }
    if (art === 1) {
      var u = R(10, 98) * 10, e = R(1, 9); n = u + e;
      return F.zb.zahl('Zahlenrätsel: Meine Zahl liegt zwischen ' + u + ' und ' + (u + 10) + '. Sie hat ' + e + ' Einer.', n, Z, null,
        'Alle Zahlen zwischen ' + u + ' und ' + (u + 10) + ' fangen gleich an. Nur die Einer sind anders.', ['Die Zahl fängt an wie ' + u + '.', 'Mit ' + e + ' Einern heißt sie ' + n + '.']);
    }
    if (art === 2) {
      var E2 = R(2, 9); n = R(1, 9) * 100 + R(0, 9) * 10 + E2; var b = R(11 - E2, 9); if (n + b > 999) n -= 100;
      return F.zb.zahl('Zahlenrätsel: Wenn du zu meiner Zahl ' + b + ' addierst, erhältst du ' + (n + b) + '.', n, Z, null,
        'Rechne rückwärts: ' + (n + b) + ' − ' + b + '.', ['Rückwärts rechnen: ' + (n + b) + ' − ' + b].concat(F.zb.minusWeg(n + b, b)));
    }
    if (art === 3) {
      var E3 = R(1, 8); n = R(1, 9) * 100 + R(1, 9) * 10 + E3; var b2 = R(E3 + 1, 9);
      return F.zb.zahl('Zahlenrätsel: Wenn du von meiner Zahl ' + b2 + ' subtrahierst, erhältst du ' + (n - b2) + '.', n, Z, null,
        'Rechne rückwärts: ' + (n - b2) + ' + ' + b2 + '.', ['Rückwärts rechnen: ' + (n - b2) + ' + ' + b2].concat(F.zb.plusWeg(n - b2, b2)));
    }
    n = R(1, 9) * 100 + F.rand([99, R(0, 9) * 10 + 9]); if (n >= 999) n = 499;
    return F.zb.zahl('Zahlenrätsel: Meine Zahl ist der Nachfolger von ' + n + '.', n + 1, Z, null, 'Der Nachfolger ist 1 mehr.', [n + ' + 1 = ' + (n + 1)]);
  }
  art = R(0, 3);
  if (art === 0) {
    var h = R(1, 9), z = R(1, 4); n = h * 100 + z * 10 + 2 * z;
    return F.zb.zahl('Zahlenrätsel: Meine Zahl liegt zwischen ' + h * 100 + ' und ' + (h * 100 + 100) + '. Die Zehnerziffer ist ' + z + '. Die Einerziffer ist doppelt so groß wie die Zehnerziffer.', n, Z, null,
      'Hunderter: ' + h + '. Was ist das Doppelte von ' + z + '?', ['Hunderterziffer: ' + h, 'Zehnerziffer: ' + z, 'Einerziffer: das Doppelte von ' + z + ' = ' + 2 * z, 'Die Zahl heißt ' + n + '.']);
  }
  if (art === 1) {
    var m = R(1, 8) * 100 + 90 + R(0, 9);
    return F.zb.zahl('Zahlenrätsel: Meine Zahl ist um 10 größer als ' + m + '.', m + 10, Z, null, 'Rechne ' + m + ' + 10. Achtung, du kommst über den Hunderter!',
      [m + ' + 10 = ' + (m + 10), 'Die Zehner werden 1 mehr – aus 9 Zehnern werden 10 Zehner = 1 Hunderter.']);
  }
  if (art === 2) {
    var k = R(2, 9) * 100 + R(0, 9) * 10 + R(0, 9);
    return F.zb.zahl('Zahlenrätsel: Meine Zahl ist um 100 kleiner als ' + k + '.', k - 100, Z, null, 'Nur die Hunderterziffer wird 1 kleiner.', [k + ' − 100 = ' + (k - 100)]);
  }
  var hh = R(1, 7), d = R(1, 2); n = hh * 100 + (hh + d) * 10;
  return F.zb.zahl('Zahlenrätsel: Die Hunderterziffer ist ' + hh + '. Die Zehnerziffer ist um ' + d + ' größer. Die Einerziffer ist 0.', n, Z, null,
    'Zehnerziffer: ' + hh + ' + ' + d + '.', ['Hunderterziffer: ' + hh, 'Zehnerziffer: ' + hh + ' + ' + d + ' = ' + (hh + d), 'Einerziffer: 0', 'Die Zahl heißt ' + n + '.']);
};

/* Rechenbegriffe: addieren, subtrahieren, multiplizieren, dividieren (+ Summe, Differenz, Produkt, Quotient) */
F.zb.OPS = [
  { op: '+', verb: 'addieren', name: 'plus', erg: 'Summe', art: 'die', wie: 'plus rechnen (+)', heisst: 'zusammenzählen' },
  { op: '−', verb: 'subtrahieren', name: 'minus', erg: 'Differenz', art: 'die', wie: 'minus rechnen (−)', heisst: 'abziehen, wegnehmen' },
  { op: '·', verb: 'multiplizieren', name: 'mal', erg: 'Produkt', art: 'das', wie: 'mal rechnen (·)', heisst: 'malnehmen' },
  { op: ':', verb: 'dividieren', name: 'geteilt', erg: 'Quotient', art: 'der', wie: 'geteilt rechnen (:)', heisst: 'teilen' }
];
/* passende Zahlen: a op b, Ergebnis ganz und höchstens 1000 */
F.zb.opZahlen = function (op, s) {
  var a, b;
  if (op === '+') {
    if (s === 'leicht') { a = R(11, 59); b = R(11, 39); }
    else if (s === 'mittel') { a = R(1, 8) * 100 + R(0, 8) * 10 + R(2, 9); b = R(11 - a % 10, 9); }
    else { a = R(101, 899); b = R(11, 89); }
    return [a, b, a + b];
  }
  if (op === '−') {
    if (s === 'leicht') { a = R(21, 99); b = R(2, 9); }
    else if (s === 'mittel') { a = R(101, 999); b = R(2, 9); }
    else { a = R(201, 999); b = R(11, 89); }
    return [a, b, a - b];
  }
  if (op === '·') {
    a = R(2, 10); b = R(2, 10);
    if (s === 'schwer' && R(0, 1)) b = R(2, 9) * 10;
    return [a, b, a * b];
  }
  b = R(2, 10); var q = R(2, 10);
  if (s === 'schwer' && R(0, 1)) q = R(2, 9) * 10;
  return [b * q, b, q];
};
F.zb.opRechne = function (o, a, b) { return o.op === '+' ? a + b : o.op === '−' ? a - b : o.op === '·' ? a * b : a / b; };

/* Aufgabe "in Worten": Rechnung selbst aufschreiben und ausrechnen */
F.zb.wortAufgabe = function (o, s) {
  var z = F.zb.opZahlen(o.op, s), a = z[0], b = z[1], c = z[2];
  var formen = {
    '+': [['Addiere ' + b + ' zu ' + a + '.', 'leicht'], ['Addiere ' + a + ' und ' + b + '.', 'leicht'], ['Berechne die Summe von ' + a + ' und ' + b + '.', 'mittel'],
      ['Zähle ' + b + ' zu ' + a + ' dazu.', 'mittel'], ['Vermehre ' + a + ' um ' + b + '.', 'schwer'], ['Wie groß ist die Summe aus ' + a + ' und ' + b + '?', 'schwer']],
    '−': [['Subtrahiere ' + b + ' von ' + a + '.', 'leicht'], ['Ziehe ' + b + ' von ' + a + ' ab.', 'leicht'], ['Berechne die Differenz von ' + a + ' und ' + b + '.', 'mittel'],
      ['Nimm ' + b + ' von ' + a + ' weg.', 'mittel'], ['Vermindere ' + a + ' um ' + b + '.', 'schwer'], ['Subtrahiere ' + b + ' von ' + a + '. Vorsicht, welche Zahl steht vorne?', 'schwer']],
    '·': [['Multipliziere ' + a + ' mit ' + b + '.', 'leicht'], ['Rechne ' + a + ' mal ' + b + '.', 'leicht'], ['Berechne das Produkt von ' + a + ' und ' + b + '.', 'mittel'],
      ['Nimm ' + a + ' mal ' + b + '.', 'mittel'], ['Wie groß ist das Produkt aus ' + a + ' und ' + b + '?', 'schwer'], ['Verdopple ' + (a * 10 + b) + '.', 'schwer']],
    ':': [['Dividiere ' + a + ' durch ' + b + '.', 'leicht'], ['Teile ' + a + ' durch ' + b + '.', 'leicht'], ['Berechne den Quotienten von ' + a + ' und ' + b + '.', 'mittel'],
      ['Verteile ' + a + ' gerecht auf ' + b + '. Wie viel bekommt jeder?', 'mittel'], ['Wie groß ist der Quotient aus ' + a + ' und ' + b + '?', 'schwer'], ['Halbiere ' + (R(11, 49) * 2) + '.', 'schwer']]
  }[o.op];
  var rang = { leicht: 0, mittel: 1, schwer: 2 };
  var passend = formen.filter(function (f) { return rang[f[1]] <= rang[s]; });
  var f = F.rand(passend.slice(-3));
  var text = f[0];
  // Sonderfälle "verdopple" und "halbiere"
  var m;
  if ((m = text.match(/^Verdopple (\d+)/))) { a = +m[1]; b = 2; c = a * 2; }
  if ((m = text.match(/^Halbiere (\d+)/))) { a = +m[1]; b = 2; c = a / 2; }
  var rech = a + ' ' + o.op + ' ' + b;
  var wort = text.split(' ')[0].toLowerCase();
  var bedeutung = /^verdopple/.test(wort) ? '„verdoppeln“ heißt mal 2 rechnen' : /^halbiere/.test(wort) ? '„halbieren“ heißt geteilt durch 2 rechnen' :
    /summe|differenz|produkt|quotient/i.test(text) ? (o.art === 'der' ? 'Der' : o.art === 'das' ? 'Das' : 'Die') + ' ' + o.erg + ' ist das Ergebnis beim ' + o.verb.charAt(0).toUpperCase() + o.verb.slice(1) + ' – also ' + o.name + ' (' + o.op + ')' :
    o.verb + ' heißt ' + o.wie;
  var hilfe = bedeutung.charAt(0).toUpperCase() + bedeutung.slice(1) + '.' + (o.op === '−' && /^(Subtrahiere|Ziehe|Nimm) /.test(text) ? ' Bei „' + b + ' von ' + a + '“ steht die ' + a + ' vorne: ' + a + ' − ' + b + '.' : '');
  var weg = [bedeutung.charAt(0).toUpperCase() + bedeutung.slice(1) + '.', 'Rechnung: ' + rech, 'Ergebnis: ' + rech + ' = ' + c];
  if (o.op === '+' || o.op === '−') {
    var w2 = o.op === '+' ? F.zb.plusWeg(a, b) : F.zb.minusWeg(a, b);
    if (w2.length > 2) weg = weg.slice(0, 2).concat(w2);
  }
  if (/summe|differenz|produkt|quotient/i.test(text)) weg.push((o.art === 'der' ? 'Der' : o.art === 'das' ? 'Das' : 'Die') + ' ' + o.erg + ' ist ' + c + '.');
  return { typ: 'sachaufgabe', frage: text + ' Schreib die Rechnung auf.', rechnung: rech + ' = ' + c, antwort: String(c), einheit: '', antwortsatz: '',
    ohneSatz: true, op: o.op, hilfe: hilfe, loesungsweg: weg };
};

/* Begriffe abfragen: Was bedeutet …? Welches Zeichen? Wie heißt das Ergebnis? */
F.zb.begriffFrage = function (o, s) {
  var formen = s === 'leicht' ? [0, 1, 5] : s === 'mittel' ? [0, 1, 2, 5] : [2, 3, 4, 5];
  var f = F.rand(formen), z, a, b, c;
  var base = function (frage, optionen, antwort, hilfe, erkl) {
    return { typ: 'auswahl', frage: frage, optionen: optionen, antwort: antwort, hilfe: hilfe, erklaerung: erkl, loesungsweg: [] };
  };
  var merk = o.verb.charAt(0).toUpperCase() + o.verb.slice(1) + ' heißt ' + o.wie + ' – ' + o.heisst + '. Das Ergebnis heißt ' + o.erg + '.';
  if (f === 0) return base('Was bedeutet „' + o.verb + '“?', F.zb.OPS.map(function (x) { return x.wie; }), o.wie,
    'Denk an die Rechenzeichen: + − · :', merk);
  if (f === 1) return base('Welches Rechenzeichen gehört zu „' + o.verb + '“?', F.zb.OPS.map(function (x) { return x.op; }), o.op,
    'Plus, minus, mal oder geteilt?', merk);
  if (f === 2) return base('Wie heißt das Ergebnis beim ' + o.verb.charAt(0).toUpperCase() + o.verb.slice(1) + '?', F.zb.OPS.map(function (x) { return x.erg; }), o.erg,
    'Summe, Differenz, Produkt, Quotient – welches gehört zu ' + o.name + '?', merk);
  if (f === 3) {
    z = F.zb.opZahlen(o.op, 'leicht'); a = z[0]; b = z[1]; c = z[2];
    return base('Bei ' + a + ' ' + o.op + ' ' + b + ' = ' + c + ' heißt die ' + c + ' …', F.zb.OPS.map(function (x) { return x.art + ' ' + x.erg; }), o.art + ' ' + o.erg,
      'Welches Rechenzeichen steht da? Wie heißt das Ergebnis dazu?', 'Bei ' + o.name + ' (' + o.op + ') heißt das Ergebnis ' + o.erg + '. Also ist ' + c + ' ' + o.art + ' ' + o.erg + '.');
  }
  if (f === 4) {
    z = F.zb.opZahlen(o.op, 'leicht'); a = z[0]; b = z[1];
    var frage = { '+': 'Berechne die Summe von ' + a + ' und ' + b, '−': 'Berechne die Differenz von ' + a + ' und ' + b, '·': 'Berechne das Produkt von ' + a + ' und ' + b, ':': 'Berechne den Quotienten von ' + a + ' und ' + b }[o.op];
    return base('Welche Rechnung passt zu: „' + frage + '“?', F.zb.OPS.map(function (x) { return a + ' ' + x.op + ' ' + b; }), a + ' ' + o.op + ' ' + b,
      o.erg + ' – zu welchem Rechenzeichen gehört das?', o.art.charAt(0).toUpperCase() + o.art.slice(1) + ' ' + o.erg + ' gehört zum ' + o.verb.charAt(0).toUpperCase() + o.verb.slice(1) + ' (' + o.op + '): ' + a + ' ' + o.op + ' ' + b + ' = ' + F.zb.opRechne(o, a, b) + '.');
  }
  // f === 5: welche Rechnung passt zum Satz?
  z = F.zb.opZahlen(o.op, s === 'leicht' ? 'leicht' : 'mittel'); a = z[0]; b = z[1];
  var satz = { '+': 'Addiere ' + b + ' zu ' + a, '−': 'Subtrahiere ' + b + ' von ' + a, '·': 'Multipliziere ' + a + ' mit ' + b, ':': 'Dividiere ' + a + ' durch ' + b }[o.op];
  var opts = o.op === '−' ? [a + ' − ' + b, b + ' − ' + a, a + ' + ' + b, a + ' · ' + b] : o.op === ':' ? [a + ' : ' + b, b + ' : ' + a, a + ' − ' + b, a + ' · ' + b] :
    F.zb.OPS.map(function (x) { return a + ' ' + x.op + ' ' + b; });
  return base('Welche Rechnung passt zu: „' + satz + '“?', opts, a + ' ' + o.op + ' ' + b,
    o.verb + ' heißt ' + o.wie + '.' + (o.op === '−' ? ' Die Zahl hinter „von“ steht vorne.' : o.op === ':' ? ' Die Zahl vor „durch“ steht vorne.' : ''),
    satz + ' heißt: ' + a + ' ' + o.op + ' ' + b + ' = ' + F.zb.opRechne(o, a, b) + '.');
};

F.zb.GEN_FN.begriffe = function (s) {
  var o = F.rand(F.zb.OPS);
  return R(0, 2) === 0 ? F.zb.begriffFrage(o, s) : F.zb.wortAufgabe(o, s);
};

/* eine fertige Aufgabe zu einem Thema */
F.zb.make = function (topic, stufe) {
  var raw = F.zb.GEN_FN[topic.id](stufe);
  var a = ['vergleich', 'zahl', 'auswahl', 'sachaufgabe'].indexOf(raw.typ) >= 0 ? raw : F.mtask.normalize(raw);
  if (!a) return null;
  if (raw.typ === 'paeckchen' || raw.typ === 'rechnung') { a.hilfe = raw.hilfe; a.loesungsweg = raw.loesungsweg; if (raw.frage) a.frage = raw.frage; }
  a.id = F.uid();
  a.thema = topic.name;
  a.stufe = stufe;
  return a;
};
/* n neue Aufgaben zu einem Thema – ohne Doppelte */
F.zb.fill = function (pack, topic, n) {
  var keys = {}, out = 0, tries = 0;
  pack.aufgaben.forEach(function (a) { keys[F.taskKey(a)] = 1; });
  var stufen = ['leicht', 'mittel', 'schwer'];
  while (out < n && tries < n * 30) {
    tries++;
    var a = F.zb.make(topic, stufen[out % 3]);
    if (!a) continue;
    var k = F.taskKey(a);
    if (keys[k]) continue;
    keys[k] = 1;
    pack.aufgaben.push(a);
    out++;
  }
  return out;
};

/* ---------------- Erklärungen (Nachlesen) ---------------- */
F.zb.THEMEN = [
  { titel: 'Hundertertafel', text: 'In der Hundertertafel stehen die Zahlen in Reihen zu je 10. Wenn du weißt, wohin du gehst, kannst du jede Zahl ausrechnen.',
    schritte: ['Nach rechts: 1 mehr (+1)', 'Nach links: 1 weniger (−1)', 'Nach unten: 10 mehr (+10)', 'Nach oben: 10 weniger (−10)', 'Schräg: erst nach oben oder unten, dann nach links oder rechts'],
    beispiel: 'Mitte 347 – welche Zahl steht rechts unten?', beispielSchritte: ['Nach unten: 347 + 10 = 357', 'Nach rechts: 357 + 1 = 358'] },
  { titel: 'Geheimschrift', text: 'In der Geheimschrift ist ▢ ein Hunderter, | ein Zehner und • ein Einer. Du zählst jede Sorte und schreibst die Zahl in H Z E.',
    schritte: ['Zähle die Quadrate ▢ – das sind die Hunderter.', 'Zähle die Striche | – das sind die Zehner.', 'Zähle die Punkte • – das sind die Einer.', 'Fehlt eine Sorte, schreibst du dort eine 0.', 'Sind es 10 oder mehr Striche oder Punkte: bündeln! 10 Einer = 1 Zehner, 10 Zehner = 1 Hunderter.'],
    beispiel: '▢▢▢ |||| ••••••• ', beispielSchritte: ['3 Hunderter, 4 Zehner, 7 Einer', '300 + 40 + 7 = 347'] },
  { titel: 'Zahlenstrahl', text: 'Am Zahlenstrahl stehen die Zahlen der Größe nach. Schau zuerst, wie groß ein Schritt von Strich zu Strich ist.',
    schritte: ['Lies die Zahlen ab, die schon dastehen.', 'Finde heraus: Wie viel ist ein Schritt von Strich zu Strich (1, 5, 10, 50 oder 100)?', 'Zähle die Striche bis zum Pfeil und rechne die Schritte dazu.'],
    beispiel: 'Zahlenstrahl von 300 bis 400, Striche in 10er-Schritten, Pfeil beim 4. Strich', beispielSchritte: ['Ein Schritt = 10', '4 Schritte = 40', '300 + 40 = 340'] },
  { titel: 'Nachbarzahlen', text: 'Der Vorgänger ist 1 weniger, der Nachfolger ist 1 mehr. Nachbarzehner enden auf 0, Nachbarhunderter auf 00.',
    schritte: ['Vorgänger: −1  (Vorsicht bei 400: der Vorgänger ist 399)', 'Nachfolger: +1  (Vorsicht bei 599: der Nachfolger ist 600)', 'Nachbarzehner: der Zehner davor und der Zehner danach (340 < 347 < 350)', 'Nachbarhunderter: der Hunderter davor und danach (300 < 347 < 400)'],
    beispiel: 'Nachbarzehner von 396', beispielSchritte: ['Der Zehner davor: 390', 'Der Zehner danach: 390 + 10 = 400', '390 < 396 < 400'] },
  { titel: 'Größer, kleiner, gleich', text: 'Vergleiche Stelle für Stelle von links: erst die Hunderter, dann die Zehner, dann die Einer. Das Krokodil 🐊 frisst immer die größere Zahl.',
    schritte: ['Steht eine Rechnung da? Erst ausrechnen!', 'Hunderter vergleichen. Sind sie gleich, die Zehner vergleichen.', 'Sind auch die Zehner gleich, die Einer vergleichen.', '< heißt kleiner als, > heißt größer als, = heißt gleich.'],
    beispiel: '432 ? 423', beispielSchritte: ['Hunderter: 4 und 4 – gleich', 'Zehner: 3 ist mehr als 2', 'Also 432 > 423'] },
  { titel: 'Plus über den Zehner', text: 'Wenn die Einer zusammen mehr als 10 sind, rechnest du in zwei Schritten: erst bis zum nächsten Zehner, dann den Rest.',
    schritte: ['Ist die zweite Zahl größer als 10? Dann erst die Zehner dazu.', 'Wie viel fehlt bis zum nächsten Zehner?', 'Zerlege die Einer: so viel bis zum Zehner – und den Rest.', 'Rechne bis zum Zehner, dann den Rest dazu.'],
    beispiel: '347 + 8', beispielSchritte: ['Bis zum nächsten Zehner (350) fehlen 3.', 'Zerlege 8 in 3 und 5.', '347 + 3 = 350', '350 + 5 = 355'] },
  { titel: 'Minus über den Zehner', text: 'Wenn du mehr Einer wegnehmen musst, als da sind, rechnest du in zwei Schritten: erst zurück bis zum Zehner, dann den Rest.',
    schritte: ['Ist die zweite Zahl größer als 10? Dann erst die Zehner weg.', 'Wie weit ist es zurück bis zum Zehner?', 'Zerlege die Einer: so viel bis zum Zehner – und den Rest.', 'Rechne zurück bis zum Zehner, dann den Rest weg.'],
    beispiel: '352 − 7', beispielSchritte: ['Zurück bis zum Zehner (350) sind es 2.', 'Zerlege 7 in 2 und 5.', '352 − 2 = 350', '350 − 5 = 345'] },
  { titel: 'Rechenbegriffe: plus, minus, mal, geteilt', text: 'In Mathe-Aufgaben stehen oft Fachwörter statt Rechenzeichen. Wenn du die Wörter kennst, weißt du sofort, was du rechnen musst.',
    schritte: ['addieren = plus (+) = zusammenzählen → das Ergebnis heißt Summe', 'subtrahieren = minus (−) = abziehen → das Ergebnis heißt Differenz', 'multiplizieren = mal (·) = malnehmen → das Ergebnis heißt Produkt',
      'dividieren = geteilt (:) = teilen → das Ergebnis heißt Quotient', 'verdoppeln = mal 2 · halbieren = geteilt durch 2',
      'Achtung: „Subtrahiere 8 von 35“ heißt 35 − 8. Die Zahl hinter „von“ kommt nach vorne!'],
    beispiel: 'Addiere 12 zu 19.', beispielSchritte: ['„addieren“ heißt plus rechnen.', 'Rechnung: 19 + 12', '19 + 1 = 20, 20 + 11 = 31', 'Die Summe ist 31.'] },
  { titel: 'Zahlenrätsel', text: 'Lies das Rätsel Satz für Satz. Schreib dir auf, was du über Hunderter, Zehner und Einer weißt.',
    schritte: ['Ordne: erst Hunderter, dann Zehner, dann Einer.', '„addierst“ heißt plus, „subtrahierst“ heißt minus.', 'Kennst du das Ergebnis? Rechne rückwärts mit der Umkehraufgabe.', 'Prüfe am Ende: Passt deine Zahl zu allen Sätzen?'],
    beispiel: 'Wenn du zu meiner Zahl 9 addierst, erhältst du 404.', beispielSchritte: ['Rückwärts: 404 − 9', '404 − 4 = 400', '400 − 5 = 395'] }
];

/* ---------------- Paket anlegen ---------------- */
F.zb.find = function () { return (F.state.packs || []).filter(function (x) { return x.gen === F.zb.GEN; })[0] || null; };
F.zb.nextMatheExam = function () {
  return (F.nextExams ? F.nextExams() : []).filter(function (e) { return e.fach === 'mathe'; })[0] || null;
};
F.zb.create = function () {
  var pack = { id: F.uid(), gen: F.zb.GEN, fach: 'mathe', titel: F.zb.TITEL, aufgaben: [], created: Date.now(), best: null,
    quelle: 'checkliste', fuer: 'Klasse 3 · wie Flex und Flo (blau) S. 13–35', stats: {}, examId: '', material: [], build: null,
    checkliste: F.zb.TOPICS.map(function (t) { return t.name; }),
    plan: F.zb.TOPICS.map(function (t) { return { name: t.name, fotos: [], formate: [], anzahl: t.n }; }),
    themen: F.zb.THEMEN.map(function (t) { return { titel: t.titel, text: t.text, schritte: t.schritte, beispiel: t.beispiel, beispielSchritte: t.beispielSchritte }; }) };
  F.zb.TOPICS.forEach(function (t) { F.zb.fill(pack, t, t.n); });
  F.state.packs.push(pack);
  pack.themen.forEach(function (t) {
    if (F.state.notes.some(function (n) { return n.titel === t.titel && n.quelle === F.zb.TITEL; })) return;
    F.state.notes.push({ id: F.uid(), fach: 'mathe', titel: t.titel, text: t.text, schritte: t.schritte, beispiel: t.beispiel, beispielSchritte: t.beispielSchritte, created: Date.now(), quelle: pack.titel });
  });
  F.state.zbAngelegt = true;
  F.zb.autoLink(pack);
  F.save();
  return pack;
};
/* mit der nächsten Mathe-Arbeit verbinden (solange man es nicht selbst anders eingestellt hat) */
F.zb.autoLink = function (pack) {
  pack = pack || F.zb.find();
  if (!pack || pack.examId || pack.linkManual) return;
  var e = F.zb.nextMatheExam();
  if (e) { pack.examId = e.id; F.save(); }
};
/* Gehört ein Thema fest zum eingebauten Paket? (kann nicht gelöscht werden) */
F.zb.isFest = function (name) {
  return F.zb.TOPICS.some(function (t) { return F.sameThema ? F.sameThema(t.name, name) : t.name === name; });
};
/* beim Start: anlegen bzw. alles wiederherstellen, was versehentlich gelöscht wurde */
F.zb.ensurePack = function () {
  var pack = F.zb.find();
  if (!pack) { pack = F.zb.create(); F.zb.repair(pack); return { pack: pack, neu: true, repariert: [] }; }
  var rep = F.zb.repair(pack);
  F.zb.autoLink(pack);
  return { pack: pack, neu: false, repariert: rep };
};
F.zb.ALT = ['Hundertertafel', 'Geheimschrift', 'Zahlenstrahl', 'Nachbarzahlen', 'Größer, kleiner, gleich', 'Plus über den Zehner', 'Minus über den Zehner', 'Zahlenrätsel'];
F.zb.repair = function (pack) {
  var fehlte = [];
  pack.bekannt = pack.bekannt || F.zb.ALT.slice();
  var neuNamen = F.zb.TOPICS.map(function (t) { return t.name; }).filter(function (n) { return pack.bekannt.indexOf(n) < 0; });
  pack.neuDazu = [];
  var merk = function (n) {
    if (neuNamen.indexOf(n) >= 0) { if (pack.neuDazu.indexOf(n) < 0) pack.neuDazu.push(n); return; }
    if (fehlte.indexOf(n) < 0) fehlte.push(n);
  };
  pack.checkliste = pack.checkliste || [];
  pack.plan = pack.plan || [];
  pack.themen = pack.themen || [];
  F.zb.TOPICS.forEach(function (t, i) {
    if (pack.checkliste.indexOf(t.name) < 0) { pack.checkliste.splice(Math.min(i, pack.checkliste.length), 0, t.name); merk(t.name); }
    if (!pack.plan.some(function (p) { return p.name === t.name; })) pack.plan.splice(Math.min(i, pack.plan.length), 0, { name: t.name, fotos: [], formate: [], anzahl: t.n });
    var have = pack.aufgaben.filter(function (a) { return a.thema === t.name; }).length;
    if (have < t.n) { F.zb.fill(pack, t, t.n - have); merk(t.name); }
  });
  F.zb.THEMEN.forEach(function (t) {
    if (!pack.themen.some(function (x) { return x.titel === t.titel; })) {
      pack.themen.push({ titel: t.titel, text: t.text, schritte: t.schritte, beispiel: t.beispiel, beispielSchritte: t.beispielSchritte });
      merk(t.titel);
    }
    if (!F.state.notes.some(function (n) { return n.titel === t.titel && n.quelle === F.zb.TITEL; })) {
      F.state.notes.push({ id: F.uid(), fach: 'mathe', titel: t.titel, text: t.text, schritte: t.schritte, beispiel: t.beispiel, beispielSchritte: t.beispielSchritte, created: Date.now(), quelle: F.zb.TITEL });
      merk(t.titel);
    }
  });
  // Themen der verbundenen Mathearbeit
  var e = pack.examId && F.getExam ? F.getExam(pack.examId) : null;
  if (e) {
    e.themen = e.themen || [];
    F.zb.TOPICS.forEach(function (t, i) {
      if (!e.themen.some(function (x) { return F.sameThema(x, t.name); })) { e.themen.splice(Math.min(i, e.themen.length), 0, t.name); merk(t.name); }
    });
  }
  pack.bekannt = F.zb.TOPICS.map(function (t) { return t.name; });
  F.save();
  return fehlte;
};
/* "Mehr Aufgaben": sofort, ohne KI – Schwerpunkt Plus und Minus */
F.zb.more = function (pack, n) {
  var w = { plus: 3, minus: 3, begriffe: 2 }, sum = 0;
  F.zb.TOPICS.forEach(function (t) { sum += w[t.id] || 1; });
  var added = 0;
  F.zb.TOPICS.forEach(function (t) {
    var k = Math.max(1, Math.round(n * (w[t.id] || 1) / sum));
    added += F.zb.fill(pack, t, k);
    var pl = (pack.plan || []).filter(function (x) { return x.name === t.name; })[0];
    if (pl) pl.anzahl = pack.aufgaben.filter(function (a) { return a.thema === t.name; }).length;
  });
  F.save();
  return added;
};

F.actions.zbOpen = function () {
  var pack = F.zb.find() || F.zb.create();
  F.go('packDetail', { id: pack.id });
};

/* ---------------- Darstellung (Hundertertafel, Geheimschrift, Zahlenstrahl) ---------------- */
F.zb.geheimHtml = function (d) {
  var sym = function (k, n) { var h = ''; for (var i = 0; i < n; i++) h += '<i class="g-' + k + '"></i>'; return h; };
  var body;
  if (d.mix) body = '<span class="g-grp">' + d.mix.split('').map(function (k) { return '<i class="g-' + k + '"></i>'; }).join('') + '</span>';
  else body = (d.h ? '<span class="g-grp">' + sym('h', d.h) + '</span>' : '') + (d.z ? '<span class="g-grp">' + sym('z', d.z) + '</span>' : '') + (d.e ? '<span class="g-grp">' + sym('e', d.e) + '</span>' : '');
  return '<div class="geheim">' + body + '</div>' +
    '<div class="g-leg"><span><i class="g-h"></i> = 100</span><span><i class="g-z"></i> = 10</span><span><i class="g-e"></i> = 1</span></div>';
};
F.zb.tafelHtml = function (d, st, solved) {
  var h = '<table class="tafel">';
  for (var r = 0; r < 3; r++) {
    h += '<tr>';
    for (var c = 0; c < 3; c++) {
      var i = r * 3 + c;
      if (i === d.t) h += '<td class="t-ziel">' + (solved ? '<b class="sol">' + d.z[i] + '</b>' : F.mtask.field(st, 'b', 'num t-field')) + '</td>';
      else if (d.show[i]) h += '<td>' + d.z[i] + '</td>';
      else h += '<td class="t-leer"></td>';
    }
    h += '</tr>';
  }
  return h + '</table>';
};
F.zb.strahlHtml = function (d) {
  var W = 640, L = 34, Rr = W - 34, span = d.bis - d.von;
  var x = function (v) { return Math.round((L + (v - d.von) / span * (Rr - L)) * 10) / 10; };
  var s = '<svg class="strahl" viewBox="0 0 ' + W + ' 120" role="img" aria-label="Zahlenstrahl">';
  s += '<line x1="' + (L - 14) + '" y1="62" x2="' + (Rr + 18) + '" y2="62" stroke="#3f2270" stroke-width="3"/>';
  s += '<polygon points="' + (Rr + 24) + ',62 ' + (Rr + 12) + ',55 ' + (Rr + 12) + ',69" fill="#3f2270"/>';
  for (var v = d.von; v <= d.bis; v += d.step) {
    var big = (v - d.von) % d.big === 0, half = big ? 15 : 9;
    s += '<line x1="' + x(v) + '" y1="' + (62 - half) + '" x2="' + x(v) + '" y2="' + (62 + half) + '" stroke="#3f2270" stroke-width="' + (big ? 3 : 2) + '"/>';
  }
  d.labels.forEach(function (v) { s += '<text x="' + x(v) + '" y="104" text-anchor="middle" font-size="22" font-weight="800" fill="#2e1850">' + v + '</text>'; });
  var px = x(d.p);
  s += '<line x1="' + px + '" y1="6" x2="' + px + '" y2="38" stroke="#e9782f" stroke-width="5"/>' +
    '<polygon points="' + px + ',48 ' + (px - 10) + ',32 ' + (px + 10) + ',32" fill="#e9782f"/>';
  return s + '</svg>';
};
F.zb.darHtml = function (a, st, solved) {
  var d = a.dar;
  if (!d) return '';
  if (d.art === 'geheim') return F.zb.geheimHtml(d);
  if (d.art === 'tafel') return F.zb.tafelHtml(d, st, solved);
  if (d.art === 'strahl') return F.zb.strahlHtml(d);
  return '';
};

F.GENS = F.GENS || {};
F.GENS[F.zb.GEN] = F.zb;
