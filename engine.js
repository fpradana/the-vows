/* Reusable invitation engine — shared by THE VOWS, Janji Nusantara, Everbloom.
   Demo adapter only: localStorage is NOT a shared database. Production uses
   the same async contract against a managed backend (see docs/ARCHITECTURE.md). */
const Engine = (() => {
 const limits = { name: 80, message: 500, wish: 280 };
 const clean = (v, max) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
 const validateRsvp = (input, cfg = {}, now = Date.now()) => {
  const errors = {};
  const name = clean(input.name, limits.name);
  if (!name) errors.name = "Nama wajib diisi.";
  if (!["attending", "unable"].includes(input.attendance)) errors.attendance = "Pilih konfirmasi kehadiran.";
  const maxGuests = Math.max(1, Math.min(10, cfg.maxGuests || 2));
  const guests = input.attendance === "attending" ? Number(input.guests) : 0;
  if (input.attendance === "attending" && (!Number.isInteger(guests) || guests < 1 || guests > maxGuests))
   errors.guests = `Jumlah tamu 1–${maxGuests}.`;
  if (cfg.deadline && now > +new Date(cfg.deadline)) errors.deadline = "Konfirmasi kehadiran telah ditutup.";
  return { ok: !Object.keys(errors).length, errors,
   value: { name, attendance: input.attendance, guests,
    message: clean(input.message, limits.message) } };
 };
 const validateWish = input => {
  const errors = {};
  const name = clean(input.name, limits.name);
  const message = clean(input.message, limits.wish);
  if (!name) errors.name = "Nama wajib diisi.";
  if (!message) errors.message = "Ucapan wajib diisi.";
  return { ok: !Object.keys(errors).length, errors,
   value: { name, message, status: "pending" } };
 };
 // Demo adapter: clearly labelled, device-local, moderation simulated.
 const demoAdapter = (storage = globalThis.localStorage) => {
  const read = k => { try { return JSON.parse(storage.getItem(k)) || [] } catch { return [] } };
  const write = (k, v) => storage.setItem(k, JSON.stringify(v));
  return {
   mode: "demo",
   async submitRsvp(value) {
    const all = read("the-vows-demo-rsvp");
    const i = all.findIndex(r => r.name.toLowerCase() === value.name.toLowerCase());
    const record = { ...value, updatedAt: new Date().toISOString(), demo: true };
    if (i >= 0) all[i] = record; else all.push(record);
    write("the-vows-demo-rsvp", all);
    return { ok: true, updated: i >= 0, demo: true };
   },
   async submitWish(value) {
    const all = read("the-vows-demo-wishes");
    // Demo auto-approves so guests see the flow; production stays pending
    // until an organizer approves (see docs/ARCHITECTURE.md).
    all.unshift({ ...value, status: "approved", demo: true,
     createdAt: new Date().toISOString() });
    write("the-vows-demo-wishes", all.slice(0, 50));
    return { ok: true, demo: true };
   },
   async listWishes() {
    return read("the-vows-demo-wishes").filter(w => w.status === "approved");
   }
  };
 };
 return { limits, clean, validateRsvp, validateWish, demoAdapter };
})();
if (typeof module !== "undefined") module.exports = Engine;
