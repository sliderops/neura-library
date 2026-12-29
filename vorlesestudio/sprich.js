// Macht aus deutschem Text gut vorlesbaren Text: Zahlen, Uhrzeiten und Abkürzungen werden ausgeschrieben.
const EINS = ['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'];
const ZEHN = ['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
const MONATE = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
function zahl(n, ende = true) {
  if (n < 20) return n === 1 && !ende ? 'ein' : EINS[n];
  if (n < 100) return (n % 10 ? zahl(n % 10, false) + 'und' : '') + ZEHN[Math.floor(n / 10)];
  if (n < 1000) return zahl(Math.floor(n / 100), false) + 'hundert' + (n % 100 ? zahl(n % 100) : '');
  if (n < 1e6) return zahl(Math.floor(n / 1000), false) + 'tausend' + (n % 1000 ? zahl(n % 1000) : '');
  if (n < 1e9) { const m = Math.floor(n / 1e6), r = n % 1e6; return (m === 1 ? 'eine Million' : zahl(m) + ' Millionen') + (r ? ' ' + zahl(r) : ''); }
  return String(n);
}
const jahr = n => n >= 1100 && n < 2000 ? zahl(Math.floor(n / 100)) + 'hundert' + (n % 100 ? zahl(n % 100) : '') : zahl(n);
function ordnung(n, endung) {
  const s = { 1: 'erst', 3: 'dritt', 7: 'siebt', 8: 'acht' }[n] || zahl(n) + (n % 100 > 0 && n % 100 < 20 ? 't' : 'st');
  const letzte = n > 100 && { 1: 'erst', 3: 'dritt', 7: 'siebt', 8: 'acht' }[n % 100];
  return (letzte ? zahl(n - n % 100) + letzte : s) + endung;
}
const komma = (g, k) => zahl(+g) + ' Komma ' + [...k].map(z => EINS[+z]).join(' ');
const KURZ = [['z. ?B.', 'zum Beispiel'], ['d. ?h.', 'das heißt'], ['u. ?a.', 'unter anderem'], ['usw.', 'und so weiter'], ['bzw.', 'beziehungsweise'], ['ca.', 'circa'], ['Dr.', 'Doktor'], ['Prof.', 'Professor'], ['Nr.', 'Nummer'], ['evtl.', 'eventuell'], ['ggf.', 'gegebenenfalls'], ['inkl.', 'inklusive'], ['vgl.', 'vergleiche'], ['Std.', 'Stunden'], ['Min.', 'Minuten'], ['Mio.', 'Millionen'], ['Mrd.', 'Milliarden']];
function vorbereiten(t) {
  t = t.normalize('NFC').replace(/[„“”»«]/g, '"').replace(/[‚‘’]/g, "'").replace(/\s*(…|\.{3,})(?=\s+[a-zäöüß])/g, ',').replace(/…|\.{3,}/g, '.').replace(/[*_#|<>\[\]]/g, ' ');
  for (const [k, v] of KURZ) {
    // Steht die Abkürzung am Ende des Satzes, bleibt der Punkt stehen.
    t = t.replace(new RegExp('(?<![\\wäöüß])' + k.replace(/\./g, '\\.'), 'g'), (m, pos, ganz) => {
      const rest = ganz.slice(pos + m.length);
      return v + (/^[ \t]*(\n|$)/.test(rest) || (k === 'usw.' && /^\s+[A-ZÄÖÜ]/.test(rest)) ? '.' : '');
    });
  }
  const endung = vor => /\b(der|die|das)\s$/i.test(vor) ? 'e' : 'en';
  const tag = (vor, d) => ordnung(+d, endung(vor));
  t = t.replace(/(\b[a-zäöüß]+\s)?\b(\d{1,2})\.\s?(\d{1,2})\.\s?(\d{4})\b/gi, (m, v = '', d, mo, j) => +mo >= 1 && +mo <= 12 && +d <= 31 ? v + tag(v, d) + ' ' + MONATE[mo - 1] + ' ' + jahr(+j) : m);
  t = t.replace(new RegExp('(\\b[a-zäöüß]+\\s)?\\b(\\d{1,2})\\.\\s?(' + MONATE.join('|') + ')(?:\\s(\\d{4}))?', 'gi'), (m, v = '', d, mo, j) => v + tag(v, d) + ' ' + mo + (j ? ' ' + jahr(+j) : ''));
  t = t.replace(/\b(\d{1,2}):(\d{2})(?:\s?Uhr)?\b/g, (m, a, b) => +a < 25 && +b < 60 ? zahl(+a, false) + ' Uhr' + (+b ? ' ' + zahl(+b) : '') : m);
  t = t.replace(/\b1 Uhr/g, 'ein Uhr');
  t = t.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1');
  t = t.replace(/\b(\d+),(\d{2})\s?(€|Euro)/g, (m, a, b) => (+a === 1 ? 'ein' : zahl(+a)) + ' Euro' + (+b ? ' ' + zahl(+b) : ''));
  t = t.replace(/\b1\s?(€|Euro)/g, 'ein Euro').replace(/€/g, ' Euro').replace(/%/g, ' Prozent').replace(/&/g, ' und ').replace(/§/g, 'Paragraf ').replace(/°\s?C?/g, ' Grad').replace(/\+/g, ' plus ').replace(/=/g, ' gleich ');
  t = t.replace(/(\d)\s?km\/h\b/g, '$1 Kilometer pro Stunde').replace(/(\d)\s?km\b/g, '$1 Kilometer').replace(/(\d)\s?kg\b/g, '$1 Kilogramm').replace(/(\d)\s?cm\b/g, '$1 Zentimeter').replace(/(\d)\s?m\b/g, '$1 Meter');
  t = t.replace(/\b(\d+),(\d+)\b/g, (m, a, b) => komma(a, b));
  t = t.replace(/\b(\d+)\s?[-–]\s?(\d+)\b/g, '$1 bis $2');
  t = t.replace(/\b(\d{1,3})\.(?=\s[a-zäöüßA-ZÄÖÜ]*(Kapitel|Teil|Band|Stock|Klasse|Tag|Mal|Platz|Jahrhundert))/g, (m, n) => ordnung(+n, 'e'));
  t = t.replace(/\b0\d+\b|\b\d{10,}\b/g, m => [...m].map(z => EINS[+z]).join(' '));
  t = t.replace(/\b1([1-9])(\d\d)\b/g, m => jahr(+m)).replace(/\b\d+\b/g, m => zahl(+m));
  return t.replace(/\s[–—-]\s/g, ', ').replace(/[ \t]+/g, ' ').replace(/ ([,.!?;:])/g, '$1');
}
// Satzende, aber nicht nach Abkürzungen und Zahlen wie „Dr.“ oder „3. Mai“
const SATZENDE = /(?<!\b(?:Dr|Prof|Nr|St|ca|bzw|z|B|d|h|u|a|Hr|Fr|\d{1,2}|[A-ZÄÖÜ])\.)(?<=[.!?…]["“»']?)\s+/;
// Teilt den Text in Sprechabschnitte. Kurze Sätze bleiben zusammen, damit die Satzmelodie natürlich klingt.
function abschnitte(text) {
  const liste = [];
  for (const absatz of text.split(/\n+/).map(a => a.replace(/^[^\p{L}\p{N}"„»(]+/u, '').trim()).filter(a => /[\wäöüß]/i.test(a))) {
    const saetze = [];
    for (const s of absatz.split(SATZENDE)) {
      let rest = s;
      while (rest.length > 240) {
        const stueck = rest.slice(0, 240); let p = Math.max(stueck.lastIndexOf(', '), stueck.lastIndexOf('; '), stueck.lastIndexOf(': '));
        if (p < 80) p = stueck.lastIndexOf(' '); if (p < 1) p = 239;
        saetze.push(rest.slice(0, p + 1).trim()); rest = rest.slice(p + 1).trim();
      }
      if (rest) saetze.push(rest);
    }
    let block = '';
    const erste = liste.length;
    for (const s of saetze) {
      const grenze = liste.length ? 190 : 90;
      if (block && block.length + s.length + 1 > grenze) { liste.push({ text: block, pause: /[,;:]$/.test(block) ? .15 : .38 }); block = s; }
      else block += (block ? ' ' : '') + s;
    }
    if (block) liste.push({ text: block, pause: .38 });
    if (liste.length > erste) liste[liste.length - 1].pause = .85;
  }
  return liste;
}
// Zählt die Sätze und kürzt nur sehr lange Texte
const MAX_ZEICHEN = 120000;
function textPruefen(text) {
  let t = (text || '').trim(), saetze = 0; const gekuerzt = t.length > MAX_ZEICHEN;
  if (gekuerzt) { t = t.slice(0, MAX_ZEICHEN); t = t.slice(0, Math.max(t.lastIndexOf('. ') + 1, t.lastIndexOf('\n'), MAX_ZEICHEN - 2000)).trim(); }
  for (const a of t.split(/\n+/)) if (/[\wäöüß]/i.test(a)) saetze += a.trim().split(SATZENDE).filter(x => /[\wäöüß]/i.test(x)).length;
  return { text: saetze ? t : '', saetze, gekuerzt };
}
// Erkennt Überschriften, die allein in einer Zeile stehen: „Kapitel 1 - Titel“, „2. Kapitel“, „Drittes Kapitel“, „Prolog“, „# Titel“
const UEBERSCHRIFT = /^(#{1,3}\s+\S.*|(Kapitel|Teil|Szene|Folge|Akt)\s+(\d{1,3}|[IVXLC]+|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf)(?![\wäöüß])\.?.*|\d{1,3}\.\s*(Kapitel|Teil|Szene|Folge|Akt)(?![\wäöüß]).*|(Erste|Zweite|Dritte|Vierte|Fünfte|Sechste|Siebte|Achte|Neunte|Zehnte|Elfte|Zwölfte)[rs]?\s+(Kapitel|Teil|Szene|Folge|Akt)(?![\wäöüß]).*|Prolog|Epilog)$/i;
function kapitelErkennen(text) {
  const teile = []; let jetzt = { titel: 'Anfang', zeilen: [] };
  const ab = () => { const t = jetzt.zeilen.join('\n').trim(); if (t) teile.push({ titel: jetzt.titel, text: t }); };
  for (const z of (text || '').split('\n')) {
    const k = z.trim();
    if (k && k.length <= 80 && UEBERSCHRIFT.test(k) && (!/[.,;!?]$/.test(k) || /\d\.$/.test(k))) { ab(); jetzt = { titel: k.replace(/^#+\s*/, ''), zeilen: [z] }; } else jetzt.zeilen.push(z);
  }
  ab();
  return teile;
}
// Maschinenlesbare Kennzeichnung als KI-Aufnahme (ID3v2.3), Art. 50 Abs. 2 KI-Verordnung
function kennzeichnung(titel) {
  const u16 = t => { const b = [0xff, 0xfe]; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); b.push(c & 255, c >> 8); } return b; };
  const rahmen = (id, daten) => [...[...id].map(c => c.charCodeAt(0)), daten.length >>> 24, daten.length >> 16 & 255, daten.length >> 8 & 255, daten.length & 255, 0, 0, ...daten];
  const text = (id, t) => rahmen(id, [1, ...u16(t)]), eigen = (k, t) => rahmen('TXXX', [1, ...u16(k), 0, 0, ...u16(t)]);
  const alles = [
    ...text('TIT2', titel), ...text('TSSE', 'Vorlesestudio (Supertonic 3)'),
    ...eigen('AI-GENERATED', 'true'), ...eigen('DigitalSourceType', 'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia'),
    ...rahmen('COMM', [1, 100, 101, 117, ...u16(''), 0, 0, ...u16('Diese Stimme wurde mit künstlicher Intelligenz erzeugt. / AI-generated voice.')])];
  const n = alles.length;
  return new Uint8Array([0x49, 0x44, 0x33, 3, 0, 0, n >> 21 & 127, n >> 14 & 127, n >> 7 & 127, n & 127, ...alles]);
}
if (typeof module !== 'undefined') module.exports = { textPruefen, kapitelErkennen, vorbereiten, abschnitte };
