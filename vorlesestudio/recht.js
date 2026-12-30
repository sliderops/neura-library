// Impressum, Datenschutz, Nutzungsbedingungen und Lizenzen
const ANBIETER = { name: 'Danbu LLC', vertreter: 'Daniel Busse', strasse: 'Erich-Weinert-Straße 18', ort: '06667 Weißenfels', mail: 'info@danbuservicesllc.com', telefon: '+49 155 65782857', nummer: 'L23000369165' };
const PAYPAL = 'https://www.paypal.com/donate/?business=db33719%40googlemail.com&currency_code=EUR&item_name=Vorlesestudio&no_recurring=1&locale.x=de_DE';
const BTC = 'bc1qzkfpp4lvzmxqntaxae5hu99zzdzsgaajsknstp';
const ADRESSE = `${ANBIETER.name}<br>${ANBIETER.strasse}<br>${ANBIETER.ort}<br>Deutschland`;
const verweis = (u, t) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
// Der Abschnitt zum Hosting richtet sich danach, wo die App gerade läuft.
const EIGENE_ADRESSE = /(^|\.)(github\.io|danbuservicesllc\.com)$/.test(location.hostname);
const HOSTING = EIGENE_ADRESSE
  ? `<p>GoDaddy (GoDaddy.com, LLC, USA) leitet unsere Adresse an die App weiter. GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA, und GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande) stellt die App und die Stimmdaten bereit. GitHub speichert dabei die IP-Adresse aus Sicherheitsgründen.</p>
<p>Beide verarbeiten Daten auch in den USA. Sie geben an, am EU-U.S. Data Privacy Framework teilzunehmen. Für zertifizierte Unternehmen gilt ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO). Wie lange Protokolle gespeichert werden, richtet sich nach den Angaben der Anbieter: ${verweis('https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement', 'Datenschutz bei GitHub')}, ${verweis('https://www.godaddy.com/de-de/legal/agreements/privacy-policy', 'Datenschutz bei GoDaddy')}.</p>`
  : `<p>Diese Fassung läuft auf claude.ai, einem Dienst von Anthropic. Anthropic stellt die App und die Stimmdaten bereit und kann Daten auch in den USA verarbeiten: ${verweis('https://www.anthropic.com/legal/privacy', 'Datenschutz bei Anthropic')}.</p>`;

const SEITEN = {
impressum: ['Impressum', `
<h3>Angaben nach § 5 DDG</h3><p>${ADRESSE}</p>
<h3>Vertreten durch</h3><p>${ANBIETER.vertreter}</p>
<h3>Registereintrag</h3><p>Limited Liability Company nach dem Recht von Florida, USA<br>Florida Department of State, Division of Corporations<br>Registernummer: ${ANBIETER.nummer}</p>
<h3>Kontakt</h3><p>E-Mail: ${ANBIETER.mail}<br>Telefon: ${ANBIETER.telefon}</p>
<h3>Streitbeilegung</h3><p>Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
<h3>Künstliche Intelligenz</h3><p>Alle Stimmen in dieser App werden mit künstlicher Intelligenz erzeugt. Es spricht kein echter Mensch. Die Namen der Stimmen sind frei erfunden.</p>`],

datenschutz: ['Datenschutz', `
<p><strong>Kurz gesagt:</strong> Ihr Text und Ihre Aufnahmen bleiben auf Ihrem Gerät. Die App hat keine Werbung, keine Cookies und kein eigenes Nutzerkonto. Wir zählen nur, wie oft die App aufgerufen wird.</p>
<h3>Verantwortlich</h3><p>${ADRESSE}<br>Vertreten durch ${ANBIETER.vertreter}<br>E-Mail: ${ANBIETER.mail}</p>
<h3>Ihre Texte und Aufnahmen</h3><p>Die Umwandlung in Sprache läuft vollständig auf Ihrem Gerät. Weder der Text noch die Aufnahme wird an uns gesendet. Wir können beides nicht einsehen.</p>
<h3>Aufruf der App</h3><p>Damit die App auf Ihrem Gerät erscheint, werden technisch notwendige Daten übertragen: Ihre IP-Adresse, Datum und Uhrzeit, die abgerufene Datei sowie Angaben zu Browser und Betriebssystem. Zweck ist die Bereitstellung und die Sicherheit der App. Rechtsgrundlage ist unser berechtigtes Interesse daran (Art. 6 Abs. 1 Buchst. f DSGVO). Ohne diese Daten kann die App nicht angezeigt werden. Wir haben keinen Zugriff auf die Protokolle des Dienstes.</p>${HOSTING}
<p>Schriften, Stimmen und alle Programmteile kommen vom selben Ort wie die App. Es werden keine Dateien von Google oder anderen fremden Servern nachgeladen.</p>
<h3>Was auf Ihrem Gerät gespeichert wird</h3><p>Ihr letzter Text, die gewählte Stimme und das Tempo, Ihre fertigen und angefangenen Aufnahmen und die Stimmdaten, damit sie nicht jedes Mal neu geladen werden. Alles bleibt dort, bis Sie es löschen. Das Speichern ist für die gewünschten Funktionen unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Eine Einwilligung ist dafür nicht nötig, deshalb gibt es kein Cookie-Fenster.</p>
<h3>Besucherzählung</h3><p>Damit wir wissen, wie oft die App aufgerufen wird, nutzen wir den Zähldienst GoatCounter von Martin Tournoij, Irland. Er setzt keine Cookies. Die Daten liegen auf Servern der Hetzner Online GmbH in Deutschland und Finnland.</p>
<p>Beim Aufruf werden übertragen: die aufgerufene Seite, der Zeitpunkt, die Seite, über die Sie zu uns gekommen sind, Browser, Betriebssystem, Sprache, Bildschirmbreite und technisch bedingt Ihre IP-Adresse. Aus der IP-Adresse wird nur das Land abgeleitet. Damit derselbe Besuch nicht mehrfach zählt, hält GoatCounter IP-Adresse und Browser-Angaben bis zu 8 Stunden im Arbeitsspeicher. Dauerhaft gespeichert wird die IP-Adresse nach Angaben des Anbieters nicht. Wir sehen nur Zahlen und können Sie darin nicht erkennen.</p>
<p>Rechtsgrundlage ist unser berechtigtes Interesse, die Nutzung unserer Seiten einzuschätzen (Art. 6 Abs. 1 Buchst. f DSGVO). Sie können der Zählung widersprechen: Schreiben Sie uns einfach eine E-Mail. Mehr dazu: <a href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noopener noreferrer">Datenschutz bei GoatCounter</a>.</p>
<h3>Freiwillige Unterstützung</h3><p>Ob Sie auf einen Knopf zum Unterstützen tippen, speichern und übermitteln wir nicht.</p>
<p>PayPal: Erst wenn Sie auf „Mit PayPal unterstützen“ tippen, öffnet sich die Seite von PayPal. Vorher werden keine Daten an PayPal übertragen. Anbieter ist PayPal (Europe) S.à r.l. et Cie, S.C.A., 22-24 Boulevard Royal, 2449 Luxemburg, Luxemburg. PayPal verarbeitet Ihre Daten in eigener Verantwortung: ${verweis('https://www.paypal.com/de/webapps/mpp/ua/privacy-full', 'Datenschutz bei PayPal')}. Wir erhalten von PayPal in der Regel Ihren Namen, Ihre E-Mail-Adresse, den Betrag, das Datum und eine mögliche Nachricht.</p>
<p>Bitcoin: Die Zahlung läuft über Ihre eigene Wallet, nicht über die App. Betrag, Zeitpunkt und die beteiligten Adressen werden dauerhaft und öffentlich in der Blockchain gespeichert. Das können weder wir noch andere löschen. Einen Namen oder Kontaktdaten erhalten wir dadurch nicht.</p>
<p>Wir verarbeiten freiwillige Zahlungen, um sie entgegenzunehmen (Art. 6 Abs. 1 Buchst. b DSGVO) und unsere Pflichten aus dem Steuer- und Handelsrecht zu erfüllen (Buchst. c). Wir löschen die Angaben, wenn die gesetzlichen Aufbewahrungsfristen abgelaufen sind.</p>
<h3>Wenn Sie uns schreiben</h3><p>Wir verarbeiten Ihre E-Mail-Adresse und den Inhalt, um zu antworten (Art. 6 Abs. 1 Buchst. f DSGVO). Unser Postfach läuft über einen E-Mail-Dienst von Microsoft. Wir löschen die Nachricht, wenn sie erledigt ist und keine gesetzliche Aufbewahrungspflicht besteht.</p>
<h3>Ihre Rechte</h3><p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18) und Datenübertragbarkeit (Art. 20). Eine E-Mail an uns genügt.</p>
<p><strong>Widerspruchsrecht (Art. 21 DSGVO): Soweit wir Daten auf Grundlage eines berechtigten Interesses verarbeiten, können Sie dem aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen.</strong></p>
<p>Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), zum Beispiel an Ihrem Wohnort oder bei der Landesbeauftragten für den Datenschutz Sachsen-Anhalt. Eine automatisierte Entscheidungsfindung oder ein Profiling findet nicht statt.</p>
<h3>Alles löschen</h3><p>Damit entfernen Sie Text, Einstellungen, Aufnahmen und Stimmdaten von diesem Gerät. Speichern Sie Ihre Aufnahmen vorher als MP3.</p><button type="button" data-alles>Alle Daten auf diesem Gerät löschen</button>
<p>Stand: 29. Dezember 2026</p>`],

agb: ['Nutzungsbedingungen', `
<h3>1. Anbieter und Leistung</h3><p>Anbieter der App ist die ${ANBIETER.name} (Anschrift im Impressum). Die App wandelt Text in künstlich erzeugte Sprache um. Sie ist kostenlos. Es gibt keine Käufe und kein Abo. Wir können die App ändern oder einstellen.</p>
<h3>2. Freiwillige Unterstützung</h3><p>Zahlungen sind freiwillig und keine Bezahlung. Sie erhalten dafür keine Gegenleistung und keine zusätzlichen Funktionen. Die ${ANBIETER.name} ist nicht gemeinnützig. Es gibt keine Spendenquittung, und die Zahlung lässt sich nicht als Spende steuerlich absetzen.</p>
<h3>3. Ihre Texte</h3><p>Verwenden Sie nur Texte, die Sie verwenden dürfen: eigene, gemeinfreie oder solche, für die Sie die Erlaubnis haben. Das Vertonen und Veröffentlichen fremder Bücher ohne Erlaubnis kann das Urheberrecht verletzen. Für Ihre Texte und deren Verwendung sind Sie selbst verantwortlich.</p>
<h3>4. Ihre Aufnahmen</h3><p>Wir erheben keine Rechte an Ihren Aufnahmen. Sie dürfen sie im Rahmen dieser Bedingungen privat und geschäftlich verwenden.</p>
<h3>5. Kennzeichnung als KI-Stimme</h3><p>Wenn Sie eine Aufnahme veröffentlichen oder weitergeben, müssen Sie deutlich darauf hinweisen, dass die Stimme mit künstlicher Intelligenz erzeugt wurde. Zum Beispiel: „Gelesen von einer KI-Stimme.“ Jede MP3 enthält außerdem eine unsichtbare Angabe dazu in den Dateiinformationen. Entfernen Sie diese Angabe nicht.</p>
<h3>6. Was nicht erlaubt ist</h3><p>Die Stimmen beruhen auf dem Modell Supertonic 3. Dessen Lizenz schreibt Regeln vor, die auch für Sie gelten. Nicht erlaubt ist insbesondere:</p>
<ul><li>gegen Gesetze zu verstoßen</li><li>Minderjährige auszunutzen oder ihnen zu schaden</li><li>falsche Informationen zu verbreiten, um anderen zu schaden</li><li>persönliche Daten zu verbreiten, die jemandem schaden können</li><li>andere zu beleidigen, zu verleumden oder zu belästigen</li><li>sich ohne Erlaubnis als eine andere Person auszugeben oder andere zu täuschen</li><li>Menschen zu diskriminieren oder ihre Schwächen auszunutzen</li><li>medizinischen Rat zu geben</li><li>Entscheidungen zu automatisieren, die Rechte anderer beeinträchtigen</li><li>die Verwendung für Justiz, Strafverfolgung, Einwanderungs- oder Asylverfahren</li></ul>
<p>Maßgeblich ist der vollständige englische <a href="LIZENZ-Supertonic.txt" target="_blank" rel="noopener">Lizenztext</a>, Anhang A.</p>
<h3>7. Haftung</h3><p>Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit, nach dem Produkthaftungsgesetz und soweit wir eine Garantie übernommen haben. Bei leichter Fahrlässigkeit haften wir nur für die Verletzung wesentlicher Pflichten, deren Erfüllung die Nutzung der App erst möglich macht und auf die Sie vertrauen dürfen. Die Haftung ist dann auf den typischen, vorhersehbaren Schaden begrenzt. Im Übrigen ist sie ausgeschlossen.</p>
<p>Künstliche Stimmen können Wörter falsch aussprechen oder auslassen. Hören Sie eine Aufnahme ganz an, bevor Sie sie veröffentlichen. Aufnahmen liegen nur in Ihrem Browser, bitte sichern Sie wichtige als MP3.</p>
<h3>8. Recht</h3><p>Es gilt deutsches Recht. Zwingende Verbraucherschutzregeln des Landes, in dem Sie wohnen, bleiben unberührt. Ist eine Regelung unwirksam, bleiben die übrigen gültig.</p>
<p>Stand: 28. Dezember 2026</p>`],

lizenzen: ['Lizenzen', `
<h3>Stimmen</h3><p>Supertonic 3 von Supertone Inc., lizenziert unter der <a href="LIZENZ-Supertonic.txt" target="_blank" rel="noopener">OpenRAIL-M-Lizenz</a>. Geändert: Die Modelldateien wurden verkleinert (Gewichte auf 8 Bit gerundet) und in Teile zerlegt.</p>
<h3>Programmteile</h3><p>ONNX Runtime Web von Microsoft (MIT-Lizenz), unverändert: ${verweis('https://github.com/microsoft/onnxruntime', 'Quellcode')}.</p><p>lamejs (LGPL), beruht auf LAME, unverändert als eigene Datei „lame.js“: ${verweis('https://lame.sourceforge.io', 'LAME')}, ${verweis('https://www.npmjs.com/package/@breezystack/lamejs', 'Quellcode')}.</p>
<h3>Schriften</h3><p>Gabarito und Figtree, SIL Open Font License 1.1: <a href="fonts/LIZENZ-Schriften.txt" target="_blank" rel="noopener">Lizenztext</a>.</p>`]
};
