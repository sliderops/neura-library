// Laedt eine Datei einmal und behaelt sie auf dem Geraet (Cache Storage).
export const stand = { bytes: 0, melden: null };
export async function holen(url) {
  let speicher = null, treffer = null;
  try { speicher = await caches.open('stimme-v1'); treffer = await speicher.match(url); } catch (e) {}
  if (treffer) { const b = new Uint8Array(await treffer.arrayBuffer()); stand.bytes += b.length; stand.melden?.(); return b; }
  const r = await fetch(url);
  if (!r.ok) throw new Error('Download fehlgeschlagen (' + r.status + ')');
  const teile = []; let n = 0; const leser = r.body.getReader();
  for (;;) { const { done, value } = await leser.read(); if (done) break; teile.push(value); n += value.length; stand.bytes += value.length; stand.melden?.(); }
  const b = new Uint8Array(n); let p = 0; for (const t of teile) { b.set(t, p); p += t.length; }
  try { await speicher?.put(url, new Response(b)); } catch (e) {}
  return b;
}
