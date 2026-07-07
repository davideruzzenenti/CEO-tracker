(function () {
  window.CEO = window.CEO || {};

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function addDaysISO(dateStr, n) {
    const d = new Date(dateStr + "T00:00:00");
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function daysBetweenISO(fromStr, toStr) {
    const a = new Date(fromStr + "T00:00:00").getTime();
    const b = new Date(toStr + "T00:00:00").getTime();
    return Math.round((b - a) / 86400000);
  }

  function fmtDateIt(dateStr) {
    const giorni = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];
    const mesi = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
    const d = new Date(dateStr + "T00:00:00");
    return `${giorni[d.getDay()]} ${d.getDate()} ${mesi[d.getMonth()]} ${d.getFullYear()}`;
  }

  // Livello 2 — verifiche scadute: voci "decided"/"delegated" con verifyBy <= oggi e non ancora verificate.
  function getOverdueVerifications(log, todayStr) {
    return log
      .filter((e) => (e.type === "decided" || e.type === "delegated") && e.verified === null && e.verifyBy && e.verifyBy <= todayStr)
      .sort((a, b) => (a.verifyBy < b.verifyBy ? -1 : 1));
  }

  function periodEntries(items, sinceStr, dateField) {
    dateField = dateField || "date";
    return items.filter((it) => it[dateField] >= sinceStr);
  }

  // Livello 3 — mix decisionale nel periodo (decided/delegated/executed/none).
  function computeDecisionMix(log, sinceStr) {
    const entries = periodEntries(log, sinceStr);
    const counts = { decided: 0, delegated: 0, executed: 0, none: 0 };
    entries.forEach((e) => {
      if (counts[e.type] !== undefined) counts[e.type]++;
    });
    const total = entries.length;
    const pct = {};
    Object.keys(counts).forEach((k) => {
      pct[k] = total ? Math.round((counts[k] / total) * 100) : 0;
    });
    return { counts, total, pct };
  }

  // Livello 3 — contratti chiusi in autonomia vs passati al fratello, dal contatore pricing.
  function computePricingRatio(pricingEvents, sinceStr) {
    const entries = periodEntries(pricingEvents, sinceStr);
    const autonomia = entries.filter((e) => e.outcome === "autonomia").length;
    const fratello = entries.filter((e) => e.outcome === "fratello").length;
    const total = autonomia + fratello;
    return { autonomia, fratello, total, pct: total ? Math.round((autonomia / total) * 100) : null };
  }

  // Livello 3 — quante verifiche dovute nel periodo sono state risolte (e come).
  function computeVerificationRate(log, sinceStr, todayStr) {
    const due = periodEntries(log, sinceStr).filter((e) => e.type === "decided" || e.type === "delegated");
    const resolved = due.filter((e) => e.verified !== null);
    const yes = resolved.filter((e) => e.verified === "yes").length;
    const no = resolved.filter((e) => e.verified === "no").length;
    const partial = resolved.filter((e) => e.verified === "partial").length;
    const overdueUnresolved = due.filter((e) => e.verified === null && e.verifyBy && e.verifyBy <= todayStr).length;
    return { totalDue: due.length, resolved: resolved.length, yes, no, partial, overdueUnresolved };
  }

  function checkpointInfo(startDate, checkpoints, todayStr) {
    const last = checkpoints.length ? checkpoints[checkpoints.length - 1] : null;
    const baseDate = last ? last.date : startDate;
    const dueDate = addDaysISO(baseDate, 21);
    const daysLeft = daysBetweenISO(todayStr, dueDate);
    return { baseDate, dueDate, daysLeft };
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  window.CEO.LOGIC = {
    todayISO,
    addDaysISO,
    daysBetweenISO,
    fmtDateIt,
    getOverdueVerifications,
    computeDecisionMix,
    computePricingRatio,
    computeVerificationRate,
    checkpointInfo,
    uid,
  };
})();
