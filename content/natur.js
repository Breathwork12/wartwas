// Thema Natur & Tiere. ENTWURF: Alle Fakten müssen vor dem Feldtest fachlich geprüft werden.
// Felder pro Bit: id, series, part, q (Frage), kern (Kernsatz), text (Absätze), quiz, audio (optional, Pfad zur MP3), checkedBy (Name der Fachperson).
window.WW_CONTENT = window.WW_CONTENT || { topics: [], series: [], bits: [] };
(function (c) {
  c.topics.push({ id: 'natur', label: 'Natur & Tiere', color: '#2f7d4f', bg: '#e2efeb', icon: 'M4.5 15.5C4.5 9 8.5 4.5 16 4.5c0 7.5-4.5 11.5-11 11M4.5 15.5l6-6' });
  c.series.push(
    { id: 'voegel', topic: 'natur', title: 'Wie Vögel schlafen' },
    { id: 'meer', topic: 'natur', title: 'Erstaunliche Tiere im Meer' }
  );
  c.bits.push(
    {
      id: 'voegel-1', series: 'voegel', part: 1,
      q: 'Schlafen Vögel in ihrem Nest?',
      kern: 'Meist nicht. Nester sind Kinderstuben, zum Schlafen suchen Vögel Äste, Hecken oder Nischen.',
      text: [
        'Ein Nest sieht gemütlich aus, und viele Menschen stellen sich vor, dass Vögel darin jede Nacht schlafen. Doch bei den meisten Arten ist das Nest nur für eine Sache da: für die Eier und die Jungen.',
        'Sobald die Jungen ausgeflogen sind, wird das Nest oft gar nicht mehr genutzt. Es ist dann verschmutzt und zieht Parasiten an. Zum Schlafen suchen Vögel lieber geschützte Plätze: dichte Hecken, Äste nahe am Stamm, Felsnischen oder Baumhöhlen.',
        'Manche Arten schlafen sogar in großen Gruppen an Sammelschlafplätzen. Viele Augen sehen mehr, und so ist die Nacht für jeden Einzelnen sicherer.'
      ],
      quiz: { q: 'Wofür nutzen die meisten Vögel ihr Nest?', a: ['Zum Schlafen, das ganze Jahr über', 'Für Eier und Junge', 'Als Vorratslager für Futter'], correct: 1, why: 'Das Nest ist bei den meisten Arten eine Kinderstube. Geschlafen wird an geschützten Plätzen wie Hecken oder Ästen.' }
    },
    {
      id: 'voegel-2', series: 'voegel', part: 2,
      q: 'Warum schlafen manche Vögel mit einem offenen Auge?',
      kern: 'Eine Hirnhälfte schläft, die andere bleibt wach und hält über das offene Auge Ausschau.',
      text: [
        'Viele Vögel können mit nur einer Hirnhälfte schlafen. Das Auge, das zur wachen Hälfte gehört, bleibt dabei offen.',
        'Forschende haben das bei Stockenten beobachtet, die in einer Reihe schlafen. Die Enten am Rand der Reihe schliefen häufiger mit einem offenen Auge, und zwar mit dem Auge, das nach außen zeigt. Dort lauert am ehesten Gefahr.',
        'So können Vögel Ruhe finden und trotzdem schnell reagieren, wenn sich ein Fressfeind nähert.'
      ],
      quiz: { q: 'Welche Ente schläft häufiger mit einem offenen Auge?', a: ['Die Ente in der Mitte der Gruppe', 'Die Ente am Rand der Gruppe', 'Alle gleich oft'], correct: 1, why: 'Am Rand ist die Gefahr am größten. Dort bleibt das nach außen gerichtete Auge häufiger offen.' }
    },
    {
      id: 'voegel-3', series: 'voegel', part: 3,
      q: 'Warum stecken Vögel im Schlaf den Kopf ins Gefieder?',
      kern: 'So verlieren sie weniger Wärme, denn Kopf und Schnabel geben viel Wärme ab.',
      text: [
        'Viele Vögel drehen im Schlaf den Kopf nach hinten und stecken den Schnabel ins Rückengefieder. Das sieht aus, als hätten sie keinen Kopf mehr.',
        'Der Grund ist Wärme. Über Kopf, Augen und Schnabel geht viel Körperwärme verloren. Im dichten Gefieder ist es dagegen warm, und die Luft, die der Vogel einatmet, ist dort schon etwas vorgewärmt.',
        'Dazu plustern sich Vögel nachts auf. Zwischen den Federn bildet sich eine Luftschicht, die isoliert wie eine Daunenjacke.'
      ],
      quiz: { q: 'Warum plustern sich Vögel nachts auf?', a: ['Um größer zu wirken', 'Die Luft zwischen den Federn hält warm', 'Um ihr Gefieder zu trocknen'], correct: 1, why: 'Die Luftschicht zwischen den Federn isoliert, ähnlich wie bei einer Daunenjacke.' }
    },
    {
      id: 'voegel-4', series: 'voegel', part: 4,
      q: 'Warum fallen schlafende Vögel nicht vom Ast?',
      kern: 'Beim Hocken spannen sich Sehnen und schließen die Zehen um den Ast, ganz ohne Muskelkraft.',
      text: [
        'Ein Vogel schläft auf einem dünnen Ast, oft stundenlang, und fällt nicht herunter. Das liegt nicht an Willenskraft, sondern am Bau seiner Beine.',
        'Wenn sich ein Vogel hinhockt, knicken seine Beine ein. Dabei spannen sich Sehnen, die bis in die Zehen laufen, und ziehen die Zehen zusammen.',
        'Bei vielen Singvögeln greifen zusätzlich winzige Strukturen an den Sehnen ineinander, ähnlich wie ein Klettverschluss. Erst wenn der Vogel aufsteht, lockert sich der Griff wieder.'
      ],
      quiz: { q: 'Was schließt die Zehen des Vogels um den Ast?', a: ['Er krallt sich bewusst fest', 'Sehnen, die sich beim Hocken spannen', 'Ein klebriges Sekret an den Füßen'], correct: 1, why: 'Beim Einknicken der Beine spannen sich Sehnen bis in die Zehen. Der Griff hält ohne Anstrengung.' }
    },
    {
      id: 'voegel-5', series: 'voegel', part: 5,
      q: 'Können Vögel im Flug schlafen?',
      kern: 'Fregattvögel schon: in Sekunden-Häppchen, oft nur mit einer Hirnhälfte, und insgesamt sehr wenig.',
      text: [
        'Fregattvögel sind wochenlang über dem Meer unterwegs, ohne zu landen. Lange war unklar, ob sie dabei schlafen.',
        'Forschende haben die Hirnströme fliegender Fregattvögel gemessen. Ergebnis: Sie schlafen tatsächlich im Flug, aber nur in sehr kurzen Phasen von wenigen Sekunden, oft mit nur einer Hirnhälfte.',
        'Zusammengerechnet kamen sie in der Luft auf weniger als eine Stunde Schlaf am Tag. An Land schliefen dieselben Vögel dagegen viele Stunden.'
      ],
      quiz: { q: 'Wie schlafen Fregattvögel im Flug?', a: ['Gar nicht', 'In kurzen Phasen, oft mit einer Hirnhälfte', 'Mehrere Stunden am Stück'], correct: 1, why: 'Messungen zeigten Schlafphasen von wenigen Sekunden, oft nur mit einer Hirnhälfte.' }
    },
    {
      id: 'meer-1', series: 'meer', part: 1,
      q: 'Wie viele Herzen hat ein Oktopus?',
      kern: 'Drei: zwei pumpen Blut durch die Kiemen, eines durch den restlichen Körper. Sein Blut ist blau.',
      text: [
        'Ein Oktopus hat drei Herzen. Zwei davon sitzen an den Kiemen und pumpen das Blut hindurch, damit es Sauerstoff aufnimmt. Das dritte Herz pumpt das Blut dann durch den restlichen Körper.',
        'Auch das Blut ist ungewöhnlich: Es ist blau. Bei uns transportiert eisenhaltiges Hämoglobin den Sauerstoff, beim Oktopus ist es kupferhaltiges Hämocyanin. Mit Sauerstoff beladen färbt es sich blau.',
        'Hämocyanin funktioniert in kaltem, sauerstoffarmem Wasser gut, also genau dort, wo viele Oktopusse leben.'
      ],
      quiz: { q: 'Warum ist das Blut eines Oktopus blau?', a: ['Es enthält Kupfer statt Eisen', 'Es ist mit Meerwasser vermischt', 'Wegen seiner Nahrung'], correct: 0, why: 'Der Sauerstoff wird von kupferhaltigem Hämocyanin transportiert, das sich mit Sauerstoff blau färbt.' }
    },
    {
      id: 'meer-2', series: 'meer', part: 2,
      q: 'Warum leuchten so viele Tiere in der Tiefsee?',
      kern: 'Licht ist dort eine Waffe und ein Tarnmantel: zum Anlocken, zum Verstecken und zum Verständigen.',
      text: [
        'In der Tiefsee ist es dunkel, doch viele Tiere erzeugen dort ihr eigenes Licht. Das nennt man Biolumineszenz.',
        'Licht hat viele Aufgaben. Der Anglerfisch lockt mit einer leuchtenden Angel Beute an. Manche Tiere leuchten an der Bauchseite so hell wie das schwache Licht von oben und werden dadurch von unten unsichtbar.',
        'Andere stoßen bei Gefahr eine leuchtende Wolke aus, um Angreifer zu verwirren, oder erkennen Artgenossen an ihrem Leuchtmuster.'
      ],
      quiz: { q: 'Wie hilft ein leuchtender Bauch beim Verstecken?', a: ['Er blendet Angreifer', 'Er gleicht das Licht von oben aus', 'Er wärmt das Tier'], correct: 1, why: 'Leuchtet der Bauch so hell wie das Restlicht von oben, verschwindet die Silhouette für Tiere darunter.' }
    },
    {
      id: 'meer-3', series: 'meer', part: 3,
      q: 'Wie alt kann ein Grönlandhai werden?',
      kern: 'Wahrscheinlich mehrere Jahrhunderte. Ein untersuchtes Tier war vermutlich mindestens 270 Jahre alt.',
      text: [
        'Der Grönlandhai lebt im eiskalten Wasser des Nordatlantiks und wächst extrem langsam, nur etwa einen Zentimeter pro Jahr.',
        'Um sein Alter zu bestimmen, untersuchten Forschende die Augenlinsen. Deren Kern bildet sich schon vor der Geburt und verändert sich danach kaum. Mit der Radiokarbon-Methode schätzten sie das Alter der Tiere.',
        'Das größte untersuchte Weibchen war demnach mindestens rund 270 Jahre alt, möglicherweise deutlich älter. Damit gilt der Grönlandhai als das langlebigste bekannte Wirbeltier.'
      ],
      quiz: { q: 'Womit wurde das Alter der Grönlandhaie geschätzt?', a: ['Mit Jahresringen in den Zähnen', 'Mit den Augenlinsen', 'Mit der Länge der Flossen'], correct: 1, why: 'Der Kern der Augenlinse entsteht vor der Geburt. Mit der Radiokarbon-Methode lässt sich daraus das Alter schätzen.' }
    },
    {
      id: 'meer-4', series: 'meer', part: 4,
      q: 'Wie schlafen Delfine, ohne zu ertrinken?',
      kern: 'Sie schlafen mit einer Hirnhälfte. Die andere bleibt wach und sorgt fürs Atmen.',
      text: [
        'Delfine atmen nicht automatisch wie wir. Jeder Atemzug ist eine bewusste Handlung: Sie müssen auftauchen und das Blasloch öffnen.',
        'Würden sie ganz einschlafen, könnten sie ertrinken. Deshalb schläft bei Delfinen immer nur eine Hirnhälfte, während die andere wach bleibt. Nach einer Weile wechseln die Hälften.',
        'So können Delfine ruhen, weiter atmen und gleichzeitig auf Gefahren achten, ähnlich wie Vögel, die mit einem offenen Auge schlafen.'
      ],
      quiz: { q: 'Warum schlafen Delfine nur mit einer Hirnhälfte?', a: ['Weil sie bewusst atmen müssen', 'Weil sie nie müde werden', 'Weil das Wasser zu kalt ist'], correct: 0, why: 'Jeder Atemzug ist bewusst. Die wache Hirnhälfte sorgt dafür, dass der Delfin auftaucht und atmet.' }
    },
    {
      id: 'meer-5', series: 'meer', part: 5,
      q: 'Wer bekommt bei Seepferdchen die Jungen?',
      kern: 'Die Männchen. Das Weibchen legt die Eier in die Bruttasche des Männchens, und er bringt die Jungen zur Welt.',
      text: [
        'Bei Seepferdchen ist die Rollenverteilung ungewöhnlich. Das Weibchen legt seine Eier in eine Bruttasche am Bauch des Männchens.',
        'Dort werden die Eier befruchtet und wachsen heran. Das Männchen versorgt sie in der Tasche, bis die Jungen schlüpfen.',
        'Am Ende presst das Männchen die winzigen Seepferdchen in mehreren Schüben aus der Tasche. Je nach Art können das hunderte Junge auf einmal sein.'
      ],
      quiz: { q: 'Wo wachsen junge Seepferdchen heran?', a: ['Im Bauch des Weibchens', 'In der Bruttasche des Männchens', 'In einem Nest aus Seegras'], correct: 1, why: 'Das Weibchen legt die Eier in die Bruttasche des Männchens. Dort entwickeln sie sich bis zur Geburt.' }
    }
  );
})(window.WW_CONTENT);
