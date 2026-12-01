// Thema Geschichte. ENTWURF: Alle Fakten müssen vor dem Feldtest fachlich geprüft werden.
window.WW_CONTENT = window.WW_CONTENT || { topics: [], series: [], bits: [] };
(function (c) {
  c.topics.push({ id: 'geschichte', label: 'Geschichte', color: '#a35a00', bg: '#fbeedd', icon: 'M3 8l7-4 7 4M4 8h12M5.5 8v7M8.5 8v7M11.5 8v7M14.5 8v7M3 16h14' });
  c.series.push(
    { id: 'rom', topic: 'geschichte', title: 'Alltag im alten Rom' },
    { id: 'versehen', topic: 'geschichte', title: 'Erfindungen aus Versehen' }
  );
  c.bits.push(
    {
      id: 'rom-1', series: 'rom', part: 1,
      q: 'Wofür sammelten die alten Römer Urin?',
      kern: 'Zum Waschen: Urin enthält Ammoniak, das Fett löst. Wäschereien reinigten damit Wolle und Kleidung.',
      text: [
        'Im alten Rom standen an Straßen Gefäße, in die Passanten urinieren konnten. Der Inhalt war begehrt.',
        'Wäschereien, sogenannte Walkereien, nutzten den Urin zum Reinigen von Wolle und Kleidung. Beim Stehen bildet sich daraus Ammoniak, und das löst Fett und Schmutz. Arbeiter traten die Stoffe in Bottichen mit der Mischung.',
        'Kaiser Vespasian soll sogar eine Steuer auf Urin erhoben haben. Auf Kritik daran soll er geantwortet haben, Geld stinke nicht. Daraus wurde der Spruch „pecunia non olet“.'
      ],
      quiz: { q: 'Was machte Urin für Wäschereien nützlich?', a: ['Er färbte Stoffe gelb', 'Er enthält Ammoniak, das Fett löst', 'Er machte Wolle wasserdicht'], correct: 1, why: 'Aus Urin bildet sich Ammoniak. Es löst Fett und Schmutz aus Wolle und Kleidung.' }
    },
    {
      id: 'rom-2', series: 'rom', part: 2,
      q: 'Was war das Lieblingsgewürz der Römer?',
      kern: 'Garum: eine Soße aus vergorenem Fisch und Salz, die an viele Speisen kam.',
      text: [
        'Die Römer würzten viele Gerichte mit Garum. Das war eine Soße aus Fisch, meist mit Innereien, die mit viel Salz wochenlang in der Sonne vergoren wurde.',
        'Die klare Flüssigkeit, die dabei entstand, war salzig und sehr würzig. Garum kam an Fleisch, Gemüse und sogar an manche süße Speisen.',
        'Garum wurde in großen Anlagen am Mittelmeer hergestellt und in Amphoren durch das ganze Reich gehandelt. Es gab einfache Sorten und teure Spitzenqualität.'
      ],
      quiz: { q: 'Woraus wurde Garum hergestellt?', a: ['Aus vergorenem Fisch und Salz', 'Aus Oliven und Honig', 'Aus Trauben und Essig'], correct: 0, why: 'Garum entstand, wenn Fisch mit viel Salz wochenlang vergor. Die Flüssigkeit diente als Würzsoße.' }
    },
    {
      id: 'rom-3', series: 'rom', part: 3,
      q: 'Wie wohnten die meisten Menschen im alten Rom?',
      kern: 'In mehrstöckigen Mietshäusern, den Insulae. Oben war es billiger und gefährlicher.',
      text: [
        'Die meisten Bewohner Roms lebten nicht in Villen, sondern in Mietshäusern mit mehreren Stockwerken. Man nannte sie Insulae.',
        'Im Erdgeschoss lagen oft Läden und Werkstätten. Darüber folgten Wohnungen, die nach oben hin kleiner und billiger wurden. Wasser und Toiletten gab es in den oberen Stockwerken meist nicht.',
        'Die Häuser waren eng gebaut und brannten leicht. Kaiser Augustus begrenzte deshalb ihre Höhe auf rund 20 Meter.'
      ],
      quiz: { q: 'Welche Wohnungen in einer Insula waren am billigsten?', a: ['Die im Erdgeschoss', 'Die ganz oben', 'Alle kosteten gleich viel'], correct: 1, why: 'Oben gab es meist kein Wasser, und bei Feuer kam man schwer hinaus. Deshalb waren diese Wohnungen am billigsten.' }
    },
    {
      id: 'rom-4', series: 'rom', part: 4,
      q: 'Gab es im alten Rom schon Fast Food?',
      kern: 'Ja: In Imbissstuben, den Thermopolien, kaufte man warmes Essen an der Theke.',
      text: [
        'Viele Römer hatten zu Hause keine eigene Küche. Kochen über offenem Feuer war in den engen Mietshäusern gefährlich.',
        'Deshalb aßen viele unterwegs. In Imbissstuben, den Thermopolien, gab es warmes Essen und Getränke an einer gemauerten Theke. In die Theke waren Gefäße eingelassen, aus denen serviert wurde.',
        'In Pompeji wurden zahlreiche solcher Imbisse ausgegraben, manche mit bunten Wandbildern, die zeigen, was es zu essen gab.'
      ],
      quiz: { q: 'Warum aßen viele Römer unterwegs?', a: ['Weil Essen zu Hause verboten war', 'Viele hatten keine eigene Küche', 'Weil Imbisse kostenlos waren'], correct: 1, why: 'In den engen Mietshäusern war Kochen über Feuer gefährlich, viele Wohnungen hatten keine Küche.' }
    },
    {
      id: 'rom-5', series: 'rom', part: 5,
      q: 'Warum hält römischer Beton bis heute?',
      kern: 'Kleine Kalkbrocken im Beton können Risse mit Wasser wieder schließen.',
      text: [
        'Viele römische Bauwerke aus Beton stehen seit fast 2000 Jahren, etwa die Kuppel des Pantheons in Rom.',
        'Forschende haben im römischen Beton kleine weiße Kalkbrocken gefunden. Lange hielt man sie für Fehler beim Mischen. Heute geht man davon aus, dass sie entstanden, weil die Römer gebrannten Kalk heiß untergemischt haben.',
        'Wenn Wasser in einen Riss dringt, löst es Kalk aus diesen Brocken. Der Kalk lagert sich im Riss wieder ab und verschließt ihn. Der Beton kann sich so teilweise selbst reparieren.'
      ],
      quiz: { q: 'Was hilft römischem Beton, Risse zu schließen?', a: ['Eingemischte Kalkbrocken', 'Eine Schicht aus Wachs', 'Regelmäßiges Ölen'], correct: 0, why: 'Dringt Wasser in einen Riss, löst es Kalk aus den Brocken. Der Kalk lagert sich ab und verschließt den Riss.' }
    },
    {
      id: 'versehen-1', series: 'versehen', part: 1,
      q: 'Wie wurde Penicillin entdeckt?',
      kern: 'Durch einen Schimmelpilz auf einer vergessenen Bakterienschale, 1928 bei Alexander Fleming.',
      text: [
        'Der Bakteriologe Alexander Fleming kam 1928 aus dem Urlaub in sein Labor zurück. Auf einer Schale mit Bakterien hatte sich ein Schimmelpilz ausgebreitet.',
        'Fleming fiel auf, dass rund um den Schimmel keine Bakterien wuchsen. Der Pilz gab offenbar einen Stoff ab, der sie abtötete. Er nannte ihn Penicillin.',
        'Erst gut zehn Jahre später gelang es anderen Forschenden, Penicillin in größeren Mengen herzustellen. Seitdem hat es unzählige Leben gerettet.'
      ],
      quiz: { q: 'Was bemerkte Fleming auf der Schale?', a: ['Die Bakterien leuchteten', 'Um den Schimmel wuchsen keine Bakterien', 'Der Schimmel war blau gefärbt'], correct: 1, why: 'Rund um den Schimmelpilz blieben die Bakterien aus. Der Pilz gab einen Stoff ab, der sie abtötete.' }
    },
    {
      id: 'versehen-2', series: 'versehen', part: 2,
      q: 'Wie kam die Mikrowelle in die Küche?',
      kern: 'Ein Ingenieur bemerkte, dass Radartechnik Essen erwärmt. Laut der bekannten Geschichte schmolz ihm ein Schokoriegel in der Tasche.',
      text: [
        'Percy Spencer arbeitete in den 1940er Jahren an Bauteilen für Radargeräte, sogenannten Magnetrons. Sie erzeugen Mikrowellen.',
        'Der bekannten Geschichte nach schmolz ihm dabei ein Schokoriegel in der Hosentasche. Spencer probierte es mit weiteren Lebensmitteln aus, etwa mit Maiskörnern, die zu Popcorn aufplatzten.',
        'Seine Firma meldete die Idee zum Patent an. Die ersten Mikrowellenherde waren fast so groß wie ein Kühlschrank und standen in Restaurants, bevor kleinere Geräte in die Haushalte kamen.'
      ],
      quiz: { q: 'An welchem Gerät arbeitete Spencer?', a: ['An Radarbauteilen', 'An Kühlschränken', 'An Telefonen'], correct: 0, why: 'Er arbeitete an Magnetrons für Radargeräte. Diese erzeugen Mikrowellen, die Essen erwärmen.' }
    },
    {
      id: 'versehen-3', series: 'versehen', part: 3,
      q: 'Wie entstanden die gelben Haftnotizen?',
      kern: 'Aus einem Kleber, der zu schwach war. Jahre später fand ein Kollege die passende Verwendung.',
      text: [
        'Der Chemiker Spencer Silver wollte Ende der 1960er Jahre einen besonders starken Kleber entwickeln. Heraus kam das Gegenteil: ein Kleber, der nur leicht haftete und sich rückstandslos lösen ließ.',
        'Jahrelang wusste niemand, wofür er gut sein sollte. Dann ärgerte sich sein Kollege Art Fry darüber, dass ihm beim Singen im Chor die Lesezeichen aus dem Liederbuch fielen.',
        'Fry bestrich Papierstreifen mit dem schwachen Kleber. Daraus wurden die Haftnotizen, die heute an vielen Bildschirmen kleben.'
      ],
      quiz: { q: 'Was war am Kleber von Spencer Silver besonders?', a: ['Er war extrem stark', 'Er haftete nur leicht und ließ sich lösen', 'Er klebte nur unter Wasser'], correct: 1, why: 'Er haftete schwach und ließ sich rückstandslos lösen. Genau das machte ihn für Haftnotizen ideal.' }
    },
    {
      id: 'versehen-4', series: 'versehen', part: 4,
      q: 'Warum wurde Sekundenkleber erst abgelehnt?',
      kern: 'Er klebte zu gut. Im Krieg suchte man durchsichtigen Kunststoff, nicht etwas, das an allem haftet.',
      text: [
        'Im Zweiten Weltkrieg suchte der Chemiker Harry Coover nach einem klaren Kunststoff für Zielfernrohre. Dabei stieß er auf einen Stoff, der an allem sofort festklebte.',
        'Für Zielfernrohre war das unbrauchbar, also legte er die Entdeckung beiseite.',
        'Einige Jahre später traf er erneut auf denselben Stoff und erkannte, wie nützlich ein Kleber ist, der ohne Hitze und Druck in Sekunden fest wird. Daraus wurde der Sekundenkleber.'
      ],
      quiz: { q: 'Was suchte Coover eigentlich?', a: ['Einen Kleber für Schuhe', 'Klaren Kunststoff für Zielfernrohre', 'Ein neues Medikament'], correct: 1, why: 'Er suchte klaren Kunststoff für Zielfernrohre. Der Stoff klebte dafür viel zu stark.' }
    },
    {
      id: 'versehen-5', series: 'versehen', part: 5,
      q: 'Wie half ein falsches Bauteil beim Herzschrittmacher?',
      kern: 'Ein Ingenieur baute versehentlich den falschen Widerstand ein, und die Schaltung pulsierte wie ein Herzschlag.',
      text: [
        'Der Ingenieur Wilson Greatbatch baute in den 1950er Jahren ein Gerät, das Herztöne aufzeichnen sollte.',
        'Dabei griff er versehentlich zu einem Widerstand mit dem falschen Wert. Statt aufzuzeichnen, gab die Schaltung regelmäßige elektrische Impulse ab, ganz ähnlich wie ein Herzschlag.',
        'Greatbatch erkannte, dass genau so ein Gerät einem kranken Herzen den Takt vorgeben könnte. Er entwickelte daraus einen Herzschrittmacher, der im Körper getragen werden kann.'
      ],
      quiz: { q: 'Was passierte durch den falschen Widerstand?', a: ['Die Schaltung brannte durch', 'Sie gab Impulse wie ein Herzschlag ab', 'Sie spielte Musik ab'], correct: 1, why: 'Die Schaltung erzeugte regelmäßige Impulse. Greatbatch erkannte darin die Idee für einen Herzschrittmacher.' }
    }
  );
})(window.WW_CONTENT);
