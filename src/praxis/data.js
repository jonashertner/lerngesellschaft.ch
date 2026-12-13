/* ==========================================================================
   lerngesellschaft.ch/praxis: Editorial Data, Fine-Line SVGs & References
   Swiss Standard German (ss), zero em dashes, zero AI buzzwords
   ========================================================================== */

const PRAXIS_DATA = {
  fullCards: {
    "R-03": {
      id: "R-03",
      audience: "lehrpersonen",
      audienceLabel: "Lehrpersonen",
      subject: "Rechnen",
      grade: "1. und 2. Klasse",
      time: "10 Min.",
      analog: "Ohne Bildschirm",
      curriculum: "LP 21: MA.1.A.3 · PER: MSN 12",
      reviewDate: "Stand: Dezember 2026 · Lernforschung & Primarschulpraxis",
      title: "Zählendes Rechnen ablösen",
      situation: "Ein Kind in der 2. Klasse zählt bei 8 + 7 noch immer Schritt für Schritt an den Fingern weiter.",
      lead: "Kinder zählen nicht aus Bequemlichkeit an den Fingern, sondern weil ihnen eine verlässliche Alternative fehlt. Ohne Fingerverbot und ohne Zeitdruck gelingt der Wechsel vom Zählen zum Zerlegen oft innert weniger Wochen.",
      quote: "«Schau kurz hin, ohne zu zählen: Wie siehst du sofort, dass es acht sind?»",
      quoteSource: "2. Klasse, Primarschule Basel-Stadt",
      steps: [
        {
          num: "01",
          title: "Mengen als Fünfergruppe zeigen",
          text: "Lege 8 im 20er-Feld klar gegliedert als 5 und 3 statt in einer ununterbrochenen Reihe. Das Kind erfasst die Fünfergruppe auf einen Blick.",
          svg: `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="20" width="148" height="36" rx="3" stroke="#141D2E" stroke-width="1.2"/>
            <line x1="80" y1="20" x2="80" y2="56" stroke="#A67C37" stroke-width="1.2" stroke-dasharray="3 3"/>
            <circle cx="20" cy="38" r="4.5" fill="#141D2E"/><circle cx="33" cy="38" r="4.5" fill="#141D2E"/>
            <circle cx="46" cy="38" r="4.5" fill="#141D2E"/><circle cx="59" cy="38" r="4.5" fill="#141D2E"/>
            <circle cx="72" cy="38" r="4.5" fill="#141D2E"/>
            <circle cx="93" cy="38" r="4.5" stroke="#A67C37" stroke-width="1.5"/>
            <circle cx="106" cy="38" r="4.5" stroke="#A67C37" stroke-width="1.5"/>
            <circle cx="119" cy="38" r="4.5" stroke="#A67C37" stroke-width="1.5"/>
            <text x="42" y="13" font-family="monospace" font-size="9" fill="#141D2E">5</text>
            <text x="100" y="13" font-family="monospace" font-size="9" fill="#A67C37">+ 3</text>
          </svg>`
        },
        {
          num: "02",
          title: "Zuerst bis zur Zehn auffüllen",
          text: "Lege 7 in einer zweiten Reihe dazu. Frage ruhig: «Wie viele fehlen der 8 bis zur 10?» Das Kind schiebt 2 hinauf und sieht 10 und 5.",
          svg: `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="12" width="148" height="20" rx="2" stroke="#141D2E" stroke-width="1.1"/>
            <rect x="6" y="42" width="148" height="20" rx="2" stroke="#B9B3A5" stroke-width="1.1"/>
            <line x1="118" y1="12" x2="118" y2="32" stroke="#A67C37" stroke-width="1.2"/>
            <text x="54" y="25" font-family="monospace" font-size="9.5" fill="#141D2E">8</text>
            <text x="130" y="25" font-family="monospace" font-size="9.5" fill="#A67C37">+2</text>
            <text x="40" y="55" font-family="monospace" font-size="9.5" fill="#434E61">Rest: 5</text>
            <path d="M96 48 C114 46, 126 40, 132 34" stroke="#A67C37" stroke-width="1.3"/>
            <polygon points="128,35 134,32 134,38" fill="#A67C37"/>
          </svg>`
        },
        {
          num: "03",
          title: "Zudecken und laut erklären lassen",
          text: "Decke das Material mit einem Blatt Papier ab. Das Kind beschreibt seinen Weg in eigenen Worten: «Zuerst 8 plus 2 gibt 10, dann noch 5 gibt 15.»",
          svg: `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="20" width="66" height="34" rx="2" stroke="#76808F" stroke-width="1.2" stroke-dasharray="3 3"/>
            <text x="22" y="40" font-family="monospace" font-size="8.5" fill="#76808F">zugedeckt</text>
            <path d="M92 16 H150 V44 H110 L100 54 V44 H92 Z" stroke="#141D2E" stroke-width="1.2"/>
            <text x="101" y="34" font-family="monospace" font-size="9" fill="#141D2E">10 + 5</text>
          </svg>`
        },
        {
          num: "04",
          title: "Den Sprung am Zahlenstrahl zeichnen",
          text: "Zeichnet gemeinsam die zwei Sprünge (8 zur 10, dann weiter zur 15) auf einen geraden 0-bis-20-Zahlenstrahl. Das verbindet Menge, Raum und Ziffer.",
          svg: `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="8" y1="50" x2="152" y2="50" stroke="#141D2E" stroke-width="1.3"/>
            <line x1="14" y1="45" x2="14" y2="55" stroke="#141D2E" stroke-width="1.2"/>
            <line x1="80" y1="43" x2="80" y2="57" stroke="#A67C37" stroke-width="1.6"/>
            <line x1="146" y1="45" x2="146" y2="55" stroke="#141D2E" stroke-width="1.2"/>
            <path d="M62 49 Q71 28 80 49" stroke="#141D2E" stroke-width="1.3"/>
            <path d="M80 49 Q101 16 122 49" stroke="#A67C37" stroke-width="1.5"/>
            <text x="59" y="65" font-family="monospace" font-size="8.5" fill="#141D2E">8</text>
            <text x="74" y="65" font-family="monospace" font-size="8.5" fill="#A67C37">10</text>
            <text x="116" y="65" font-family="monospace" font-size="8.5" fill="#141D2E">15</text>
            <text x="95" y="23" font-family="monospace" font-size="8.5" fill="#A67C37">+5</text>
          </svg>`
        },
        {
          num: "05",
          title: "Am nächsten Tag kurz gemischt wiederholen",
          text: "Rufe am Folgetag fünf gemischte Aufgaben (z. B. 8+7, 7+6, 9+4) ruhig mündlich ab. Keine Stoppuhr; beobachte still, ob die Denkpause kürzer wird.",
          svg: `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="18" width="38" height="38" rx="2" stroke="#141D2E" stroke-width="1.2"/>
            <rect x="61" y="12" width="38" height="38" rx="2" stroke="#A67C37" stroke-width="1.4"/>
            <rect x="108" y="20" width="38" height="38" rx="2" stroke="#141D2E" stroke-width="1.2"/>
            <text x="23" y="40" font-family="monospace" font-size="9" fill="#141D2E">8+7</text>
            <text x="70" y="34" font-family="monospace" font-size="9" fill="#A67C37">7+6</text>
            <text x="117" y="42" font-family="monospace" font-size="9" fill="#141D2E">9+4</text>
          </svg>`
        }
      ],
      antipatterns: [
        {
          bad: "Finger verbieten oder «auf die Hände sitzen»",
          fix: "Wer Kindern die Finger wegnimmt, bevor eine Zerlegungsstrategie sicher sitzt, löst Stress aus und blockiert das Arbeitsgedächtnis. Sobald das Zerlegen schneller geht, lassen Kinder die Finger von selbst weg."
        },
        {
          bad: "Sichtbare Stoppuhren und Zeitdruck",
          fix: "Tickende Uhren erzeugen Mathematikangst und treffen oft gerade Kinder mit starkem Arbeitsgedächtnis am härtesten. Flüssigkeit wächst über kurze, ruhige, verteilte Wiederholungen."
        }
      ],
      relatedActions: [
        { label: "Diese Anleitung als A4-Blatt drucken", sub: "Sauber gesetzte Einzelseite für den Schreibtisch", type: "print" },
        { label: "Täglich 30 Minuten fürs Grundlegende (S-01)", sub: "Wie diese Arbeit ruhig im Stundenplan Platz findet", type: "route", route: "karte/S-01" },
        { label: "Selbstorganisiertes Lernen in der 1. Klasse (M-01)", sub: "Warum Anfänger klare Anleitung brauchen", type: "route", route: "mythen/M-01" }
      ],
      scienceSummary: "Flüssiges Rechnen verlangt einen neurokognitiven Wechsel: Weg vom langsamen Abzählen im Arbeitsgedächtnis hin zum automatisierten Abruf aus dem Langzeitgedächtnis. Dieser Übergang geschieht am sichersten, wenn Kinder Mengen zuerst anschaulich zerlegen, über die mentale Zahlenlinie verknüpfen und danach kurz, gemischt und ohne Zeitdruck abrufen.",
      references: [
        {
          author: "Vinod Menon (Stanford Medicine)",
          desc: "Längsschnitt-Bildgebungsstudien (fMRI) zum Wechsel vom Fingerzählen zum hippokampal gestützten Faktenabruf im Kindesalter.",
          url: "https://med.stanford.edu/",
          urlLabel: "med.stanford.edu"
        },
        {
          author: "Robert Siegler & Geetha Ramani",
          desc: "Overlapping-Waves-Modell und kontrollierte Studien zu linearen Zahlenstrahl-Spielen im frühen Rechenunterricht.",
          url: "https://ies.ed.gov/ncee/wwc/",
          urlLabel: "ies.ed.gov (WWC)"
        },
        {
          author: "Bethany Rittle-Johnson & Lynn Fuchs (Vanderbilt University)",
          desc: "Evidenz zum Zusammenspiel von Anschauung, Begriffsverständnis und gezieltem Üben beim frühen Rechnen.",
          url: "https://peabody.vanderbilt.edu/",
          urlLabel: "peabody.vanderbilt.edu"
        },
        {
          author: "Korbinian Moeller & Hans-Christoph Nuerk (Universität Tübingen)",
          desc: "Forschung zur deutschen Zahlwortinversion («siebenundvierzig» vs. 47) und ihren Auswirkungen auf das Stellenwertverständnis.",
          url: "https://uni-tuebingen.de/en/faculties/faculty-of-science/departments/psychology/sachgebiete/diagnostik-und-kognitive-neuropsychologie/",
          urlLabel: "uni-tuebingen.de"
        },
        {
          author: "Sian Beilock (UChicago / Dartmouth) & Doug Rohrer",
          desc: "Warum Mathematikangst unter Zeitdruck das Arbeitsgedächtnis blockiert, während gemischtes Üben (Interleaving) den Transfer stärkt.",
          url: "https://www.deansforimpact.org/",
          urlLabel: "deansforimpact.org"
        }
      ]
    },

    "S-01": {
      id: "S-01",
      audience: "schulleitungen",
      audienceLabel: "Schulleitungen",
      subject: "Schulorganisation",
      grade: "Zyklus 1 und 2",
      time: "30 Min. täglich",
      analog: "Ohne Bildschirm in Kl. 1–2",
      curriculum: "Stundenplan & Förderung",
      reviewDate: "Stand: Dezember 2026 · Schulorganisation & Lernforschung",
      title: "Täglich 30 Minuten fürs Grundlegende",
      situation: "Die Klassen sind sehr unterschiedlich zusammengesetzt, die Lehrpersonen sind am Anschlag, und im offenen Unterricht wird es zu laut für stille Kinder.",
      lead: "Der ruhige, von der Lehrperson geführte Klassenunterricht bleibt das Rückgrat. Ergänzt wird er viermal pro Woche durch ein festes 30-Minuten-Fenster, in dem geschulte Begleitpersonen in ruhigen Nebenräumen mit zwei bis drei Kindern gezielt Lesen und Rechnen sichern.",
      quote: "«Drei Kinder gehen leise in den Gruppenraum. Im Klassenzimmer bleibt es ruhig, und niemand muss Lärmschutzkopfhörer tragen.»",
      quoteSource: "Modellentwurf nach Alt-Finnland & Lernbus Basel",
      steps: [
        {
          num: "01",
          title: "Ein festes Zeitfenster am Morgen",
          text: "Lege im Stundenplan (z. B. Montag bis Donnerstag, 09:00 bis 09:30 Uhr) ein verbindliches 30-Minuten-Fenster fest. Keine Nachmittags-Hausaufgabe, keine Kürzung von Musik, Werken oder Sport.",
          svg: `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="8" y1="20" x2="152" y2="20" stroke="#DBD7CC" stroke-width="1"/>
            <line x1="8" y1="36" x2="152" y2="36" stroke="#A67C37" stroke-width="1.3"/>
            <line x1="8" y1="52" x2="152" y2="52" stroke="#A67C37" stroke-width="1.3"/>
            <text x="12" y="15" font-family="monospace" font-size="8.5" fill="#76808F">08:15 Klassenunterricht</text>
            <text x="12" y="47" font-family="monospace" font-size="8.5" fill="#A67C37">09:00 30 Min. Grundlagen</text>
            <text x="12" y="66" font-family="monospace" font-size="8.5" fill="#141D2E">10:00 NMG · Musik · Werken</text>
          </svg>`
        },
        {
          num: "02",
          title: "Feste Begleitpersonen gut einführen",
          text: "Gewinne Pensionierte (50+) und Studierende und schule sie verbindlich vorab (8 bis 12 Stunden). Jede Person begleitet ein ganzes Semester lang dieselben drei bis sechs Kinder.",
          svg: `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="38" cy="26" r="9" stroke="#141D2E" stroke-width="1.4"/>
            <path d="M22 52 C22 41, 54 41, 54 52" stroke="#141D2E" stroke-width="1.4"/>
            <line x1="60" y1="36" x2="86" y2="36" stroke="#A67C37" stroke-width="1.3"/>
            <circle cx="106" cy="22" r="5" stroke="#A67C37" stroke-width="1.4"/>
            <circle cx="126" cy="36" r="5" stroke="#A67C37" stroke-width="1.4"/>
            <circle cx="106" cy="50" r="5" stroke="#A67C37" stroke-width="1.4"/>
            <text x="92" y="67" font-family="monospace" font-size="8" fill="#76808F">1:3 · 1 Semester</text>
          </svg>`
        },
        {
          num: "03",
          title: "Ruhige Nebenräume nutzen",
          text: "Die Kleingruppen arbeiten in einem ruhigen Gruppenraum oder einer Leseecke. So wird das Hauptklassenzimmer für die Lehrperson und gerade für stille Kinder ruhiger statt lauter.",
          svg: `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="14" width="84" height="44" rx="2" stroke="#141D2E" stroke-width="1.3"/>
            <rect x="100" y="14" width="52" height="44" rx="2" stroke="#A67C37" stroke-width="1.3"/>
            <text x="20" y="34" font-family="monospace" font-size="8.5" fill="#141D2E">Schulzimmer</text>
            <text x="20" y="46" font-family="monospace" font-size="8" fill="#76808F">ruhig</text>
            <text x="110" y="34" font-family="monospace" font-size="8.5" fill="#A67C37">1:3</text>
            <text x="110" y="46" font-family="monospace" font-size="8" fill="#76808F">nebenan</text>
          </svg>`
        },
        {
          num: "04",
          title: "Fertiges Material bereitstellen",
          text: "Lehrpersonen basteln keine zusätzlichen Arbeitsblätter. Die Begleitpersonen erhalten montags fertige Papierbücher und Spielkarten, lesen kurz ihren Hinweis und legen das Handy vor dem Start weg.",
          svg: `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="18" width="52" height="38" rx="2" stroke="#141D2E" stroke-width="1.3"/>
            <line x1="18" y1="28" x2="70" y2="28" stroke="#A67C37" stroke-width="1.2"/>
            <text x="27" y="46" font-family="monospace" font-size="8.5" fill="#141D2E">Material</text>
            <rect x="102" y="16" width="28" height="42" rx="4" stroke="#76808F" stroke-width="1.2"/>
            <line x1="98" y1="54" x2="134" y2="20" stroke="#A67C37" stroke-width="1.5"/>
          </svg>`
        },
        {
          num: "05",
          title: "Gruppen alle zwei Wochen neu mischen",
          text: "Keine festen «Schwachen-» oder «Starken-Gruppen». Sobald ein Kind ein Ziel erreicht hat, wechselt die Zusammensetzung. Dreimal pro Semester schaut das Team gemeinsam eine echte Lektion an.",
          svg: `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 36 A20 20 0 1 1 60 56" stroke="#141D2E" stroke-width="1.3"/>
            <polygon points="58,52 64,56 58,60" fill="#141D2E"/>
            <text x="48" y="39" font-family="monospace" font-size="8.5" fill="#A67C37">14d</text>
            <line x1="94" y1="24" x2="148" y2="24" stroke="#141D2E" stroke-width="1.2"/>
            <line x1="94" y1="38" x2="148" y2="38" stroke="#DBD7CC" stroke-width="1.2"/>
            <line x1="94" y1="52" x2="134" y2="52" stroke="#DBD7CC" stroke-width="1.2"/>
            <text x="94" y="18" font-family="monospace" font-size="8" fill="#76808F">Team-Runde</text>
          </svg>`
        }
      ],
      timetableHtml: `
        <table class="timetable">
          <thead>
            <tr><th>Zeit</th><th>Montag</th><th>Dienstag</th><th>Mittwoch</th><th>Donnerstag</th><th>Freitag</th></tr>
          </thead>
          <tbody>
            <tr><td>08:15–09:00</td><td>Klassenunterricht Deutsch</td><td>Klassenunterricht Mathe</td><td>Klassenunterricht Deutsch</td><td>Klassenunterricht Mathe</td><td>Vorlesen &amp; Rückblick</td></tr>
            <tr><td>09:00–09:30</td><td class="tt-key">30 Min. Lesen (1:3)</td><td class="tt-key">30 Min. Rechnen (1:3)</td><td class="tt-key">30 Min. Lesen (1:3)</td><td class="tt-key">30 Min. Rechnen (1:3)</td><td>Freies Lesen &amp; Spiele</td></tr>
            <tr><td>10:00–11:45</td><td>NMG · Gestalten</td><td>Musik · Werken</td><td>Natur · Bewegung</td><td>NMG · Schreiben</td><td>Sport · Klassenrat</td></tr>
          </tbody>
        </table>`,
      antipatterns: [
        {
          bad: "Ungeschulte Helfer einfach neben schwache Kinder setzen",
          fix: "Die britische DISS-Studie (über 8'200 Kinder) zeigte: Unstrukturierte Klassenhelfer hatten einen negativen Effekt, weil sie die Lehrperson ersetzten und Aufgaben mitlösten. Entscheidend sind Einführung, fertiges Material und enge Rückkopplung an die Klassenlehrperson."
        },
        {
          bad: "Zusätzliche Förderrunden ohne zusätzliches Personal",
          fix: "Ein grosser britischer Feldversuch (EEF) zu täglichen Sofort-Interventionen durch überlastete Klassenlehrpersonen brachte null zusätzlichen Lerngewinn. Zusätzliche 1:3-Zeit braucht zusätzliche, verlässliche Erwachsene."
        }
      ],
      relatedActions: [
        { label: "Diese Anleitung als A4-Blatt drucken", sub: "Inklusive Stundenplan-Muster für die Teamsitzung", type: "print" },
        { label: "Zählendes Rechnen ablösen (R-03)", sub: "Konkrete 10-Minuten-Anleitung für die 30-Minuten-Zeit", type: "route", route: "karte/R-03" },
        { label: "Selbstorganisiertes Lernen in der 1. Klasse (M-01)", sub: "Argumentationshilfe für Team- und Elternabende", type: "route", route: "mythen/M-01" }
      ],
      scienceSummary: "Internationale Grossstudien zeigen übereinstimmend: Regelmässige Kleingruppenförderung während der regulären Schulzeit (3- bis 5-mal pro Woche, 1:1 bis 1:3) gehört zu den wirksamsten Massnahmen im gesamten Bildungsbereich (+0.29 bis +0.70 Standardabweichungen), sofern Begleitpersonen geschult sind und eng an den Kernunterricht anknüpfen.",
      references: [
        {
          author: "Peter Blatchford, Rob Webster & Jonathan Sharples (UK DISS-Studie & EEF)",
          desc: "Making Best Use of Teaching Assistants: Wann Begleitpersonen schaden und wie strukturierte Kleingruppen +3 bis +4 Monate Lerngewinn erzielen.",
          url: "https://educationendowmentfoundation.org.uk/",
          urlLabel: "educationendowmentfoundation.org.uk"
        },
        {
          author: "Abhijit Banerjee & Esther Duflo (MIT / J-PAL)",
          desc: "Teaching at the Right Level: Grosse randomisierte Studien zu täglichen Niveaugruppen ohne digitale Kindergeräte.",
          url: "https://www.povertyactionlab.org/",
          urlLabel: "povertyactionlab.org"
        },
        {
          author: "Linda Fried et al. (Johns Hopkins University)",
          desc: "Baltimore Experience Corps Trial: Geschulte 50+-Freiwillige in Primarschulen stärken Kinder und nachweislich die eigene Hirngesundheit.",
          url: "https://www.jhu.edu/",
          urlLabel: "jhu.edu"
        },
        {
          author: "Grattan Institute (Australien, 2024 & 2025)",
          desc: "The Reading Guarantee & The Maths Guarantee: Warum fertige, kohärente Materialien und Coaching Lehrpersonen entlasten.",
          url: "https://grattan.edu.au/",
          urlLabel: "grattan.edu.au"
        },
        {
          author: "Australian Education Research Organisation (AERO)",
          desc: "Praxisleitfäden für Schulleitungen zu ruhigen Routinen, Einführungsschritten und Zusammenarbeit mit Familien.",
          url: "https://www.edresearch.edu.au/",
          urlLabel: "edresearch.edu.au"
        }
      ]
    },

    "E-01": {
      id: "E-01",
      audience: "eltern",
      audienceLabel: "Eltern",
      subject: "Lesen & Sprache",
      grade: "Kindergarten bis 2. Klasse",
      time: "5 Min.",
      analog: "Ohne Bildschirm",
      curriculum: "In jeder Familiensprache",
      reviewDate: "Stand: Dezember 2026 · Familienalltag & Sprachforschung",
      multilingual: true,
      quote: "«Fünf Minuten echtes Hin und Her am Buch bauen mehr Sprache auf als jede Lern-App.»",
      quoteSource: "Lernbus Basel",
      languages: {
        de: {
          label: "Deutsch",
          title: "Fünf Minuten am Küchentisch",
          lead: "Gemeinsam laut lesen und erzählen, ohne Abfragen, ohne Korrigier-Stress und ohne Handy auf dem Tisch. Euer Kind wird für fünf Minuten selbst zur Erzählerin oder zum Erzähler. Das wirkt in jeder Familiensprache.",
          steps: [
            { num: "01", title: "Handy weg, fünf Minuten Ruhe", text: "Legt das Smartphone ausser Sichtweite. Fünf echte Minuten mit Blickkontakt wirken stärker als eine halbe Stunde nebenbei." },
            { num: "02", title: "Eine offene Frage stellen", text: "Stellt eine neugierige Frage zum Bild oder Satz: «Was glaubst du, passiert als Nächstes?» oder «Warum schaut der Fuchs so?»" },
            { num: "03", title: "Zuerst die Idee würdigen", text: "Nehmt den Gedanken eures Kindes freundlich auf («Gute Beobachtung!»), statt sofort Grammatik oder Aussprache zu korrigieren." },
            { num: "04", title: "Einen Satz mit neuen Wörtern zurückgeben", text: "Sagt euer Kind «Hund rennt», antwortet ihr entspannt: «Ja, der kleine Hund rennt ganz flink über die Wiese!»" },
            { num: "05", title: "Kurz ans eigene Leben anknüpfen", text: "Schlagt eine kleine Brücke in euren Alltag («Erinnerst du dich an den Hund im Park?») und hört auf, solange es Freude macht." }
          ],
          promptsTitle: "Drei Fragen für heute Abend",
          prompts: [
            "«Schau dieses Bild an: Was passiert da gerade?»",
            "«Wenn du in dieser Geschichte wärst, was würdest du tun?»",
            "«Was könnte dieses besondere Wort hier bedeuten?»"
          ],
          antiTitle: "Worauf ihr ruhig verzichten dürft",
          antipatterns: [
            { bad: "Jeden kleinen Lesefehler sofort unterbrechen", fix: "Lasst das Kind erst den Satz zu Ende lesen. Zu schnelles Eingreifen nimmt den Mut und die Freude." },
            { bad: "Bei Müdigkeit länger als fünf Minuten kämpfen", fix: "Fünf fröhliche Minuten jeden Abend wirken viel stärker als eine halbe Stunde mit Tränen." }
          ]
        },
        fr: {
          label: "Français",
          title: "Cinq minutes à la table de cuisine",
          lead: "Lire et raconter ensemble, sans interrogation, sans stress et sans téléphone sur la table. Votre enfant devient conteur pendant cinq minutes. Cela aide dans toutes les langues familiales.",
          steps: [
            { num: "01", title: "Rangez le téléphone, cinq minutes de calme", text: "Posez le téléphone hors de vue. Cinq vraies minutes avec contact visuel valent plus qu'une demi-heure distraite." },
            { num: "02", title: "Posez une question ouverte", text: "Demandez avec curiosité : « À ton avis, que va-t-il se passer ensuite ? » ou « Pourquoi le renard a-t-il cet air ? »" },
            { num: "03", title: "Accueillez d'abord l'idée", text: "Valorisez la pensée de votre enfant (« Bonne observation ! ») au lieu de corriger aussitôt la forme." },
            { num: "04", title: "Renvoyez une phrase un peu plus riche", text: "Si votre enfant dit « Le chien court », répondez simplement : « Oui, le petit chien court très vite dans le pré ! »" },
            { num: "05", title: "Reliez brièvement à votre quotidien", text: "Faites un lien avec la vraie vie (« Tu te souviens du chien au parc ? ») et arrêtez tant que c'est un plaisir." }
          ],
          promptsTitle: "Trois questions pour ce soir",
          prompts: [
            "« Regarde cette image : que se passe-t-il ici ? »",
            "« Si tu étais dans cette histoire, que ferais-tu ? »",
            "« À ton avis, que veut dire ce mot intéressant ? »"
          ],
          antiTitle: "Ce que vous pouvez laisser de côté",
          antipatterns: [
            { bad: "Interrompre à chaque petite erreur", fix: "Laissez l'enfant finir sa phrase. Corriger trop vite coupe l'élan et le plaisir." },
            { bad: "Insister au-delà de cinq minutes en cas de fatigue", fix: "Cinq minutes joyeuses chaque soir valent mieux qu'une demi-heure difficile." }
          ]
        },
        it: {
          label: "Italiano",
          title: "Cinque minuti al tavolo di cucina",
          lead: "Leggere e raccontare insieme, senza interrogazioni, senza stress e senza cellulare sul tavolo. Il bambino diventa narratore per cinque minuti. Funziona in qualsiasi lingua familiare.",
          steps: [
            { num: "01", title: "Via il cellulare, cinque minuti di calma", text: "Mettete il telefono lontano. Cinque minuti veri con sguardo e ascolto valgono più di mezz'ora distratti." },
            { num: "02", title: "Fate una domanda aperta", text: "Chiedete con curiosità: «Secondo te cosa succede adesso?» oppure «Perché la volpe guarda così?»" },
            { num: "03", title: "Accogliete prima l'idea", text: "Valorizzate il pensiero del bambino («Bella osservazione!») invece di correggere subito la grammatica." },
            { num: "04", title: "Restituite una frase più ricca", text: "Se dice «Il cane corre», rispondete con calore: «Sì, il cagnolino corre veloce sul prato!»" },
            { num: "05", title: "Collegate brevemente alla vita reale", text: "Create un ponte quotidiano («Ti ricordi il cane al parco?») e chiudete finché resta divertente." }
          ],
          promptsTitle: "Tre domande per questa sera",
          prompts: [
            "«Guarda questa figura: cosa sta succedendo?»",
            "«Se fossi dentro la storia, cosa faresti tu?»",
            "«Secondo te cosa significa questa parola nuova?»"
          ],
          antiTitle: "Cosa potete evitare tranquillamente",
          antipatterns: [
            { bad: "Interrompere a ogni piccolo errore", fix: "Lasciate finire la frase. Troppe correzioni tolgono fiducia e piacere." },
            { bad: "Insistere oltre cinque minuti se è stanco", fix: "Meglio cinque minuti sereni ogni sera che mezz'ora di tensione." }
          ]
        },
        en: {
          label: "English",
          title: "Five Minutes at the Kitchen Table",
          lead: "Read aloud and talk together without quizzing, pressure, or phones on the table. For five calm minutes, your child becomes the storyteller. This works in every home language.",
          steps: [
            { num: "01", title: "Phone away, five calm minutes", text: "Put smartphones out of sight. Five real minutes of eye contact build far more language than half an hour distracted." },
            { num: "02", title: "Ask an open question", text: "Ask curiously about the picture or page: «What do you think happens next?» or «Why does the fox look surprised?»" },
            { num: "03", title: "Welcome the idea first", text: "Respond warmly to your child's thought («Great observation!») instead of immediately correcting grammar." },
            { num: "04", title: "Echo back one richer sentence", text: "If your child says «Dog runs», answer naturally: «Yes, the little dog is sprinting across the meadow!»" },
            { num: "05", title: "Connect briefly to everyday life", text: "Make a quick bridge to your own day («Remember the dog in the park?») and stop while it is still fun." }
          ],
          promptsTitle: "Three questions for tonight",
          prompts: [
            "«Look at this picture: what is happening here?»",
            "«If you were inside this story, what would you do?»",
            "«What might this interesting word mean?»"
          ],
          antiTitle: "Two things you can safely skip",
          antipatterns: [
            { bad: "Interrupting every small stumble", fix: "Let your child finish the sentence first. Constant interruption breaks rhythm and joy." },
            { bad: "Pushing past five minutes when tired", fix: "Five happy minutes every evening beat half an hour of frustration." }
          ]
        },
        sq: {
          label: "Shqip",
          title: "Pesë minuta në tavolinë",
          lead: "Të lexojmë dhe të tregojmë së bashku pa stres dhe pa telefon në tavolinë. Për pesë minuta fëmija juaj bëhet tregimtari. Kjo ndihmon në çdo gjuhë familjare.",
          steps: [
            { num: "01", title: "Largoni telefonin, pesë minuta qetësi", text: "Vendoseni telefonin larg syve. Pesë minuta të vërteta me kontakt sysh vlejnë më shumë se gjysmë ore me shpërqendrim." },
            { num: "02", title: "Bëni një pyetje të hapur", text: "Pyesni me kureshtje për figurën: «Çfarë mendon se do të ndodhë tani?» ose «Pse po shikon kështu dhelpra?»" },
            { num: "03", title: "Priteni së pari idenë", text: "Lavdëroni mendimin e fëmijës («Vëzhgim i bukur!») në vend që të korrigjoni menjëherë gabimet." },
            { num: "04", title: "Ktheni një fjali pak më të pasur", text: "Nëse thotë «Qeni vrapon», përgjigjuni butësisht: «Po, qeni i vogël po vrapon shpejt në livadh!»" },
            { num: "05", title: "Lidheni shkurt me jetën tuaj", text: "Bëni një lidhje të thjeshtë («A e mban mend qenin në park?») dhe mbylleni me gëzim." }
          ],
          promptsTitle: "Tre pyetje për sonte",
          prompts: [
            "«Shiko këtë figurë: çfarë po ndodh këtu?»",
            "«Sikur të ishe ti në këtë histori, çfarë do të bëje?»",
            "«Çfarë mund të dojë të thotë kjo fjalë e re?»"
          ],
          antiTitle: "Dy gjëra që mund t'i shmangni",
          antipatterns: [
            { bad: "Ndërprerja për çdo gabim të vogël", fix: "Lëreni fëmijën ta mbarojë fjalinë. Korrigjimi i shpeshtë ia heq dëshirën." },
            { bad: "Zgjatja mbi pesë minuta kur është i lodhur", fix: "Më mirë pesë minuta të gëzuara çdo mbrëmje sesa gjysmë ore me lot." }
          ]
        },
        tr: {
          label: "Türkçe",
          title: "Mutfak masasında beş dakika",
          lead: "Sınav yok, stres yok, masada telefon yok. Çocuğunuz beş dakikalığına hikaye anlatıcısı olur. Bu yöntem evde konuştuğunuz her dilde işe yarar.",
          steps: [
            { num: "01", title: "Telefonu kaldırın, beş dakika huzur", text: "Telefonu göz önünden uzaklaştırın. Göz temasıyla beş gerçek dakika, dağınık yarım saatten çok daha etkilidir." },
            { num: "02", title: "Açık uçlu bir soru sorun", text: "Resim hakkında merakla sorun: «Sence şimdi ne olacak?» veya «Tilki neden böyle bakıyor?»" },
            { num: "03", title: "Önce fikri takdir edin", text: "Hemen düzeltmek yerine önce çocuğun düşüncesini sıcak karşılayın («Ne güzel fark ettin!»)." },
            { num: "04", title: "Cümleyi biraz zenginleştirerek geri verin", text: "«Köpek koşuyor» derse şöyle yanıtlayın: «Evet, küçük köpek çayırda hızla koşuyor!»" },
            { num: "05", title: "Günlük hayatla kısa bir bağ kurun", text: "«Parkta gördüğümüz köpeği hatırlıyor musun?» diye bağlayın ve keyif sürerken bitirin." }
          ],
          promptsTitle: "Bu akşam için üç soru",
          prompts: [
            "«Bu resme bak: Burada neler oluyor?»",
            "«Bu hikayenin içinde sen olsaydın ne yapardın?»",
            "«Sence bu ilginç kelime ne anlama geliyor?»"
          ],
          antiTitle: "Rahatça bırakabileceğiniz iki şey",
          antipatterns: [
            { bad: "Her küçük hatada sözünü kesmek", fix: "Önce cümleyi bitirmesine izin verin. Sürekli düzeltmek okuma sevincini azaltır." },
            { bad: "Yorgunken beş dakikadan fazla zorlamak", fix: "Her akşam beş mutlu dakika, haftada bir zorlu yarım saatten çok daha etkilidir." }
          ]
        },
        pt: {
          label: "Português",
          title: "Cinco minutos à mesa da cozinha",
          lead: "Ler em voz alta e conversar sem testes, sem pressão e sem telemóvel na mesa. Durante cinco minutos a criança conta a história. Funciona em qualquer língua familiar.",
          steps: [
            { num: "01", title: "Telemóvel longe, cinco minutos calmos", text: "Guarde o telemóvel fora de vista. Cinco minutos reais com contacto visual valem mais do que meia hora distraída." },
            { num: "02", title: "Faça uma pergunta aberta", text: "Pergunte com curiosidade: «O que achas que vai acontecer a seguir?» ou «Porque está a raposa assim?»" },
            { num: "03", title: "Acolha primeiro a ideia", text: "Valorize o pensamento da criança («Que boa observação!») antes de corrigir qualquer detalhe." },
            { num: "04", title: "Devolva uma frase um pouco mais rica", text: "Se disser «O cão corre», responda com carinho: «Sim, o cãozinho corre depressa pelo prado!»" },
            { num: "05", title: "Ligue brevemente ao dia a dia", text: "Faça uma ponte simples («Lembras-te do cão no parque?») e termine enquanto está divertido." }
          ],
          promptsTitle: "Três perguntas para hoje à noite",
          prompts: [
            "«Olha para esta imagem: o que está a acontecer?»",
            "«Se estivesses dentro desta história, o que farias?»",
            "«O que poderá significar esta palavra nova?»"
          ],
          antiTitle: "Duas coisas que pode deixar de lado",
          antipatterns: [
            { bad: "Interromper a cada pequeno erro", fix: "Deixe a criança acabar a frase primeiro. Corrigir demais corta o prazer." },
            { bad: "Insistir mais de cinco minutos com cansaço", fix: "Cinco minutos alegres todas as noites valem mais do que meia hora difícil." }
          ]
        },
        bks: {
          label: "B / K / S",
          title: "Pet minuta za kuhinjskim stolom",
          lead: "Čitajte naglas i razgovarajte bez ispitivanja, bez stresa i bez mobitela na stolu. Na pet minuta dijete postaje pripovjedač. Ovo pomaže na svakom porodičnom jeziku.",
          steps: [
            { num: "01", title: "Sklonite mobitel, pet mirnih minuta", text: "Stavite mobitel izvan vidokruga. Pet pravih minuta uz kontakt očima vrijedi više od pola sata uz ometanje." },
            { num: "02", title: "Postavite otvoreno pitanje", text: "Pitajte znatiželjno: «Šta misliš da će se sada dogoditi?» ili «Zašto lisica tako gleda?»" },
            { num: "03", title: "Prvo prihvatite ideju", text: "Pohvalite djetetovu misao («Odlično zapažanje!») umjesto da odmah ispravljate greške." },
            { num: "04", title: "Vratite malo bogatiju rečenicu", text: "Ako kaže «Pas trči», odgovorite toplo: «Da, mali pas brzo trči preko livade!»" },
            { num: "05", title: "Kratko povežite sa svakodnevicom", text: "Napravite malu vezu («Sjećaš li se psa iz parka?») i završite dok je još lijepo." }
          ],
          promptsTitle: "Tri pitanja za večeras",
          prompts: [
            "«Pogledaj ovu sliku: šta se ovdje dešava?»",
            "«Da si ti u ovoj priči, šta bi uradio/uradila?»",
            "«Šta bi mogla značiti ova zanimljiva riječ?»"
          ],
          antiTitle: "Dvije stvari koje mirno možete preskočiti",
          antipatterns: [
            { bad: "Prekidanje kod svake male greške", fix: "Pustite dijete da prvo završi rečenicu. Stalno ispravljanje kvari radost." },
            { bad: "Prisiljavanje duže od pet minuta kad je umorno", fix: "Pet vedrih minuta svake večeri vrijedi više od pola sata napetosti." }
          ]
        }
      },
      stepSvgs: [
        `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="14" width="28" height="44" rx="4" stroke="#76808F" stroke-width="1.2"/><line x1="20" y1="54" x2="60" y2="18" stroke="#A67C37" stroke-width="1.5"/><circle cx="110" cy="36" r="18" stroke="#141D2E" stroke-width="1.3"/><text x="101" y="40" font-family="monospace" font-size="10" fill="#141D2E">5'</text></svg>`,
        `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="18" width="56" height="36" rx="2" stroke="#141D2E" stroke-width="1.2"/><line x1="46" y1="18" x2="46" y2="54" stroke="#B9B3A5" stroke-width="1.1"/><circle cx="116" cy="36" r="17" stroke="#A67C37" stroke-width="1.3"/><text x="111" y="42" font-family="serif" font-size="18" fill="#A67C37">?</text></svg>`,
        `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="52" cy="36" r="16" stroke="#141D2E" stroke-width="1.3"/><path d="M45 36 L50 41 L60 30" stroke="#141D2E" stroke-width="1.5"/><circle cx="108" cy="36" r="16" stroke="#A67C37" stroke-width="1.3"/><path d="M101 39 Q108 45 115 39" stroke="#A67C37" stroke-width="1.4"/></svg>`,
        `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="24" width="44" height="24" rx="2" stroke="#76808F" stroke-width="1.2"/><text x="17" y="39" font-family="monospace" font-size="8.5" fill="#76808F">1 Satz</text><line x1="60" y1="36" x2="78" y2="36" stroke="#A67C37" stroke-width="1.4"/><rect x="84" y="18" width="66" height="36" rx="2" stroke="#141D2E" stroke-width="1.3"/><text x="93" y="39" font-family="monospace" font-size="8.5" fill="#141D2E">+ 2 Wörter</text></svg>`,
        `<svg viewBox="0 0 160 72" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="42" cy="36" r="16" stroke="#141D2E" stroke-width="1.3"/><text x="31" y="39" font-family="monospace" font-size="8" fill="#141D2E">Buch</text><path d="M62 28 Q80 16 98 28" stroke="#A67C37" stroke-width="1.3"/><path d="M98 44 Q80 56 62 44" stroke="#141D2E" stroke-width="1.3"/><circle cx="118" cy="36" r="16" stroke="#A67C37" stroke-width="1.3"/><text x="104" y="39" font-family="monospace" font-size="8" fill="#A67C37">Alltag</text></svg>`
      ],
      relatedActions: [
        { label: "Diese Eltern-Karte als A4-Blatt drucken", sub: "Druckt direkt in der oben gewählten Sprache", type: "print" },
        { label: "Lernbus Basel kennenlernen", sub: "Spielerische Lernbegleitung in Basler Quartieren", type: "external", url: "https://lernbus.ch/" },
        { label: "Selbstorganisiertes Lernen in der 1. Klasse (M-01)", sub: "Warum Kinder in den ersten Jahren Nähe und Struktur brauchen", type: "route", route: "mythen/M-01" }
      ],
      scienceSummary: "Junge Kinder bauen Sprache und Wortschatz am stärksten im lebendigen Hin und Her mit einer vertrauten Person auf. Dialogisches Vorlesen (in der Forschung als PEER/CROWD bekannt) macht das Kind zum aktiven Gesprächspartner und schliesst frühe Sprachlücken in jeder Familiensprache.",
      references: [
        {
          author: "Patricia Kuhl (I-LABS, University of Washington)",
          desc: "Social-Gating-Forschung: Warum junge Gehirne Sprache im direkten Blickkontakt verarbeiten und nicht über Bildschirme.",
          url: "https://ilabs.uw.edu/",
          urlLabel: "ilabs.uw.edu"
        },
        {
          author: "Isabelle Hau (Stanford Accelerator for Learning)",
          desc: "Love to Learn: Warum verlässliche Beziehung und Fürsorge das Fundament für Neugier und frühes Lernen sind.",
          url: "https://www.isabellehau.com/",
          urlLabel: "isabellehau.com"
        },
        {
          author: "Grover Whitehurst & Education Endowment Foundation (NELI)",
          desc: "Metaanalysen zum dialogischen Vorlesen und grosse britische Feldstudien zur frühen mündlichen Sprachförderung.",
          url: "https://educationendowmentfoundation.org.uk/",
          urlLabel: "educationendowmentfoundation.org.uk"
        },
        {
          author: "Leseforum Schweiz",
          desc: "Schweizer Forschungsbeiträge zu Mehrsprachigkeit, Diglossie und früher Leseförderung.",
          url: "https://www.leseforum.ch/",
          urlLabel: "leseforum.ch"
        }
      ]
    }
  },

  /* ---------------- BACKGROUND ESSAY (M-01) ---------------- */
  mythChecks: {
    "M-01": {
      id: "M-01",
      title: "Selbstorganisiertes Lernen in der 1. Klasse",
      subtitle: "Wann offene Formen helfen und wann Kinder zuerst klare Führung brauchen.",
      readTime: "2 Min. Lesezeit",
      reviewDate: "Stand: Dezember 2026 · Einordnung & Forschung",
      verdict: "Selbständigkeit ist ein zentrales Ziel der Volksschule, aber als unbegleitete Einstiegsmethode in der 1. und 2. Klasse vergrössert sie die Unterschiede. Kinder werden nicht selbständig, indem man sie früh allein lässt, sondern über ruhige Führung, echte Erfolgserlebnisse und schrittweise Freigabe ab der 3. und 4. Klasse.",
      camps: [
        {
          title: "Offene Lernformen ab Klasse 1",
          body: "Kritisiert zu Recht den starren Jahrgangstakt. Überfordert aber sechsjährige Kinder ohne starkes familiäres Gerüst und macht Klassenzimmer oft zu laut."
        },
        {
          title: "Reiner Klassenunterricht",
          body: "Schützt Ruhe, Aufmerksamkeit und gemeinsames Sprechen. Kann allein aber vier bis fünf Jahre Leistungsunterschied im selben Zimmer nicht auffangen."
        },
        {
          title: "Beides sauber verbinden",
          body: "Ruhiger Klassenunterricht als Rückgrat, ergänzt durch täglich 30 ruhige Minuten für die Grundlagen in kleinen 1:3-Gruppen mit festen Begleitpersonen."
        }
      ],
      sciencePoints: [
        {
          heading: "1. Sprechen lernt man von selbst, Lesen und Rechnen nicht",
          text: "Die Evolutionspsychologie unterscheidet zwischen biologisch primärem Lernen (Sprechen, freies Spiel) und biologisch sekundärem Lernen (Schrift, Stellenwertsystem, Rechnen). Für letzteres besitzt das Gehirn keine fertigen Module; Kinder brauchen dafür ruhige, klare Anleitung und direktes Feedback."
        },
        {
          heading: "2. Das Ziel nicht mit dem ersten Schritt verwechseln",
          text: "Selbständigkeit ist der Auftrag der Schule, nicht ihre Eintrittsbedingung. Wie beim Schwimmenlernen entsteht Sicherheit zuerst durch verlässliche Führung und das stolze Gefühl, eine Hürde aus eigener Kraft geschafft zu haben."
        },
        {
          heading: "3. Eine Lehrperson allein hat nicht die Bandbreite für 25 Wege",
          text: "Viele Reformen scheitern nicht an der Idee, sondern an der Kapazität. Erst wenn feste Begleitpersonen und gute Vorbereitung im Hintergrund die 30 Minuten fürs Grundlegende abdecken, bleibt der übrige Schultag ruhig und offen für Musik, Handwerk und Kreativität."
        }
      ],
      diagramSvg: `<svg viewBox="0 0 740 150" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;">
        <line x1="0" y1="22" x2="740" y2="22" stroke="#DBD7CC" stroke-width="1"/>
        <circle cx="6" cy="22" r="4" fill="#A67C37"/>
        <circle cx="262" cy="22" r="4" fill="#141D2E"/>
        <circle cx="514" cy="22" r="4" fill="#141D2E"/>

        <text x="0" y="10" font-family="monospace" font-size="10" fill="#A67C37">01 · KIGA BIS 2. KLASSE</text>
        <text x="0" y="48" font-family="serif" font-size="19" fill="#141D2E">Struktur &amp; Wärme</text>
        <text x="0" y="74" font-family="sans-serif" font-size="12.5" fill="#434E61">Ohne Bildschirme fürs Kind.</text>
        <text x="0" y="94" font-family="sans-serif" font-size="12.5" fill="#434E61">Echte Bücher, haptisches Material,</text>
        <text x="0" y="114" font-family="sans-serif" font-size="12.5" fill="#434E61">feste Bezugspersonen.</text>
        <text x="0" y="140" font-family="monospace" font-size="10" fill="#76808F">Isabelle Hau · Patricia Kuhl</text>

        <text x="256" y="10" font-family="monospace" font-size="10" fill="#76808F">02 · 3. BIS 4. KLASSE</text>
        <text x="256" y="48" font-family="serif" font-size="19" fill="#141D2E">Schrittweise Freigabe</text>
        <text x="256" y="74" font-family="sans-serif" font-size="12.5" fill="#434E61">Die Grundlagen sitzen.</text>
        <text x="256" y="94" font-family="sans-serif" font-size="12.5" fill="#434E61">Kurze, ruhige Übungsblöcke,</text>
        <text x="256" y="114" font-family="sans-serif" font-size="12.5" fill="#434E61">kein Deckel nach oben.</text>
        <text x="256" y="140" font-family="monospace" font-size="10" fill="#76808F">Ken Robinson · Mastery</text>

        <text x="508" y="10" font-family="monospace" font-size="10" fill="#76808F">03 · AB 5. KLASSE</text>
        <text x="508" y="48" font-family="serif" font-size="19" fill="#141D2E">Echte Selbständigkeit</text>
        <text x="508" y="74" font-family="sans-serif" font-size="12.5" fill="#434E61">Eigenständige Vertiefung und</text>
        <text x="508" y="94" font-family="sans-serif" font-size="12.5" fill="#434E61">fragender Lernbegleiter mit</text>
        <text x="508" y="114" font-family="sans-serif" font-size="12.5" fill="#434E61">klaren Leitplanken.</text>
        <text x="508" y="140" font-family="monospace" font-size="10" fill="#76808F">Sal Khan · Fragendes Lernen</text>
      </svg>`,
      references: [
        {
          author: "David Geary & Stanislas Dehaene",
          desc: "Biologisch primäres vs. sekundäres Lernen und neuronales Recycling beim Lesen- und Rechnenlernen (How We Learn).",
          url: "https://www.college-de-france.fr/",
          urlLabel: "college-de-france.fr"
        },
        {
          author: "John Sweller, Paul Kirschner & Richard Clark",
          desc: "Cognitive Load Theory: Warum minimal angeleitetes Lernen Anfänger überfordert.",
          url: "https://www.deansforimpact.org/",
          urlLabel: "deansforimpact.org"
        },
        {
          author: "Isabelle Hau (Stanford Accelerator for Learning)",
          desc: "Love to Learn: Relationale Intelligenz und «relationally responsible» Technologie in der frühen Bildung.",
          url: "https://www.isabellehau.com/",
          urlLabel: "isabellehau.com"
        },
        {
          author: "Sir Ken Robinson & Sal Khan",
          desc: "Creative Schools (weg vom Fabrikmodell, Raum für Kreativität) und Brave New Words (2024: Mastery-Lücken schliessen, Lehrpersonen entlasten).",
          url: "https://www.khanacademy.org/",
          urlLabel: "khanacademy.org"
        }
      ],
      relatedIds: ["R-03", "S-01", "E-01"]
    }
  },

  /* ---------------- CATALOG (ALL 30+ PLANNED ENTRIES) ---------------- */
  catalog: [
    { id: "R-03", cat: "rechnen", audience: "lehrpersonen", title: "Zählendes Rechnen ablösen", situation: "Ein Kind zählt bei 8 + 7 noch immer Schritt für Schritt an den Fingern weiter.", grade: "1.–2. Kl.", live: true, route: "karte/R-03" },
    { id: "S-01", cat: "schule", audience: "schulleitungen", title: "Täglich 30 Minuten fürs Grundlegende", situation: "Ruhige Kleingruppen mit festen Begleitpersonen, ohne das Schulzimmer laut zu machen.", grade: "Zyklus 1–2", live: true, route: "karte/S-01" },
    { id: "E-01", cat: "eltern", audience: "eltern", title: "Fünf Minuten am Küchentisch", situation: "Gemeinsam laut lesen und erzählen, ohne Streit. Direkt in 8 Sprachen.", grade: "Kiga–2. Kl.", live: true, route: "karte/E-01" },
    { id: "M-01", cat: "hintergrund", audience: "hintergrund", title: "Selbstorganisiertes Lernen in der 1. Klasse", situation: "Wann offene Formen helfen und wann Kinder zuerst klare Führung brauchen.", grade: "Hintergrund", live: true, route: "mythen/M-01" },

    { id: "L-01", cat: "lesen", audience: "lehrpersonen", title: "Frühscreening ohne Testdruck", situation: "Bereits zu Beginn der 1. Klasse erkennen, wer gezielte Laut- und Sprachstütze braucht.", grade: "Kiga / 1. Kl.", live: false },
    { id: "L-02", cat: "lesen", audience: "lehrpersonen", title: "Buchstaben mit freier Handschrift verankern", situation: "Wenn Kinder b/d oder ei/ie verwechseln und Laute wieder vergessen.", grade: "Kiga–2. Kl.", live: false },
    { id: "L-03", cat: "lesen", audience: "lehrpersonen", title: "Lange deutsche Wörter in Silben zerlegen", situation: "Wenn Kinder vor zusammengesetzten Wörtern sofort abbrechen.", grade: "1.–3. Kl.", live: false },
    { id: "L-04", cat: "lesen", audience: "lehrpersonen", title: "Lautlesetandem in 10 Minuten", situation: "Wenn ein Kind korrekt, aber stockend und ohne Betonung liest.", grade: "1.–4. Kl.", live: false },
    { id: "L-05", cat: "lesen", audience: "lehrpersonen", title: "60-Sekunden-Vorlese-Check am Papierbuch", situation: "Ein klares Bild der Leseflüssigkeit ohne stundenlange Einzeltests.", grade: "1.–4. Kl.", live: false },
    { id: "L-06", cat: "lesen", audience: "lehrpersonen", title: "Persönliche 8-Seiten-Minibücher einsetzen", situation: "Für Kinder, die keine Freude an Fibeltexten finden.", grade: "1.–2. Kl.", live: false },
    { id: "L-07", cat: "lesen", audience: "lehrpersonen", title: "Dialogisches Vorlesen in der Klasse", situation: "Wenn Kinder stumm zuhören, aber selten in ganzen Sätzen sprechen.", grade: "Kiga–2. Kl.", live: false },
    { id: "L-08", cat: "lesen", audience: "lehrpersonen", title: "Brücke von Mundart zu Hochdeutsch", situation: "Wenn Alltagssprache gut klappt, Schulbuch-Wörter aber Hürden sind.", grade: "Kiga–3. Kl.", live: false },
    { id: "L-09", cat: "lesen", audience: "lehrpersonen", title: "Sachtexte in vier Schritten verstehen", situation: "Ab der 3. Klasse flüssig lesen, aber den Inhalt nicht erfassen.", grade: "3.–6. Kl.", live: false },
    { id: "L-10", cat: "lesen", audience: "lehrpersonen", title: "Starke Leserinnen und Leser fordern", situation: "Wenn eine Zweitklässlerin längst ganze Bücher liest und sich langweilt.", grade: "1.–4. Kl.", live: false },
    { id: "L-11", cat: "lesen", audience: "lehrpersonen", title: "Mehrsprachige Kinder im Lesen stärken", situation: "Gezielter Wortschatzaufbau bei anderer Familiensprache.", grade: "Kiga–4. Kl.", live: false },
    { id: "L-12", cat: "lesen", audience: "lehrpersonen", title: "Fragender Schreibbegleiter ab der 5. Klasse", situation: "Wie ältere Kinder KI zum Denken nutzen statt zum Abschreiben.", grade: "5.–6. Kl.", live: false },

    { id: "R-01", cat: "rechnen", audience: "lehrpersonen", title: "10-Minuten-Tisch-Check zum Schulstart", situation: "Früh erkennen, wie ein Kind Mengen erfasst und rechnet.", grade: "Kiga / 1. Kl.", live: false },
    { id: "R-02", cat: "rechnen", audience: "lehrpersonen", title: "Mengen blitzschnell sehen statt zählen", situation: "Wenn ein Kind selbst vier oder sechs Punkte einzeln abzählt.", grade: "Kiga–1. Kl.", live: false },
    { id: "R-04", cat: "rechnen", audience: "lehrpersonen", title: "Zahlendreher abbauen (47 und 74)", situation: "Wenn gesprochene und geschriebene Zahl durcheinandergeraten.", grade: "1.–3. Kl.", live: false },
    { id: "R-05", cat: "rechnen", audience: "lehrpersonen", title: "Das Zahlenstrahl-Brettspiel (0 bis 100)", situation: "Ein einfaches Tischspiel für ein verlässliches Grössen- und Abstandsgefühl.", grade: "Kiga–2. Kl.", live: false },
    { id: "R-06", cat: "rechnen", audience: "lehrpersonen", title: "Sicher über den Zehner rechnen", situation: "Vom konkreten Legen über das Bild zur Rechnung im Kopf.", grade: "1.–2. Kl.", live: false },
    { id: "R-07", cat: "rechnen", audience: "lehrpersonen", title: "Auditives Kopfrechnen im Kreis", situation: "Rechnen im Kopf und über das Ohr statt nur auf dem Bildschirm.", grade: "1.–3. Kl.", live: false },
    { id: "R-08", cat: "rechnen", audience: "lehrpersonen", title: "Einmaleins dauerhaft und angstfrei üben", situation: "Kurzes, gemischtes Wiederholen statt Vergessen über die Ferien.", grade: "2.–4. Kl.", live: false },
    { id: "R-09", cat: "rechnen", audience: "lehrpersonen", title: "Textaufgaben mit Streifen sichtbar machen", situation: "Das Singapur-Streifenmodell als Brücke zu Brüchen und Verhältnissen.", grade: "2.–5. Kl.", live: false },
    { id: "R-10", cat: "rechnen", audience: "lehrpersonen", title: "Messen und Schätzen im Raum", situation: "Wie lang ein Meter und ein Millimeter in der Wirklichkeit sind.", grade: "1.–4. Kl.", live: false },
    { id: "R-11", cat: "rechnen", audience: "lehrpersonen", title: "Textaufgaben-Strukturen erkennen", situation: "Verstehen statt blind nach Signalwörtern raten.", grade: "2.–5. Kl.", live: false },
    { id: "R-12", cat: "rechnen", audience: "lehrpersonen", title: "Erst selbst tüfteln, dann klar ordnen", situation: "Neue Konzepte wie Brüche tiefgehend einführen.", grade: "3.–6. Kl.", live: false },

    { id: "S-02", cat: "schule", audience: "schulleitungen", title: "Freiwillige und Assistenzen wirksam einbinden", situation: "Vier klare Regeln aus der Forschung, damit Hilfe wirklich wirkt.", grade: "Schulweit", live: false },
    { id: "S-03", cat: "schule", audience: "lehrpersonen", title: "Ruhiges Schulzimmer ohne Lärmschutzkopfhörer", situation: "Fünf einfache Übergangs- und Fokusroutinen für den Alltag.", grade: "Zyklus 1–2", live: false },
    { id: "S-04", cat: "schule", audience: "schulleitungen", title: "Gemeinsame Unterrichtsbeobachtung im Team", situation: "Nach japanischem Vorbild: Schüler-Denkwege statt Lehrerbewertung.", grade: "Schulweit", live: false },
    { id: "S-05", cat: "schule", audience: "schulleitungen", title: "Elternabend: Warum Klasse 1 & 2 ohne Bildschirme starten", situation: "Klare, ruhige Antworten auf häufige Elternfragen.", grade: "Zyklus 1", live: false },
    { id: "S-06", cat: "schule", audience: "schulleitungen", title: "Selbstwirksamkeit statt gesenkter Ansprüche", situation: "Wie Kinder Hürden meistern, statt dass man sie einfach weglässt.", grade: "Zyklus 1–2", live: false },

    { id: "E-02", cat: "eltern", audience: "eltern", title: "Zehn Minuten Gespräch ohne Handy", situation: "Warum das flüssige Hin und Her im Alltag so viel bewirkt (8 Sprachen).", grade: "Kiga–3. Kl.", live: false },
    { id: "E-03", cat: "eltern", audience: "eltern", title: "Zahlenstrahl-Würfelspiel am Küchentisch", situation: "Fünf Minuten Spiel ohne Bildschirm für sicheres Zahlengefühl (8 Sprachen).", grade: "Kiga–2. Kl.", live: false },
    { id: "E-04", cat: "eltern", audience: "eltern", title: "Backen, Messen, Einkaufen", situation: "Reale Zahlen, Gewichte und Längen im Familienalltag erleben (8 Sprachen).", grade: "1.–4. Kl.", live: false },

    { id: "M-02", cat: "hintergrund", audience: "hintergrund", title: "Papierbuch oder iPad in der 1. und 2. Klasse?", situation: "Was Hirnforschung und Entwicklungspsychologie zu frühen Bildschirmen zeigen.", grade: "Hintergrund", live: false },
    { id: "M-03", cat: "hintergrund", audience: "hintergrund", title: "Warum Kinder 74 statt 47 schreiben", situation: "Wie die deutsche Zahlensprache das Rechnen erschwert und was hilft.", grade: "Hintergrund", live: false },
    { id: "M-04", cat: "hintergrund", audience: "hintergrund", title: "Was Finnland wirklich stark gemacht hat", situation: "Zeitweise Kleingruppenförderung statt offener Grossraumbüros.", grade: "Hintergrund", live: false }
  ]
};
