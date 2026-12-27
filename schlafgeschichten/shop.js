/* Rechtstexte. Gratis-Version ohne Verkauf. */
let orders=[];
const ANBIETER={name:'Danbu LLC',vertreter:'Daniel Busse Klingberg',register:'Florida Department of State, Division of Corporations (USA)',nummer:'L23000369165',strasse:'Erich-Weinert-Straße 18',ort:'06667 Weißenfels',mail:'info@danbuservicesllc.com',telefon:'+49 155 65782857'};
const EINZEL=99,PAKET=499,TAG=864e5;
const euro=c=>(c/100).toFixed(2).replace('.',',')+' €';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const datum=t=>new Date(t).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'});
const zeit=t=>datum(t)+', '+new Date(t).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})+' Uhr';
const frist=t=>{const d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()+14,23,59,59).getTime()};
const fehlt=w=>`<mark>${w} noch eintragen</mark>`;
const A={name:esc(ANBIETER.name),strasse:esc(ANBIETER.strasse)||fehlt('Straße und Hausnummer'),ort:esc(ANBIETER.ort)||fehlt('PLZ und Ort'),mail:esc(ANBIETER.mail)||fehlt('E-Mail-Adresse')};
const adresse=`${A.name}<br>${A.strasse}<br>${A.ort}<br>Deutschland`;
const entwurf='<p class="test">Entwurf für die Testversion. Vor dem Verkauf rechtlich prüfen lassen.</p>';
const HILFE='https://support.google.com/googleplay/answer/15576634?hl=de';

const SEITEN={
impressum:['Impressum',()=>`<h2>Angaben nach § 5 DDG</h2><p>${adresse}</p><h2>Vertreten durch</h2><p>${esc(ANBIETER.vertreter)||fehlt('Vertretungsberechtigte Person')}</p><h2>Registereintrag</h2><p>Limited Liability Company nach dem Recht von Florida, USA<br>${esc(ANBIETER.register)}<br>Registernummer: ${esc(ANBIETER.nummer)||fehlt('Nummer')}</p><h2>Kontakt</h2><p>E-Mail: ${A.mail}${ANBIETER.telefon?'<br>Telefon: '+esc(ANBIETER.telefon):''}</p>
<h2>Urheberrecht</h2><p>Alle Rechte vorbehalten. Nachdruck, Vervielfältigung und Veröffentlichung, auch auszugsweise, nur mit schriftlicher Genehmigung der ${A.name}.</p>
<h2>Streitbeilegung</h2><p>Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
<h2>Künstliche Intelligenz</h2><p>Die Texte und die Stimme der Geschichten wurden mit künstlicher Intelligenz erzeugt. Es spricht kein echter Mensch.</p><h2>Schriften</h2><p>Literata und Figtree, lizenziert unter der SIL Open Font License 1.1. Den Lizenztext finden Sie bei den <a href="fonts/LIZENZ.txt">Schriftdateien</a>.</p>`],
datenschutz:['Datenschutz',()=>`<p>Kurz gesagt: Die App hat keine Werbung, kein Tracking und kein Nutzerkonto. Wir selbst sammeln keine Daten über Ihr Hören.</p>
<h2>Verantwortlich</h2><p>${adresse}<br>Vertreten durch ${esc(ANBIETER.vertreter)}<br>E-Mail: ${A.mail}</p>
<h2>Aufruf der Adresse und der App</h2><p>Damit die App auf Ihrem Gerät erscheint, müssen technisch notwendige Daten übertragen werden: Ihre IP-Adresse, Datum und Uhrzeit, die abgerufene Datei sowie Angaben zu Browser und Betriebssystem. Daran sind zwei Dienste beteiligt:</p>
<p>GoDaddy (GoDaddy.com, LLC, USA) leitet unsere Adresse schlafgeschichten.danbuservicesllc.com an die App weiter.</p>
<p>GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA, und GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande) stellt die App und die Tondateien bereit. GitHub speichert dabei die IP-Adresse aus Sicherheitsgründen.</p>
<p>Zweck ist die Bereitstellung und die Sicherheit der App. Rechtsgrundlage ist unser berechtigtes Interesse daran (Art. 6 Abs. 1 Buchst. f DSGVO). Ohne diese Daten kann die App nicht angezeigt werden. Wir haben keinen Zugriff auf die Protokolle dieser Dienste. Wie lange sie gespeichert werden, richtet sich nach den Angaben der Anbieter: <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Datenschutz bei GitHub</a>, <a href="https://www.godaddy.com/de-de/legal/agreements/privacy-policy" target="_blank" rel="noopener">Datenschutz bei GoDaddy</a>.</p>
<h2>Übermittlung in die USA</h2><p>GoDaddy und GitHub verarbeiten Daten auch in den USA. Beide geben an, am EU-U.S. Data Privacy Framework teilzunehmen. Für zertifizierte Unternehmen gilt ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).</p>
<h2>Was auf Ihrem Gerät gespeichert wird</h2><p>Ihre Hörposition, der Schlaf-Timer, das Hintergrundgeräusch, die Lautstärke und die Dateien der App samt gehörter Geschichten, damit sie auch ohne Internet laufen. Diese Angaben bleiben auf Ihrem Gerät und werden nicht an uns gesendet. Sie bleiben dort, bis Sie sie löschen. Das Speichern ist für die gewünschten Funktionen unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Eine Einwilligung ist dafür nicht nötig, deshalb gibt es kein Cookie-Fenster.</p>
<h2>Wenn Sie uns schreiben</h2><p>Schreiben Sie uns eine E-Mail, verarbeiten wir Ihre Adresse und den Inhalt, um zu antworten (Art. 6 Abs. 1 Buchst. f DSGVO, bei vertraglichen Anfragen Buchst. b). Unser Postfach läuft über einen E-Mail-Dienst von Microsoft. Wir löschen die Nachricht, wenn sie erledigt ist und keine gesetzliche Aufbewahrungspflicht besteht.</p>
<h2>Ihre Rechte</h2><p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18) und Datenübertragbarkeit (Art. 20). Eine E-Mail an uns genügt.</p>
<p><strong>Widerspruchsrecht (Art. 21 DSGVO): Soweit wir Daten auf Grundlage eines berechtigten Interesses verarbeiten, können Sie dem aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen.</strong></p>
<p>Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), zum Beispiel an Ihrem Wohnort oder bei der Landesbeauftragten für den Datenschutz Sachsen-Anhalt.</p>
<p>Eine automatisierte Entscheidungsfindung oder ein Profiling findet nicht statt.</p>
<h2>Alles löschen</h2><p>Damit entfernen Sie alle Einstellungen und gespeicherten Geschichten dieser App von diesem Gerät.</p><button class="btn" data-do="wipe">Alle Daten auf diesem Gerät löschen</button><p>Stand: 27. Dezember 2026</p>`],
agb:['Nutzungsbedingungen',()=>`<h2>1. Anbieter</h2><p>Anbieter der App ist ${A.name}. Die App ist kostenlos. Es gibt keine Käufe und kein Abo.</p><h2>2. Nutzung</h2><p>Sie dürfen die Geschichten privat anhören. Weiterverkaufen, Hochladen und öffentliches Abspielen sind nicht erlaubt.</p><h2>3. Sicherheit</h2><p>Die Geschichten machen müde. Bitte nicht beim Autofahren oder bei Tätigkeiten hören, die Aufmerksamkeit verlangen. Die App ist kein Medizinprodukt und ersetzt keine Behandlung von Schlafstörungen.</p><h2>4. Recht</h2><p>Es gilt deutsches Recht. Zwingende Verbraucherschutzregeln des Landes, in dem Sie wohnen, bleiben unberührt.</p>`],
hilfe:['Hilfe',()=>`<h2>App auf den Startbildschirm legen</h2><p>Android: In Chrome oben rechts auf die drei Punkte tippen, dann auf „App installieren“ oder „Zum Startbildschirm“. iPhone: In Safari auf „Teilen“ tippen, dann auf „Zum Home-Bildschirm“.</p><h2>Eine Geschichte spielt nicht ab</h2><p>Prüfen Sie die Internetverbindung und öffnen Sie die Geschichte neu. Hilft das nicht, schreiben Sie an ${A.mail}.</p>`]};

const titel=()=>'',beleg=titel,wbeleg=titel;
