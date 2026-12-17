/* Start der App */
(function () {
  F.speech.init();

  // Erster Start: den Diktat-Termin am Dienstag schon eintragen (kann unter Termine gelöscht werden)
  if (!F.state.seeded) {
    F.state.seeded = true;
    if (F.daysUntil('2026-11-24') >= 0) {
      F.state.exams.push({ id: F.uid(), fach: 'deutsch', art: 'diktat', titel: 'Diktat', datum: '2026-11-24' });
    }
    F.save();
  }

  // Daten möglichst dauerhaft speichern (Safari löscht sonst evtl. nach längerer Pause)
  if (navigator.storage && navigator.storage.persist) {
    try { navigator.storage.persist(); } catch (e) {}
  }

  // Offline-Fähigkeit
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  // eingebautes Mathe-Paket zur Checkliste (einmalig anlegen)
  var zb = F.zb ? F.zb.ensurePack() : null;
  // Mathearbeit am 9.12. einmalig eintragen (falls noch nicht da) und das Paket damit verbinden
  if (!F.state.seededMathe1209 && F.daysUntil('2026-12-09') >= 0) {
    F.state.seededMathe1209 = true;
    var ma = F.state.exams.filter(function (e) { return e.fach === 'mathe' && e.datum === '2026-12-09'; })[0];
    if (!ma) {
      ma = { id: F.uid(), fach: 'mathe', art: 'arbeit', titel: 'Mathearbeit', datum: '2026-12-09', created: Date.now(),
        themen: F.zb ? F.zb.TOPICS.map(function (t) { return t.name; }) : [] };
      F.state.exams.push(ma);
    }
    var zp = F.zb ? F.zb.find() : null;
    if (zp && !zp.linkManual) zp.examId = ma.id;
    F.save();
  }
  // eingebautes Deutsch-Paket „2. Deutscharbeit: Rezept“
  var rz = F.rz ? F.rz.ensurePack() : null;
  // 2. Deutscharbeit: auf Montag, 21.12.2026 verschoben (einmalig eintragen bzw. Datum korrigieren)
  var dtMsg = '';
  if (rz && !F.state.seededDeutsch1221 && F.daysUntil('2026-12-21') >= 0) {
    F.state.seededDeutsch1221 = true;
    F.state.seededDeutsch1712 = true;
    var istDA = function (e) { return e && e.fach === 'deutsch' && F.artOf(e) !== 'diktat'; };
    var da = F.state.exams.filter(function (e) { return istDA(e) && e.datum === '2026-12-21'; })[0];
    var le = rz.pack.examId ? F.getExam(rz.pack.examId) : null;
    if (!da && istDA(le) && /^2026-12-(1\d|20)$/.test(le.datum)) { le.datum = '2026-12-21'; da = le; dtMsg = '📅 Die Deutscharbeit ist jetzt am Montag, 21.12.'; }
    if (!da) {
      da = { id: F.uid(), fach: 'deutsch', art: 'arbeit', titel: '2. Deutscharbeit', datum: '2026-12-21', created: Date.now(),
        themen: F.rz.TOPICS.map(function (t) { return t.name; }) };
      F.state.exams.push(da);
      dtMsg = '📅 „2. Deutscharbeit“ am Montag, 21.12. ist eingetragen.';
    }
    if (!rz.pack.linkManual || !le) { rz.pack.examId = da.id; F.rz.repair(rz.pack); }
    F.save();
  }
  var azNeu = rz && !rz.neu && F.az && (rz.repariert || []).indexOf(F.az.TOPIC.name) >= 0;
  F.home();
  if ((rz && rz.neu) || dtMsg || azNeu) {
    setTimeout(function () {
      F.toast(((rz && rz.neu) ? '📋 Neu: „' + rz.pack.titel + '“ mit ' + rz.pack.aufgaben.length + ' Aufgaben – unter „Deine Themen“. ' : '') +
        (azNeu ? '✍️ Neu: Schreibwerkstatt „Rezept-Aufsatz“ – schreiben, fotografieren, Tipps vom Fuchs. ' : '') + dtMsg, 8000);
    }, 900);
  }
  if (zb && zb.repariert && zb.repariert.length) {
    setTimeout(function () {
      F.toast('🔧 Wieder da: ' + zb.repariert.slice(0, 3).join(', ') + (zb.repariert.length > 3 ? ' …' : '') + ' 🔒 Jetzt fest eingebaut.', 7000);
    }, 900);
  }
  if (zb && !zb.neu && zb.pack && zb.pack.neuDazu && zb.pack.neuDazu.length) {
    setTimeout(function () {
      F.toast('📋 Neu im Mathe-Paket: ' + zb.pack.neuDazu.join(', ') + ' – mit Erklärung unter Nachlesen.', 7000);
    }, zb.repariert && zb.repariert.length ? 8200 : 900);
  }
  if (zb && zb.neu) {
    setTimeout(function () {
      F.toast('📋 Neu: „' + zb.pack.titel + '“ mit ' + zb.pack.aufgaben.length + ' Aufgaben – unter „Deine Themen“ und im Mathe-Trainer.', 7000);
    }, 900);
  }
  if (F.mtask && F.mtask.repairPacks) {
    var rep = F.mtask.repairPacks();
    if (rep.removed || rep.fixed) {
      setTimeout(function () {
        F.toast('🔧 Vergleichs-Aufgaben repariert: ' + rep.fixed + ' korrigiert' + (rep.removed ? ', ' + rep.removed + ' ohne Zahlen entfernt – unter „Mehr Aufgaben erstellen“ kommen neue dazu.' : '.'), 7000);
      }, zb && zb.neu ? 8200 : 800);
    }
  }
})();
