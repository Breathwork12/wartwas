// Thema Weltall & Technik. ENTWURF: Alle Fakten müssen vor dem Feldtest fachlich geprüft werden.
window.WW_CONTENT = window.WW_CONTENT || { topics: [], series: [], bits: [] };
(function (c) {
  c.topics.push({ id: 'weltall', label: 'Weltall & Technik', color: '#3b4f9a', bg: '#e6e9f6', icon: 'M14 3.5a7 7 0 1 0 3.5 12A6 6 0 0 1 14 3.5z' });
  c.series.push(
    { id: 'mond', topic: 'weltall', title: 'Unser Mond' },
    { id: 'licht', topic: 'weltall', title: 'Licht und Zeit' }
  );
  c.bits.push(
    {
      id: 'mond-1', series: 'mond', part: 1,
      q: 'Warum sehen wir vom Mond immer dieselbe Seite?',
      kern: 'Der Mond dreht sich in genau der Zeit einmal um sich selbst, in der er die Erde umrundet.',
      text: [
        'Egal, wann du zum Mond schaust: Du siehst immer dasselbe Gesicht. Das heißt nicht, dass er sich nicht dreht.',
        'Der Mond dreht sich sehr wohl um sich selbst. Eine Drehung dauert aber genauso lang wie eine Runde um die Erde, etwa 27 Tage. Deshalb zeigt immer dieselbe Seite zu uns.',
        'Das nennt man gebundene Rotation. Die Anziehungskraft der Erde hat die Drehung des Mondes über lange Zeit so abgebremst, dass beide Zeiten jetzt gleich sind.'
      ],
      quiz: { q: 'Dreht sich der Mond um sich selbst?', a: ['Nein, gar nicht', 'Ja, einmal pro Erdumrundung', 'Ja, einmal pro Tag'], correct: 1, why: 'Eine Drehung dauert so lange wie eine Runde um die Erde. Deshalb sehen wir immer dieselbe Seite.' }
    },
    {
      id: 'mond-2', series: 'mond', part: 2,
      q: 'Entfernt sich der Mond von der Erde?',
      kern: 'Ja, um knapp 4 Zentimeter pro Jahr. Gemessen wird das mit Laserstrahlen und Spiegeln auf dem Mond.',
      text: [
        'Der Mond entfernt sich jedes Jahr ein kleines Stück von der Erde, um knapp 4 Zentimeter. Das ist etwa so schnell, wie Fingernägel wachsen.',
        'Gemessen wird das ziemlich direkt: Astronauten haben bei Mondlandungen Spiegel auf dem Mond aufgestellt. Von der Erde aus schicken Observatorien Laserstrahlen hin und messen, wie lange das Licht zurück braucht.',
        'Ursache sind die Gezeiten. Sie bremsen die Drehung der Erde etwas ab, und dabei wird der Mond ganz langsam auf eine weitere Bahn geschoben.'
      ],
      quiz: { q: 'Wie wird die Entfernung zum Mond genau gemessen?', a: ['Mit Laserstrahlen und Spiegeln', 'Mit einem sehr langen Maßband', 'Mit Funkgeräten der Astronauten'], correct: 0, why: 'Laserstrahlen werden von Spiegeln auf dem Mond zurückgeworfen. Aus der Laufzeit ergibt sich die Entfernung.' }
    },
    {
      id: 'mond-3', series: 'mond', part: 3,
      q: 'Wie ist der Mond entstanden?',
      kern: 'Wahrscheinlich bei einem Zusammenstoß: Ein Himmelskörper traf die junge Erde, aus den Trümmern formte sich der Mond.',
      text: [
        'Die heute verbreitetste Erklärung ist ein gewaltiger Zusammenstoß. Vor etwa 4,5 Milliarden Jahren soll ein Himmelskörper, etwa so groß wie der Mars, die junge Erde getroffen haben.',
        'Dabei wurde viel Material ins All geschleudert. Es sammelte sich in einer Umlaufbahn um die Erde und ballte sich mit der Zeit zum Mond zusammen.',
        'Für diese Idee spricht unter anderem, dass Mondgestein in seiner Zusammensetzung dem Gestein der Erde sehr ähnlich ist. Ganz geklärt sind die Details aber noch nicht.'
      ],
      quiz: { q: 'Was spricht für die Zusammenstoß-Theorie?', a: ['Der Mond ist aus Eis', 'Mondgestein ähnelt dem Gestein der Erde', 'Der Mond ist älter als die Erde'], correct: 1, why: 'Mondgestein ist dem Erdgestein sehr ähnlich. Das passt dazu, dass der Mond aus Trümmern der jungen Erde entstand.' }
    },
    {
      id: 'mond-4', series: 'mond', part: 4,
      q: 'Wie macht der Mond Ebbe und Flut?',
      kern: 'Seine Anziehungskraft zieht das Wasser der Meere zu zwei Wasserbergen, unter denen sich die Erde wegdreht.',
      text: [
        'Der Mond zieht mit seiner Schwerkraft an allem auf der Erde, auch an den Meeren. Auf der Seite, die dem Mond zugewandt ist, entsteht dadurch ein Wasserberg.',
        'Auch auf der gegenüberliegenden Seite der Erde bildet sich ein Wasserberg, weil die Anziehung dort schwächer ist als im Erdinneren.',
        'Die Erde dreht sich unter diesen beiden Bergen hindurch. Deshalb gibt es an den meisten Küsten etwa zweimal am Tag Flut und zweimal Ebbe.'
      ],
      quiz: { q: 'Wie oft am Tag ist an den meisten Küsten Flut?', a: ['Einmal', 'Etwa zweimal', 'Viermal'], correct: 1, why: 'Es gibt zwei Wasserberge, unter denen sich die Erde wegdreht. Daraus ergeben sich etwa zwei Fluten am Tag.' }
    },
    {
      id: 'mond-5', series: 'mond', part: 5,
      q: 'Warum wirkt der Mond am Horizont so riesig?',
      kern: 'Das ist eine Täuschung unseres Gehirns. Auf einem Foto ist er am Horizont nicht größer als hoch am Himmel.',
      text: [
        'Ein aufgehender Vollmond wirkt oft riesig. Hoch am Himmel erscheint er später viel kleiner.',
        'Tatsächlich ist der Mond in beiden Fällen gleich groß zu sehen. Misst man ihn auf Fotos nach, ist er am Horizont nicht größer.',
        'Die Ursache ist eine Wahrnehmungstäuschung, die Mondtäuschung. Wie genau das Gehirn sie erzeugt, ist noch nicht vollständig geklärt. Eine Erklärung ist, dass Häuser und Bäume am Horizont den Mond im Vergleich größer wirken lassen.'
      ],
      quiz: { q: 'Ist der Mond am Horizont wirklich größer?', a: ['Ja, er ist dann näher', 'Nein, es ist eine Täuschung', 'Ja, wegen der Luft'], correct: 1, why: 'Auf Fotos ist er gleich groß. Unser Gehirn lässt ihn am Horizont größer wirken.' }
    },
    {
      id: 'licht-1', series: 'licht', part: 1,
      q: 'Wie alt ist das Sonnenlicht, das dich trifft?',
      kern: 'Etwa 8 Minuten. So lange braucht das Licht für den Weg von der Sonne zur Erde.',
      text: [
        'Licht ist unvorstellbar schnell: knapp 300.000 Kilometer pro Sekunde. Trotzdem braucht es eine Weile von der Sonne bis zu uns.',
        'Die Sonne ist rund 150 Millionen Kilometer entfernt. Für diese Strecke braucht das Licht etwa 8 Minuten und 20 Sekunden.',
        'Wenn du in die Sonne blinzelst, siehst du sie also so, wie sie vor gut 8 Minuten war. Beim Licht ferner Sterne sind es oft Jahrhunderte oder Jahrtausende.'
      ],
      quiz: { q: 'Wie lange braucht Sonnenlicht zur Erde?', a: ['Etwa 8 Sekunden', 'Etwa 8 Minuten', 'Etwa 8 Stunden'], correct: 1, why: 'Bei rund 150 Millionen Kilometern Entfernung braucht das Licht etwa 8 Minuten und 20 Sekunden.' }
    },
    {
      id: 'licht-2', series: 'licht', part: 2,
      q: 'Warum ist der Himmel blau?',
      kern: 'Die Luft streut blaues Licht viel stärker als rotes. Deshalb kommt Blau aus allen Richtungen.',
      text: [
        'Sonnenlicht sieht weiß aus, enthält aber alle Farben. Auf dem Weg durch die Lufthülle trifft es auf winzige Gasteilchen.',
        'Diese Teilchen lenken kurzwelliges, blaues Licht viel stärker ab als langwelliges, rotes. Das blaue Licht wird dadurch kreuz und quer über den Himmel verteilt und erreicht uns aus allen Richtungen.',
        'Bei Sonnenauf- und -untergang ist der Weg durch die Luft besonders lang. Dann ist das meiste Blau schon herausgestreut, und rötliches Licht bleibt übrig.'
      ],
      quiz: { q: 'Warum ist der Himmel am Abend oft rot?', a: ['Die Sonne wird kälter', 'Der Lichtweg durch die Luft ist länger', 'Wolken färben sich rot'], correct: 1, why: 'Bei tiefer Sonne ist der Weg durch die Luft lang. Das Blau wird vorher herausgestreut, Rot bleibt übrig.' }
    },
    {
      id: 'licht-3', series: 'licht', part: 3,
      q: 'Warum braucht dein Navi die Relativitätstheorie?',
      kern: 'Die Uhren in GPS-Satelliten gehen schneller als auf der Erde. Ohne Korrektur läge das Navi bald kilometerweit daneben.',
      text: [
        'Dein Handy bestimmt seinen Ort, indem es Signale von mehreren Satelliten empfängt und deren Laufzeit misst. Dafür müssen die Uhren extrem genau gehen.',
        'Nach Einsteins Theorien gehen die Uhren der Satelliten aber anders als auf der Erde: Durch die schwächere Schwerkraft in der Höhe laufen sie schneller, durch ihre hohe Geschwindigkeit etwas langsamer. Unterm Strich sind sie pro Tag etwa 38 Millionstelsekunden voraus.',
        'Das klingt winzig. Ohne Korrektur würde sich der Fehler aber jeden Tag auf rund zehn Kilometer summieren.'
      ],
      quiz: { q: 'Was passiert ohne Relativitätskorrektur beim GPS?', a: ['Nichts', 'Der Ort wird täglich kilometerweit falscher', 'Das Signal fällt sofort aus'], correct: 1, why: 'Die Satellitenuhren laufen etwa 38 Millionstelsekunden pro Tag vor. Das summiert sich auf rund zehn Kilometer Fehler pro Tag.' }
    },
    {
      id: 'licht-4', series: 'licht', part: 4,
      q: 'Warum ist der Nachthimmel dunkel?',
      kern: 'Weil das Universum ein Alter hat: Das Licht vieler weit entfernter Sterne ist noch gar nicht bei uns angekommen.',
      text: [
        'Die Frage klingt einfach, beschäftigte aber Astronomen lange. Wenn es unendlich viele Sterne gäbe, müsste in jeder Blickrichtung irgendwann ein Stern liegen. Der Himmel wäre dann überall hell.',
        'Die Lösung: Das Universum ist nicht unendlich alt. Licht von sehr weit entfernten Sternen und Galaxien hatte noch nicht genug Zeit, um uns zu erreichen.',
        'Dazu kommt, dass sich das Universum ausdehnt. Das Licht ferner Galaxien wird dadurch gestreckt und schwächer, viel davon liegt gar nicht mehr im sichtbaren Bereich.'
      ],
      quiz: { q: 'Was ist ein Grund für den dunklen Nachthimmel?', a: ['Die Sterne gehen nachts aus', 'Das Universum hat ein begrenztes Alter', 'Der Mond verdeckt das Licht'], correct: 1, why: 'Weil das Universum ein Alter hat, ist das Licht vieler ferner Sterne noch nicht bei uns angekommen.' }
    },
    {
      id: 'licht-5', series: 'licht', part: 5,
      q: 'Warum funkeln Sterne, Planeten aber kaum?',
      kern: 'Unruhige Luft lenkt das Licht ab. Sterne sind winzige Punkte und flackern, Planeten kleine Scheiben, die ruhiger wirken.',
      text: [
        'Sterne funkeln, weil ihr Licht durch unsere unruhige Lufthülle muss. Warme und kalte Luftschichten lenken das Licht ständig ein wenig ab.',
        'Sterne sind so weit entfernt, dass sie für uns nur winzige Lichtpunkte sind. Schon kleine Ablenkungen lassen sie flackern und die Helligkeit springen.',
        'Planeten sind viel näher und erscheinen als winzige Scheiben. Das Flackern der einzelnen Punkte dieser Scheibe gleicht sich aus. Deshalb leuchten Planeten meist ruhiger.'
      ],
      quiz: { q: 'Woran kann man einen Planeten am Himmel oft erkennen?', a: ['Er funkelt besonders stark', 'Er leuchtet ruhiger als Sterne', 'Er ist immer rot'], correct: 1, why: 'Planeten erscheinen als winzige Scheiben. Das Flackern gleicht sich aus, sie leuchten ruhiger.' }
    }
  );
})(window.WW_CONTENT);
