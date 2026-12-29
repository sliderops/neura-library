// Läuft im Hintergrund: lädt die Stimme einmalig, rechnet Sprache und schreibt die MP3.
importScripts('ort127.js', 'lame.js', 'sprich.js');
const ORT = new URL('.', self.location.href).href;
// Anzahl der Dateien und Größe je Modellteil; das größte zuerst, solange der Arbeitsspeicher noch leer ist
const TEILE = { klang: [4, 64542016, 1], ausgabe: [2, 25575424, 1], text: [1, 9670167], dauer: [1, 1294639] };
const GESAMT = 116252459;
let geladen = 0, modell = null, weg = '', stop = 0;
const stile = {};
const sende = (typ, daten = {}, uebergabe = []) => postMessage({ typ, ...daten }, uebergabe);

// Nichts darf endlos warten: jede Anfrage an das Gerät hat eine Zeitgrenze.
const frist = (p, ms, was) => { let t; return Promise.race([p, new Promise((_, nein) => { t = setTimeout(() => nein(new Error(was + ' antwortet nicht')), ms); })]).finally(() => clearTimeout(t)); };
const phase = text => sende('phase', { text });
// Zweiter Weg, falls der erste Zwischenspeicher nicht antwortet (kommt in Apps vor)
const ersatzlager = () => new Promise((ja, nein) => {
  const r = indexedDB.open('vorlesestudio-stimmen-3', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('d'); r.onerror = () => nein(r.error);
  r.onsuccess = () => {
    const tue = (modus, f) => new Promise((a, b) => { const t = r.result.transaction('d', modus), q = f(t.objectStore('d')); t.oncomplete = () => a(q.result); t.onerror = t.onabort = () => b(t.error); });
    ja({ match: async k => { const b = await tue('readonly', o => o.get(k)); return b && { arrayBuffer: async () => b }; }, put: async (k, antwort) => { const b = await antwort.arrayBuffer(); await tue('readwrite', o => o.put(b, k)); } });
  };
});
let lager;   // undefined = noch nicht geprüft, null = geht hier nicht
async function speicherplatz() {
  if (lager === undefined) { try { lager = await frist(caches.open('vorlesestudio-3'), 2500, 'Speicher'); } catch (e) { try { lager = await frist(ersatzlager(), 4000, 'Speicher'); } catch (e2) { lager = null; sende('notiz', { text: 'kein Zwischenspeicher' }); } } }
  return lager;
}
let ueberSeiteNur = false;   // einmal gescheitert: gleich den anderen Weg nehmen
async function hole(name) {
  const sp = await speicherplatz();
  if (sp) try { const t = await frist(sp.match(ORT + name), 4000, 'Speicher'); if (t) { const b = new Uint8Array(await frist(t.arrayBuffer(), 20000, 'Speicher')); geladen += b.length; melde(); return b; } } catch (e) { lager = null; }
  let b = null;
  for (let v = 0; v < 2 && !b && !ueberSeiteNur; v++) {
    const vorher = geladen, ab = new AbortController();
    try {
      const r = await frist(fetch(ORT + name, { signal: ab.signal }), 15000, 'Download');
      if (!r.ok) throw new Error('Download ' + r.status);
      const st = [], l = r.body.getReader(); let n = 0;
      for (;;) { const { done, value } = await frist(l.read(), 20000, 'Download'); if (done) break; st.push(value); n += value.length; geladen += value.length; melde(); }
      b = new Uint8Array(n); let p = 0; for (const x of st) { b.set(x, p); p += x.length; }
    } catch (e) { b = null; geladen = vorher; ab.abort(); sende('notiz', { text: String(e.message).slice(0, 60) }); }
  }
  if (!b && self.name === 'helfer') throw new Error('nicht geladen');
  if (!b) { ueberSeiteNur = true; b = await ueberSeite(name); geladen += b.length; melde(); }
  if (lager) try { await frist(lager.put(ORT + name, new Response(b)), 15000, 'Speicher'); } catch (e) { lager = null; }
  return b;
}
// Klappt das Laden im Hintergrund nicht, holt die Seite selbst die Datei.
const offen = {};
const ueberSeite = name => new Promise((ja, nein) => { offen[name] = { ja, nein }; sende('hole', { name }); });
let zuletzt = 0;
const melde = () => { const t = Date.now(); if (t - zuletzt > 120) { zuletzt = t; sende('laden', { anteil: Math.min(1, geladen / GESAMT), mb: Math.round(geladen / 1e6) }); } };
const json = async n => JSON.parse(new TextDecoder().decode(await hole(n)));

async function lade(art) {
  geladen = 0; phase('Stimmen werden geladen');
  ort.env.logLevel = 'error';
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
  ort.env.wasm.wasmPaths = { mjs: ORT + 'motor127.mjs', wasm: ORT + 'motor127.wasm' };
  ort.env.wasm.wasmBinary = (await hole('motor127.wasm')).buffer;
  const zeichen = await json('zeichen.json'), s = {};
  for (const [name, [anzahl, groesse, getrennt]] of Object.entries(TEILE)) {
    // Bei großen Teilen liegen die Gewichte neben dem Bauplan, das spart beim Laden Arbeitsspeicher
    const plan = getrennt && await hole(name + '9_plan.bin');
    let alles = new Uint8Array(groesse), p = 0;
    for (let i = 0; i < anzahl; i++) { const x = await hole(`${name}9_${i}.bin`); alles.set(x, p); p += x.length; }
    if (p !== groesse) throw new Error('Stimmdatei unvollständig');
    phase(`Stimme wird vorbereitet (${Object.keys(TEILE).indexOf(name) + 1} von 4)`);
    s[name] = await ort.InferenceSession.create(plan || alles, { executionProviders: ['wasm'], enableCpuMemArena: false, enableMemPattern: false, ...(plan ? { externalData: [{ path: name + '.data', data: alles }] } : {}) });
    alles = null; ort.env.wasm.wasmBinary = undefined;
  }
  weg = art; modell = { s, zeichen };
}
async function bereit() { if (!modell) await lade('wasm'); }
async function stil(name) {
  if (!stile[name]) {
    const j = await json(name + '.json'), T = o => new ort.Tensor('float32', new Float32Array(o.data.flat(Infinity)), o.dims);
    stile[name] = { ttl: T(j.style_ttl), dp: T(j.style_dp) };
  }
  return stile[name];
}
async function sprich(text, st, schritte, tempo, weiter = () => true) {
  const { s, zeichen } = modell, F = (d, f) => new ort.Tensor('float32', d, f);
  const roh = '<de>' + text.normalize('NFKD') + '</de>', ids = [];
  for (let i = 0; i < roh.length; i++) { const k = zeichen[roh.charCodeAt(i)]; if (k !== undefined && k >= 0) ids.push(BigInt(k)); }
  const n = ids.length, tid = new ort.Tensor('int64', new BigInt64Array(ids), [1, n]), tm = F(new Float32Array(n).fill(1), [1, 1, n]);
  const dauer = (await s.dauer.run({ text_ids: tid, style_dp: st.dp, text_mask: tm })).duration.data[0] / tempo;
  const emb = (await s.text.run({ text_ids: tid, style_ttl: st.ttl, text_mask: tm })).text_emb;
  const proben = Math.floor(dauer * 44100), L = Math.ceil(proben / 3072), lm = F(new Float32Array(L).fill(1), [1, 1, L]);
  let x = new Float32Array(144 * L);
  for (let i = 0; i < x.length; i++) x[i] = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  for (let k = 0; k < schritte; k++) {
    sende('puls', { k, schritte });
    await new Promise(r => setTimeout(r));   // Nachrichten durchlassen (Anhalten, Helfer)
    if (!weiter()) return null;
    x = (await s.klang.run({ noisy_latent: F(x, [1, 144, L]), text_emb: emb, style_ttl: st.ttl, latent_mask: lm, text_mask: tm, current_step: F(new Float32Array([k]), [1]), total_step: F(new Float32Array([schritte]), [1]) })).denoised_latent.data;
  }
  return (await s.ausgabe.run({ latent: F(x, [1, 144, L]) })).wav_tts.data.subarray(0, proben);
}
function brauchbar(w) {
  let q = 0; for (let i = 0; i < w.length; i += 7) { if (!Number.isFinite(w[i])) return false; q += w[i] * w[i]; }
  const pegel = Math.sqrt(q / (w.length / 7)); return pegel > .003 && pegel < .6;
}
async function arbeite({ nr, text, stimme, tempo, schritte, zuZweit, ab = 0 }) {
  const teile = abschnitte(text);
  sende('plan', { nr, teile: teile.map(t => t.text) });
  await bereit();
  const st = await stil(stimme);
  sende('start', { nr, weg });
  const start = Date.now();
  const weiter = () => stop < nr, ton = {};
  let raus = ab, naechster = ab;   // ab: hier geht eine angefangene Aufnahme weiter
  // Gibt fertige Abschnitte in der richtigen Reihenfolge aus
  const abgeben = () => {
    for (; ton[raus]; raus++) {
      const i = raus, w = ton[i]; ton[i] = null;
      if (!brauchbar(w)) throw new Error('Der Sprachmotor hat keinen Ton geliefert');
      const p = Math.round(teile[i].pause / tempo * 44100), aus = new Int16Array(w.length + p), rand = 220;
      for (let k = 0; k < w.length; k++) aus[k] = Math.max(-1, Math.min(1, w[k])) * 32767 * Math.min(1, k / rand, (w.length - k) / rand);
      // Jeder Abschnitt wird ein eigenes, abgeschlossenes Stück MP3. Aneinandergehängt ergeben sie die ganze Aufnahme.
      const mp3 = new lamejs.Mp3Encoder(1, 44100, 128), st = [];
      for (let k = 0; k < aus.length; k += 1152) { const b = mp3.encodeBuffer(aus.subarray(k, k + 1152)); if (b.length) st.push(new Uint8Array(b)); }
      const ende = mp3.flush(); if (ende.length) st.push(new Uint8Array(ende));
      sende('stueck', { nr, i, von: teile.length, dauer: aus.length / 44100, vergangen: (Date.now() - start) / 1000, mp3: new Blob(st, { type: 'audio/mpeg' }) });
    }
  };
  // Auf starken Geräten rechnet ein zweiter Sprachmotor mit, jeder nimmt sich den nächsten freien Abschnitt.
  const liegen = new Set();
  let h = null;
  if (zuZweit && lager && teile.length > 3) holeHelfer().then(async x => {
    h = x;
    while (weiter() && naechster < teile.length) {
      const i = naechster++; liegen.add(i);
      const w = await x.satz({ text: vorbereiten(teile[i].text), stimme, schritte, tempo });
      if (!liegen.delete(i)) return;   // hat zu lange gedauert, wurde selbst erledigt
      ton[i] = w; abgeben();
    }
  }).catch(e => { console.warn('Helfer:', e); helfer?.w.terminate(); helfer = { kaputt: true }; h = null; for (const i of liegen) nachholen.push(i); liegen.clear(); });
  const nachholen = [];
  let zuletztFertig = Date.now(), laengste = 5000;
  while (weiter() && raus < teile.length) {
    let i = nachholen.length ? nachholen.shift() : naechster < teile.length ? naechster++ : -1;
    if (i < 0) {   // nur der Helfer rechnet noch
      if (liegen.size && Date.now() - zuletztFertig > laengste * 4 + 20000) { i = [...liegen][0]; liegen.delete(i); }
      else { sende('puls'); await new Promise(r => setTimeout(r, 100)); continue; }
    }
    const t0 = Date.now(), w = await sprich(vorbereiten(teile[i].text), st, schritte, tempo, weiter);
    if (!w) break;
    ton[i] = w; abgeben(); zuletztFertig = Date.now(); laengste = Math.max(laengste, zuletztFertig - t0);
    await new Promise(r => setTimeout(r));
  }
  sende(raus < teile.length ? 'abbruch' : 'fertig', { nr });
}
let helfer = null;
async function holeHelfer() {
  if (helfer?.kaputt) throw new Error('aus');
  if (!helfer) {
    const w = new Worker(self.location.href, { name: 'helfer' }), warten = {}; let id = 0;
    helfer = { w, satz: d => new Promise((ja, nein) => { warten[++id] = { ja, nein }; w.postMessage({ typ: 'satz', id, ...d }); }) };
    w.onmessage = ({ data: d }) => { if (d.typ === 'satz') { const x = warten[d.id]; delete warten[d.id]; d.fehler ? x.nein(new Error(d.fehler)) : x.ja(d.ton); } };
    w.onerror = e => { for (const x of Object.values(warten)) x.nein(new Error('Helfer abgestürzt')); };
  }
  return helfer;
}
let kette = Promise.resolve();
onmessage = ({ data }) => {
  if (data.typ === 'datei') { const o = offen[data.name]; delete offen[data.name]; data.daten ? o?.ja(new Uint8Array(data.daten)) : o?.nein(new Error('Die Stimme konnte nicht geladen werden (' + data.fehler + ')')); return; }
  if (data.typ === 'stop') { stop = Math.max(stop, data.nr); return; }
  if (data.typ === 'vorladen') { kette = kette.then(bereit).then(() => sende('bereit')).catch(() => { modell = null; sende('bereit', { fehler: true }); }); return; }
  if (data.typ === 'satz') {   // dieser Sprachmotor ist der Helfer
    kette = kette.then(async () => { await bereit(); const w = (await sprich(data.text, await stil(data.stimme), data.schritte, data.tempo)).slice(); postMessage({ typ: 'satz', id: data.id, ton: w }, [w.buffer]); })
      .catch(e => postMessage({ typ: 'satz', id: data.id, fehler: String(e?.message || e) }));
    return;
  }
  kette = kette.then(() => arbeite(data)).catch(e => { console.error(e); sende('fehler', { nr: data.nr, text: String(e?.message || e) }); });
};
