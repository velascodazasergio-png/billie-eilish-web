/* ═══════════════════════════════════════════
   SAVINGS.JS — Core Data Logic & localStorage
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── STORAGE KEYS ── */
  const KEYS = {
    entries : 'billie_entries',
    goal    : 'billie_goal',
    date    : 'billie_target_date',
  };

  /* ── DEFAULTS ── */
  const DEFAULT_GOAL = 3000;
  const DEFAULT_DATE = (() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    return d.toISOString().split('T')[0];
  })();

  /* ── READ / WRITE ── */
  function readEntries() {
    try { return JSON.parse(localStorage.getItem(KEYS.entries) || '[]'); }
    catch { return []; }
  }
  function writeEntries(arr) { localStorage.setItem(KEYS.entries, JSON.stringify(arr)); }

  function readGoal()   { return parseFloat(localStorage.getItem(KEYS.goal)  || DEFAULT_GOAL); }
  function writeGoal(v) { localStorage.setItem(KEYS.goal, v); }

  function readDate()   { return localStorage.getItem(KEYS.date) || DEFAULT_DATE; }
  function writeDate(v) { localStorage.setItem(KEYS.date, v); }

  /* ── COMPUTED ── */
  function totalSaved()  { return readEntries().reduce((s, e) => s + e.amount, 0); }
  function remaining()   { return Math.max(0, readGoal() - totalSaved()); }
  function pct()         { return Math.min(100, (totalSaved() / readGoal()) * 100); }

  function daysLeft() {
    const diff = new Date(readDate()) - new Date();
    return Math.max(0, Math.ceil(diff / 86400000));
  }
  function monthsLeft() { return Math.max(0.5, daysLeft() / 30.4375); }

  function calcMonthly() { return remaining() / monthsLeft(); }
  function calcWeekly()  { return remaining() / (daysLeft() / 7  || 1); }
  function calcDaily()   { return remaining() / (daysLeft()      || 1); }

  function streak() {
    const entries = readEntries();
    if (!entries.length) return 0;
    const dates = [...new Set(entries.map(e => e.date))].sort().reverse();
    let count = 0;
    const today = new Date().toISOString().split('T')[0];
    let check = today;
    for (const d of dates) {
      if (d === check) {
        count++;
        const prev = new Date(check);
        prev.setDate(prev.getDate() - 1);
        check = prev.toISOString().split('T')[0];
      } else break;
    }
    return count;
  }

  function avgPerEntry() {
    const e = readEntries();
    return e.length ? totalSaved() / e.length : 0;
  }

  function bestDay() {
    const entries = readEntries();
    if (!entries.length) return 0;
    const byDay = {};
    entries.forEach(e => { byDay[e.date] = (byDay[e.date] || 0) + e.amount; });
    return Math.max(...Object.values(byDay));
  }

  function addEntry(amount, date, note) {
    const entries = readEntries();
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
    entries.push({ id, amount: parseFloat(amount), date, note: note || '' });
    writeEntries(entries);
    return id;
  }

  function deleteEntry(id) {
    writeEntries(readEntries().filter(e => e.id !== id));
  }

  function entriesForDate(date) {
    return readEntries().filter(e => e.date === date);
  }

  function totalForDate(date) {
    return entriesForDate(date).reduce((s, e) => s + e.amount, 0);
  }

  /* ── FORMAT ── */
  function fmt(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function fmtShort(n) {
    if (n >= 1000) return '$' + (n / 1000).toFixed(1) + 'k';
    return '$' + Math.round(n);
  }

  /* ── PUBLIC API ── */
  window.SavingsDB = {
    readEntries, writeEntries,
    readGoal, writeGoal,
    readDate, writeDate,
    totalSaved, remaining, pct,
    daysLeft, monthsLeft,
    calcMonthly, calcWeekly, calcDaily,
    streak, avgPerEntry, bestDay,
    addEntry, deleteEntry,
    entriesForDate, totalForDate,
    fmt, fmtShort,
    DEFAULT_GOAL, DEFAULT_DATE,
  };

})();
