/* Rechtstexte. Gratis-Version ohne Verkauf. */
let orders=[];
const ANBIETER={name:'Danbu LLC',vertreter:'Daniel Busse Klingberg',register:'Florida Department of State, Division of Corporations (USA)',nummer:'L23000369165',strasse:'Erich-Weinert-Straße 18',ort:'06667 Weißenfels',mail:'info@danbuservicesllc.com',telefon:''}; // vor dem Verkauf ausfüllen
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
<h2>Künstliche Intelligenz</h2><p>Die Texte und die Stimme der Geschichten wurden mit künstlicher Intelligenz erzeugt. Es spricht kein echter Mensch.</p>`],
datenschutz:['Datenschutz',()=>`<p>Kurz gesagt: Die App hat keine Werbung, kein Tracking und kein eigenes Nutzerkonto.</p>
<h2>Verantwortlich</h2><p>${adresse}<br>E-Mail: ${A.mail}</p>
<h2>Was auf Ihrem Gerät gespeichert wird</h2><p>Ihre Hörposition, der Schlaf-Timer, das Hintergrundgeräusch, die Lautstärke und die gehörten Tondateien, damit sie auch ohne Internet laufen. Das ist nötig, damit die App wie gewünscht funktioniert (§ 25 Abs. 2 Nr. 2 TDDDG). Eine Einwilligung ist dafür nicht erforderlich, deshalb gibt es kein Cookie-Fenster.</p>
<h2>Abruf der App</h2><p>Beim Laden der App und der Tondateien verarbeitet der Anbieter des Speicherplatzes technisch notwendige Daten wie die IP-Adresse und den Zeitpunkt. Grundlage ist unser berechtigtes Interesse an einem sicheren Betrieb (Art. 6 Abs. 1 Buchst. f DSGVO). Die App liegt bei GitHub Pages, einem Dienst der GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Dabei können Daten in die USA übertragen werden.</p>
<h2>Ihre Rechte</h2><p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Schreiben Sie uns dafür eine E-Mail. Sie können sich außerdem bei einer Aufsichtsbehörde beschweren, zum Beispiel bei der Landesbeauftragten für den Datenschutz Sachsen-Anhalt.</p>
<h2>Alles löschen</h2><p>Damit entfernen Sie alle Daten dieser App von diesem Gerät.</p><button class="btn" data-do="wipe">Alle Daten auf diesem Gerät löschen</button>`],
agb:['Nutzungsbedingungen',()=>`<h2>1. Anbieter</h2><p>Anbieter der App ist ${A.name}. Die App ist kostenlos. Es gibt keine Käufe und kein Abo.</p><h2>2. Nutzung</h2><p>Sie dürfen die Geschichten privat anhören. Weiterverkaufen, Hochladen und öffentliches Abspielen sind nicht erlaubt.</p><h2>3. Sicherheit</h2><p>Die Geschichten machen müde. Bitte nicht beim Autofahren oder bei Tätigkeiten hören, die Aufmerksamkeit verlangen. Die App ist kein Medizinprodukt und ersetzt keine Behandlung von Schlafstörungen.</p><h2>4. Recht</h2><p>Es gilt deutsches Recht. Zwingende Verbraucherschutzregeln des Landes, in dem Sie wohnen, bleiben unberührt.</p>`],
hilfe:['Hilfe',()=>`<h2>App auf den Startbildschirm legen</h2><p>Android: In Chrome oben rechts auf die drei Punkte tippen, dann auf „App installieren“ oder „Zum Startbildschirm“. iPhone: In Safari auf „Teilen“ tippen, dann auf „Zum Home-Bildschirm“.</p><h2>Eine Geschichte spielt nicht ab</h2><p>Prüfen Sie die Internetverbindung und öffnen Sie die Geschichte neu. Hilft das nicht, schreiben Sie an ${A.mail}.</p>`]};

const titel=()=>'',beleg=titel,wbeleg=titel;
