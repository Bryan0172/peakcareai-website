// ENTWURF PCAI 03.12.2026 · P1 „Peak Care AI fertigstellen“ (Andreas 03.12.) · Texte für SEO, PR #6
// Bezug: Branch bg-gesamtseite, Head 5dcdaf0. Erläuterung und Zeilennummern: PCAI-HP\P1_TEXTE_2026-12-03.md
// Regeln: kein Preis, keine Garantie, keine Herstellernamen, keine Referenzen, keine Pilotzusage, kein Demo-Knopf.
// BG vor Livegang muttersprachlich prüfen (dot).

// 1) home.offers · neuer Block direkt unter dem Hero
export const offers = {
  de: {
    label: 'KI im Hotelbetrieb',
    h2: 'Zwei konkrete Abläufe für Rezeption und Haus.',
    sub: 'Jeweils mit klarer Grenze, was die Technik tut und was bei Ihrem Team bleibt.',
    items: [
      { id: 'phone', title: 'KI-Telefonassistent für die Rezeption',
        text: 'Für Anrufe, wenn die Rezeption besetzt ist oder niemand abnimmt: Der Assistent nimmt das Gespräch an, hält das Anliegen fest und gibt es an Ihr Team weiter.',
        steps: [
          'Anruf annehmen, wenn die Leitung besetzt ist oder niemand abnimmt',
          'Anliegen, Name und Rückrufnummer erfassen',
          'Zusammenfassung an Ihr Team übergeben; Ihr Team ruft zurück',
        ],
        note: 'Keine automatische Buchungszusage: Buchungen, Preise und Verfügbarkeit bestätigt immer Ihr Team.',
        cta: 'Telefonassistent anfragen' },
      { id: 'robotics', title: 'Hotelrobotik: Bodenreinigung und interne Lieferwege',
        text: 'Ob ein Reinigungs- oder Lieferroboter Ihrem Team Wege abnimmt, entscheidet das Gebäude. Wir prüfen das vor Ort, bevor Sie etwas kaufen.',
        steps: [
          'Eignung vor Ort prüfen: Böden, Aufzüge, Türen, WLAN, Wege',
          'Aufwand und Vollkosten passender Anbieter vergleichen, inklusive Service und Wartung',
          'Nutzen im Pilot messen, mit einem Gerät des Anbieters: Zeit, Unterbrechungen, Rückmeldungen von Team und Gästen',
        ],
        note: 'Das Pilotgerät stellt der Anbieter oder Hersteller; wir organisieren den Pilot und messen. Wir vermitteln passende Geräte und Partner; unsere Vergütung legen wir im Angebot offen. Wartung leistet der Hersteller oder sein Servicepartner, wir koordinieren.',
        cta: 'Eignungsprüfung anfragen' },
    ],
  },
  en: {
    label: 'AI in hotel operations',
    h2: 'Two concrete workflows for the front desk and the house.',
    sub: 'Each with a clear line between what the technology does and what stays with your team.',
    items: [
      { id: 'phone', title: 'AI phone assistant for the front desk',
        text: 'For calls when the line is busy or nobody picks up: the assistant answers, records the request and passes it to your team.',
        steps: [
          'Answer the call when the line is busy or nobody picks up',
          'Record the request, name and callback number',
          'Hand a summary to your team; your team calls back',
        ],
        note: 'No automatic booking confirmation: bookings, rates and availability are always confirmed by your team.',
        cta: 'Enquire about the phone assistant' },
      { id: 'robotics', title: 'Hotel robotics: floor cleaning and internal deliveries',
        text: 'Whether a cleaning or delivery robot saves your team legwork depends on the building. We check that on site before you buy anything.',
        steps: [
          'Check suitability on site: floors, lifts, doors, Wi-Fi, routes',
          'Compare effort and full costs of suitable suppliers, including service and maintenance',
          'Measure the benefit in a pilot with a device provided by the supplier: time, interruptions, staff and guest feedback',
        ],
        note: 'The pilot device is provided by the supplier or manufacturer; we organise the pilot and measure the results. We arrange suitable devices and partners; how we are paid is disclosed in our proposal. Maintenance is provided by the manufacturer or its service partner; we coordinate.',
        cta: 'Request a suitability check' },
    ],
  },
  bg: {
    label: 'ИИ в работата на хотела',
    h2: 'Два конкретни процеса за рецепцията и хотела.',
    sub: 'Всеки с ясна граница кое прави технологията и кое остава при екипа ви.',
    items: [
      { id: 'phone', title: 'ИИ телефонен асистент за рецепцията',
        text: 'За обаждания, когато линията е заета или никой не вдига: асистентът приема разговора, записва въпроса и го предава на екипа ви.',
        steps: [
          'Приема обаждането, когато линията е заета или никой не вдига',
          'Записва въпроса, името и телефона за обратно обаждане',
          'Предава обобщение на екипа ви; екипът ви се обажда обратно',
        ],
        note: 'Без автоматично потвърждаване на резервации: резервациите, цените и наличността винаги се потвърждават от екипа ви.',
        cta: 'Запитване за телефонния асистент' },
      { id: 'robotics', title: 'Роботи в хотела: почистване на подове и вътрешни доставки',
        text: 'Дали робот за почистване или доставки ще спести път на екипа ви, зависи от сградата. Проверяваме това на място, преди да купите каквото и да е.',
        steps: [
          'Проверка на пригодността на място: подове, асансьори, врати, Wi-Fi, маршрути',
          'Сравнение на усилията и пълните разходи при подходящи доставчици, включително сервиз и поддръжка',
          'Измерване на ползата в пилотен проект с устройство на доставчика: време, прекъсвания, обратна връзка от екипа и гостите',
        ],
        note: 'Устройството за пилотния проект се осигурява от доставчика или производителя; ние организираме пилотния проект и измерваме резултатите. Посредничим за подходящи устройства и партньори; възнаграждението си посочваме открито в офертата. Поддръжката се извършва от производителя или негов сервизен партньор; ние координираме.',
        cta: 'Заявете проверка за пригодност' },
    ],
  },
}

// 2) contact.topic · Auswahlfeld „Anliegen“
export const topic = {
  de: { label: 'Ihr Anliegen', options: { telefonassistent: 'KI-Telefonassistent', robotik: 'Hotelrobotik', allgemein: 'Allgemeine Anfrage / Erstgespräch' } },
  en: { label: 'Your enquiry', options: { telefonassistent: 'AI phone assistant', robotik: 'Hotel robotics', allgemein: 'General enquiry / first conversation' } },
  bg: { label: 'Вашето запитване', options: { telefonassistent: 'ИИ телефонен асистент', robotik: 'Роботи в хотела', allgemein: 'Общо запитване / първи разговор' } },
}

// 3) services.items · DEUTSCHE Überschriften (nur de.js). Subtitle unverändert außer robotics.
//    Dieselben Titel ohne Buchstaben bitte auch in de.js footer.links.services (Z. 21–26) und mit Buchstaben in home.services.items (Z. 132–136).
export const servicesDe = [
  { id: 'operations-assessment',    title: 'A. Analyse von Hotelbetrieb und KI',            subtitle: 'Der strukturierte Einstieg in jede KI-Arbeit' },
  { id: 'guest-communication',      title: 'B. Gästekommunikation und KI-Concierge',        subtitle: 'Praktische KI-Unterstützung für die wiederkehrenden Gespräche' },
  { id: 'workflow-automation',      title: 'C. Automatisierung interner Abläufe',           subtitle: 'Dort, wo der operative Druck wirklich sitzt' },
  { id: 'governance',               title: 'D. KI-Regeln und Verantwortung im Hotel',       subtitle: 'Die Schutzschicht für alles darüber' },
  { id: 'team-enablement',          title: 'E. KI-Kompetenz und Einführung im Team',        subtitle: 'Damit Ihr Team mit KI arbeitet, nicht um sie herum.' },
  { id: 'ai-offer-assistant',       title: 'F. KI-Angebotsassistent für Hotels',            subtitle: 'Schnellere, konsistentere Angebote und Gästeantworten' },
  { id: 'ai-call-intake-assistant', title: 'G. KI-Assistent für Anrufe und Anfragen',       subtitle: 'Strukturierte Erfassung von Gästeanfragen und Servicewünschen' },
  { id: 'geo-audit',                title: 'H. KI-Sichtbarkeits-Audit (GEO)',               subtitle: 'Verstehen, wie KI-Systeme Ihre Marke wahrnehmen und beschreiben' },
  { id: 'robotics',                 title: 'I. Robotik in Betrieb, Housekeeping und Haustechnik', subtitle: 'Roboter, die in Ihrem Haus wirklich funktionieren, passend ausgewählt und vermittelt' },
]

// 4) BG-Begriffsliste für bg.js · exakter Alttext, Groß/Kleinschreibung beachten, Reihenfolge einhalten.
//    hits = erwartete Treffer in bg.js @5dcdaf0.
export const bgReplace = [
  { alt: 'собствени резервации',                      neu: 'директни резервации',                       hits: 4 },
  { alt: 'изпуска собствените си резервации',         neu: 'изпуска директни резервации',               hits: 1 },
  { alt: 'ИИ грамотност и въвеждане в екипа',         neu: 'Грамотност в областта на ИИ и въвеждане в екипа', hits: 3 },
  { alt: 'ИИ грамотност, практическо обучение',       neu: 'Грамотност в областта на ИИ, практическо обучение', hits: 1 },
  { alt: 'Основи на ИИ грамотността',                 neu: 'Основи на грамотността в областта на ИИ',   hits: 1 },
  { alt: 'Shadow AI: вече се случва',                 neu: 'Скрит ИИ (Shadow AI): вече се случва',      hits: 1 },
  { alt: 'Това е т.нар. Shadow AI („скрит ИИ“).',     neu: 'Това е т.нар. скрит ИИ (Shadow AI).',       hits: 1 },
  { alt: 'Shadow AI не е бъдещ риск. Той',            neu: 'Скритият ИИ не е бъдещ риск. Той',          hits: 1 },
  { alt: 'Как подхождаме към Shadow AI',              neu: 'Как подхождаме към скрития ИИ',             hits: 1 },
  { alt: 'срещу Shadow AI',                           neu: 'срещу скрития ИИ',                          hits: 2 },
  { alt: 'Shadow AI: какво служителите',              neu: 'Скрит ИИ: какво служителите',               hits: 1 },
  { alt: 'създава Shadow AI, заобиколни',             neu: 'създава скрит ИИ, заобиколни',              hits: 1 },
  { alt: 'Осведоменост за Shadow AI',                 neu: 'Осведоменост за скрития ИИ',                hits: 1 },
]

// 5) Robotik Variante B + Pilotgerät (Dispatcher 03.12.: Pilotgerät stellt Anbieter/Hersteller, wir organisieren und messen)
//    services.items[robotics] und FAQ. Jeweils nur den Alttext-Ausschnitt ersetzen. Datei:Zeile @5dcdaf0.
export const roboticsB = {
  de: { // de.js:336, 337, 341, 342, 388
    subtitle: { alt: 'Roboter, die in Ihrem Haus wirklich funktionieren, herstellerneutral ausgewählt', neu: 'Roboter, die in Ihrem Haus wirklich funktionieren, passend ausgewählt und vermittelt' },
    description: { alt: 'Das prüfen wir zuerst, vergleichen Anbieter unabhängig, begleiten einen Pilot mit Messung und weisen Ihr Team ein.', neu: 'Das prüfen wir zuerst, vergleichen passende Anbieter, organisieren einen Pilot mit Messung und weisen Ihr Team ein. Das Pilotgerät stellt der Anbieter oder Hersteller, nicht wir. Wir vermitteln passende Geräte und Partner; unsere Vergütung legen wir im Angebot offen.' },
    deliverable2: { alt: 'Herstellerneutraler Anbietervergleich inklusive Service- und Wartungsbedingungen', neu: 'Vergleich passender Anbieter inklusive Service- und Wartungsbedingungen' },
    deliverable3: { alt: 'Pilot mit Ausgangswoche und gemessenem Ergebnis:', neu: 'Pilot mit Gerät des Anbieters, Ausgangswoche und gemessenem Ergebnis:' },
    faq: { alt: 'dann ein Pilot mit Messung, nie als Standardempfehlung.', neu: 'dann ein Pilot mit Messung, für den der Anbieter oder Hersteller das Gerät stellt; nie als Standardempfehlung.' },
  },
  en: { // en.js:336, 337, 341, 342, 388
    subtitle: { alt: 'Robots that actually work in your building, chosen without a vendor agenda', neu: 'Robots that actually work in your building, matched to it and arranged through us' },
    description: { alt: 'We check that first, compare suppliers independently, run a measured pilot and train your team.', neu: 'We check that first, compare suitable suppliers, organise a measured pilot and train your team. The pilot device is provided by the supplier or manufacturer, not by us. We arrange suitable devices and partners; how we are paid is disclosed in our proposal.' },
    deliverable2: { alt: 'Independent supplier comparison, including service and maintenance terms', neu: 'Comparison of suitable suppliers, including service and maintenance terms' },
    deliverable3: { alt: 'Pilot with a baseline week and measured results:', neu: 'Pilot with a device provided by the supplier, a baseline week and measured results:' },
    faq: { alt: 'then a measured pilot, never as a default recommendation.', neu: 'then a measured pilot with a device provided by the supplier or manufacturer, never as a default recommendation.' },
  },
  bg: { // bg.js:339, 340, 344, 345, 391
    subtitle: { alt: 'Роботи, които наистина работят във вашата сграда, избрани независимо от производителите', neu: 'Роботи, които наистина работят във вашата сграда, подбрани за нея и осигурени с наше посредничество' },
    description: { alt: 'Първо проверяваме това, сравняваме доставчиците независимо, придружаваме пилотен проект с измерване и обучаваме екипа ви.', neu: 'Първо проверяваме това, сравняваме подходящи доставчици, организираме пилотен проект с измерване и обучаваме екипа ви. Устройството за пилотния проект се осигурява от доставчика или производителя, не от нас. Посредничим за подходящи устройства и партньори; възнаграждението си посочваме открито в офертата.' },
    deliverable2: { alt: 'Независимо сравнение на доставчиците, включително условията за сервиз и поддръжка', neu: 'Сравнение на подходящи доставчици, включително условията за сервиз и поддръжка' },
    deliverable3: { alt: 'Пилотен проект с изходна седмица и измерен резултат:', neu: 'Пилотен проект с устройство на доставчика, изходна седмица и измерен резултат:' },
    faq: { alt: 'после пилотен проект с измерване, никога като препоръка по подразбиране.', neu: 'после пилотен проект с измерване, за който устройството се осигурява от доставчика или производителя; никога като препоръка по подразбиране.' },
  },
}