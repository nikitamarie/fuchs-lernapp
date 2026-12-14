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
  F.home();
  if (rz && rz.neu) {
    setTimeout(function () {
      F.toast('📋 Neu: „' + rz.pack.titel + '“ mit ' + rz.pack.aufgaben.length + ' Aufgaben – unter „Deine Themen“.', 7000);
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
