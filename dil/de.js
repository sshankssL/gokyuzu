/* Yedi Gök 0.9.3.6 · de dil paketi (dil.js DILURL ile yüklenir) */
/* Yedi Gök (Sieben Himmel) — tägliche Varianten, Deutsch (V0.8.4). Gleiche Schlüssel und Reihenfolge wie cesit_tr.js; aus dem Türkischen übertragen, „du“, geschlechtsneutral.
   Zweite und dritte Fassungen der Texte, die in Zyklen wiederkehren (Haus des Mondes, Mondphase, Tara, persönlicher Tag, Neun-Sterne-Ki,
   BaZi-Tagescharakter, Wochentag, Themen-Zusammenfassungen, „Kurz gesagt“). Der Haupttext steht in lang_de.js; hier gibt es je zwei weitere Fassungen.
   BRIEF.best bekommt den Themennamen aus TOPS kleingeschrieben (reading.js toLocaleLowerCase); cap() schreibt das deutsche Substantiv wieder groß.
   worst/mild bekommen ihn so, wie er in TOPS steht; auch dort cap(), damit es in jedem Fall stimmt. */
var CESIT_DE=(function(){
const cap=s=>{s=String(s);return s.charAt(0).toLocaleUpperCase("de")+s.slice(1)};
const MH=[
 ["Deine Gefühle sind heute offen und direkt. Es fällt leicht, dich um dich selbst zu kümmern, deinen Look aufzufrischen oder einen kleinen Anfang zu machen; die Menschen spüren deine Energie sofort.","Heute gehört die Bühne ein bisschen dir. Zu sagen, was du willst, und den ersten Schritt zu tun, fällt leichter als sonst; lass dich nur nicht von Ungeduld mitreißen."],
 ["Heute hängt dein Gefühl von Sicherheit an deinem Geldbeutel und deiner Bequemlichkeit. Verschieb eine Ausgabe, begleich eine Rechnung oder gönn dir etwas, das du magst.","Ein Tag, um über deine Werte und Mittel nachzudenken. Schau, wofür du dein Geld und deine Zeit ausgibst; ein wenig Ordnung beruhigt dich."],
 ["Ein Tag für Anrufe, Nachrichten und kurze Wege. Eine Antwort geben, die noch wartet, jemanden anrufen oder einen kleinen Spaziergang machen: Das macht den Kopf frei.","Deine Neugier ist groß, und die Worte kommen leicht. Gut zum Lernen, für Notizen und Gespräche mit Menschen in deiner Nähe; spring nur nicht von einer Sache zur nächsten."],
 ["Wurzeln und Zuhause stehen vorn. Räum zu Hause eine Ecke auf, ruf deine Familie an oder ruh dich an einem Ort aus, an dem du dich sicher fühlst.","Heute schaust du lieber nach innen als nach außen. Auf deine Gefühle zu hören und einen ruhigen Abend zu Hause zu planen, sammelt deine Kraft."],
 ["Ein Tag, um das Leben zu genießen. Die Energie ist gut für Zeit mit einem lieben Menschen, für ein Hobby oder einfach zum Spaß haben.","Deine Kreativität und deine Lust am Spielen sind groß. Hör ein wenig mehr auf dein Herz; eine kleine Überraschung oder ein Flirt macht den Tag bunter."],
 ["Heute geht es um Ordnung und gutes Vorankommen. Kleine Aufgaben abschließen, den Schreibtisch aufräumen und gut für deinen Körper sorgen, gibt dir ein Gefühl von Kontrolle.","Du möchtest heute nützlich sein. Eine Liste kürzer machen, eine gesunde Mahlzeit und ein kurzer Spaziergang bringen den Tag ins Gleichgewicht."],
 ["Heute stehen Beziehungen im Vordergrund. Ein Gespräch, eine Vereinbarung oder ein Treffen kann zur Mitte deines Tages werden; einen gemeinsamen Weg zu finden, fällt leicht.","Der Mensch dir gegenüber zeigt sich dir heute. Aufeinander zugehen, gemeinsam entscheiden und freundlich sein: Das zahlt sich aus."],
 ["Ein Tag, um unter die Oberfläche zu schauen. Deine Gefühle sind intensiv, deine Ahnungen scharf. Sei vorsichtig bei gemeinsamem Geld und Vertrauen, und geh kein großes Risiko ein.","Was heute in dir vorgeht, reicht tief. Hör zu, ohne dich zu sehr zu öffnen, und ruh dich aus; wenn ein schweres Thema ansteht, warte auf einen ruhigeren Moment."],
 ["Heute möchtest du das große Ganze sehen. Etwas Neues lernen, eine Reise planen oder einer anderen Sicht zuhören, schenkt dir Inspiration.","Die Routine wird dir heute zu eng. Lesen, etwas erforschen oder mit jemandem in der Ferne sprechen, bringt frische Luft in deinen Kopf."],
 ["Heute wird deine Mühe sichtbar. Ein guter Tag für Schritte rund um deine Arbeit, deine Ziele und deinen Ruf; wenn du ernsthaft und gut vorbereitet bist, fällt das auf.","Ein Tag, um deinen Zielen einen Schritt näherzukommen. Mit einer vorgesetzten Person sprechen, eine Akte abschließen oder Verantwortung übernehmen, bringt dir Pluspunkte."],
 ["Dein Umfeld tut dir heute gut. Ein schöner Tag, um Freunde zu treffen, bei etwas Gemeinsamem mitzumachen oder ein wenig von der Zukunft zu träumen.","Teamgeist und Hoffnung treten hervor. Jemanden zu unterstützen oder Teil einer Gemeinschaft zu sein, gibt auch dir Kraft."],
 ["Heute darfst du dich zurückziehen. Sprich wenig, geh früh schlafen und erledige kleine offene Dinge in aller Stille.","Ein Tag zum Abschließen und Ausruhen. Mach den Kopf leer, hör auf deine Träume und deine Ahnungen; morgen startest du leichter."]];
const PHT=[
 ["Ein stiller Anfang für eine neue Absicht; säe einen kleinen Samen.","Zeit, über etwas nachzudenken und etwas zu planen, das man noch nicht sieht."],
 ["Füg dem, was du gerade begonnen hast, kleine, regelmäßige Schritte hinzu.","Die Kraft sammelt sich; verlier nicht den Mut, bleib dran."],
 ["Hindernisse stellen dich auf die Probe; eine Entscheidung bringt dich weiter.","Ein Moment zum Handeln; geh den Schritt, den du aufgeschoben hast."],
 ["Kurz vor dem Ergebnis: Feile an den Einzelheiten.","Mach die letzten Handgriffe in Ruhe; keine Eile."],
 ["Die Gefühle sind auf dem Höhepunkt; sieh, was gereift ist.","Das Ergebnis von etwas wird sichtbar; sag danke und feiere."],
 ["Zeit, Gelerntes zu teilen und dankbar zu sein.","Mit anderen zu teilen, was du hast, tut gut."],
 ["Zeit, loszulassen, was dir nicht mehr dient.","Durchsehen, aussortieren, vereinfachen."],
 ["Mach langsamer; ruh dich vor dem neuen Zyklus aus und sammle dich.","Eine Zeit des Abschließens; tu wenig und ruh dich gut aus."]];
const TARAT=[
 ["Der Tag deines Geburtssterns: Deine Gefühle sind zart, dein Körper ermüdet leicht. Sorg gut für dich und erledige Wichtiges in ruhigem Tempo.","Im vedischen Kalender ein Tag der Einkehr. Starke Gefühle sind normal; wähl Ruhe und Einfachheit statt großer Schritte."],
 ["Stern der Fülle: Rückenwind für Geld, Einkäufe und neue Vorhaben. Fordere etwas ein, das dir zusteht, oder erledige eine kleine Geldsache, die du liegen gelassen hast.","Ein Tag von Gewinn und Segen. Gut, um den Lohn für deine Mühe zu verlangen, ein Angebot zu machen oder einzukaufen."],
 ["Stern der Hindernisse: Manches kann hängen bleiben. Verschieb wichtige Unterschriften, Reisen und Entscheidungen; wenn etwas schiefgeht, lass es, ohne zu drängen.","In der vedischen Tradition ein Tag, an dem es haken kann. Halt deinen Plan schlicht, leg dir einen Ausweg bereit und lass große Aufgaben für morgen."],
 ["Stern des Friedens: ein Tag zum Erholen und Pflegen. Gut zum Ausruhen, um Ordnung zu Hause zu schaffen und dir etwas Gutes zu tun.","Ein Tag der Heilung und des Vertrauens. Lass Körper und Kopf ausruhen; gut, um kleine Gesundheitsdinge zu erledigen."],
 ["Stern des Widerstands: Menschen können stur sein. Lass dich auf keinen Streit ein und erledige deine Arbeit in Ruhe.","Ein Tag, an dem es leicht reibt. Auch wenn du recht hast, bohr nicht nach; ruhig bleiben und bei deiner Sache bleiben, zahlt sich aus."],
 ["Stern des Erfolgs: Zielgerichtete Arbeit trägt Früchte. Ein starker Tag, um etwas abzuschließen oder einen wichtigen Anfang zu machen.","Ein Tag, an dem sich deine Mühe lohnt. Ein wichtiges Gespräch oder eine Abgabe kannst du auf heute legen."],
 ["Schwerer Stern: Deine Energie ist niedrig, pass gut auf das auf, was du hast. Fang nichts Neues an, geh kein Risiko ein; sorg für dich und tu jemandem etwas Gutes.","Im vedischen Kalender ein Tag der Vorsicht. Bleib ruhig, halt dich von anstrengenden Aufgaben fern und füll den Tag mit kleinen Freundlichkeiten."],
 ["Stern der Freunde: Hilfe und gute Beziehungen. Gut für ein Treffen, eine Zusammenarbeit oder eine Versöhnung.","Die Menschen sind heute warmherzig zu dir. Ein schöner Tag, um Unterstützung zu bitten oder jemandem die Hand zu reichen."],
 ["Stern der besten Freunde: Einklang und Glück. Einer der besten Tage für einen wichtigen Schritt, ein Angebot oder eine Bitte.","Im vedischen Kalender ein segensreicher Tag. Nutz ihn, um etwas Großes zu beginnen oder um etwas Wichtiges zu bitten."]];
const NUM1={1:["Bahn dir deinen eigenen Weg; tu den ersten Schritt, um eine Idee lebendig werden zu lassen.","Heute führst du; wart nicht, fang an."],
 2:["Geh gemeinsam vor; Zusammenarbeit bringt dich heute weiter als jeder Alleingang.","Sei ruhig und diplomatisch; Zuhören ist heute dein stärkster Zug."],
 3:["Drück dich aus; ein Gespräch, ein Text oder etwas Kreatives macht den Tag lebendig.","Ein Tag der Freude und des Teilens; knüpf Verbindungen zu Menschen."],
 4:["Leg Fundamente, schaff Ordnung; kleine, aber solide Arbeit ist heute wertvoll.","Bleib deinem Plan treu; Disziplin bringt heute Leichtigkeit."],
 5:["Sei offen für Wandel; etwas Neues auszuprobieren frischt deine Energie auf.","Ein Tag von Bewegung und Freiheit; brich die Routine ein wenig auf, aber bleib im Gleichgewicht."],
 6:["Kümmere dich um deine Lieben; eine gute Tat oder eine kleine Geste für dein Zuhause schenkt Frieden.","Ein Tag von Verantwortung und Fürsorge; unterstütz jemanden."],
 7:["Geh nach innen, forsche, denk nach; die Antworten liegen in der Stille.","Allein zu sein tut dir heute gut; keine Eile, geh in die Tiefe."],
 8:["Steh fest; triff klare Entscheidungen bei Arbeit und Geld.","Ein Tag für Ergebnisse; verhandle und fordere ein, was dir zusteht."],
 9:["Ein Tag des Abschlusses; beende, was enden muss, und schaff Platz.","Lass los und verzeih; mach Raum für eine neue Seite."],
 11:["Deine Intuition ist heute stark; hör auf deine innere Stimme.","Ein Tag der Inspiration; schreib eine Idee auf und lass sie dann wachsen."],
 22:["Tu einen soliden Schritt für einen langfristigen Plan.","Leg heute das Fundament für ein großes Ziel."],
 33:["Teil, was du weißt; jemandem den Weg zu zeigen, tut auch dir gut.","Lehre mit Wärme; was du heute gibst, kommt zurück."]};
const KRT={gen:["Der Stern des Tages unterstützt dich: Die Dinge fließen, Türen öffnen sich leicht. Einen wichtigen Schritt kannst du auf heute legen.","Ein Tag der Unterstützung: Hilfe kommt von dort, wo du sie nicht erwartest. Gut, um eine Bitte zu äußern oder etwas anzustoßen."],
 same:["Der Stern des Tages spricht deine Sprache: ein entspannter, vertrauter Tag. Geh in deinem eigenen Tempo voran.","Ein stimmiger Tag: Wenn du ohne Zwang einfach du selbst bist, fügt sich alles."],
 drain:["Heute bist du die gebende Seite: Helfen und Mühe geben stehen vorn. Vergiss nicht, auch deine eigene Kraft zu schützen.","Ein Tag von Dienst und Einsatz: Kenn deine Grenzen, während du andere unterstützt, und ruh dich aus, wenn du müde wirst."],
 ctrlByMe:["Heute hast du die Zügel in der Hand: Du kannst die Dinge lenken, aber es kostet viel Kraft. Setz deine Stärke maßvoll ein.","Dein Einfluss reicht weit, doch der Tag ist anstrengend. Setz Prioritäten und nimm nicht alles allein auf dich."],
 ctrlMe:["Der Stern des Tages fordert dich ein wenig heraus: Heute ist ein Schritt zurück klug. Verschieb große Vorhaben.","Ein Tag, an dem du Druck spüren kannst. Sei achtsam, lass dich auf keinen Streit ein und überanstreng dich nicht."]};
const TGT=[["Steh heute auf deinen eigenen Füßen; eigene Entscheidungen und Zusammenhalt mit Gleichgesinnten tun dir gut.","Ein Tag, um dir selbst zu vertrauen; lass nur Sturheit und Konkurrenz nicht wachsen."],
 ["Ein Tag von Teilen und Wettbewerb; sei vorsichtig bei Geld und Ansprüchen, und verleih kein Geld.","Deine soziale Energie ist hoch, aber pass auf deinen Geldbeutel auf; verlang bei gemeinsamen Sachen Klarheit."],
 ["Ein Tag für Genuss und Schaffen; Essen, Hobbys und dich frei auszudrücken tun dir gut.","Deine Kreativität fließt; so zu handeln, wie dir zumute ist, bringt heute Glück."],
 ["Deine Ideen leuchten, deine Worte sind scharf; streite nicht mit Vorgesetzten.","Ein Tag für Neues; probier einen anderen Weg, ohne die Regeln zu verbiegen."],
 ["Ein Tag von Chancen und Bewegung; sei offen für unerwartete Gewinne und Kontakte.","Gut für Handel und soziale Kontakte; was schnell kommt, kann schnell gehen."],
 ["Ein Tag für stetige Arbeit und das Budget; wer geduldig ist, gewinnt.","Ein Tag, an dem sich deine Mühe auszahlt; geh geplante, solide Schritte."],
 ["Ein Tag von Druck und Herausforderung; sei mutig, aber überfordere dich nicht.","Vielleicht musst du dich einer schwierigen Lage stellen; kenn deine Grenze und lass keinen Konflikt wachsen."],
 ["Ein Tag für Ordnung und Ansehen; gut für Amtliches und Pflichten.","Regeln zu achten und ehrlich zu sein, bringt dir heute Respekt."],
 ["Ein Tag von Intuition und Einkehr; gut zum Recherchieren und für Arbeit allein.","Hör auf deine innere Stimme; ein wenig Abstand zur Menge tut dir gut."],
 ["Ein Tag von Unterstützung und Lernen; gut, um Rat zu holen und auszuruhen.","Scheu dich nicht, um Hilfe zu bitten; Unterstützung kommt heute leicht."]];
const VARA=[["Sonnentag: gut, um sichtbar zu sein, zu führen und Amtliches zu erledigen.","Sonnentag: Selbstvertrauen und Verantwortung stehen vorn."],
 ["Mondtag: Gefühle, Familie und Zuhause stehen vorn.","Mondtag: gut für Ruhe und enge Beziehungen."],
 ["Marstag: Mut, Sport und Dinge erledigen; nichts überstürzen.","Marstag: Die Energie ist hoch; steck sie in die Arbeit, nicht in Streit."],
 ["Merkurtag: gut für Nachrichten, Einkäufe und Lernen.","Merkurtag: Kommunikation und kleine Erledigungen laufen gut."],
 ["Jupitertag: gut zum Lernen, um Rat zu fragen und Gutes zu tun.","Jupitertag: gut für segensreiche Taten und Wachstum."],
 ["Venustag: Liebe, Schönheit und Genuss stehen vorn.","Venustag: gut für Kunst, Verabredungen und um dich zu verwöhnen."],
 ["Saturntag: ein Tag für Disziplin, schwere Arbeit und Geduld.","Saturntag: Erledige deine Pflichten, ohne Eile."]];
/* tägliche Themen-Zusammenfassungen: [Thema][Stufe 0–4] → weitere Fassungen (Haupttext in TLVL) */
const TLD={
 ask:[["In der Liebe ist die Luft etwas gespannt; man nimmt schnell etwas krumm. Verschieb wichtige Gespräche; eine warme Geste genügt.","Deine Gefühle sind heute verletzlich. Lass keinen Streit wachsen; Geduld und Freundlichkeit schützen deine Beziehung."],
  ["Ein empfindsamer Tag in der Liebe; halt deine Erwartungen niedrig. Zuhören bringt dich weiter als Reden.","In der Verständigung kann es kleine Holperer geben. Räum ein Missverständnis gleich aus, den Rest überlass der Zeit.","Dein Herz ist vielleicht ein wenig müde. Sei sanft zu dir und zu deinem Gegenüber.","In der Liebe ist Behutsamkeit gefragt. Pfleg eure Verbindung mit kleinen Aufmerksamkeiten statt großer Schritte."],
  ["Ein ruhiger Tag in der Liebe; alles geht seinen gewohnten Gang. Etwas Kleines, Schönes gemeinsam zu planen, genügt.","In der Beziehung herrscht ein ausgeglichenes Gefühl. Das Teilen des Alltags stärkt eure Bindung.","Ein ruhiger Tag in der Liebe. Ein kleiner Moment für einen lieben Menschen macht den Tag schön.","Ein emotional ausgeglichener Tag. Keine große Welle und kein Hindernis; eine herzliche Nachricht genügt."],
  ["In der Liebe liegt Wärme in der Luft; Nähe entsteht leicht. Ein guter Tag für eine Verabredung oder ein liebes Wort.","Deine Gefühle werden erwidert. Zeig deine Liebe ohne Scheu.","Deine Ausstrahlung wächst; unter Menschen fällst du auf. Sag Ja zu einer Einladung.","Süße Energie kommt in deine Beziehung. Eine kleine Überraschung bleibt lange in Erinnerung."],
  ["Ein strahlender Tag für die Liebe: der beste Moment für einen ersten Schritt, ein Geständnis oder ein wichtiges Gespräch.","Deine Ausstrahlung ist auf dem Höhepunkt. Nutz die Gelegenheit, ohne sie aufzuschieben."]],
 is:[["Ein schwieriger Tag bei der Arbeit; rechne mit Verzögerungen und Reibung. Verschieb heikle Entscheidungen.","Die Stimmung bei der Arbeit ist angespannt. Konzentrier dich darauf, das Erreichte zu sichern, und heb neue Schritte für später auf."],
  ["Geh bei der Arbeit vorsichtig vor; prüf die Einzelheiten zweimal.","Sei klar in deinen Nachrichten und denk nach, bevor du etwas versprichst.","Das Arbeitstempo ist etwas zäh. Bleib bei deiner Routine und heb große Entscheidungen für einen besser unterstützten Tag auf.","Kleine Pannen sind möglich. Bau deinem Plan einen Ersatzschritt ein."],
  ["Ein gewohntes Tempo bei der Arbeit; gut, um Routineaufgaben abzuschließen.","Ein ausgeglichener Arbeitstag. Mach deine Liste schlanker und bring eine Sache ganz zu Ende.","Ein ruhiger Tag bei der Arbeit. Eine wartende Akte zu schließen, tut gut.","Keine große Welle; heute genügt es, stetig zu arbeiten."],
  ["Ein produktiver Tag bei der Arbeit; gut für eine Präsentation, ein Angebot oder eine wichtige Aufgabe.","Deine Mühe wird bemerkt. Zeig dich und sag deine Meinung.","Die Arbeit kommt schnell voran. Es gibt eine schöne Chance, einen Schritt nach vorn zu machen.","Ein unterstützter Tag für Vorstellungsgespräche und Vereinbarungen."],
  ["Ein sehr unterstützter Tag bei der Arbeit: die beste Zeit für einen Neuanfang, ein Angebot oder eine Präsentation.","Ein strahlender Tag für deinen Beruf. Wag einen mutigen Schritt."]],
 para:[["Ein Tag der Vorsicht beim Geld; lass dich nicht zu Spontankäufen hinreißen und verleih kein Geld.","Dein Geldbeutel ist heute empfindlich. Verschieb große Anschaffungen und halt dein Bargeld zusammen."],
  ["Sei vorsichtig mit Geld; kleine Ausgaben können sich summieren.","Geh dein Budget durch und kündige ein Abo, das du nicht brauchst.","Sei geduldig in Geldfragen; schnelle Entscheidungen können dich teuer zu stehen kommen.","Heute ist Sparen klüger als Ausgeben."],
  ["Ein ausgeglichener Tag beim Geld; gut, um Einnahmen und Ausgaben zu prüfen.","Ein ruhiger Tag beim Geld. Schon eine kleine Rücklage tut gut.","Ein gewöhnlicher Geldtag. Sieh dir Rechnungen und offene Beträge an.","Weder eine große Chance noch Ärger; behalt deine Ordnung bei."],
  ["Ein unterstützter Tag beim Geld; gut, um Zahlungen einzufordern und zu verhandeln.","Die Türen zum Verdienst stehen einen Spalt offen. Ein Angebot oder ein beruflicher Kontakt kann dir etwas einbringen.","In Geldfragen ist das Glück auf deiner Seite. Fordere ohne Scheu, was dir zusteht.","Ein guter Tag für Einkäufe und Vereinbarungen."],
  ["Ein sehr unterstützter Tag für Geld: die beste Zeit für einen wichtigen Abschluss oder eine Chance auf Gewinn.","Ein Tag der Fülle. Nutz die Gelegenheit, aber bewahr das rechte Maß."]],
 sag:[["Deine Energie ist niedrig; schieb das Ausruhen heute nicht auf. Geh früh schlafen.","Du fühlst dich vielleicht müde. Mach langsamer und trink viel Wasser."],
  ["Deine Energie ist etwas niedrig; mach einen vollen Tagesplan leichter.","Dein Körper möchte ruhen. Eine kurze Pause und früher Schlaf tun dir gut.","Anspannung kann sich im Körper zeigen. Ein tiefer Atemzug und ein kurzer Spaziergang bringen dich ins Gleichgewicht.","Überfordere dich nicht; heute genügt wenig, aber regelmäßige Bewegung."],
  ["Deine Energie ist auf dem gewohnten Stand; es reicht, deine Routine beizubehalten.","Ein ausgeglichener Tag. Achte einfach auf Schlaf und Mahlzeiten.","Dein Körper ist ruhig. Ein kurzer Spaziergang erfrischt auch die Seele.","Ein gewöhnlicher Energietag. Vergiss nicht, Wasser zu trinken und Pausen zu machen."],
  ["Deine Energie ist hoch; ein guter Tag für Sport und Bewegung.","Du bist voller Leben. Eine gute Zeit, um mit einer neuen gesunden Gewohnheit zu beginnen.","Dein Körper will sich bewegen. Geh raus und lauf ein Stück.","Ein Tag mit viel Energie; übertreib es nur nicht."],
  ["Deine Energie ist auf dem Höhepunkt: der beste Tag für einen neuen Sport oder eine neue Gewohnheit.","Du bist lebendig und stark. Steck diese Energie in etwas, das deinem Körper guttut."]]};
const BRIEF={mood:[["Heute ist ein etwas schwerer Tag; geh behutsam und langsam vor.","Geh es heute langsam an und pass auf dich auf.","Tu heute weniger und gönn dir etwas Raum.","Heute ist ein Tag der Geduld; eilige Entscheidungen können warten.","Sei heute vorsichtig; kleine Schritte genügen.","Deine Energie ist heute vielleicht niedrig; überfordere dich nicht."],["Heute ist ein ruhiger, ausgeglichener Tag.","Heute ist ein gewöhnlicher Tag ohne Überraschungen.","Heute ist alles an seinem Platz; vertrau deinem eigenen Rhythmus.","Heute ist ein schlichter Tag mit wenig Auf und Ab.","Heute geht alles seinen gewohnten Gang; Routinen laufen gut.","Heute ist weder schwer noch leicht; es genügt, im Gleichgewicht zu bleiben."],["Heute läuft alles leicht.","Heute hast du Rückenwind; nutz ihn.","Heute stehen Türen offen; fang etwas an, das du aufgeschoben hast.","Deine Energie ist heute hoch; steck sie in eine Aufgabe.","Heute ist das Glück auf deiner Seite; lass die Chancen nicht verstreichen.","Heute ist ein heller Tag; vertrau dir."]],
 best:[t=>`Am hellsten leuchtet heute: ${cap(t)}.`,t=>`Der stärkste Bereich des Tages: ${cap(t)}.`,t=>`Am leichtesten fällt dir heute der Bereich ${cap(t)}.`,t=>`Heute liegt mehr Licht auf dem Thema ${cap(t)}.`,t=>`Am meisten hilft dir der Himmel heute beim Thema ${cap(t)}.`],
 use:[x=>`Noch bevor der Tag zu Ende geht, ${x}.`,x=>`Wenn dir danach ist, ${x}.`,x=>`Solange sich die Gelegenheit bietet, ${x}.`,x=>`Such dir einen guten Moment und ${x}.`],
 bestAct:{ask:["verbring Zeit mit einem lieben Menschen und öffne dein Herz","verabrede dich oder sag jemandem etwas Liebes","mach einem lieben Menschen eine kleine Überraschung","nimm dir Zeit für ein langes Gespräch mit einem vertrauten Menschen"],is:["schließ eine liegen gebliebene Aufgabe ab und sag deine Meinung","bereite ein Angebot oder eine Präsentation vor und zeig dich","zieh eine schwierige Aufgabe auf heute vor","erzähl der richtigen Person von einer deiner Ideen"],para:["fordere ein, was dir zusteht, und bring dein Budget in Ordnung","verhandle gut und leg eine kleine Rücklage beiseite","leg für ein Ziel einen kleinen Betrag zurück","bring deine Rechnungen und offenen Beträge in Ordnung"],sag:["beweg dich, trink Wasser und schlaf gut","gewöhn dir eine kleine Sache an, die deinem Körper guttut","geh ein wenig an der frischen Luft spazieren","bring deine Schlafenszeit in einen festen Rhythmus"]},
 worst:[t=>`Beim Thema ${cap(t)} heute nichts überstürzen.`,t=>`Beim Thema ${cap(t)} achte heute etwas mehr auf dich.`,t=>`Im Bereich ${cap(t)} mach heute etwas langsamer.`,t=>`Das Thema ${cap(t)} braucht heute ein wenig Aufmerksamkeit.`,t=>`Beim Thema ${cap(t)} tut dir heute Behutsamkeit gut.`],
 worstAct:{ask:["Lass kleine Kränkungen vorbeiziehen, ohne sie größer zu machen.","Wähl deine Worte sanft.","Stell heute eine Frage statt eines Vorwurfs.","Wenn du dich gekränkt fühlst, warte ein wenig und sprich dann."],is:["Überstürz keine Unterschriften und großen Entscheidungen.","Prüf die Einzelheiten zweimal.","Schließ zuerst ab, was halb fertig ist, dann geh zum Nächsten.","Lies eine Nachricht noch einmal, bevor du sie abschickst."],para:["Halt dich von Spontankäufen fern.","Verschieb Geldverleihen und große Anschaffungen.","Bleib beim Einkaufen heute bei deiner Liste.","Wenn du eine große Zahlung ein paar Tage aufschieben kannst, tu es."],sag:["Schieb das Ausruhen nicht auf.","Überanstreng dich nicht; geh heute Abend früh schlafen.","Mach tagsüber kurze Pausen.","Iss weniger schwer und trink viel Wasser."]},
 why:[f=>`Der Grund: ${f}.`,f=>`Das Zeichen dahinter: ${f}.`,f=>`Dahinter steht: ${f}.`,f=>`Die Unterstützung kommt von hier: ${f}.`],
 whyN:[f=>`Der Grund dafür: ${f}.`,f=>`Was hier drückt: ${f}.`,f=>`Was das mit sich bringt: ${f}.`],
 mild:[t=>`Beim Thema ${cap(t)} kann es leichtes Auf und Ab geben; kein Grund zur Sorge.`,t=>`Beim Thema ${cap(t)} kann es kleine Holperer geben, ein großes Problem ist nicht in Sicht.`,t=>`Im Bereich ${cap(t)} gibt es kleine Wellen; es genügt, ruhig zu bleiben.`],
 calm:["Nichts setzt dich unter Druck; leb den Tag in deinem eigenen Rhythmus.","Heute ist kein Bereich zu sehen, der dich besonders fordert."],
 flat:["Kein Bereich sticht hervor; bleib mit kleinen Schritten bei deiner Routine.","Heute herrscht ein ruhiges Gleichgewicht; tu, was du sonst auch tust, das genügt."]};
const UI={old:n=>`Seit gestern noch wirksam (${n})`,bgNew:"Heute neu",bgAll:"Wo die Planeten stehen"};
/* V0.7.1: japanischer Tag — kurze Richtung und Empfehlung nach dem Stern des Tages (zwei Fassungen pro Stern) */
const JPD={1:["Ein Tag der Eins, Weißes Wasser, lädt dich ein, mit dem Strom zu gehen: Hör zu, vertrau deinem Gespür und bring die Dinge leise voran.","Der Wasserstern steht in der Mitte: Ein tiefes Gespräch oder eine Stunde für dich allein wirkt heute wie Medizin."],
 2:["Ein Tag der Zwei, Schwarze Erde, ist ein Tag der Mühe: Arbeite geduldig und kümmere dich um dein Zuhause und deine Nächsten.","Der Erdstern steht in der Mitte: Schlichte, aber solide Arbeit hat heute Bestand."],
 3:["Ein Tag der Drei, Jadegrünes Holz, bringt Tempo und Klang: Gib Nachricht, verkünde, tu den ersten Schritt.","Die Kraft des jungen Baums: Sei mutig, eine neue Idee auszusprechen, aber wäg deine Worte ab."],
 4:["Ein Tag der Vier, Grünes Holz, ist ein Tag von Beziehungen und Vertrauen: Schreib, knüpf Kontakte, lass die Dinge reifen.","Der Windstern steht in der Mitte: Begegnungen, Reisen und Vereinbarungen fließen leicht."],
 5:["Ein Tag der Fünf, Gelbe Erde, ist stark, aber rau: Ordne lieber, was du hast, als große Entscheidungen zu treffen.","Die Erde in der Mitte macht alles größer, das Gute wie das Schwere; bleib ruhig und überstürz nichts."],
 6:["Ein Tag der Sechs, Weißes Metall, ist ein Tag von Verantwortung und Autorität: Nimm deine Arbeit ernst und sprich mit erfahreneren Menschen.","Der Himmelsstern steht in der Mitte: gut, um Ziele zu setzen, Pläne zu machen und zu führen."],
 7:["Ein Tag der Sieben, Rotes Metall, ist ein Tag von Genuss und Gespräch: ein gutes Essen, eine Feier, ein liebes Wort.","Der Seestern steht in der Mitte: Man spricht über Geld und Vergnügen; halt deine Ausgaben im Maß."],
 8:["Ein Tag der Acht, Weiße Erde, ist ein Tag von Wandel und Übergabe: Schließ etwas ab und mach Platz für Neues.","Der Bergstern steht in der Mitte: Ersparnisse, Familie und Erbe rücken nach vorn; ordne sie geduldig neu."],
 9:["Ein Tag der Neun, Purpurrotes Feuer, ist ein Tag des Gesehenwerdens: Zeig dich, aber achte auf deine Worte.","Der Feuerstern steht in der Mitte: Er bringt Klarheit und Inspiration; bleib bei Trennungen und Streit ruhig."]};
const JDIR={good:(d,s)=>`Die Glücksrichtung des Tages: ${d} (${s}). Ein kurzer Spaziergang in diese Richtung, ein Besuch oder den Schreibtisch dorthin zu drehen, tut dir gut.`,
 bad:(ds)=>`Richtungen, die du heute besser meidest: ${ds}.`,none:"Heute gibt es keine klare Glücksrichtung; bleib, wo du bist, und ordne deine Angelegenheiten."};
/* V0.7.1: Numerologie — die zusammengesetzte Zahl des Monatstages (Cheiro-Tradition, sanft gefasst) */
const DATEN={1:"Der 1. des Monats trägt die Schwingung des Anfangs: Setz deine Absicht.",2:"Der 2. des Monats ist ein Tag der Gemeinschaft: Was man zusammen tut, fällt leichter.",3:"Der 3. des Monats ist ein Tag von Freude und Ausdruck.",4:"Der 4. des Monats ist ein Tag der Ordnung: Geh solide Schritte.",5:"Der 5. des Monats ist ein Tag der Bewegung: Halt deine Pläne beweglich.",6:"Der 6. des Monats ist ein Tag von Zuhause und Liebe.",7:"Der 7. des Monats ist ein Tag zum Nachdenken und Erforschen.",8:"Der 8. des Monats ist ein Tag von Mühe und Lohn.",9:"Der 9. des Monats ist ein Tag des Vollendens: Bring Halbfertiges zu Ende.",
 10:"Der 10. des Monats, zusammengesetzte Zahl 10 (Rad des Schicksals): Chancen drehen sich; geh gut mit deinem Namen und deinem Wort um.",11:"Der 11. des Monats, zusammengesetzte Zahl 11: Manches wirkt wie eine Prüfung; vertrau deinem Gespür und bleib wach für verborgene Absichten.",12:"Der 12. des Monats, zusammengesetzte Zahl 12: Vielleicht wird ein Opfer für andere von dir erwartet; gib, aber zieh deine Grenze.",13:"Der 13. des Monats, zusammengesetzte Zahl 13 (Wandlung): Pläne können sich ändern; das Alte loszulassen macht Platz für Neues.",14:"Der 14. des Monats, zusammengesetzte Zahl 14: lebhaft, gut für Handel und Kontakte zu Menschen; halt dich von riskanten Geschäften fern.",15:"Der 15. des Monats, zusammengesetzte Zahl 15 (der Magier): Deine Anziehungskraft und dein Wort wirken; gut, um um Hilfe zu bitten.",
 16:"Der 16. des Monats, zusammengesetzte Zahl 16 (der Turm): Eine unerwartete Änderung kann kommen; füg deinem Plan eine Reserve hinzu und bleib bescheiden.",17:"Der 17. des Monats, zusammengesetzte Zahl 17 (der Stern der Weisen): Frieden und Liebe; die Kraft, über Schwierigkeiten hinauszuwachsen.",18:"Der 18. des Monats, zusammengesetzte Zahl 18: Materielles und Geistiges ziehen gegeneinander; hüte dich vor trügerischem Schein.",19:"Der 19. des Monats, zusammengesetzte Zahl 19 (die Sonne): eine helle Schwingung, die Glück, Erfolg und Ehre bringt.",20:"Der 20. des Monats, zusammengesetzte Zahl 20 (Erwachen): ein neues Ziel oder ein Ruf; fang an, was du aufgeschoben hast.",
 21:"Der 21. des Monats, zusammengesetzte Zahl 21 (die Welt): Fortschritt und Sieg am Ende langer Mühe.",22:"Der 22. des Monats, zusammengesetzte Zahl 22: Trenne Traum und Wirklichkeit; folge dem Urteil anderer nicht blind.",23:"Der 23. des Monats, zusammengesetzte Zahl 23 (der Stern des Löwen): Hilfe und Schutz kommen; gute Aussichten auf Erfolg bei deinen Vorhaben.",24:"Der 24. des Monats, zusammengesetzte Zahl 24: Die Türen zu Liebe und Unterstützung stehen offen; kreative Arbeit zahlt sich aus.",25:"Der 25. des Monats, zusammengesetzte Zahl 25: Kraft, die aus Erfahrung kommt; erst beobachten, dann handeln.",
 26:"Der 26. des Monats, zusammengesetzte Zahl 26: Vorsicht in Partnerschaften; lass den Fehler eines anderen nicht auf dich zurückfallen.",27:"Der 27. des Monats, zusammengesetzte Zahl 27 (das Zepter): Wort und Befugnis liegen bei dir; deine kreative Arbeit wird belohnt.",28:"Der 28. des Monats, zusammengesetzte Zahl 28: Das Versprechen ist groß, doch Vertrauen braucht Achtsamkeit; lies zweimal, bevor du unterschreibst.",29:"Der 29. des Monats, zusammengesetzte Zahl 29: Es gibt Unsicherheiten; gib nichts auf Klatsch und Neid.",30:"Der 30. des Monats, zusammengesetzte Zahl 30: Deine Denkkraft ist stark; tritt einen Schritt zurück und entscheide mit klarem Kopf.",31:"Der 31. des Monats, zusammengesetzte Zahl 31: der Wunsch, für dich zu sein; mach aus dem Alleinsein eine Zeit der Ruhe."};
/* eine dritte Fassung nach der persönlichen Tageszahl (wird an NUM1 angehängt) */
const NUM1C={1:"Entscheide heute allein; dir selbst zu vertrauen, ist schon der halbe erste Schritt.",2:"Wart heute geduldig ab; der richtige Mensch und der richtige Moment kommen von selbst.",3:"Lach, teil, schreib heute; deine Freude ist deine schönste Einladung.",4:"Schreib dir heute eine Liste und arbeite sie der Reihe nach ab; Ordnung beruhigt dich.",5:"Wag heute ein kleines Abenteuer: einen neuen Weg, einen neuen Geschmack.",6:"Nimm dir heute Zeit für dein Zuhause und deine Lieben; die Liebe, die du gibst, kommt zurück.",7:"Geh heute auf Abstand zur Menge; Lesen und Nachdenken zeigen dir den Weg.",8:"Sei heute klar bei Geld und Arbeit; fordere ohne Scheu, was dir zusteht.",9:"Lass heute los und verzeih; eine Tür, die sich schließt, macht Platz für eine neue.",11:"Deine Intuition ist heute sehr stark; schreib den ersten Gedanken auf, der dir kommt.",22:"Mach heute ein kleines Stück eines großen Plans wahr.",33:"Bring heute jemandem etwas bei oder steh jemandem bei; deine Wärme heilt."};
for(const k in NUM1C)if(NUM1[k])NUM1[k].push(NUM1C[k]);
return {MH,PHT,TARAT,NUM1,KRT,TGT,VARA,TLD,BRIEF,UI,JPD,JDIR,DATEN};
})();
if(typeof module!=="undefined")module.exports=CESIT_DE;
/* Yedi Gök — V0.9.2.1 neue Texte (Deutsch): Geburtstag. ENTWURF, nicht eingefroren. Gleiche Schlüssel wie ek10_tr.js. Anrede „du“. */
var EK10_DE={
 kutla:"Alles Gute zum Geburtstag",
 kutlaAd:ad=>`Alles Gute zum Geburtstag, ${ad}`,
 dilek:["Möge dein neues Lebensjahr dir Ruhe und Freude bringen.","Mögen in diesem Jahr deine Herzenswünsche wahr werden.","Mögen die Menschen, die du liebst, das ganze Jahr bei dir sein.","Nimm dir dieses Jahr mehr Zeit für dich; du hast es verdient.","Möge dein neues Lebensjahr voller Gesundheit und schöner Überraschungen sein.","Heute ist dein Tag; genieß ihn."],
 sahne:d=>`Die Bühne dieses Jahres: ${d}.`,
 davet:"Die Karte deines neuen Lebensjahres ist fertig.",
 harita:"Die Karte deines neuen Lebensjahres",
 gunun:"Die Deutung für heute",
 paylas:"Geburtstagskarte teilen",
 donusGecti:t=>`Am ${t} ist die Sonne an ihren Platz bei deiner Geburt zurückgekehrt. Die Karte deines neuen Lebensjahres ist die Karte dieses Moments.`,
 donusGelecek:t=>`Am ${t} kehrt die Sonne an ihren Platz bei deiner Geburt zurück. Die Karte deines neuen Lebensjahres ist die Karte dieses Moments.`,
 yer:"Berechnet für deinen Geburtsort.",
 yukBas:"Aszendent des Jahres",
 YUK:["In diesem Jahr wirkst du mutiger; du machst den ersten Schritt.","In diesem Jahr fällt deine ruhige, verlässliche Art auf; du hast keine Eile.","In diesem Jahr bist du neugierig und gesprächig; neue Menschen und Ideen kommen.","In diesem Jahr stehen Zuhause und deine Lieben vorn; man sieht dir deine Gefühle an.","In diesem Jahr strahlst du; zeig dich ruhig.","Dieses Jahr ist zum Ordnen da; du achtest auf Details und auf deine Gesundheit.","In diesem Jahr suchst du Harmonie; Beziehungen und Schönes stehen vorn.","In diesem Jahr gehst du in die Tiefe; du redest weniger und fühlst mehr.","In diesem Jahr weitet sich dein Horizont; Reisen und Lernen rufen dich.","In diesem Jahr bist du entschlossen; woran du arbeitest, hat Bestand.","In diesem Jahr wählst du das Andere; Freunde und neue Ideen zählen.","In diesem Jahr ist deine Intuition stark; nimm dir Zeit zum Träumen und Ausruhen."],
 ayBas:"Mondzeichen",
 AY:["Deine Gefühle sind schnell und lebhaft; du sagst sofort, was du fühlst.","Deine Gefühle sind ruhig; Frieden findest du in kleinen Freuden.","In dir ist viel Bewegung; Reden und Schreiben entspannen dich.","Deine Gefühle hängen am Zuhause; Kraft holst du dir bei der Familie.","Dein Herz ist warm; dich geliebt zu fühlen, tut dir sehr gut.","Ordnung beruhigt dich; kleine Dinge zu erledigen, tut gut.","Ausgleich suchst du in deinen Beziehungen; allein sein magst du nicht.","Deine Gefühle sind tief; die Bindung zu wenigen Vertrauten wird stärker.","Du bist voller Hoffnung; neue Orte und Ideen heben deine Stimmung.","Du behältst Gefühle für dich; es freut dich, wenn sich deine Mühe lohnt.","Du willst dich frei fühlen; deine Freunde tun dir gut.","Dein Herz ist weich; Musik, Kunst und Ruhe nähren dich."],
 temaBas:"Drei Themen des Jahres",
 tema:[d=>`Bühne: ${d}. Hier spielt sich das meiste ab.`,d=>`Glück: ${d}. Hier gehen Türen am leichtesten auf.`,d=>`Mühe: ${d}. Hier braucht es Geduld, am Ende lohnt es sich.`],
 temaKisa:["Bühne","Glück","Mühe"],
 saatsiz:"Deine Geburtszeit ist nicht gespeichert, deshalb wurden Aszendent und Themen nicht berechnet.",
 numBas:"Numerologie",
 numYil:(n,t)=>`Dein neues persönliches Jahr ist die ${n}: ${t}`,
 kisiselYil:"Dein persönliches Jahr beginnt an deinem Geburtstag und dauert bis zum nächsten.",
 resimTema:"Themen deines neuen Lebensjahres",
 yaklas:n=>n===7?"Noch eine Woche bis zu deinem Geburtstag":n===1?"Morgen ist dein Geburtstag":`Noch ${n} Tage bis zu deinem Geburtstag`,
 yaklasNot:"An diesem Morgen findest du hier die Karte deines neuen Lebensjahres.",
 ayarYaklas:"Auf der Startseite Bescheid geben, wenn mein Geburtstag naht",
 ayarYaklasNot:"7 Tage vor deinem Geburtstag erscheint auf der Startseite eine kleine Notiz. Dein Handy bekommt keine Benachrichtigung.",
 yakin:ad=>`Heute hat ${ad} Geburtstag`,
 yakinDilek:["Möge das neue Lebensjahr Ruhe und Freude bringen.","Mögen in diesem Jahr die Herzenswünsche wahr werden.","Mögen die liebsten Menschen das ganze Jahr nah sein.","Möge das neue Lebensjahr voller Gesundheit und schöner Überraschungen sein."],
 yakinUyum:"Ihr zwei:",
 yakinMesaj:(ad,dilek)=>`Alles Gute zum Geburtstag, ${ad}! ${dilek}`,
 paylasKisa:"Teilen",
 kopyalandi:"Nachricht kopiert; du kannst sie überall einfügen.",
 yilDegisir:(tarih,a,b)=>`Dein persönliches Jahr wechselt an deinem Geburtstag: vor dem ${tarih} die ${a}, danach die ${b}.`
};
if(typeof module!=="undefined")module.exports=EK10_DE;
/* Yedi Gök — V0.9.3 neue Texte (Deutsch): Stimmigkeit der Deutungen. ENTWURF, nicht eingefroren. Gleiche Schlüssel wie ek11_tr.js. */
var EK11_DE={
 karsi:(s,t)=>`In der Lesart „${s}“ dagegen: ${t}.`,
 enAz:{gun:t=>`Heute fordert dich das Thema ${t} am wenigsten.`,hafta:t=>`Diese Woche fordert dich das Thema ${t} am wenigsten.`,ay:t=>`Diesen Monat fordert dich das Thema ${t} am wenigsten.`,yil:t=>`Dieses Jahr fordert dich das Thema ${t} am wenigsten.`},
 enAzCok:{gun:t=>`Heute fordern dich die Themen ${t} am wenigsten.`,hafta:t=>`Diese Woche fordern dich die Themen ${t} am wenigsten.`,ay:t=>`Diesen Monat fordern dich die Themen ${t} am wenigsten.`,yil:t=>`Dieses Jahr fordern dich die Themen ${t} am wenigsten.`},
 ustCok:{gun:t=>`Heute stehen ${t} gleichermaßen im Vordergrund.`,hafta:t=>`Diese Woche stehen ${t} gleichermaßen im Vordergrund.`,ay:t=>`Diesen Monat stehen ${t} gleichermaßen im Vordergrund.`,yil:t=>`Dieses Jahr stehen ${t} gleichermaßen im Vordergrund.`},
 altCok:t=>`${t} brauchen etwas Aufmerksamkeit.`,
 /* V0.9.3.1 (taslak): sade günlük yorum, açılış, ana sayfa */
 neden:"Warum?",ayrinti:"Die sechs Deutungen im Detail",dilEt:"Sprache",ornekDene:"Erst ein Beispiel ansehen",
 gokNot:{b:"Himmelsnotiz des Tages",t:n=>`Der Mond steht gerade in der Station ${n}`,p:a=>`Der Name bedeutet: ${a}.`},
 yedek:{h:"Dein Profil liegt nur auf diesem Handy",p:"Damit es beim Handywechsel oder beim Löschen der Browserdaten nicht verloren geht: Möchtest du eine Kopie als Datei speichern? Sie enthält auch deine Geburtsdaten.",e:"Kopie speichern",k:"Jetzt nicht"},
 /* V0.9.3.5 (taslak): günün gök olayı */
 gunOlay:{b:"Himmelsereignis des Tages",tutulma:"Finsternisse gelten als Wendepunkte: Ein Thema schließt sich, ein neues öffnet sich. Ihre Wirkung reicht über den Tag hinaus, Entscheidungen haben Zeit.",dolunay:"Bei Vollmond sind die Gefühle stärker, und etwas Begonnenes nähert sich dem Ergebnis.",yeniay:"Der Neumond gilt als Zeit der Anfänge. Ein kleiner Vorsatz genügt."},
 ve:" und ",
 hepsiNot:"Diese gemeinsame Deutung besteht aus sechs Deutungen: Mondzeichen, westlich, vedisch, chinesisch, japanisch und Numerologie. Der Aszendent zählt nicht mit.",
 dom:{persps_hepsi2:"Sechs Deutungen zusammen, Tage vergleichen"},
 tqYardim:"Schreib eine Frage, wenn du magst. Wenn du das Feld leer lässt, werden deine Karten trotzdem gedeutet.",
 yasak:["am hellsten","leuchtet","heller tag","glück ist auf deiner seite","glück hast","dein tag"],
 /* V0.9.3.6: kleine Karte nach einer langen Pause (10 Tage oder mehr); ohne Tageszahl, ohne Vorwurf */
 donus:{b:"Während du weg warst",h:a=>a?`Willkommen zurück, ${a}`:"Willkommen zurück",son:"Machen wir mit heute weiter."},
 guvence:["kein grund zur sorge","großes problem","nichts ernstes"]
};
if(typeof module!=="undefined")module.exports=EK11_DE;
/* Yedi Gök (Sieben Himmel) — V0.7.6 extra texts, German (V0.8.4). Same keys as ek2_tr.js; translated from the Turkish, "du", gender-neutral.
   1) Tomorrow's "Kurz gesagt": when tomorrow is selected, it starts with "Morgen …".
   2) Midnight note: between 00:00 and 05:00 a short note beside the date and "Gestern zeigen".
   3) A small, positive tip on ordinary days (score 3/5; nine per topic, never the same twice in a row). */
var EK2_DE={
 /* first sentence of "Kurz gesagt": tomorrow forms of the "Heute …" variants in cesit_de.js BRIEF.mood (same order as cesit_tr.js) */
 yarinMood:[
  ["Morgen kann ein etwas schwerer Tag werden; geh es vorsichtig und langsam an.","Lass es morgen langsam angehen und pass gut auf dich auf.","Nimm dir morgen weniger vor und schaff dir ein wenig Raum.","Morgen ist ein Tag der Geduld; eilige Entscheidungen können warten.","Sei morgen behutsam; kleine Schritte reichen.","Morgen ist deine Energie vielleicht niedrig; überfordere dich nicht."],
  ["Morgen wird ein ruhiger, ausgeglichener Tag.","Morgen wird ein gewöhnlicher Tag ohne Überraschungen.","Morgen ist alles an seinem Platz; vertrau deinem eigenen Rhythmus.","Morgen wird ein schlichter Tag mit wenig Auf und Ab.","Morgen nimmt alles seinen gewohnten Lauf; Routinen gelingen gut.","Morgen wird weder schwer noch leicht; es reicht, im Gleichgewicht zu bleiben."],
  ["Morgen läuft vieles wie von selbst.","Morgen hast du Rückenwind; nutze ihn.","Morgen stehen die Türen offen; fang etwas an, das du aufgeschoben hast.","Morgen ist deine Energie hoch; steck sie in etwas Sinnvolles.","Morgen ist das Glück auf deiner Seite; lass die Chancen nicht vorbeiziehen.","Morgen wird ein heller Tag; vertrau dir selbst."]],
 /* tomorrow forms of the base sentences in lang_de.js BRIEF.mood.gun */
 yarinMoodBase:["Morgen kann ein etwas anstrengender Tag werden; geh es langsam und behutsam an.","Morgen wird ein ausgeglichener, ruhiger Tag.","Morgen ist der Fluss auf deiner Seite."],
 /* in any other sentence "heute" becomes "morgen" (letter-safe borders with \p{L}, so umlauts are safe):
    "heute Abend/Nacht/Mittag/Nachmittag" → "morgen Abend …", "heute Morgen/früh" → "morgen früh",
    "heutig-" → "morgig-" (der heutige Tag → der morgige Tag), "noch heute" → "gleich morgen",
    and "Bevor der Tag zu Ende geht, …" gets "Morgen," in front */
 yarin:s=>String(s)
  .replace(/^Bevor der Tag (zu Ende geht|vorbei ist|endet|um ist), /,(m,v)=>`Morgen, bevor der Tag ${v}, `)
  .replace(/^Noch bevor der Tag (zu Ende geht|vorbei ist|endet|um ist), /,(m,v)=>`Morgen, noch bevor der Tag ${v}, `)
  .replace(/(^|[^\p{L}])([Nn])och heute(?!\p{L})/gu,(m0,_p,...a)=>_p+((m,n)=>n==="N"?"Gleich morgen":"gleich morgen")(m0.slice(_p.length),...a))
  .replace(/(^|[^\p{L}])([Hh])eute (Morgen|früh)(?!\p{L})/gu,(m0,_p,...a)=>_p+((m,h)=>h==="H"?"Morgen früh":"morgen früh")(m0.slice(_p.length),...a))
  .replace(/(^|[^\p{L}])([Hh])eute (Abend|Nacht|Mittag|Nachmittag|Vormittag)(?!\p{L})/gu,(m0,_p,...a)=>_p+((m,h,t)=>(h==="H"?"Morgen ":"morgen ")+t)(m0.slice(_p.length),...a))
  .replace(/(^|[^\p{L}])([Hh])eutig(e[nmrs]?)?(?!\p{L})/gu,(m0,_p,...a)=>_p+((m,h,e)=>(h==="H"?"Morgig":"morgig")+(e||""))(m0.slice(_p.length),...a))
  .replace(/(^|[^\p{L}])([Hh])eute(?!\p{L})/gu,(m0,_p,...a)=>_p+((m,h)=>h==="H"?"Morgen":"morgen")(m0.slice(_p.length),...a))
  .replace(/(^|[^\p{L}])([Dd])iesen Abend(?!\p{L})/gu,(m0,_p,...a)=>_p+((m,d)=>d==="D"?"Morgen Abend":"morgen Abend")(m0.slice(_p.length),...a)),
 /* app.html gyNot passes toLocaleDateString("de-…",{weekday,day,month}) → "Donnerstag, 17. Dezember" */
 gece:{not:d=>`Es ist schon nach Mitternacht; diese Deutung gilt für ${d}.`,dun:"Gestern zeigen"},
 olagan:{
  baslik:"Ein kleiner Vorschlag:",
  genel:["Spiel ein Lied, das du liebst; ruhige Tage lassen Raum für kleine Freuden.","Schick einer Freundin oder einem Freund eine kurze Nachricht; so wird ein schlichter Tag schön.","Erledige eine kleine Sache, die du aufgeschoben hast; am Abend fühlst du dich leichter.","Gönn dir zehn Minuten und brüh dir einen Tee auf.","Öffne das Fenster und atme frische Luft; auch schlichte Tage tun gut.","Sag Danke für etwas, das gut läuft; an einem ruhigen Tag fällt es leichter, es zu bemerken.","Mach am Abend einen kurzen Spaziergang; die Schritte ordnen auch die Gedanken.","Räum eine Schublade auf; wenn außen Ordnung ist, wird es auch innen leichter.","Für etwas Neues brauchst du keinen großen Tag; fang klein an."],
  ask:["Sag einem Menschen, den du liebst, einfach so etwas Liebes.","Plant gemeinsam einen schlichten Abend: ein Essen, einen Spaziergang.","Ruhige Tage sind gut für Gespräche; frag, wie der Tag war, und hör zu.","Schaut euch zusammen ein altes Foto an; gemeinsame Erinnerungen wärmen die Verbindung.","Sorg auch gut für dich; ein Herz, das sich selbst mag, trägt Liebe leichter.","Eine kleine Überraschung muss nicht groß sein; ein Zettel oder eine Blume reicht.","Wenn du allein bist, triff dich mit einem lieben Menschen; Wärme kann von überall kommen.","Leg das Handy eine Weile weg und schenk dem Menschen neben dir deine volle Aufmerksamkeit.","Schick einem Menschen, den du liebst, ein Lied; manchmal spricht Musik, wo Worte fehlen."],
  is:["Erledige die kleinste Aufgabe auf deiner Liste; der Schwung überträgt sich auf den Rest.","Biete jemandem im Team deine Hilfe an; ruhige Tage sind gut, um Beziehungen zu pflegen.","Nimm dir fünf Minuten für den Wochenplan; die nächsten Tage werden leichter.","Nimm dir ein wenig Zeit, um etwas zu lernen, das dich neugierig macht.","Räum dein Postfach ein bisschen auf; auch dein Kopf wird freier.","Schreib dir etwas auf, das gut läuft; kleine Erfolge sollen nicht vergessen werden.","Bring eine deiner Ideen zu Papier; das ist der erste Schritt, damit sie reifen kann.","Geh in der Mittagspause ein paar Minuten spazieren; danach denkst du klarer.","Schreib zwei Zeilen an jemanden, bei dem du dich noch nicht bedankt hast."],
  para:["Leg einen kleinen Betrag zur Seite; so fängt Sparen an.","Wirf einen Blick auf deine Abos; kündige, was du nicht nutzt.","Schreib die Ausgaben dieser Woche auf ein Blatt; schon das Hinsehen entlastet.","Geh mit einer Liste einkaufen; dein Geldbeutel und du werdet es dir danken.","Gib etwas, das du nicht mehr brauchst, eine neue Bestimmung: verkauf es oder schenk es jemandem, der es braucht.","Sammle deine Rechnungen an einem Ort; Ordnung bringt Ruhe.","Gönn dir etwas Kleines, das dir etwas bedeutet; eine maßvolle Freude tut gut.","Lies einen kurzen Artikel zu einem Geldthema, das dich interessiert.","Leg eine kleine Spardose für ein Ziel an und gib ihr selbst einen Namen."],
  sag:["Trink ein Glas Wasser mehr; dein Körper wird es dir danken.","Geh zehn Minuten spazieren und lass deinen Atem weit werden.","Schalte heute Abend den Bildschirm etwas früher aus; der Schlaf wird tiefer.","Lockere ein paarmal die Schultern und atme tief durch.","Gib deiner Mahlzeit eine Handvoll Grünes oder etwas Obst dazu.","Beweg dich ein wenig zu einem Lied, das du magst.","Wenn die Sonne scheint, halte dein Gesicht ein paar Minuten in ihr Licht.","Mach eine kurze Pause und schau in die Ferne; auch die Augen wollen sich ausruhen.","Mach vor dem Schlafen ein paar Dehnübungen und lass deinen Körper weich werden."]}
};
if(typeof module!=="undefined")module.exports=EK2_DE;
/* Yedi Gök — V0.8.5/V0.8.6, zusätzliche Texte (Deutsch, "du"). Gleiche Schlüssel wie ek3_tr.js. */
var EK3_DE={
 dilNet:"Für diese Sprache brauchst du beim ersten Öffnen einmal Internet. Versuch es noch einmal, wenn du verbunden bist; danach geht sie auch offline.",
 dilIner:"Wird geladen…",
 arsiv:(n,m)=>`${n} ältere Legungen wurden zusammengefasst: Deine Tageskarten bleiben im Kalender${m?`, ${m===1?"deine Notiz bleibt":`deine ${m} Notizen bleiben`} erhalten`:""}.`
};
if(typeof module!=="undefined")module.exports=EK3_DE;
/* Yedi Gök — V0.8.7, Zusatztexte (Deutsch): Deine Sternenkarte und Nachtlicht. Gleiche Schlüssel wie ek4_tr.js. */
var EK4_DE=(function(){
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
return {
 gece:"Nachtlicht",
 yk:{
  baslik:"Deine Sternenkarte",
  giris:"Eine Karte aus deinem Horoskop. Die sechs Werte ergeben bei allen zusammen 36; nur die Verteilung ist anders. Tippe auf die Karte, dann dreht sie sich: Auf der Rückseite steht, woher jeder Wert kommt.",
  cevir:"Karte umdrehen",
  paylas:"Karte teilen",
  once:"Speichere zuerst dein Profil, um deine Karte zu sehen.",
  albumBas:"Karten von Freunden",
  albumAcik:"Wenn dir jemand den Link zu seinem Profil schickt, wird die Karte hier gesammelt. Tippe auf eine Karte, dann liegen beide Karten nebeneinander.",
  albumBos:"Noch keine Karten von Freunden. Wenn dir jemand über „Profil-Link senden“ im Bereich Teilen seinen Link schickt, erscheint die Karte hier.",
  uyumBas:"Zwei Karten nebeneinander",
  kapat:"Schließen",
  kartRol:"Karte",
  kartEtiket:ad=>`Sternenkarte: ${ad}`,
  adsiz:"Deine Sternenkarte",
  deg:{guc:"Kraft",caz:"Charme",zek:"Kommunikation",sez:"Intuition",san:"Glück",day:"Ausdauer"},
  pl:{"Güneş":"die Sonne","Ay":"der Mond","Merkür":"Merkur","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptun","Plüton":"Pluto"},
  plIle:q=>({"Venüs":"Venus","Jüpiter":"Jupiter","Mars":"Mars","Satürn":"Saturn"})[q]||q,
  aci:{kavusum:"in Konjunktion mit",altmislik:"im Sextil zu",kare:"im Quadrat zu",ucgen:"im Trigon zu",karsit:"in Opposition zu"},
  aciAd:{kavusum:"Konjunktion",altmislik:"Sextil",kare:"Quadrat",ucgen:"Trigon",karsit:"Opposition"},
  loc:s=>((typeof LANG!=="undefined"&&LANG&&LANG.LOC)||LANG_DE.LOC)[s],
  sign:s=>((typeof LANG!=="undefined"&&LANG&&LANG.SIGNS)||LANG_DE.SIGNS)[s],
  tur:["Feuerkarte","Erdkarte","Luftkarte","Wasserkarte"],
  el:["Feuer","Erde","Luft","Wasser"],
  uc:["Sonne","Mond","Aszendent"],
  nadir:"Selten",
  nadirImza:"Seltenes Merkmal:",
  imzaBas:"Merkmal:",
  altSol:"Yedi Gök · Sternenkarte",
  toplam:n=>`zusammen ${n}`,
  nedenBas:"Woher die Werte kommen",
  yukBas:"Merkmal des Aszendenten:",
  saatYok:"Die Geburtszeit ist nicht bekannt, deshalb hat die Karte keinen Aszendenten und keine Häuser; die Werte kommen aus den Zeichen der Planeten und den Aspekten zwischen ihnen.",
  neden:{
   dom:({P,L})=>`${cap(P)} ${L}, im eigenen Zeichen`,
   exa:({P,L})=>`${cap(P)} ${L}, in der Erhöhung`,
   det:({P,L})=>`${cap(P)} ${L}, im Exil: wirkt auf Umwegen, über Kompromisse`,
   fal:({P,L})=>`${cap(P)} ${L}, im Fall: braucht Zeit, um sich zu zeigen`,
   kose:({P,h})=>`${cap(P)} im ${h}. Haus, an einer Achse des Horoskops`,
   ard:({P,h})=>`${cap(P)} im ${h}. Haus, auf festem Boden`,
   dus:({P,h})=>`${cap(P)} im ${h}. Haus, wirkt im Hintergrund`,
   sev:({P,h})=>`${cap(P)} im ${h}. Haus, im Haus der Freude`,
   aciI:({P,Q,ac})=>`${cap(P)} ${ac} ${Q}: bekommt Rückenwind`,
   aciZ:({P,Q,ac})=>`${cap(P)} ${ac} ${Q}: wird durch Mühe stärker`,
   cazimi:({P})=>`${cap(P)} im Herzen der Sonne (Cazimi)`,
   yanik:({P})=>`${cap(P)} sehr nah an der Sonne (verbrannt): überlässt der Sonne das Licht`,
   dolu:()=>`Der Mond ist fast voll: die Intuition ist offen und sichtbar`,
   yeni:()=>`Der Mond ist fast neu: die Intuition arbeitet leise, von innen`,
   retro:({P})=>`${cap(P)} ist rückläufig: wirkt nach innen`,
   gorece:({P,L,yon})=>yon>0?`${cap(P)} ${L}; freier als die anderen Planeten`:`${cap(P)} ${L}; ruhig, in diesem Horoskop führen andere Planeten`,
   denge:({P,L})=>`${cap(P)} ${L}, im Gleichgewicht`
  },
  imza:{
   yigin5:({S,n})=>`${n} Planeten zusammen im Zeichen ${S}`,
   yigin:({S,n})=>`${n} Planeten versammelt im Zeichen ${S}`,
   cazimi:({P})=>`${cap(P)} im Herzen der Sonne (Cazimi)`,
   tamDolunay:()=>"Geboren bei exaktem Vollmond",
   tamYeniay:()=>"Geboren bei exaktem Neumond",
   dolunay:()=>"Geboren nahe am Vollmond",
   yeniay:()=>"Geboren nahe am Neumond",
   elementTek:({E,n})=>`${n} der sieben Planeten in ${E}zeichen`,
   buyukUcgen:({E})=>`Großes Trigon (in ${E}zeichen)`,
   kendi:({P,S})=>`${cap(P)} im eigenen Zeichen (${S})`,
   yucelim:({P,S})=>`${cap(P)} in der Erhöhung (${S})`,
   karsilikli:({A,B})=>`${cap(A)} und ${B} jeweils im Zeichen des anderen (Rezeption)`,
   yukselende:({P})=>`${cap(P)} am Aszendenten`,
   tepede:({P})=>`${cap(P)} am höchsten Punkt des Himmels (MC)`,
   element:({E,n})=>`Stärkstes Element: ${E} (${n} Planeten)`
  },
  yukImza:[
   "Deine Energie geht dir voraus; oft bist du die Person, die als Erste loslegt.",
   "Du wirkst ruhig und vertrauenswürdig; neben dir werden andere langsamer.",
   "Deine Neugier sieht man dir an; ein Gespräch anzufangen fällt dir leicht.",
   "Du hinterlässt einen sanften, fürsorglichen ersten Eindruck; andere öffnen sich dir.",
   "Wenn du einen Raum betrittst, fällst du auf; deine Wärme füllt ihn aus.",
   "Du wirkst sorgfältig und aufmerksam; das Detail siehst du zuerst.",
   "Du hast etwas Anmutiges und Ausgleichendes; du baust Brücken zwischen Menschen.",
   "Dein Blick ist tief und ruhig; du sprichst wenig und verstehst viel.",
   "Du wirkst offen und fröhlich; den neuen Weg schlägst meist du vor.",
   "Du wirkst ernst und verlässlich; Verantwortung findet von selbst zu dir.",
   "Du hast etwas Eigenes und Freies; den unerwarteten Gedanken sprichst du aus.",
   "Dein erster Eindruck ist sanft und verträumt; du spürst sofort, was andere fühlen."
  ],
  uyum:{
   el:{ayni:"Eure Sonnen stehen im selben Element: ihr seht die Welt mit ähnlichen Augen.",tamam:"Eure Sonnen stehen in Elementen, die sich nähren: einer bringt den anderen leicht in Bewegung.",farkli:"Eure Sonnen stehen in verschiedenen Elementen: ihr bringt einander einen neuen Blick."},
   ay:{ayni:"Eure Monde stehen im selben Element: eure Gefühlsbedürfnisse ähneln sich.",tamam:"Eure Monde stehen in verträglichen Elementen: ihr beruhigt einander leicht.",farkli:"Eure Monde stehen in verschiedenen Elementen: Gefühle in Worte zu fassen hilft euch."},
   enler:(a,da,va,b,db,vb)=>`${a}: stärkster Wert ${da} (${va}). ${b}: stärkster Wert ${db} (${vb}).`,
   ortak:d=>`Bei euch beiden ist ${d} hoch: hier sprecht ihr dieselbe Sprache.`,
   tamam:"Eure stärksten Werte sind verschieden: ihr ergänzt einander.",
   vm:(a,b,ad,zor,ac)=>`Venus (${a}) ${ac} Mars (${b}): ${zor?"eine starke Anziehung, mit etwas Reibung":"eine leichte, natürliche Anziehung"}.`
  },
  paylasBas:"STERNENKARTE",
  albumeEkle:"Nur zu den Karten von Freunden",
  albumeEklendi:ad=>`${ad} ist jetzt bei den Karten von Freunden; dein Profil bleibt offen.`
 }
};
})();
if(typeof module!=="undefined")module.exports=EK4_DE;
/* Yedi Gök — V0.8.9: Texte der visuellen Überarbeitung (Deutsch). Seit V0.9.0 eingefroren. Gleiche Schlüssel wie ek5_tr.js. */
var EK5_DE={
 daha:"Mehr",
 ayarlar:"Einstellungen",
 ayarlarP:"Sprache, Interessen, Schriftgröße und Aussehen",
 ayarlaraGit:"Einstellungen",
 bugun:"Heute",
 puanEt:(n,k)=>`Tageswert ${n} von 5: ${k}`,
 bugunTum:"Der ganze Tag",
 kartlarEt:"Ein kurzer Blick auf heute",
 gunKart:"Tageskarte",
 gunKartP:"Zieh eine Karte; sie bleibt den ganzen Tag gleich",
 ay:"Mond",
 ayP:(loc,faz)=>`${faz} ${loc}`,
 olay:"Demnächst am Himmel",
 masal:"Die Geschichte für heute Nacht",
 hosP:"Gib deine Geburtsdaten einmal ein, dann wartet jeden Morgen deine eigene Deutung auf dich.",
 kar:{
  adim:(i,n)=>`Schritt ${i} von ${n}`,
  ilerleme:"Fortschritt",
  dilSoru:"In welcher Sprache sprechen wir?",
  deger:[["Kostenlos","Keine bezahlten Wahrsager, keine Credits, kein Abo."],["Ohne Anmeldung","Keine Mitgliedschaft, keine E-Mail."],["Ohne Internet","Nach dem ersten Start funktioniert es auch ohne Internet."],["Fünf Systeme in einem","Westliche, vedische, chinesische und japanische Astrologie, Numerologie, dazu Tarot."]],
  gizli:"Alles wird auf diesem Handy berechnet; deine Daten gehen nirgendwohin.",
  dogumSoru:"Wann und wo bist du geboren?",
  dogumP:"Dein Horoskop wird aus diesen Angaben berechnet. Nur Name und Geburtsdatum sind Pflicht.",
  saatYok:"Du kennst deine Geburtszeit nicht? Setz das Häkchen; alles außer Aszendent und Häusern funktioniert.",
  ilgiSoru:"Was interessiert dich am meisten?",
  ilgiP:"Danach richten sich deine erste Deutung und die Startseite. Später kannst du es in den Einstellungen ändern.",
  ileri:"Weiter",
  geri:"Zurück",
  ornek:"Erst ein Beispiel ansehen",
  gec:"Jetzt nicht",
  dilIndiriliyor:"Sprachpaket wird geladen…",
  dilHata:"Das Sprachpaket wurde nicht geladen. Prüfe deine Internetverbindung und versuch es noch einmal.",
  yeniden:"Noch einmal versuchen"
 },
 durum:{
  hataB:"Dieser Bereich ließ sich nicht öffnen",
  hataP:"Deine Daten sind noch da; nichts wurde gelöscht. Meist hilft es, die Seite neu zu laden.",
  yenile:"Seite neu laden"
 },
 tema:{
  baslik:"Thema ausprobieren",
  aciklama:"Drei Entwürfe. Tipp einen an, und alle Bildschirme wechseln sofort. Die Wahl bleibt nur auf diesem Handy.",
  A:["Violette Nacht","Das heutige Violett, verfeinert"],
  B:["Nachtblau und Gold","Die Farben des Startbildschirms"],
  C:["Morgendämmerung","Meeresblau vor Sonnenaufgang"]
 }
};
if(typeof module!=="undefined")module.exports=EK5_DE;
/* Yedi Gök — neue Texte V0.9.0 (Deutsch). Mit V0.9.1 eingefroren. Gleiche Schlüssel wie ek6_tr.js. */
var EK6_DE={
 konuT:"Deine Deutung für heute",
 yasal:{bag:"Datenschutz und Bedingungen",ac:"Datenschutz, Nutzungsbedingungen und Kontakt (öffnet in neuem Tab)"},
 tasi:{
  baslik:"Yedi Gök hat eine neue Adresse",
  metin:a=>`Yedi Gök ist jetzt unter ${a} zu finden. Deine Profile, Legungen und Notizen liegen auf diesem Handy und ziehen nicht von selbst um. Mit einem Tippen nimmst du sie mit; nichts geht an einen Server.`,
  dugme:"Meine Daten mitnehmen",
  buyuk:"Deine Daten waren zu groß für einen Link und wurden als Umzugsdatei gespeichert. Öffne unter der neuen Adresse Profil → Profil-Sicherung → Importieren und wähle diese Datei.",
  git:a=>`${a} öffnen`,
  hataB:"Umzug ließ sich nicht öffnen",
  hata:"Die Daten konnten nicht gelesen werden. Tippe unter der alten Adresse noch einmal auf „Meine Daten mitnehmen“.",
  gelenB:"Deine Daten sind da",
  gelenP:(p,f)=>`Von der alten Adresse: ${p} ${p===1?"Profil":"Profile"}${f?`, ${f} ${f===1?"Legung":"Legungen"}`:""}. Auf dieses Handy übernehmen?`,
  al:"Übernehmen",
  vazgec:"Abbrechen",
  tamam:"OK",
  bitti:"Deine Daten sind übernommen, Yedi Gök startet neu."
 }
};
/* Yedi Gök — V0.9.1 new texts (German). Frozen with V0.9.1.1. Same keys as ek7_tr.js. */
var EK7_DE={
 renk:{baslik:"Farbthema",not:"Deine Wahl bleibt nur auf diesem Handy.",varsayilan:"Standard"}
};
if(typeof module!=="undefined")module.exports=EK7_DE;
/* Yedi Gök — V0.9.1.2 new texts (German). Frozen in V0.9.1.3 (approved); the night greeting (22–05) is the evening one. Same keys as ek8_tr.js. */
var EK8_DE={
 selam:{sabah:"Guten Morgen",ogle:"Guten Tag",aksam:"Guten Abend",gece:"Guten Abend"},
 selamAd:(s,ad)=>`${s}, ${ad}`,
 masal:{etiket:"Gutenachtgeschichte auf dem Startbildschirm",not:"Wenn an, erscheinen auf dem Startbildschirm die Geschichte dieser Nacht und an besonderen Nächten die Einladung. Die Geschichten sind immer in der Bibliothek."}
};
if(typeof module!=="undefined")module.exports=EK8_DE;
/* Yedi Gök — V0.9.1.3 new texts (German). Not frozen yet: frozen after review. Same keys as ek9_tr.js. */
var EK9_DE={
 benim:"Das bin ich",
 kaydedildi:ad=>`Profil von ${ad} gespeichert.`
};
if(typeof module!=="undefined")module.exports=EK9_DE;
/* Yedi Gök (Sieben Himmel) — German texts of the V0.7.5 "30-day release" additions (V0.8.4; V0.7.4 tone: "du", short, warm, no false promises).
   Daily reading "what changed today", background influences, topic tips, first-launch question, settings, tarot journal, sky events.
   Same keys as ek_tr.js. Planet names that arrive as Turkish keys are rendered through PN. Every sentence to the reader is gender-neutral.
   Houses are written "dein 7. Haus" / "im 7. Haus" (the number arrives bare). Topic names arrive from lang_de TOPS and are used
   without an article ("im Bereich Liebe"), so their gender never matters. */
var EK_DE=(function(){
const TOPN={ask:"Liebe",is:"Arbeit",para:"Geld",sag:"Energie",genel:"Der Tag"};
const PN={"Güneş":"Sonne","Ay":"Mond","Merkür":"Merkur","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptun","Plüton":"Pluto"};
const pn=p=>PN[p]||p,cap=s=>{s=String(s);return s.charAt(0).toLocaleUpperCase("de")+s.slice(1)};
/* past participle → present tense, for TX.bgChg in lang_de ("… ist ins 5. Haus gewechselt (…): …" → "… wechselt ins 5. Haus (…): …") */
const PRES={gewechselt:"wechselt",gezogen:"zieht",gewandert:"wandert",gekommen:"kommt",gegangen:"geht",getreten:"tritt",eingetreten:"tritt … ein",betreten:"betritt",gerückt:"rückt",übergegangen:"geht … über"};
const fut=s=>{s=String(s);const i=s.search(/ \(|: /),head=i<0?s:s.slice(0,i),tail=i<0?"":s.slice(i);
 const h2=head.replace(/(^|[^\p{L}])(ist|hat) (.+?) (gewechselt|gezogen|gewandert|gekommen|gegangen|eingetreten|getreten|betreten|gerückt|übergegangen)(?!\p{L})/u,(m0,_p,...a)=>_p+((m,a,mid,pp)=>{const v=PRES[pp];return v.indexOf("…")<0?`${v} ${mid}`:`${v.split(" … ")[0]} ${mid} ${v.split(" … ")[1]}`})(m0.slice(_p.length),...a));
 return h2+tail};
return {
 /* A1 · daily reading: first, what changed today */
 degisti:"Was hat sich heute geändert?",
 fark:(t,a,b)=>t==="genel"?(a===b?`Wie gestern: ${b}/5.`:`Gestern ${a}/5, heute ${b}/5.`):(a===b?`${TOPN[t]}: wie gestern, ${b}/5.`:`${TOPN[t]}: gestern ${a}/5, heute ${b}/5.`),
 ayGecti:(h,dom)=>`Heute ist der Mond in dein ${h}. Haus gewechselt: ${dom}.`,
 ayKaldi:(h,dom)=>`Der Mond steht noch in deinem ${h}. Haus.`,
 acilar:"Aspekt des Tages",
 /* V0.7.5 (fix): if the chosen day is not today, the comparison follows it: for tomorrow "Was ändert sich morgen?", "heute X, morgen Y" (rel: chosen day − today) */
 degistiR:r=>r===0?"Was hat sich heute geändert?":r===1?"Was ändert sich morgen?":r===-1?"Was hat sich gestern geändert?":r>1?"Was ändert sich an dem Tag?":"Was hat sich an dem Tag geändert?",
 farkR:(t,a,b,r)=>{const x=r===0?"gestern":r===1?"heute":r===-1?"vorgestern":"am Vortag",y=r===0?"heute":r===1?"morgen":r===-1?"gestern":"an dem Tag",z=r===0?"gestern":r===1?"heute":"am Vortag";
  return t==="genel"?(a===b?`Wie ${z}: ${b}/5.`:`${cap(x)} ${a}/5, ${y} ${b}/5.`):(a===b?`${TOPN[t]}: wie ${z}, ${b}/5.`:`${TOPN[t]}: ${x} ${a}/5, ${y} ${b}/5.`)},
 ayGectiR:(h,dom,r)=>r===0?`Heute ist der Mond in dein ${h}. Haus gewechselt: ${dom}.`:r===1?`Morgen wechselt der Mond in dein ${h}. Haus: ${dom}.`:r===-1?`Gestern ist der Mond in dein ${h}. Haus gewechselt: ${dom}.`:r>1?`An dem Tag wechselt der Mond in dein ${h}. Haus: ${dom}.`:`An dem Tag ist der Mond in dein ${h}. Haus gewechselt: ${dom}.`,
 acilarR:r=>r===0?"Aspekt des Tages":r===1?"Aspekt von morgen":r===-1?"Aspekt von gestern":"Aspekt an dem Tag",
 ayniSeviyeR:r=>r===0?"Gleiche Stufe wie gestern.":r===1?"Gleiche Stufe wie heute.":"Gleiche Stufe wie am Vortag.",
 /* turns lang_de TX.bgChg (past: "… ist ins 5. Haus gewechselt …") into the present for days ahead; only the part before " (" or ": " is touched */
 gelecek:s=>fut(s),
 gunun:"Einfluss des Tages",
 /* A1 · long-lasting influences: shown in full once a week, folded on other days */
 arka:n=>`Hintergrund (${n})`,
 arkaTam:"Lang anhaltende Einflüsse",
 arkaNot:"Diese Einflüsse halten wochenlang an. Einmal pro Woche werden sie hier ausführlich erklärt; an den anderen Tagen bleiben sie unter „Hintergrund“ eingeklappt.",
 ayArka:"Einflüsse, die den ganzen Monat wirken",
 ayArkaNot:"Diese Zeilen bleiben den ganzen Monat gleich. Einmal im Monat werden sie hier ausführlich erklärt; an den anderen Tagen bleiben sie unter „Hintergrund“ eingeklappt.",
 konumlar:"Wo die Planeten stehen",
 ayniSeviye:"Gleiche Stufe wie gestern.",
 surer:"Die Stimmung hält an",
 sakin:["Heute sticht bei diesem Thema kein neuer Einfluss hervor; alles nimmt seinen gewohnten Lauf.","In diesem Bereich zeigt sich heute keine neue Bewegung; der Rhythmus von gestern geht weiter.","Nichts Neues am Himmel berührt dieses Thema; vertrau deinem eigenen Rhythmus.","Der Himmel ist heute still bei diesem Thema; geh deinen eigenen Weg.","In diesem Bereich gibt es heute weder Schub noch Bremse.","Kein neuer Einfluss; die Ordnung von gestern genügt.","Auf dieses Thema fällt heute kein besonderes Zeichen; ein gewöhnlicher Tag.","Der Himmel lässt dich heute bei diesem Thema ganz bei dir."],
 kisa:["schwer","etwas schwer","normal","gut","sehr gut"],
 /* V0.7.5 (fix): when the score isn't 3 we don't say "the sky is quiet"; if nothing changed since yesterday, the lasting reason is given */
 surenP:[(t,b)=>`Im Bereich ${t} wirkt eine anhaltende Unterstützung: ${b}.`,(t,b)=>`Heute nichts Neues, aber ein anhaltender Einfluss tut dem Bereich ${t} gut: ${b}.`,(t,b)=>`Ein Einfluss, der schon ein paar Tage anhält, stärkt diesen Bereich: ${b}.`],
 surenN:[b=>`Ein anhaltender Einfluss macht es etwas schwerer: ${b}.`,b=>`Heute keine neue Schwierigkeit, aber ein anhaltender Einfluss ist spürbar: ${b}.`,b=>`Ein Einfluss, der schon ein paar Tage anhält, bremst diesen Bereich ein wenig: ${b}.`],
 surenBas:"Anhaltender Einfluss",
 /* in the Moon-sign and Ascendant views aspects don't count towards the score; don't show an aspect above and then say "nothing new" */
 aciPuansizS:"Der Wert ist hier normal: Den Aspekt oben spürst du vielleicht, aber in dieser Sichtweise ändert er den Wert nicht.",
 aciPuansizW:"In dieser Sichtweise ergibt sich der Wert daraus, in welchen Häusern Mond und Planeten stehen; Aspekte zählen nicht. Gerade schiebt oder bremst keine Hausstellung diesen Bereich.",
 surGun:n=>n<=0?"Heute ist der letzte Tag dieses Einflusses.":n>=14?"Dieser Einfluss hält länger als zwei Wochen an.":n===1?"Dieser Einfluss hält noch einen Tag an.":`Dieser Einfluss hält noch ${n} Tage an.`,
 /* A1 · topic tips (so the same sentence doesn't come every day; the first is the V0.7.4 sentence) */
 tip:{
  ask:["Wenn du etwas sagen möchtest, warte auf einen ruhigen Moment; es eilt nicht.","Heute sagt eine kleine Aufmerksamkeit mehr als große Worte.","Nimm dir Zeit zum Zuhören; Nähe beginnt oft genau dort.","Sei auch zu dir selbst gut; Liebe beginnt bei dir.","Wenn du eine Nachricht schreiben willst, schreib sie, wie sie kommt, und überlass den Rest der Zeit.","Sag einem Menschen, den du liebst, heute in einem Satz, warum er dir so viel bedeutet.","Hör auf zu vergleichen; deine Beziehung geht ihr eigenes Tempo.","Sich gemeinsam an einen Moment zu erinnern, frischt die Nähe auf.","Wenn es eine Kränkung gibt, denk zuerst an deinen eigenen Anteil und sprich dann.","Das Handy eine Weile wegzulegen und jemandem die volle Aufmerksamkeit zu schenken, tut gut."],
  is:["Heute tut es besser, eine Aufgabe abzuschließen, als fünf anzufangen.","Scheu dich nicht, um Hilfe zu bitten; die richtige Frage an die richtige Person verkürzt den Weg.","Teil deinen Tag in kleine Stücke; gönn dir nach jedem eine Atempause.","Mach deine Arbeit sichtbar: Teil in einer kurzen Notiz, was du geschafft hast.","Steht ein schwieriges Gespräch an, kläre zuerst für dich, was du willst.","Gib die erste Stunde des Tages der schwersten Aufgabe; der Rest wird leichter.","Fang nichts Neues an, bevor du das Fertige abgeschlossen hast.","Schreib dir vor einem Meeting zwei Sätze auf.","Beantworte E-Mails gesammelt zu festen Zeiten.","Wenn du festhängst, hilft eine kurze Pause mehr als stundenlanges Erzwingen."],
  para:["Vor einem Kauf eine Nacht zu warten, kann eine gute Gewohnheit sein.","Schon ein kleines Polster beruhigt; wichtig ist die Regelmäßigkeit, nicht der Betrag.","Eine Rechnung oder eine offene Forderung zu klären, kann heute das Beste sein, was du tust.","Wenn du über einen Preis verhandelst, schreib dir deine Zahl vorher auf; so bleibst du leichter ruhig.","Steht eine große Geldentscheidung an, besprich sie noch einmal mit jemandem, dem du vertraust.","Fünf Minuten Blick auf die Ausgaben dieser Woche reichen.","Prüf, ob es ein vergessenes Abo oder eine automatische Abbuchung gibt.","Denk noch einmal über den Unterschied zwischen Brauchen und Wollen nach.","Setz dir ein kleines Ziel und feiere, wenn du es erreichst.","Wenn du etwas verliehen hast oder dir etwas zusteht, erinnere freundlich daran."],
  sag:["Schon ein Glas Wasser und ein kurzer Spaziergang machen einen Unterschied.","Hör auf deinen Körper; wenn du müde bist, gehört eine Pause auch zur Arbeit.","Geh ein paarmal vom Bildschirm weg, lockere die Schultern und atme tief.","Schütze deinen Schlaf; die Energie von morgen sammelt sich heute Nacht.","Wenn dich etwas schon lange belastet, schieb das Gespräch mit deiner Ärztin oder deinem Arzt nicht auf.","Lockere im Lauf des Tages ein paarmal Schultern und Nacken.","Lass keine Mahlzeit aus; regelmäßiges Essen hält deine Energie im Gleichgewicht.","Versuch heute, ein paar Minuten im Tageslicht zu verbringen.","Leg den Bildschirm vor dem Schlafen etwas früher weg.","Die Treppe zu nehmen oder eine Haltestelle zu Fuß zu gehen, ist ein kleiner, aber guter Schritt."]},
 /* A1 · lines that stay the same all month, and tip variants in the Eastern views */
 ayBoyu:"Stimmung des Monats",
 /* D · first-launch question and settings */
 ilgi:{soru:"Was interessiert dich am meisten?",aciklama:"Danach richte ich deine Startseite und deine erste Deutung aus. Du kannst es später jederzeit unter Profil in den Einstellungen ändern.",gec:"Jetzt überspringen",
  secenek:[["ask","Liebe","Deine Tagesdeutung beginnt mit der Liebe; „Karten befragen“ und die Tageskarte stehen vorn."],["is","Arbeit und Geld","Deine Tagesdeutung beginnt mit der Arbeit; deine Deutungen und „Mein Himmelsbericht“ stehen vorn."],["tarot","Tarot","Die Tageskarte und „Karten befragen“ ganz oben."],["gok","Der Himmel fasziniert mich","Himmelsereignisse und das Rad des Tages stehen vorn; Deutungen beginnen mit der westlichen Sicht."],["dogu","Östliche Traditionen","Deutungen beginnen mit der chinesischen Sicht; das Rad des Tages steht vorn."]]},
 ayar:{yazi:"Schriftgröße",kucult:"Schrift kleiner",buyut:"Schrift größer",cark:"Im Rad des Tages",carkB:[["renk","Farbe des Tages"],["melek","Engelszahlen"],["aytakvim","Mondkalender"],["menzil","Mondstation"]],
  ana:"Kästen auf der Startseite",anaB:[["gun","Rad des Tages"],["rapor","Mein Himmelsbericht"],["tut","Himmel und Finsternisse"],["kut","Bibliothek"],["zaman","Neue Deutung"],["daily","Tageskarte"],["tsoru","Karten befragen"],["paylas","Teilen"]],
  not:"Ausblenden löscht nichts; setzt du das Häkchen wieder, kommt der Bereich genau so zurück. Diese Einstellungen werden nur auf diesem Handy gespeichert."},
 /* C · Sky events */
 gok:{
  baslik:"Himmelsereignisse",
  giris:"Was in den nächsten Monaten am Himmel geschieht: rückläufige Planeten, Vollmonde und Neumonde, die Wenden der Jahreszeiten und Finsternisse. Daneben steht jeweils, in welches Haus deines Horoskops es fällt.",
  geri:p=>`${pn(p)} rückläufig`,
  geriAra:(a,b)=>`${a} → ${b}`,
  geriNow:b=>`jetzt rückläufig; ab ${b} wieder direkt`,
  geriNe:{"Merkür":"Prüf Nachrichten, Reisen und Verträge lieber zweimal; eine gute Zeit, um zu einer alten Sache zurückzukehren.","Venüs":"Zeit, in Liebe und Geld auf das Vergangene zu schauen; es hilft, mit großen Anschaffungen und dem Sprung in eine neue Beziehung ein wenig zu warten.","Mars":"Die Energie wendet sich nach innen; statt einen neuen Streit oder ein neues Vorhaben zu beginnen, bring zu Ende, was halb fertig ist."},
  dolunay:"Vollmond",yeniay:"Neumond",
  mevsim:{ilkbahar:"Frühlings-Tagundnachtgleiche",yaz:"Sommersonnenwende",sonbahar:"Herbst-Tagundnachtgleiche",kis:"Wintersonnenwende"},
  burcta:s=>`Mond ${s}`,
  evde:(h,t)=>`In deinem Horoskop im ${h}. Haus: ${t}.`,
  evYok:"Um zu sehen, in welches Haus deines Geburtshoroskops diese Ereignisse fallen, gib zuerst deine Geburtsdaten ein.",
  not:"Daten und Uhrzeiten folgen der Ortszeit deines Handys und wurden mit Astronomy Engine berechnet. Eine Rückläufigkeit beginnt und endet an den Tagen, an denen der Planet am Himmel stillzustehen scheint; das kann um einen Tag abweichen.",
  teaser:(n,d)=>d<=0?`heute: ${n}`:d===1?`morgen: ${n}`:`${n}, in ${d} Tagen`,
  teaserNow:(n,d)=>d<=0?`${n}, ab heute wieder direkt`:`${n}; in ${d} Tagen wieder direkt`,
  ilk:{dolunay:"Bei Vollmond stehen Sonne und Mond an zwei entgegengesetzten Enden des Himmels, und der Mond zeigt dir sein ganzes Gesicht. Früher galt diese Nacht als der Moment, in dem etwas reif und sichtbar wird. Schau heute Nacht auf etwas, das du vor einem Monat begonnen hast, eine Aufgabe oder ein Gefühl: Wo ist es angekommen?",
   yeniay:"Bei Neumond steht der Mond an derselben Stelle wie die Sonne und verschwindet vom Himmel. Eine stille, dunkle Nacht des Anfangs. Früher legte man neue Vorhaben, Wünsche und Absichten in diese Nacht. Eine gute Nacht, um eine kleine Absicht auf ein Blatt Papier zu schreiben.",
   geri:"Ein Planet läuft nicht wirklich „rückwärts“; während die Erde ihn auf ihrer Bahn überholt, scheint er eine Weile am Himmel zurückzugleiten. Die Astrologie sieht diese Zeiten als Gelegenheit, bei den Themen dieses Planeten zurückzuschauen, statt nach vorn zu stürmen."}},
 /* A4 · Wheel of the Day: explanations that don't change sit under this after the first week */
 nasil:"So liest du es",
 /* A3 · tarot */
 tarot:{
  /* E · tarot journal: notes, end-of-month summary, calendar of daily cards */
  gunluk:{not:"Deine Notiz",notYer:"Woran hat dich diese Legung denken lassen, und was ist danach passiert? Schreib dir eine kurze Notiz.",notKaydet:"Notiz speichern",notOk:"Deine Notiz ist gespeichert. Sie ist auch in deiner Profilsicherung enthalten.",notSil:"Notiz löschen",notIz:"✎",
   ozetAy:a=>`Dein Rückblick: ${a}`,ozet30:"Rückblick auf deine letzten 30 Legungen",
   sayi:n=>n===1?"In diesem Zeitraum hast du 1 Legung gemacht.":`In diesem Zeitraum hast du ${n} Legungen gemacht.`,enCok:l=>`Deine häufigsten Karten: ${l}.`,kez:n=>n===1?"einmal":n===2?"zweimal":`${n}-mal`,
   oran:(m,r)=>`${m} % deiner Karten kamen aus der Großen Arkana, ${r} % lagen umgekehrt.`,konu:k=>`Am häufigsten hast du nach ${k} gefragt.`,
   KONU:{genel:"allgemeinen Themen",ask:"der Liebe",is:"der Arbeit",para:"dem Geld"},
   sicak:{buyuk:"Dass die Große Arkana so oft erscheint, deutet auf eine Zeit hin, in der wichtige Themen in deinem Leben zu Wort kommen.",
    ters:"Dass oft umgekehrte Karten erscheinen, kann eine Zeit beschreiben, in der du nach innen schaust und manche Blockaden bemerkst; auch Bemerken ist ein Schritt nach vorn.",
    denge:"Deine Karten sind eine ausgewogene Mischung; dein Leben scheint in seinem eigenen Tempo zu fließen.",
    kapanis:"Danke für die Zeit, die du dir selbst geschenkt hast. Die Karten sind nur ein Spiegel; den Weg gehst du."},
   takvim:"Kalender der Tageskarten",takvimBos:"In diesem Monat wurde noch keine Tageskarte gezogen.",onceki:"← Voriger Monat",sonraki:"Nächster Monat →",
   qrNot:"Dieser QR-Code enthält auch deine Tarot-Notizen; nutze ihn nur, um sie auf dein eigenes Gerät zu übertragen.",qrNotlu:n=>n===1?"Auch 1 Tarot-Notiz wurde übertragen.":`Auch ${n} Tarot-Notizen wurden übertragen.`},
  /* when the card of the day comes up reversed (the first is the V0.7.4 sentence) */
  rev:["Die Karte liegt umgekehrt: Ihre Energie ist da, aber blockiert oder nach innen gewandt. Heute genügt es, das zu bemerken; du musst nichts erzwingen.",
   "Die Karte liegt umgekehrt, und das ist keine schlechte Nachricht. Diese Energie arbeitet heute eher im Inneren, also hab es draußen nicht eilig.",
   "Eine umgekehrte Karte ist wie eine sanfte Bremse: Etwas braucht noch ein wenig Zeit zum Reifen. Hab Geduld mit dir.",
   "Die umgekehrte Karte sagt, dass es in dieser Sache einen Knoten gibt. Statt daran zu zerren, reicht es zu sehen, wo er sitzt.",
   "Eine umgekehrte Karte bremst dich heute vielleicht ein wenig. Langsamer werden heißt nicht verlieren; es ist eine Chance zu sehen, wo du hängst."],
  /* themes of the card of the day (the V0.7.4 sentence is in tarot_*.js DAYT; these are extra options) */
  dayt:{kupa:["Dein Herz spricht heute etwas lauter: Ein Gespräch oder ein warmes Wort kann den Tag verändern.",
     "Gefühle treten heute in den Vordergrund. Ein wenig Zeit für einen anderen Menschen trägt mehr, als du denkst.",
     "Heute ist ein Tag für Beziehungen: Eine Nachricht oder ein Dankeschön macht die Luft weicher."],
   asa:["Heute regt sich in dir der Wunsch nach Bewegung: ein guter Tag, um bei etwas Aufgeschobenem den ersten Schritt zu tun.",
     "Deine Energie will heute nach außen fließen. Statt auf der Stelle zu treten, fang etwas an, und sei es klein.",
     "Mut und Lust stehen heute vorn: Aus einer Idee einen ersten Versuch zu machen, fällt vielleicht leichter."],
   kilic:["Dein Verstand ist heute scharf: Eine Frage, die dir im Kopf herumgeht, aufzuschreiben, hilft beim Lösen.",
     "Entscheidungen und Worte zählen heute. Offen zu sprechen ermüdet weniger als schweigend zu warten.",
     "Die Gedanken sind heute schnell. Um bei etwas klar zu werden, hör zuerst auf deine eigene Meinung."],
   tilsim:["Heute stehst du mit beiden Beinen auf dem Boden: ein guter Tag für eine Zahlung, ein bisschen Ordnung oder etwas, das deinem Körper guttut.",
     "Heute stehen praktische Dinge vorn. Eine kleine, erledigte Aufgabe entlastet mehr als ein großer Plan.",
     "Heute geht es um deine Mühe und deine Mittel: Ordnung in das zu bringen, was du hast, gibt dir Sicherheit."],
   major:["Diese Karte stammt aus der Großen Arkana: Ein kleiner Moment heute kann eine wichtige Station auf einem langen Weg sein.",
     "Karten der Großen Arkana erzählen von wichtigen Wendepunkten. Nimm nicht auf die leichte Schulter, was dir heute auffällt.",
     "Die Karte des Tages kommt aus der Großen Arkana; unter dem Tag liegt vielleicht eine tiefere Lektion."],
   court:["Das ist eine Hofkarte: Heute kann die Haltung eines Menschen, vielleicht deine eigene, den Verlauf des Tages bestimmen.",
     "Hofkarten erzählen von Menschen. Heute zählt, mit wem du sprichst und wie.",
     "Diese Karte steht für einen Menschen: Heute kommt vielleicht Unterstützung oder eine Nachricht von jemandem, oder dieser Mensch bist du selbst."]},
  /* V0.7.5: advice for a reversed card (chosen by card number and date; replaces the V0.7.4 "blocked energy" sentence for the Major Arcana) */
  revAdv:{maj:["Liegt diese Karte umgekehrt, bittet sie dich, nichts zu überstürzen. Tritt heute einen Schritt zurück und schau sanft hin, was dich bremst.",
     "Diese umgekehrte Karte kann ein Zeichen zum Ausruhen sein. Statt etwas zu erzwingen, schaff dir ein wenig Raum; die Antwort zeigt sich von selbst.",
     "Vielleicht ist etwas noch nicht an seinem Platz, und das ist ganz natürlich. Mach heute einen kleinen Schritt und überlass den Rest der Zeit.",
     "Die umgekehrte Karte zeigt eine Zeit, um nach innen zu gehen. Nimm dir einen stillen Moment und frag dich, wie es dir geht.",
     "Du musst heute nicht alles lösen. Schon zu bemerken, wo du festhängst, ist der halbe Weg.",
     "Diese Energie wirkt heute mehr innen als außen. Sei geduldig mit dir und bestimme deinen eigenen Rhythmus."],
   kupa:["Unterdrück deine Gefühle nicht; sei ehrlich zu dir und zu deinem Gegenüber.",
     "Wenn es in dir eine verletzte Stelle gibt, schau sie mit Güte an. Gut zu dir zu sein, ist heute der richtige Schritt.",
     "Jemandem zu erzählen, wie es dir geht, kann dein Herz erleichtern. Du musst nicht alles allein tragen."],
   asa:["Sammle deine Energie; bündle verstreute Begeisterung auf ein einziges Ziel.",
     "Versuch heute nicht, alles auf einmal zu schaffen. Wähl eine Sache und schenk ihr dein Herz.",
     "Wenn deine Begeisterung etwas nachgelassen hat, ist Ausruhen auch ein Fortschritt. Der Funke kommt zurück."],
   kilic:["Dreh den Lärm in deinem Kopf leiser; denk noch einmal nach, bevor du ein festes Urteil fällst.",
     "Schreib die Fragen in deinem Kopf auf ein Blatt. Aufgeschrieben wirken die meisten kleiner.",
     "Wähl heute lieber eine sanfte Frage als ein hartes Wort. Verstehen entlastet mehr als Rechthaben."],
   tilsim:["Prüf deine praktischen Schritte und deine Abläufe; bau nicht größer, bevor das Fundament fest ist.",
     "Heute tut es gut, ein wenig Ordnung zu schaffen. Ein Blick auf das, was du hast, gibt dir Sicherheit.",
     "Vernachlässige deinen Körper und deine Mühe nicht. Langsam, aber stetig voranzugehen, ist der Schlüssel dieser Zeit."]},
  /* reversed card by topic (for each suit) */
  revKw:k=>`Was hier Achtsamkeit braucht: ${k}.`,
  /* replaces advice that mentions work or money in a love reading */
  askAdv:{maj:"Hör auf dein Herz; stell dir statt einer eiligen Entscheidung eine ehrliche Frage.",kupa:"Sag in ruhigen Worten, was du fühlst, und lass auch deinem Gegenüber Raum, sich zu zeigen.",asa:"Zeig dein Interesse, aber dräng nicht; Wärme wächst in ihrem eigenen Tempo.",kilic:"Sprich offen, ohne zu verletzen; kläre ein Missverständnis, bevor es wächst.",tilsim:"Kleine, regelmäßige Aufmerksamkeiten geben dieser Beziehung Vertrauen; große Gesten braucht es nicht."},
  askKw:"die Herzensseite dieser Karte",
  /* health questions */
  saglik:"Auf eine Frage zu deiner Gesundheit können die Karten weder Ja noch Nein sagen; das beantwortet am besten deine Ärztin oder dein Arzt. Wenn dich etwas beschäftigt, schieb das Gespräch nicht auf.",
  saglikBas:"Fragen zur Gesundheit",
  saglikIyi:(c,k)=>`Trotzdem hat die Karte dir etwas Schönes zu sagen: ${c} steht für ${k}. Nutze diese Energie, um gut für dich zu sorgen.`}
};
})();
if(typeof module!=="undefined")module.exports=EK_DE;
/* Yedi Gök (Sieben Himmel) — texts of the «Rad des Tages», German (V0.8.4). Same keys as gun_tr.js; reader addressed with «du».
   Extra keys for gun.js: LC (locale), PN (planet names by Turkish key), DN/and (digit words).
   GEN: planet name in the genitive with its article («der Sonne», «des Mars»); ui_mod_de.js (hourOf/wdOf) puts «Stunde»/«Tag» before it.
   Colour names are nouns («Rot», «Grün»), as German writes them. */
var GUN_DE=(function(){
const V="︎";
const PN={"Güneş":"Sonne","Ay":"Mond","Merkür":"Merkur","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn"};
const pn=p=>PN[p]||p;
/* «die Sonne», «der Mond», «Mars» (Turkish key or German name) */
const A=p=>{const n=pn(p);return n==="Sonne"?"die Sonne":n==="Mond"?"der Mond":n};
const cap=s=>{s=String(s);return s.charAt(0).toLocaleUpperCase("de")+s.slice(1)};
/* sign names: Turkish keys are turned into German ones, German ones pass through */
const SGK=["Koç","Boğa","İkizler","Yengeç","Aslan","Başak","Terazi","Akrep","Yay","Oğlak","Kova","Balık"];
const SGD=["Widder","Stier","Zwillinge","Krebs","Löwe","Jungfrau","Waage","Skorpion","Schütze","Steinbock","Wassermann","Fische"];
const sg=s=>SGD[SGK.indexOf(s)]||s;
const pl=(n,a,b)=>`${n} ${n===1?a:b}`;
return {LC:"de",PN,
 title:"Rad des Tages",
 sub:"Wofür heute ein guter Tag ist, Glücksstunden, die Farbe des Tages und der Mondkalender",
 PG:{"Güneş":"☉"+V,"Ay":"☽"+V,"Merkür":"☿"+V,"Venüs":"♀"+V,"Mars":"♂"+V,"Jüpiter":"♃"+V,"Satürn":"♄"+V},
 PC:{"Güneş":"#e8b04a","Ay":"#cfd6e6","Merkür":"#63b37c","Venüs":"#e994b4","Mars":"#d65a43","Jüpiter":"#8a7de0","Satürn":"#7a8098"},
 SG:["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"].map(s=>s+V),
 GEN:{"Güneş":"der Sonne","Ay":"des Mondes","Merkür":"des Merkur","Venüs":"der Venus","Mars":"des Mars","Jüpiter":"des Jupiter","Satürn":"des Saturn"},
 /* planetary hours */
 HOUR:{"Güneş":"gesehen werden, mit Vorgesetzten sprechen, dich vorstellen",
  "Venüs":"Liebe, Verabredungen, Einkaufen, Schönheit und Versöhnung",
  "Merkür":"Nachrichten, Telefonate, Unterschriften, Lernen und kurze Wege",
  "Ay":"Zuhause, Familie, Essen, Gefühle und alles, was mit Menschen zu tun hat",
  "Satürn":"Disziplin, Abschließen, Aufräumen und langfristige Pläne; schwer für Neuanfänge",
  "Jüpiter":"Geld, Lernen, Rechtliches und große Wünsche; eine der glücklichsten Stunden des Tages",
  "Mars":"Sport, Mut, Reparaturen und klare Schnitte; halt dich aus Streit heraus"},
 DAY:{"Güneş":"Sonnentag: Zeig dich, sei mutig, versteck dein Licht nicht.",
  "Ay":"Mondtag: Zuhause, Familie und Gefühle treten in den Vordergrund; vertrau deiner Intuition.",
  "Mars":"Marstag: Deine Energie ist hoch, Entscheiden und Handeln fallen leicht; bewahr nur deine Geduld.",
  "Merkür":"Merkurtag: Reden, Schreiben, Einigen und Lernen gehen leichter von der Hand.",
  "Jüpiter":"Jupitertag: Denk groß; gut für Geld, Lernen und Gelegenheiten.",
  "Venüs":"Venustag: Liebe, Schönheit und Genuss; der schönste Tag, um sich zu versöhnen.",
  "Satürn":"Saturntag: Ordnung, Verantwortung und Abschließen; nichts überstürzen, Schritt für Schritt."},
 lucky:"Glücksstunde",luckyNote:"Jupiterstunden sind gut für Geld, Lernen und große Wünsche, Venusstunden für Liebe, Verabredungen, Einkaufen und Schönheit.",mine:"Deine Stunde",now:"Jetzt",
 mineWhy:(p,why)=>`${cap(A(p))} ist dein Planet (${why}); ${pn(p)==="Sonne"||pn(p)==="Venus"?"ihre":"seine"} Stunden liegen dir besonders nah.`,
 whyAsc:s=>`dein Aszendent ist ${sg(s)}`,whySun:s=>`dein Sonnenzeichen ist ${sg(s)}`,
 hoursHead:"Glücksstunden",
 hoursNote:"Die Planetenstunden beginnen mit dem Sonnenaufgang; Tag und Nacht werden jeweils in zwölf gleiche Teile geteilt. Der Planet des Tages regiert die erste Stunde, danach geht es in der Reihenfolge Saturn, Jupiter, Mars, Sonne, Venus, Merkur, Mond weiter. Die Zeiten richten sich nach der Uhr deines Handys.",
 polar:"Auf diesem Breitengrad geht die Sonne heute nicht auf oder nicht unter; die Stunden wurden deshalb gleichmäßig ab 06:00 und 18:00 Uhr eingeteilt.",
 sunrise:"Sonnenaufgang",sunset:"Sonnenuntergang",
 place:"Ort",placeBirth:"dein Geburtsort",placeChange:"Stadt ändern",placeHint:"Die Stunden werden ab Sonnenaufgang berechnet. Wähle die Stadt, in der du gerade bist; die Angabe bleibt nur auf diesem Handy.",placeReset:"Zurück zum Geburtsort",
 /* colour of the day */
 colorHead:"Farbe des Tages",
 WCOL:[{n:"Rot",h:"#d94a3d"},{n:"Gelb",h:"#e8c547"},{n:"Rosa",h:"#e88fb3"},{n:"Grün",h:"#4fa66a"},{n:"Orange",h:"#e8873a"},{n:"Blau",h:"#5f9fd8"},{n:"Lila",h:"#8e6cc2"}],
 wcolNote:"In der thailändischen Tradition hat jeder Wochentag seine eigene Farbe; wer sie an diesem Tag trägt, dem soll sie guttun.",
 ECOL:[{n:"Grün",h:"#4fa66a"},{n:"Rot",h:"#d94a3d"},{n:"Gelb und Erdtöne",h:"#c9a24a"},{n:"Weiß, Grau und Gold",h:"#e9e4d8"},{n:"Dunkelblau und Schwarz",h:"#2f4f8f"}],
 ELN:["Holz","Feuer","Erde","Metall","Wasser"],
 ELD:["Holz","Feuer","Erde","Metall","Wasser"],
 SUP:{same:(e)=>`Das chinesische Element von heute ist ebenfalls ${e}, also dein eigenes; die Energie fühlt sich vertraut und stark an.`,
  feed:(e,d)=>`Das Element von heute ist ${e}, deins ist ${d}; der Tag nährt dich.`,
  drain:(e,d)=>`Das Element von heute ist ${e}. Als ${d}-Mensch gibst du heute viel, und deine Energie kann schnell nachlassen. Überfordere dich nicht.`,
  wealth:(e,d)=>`Das Element von heute ist ${e}. Als ${d}-Mensch hältst du heute das Steuer in der Hand. Das kostet Mühe, aber es lohnt sich.`,
  press:(e,d)=>`Das Element von heute ist ${e}, und als ${d}-Mensch fühlst du dich davon vielleicht etwas eingeengt. Wenn du Spannung spürst, sei sanft mit dir.`},
 supCol:(c)=>`Deine Stützfarbe: ${c}.`,
 supWhy:"Im chinesischen BaZi stammt dein Element vom Himmelsstamm deines Geburtstags. Diese Farbe glättet dein Verhältnis zum Element des Tages.",
 /* what today is good for */
 fitHead:"Wofür ist heute ein guter Tag?",
 fitNote:"Die Bewertungen ergeben sich aus Phase und Zeichen des Mondes, dem Planeten des Tages, rückläufigen Planeten und deinen persönlichen Tageswerten (westlich, vedisch, chinesisch, Numerologie), alles zusammen.",
 ACT:{ask:["♡"+V,"Liebe und Dates"],para:["¤","Geld und Einkaufen"],is:["⚑"+V,"Bewerbung, Jobgespräch"],imza:["✎"+V,"Unterschriften und Verträge"],yol:["➚"+V,"Reisen"],basla:["✧"+V,"Neuanfang"],sac:["✂"+V,"Friseur und Schönheit"],spor:["↯","Sport und Bewegung"],bitir:["✓"+V,"Aufräumen und Loslassen"],yarat:["❋"+V,"Kreativität und Lernen"],dinlen:["☾"+V,"Ruhe, Zeit für dich"]},
 LV:["","Verschieben","Schwach","Geht","Gut","Sehr gut"],
 bestH:(a,b,p)=>`beste Stunde ${a}–${b} (${p})`,
 R:{wd:(p,w)=>`Planet des Tages: ${pn(p)} (${w})`,
  ms:(l)=>`Mond ${l}`,
  wax:"zunehmender Mond",wan:"abnehmender Mond",nw:"Neumondzeit",fq:"zunehmende Sichel, frische Energie für Anfänge",fl:"Vollmond",bal:"der Mond wird bald dunkel, Zeit zum Abschließen",
  retro:(p)=>`${pn(p)} rückläufig`,
  taraG:"vedische Tara günstig",taraB:"vedische Tara schwach",chandra:"Chandrashtama-Tag (vedisch)",
  pers:(k,up)=>`dein persönlicher Wert für ${k} ist ${up?"hoch":"niedrig"}`,
  PK:{ask:"Liebe",is:"Beruf",para:"Geld",sag:"Energie",genel:"den Tag"},
  sacWax:"bei zunehmendem Mond geschnittenes Haar wächst schnell nach (Volksbrauch)",sacWan:"bei abnehmendem Mond geschnittenes Haar wächst langsam und kräftiger nach (Volksbrauch)"},
 top3:"Am besten für",top1:"am besten für",avoid:"Verschieben",
 /* Moon calendar */
 calHead:"Mondkalender",
 calNote:"Phase und Zeichen des Mondes jeweils um 12 Uhr mittags. Der farbige Punkt ist dein allgemeiner Tageswert: Grün ist gut, Rot schwer. ☆ markiert die Tage, an denen der Mond in dein Geburtszeichen zurückkehrt, ☿ die Tage, an denen Merkur rückläufig ist.",
 WDS:["Mo","Di","Mi","Do","Fr","Sa","So"],
 prev:"Voriger Monat",next:"Nächster Monat",
 ret:"Der Mond steht in deinem Geburtszeichen: Deine Gefühle erneuern sich; ein Tag, um zu dir zurückzukehren.",
 merc:"Merkur rückläufig: Prüf Unterschriften, Einkäufe und Reisen lieber zweimal.",
 ecl:(k)=>k==="Güneş"||k==="Sonne"?"Sonnenfinsternis":"Mondfinsternis",
 open:"Deutung für diesen Tag öffnen",
 dayLine:(ph,l,pc)=>`${ph}, Mond ${l} (${pc}\u00a0% beleuchtet).`,
 /* angel numbers */
 angHead:"Engelszahlen",
 angNote:"Im Volksglauben gilt es als Botschaft, wenn du immer wieder dieselbe Zahl siehst, auf der Uhr, einem Nummernschild oder einem Kassenzettel. Gib die Zahl ein, die du siehst.",
 angPh:"z. B. 444 oder 11:11",angBtn:"Was sagt sie?",angToday:"Zahl des Tages",
 angTodayWhy:(n)=>`Deine persönliche Tageszahl ist die ${n}; wenn du diese Zahl heute siehst, ist die Botschaft für dich.`,
 angBad:"Gib eine Zahl mit höchstens sechs Ziffern ein (zum Beispiel 222, 1212 oder 11:11).",
 D:["Die Null steht für Unendlichkeit und Ganzheit: Ein Kreislauf schließt sich, und es entsteht Raum für den nächsten.",
  "Die Eins ist die Zahl des Neubeginns: Deine Gedanken werden schnell Wirklichkeit, also richte dich auf das aus, was du willst.",
  "Die Zwei ist die Zahl von Gleichgewicht und Partnerschaft: Sei geduldig und vertrau; hinter den Kulissen fügen sich die Dinge.",
  "Die Drei ist die Zahl von Ausdruck und Kreativität: Zeig dich, sprich, erschaffe etwas; Unterstützung ist an deiner Seite.",
  "Die Vier ist die Zahl eines festen Fundaments: Deine Mühe trägt Früchte; arbeite beständig weiter.",
  "Die Fünf ist die Zahl der Veränderung: Etwas kommt in Bewegung; bleib beweglich und öffne dem Neuen die Tür.",
  "Die Sechs ist die Zahl von Zuhause, Familie und Zärtlichkeit: Wende dich den Menschen zu, die du liebst, und lass Geldsorgen ein wenig los.",
  "Die Sieben ist die Zahl der inneren Stimme und des Lernens: Du bist auf dem richtigen Weg; vertrau deiner Intuition und dem, was du gelesen hast.",
  "Die Acht ist die Zahl von Fülle und Kraft: Geld und Mühe kommen ins Gleichgewicht, und was du gibst, kommt zurück.",
  "Die Neun ist die Zahl der Vollendung: Ein Kapitel geht zu Ende; lass los, verzeih und mach Platz für Neues."],
 TRIP:["000: Alles ist wieder möglich. Du stehst am Ende eines Kreislaufs; werde still und mach dir deine Absicht klar.",
  "111: Eine Tür hat sich geöffnet. Was dir gerade durch den Kopf geht, wird schnell Wirklichkeit; richte dich auf deinen Wunsch aus, nicht auf deine Angst.",
  "222: Geduld. Die Saat ist gelegt, und sie braucht Zeit zum Keimen; geh in deinen Beziehungen aufeinander zu und vertrau weiter.",
  "333: Du bist nicht allein. Deine Kreativität und deine Stimme sind stark; zeig und teile, was du bisher aufgeschoben hast.",
  "444: Du bist behütet. Dein Fundament ist fest, und du bist am richtigen Ort; arbeite beständig weiter.",
  "555: Eine große Veränderung ist unterwegs. Halt nicht am Alten fest; was kommt, führt in eine gute Richtung.",
  "666: Finde dein Gleichgewicht. Lass dich nicht von zu viel Sorge oder zu viel Arbeit erschöpfen; richte deine Aufmerksamkeit auf die Liebe und auf deinen Körper.",
  "777: Glück und inneres Wissen. Du bist auf dem richtigen Weg; was du gelernt hast und deine Intuition tragen dich.",
  "888: Die Fülle fließt. Deine Mühe wird belohnt; sei bei Geld und Macht großzügig, aber ausgeglichen.",
  "999: Ein Abschluss. Ein Kapitel geht zu Ende; sag Danke, lass los und mach dich bereit für eine neue Seite."],
 SPEC:{"1111":"11:11 gilt als Wunschtor: Dein Denken und deine Welt stehen in einer Linie. Wünsch dir etwas und geh den ersten kleinen Schritt darauf zu.",
  "1010":"10:10 ist eine Zahl des Aufstiegs: Neubeginn und Ganzheit kommen zusammen; glaub an dich und geh voran.",
  "1212":"12:12 ist der Schritt auf die nächste Stufe: Verlass deine Komfortzone; deine Unterstützung steht bereit.",
  "1221":"12:21 ist eine Spiegelzeit: Was du gibst, kommt zu dir zurück; eine Zeit für Geben und Nehmen in deinen Beziehungen.",
  "2222":"2222 ist ein starker Ruf zum Vertrauen: Deine Beziehungen und Partnerschaften festigen sich; lass den Zweifel los.",
  "1234":"1234 ist die Zahl der kleinen Schritte: Du gehst in der richtigen Reihenfolge voran; überspring keine Stufe.",
  "123":"123 ist eine Zahlenfolge: Vereinfache dein Leben und mach eins nach dem anderen.",
  "2121":"21:21 ist eine Spiegelzeit: Dein Wunsch, allein zu sein, und dein Wunsch nach Gemeinschaft kommen ins Gleichgewicht.",
  "1313":"13:13 ist eine Zahl der Wandlung: Eine Veränderung, die schwer aussieht, öffnet dir in Wahrheit den Weg.",
  "1414":"14:14 ist ein fester Schritt: Schaff Ordnung und halte dein Wort; ein Fundament wird gelegt.",
  "1515":"15:15 steht für Befreiung: ein guter Moment, um ein Muster zu durchbrechen, das zur Gewohnheit geworden ist.",
  "2020":"20:20 steht für klare Sicht: Sag offen, was du fühlst; deine Beziehungen werden klarer.",
  "0000":"00:00 ist der Nullpunkt: Du stehst ganz am Anfang eines neuen Kreislaufs."},
 seq:"Zahlenfolgen sprechen von Ordnung und von einem Vorankommen Schritt für Schritt.",
 mix:(ds,r)=>`In dieser Zahl stechen ${ds} am meisten hervor; die Quersumme ist ${r}.`,
 mirror:"Eine Spiegelzeit: Was in dir geschieht und was draußen geschieht, ist dasselbe; der Gedanke, den du in diesem Moment hast, ist wichtig.",
 DN:["Null","Eins","Zwei","Drei","Vier","Fünf","Sechs","Sieben","Acht","Neun"],and:" und ",
 /* 21-day card album */
 ALB:{title:"Dein Kartenalbum",tab:"Kartenalbum",
  intro:"Die Karte, die du jeden Tag ziehst, kommt in dein Album. Wenn 21 Tage voll sind, ist das Album fertig und fasst zusammen, was dir diese Zeit sagen wollte. Ein Tag, den du verpasst, bleibt leer.",
  prog:(n,s)=>`${n}/21 Karten · ${s===1?"1 Tag":`${s} Tage in Folge`}`,
  day:(i)=>`Tag ${i} · `,
  draw:"Tageskarte ziehen",drawS:"Heute",
  sumHead:"Was sagen deine Karten bisher?",
  doneHead:"Dein Album ist voll!",
  done:(n)=>`In 21 Tagen hast du ${pl(n,"Karte","Karten")} gesammelt. Darum ging es in dieser Zeit:`,
  newSoon:"Mit der Karte, die du morgen ziehst, beginnt ein neues Album.",
  SUIT:{maj:"die großen Themen deines Lebens",kupa:"Gefühle und Beziehungen",asa:"Handeln, Arbeit und Leidenschaft",kilic:"Gedanken, Entscheidungen und Gespräche",tilsim:"Geld, Körper und praktische Dinge"},
  SN:{maj:"Große Arkana",kupa:"Kelche",asa:"Stäbe",kilic:"Schwerter",tilsim:"Münzen"},
  dom:(s,n,t)=>`Am häufigsten: ${s} (${pl(n,"Karte","Karten")}). Hauptthema dieser Zeit: ${t}.`,
  maj:(n)=>n>=7?`${n} Karten der Großen Arkana: Du gehst durch eine wichtige Zeit. Manches mag sich größer anfühlen als du; überstürze nichts, geh Schritt für Schritt.`:n>=3?`${n} Karten der Großen Arkana: Zwischen den Dingen des Alltags wirkt auch ein großes Thema.`:`Wenige Karten der Großen Arkana (${n}): In dieser Zeit geht es mehr um den Fluss des Alltags.`,
  rev:(p)=>p>=50?`${p}\u00a0% deiner Karten kamen umgekehrt: eine nach innen gewandte, langsamere Zeit; gönn dir Zeit und überstürze nichts.`:`${p}\u00a0% deiner Karten sind umgekehrt: Deine Energie fließt meist nach außen.`,
  rep:(n,k)=>`„${n}“ kam ${k}-mal; bleib einen Moment bei dieser Botschaft.`,
  old:"Deine früheren Alben",
  oldLine:(a,b,n,s)=>`${a} – ${b}: ${pl(n,"Karte","Karten")}${s?`, meist ${s}`:""}`,
  empty:"Dein Album ist noch leer. Wenn du die Karte von heute ziehst, kommt die erste hinein.",
  who:(n)=>`Album von ${n}. Jedes Profil hat ein eigenes Album, das nur auf diesem Gerät gespeichert wird.`,
  guest:"Gastalbum. Speichere ein Profil, um ein eigenes Album zu beginnen."},
 /* share cards */
 SH:{title:"Karte zum Teilen",story:"Story 9:16",post:"Post 4:5",name:"Namen zeigen",share:"Teilen",save:"Bild speichern",close:"Schließen",making:"Deine Karte wird vorbereitet …",
  hint:"Die Karte wird auf diesem Gerät gezeichnet und nirgendwohin hochgeladen. Geburtsdatum, Geburtszeit und Geburtsort stehen nicht darauf.",
  btn:"✧ Als Karte teilen",head:"Karten zum Teilen",headP:"Bilder im Story- oder Post-Format, bereit zum Teilen.",
  colorL:"Farbe des Tages",hoursL:"Glücksstunden",topL:"Heute am besten",forN:(n)=>` · für ${n}`,
  tarotK:(d,n)=>`Tageskarte · ${d}${n?` · ${n}`:""}`,rev:" (umgekehrt)",
  kimlik:"Deine Yedi-Gök-Karte",kimlikP:"Deine Zeichen und deine Signatur in sieben Systemen",kimlikK:"ich in den sieben Himmeln",
  gun:"Energie des Tages",gunP:"Planet des Tages, Farbe, Glücksstunden",tarot:"Tageskarte",tarotP:"Die Tarotkarte von heute",uyum:"✧ Harmoniekarte",
  BIG:["Sonne","Mond","Aszendent"],china:"Chinesisches Zeichen",
  R:{ved:"Vedischer Mond",cin:"Chinesisch",jap:"Neun-Sterne-Ki",num:"Lebensweg",tar:"Geburtskarte",mx:"Schicksalsmatrix"},
  year:(a)=>{const G={"Ratte":"der Ratte","Büffel":"des Büffels","Ochse":"des Ochsen","Tiger":"des Tigers","Hase":"des Hasen","Drache":"des Drachen","Schlange":"der Schlange","Pferd":"des Pferdes","Ziege":"der Ziege","Affe":"des Affen","Hahn":"des Hahns","Hund":"des Hundes","Schwein":"des Schweins"};return G[a]?`Jahr ${G[a]}`:`Jahr: ${a}`},center:(n,a)=>`Zentrum ${n} · ${a}`,
  uyNote:"Aus westlicher, vedischer, chinesischer und japanischer Astrologie, Numerologie und den Elementen zusammen berechnet.",need:"Speichere zuerst dein Profil, um diese Karte zu erstellen.",fail:"Die Karte ließ sich nicht zeichnen: ",saved:"Bild gespeichert."}
};
})();
if(typeof module!=="undefined")module.exports=GUN_DE;
/* Yedi Gök — V0.8.8 Quellenseite (Bibliothek: „Worauf diese App beruht“), Deutsch. Gleiche Schlüssel wie kaynak_tr.js. */
var KAYNAK_DE={
 raf:"Quellen",
 rafAlt:"Worauf Berechnung und Deutungen beruhen",
 t:"Worauf diese App beruht",
 k:"Rechenkern, Tierkreis, Häusersystem, die Tradition jeder Sicht und wo wir vereinfachen.",
 bol:[
 {h:"Berechnung",p:[
  "Die Planetenstände werden mit der Bibliothek Astronomy Engine direkt auf deinem Handy berechnet; Internet ist nicht nötig. Sie wurden an 1.000 zufälligen Geburten (auch Polarstädte, Zeitumstellungen und Geburten um Mitternacht) mit der Swiss Ephemeris verglichen: Die größte Abweichung liegt bei den Planeten unter 20 Bogensekunden, beim Aszendenten unter 8 Sekunden; Nakshatras, BaZi-Säulen und Neun-Sterne-Ki stimmen genau überein.",
  "Deine Geburtszeit wird mit der Zeitzone und der Sommerzeitregel deines Geburtsorts an diesem Datum in Weltzeit umgerechnet (IANA-Zeitzonendatenbank, für die Zeit vor 1970 mit eigener Tabelle)."]},
 {h:"Tierkreis und Häuser",p:[
  "Die westliche Astrologie nutzt den tropischen Tierkreis: Der Widder beginnt zur Frühlings-Tagundnachtgleiche. Die vedische Sicht nutzt den siderischen, an die Sterne gebundenen Tierkreis; der Unterschied wird mit dem Lahiri-Ayanamsa berechnet (heute etwa 24°).",
  "In der westlichen Sicht werden die Häuser nach Placidus geteilt. Jenseits von 66° Breite kann Placidus unbestimmt werden, deshalb gilt dort Porphyrios. Die Sichten Mondzeichen und Aszendent verwenden ganze Zeichen als Häuser: Jedes Zeichen ist ein Haus.",
  "Ist die Geburtszeit unbekannt, werden Aszendent und Häuser nicht berechnet; die Häuser werden dann vom Sonnenzeichen aus gezählt, und die Deutung sagt das."]},
 {h:"Die Sichten und ihre Traditionen",p:[
  "Westlich: Die Bedeutungen von Planeten, Häusern und Aspekten stützen sich auf Ptolemaios' Tetrabiblos (2. Jahrhundert), William Lillys Christian Astrology (1647) und die gängige westliche Astrologie von Alan Leo bis heute. Die äußeren Planeten (Uranus, Neptun, Pluto) stammen aus der modernen Praxis.",
  "Mondzeichen: ganze Zeichen als Häuser, vom Zeichen des Mondes aus gezählt; ein Verfahren, das seit hellenistischer Zeit genutzt wird.",
  "Vedisch (Jyotish): Parasharas Brihat Parashara Hora Shastra, die Phaladeepika für Transite vom Mond aus, die Tara-Folge der Muhurta-Tradition für den Stern des Tages und das Vimshottari-Dasha für die Perioden. Rahu und Ketu sind die mittleren Knoten.",
  "Chinesisch: BaZi (vier Säulen); Jahr und Monat wechseln mit Lichun und den Sonnenabschnitten, die Stundensäule richtet sich nach der wahren Sonnenzeit. Die zehn Götter und die Sterne folgen den Tafeln der Ziping-Tradition.",
  "Japanisch: Kigaku (Neun-Sterne-Ki); das Jahr wechselt mit Risshun.",
  "Numerologie: die pythagoreische Methode; die Meisterzahlen 11 und 22 bleiben erhalten. Die Bedeutungen der zusammengesetzten Zahlen für den Tag des Monats stimmen mit Cheiros Book of Numbers überein.",
  "Schicksalsmatrix: die moderne Methode von Natalia Ladini, mit den 22 großen Arkana in Marseiller Reihenfolge.",
  "Rad des Tages: Planetenstunden in chaldäischer Reihenfolge, ungleiche Stunden von Sonnenaufgang bis Sonnenuntergang (wie in Lillys Tafel). Thailändische Tagesfarben und Volksbräuche sind als solche gekennzeichnet.",
  "Tarot: das Rider-Waite-Smith-Deck (1909). Die Geschichten in der Bibliothek sind nach Aratos, Hyginus und dem Marifetname von Erzurumlu İbrahim Hakkı (1757) neu erzählt."]},
 {h:"Wo wir vereinfachen",p:[
  "Die Punkte (1 bis 5) sind eine eigene Gewichtung der App; keine Tradition kennt eine solche Wertung. Sie sollen auf einen Blick lesbar machen, was die Traditionen sagen.",
  "Aspekte schneller Planeten zählen an dem Tag, an dem sie exakt sind; bei langsamen Planeten gilt ein enger, fester Orbis. Aspekte zum Geburtsknoten fließen nicht in die Themenpunkte ein.",
  "Bei vedischen Transiten werden Vedha (Blockade) und Ashtakavarga nicht angewandt; nur die vom Mond aus gezählten Häuser zählen.",
  "Jede Sicht wird nach ihrer eigenen Tradition gelesen; wo Traditionen sich widersprechen, stellt die App keine über die andere."]}
 ],
 son:"Die Testwerkzeuge, mit denen die Berechnung geprüft wurde, gehören nicht zur App; sie laufen während der Entwicklung."
};
if(typeof module!=="undefined")module.exports=KAYNAK_DE;
/* Yedi Gök — Library texts (German, V0.8.4). Same keys as kutuphane_tr.js.
   The zodiac stories retell Greek and Roman myths (as handed down by Aratus, the Catasterismi attributed to Eratosthenes, and Hyginus) in fresh German written from the Turkish texts for this app; no published German translation was used.
   Marifetname (Erzurumlu İbrahim Hakkı, 1757) and the Tefviz-name are in the public domain. The Turkish lines of the poem are kept exactly as they are; the German lines are plain meanings written for this app, not a poetic translation.
   Eclipse tales and the lunar mansions are not repeated here: the Library reads them from tutulma_de.js (TUT_DE.STORIES, TUT_DE.MZ).
   Extra key (as in kutuphane_en.js / _ru / _es, not in kutuphane_tr.js): TEFVIZ.anlam = plain German meanings of each stanza, the refrain and the closing lines; kutuphane.js tefvizFull() renders it.
   The reader is addressed with "du". */
var KUT_DE=(function(){const K={};
/* sign names arrive as Turkish keys (Kutuphane.SIGNS) */
const SG={"Koç":"Widder","Boğa":"Stier","İkizler":"Zwillinge","Yengeç":"Krebs","Aslan":"Löwe","Başak":"Jungfrau","Terazi":"Waage","Akrep":"Skorpion","Yay":"Schütze","Oğlak":"Steinbock","Kova":"Wassermann","Balık":"Fische"};
const sg=s=>SG[s]||s;
K.UI={
 title:"Bibliothek",
 tile:"Geschichten der Sternzeichen, Märchen vom Himmel und Texte aus dem Marifetname",
 intro:"Zu den Sternen hinaufschauen und Geschichten erzählen – das gehört zu den ältesten Dingen, die Menschen tun. Hier findest du die alten Geschichten hinter den Sternzeichen, Märchen über Finsternisse und ausgewählte Texte aus dem Marifetname von Erzurumlu İbrahim Hakkı. Tippe auf einen Titel, dann öffnet sich der ganze Text.",
 shelf:{burc:"Geschichten der Zeichen",masal:"Märchen vom Himmel",marif:"Marifetname"},
 shelfSub:{burc:"Alte Geschichten darüber, wie die zwölf Zeichen an den Himmel kamen",masal:"Wie man sich überall auf der Welt Finsternisse erzählt hat",marif:"Aus einem Buch von 1757: die Himmelsschichten, ein Trostgedicht und die Rastplätze des Mondes"},
 read:"gelesen",
 mine:s=>`Dein Zeichen: ${sg(s)} · lies seine Geschichte`,
 count:(n,t)=>`Du hast ${n} von ${t} Texten gelesen.`,
 close:"Schließen",
 gokHead:"Die sieben Himmel",
 gokMore:"Die Geschichte unseres Namens steht in der Bibliothek",
 tefvizHead:"Ein Vers aus dem Tefviz-name",
 tefvizSrc:"Erzurumlu İbrahim Hakkı, Marifetname (1757)",
 tefvizMore:"Das ganze Gedicht steht in der Bibliothek",
 menzilCols:{suits:"Gut für",wait:"Lieber warten"},
 nameLine:"Der Name stammt von den sieben Himmeln der alten Astronomie."
};

/* ---- the twelve signs ---- */
K.BURC=[
{id:"k_koc",t:"Widder: der Widder mit dem goldenen Vlies",k:"Nephele, die Mutter der Wolken, schickt einen Widder mit goldenem Vlies vom Himmel, um ihre beiden Kinder zu retten.",m:[
"Im alten Griechenland, in Böotien, lebte ein König namens Athamas. Seine erste Frau Nephele hatte ihm zwei Kinder geschenkt: einen Jungen namens Phrixos und ein Mädchen namens Helle. Nepheles Name bedeutete „Wolke“, und in der Geschichte war sie selbst eine Wolkennymphe.",
"Später heiratete Athamas Ino. Die Stiefmutter schmiedete einen Plan, um die Kinder aus dem Weg zu räumen: Heimlich ließ sie das Saatgut rösten, und auf den Feldern ging nichts auf. Als die Hungersnot kam, schickte der König Boten zum Orakel, um zu fragen, was er tun solle. Ino täuschte die Boten und ließ sie der Stadt verkünden, der Segen der Felder kehre nur zurück, wenn Phrixos geopfert werde.",
"Genau in diesem Augenblick kam ein Widder mit goldenem Vlies vom Himmel herab. Nephele hatte ihn geschickt. Der Widder nahm beide Kinder auf den Rücken, stieg in die Luft und flog nach Osten. Sie zogen über Meere und Berge hinweg.",
"Als sie das schmale Wasser überquerten, das Asien von Europa trennt, blickte Helle nach unten, ihr wurde schwindlig, und sie glitt aus der Hand ihres Bruders ins Meer. Der alte Name dieser Meerenge ist Hellespont, „Meer der Helle“. Heute nennen wir sie die Dardanellen, auf Türkisch die Meerenge von Çanakkale.",
"Phrixos flog allein weiter und erreichte Kolchis an der Ostküste des Schwarzen Meeres. Dort nahm ihn König Aietes als Gast auf. Phrixos weihte den Widder dem Zeus und hängte das goldene Vlies an einen Baum in einem heiligen Hain. Jahre später war es genau dieses Vlies, für das Jason und die Argonauten ihre weite Fahrt unternahmen.",
"Der Widder selbst bekam einen Platz unter den Sternen. Eine alte Überlieferung erklärt sogar, warum das Sternbild Widder so blass ist: Als der Widder in den Himmel stieg, hatte er sein leuchtendes Vlies auf der Erde zurückgelassen.",
"Der hellste Stern des Widders heißt Hamal, nach dem arabischen Wort für „Widder“; in osmanischen Texten heißt das Zeichen selbst Hamel. Im Tierkreiskalender beginnt das Jahr, wenn die Sonne zur Frühlings-Tagundnachtgleiche in den Widder tritt. Dieser Tag, an dem Nacht und Tag gleich lang sind, fällt auch auf Nevruz, das alte Neujahrsfest des Frühlings.",
"An einem Winterabend findest du den Widder vielleicht nicht gleich, wenn du nach oben schaust. Vielleicht ist das seine schönste Seite: die leise Spur eines Tieres, das sein Licht einem anderen überließ und seiner Wege ging.",
"Wenn du im Zeichen Widder geboren bist, erzählt dir die Geschichte deines Zeichens: Auch sein Licht zu teilen ist eine Art von Mut."]},
{id:"k_boga",t:"Stier: der weiße Stier, der Europa trug",k:"Zeus verwandelt sich in einen sanften, schneeweißen Stier und trägt Europa, eine phönizische Prinzessin, über das Meer nach Kreta.",m:[
"An der Küste Phöniziens, im Palast von König Agenor, lebte eine Prinzessin namens Europa. Eines Morgens ging sie mit ihren Freundinnen hinunter auf eine Wiese am Meer, um Blumen zu pflücken.",
"Auf dieser Wiese weideten auch die Herden des Königs. Unter ihnen war ein Stier, wie ihn noch niemand gesehen hatte: weiß wie Schnee, mit Hörnern so schmal wie eine Mondsichel und ruhigen Augen. Langsam kam er auf die Mädchen zu und kniete sich ins Gras.",
"Dieser Stier war in Wahrheit Zeus. Zuerst zögerte Europa; dann streichelte sie ihm den Kopf und wand Blumen um seine Hörner. Der Stier war so sanft, dass sie sich schließlich auf seinen Rücken setzte.",
"In diesem Moment stand der Stier auf, ging zum Ufer und trat ins Meer. Europa hielt sich an einem seiner Hörner fest. Der Stier schwamm über die Wellen hinaus aufs offene Wasser, und die Küste verschwand aus dem Blick.",
"Die Reise endete auf Kreta. Dort baute sich Europa ein neues Leben auf und wurde die Mutter des Minos, des berühmten Königs der Insel. Ihre Brüder waren aufgebrochen, um sie zu suchen; einer von ihnen, Kadmos, gründete nach langer Suche die Stadt Theben in Griechenland. Manche antiken Schriftsteller sagen, die Länder, in die sie kam, Europa, seien nach ihr benannt.",
"Damit dieser Tag nicht vergessen würde, setzte Zeus die Gestalt des Stiers an den Himmel. Auf alten Sternbildern sieht man vom Stier nur den Kopf und die Vorderbeine.",
"Auf der Schulter des Stiers sitzt einer der bekanntesten Sternhaufen am ganzen Himmel: die Plejaden, das Siebengestirn, das man in Anatolien Ülker nennt. An Winterabenden kannst du diesen kleinen, funkelnden Haufen mit bloßem Auge im Osten aufgehen sehen. Gleich daneben leuchtet das Gesicht des Stiers mit seinem roten Auge, Aldebaran.",
"Die alten Griechen sahen in den Plejaden die sieben Töchter des Atlas. Mit bloßem Auge erkennst du meist sechs oder sieben Sterne. Aldebaran bedeutet auf Arabisch „der Folgende“, weil er jede Nacht nach den Plejaden aufgeht. In osmanischen Texten heißt das Zeichen Stier Sevr.",
"Die Geschichte beginnt mit einer plötzlichen Reise, doch sie endet an einem neuen Ufer, mit einem neuen Leben. Der Stier am Himmel hat diese ruhige Art bis heute behalten, als stiege er gerade aus dem Meer.",
"Für alle, die im Zeichen Stier geboren sind, erzählt das Zeichen von einem neuen Leben am Ende einer unerwarteten Reise: An einem neuen Ufer anzukommen braucht Zeit, aber auch dort können Wurzeln wachsen."]},
{id:"k_ikizler",t:"Zwillinge: zwei Brüder, die sich nicht trennen ließen",k:"Der sterbliche Kastor und der unsterbliche Polydeukes bleiben zusammen, indem sie einen Tag am Himmel und einen unter der Erde verbringen.",m:[
"Leda, die Königin von Sparta, hatte zwei Söhne, die nie voneinander getrennt waren. Kastor konnte wunderbar mit Pferden umgehen, Polydeukes war ein Meister im Faustkampf. Sie gingen zusammen auf die Jagd, und zusammen stiegen sie auf das Schiff Argo, um das goldene Vlies zu suchen.",
"Doch einen Unterschied gab es zwischen ihnen. In der Geschichte war Zeus der Vater des Polydeukes, darum war er unsterblich. Kastors Vater war Tyndareos, ein sterblicher König.",
"Eines Tages gerieten die Brüder in einen Kampf mit ihren Vettern Idas und Lynkeus. Als er vorüber war, war Kastor schwer verwundet, und er überlebte es nicht.",
"Polydeukes weinte lange an der Seite seines Bruders. Dann rief er seinen Vater Zeus an: Ohne seinen Bruder bedeute ihm das ewige Leben nichts. Er bat Zeus, ihm Kastor zurückzugeben oder auch ihn zu sich zu nehmen, damit sie zusammen sein könnten.",
"Zeus ließ ihm die Wahl. Polydeukes konnte allein unter den Göttern leben, oder er konnte seine Unsterblichkeit mit seinem Bruder teilen. Dann würden die beiden einen Tag am Himmel und einen Tag unter der Erde verbringen. Polydeukes wählte ohne zu zögern das Zweite.",
"So setzte Zeus die beiden Brüder Seite an Seite an den Himmel. Die beiden hellsten Sterne der Zwillinge tragen bis heute ihre Namen: Kastor und Pollux. Pollux ist der lateinische Name des Polydeukes.",
"Die Brüder sind auch für ihre Treue bekannt. Als ihre Schwester Helena als Kind entführt wurde, waren sie es, die sie fanden und nach Hause brachten. Der Stern Kastor hat sogar eine kleine eigene Familie: Aus der Ferne sieht er aus wie ein einziges Licht, doch ein starkes Teleskop zeigt sechs Sterne, die einander umkreisen. In osmanischen Texten heißt dieses Zeichen Cevzâ.",
"Die Seefahrer der alten Zeit sahen in den Zwillingen ihre Beschützer. Wenn in stürmischen Nächten Lichter an den Mastspitzen erschienen, hielten sie das für einen Gruß der beiden Brüder an das Schiff. In Rom stand ihnen ein Tempel auf dem Forum, dem großen Platz der Stadt; drei seiner Säulen stehen noch heute.",
"Wenn du an Winterabenden nordöstlich des Orion zwei helle Sterne nebeneinander siehst, dann sind das Kastor und Pollux. Sie leuchten ein wenig verschieden, doch sie gehen immer zusammen auf und zusammen unter.",
"Wenn du im Zeichen Zwillinge geboren bist, erzählt die Geschichte deines Zeichens von einem Band zwischen Geschwistern: Lass jemanden, den du liebst, nie allein."]},
{id:"k_yengec",t:"Krebs: klein, aber mutig",k:"Während Herakles gegen die neunköpfige Hydra kämpft, packt ein kleiner Krebs, den Hera geschickt hat, seinen Fuß.",m:[
"Die zweite der zwölf großen Arbeiten des Herakles bestand darin, die Hydra zu besiegen, die in den Sümpfen von Lerna lebte. Die Hydra war eine neunköpfige Wasserschlange, und jedes Mal, wenn man ihr einen Kopf abschlug, wuchs an seiner Stelle ein neuer nach.",
"Herakles ging mit seinem Neffen Iolaos zum Sumpf. Der Kampf war lang und hart. Die Göttin Hera hatte Herakles nie gemocht, und sie wollte, dass diese Arbeit misslang.",
"Hera schickte einen kleinen Krebs in den Sumpf. Der Krebs kletterte aus dem Wasser und packte Herakles mit seinen Scheren am Fuß. Was konnte ein winziger Krebs schon gegen den stärksten Helden der Welt ausrichten? Herakles drückte ihn mit einer einzigen Bewegung nieder und kämpfte weiter. Am Ende besiegte er auch die Hydra.",
"Die Geschichte des Krebses selbst endete dort. Doch Hera vergaß ihn nicht. Um das kleine Geschöpf zu ehren, das sich für sie einem so großen Gegner gestellt hatte, setzte sie es an den Himmel.",
"Der Krebs gehört zu den blassesten der zwölf Tierkreissternbilder. In seiner Mitte liegt ein Sternhaufen, der in einer dunklen Nacht mit bloßem Auge wie ein blasses Wölkchen aussieht. Die Alten nannten ihn „die Krippe“.",
"Die beiden Sterne links und rechts der Krippe haben eine eigene Geschichte. Hyginus erzählt, dass Dionysos, der Gott des Weins, einmal einen Sumpf durchqueren musste und dort zwei Esel traf. Einer von ihnen trug ihn auf dem Rücken hinüber. Zum Dank setzte Dionysos beide an den Himmel. Noch heute bedeuten die Namen dieser beiden Sterne auf Lateinisch „die Eselchen“. Sie stehen an der Krippe und fressen ihr Heu.",
"Als Galileo Galilei die Krippe zum ersten Mal durch ein Teleskop betrachtete, sah er, dass das blasse Wölkchen in Wahrheit aus mehr als vierzig Sternen bestand. Der Name des Krebses lebt auch auf den Weltkarten weiter. In der Antike zog die Sonne am längsten Tag des Jahres vor diesem Sternbild entlang. Darum heißt die nördlichste Linie, über der die Sonne senkrecht stehen kann, Wendekreis des Krebses. In osmanischen Texten heißt das Zeichen Seretân.",
"Der Krebs ist am Himmel nicht auffällig. Um ihn zu finden, musst du in einer ruhigen Nacht zwischen Löwe und Zwillingen suchen. Doch so klein er ist, er hat dort seinen Platz gefunden, und neben ihm, an der Krippe, stehen zwei treue Esel.",
"Für alle, die im Zeichen Krebs geboren sind, trägt das Zeichen die Geschichte eines kleinen Herzens, das sich nicht von seinem Platz vertreiben lässt."]},
{id:"k_aslan",t:"Löwe: der Löwe von Nemea",k:"Die erste der großen Arbeiten des Herakles: Er muss sich dem Löwen von Nemea stellen, dessen Fell keine Waffe durchdringen kann.",m:[
"Die erste der zwölf Arbeiten des Herakles bestand darin, den Löwen aus dem Tal von Nemea zu besiegen. Das war kein gewöhnliches Tier. Sein Fell war so fest, dass kein Pfeil, kein Schwert und kein Speer hindurchdrang. Die Leute aus den Dörfern ringsum wagten nicht mehr, ihre Herden auf die Weide zu treiben.",
"Herakles versuchte es zuerst mit seinen Pfeilen. Sie prallten am Fell des Löwen ab und fielen zu Boden. Er schlug mit seiner Keule zu; der Löwe war benommen, aber unverletzt. Herakles begriff, dass ihm Waffen hier nicht helfen würden.",
"Die Höhle des Löwen hatte zwei Eingänge. Herakles versperrte einen mit Steinen und ging durch den anderen hinein. Im Dunkeln rang er mit dem Löwen und bezwang ihn mit bloßen Händen.",
"Dann nahm er das Fell des Löwen und legte es sich wie einen Umhang über die Schultern, den Kopf des Löwen trug er als Helm. Darum erkennen wir Herakles auf alten Statuen und Bildern sofort: Das Löwenfell liegt immer auf seinen Schultern.",
"Auch der Löwe bekam einen Platz am Himmel. Die alten Erzähler sind sich nicht einig, wer ihn dorthin gesetzt hat. Manche sagen, es war Hera, weil er sich Herakles entgegengestellt hatte. Andere sagen, es war Zeus, weil der Löwe der König der Tiere war.",
"Der Löwe gehört zu den Zeichen, die ihrem Namen am ähnlichsten sehen. An Frühlingsabenden zeichnet eine aufsteigende Sichel, wie ein umgedrehtes Fragezeichen, den Kopf und die Mähne des Löwen. Heute nennt man diese Figur einfach „die Sichel“. Das Dreieck dahinter ist der Körper und der Schwanz des Löwen.",
"Sein hellster Stern ist Regulus, lateinisch für „kleiner König“. Er liegt fast genau auf der jährlichen Bahn der Sonne, darum ziehen der Mond und die Planeten oft dicht an ihm vorbei.",
"Der Stern im Schwanz des Löwen heißt Denebola, vom arabischen Wort für „Schwanz des Löwen“. Auch der Meteorstrom der Leoniden, den man jedes Jahr Mitte November sieht, ist nach diesem Sternbild benannt, weil die Sternschnuppen aus dieser Himmelsgegend zu kommen scheinen. In osmanischen Texten heißt das Zeichen Löwe Esed.",
"Mit diesem Löwen begannen die großen Arbeiten des Herakles. Der Löwe am Himmel geht jeden Frühling wieder auf, wie die erste Seite einer alten Geschichte.",
"Wenn du im Zeichen Löwe geboren bist, erzählt die Geschichte deines Zeichens von einem schweren ersten Schritt: von einem Anfang."]},
{id:"k_basak",t:"Jungfrau: Die Gerechtigkeit zieht sich an den Himmel zurück",k:"Nach dem goldenen Zeitalter, das sie unter den Menschen verbrachte, zieht sich Astraia, die Göttin der Gerechtigkeit, an den Himmel zurück und bleibt dort, eine Ähre in der Hand.",m:[
"Der antike Dichter Aratos erzählt vom Sternbild Jungfrau unter dem Namen Astraia oder Dike. Dike bedeutet „Gerechtigkeit“.",
"In der Geschichte lebte Dike in den frühesten Tagen der Menschheit, im goldenen Zeitalter, mitten unter den Menschen. Sie ging durch Städte und über Plätze, versammelte die Ältesten und erzählte ihnen von gerechten Gesetzen. Niemand kannte den Krieg. Ochsen genügten, um die Felder zu pflügen, und niemand verspürte den Wunsch, über das Meer zu fahren.",
"Dann kam das silberne Zeitalter. Die Menschen begannen, sich von ihren alten Wegen zu entfernen. Dike ging nicht mehr unter die Menge; sie kam nur noch abends von den Bergen herab, erinnerte die Menschen an das, was sie verloren hatten, und ging wieder.",
"Im ehernen Zeitalter schmiedeten die Menschen die ersten Schwerter. Als Dike das sah, verließ sie die Erde ganz und zog sich an den Himmel zurück. Seitdem kann man sie dort nachts sehen.",
"Die Jungfrau hält eine Ähre in der Hand. Der hellste Stern des Sternbilds ist Spica, lateinisch genau für „Ähre“. Obwohl er wie ein einziges Licht aussieht, besteht Spica aus zwei heißen Sternen, die einander alle vier Tage umkreisen. Auch der türkische Name des Zeichens bedeutet „Ähre“.",
"Andere Geschichten verbinden die Jungfrau mit anderen Göttinnen. Für die einen ist sie Demeter, die Göttin der Felder und der Ernte. Für die anderen ist sie Tyche, die Göttin des Glücks. Die Geschichten wechseln, doch die Ähre in ihrer Hand bleibt immer dieselbe.",
"Diese Geschichte hat auch eine hoffnungsvolle Fortsetzung. Der römische Dichter Vergil schrieb in einem seiner Gedichte, ein neues Zeitalter werde beginnen und die Jungfrau, die Gerechtigkeit selbst, werde auf die Erde zurückkehren.",
"Die Jungfrau ist das größte Sternbild des Tierkreises. Am ganzen Himmel nimmt nur die Wasserschlange, die Hydra, mehr Platz ein. In osmanischen Texten heißt dieses Zeichen Sünbüle, was ebenfalls „Ähre“ bedeutet. Die reifende Ähre passt auch zum Platz des Zeichens im Kalender: Die Sonne zieht am Ende des Sommers hindurch, zur Erntezeit.",
"An Frühlingsabenden siehst du Spica im Südosten, ein blauweißes Licht. Die Gerechtigkeit hat sich vielleicht weit zurückgezogen, doch sie ist noch da, als hielte sie Ausschau nach einem Ort, an den sie zurückkehren kann.",
"Für alle, die im Zeichen Jungfrau geboren sind, trägt das Zeichen die Geschichte von Gerechtigkeit und Ernte zugleich: Beide wachsen mit Geduld."]},
{id:"k_terazi",t:"Waage: von den Scheren zur Waage",k:"Die alten Griechen sahen in diesen Sternen die Scheren des Skorpions; die Römer machten daraus die Waage der Gerechtigkeit.",m:[
"Die Waage ist das einzige der zwölf Zeichen, das kein Lebewesen ist. Die anderen elf zeigen einen Menschen oder ein Tier. Doch die Waage war nicht immer so.",
"Die Astronomen im alten Griechenland sahen in den Sternen dieser Himmelsgegend kein eigenes Sternbild. Für sie waren es die ausgestreckten Scheren des Skorpions gleich daneben. Sie nannten die Gegend „Chelai“, „die Scheren“.",
"Spuren dieser alten Sicht leben in den Sternnamen bis heute weiter. Die beiden hellsten Sterne der Waage tragen arabische Namen, die „die südliche Schere“ und „die nördliche Schere“ bedeuten. Sie sind zur Waage geworden, und doch erinnern sich die Sterne noch an die Arme des Skorpions.",
"Erst die Römer machten die Waage zu einem eigenen Zeichen. In diesen Sternen sahen sie die Waage, die nie aus der Hand der benachbarten Jungfrau wich, aus der Hand der Astraia, der Göttin der Gerechtigkeit. Als die Tochter der Gerechtigkeit sich an den Himmel zurückzog, nahm sie ihre Waage mit.",
"Das Sinnbild der Waage hat auch mit Astronomie zu tun. In der Antike zog die Sonne zu Herbstbeginn vor diesen Sternen entlang, in den Tagen, an denen Nacht und Tag gleich lang sind. An diesen Tagen waren Licht und Dunkelheit im Gleichgewicht wie die beiden Schalen einer Waage.",
"Weil sich der Himmel im Lauf der Zeitalter langsam verschiebt, liegt die Herbst-Tagundnachtgleiche heute an einem anderen Punkt. Das Sinnbild aber ist geblieben, wo es war.",
"In osmanischen Texten heißt das Zeichen Waage Mîzân. Das Wort bedeutet sowohl „Waage“ als auch „Maß, Gleichgewicht“. Wenn die alten Dichter über den Herbst schrieben, sagten sie, die Sonne sei in den Mîzân getreten; so sagten sie, dass Nacht und Tag gleich lang geworden waren. Noch heute heißt in der türkischen Buchhaltung die Aufstellung, die zeigt, ob die Konten ausgeglichen sind, „mizan“.",
"Suche die Waage an Sommerabenden über dem Südhorizont, zwischen der hellen Spica der Jungfrau und dem roten Antares des Skorpions. Sie ist kein auffälliges Sternbild, doch sie scheint das Gleichgewicht zwischen ihren beiden großen Nachbarn zu halten.",
"Dieser Weg von der Schere eines Skorpions zur Waage der Gerechtigkeit zeigt, dass man auch den Himmel mit der Zeit neu lesen kann. Verschiedene Menschen haben in denselben Sternen verschiedene Geschichten gesehen.",
"Wenn du im Zeichen Waage geboren bist, erzählt die Geschichte deines Zeichens davon, dieselbe Sache von beiden Seiten betrachten zu können."]},
{id:"k_akrep",t:"Skorpion: der Skorpion, der auf den Jäger wartet",k:"Als der große Jäger Orion prahlt, schickt die Erde einen kleinen Skorpion; am Himmel begegnen sich die beiden nie.",m:[
"Orion war der größte Jäger der alten griechischen Geschichten. Er sagte gern, kein Tier könne ihm entkommen. Eines Tages ging er noch weiter und prahlte, er könne jedes Tier auf der Erde erlegen.",
"Seine Worte drangen an die Ohren der Gaia, der Erde, der Mutter alles Lebendigen. Um ihre Kinder zu schützen, ließ Gaia einen kleinen Skorpion aus dem Boden hervorkommen.",
"Der riesige Jäger und der kleine Skorpion begegneten sich. Weder Orions Kraft noch seine Pfeile noch seine Keule konnten ihn vor dem Stachel des kleinen Skorpions schützen. Dort endete die Geschichte des Jägers.",
"Beide wurden an den Himmel gesetzt, aber genau auf entgegengesetzte Seiten. Darum sieht man sie nie zusammen am Himmel. Wenn der Skorpion im Osten aufgeht, geht der Jäger im Westen unter. Im Winter beherrscht Orion den Himmel, im Sommer der Skorpion. Die alten Erzähler sagten, der Jäger sei noch immer auf der Flucht vor dem Skorpion.",
"Der Skorpion ist tatsächlich eines der wenigen Sternbilder, die ihrem Namen ähnlich sehen. An Sommerabenden kannst du knapp über dem Südhorizont einen gebogenen Schwanz sehen, an dessen Ende Sterne wie ein Stachel sitzen.",
"Im Herzen des Skorpions leuchtet ein großer roter Stern: Antares. Sein Name bedeutet „Gegenspieler des Ares“. Ares war der Kriegsgott, den die Römer Mars nannten. Mit seinem roten Schein ähnelt Antares dem Planeten Mars so sehr, dass die Alten die beiden oft miteinander verglichen.",
"Antares fällt nicht nur durch seine Farbe auf, sondern auch durch seine Größe. Er ist ein alternder Riesenstern, hunderte Male breiter als die Sonne. Könnten wir ihn an die Stelle unserer Sonne setzen, würde sogar die Bahn des Mars in ihn hineinpassen. In osmanischen Texten trägt das Zeichen fast denselben Namen: Akreb.",
"Der Skorpion liegt nahe am dichtesten und hellsten Teil der Milchstraße. In einer Sommernacht fern der Lichter der Stadt siehst du um seinen Schwanz einen Schimmer wie von Sternenstaub.",
"Diese Geschichte sagt, dass man auch das kleinste Geschöpf nicht übersehen darf. Wenn in Sommernächten der Skorpion aufgeht und vom Jäger nichts zu sehen ist, wiederholt der Himmel diese Lehre, wie jedes Jahr.",
"Für alle, die im Zeichen Skorpion geboren sind, erzählt das Zeichen von einer Welt, in der auch das Kleinste zählt."]},
{id:"k_yay",t:"Schütze: der Bogenschütze, der den Applaus fand",k:"Die meisten Bücher beschreiben den Schützen als Kentauren; der antike Schriftsteller Hyginus sagt, er sei Krotos, ein Bogenschütze, der bei den Musen lebte.",m:[
"Auf alten Sternbildern wird der Schütze als Gestalt mit gespanntem Bogen gezeigt, ab der Hüfte ein Pferd. Darum erzählen viele Bücher seine Geschichte über Chiron, den weisen Kentauren.",
"Doch die antiken Schriftsteller waren sich nicht einig. Hyginus weist darauf hin, dass Kentauren keine Pfeile und Bogen benutzten und dass Chiron ein eigenes Sternbild hat, den Zentaur. Für ihn ist der Schütze ein anderer Held namens Krotos.",
"Krotos war der Sohn der Eupheme, der Amme der Musen. Er wuchs auf dem Berg Helikon bei den Musen auf, den Göttinnen der Künste und der Dichtung. Er spielte mit ihnen und hörte ihren Liedern zu.",
"In der Geschichte war Krotos der Erste, der Pfeil und Bogen erfand. Er lebte von der Jagd auf wilde Tiere. Doch seine wichtigste Entdeckung war eine andere.",
"Während die Musen sangen, schlug Krotos für sie den Takt, indem er die Hände zusammenschlug. So wurde der Rhythmus des Liedes hörbar. Im Altgriechischen bedeutet das Wort „krotos“ das Geräusch des Klatschens, den Applaus. Er hatte genau den Klang gefunden, der seinen Namen trägt.",
"Die Musen vergaßen ihm seine Hilfe nie und baten Zeus, Krotos an den Himmel zu setzen. Zeus willigte ein und stellte ihn dort mit gespanntem Bogen auf, zur Erinnerung an seine Kunst als Schütze. Den kleinen Sternenkreis zu seinen Füßen sieht man als einen Kranz, den er beim Spielen fallen ließ.",
"Den Schützen kannst du an Sommerabenden knapp über dem Südhorizont sehen. Die meisten kennen ihn heute an seiner Form einer Teekanne. Nahe der Tülle dieser Teekanne ist die Milchstraße am dichtesten, denn genau in dieser Richtung, im Schützen, liegt das Zentrum unserer Galaxie.",
"In osmanischen Texten heißt dieses Zeichen Kavs, vom arabischen Wort für „Bogen“. Dasselbe Wort lebt in den Sternnamen des Sternbilds weiter: Drei Sterne der Teekanne heißen Kaus Australis, Kaus Media und Kaus Borealis, der südliche, der mittlere und der nördliche Bogen. So steht der Bogen des Krotos noch immer am Himmel, in seinen lateinischen wie in seinen arabischen Namen.",
"Wenn du das nächste Mal am Ende eines Liedes klatschst, denkst du vielleicht an den Bogenschützen, der diesen Klang als Erster bei den Musen fand.",
"Wenn du im Zeichen Schütze geboren bist, erzählt die Geschichte deines Zeichens von jemandem, der für die Lieder anderer den Takt schlägt und ihnen Beifall spendet."]},
{id:"k_oglak",t:"Steinbock: Pan springt ins Wasser",k:"Als die Götter vor dem schrecklichen Typhon fliehen, springt Pan in einen Fluss; die Hälfte unter Wasser wird zum Fisch, die Hälfte darüber zur Ziege.",m:[
"Der Steinbock ist eines der seltsamsten Geschöpfe am Himmel: vorne eine Ziege, hinten ein Fisch. Die Geschichte dieser Gestalt beginnt an einem Tag, an dem sich sogar die alten Götter fürchteten.",
"Eines Tages erschien auf der Erde ein gewaltiges Ungeheuer namens Typhon. Es war so riesig und so wütend, dass selbst die Götter nicht standhielten; sie begannen zu fliehen. In der Geschichte flohen sie bis nach Ägypten, und dort nahmen sie Tiergestalt an, um sich zu verstecken.",
"Pan, der Gott der wilden Weiden und der Hirten, war bei ihnen. Auf der Flucht kam er an das Ufer eines Flusses und sprang ins Wasser. Doch in seiner Eile konnte er die Verwandlung nicht vollenden. Die Hälfte unter Wasser wurde zum Fisch, die Hälfte darüber zur Ziege.",
"Zeus hatte große Freude an dieser gemischten Gestalt. Um jenen Tag und Pans schnellen Einfall nicht zu vergessen, setzte er die Gestalt an den Himmel.",
"Hyginus erzählt noch eine andere Fassung. Als Zeus gegen die Titanen kämpfte, versetzte Pan die Feinde in solche Angst, dass sie alle auseinanderliefen. Das Wort „Panik“, das wir heute benutzen, kommt vom Namen dieses Gottes.",
"Manche verwechseln den Steinbock mit Amaltheia, der Ziege, die den kleinen Zeus säugte. Doch Amaltheia hat ihren eigenen Platz am Himmel: Für sie steht der helle Stern Capella im Sternbild Fuhrmann, dessen Name „Zicklein“ bedeutet.",
"Der Steinbock erscheint an Herbstabenden am Südhimmel. Er besteht aus blassen Sternen und sieht aus wie ein großes Dreieck oder ein lächelnder Mund. Unter den Lichtern der Stadt ist er schwer zu erkennen, doch in einer dunklen Nacht findest du ihn gleich östlich des Schützen.",
"Auch der Steinbock hat seinen Namen auf den Weltkarten hinterlassen. In der Antike zog die Sonne am kürzesten Tag des Jahres vor diesem Sternbild entlang. Darum heißt die südlichste Linie, über der die Sonne senkrecht stehen kann, Wendekreis des Steinbocks. In osmanischen Texten heißt das Zeichen Cedy, was ebenfalls „Zicklein“ bedeutet.",
"Die halb vollendete Verwandlung eines Gottes, der in Panik ins Wasser sprang, steht seit Tausenden von Jahren am Himmel. Vielleicht ist das Schönste an dieser Geschichte, dass selbst der aufgeregteste Moment zu einer ruhigen Gestalt zwischen den Sternen werden kann.",
"Für alle, die im Zeichen Steinbock geboren sind, ist das Zeichen die Geschichte davon, mitten in der Hast einen Ausweg zu finden."]},
{id:"k_kova",t:"Wassermann: Mundschenk der Götter",k:"Ganymed, ein junger Mann aus Troja, wird vom Adler des Zeus auf den Olymp getragen und wird zum Mundschenk, der den Göttern zu trinken bringt.",m:[
"König Tros, einer der Gründer Trojas, hatte einen Sohn: Ganymed. Die Geschichten nennen ihn den schönsten jungen Mann, der je unter den Sterblichen lebte. Er hütete die Herden seines Vaters an den Hängen des Ida-Gebirges, das man heute Kaz-Gebirge nennt.",
"Eines Tages stieß der Adler des Zeus vom Himmel herab, nahm den jungen Mann zwischen seine Schwingen und trug ihn auf den Olymp. Dort wurde Ganymed zum Mundschenk der Götter. Er war es, der ihnen Nektar an die Tafel brachte, den Trank der Unsterblichkeit.",
"Tros trauerte sehr, als sein Sohn plötzlich verschwunden war. Um den Kummer des Vaters zu lindern, schickte Zeus ihm Pferde, schnell wie der Wind, und ließ ihn wissen, dass sein Sohn nun unter den Unsterblichen lebte. Als der Vater das hörte, fand er Trost.",
"Der Krug, aus dem Ganymed sein Wasser gießt, gibt dem Wassermann seinen Namen. Auch den Adler, der ihn trug, kannst du sehen: Das Sternbild Adler liegt gleich nordwestlich des Wassermanns, erkennbar am hellen Stern Altair.",
"Auf alten Sternbildern fließt das Wasser aus dem Krug des Wassermanns wie ein Bach über den Himmel und erreicht das Maul des Südlichen Fisches. Der Stern, der am Maul des Fisches leuchtet, ist Fomalhaut, vom Arabischen für ganz einfach „Maul des Fisches“.",
"Manche erzählen die Geschichte des Wassermanns über andere Helden. Für einige ist er Deukalion, mit dem die Menschheit nach der großen Flut neu begann. Doch die bekannteste Geschichte ist die des jungen Hirten aus Troja.",
"Der Wassermann erscheint an Herbstabenden am Südhimmel. Seine Sterne sind blass, darum braucht es Geduld, ihn zu finden. Um ihn herum liegen weitere Wassersternbilder: der Walfisch, die Fische und der Südliche Fisch.",
"Einer der hellsten Sterne des Wassermanns heißt Sadalsuud. Der Name kommt aus dem Arabischen und wird meist mit „Glück der Glücke“ übersetzt. Die Alten glaubten, wenn dieser Stern mit der Sonne aufging, lägen die härtesten Wintertage hinter ihnen und die Regenzeit habe begonnen. In osmanischen Texten heißt das Zeichen Delv, was auch „Eimer“ bedeutet.",
"Ein junger Mann, der am Berghang Herden hütet und am Ende als Gestalt am Himmel Wasser ausgießt: Das macht den Wassermann zu einer der ruhigsten Geschichten des Tierkreises.",
"Wenn du im Zeichen Wassermann geboren bist, erzählt die Geschichte deines Zeichens von jemandem, der allen am Tisch Wasser einschenkt: von jemandem, der teilt."]},
{id:"k_balik",t:"Fische: zwei Fische, mit einem Band verbunden",k:"Auf der Flucht vor Typhon springen Aphrodite und ihr Sohn Eros in einen Fluss und werden zu zwei Fischen, um einander nicht zu verlieren.",m:[
"Wie die des Steinbocks spielt auch diese Geschichte an dem Tag, an dem Typhon erschien, das Ungeheuer, vor dem sich sogar die Götter fürchteten.",
"Aphrodite, die Göttin der Liebe und der Schönheit, ging mit ihrem Sohn Eros an einem Fluss entlang. Manche Fassungen nennen diesen Fluss den Euphrat. Plötzlich tauchte Typhon ganz in der Nähe auf. Es gab keinen anderen Fluchtweg.",
"Aphrodite nahm ihren Sohn an der Hand, und gemeinsam sprangen sie in den Fluss. Kaum waren sie im Wasser, wurden beide zu Fischen. So verschwanden sie aus dem Blick des Ungeheuers und glitten sicher durch das Wasser davon.",
"In manchen Fassungen waren es zwei Fische, die sie trugen. Wie man die Geschichte auch erzählt, am Ende wurden zwei Fische an den Himmel gesetzt, zur Erinnerung an diesen Augenblick.",
"Auf alten Sternbildern sind die beiden Fische am Schwanz durch ein Band miteinander verbunden. Einer der Sterne des Sternbilds heißt Alrescha, arabisch für „das Band“. Er markiert die Stelle, an der sich die beiden Fische treffen, wie ein Knoten. Wer die Geschichte liebt, sieht in diesem Band den Wunsch von Mutter und Sohn, einander im Wasser nicht zu verlieren.",
"Die Fische haben auch in der Astronomie einen besonderen Platz. Der Punkt, an dem die Sonne jedes Frühjahr den Himmelsäquator überquert, der Frühlingspunkt, liegt heute in diesem Sternbild. Vor Tausenden von Jahren lag dieser Punkt im Widder. Weil sich der Himmel langsam verschoben hat, ist er in die Fische gewandert.",
"Die Fische kannst du an Herbstabenden sehen. Ihre Sterne sind blass. Ein Fisch schwimmt unter dem großen Pegasus-Quadrat, der andere nordöstlich davon, in Richtung Andromeda.",
"In osmanischen Texten heißt das Zeichen Fische Hût, ein Wort für „großer Fisch“. Selbst der hellste Stern des Sternbilds ist recht blass und geht im Licht der Städte unter. Doch wenn du in einer dunklen Nacht den kleinen Sternenring unter dem großen Quadrat findest, hast du den Kopf des westlichen Fisches gefunden.",
"Für alle, die im Zeichen Fische geboren sind, ist das Zeichen die Geschichte davon, die Hand, die man liebt, auch im schwersten Moment nicht loszulassen.",
"In dieser Geschichte wird niemand besiegt und niemand bestraft; es gibt nur zwei, die fliehen und einander beschützen. Die Geschichte dieser beiden, die sich selbst auf der Flucht vor einem Ungeheuer an den Händen hielten, schließt den Kreis des Tierkreises. Das nächste Zeichen ist wieder der Widder, und von dort beginnen die Geschichten von Neuem."]}
];

/* ---- Yedi Gök: where does our name come from? ---- */
K.YEDIGOK={id:"k_yedigok",t:"Yedi Gök: Woher kommt unser Name?",k:"In der alten Astronomie bewegten sich sieben Planeten, vom Mond bis zum Saturn, jeder in einem eigenen Himmel; der Name der App, „Sieben Himmel“, kommt von dieser Ordnung.",m:[
"Die Astronomen früherer Zeiten stellten sich den Himmel als durchsichtige Schichten vor, eine in der anderen. In arabischen und osmanischen Texten heißen diese Schichten „felek“, Sphären. Die Erde stand in der Mitte, und die sieben Himmelskörper, die wir mit bloßem Auge sehen können, kreisten jeder in seiner eigenen Schicht, jeder in seinem eigenen Tempo.",
"Die Ordnung sah so aus (die alten türkischen Namen stehen in Klammern): im ersten und untersten Himmel der Mond; im zweiten Merkur (Utarid); im dritten Venus (Zühre); im vierten, genau in der Mitte, die Sonne (Şems); im fünften Mars (Merih); im sechsten Jupiter (Müşteri); und im siebten, äußersten Himmel Saturn (Zühal). Darüber lag die Sphäre der Fixsterne und des Tierkreises und ganz außen die neunte Sphäre, die alle anderen in Bewegung hielt.",
"Alle sieben dieser Himmelskörper sind mit bloßem Auge zu sehen. Uranus und Neptun wurden viel später mit dem Teleskop entdeckt, darum haben sie in der alten Ordnung keinen Platz. Yedi Gök berechnet auch sie, doch keiner der Wochentage gehört ihnen.",
"Die Divan-Dichter, die klassischen Dichter der osmanischen Welt, beschrieben die sieben Planeten, als wären sie Menschen. Merkur war der Schreiber des Himmels, Venus seine Musikerin. Die Sonne war der Sultan auf dem Thron, Mars der Feldherr. Jupiter war der Richter, der Gerechtigkeit sprach, und Saturn der Wächter im obersten Stockwerk.",
"In der alten Überlieferung waren auch die sieben Wochentage mit diesen sieben Planeten verbunden. Der Sonntag gehörte der Sonne, der Montag dem Mond, der Dienstag dem Mars, der Mittwoch dem Merkur, der Donnerstag dem Jupiter, der Freitag der Venus und der Samstag dem Saturn. Darum hat im Rad des Tages jeder Tag seinen eigenen Planeten.",
"Im Marifetname, geschrieben 1757, beschreibt Erzurumlu İbrahim Hakkı diese Himmel mit Zeichnungen. Ein Teil des Buches sagt, dass jede Sphäre beim Kreisen ihren eigenen Klang hervorbringt und mit diesem Klang ihres Schöpfers gedenkt. Man erzählt auch, dass die Musiker früherer Zeiten ihre Makams, die Tonarten der klassischen türkischen Musik, aus diesen Klängen schöpften.",
"Eines macht İbrahim Hakkı noch besonders interessant. Nachdem er die alten Sphären beschrieben hat, schreibt er auch über die neue Astronomie, die gerade aus dem Westen kam: Die Erde ist rund, und sie dreht sich sowohl um ihre eigene Achse als auch um die Sonne.",
"Auch Yedi Gök (Sieben Himmel) versucht, beide Sichtweisen zusammenzuhalten. Seine Berechnungen macht es mit der Genauigkeit der heutigen Astronomie. Sein Name aber stammt von den sieben Himmeln der alten Überlieferung, die zu den Sternen hinaufsah und ihnen Bedeutung gab."]};

/* ---- Wheel of the Day: the heaven of the weekday (getDay order: 0 Sunday … 6 Saturday) ---- */
K.GOK=[
{id:"gk_gunes",t:"Der vierte Himmel",m:"In der alten Überlieferung ist der Sonntag der Tag der Sonne. In der alten Astronomie kreist die Sonne im vierten Himmel, genau in der Mitte der sieben. Die Divan-Dichter nannten sie den Sultan des Himmels: drei Planeten unter ihr, drei über ihr und die Sonne auf dem Thron dazwischen."},
{id:"gk_ay",t:"Der erste Himmel",m:"In der alten Überlieferung ist der Montag der Tag des Mondes. In der alten Astronomie bewegt sich der Mond im untersten der sieben Himmel, dem, der uns am nächsten ist. Das Marifetname nennt diese Schicht auch „den Himmel der Welt“. Mit seinem wechselnden Gesicht bringt der Mond den Himmel der Erde am nächsten."},
{id:"gk_mars",t:"Der fünfte Himmel",m:"In der alten Überlieferung ist der Dienstag der Tag des Mars. In der alten Astronomie kreist Mars (Merih, sein alter türkischer Name) im fünften Himmel. Die Divan-Dichter beschrieben ihn als Feldherrn des Himmels; seine rote Farbe ist leicht zu erkennen."},
{id:"gk_merkur",t:"Der zweite Himmel",m:"In der alten Überlieferung ist der Mittwoch der Tag des Merkur. In der alten Astronomie kreist Merkur (Utarid, sein alter türkischer Name) im zweiten Himmel. Die Divan-Dichter nannten ihn den Schreiber des Himmels: einen Schreiber mit der Feder in der Hand, der alles aufschreibt."},
{id:"gk_jupiter",t:"Der sechste Himmel",m:"In der alten Überlieferung ist der Donnerstag der Tag des Jupiter. In der alten Astronomie kreist Jupiter (Müşteri, sein alter türkischer Name) im sechsten Himmel. Die Divan-Dichter sahen in ihm den Richter des Himmels; alte Texte nennen ihn auch „das große Glück“."},
{id:"gk_venus",t:"Der dritte Himmel",m:"In der alten Überlieferung ist der Freitag der Tag der Venus. In der alten Astronomie kreist Venus (Zühre, ihr alter türkischer Name) im dritten Himmel. Die Divan-Dichter stellten sie sich als Musikerin vor, die den Himmel mit Freude erfüllt."},
{id:"gk_saturn",t:"Der siebte Himmel",m:"In der alten Überlieferung ist der Samstag der Tag des Saturn. In der alten Astronomie kreist Saturn (Zühal, sein alter türkischer Name) im siebten und höchsten Himmel. Die Divan-Dichter nannten ihn den Wächter und Schatzmeister des Himmels; am äußeren Rand der sieben Himmel ist er der langsamste Wanderer von allen."}];

/* ---- Tefviz-name: Turkish lines unchanged; German meanings only ---- */
K.TEFVIZ={id:"k_tefviz",t:"Tefviz-name: „Neylerse güzel eyler“ (Was Er auch tut, Er tut es schön)",k:"Das Trostgedicht von İbrahim Hakkı, das in allem, was geschieht, nach etwas Gutem sucht.",
 giris:[
 "Erzurumlu İbrahim Hakkı wurde 1703 in Hasankale geboren, dem heutigen Pasinler bei Erzurum im Osten der Türkei. Als junger Mann ging er nach Tillo, einer kleinen Stadt bei Siirt, und lernte dort bei seinem Lehrer İsmâil Fakîrullah. Er starb 1780 und wurde in Tillo begraben, im Grabmal seines Lehrers.",
 "Sein bekanntestes Werk ist das Marifetname, das er 1757 vollendete. Es ist ein großes Sammelwerk, das viele Themen vereint, vom Himmel bis zum menschlichen Körper, vom Wissen bis zu den Zuständen des Herzens. Das Tefviz-name ist ein Gedicht in diesem Buch.",
 "„Tefvîz“ bedeutet, seine Angelegenheiten Gott anzuvertrauen, nachdem man getan hat, was man konnte: Ihm vertrauen und loslassen. Jede Strophe des Gedichts endet mit denselben Worten: „Mevlâ görelim neyler, neylerse güzel eyler.“ Auf Deutsch etwa: Lass uns sehen, was der Herr tut; was Er auch tut, Er tut es schön.",
 "Dieses Gedicht ist keine Weissagung, sondern ein Trost. Seit Jahrhunderten greifen Menschen in schweren Tagen danach."],
 nakarat:["Mevlâ görelim neyler","Neylerse güzel eyler"],
 bent:[
 ["Hak şerleri hayr eyler","Zannetme ki gayr eyler","Ârif anı seyr eyler"],
 ["Sen Hakk'a tevekkül kıl","Tefvîz id ü râhat bul","Sabreyle ve râzı ol"],
 ["Hallâk-ı Rahîm oldur","Rezzâk-ı Kerîm oldur","Fa‘‘âl-i Hakîm oldur"],
 ["Bil kâdı-i hâcâtı","Kıl ana münâcâtı","Terk eyle murâdâtı"],
 ["Bir işi murâd etme","Olduysa ‘inâd etme","Hakk'dandır o reddetme"],
 ["Hakk'ın olacak işler","Boşdur gam ü teşvişler","Ol hikmetini işler"],
 ["Hep işleri fâyıkdır","Birbirine lâyıkdır","Neylerse muvâfıkdır"],
 ["Mü'min işi reng olmaz","Âkil huyu ceng olmaz","Ârif dili teng olmaz"],
 ["Hôş sabr-ı cemîlimdir","Takdîr kefîlimdir","Allâh ki vekîlimdir"],
 ["Her dilde anın adı","Her cânda anın yâdı","Her kuladır imdâdı"],
 ["Nâçâr olacak yerde","Nâgâh açar ol perde","Dermân eder ol derde"],
 ["Her kuluna her anda","Geh kahr ü geh ihsânda","Her anda o bir şânda"],
 ["Geh kalbini boş eyler","Geh hulkunu hôş eyler","Geh ‘aşkına dûş eyler"],
 ["Az ye az uyu az iç","Ten mezbelesinden geç","Dil gülşenine gel göç"],
 ["Geçmişle geri kalma","Müstakbele hem dalma","Hâl ile dahi olma"],
 ["Gel hayrete dal bir yol","Kendin unut anı bul","Koy gafleti hâzır ol"],
 ["Hep remz ü işâretdir","Hep gamz ü beşâretdir","Hep ‘ayn-ı ‘inâyetdir"],
 ["Bil elsine-i halkı","Aklâm-ı Hakk ey Hakkî","Öğren edeb ü hulkı"]],
 son:["Vallâhi güzel etmiş","Billâhi güzel etmiş","Tallâhi güzel etmiş","Allâh görelim n'etmiş","N'etmişse güzel etmiş"],
 not:"Die Zahl der Strophen, ihre Reihenfolge und manche Wörter unterscheiden sich von Ausgabe zu Ausgabe. Hier stehen die 19 Strophen, deren Wortlaut in verschiedenen Quellen übereinstimmt, in der Schreibweise dieser Quellen. Die deutschen Zeilen geben die schlichte Bedeutung wieder; sie sind keine Nachdichtung.",
 /* lines that come in turn on hard days; meanings written fresh for this app */
 dize:[
 {d:"Hak şerleri hayr eyler",a:"Selbst aus etwas, das schlecht aussieht, kann Gutes wachsen; der Dichter sieht darin Gottes Werk."},
 {d:"Sabreyle ve râzı ol",a:"Du musst nicht heute alles in Ordnung bringen; geduldig zu warten ist auch ein Weg nach vorn."},
 {d:"Nâgâh açar ol perde",a:"Wo es keinen Ausweg zu geben scheint, kann sich der Vorhang heben, wenn du es am wenigsten erwartest."},
 {d:"Dermân eder ol derde",a:"Der Dichter vertraut darauf, dass der, der den Schmerz gibt, auch seine Heilung gibt."},
 {d:"Ol hikmetini işler",a:"Sorge dich nicht umsonst; in dem, was gerade geschieht, kann eine Weisheit liegen, die wir noch nicht sehen."},
 {d:"Olduysa ‘inâd etme",a:"Wer sich gegen das stemmt, was schon geschehen ist, wird müde; es anzunehmen macht die Last leichter."},
 {d:"Birbirine lâyıkdır",a:"Am Ende fügen sich die Teile eines Lebens zusammen; auch der Stein von heute findet seinen Platz."},
 {d:"Geçmişle geri kalma",a:"Wer am Gestern hängt, verliert das Heute; lass das Vergangene vergangen sein."},
 {d:"Müstakbele hem dalma",a:"Versinke auch nicht in Sorgen um morgen; schau auf den Augenblick, den du in den Händen hältst."},
 {d:"Geh hulkunu hôş eyler",a:"Das Herz wird manchmal eng und öffnet sich wieder; auch die Schwere von heute geht vorüber."},
 {d:"Her kuladır imdâdı",a:"Für den Dichter erreicht die Hilfe jeden; niemand bleibt ganz allein."},
 {d:"Gel hayrete dal bir yol",a:"Halte einen Moment inne und sieh alles mit Staunen an; wenn du dich selbst vergisst, wird die Last leichter."},
 {d:"Hep ‘ayn-ı ‘inâyetdir",a:"Der Dichter sieht in allem, was geschieht, eine Spur von Gnade."},
 {d:"Takdîr kefîlimdir",a:"Was bestimmt ist, bürgt für mich, sagt der Dichter; das zu wissen bringt dem Herzen Ruhe."},
 {d:"Neylerse güzel eyler",a:"Die Worte, die in jeder Strophe wiederkehren: Was Er auch tut, Er tut es schön."}],
 /* EXTRA KEY: plain German meanings, one per stanza (same order as bent), plus the refrain and the closing lines. */
 anlam:{
  lead:"Unter jeder Strophe steht ihre schlichte Bedeutung auf Deutsch. Sie erklärt die Worte; sie ist keine Nachdichtung.",
  nakarat:"Lass uns sehen, was der Herr tut; was Er auch tut, Er tut es schön.",
  bent:[
  "Gott wendet das Schwere zum Guten; glaube nicht, dass Er anders handelt. Wer wirklich weiß, schaut einfach zu, wie es sich entfaltet.",
  "Vertraue auf Gott; überlass Ihm deine Angelegenheiten und finde Ruhe. Sei geduldig und sei mit dem, was kommt, im Frieden.",
  "Er ist der barmherzige Schöpfer, der großzügige Versorger, der Weise, der alles bewirkt.",
  "Erkenne, wer jedes Bedürfnis stillt; schütte Ihm im Gebet dein Herz aus und lass ab davon, dich an deine eigenen Wünsche zu klammern.",
  "Häng dein Herz nicht starr an ein einziges Ergebnis. Wenn etwas geschehen ist, kämpfe nicht dagegen an; es kommt von Gott, darum stoß es nicht von dir.",
  "Was geschehen soll, liegt in Gottes Hand; Sorge und Unruhe sind vergeblich. Er wirkt Seine eigene Weisheit.",
  "Alle Seine Werke sind vortrefflich; sie passen zueinander, und was Er auch tut, ist stimmig.",
  "Das Tun eines Gläubigen kennt keine Verstellung, das Wesen eines Weisen ist nicht der Streit, und der Zunge dessen, der Gott kennt, gehen die guten Worte nie aus.",
  "Schöne Geduld ist mein Trost, die Bestimmung bürgt für mich, und Gott ist der, auf den ich mich verlasse.",
  "Sein Name ist auf jeder Zunge, Sein Gedenken lebt in jeder Seele, und Seine Hilfe erreicht jeden Seiner Diener.",
  "Gerade dort, wo es keinen Ausweg zu geben scheint, hebt Er plötzlich den Vorhang und bringt Heilung für diesen Schmerz.",
  "Jedem Seiner Diener, in jedem Augenblick, mal mit Härte und mal mit Güte: In jedem Augenblick ist Er an einem neuen Werk.",
  "Manchmal leert Er dein Herz, manchmal macht Er dein Wesen sanft, manchmal lässt Er dich in Seine Liebe fallen.",
  "Iss wenig, schlaf wenig, trink wenig; lass die Schwere des Körpers hinter dir und komm, zieh um in den Rosengarten des Herzens.",
  "Bleib nicht in der Vergangenheit stecken, ertrinke auch nicht in der Zukunft, und verliere dich nicht einmal im gegenwärtigen Augenblick.",
  "Komm, versinke einmal ganz im Staunen; vergiss dich selbst und finde Ihn. Leg die Achtlosigkeit ab und sei ganz gegenwärtig.",
  "Alles ist Zeichen und Andeutung, alles stiller Blick und frohe Botschaft, alles das Antlitz der Gnade selbst.",
  "Wisse, o Hakkı, die Zungen der Menschen sind die Federn Gottes; lerne gutes Benehmen und einen freundlichen Charakter."],
  son:"Bei Gott, Er hat es schön gemacht (dreimal gesagt, mit drei Formen des Schwurs). Lass uns sehen, was Gott getan hat: Was Er auch getan hat, Er hat es schön getan."}};

/* ---- the Moon's 28 mansions (list and intro come from TUT_DE.MZ) ---- */
K.MENZIL={id:"m_intro",t:"Die 28 Mondstationen",k:"Die 28 Stationen, an denen der Mond Nacht für Nacht rastet, mit ihren Namen, ihren Sternen und den Bedeutungen, die ihnen die Alten gaben."};

/* ---- V0.7.4: the seven planets (shown once, at the first encounter in the daily reading; "The seven planets" shelf in the Library) ---- */
K.UI.shelf.gezegen="Die sieben Planeten";
K.UI.shelfSub.gezegen="Die sieben Planeten der alten Astronomie: ihre alten Namen, ihre Legenden, ihre Bedeutung in deinem Horoskop";
K.UI.gezHead="Die Geschichte des Planeten";
K.UI.gezMore="Alle sieben Planeten stehen in der Bibliothek";
K.GEZEGEN=[
{id:"p_gunes",n:"Sonne",t:"Die Sonne: Şems",k:"Der Stern, den alte Texte „das größte Licht“ nannten.",m:"In der alten Sprache hatte die Sonne viele Namen: Şems, Mihr, Hurşid, Âftâb. Alte Texte nennen sie „das größte Licht“ und den Mond „das kleinere Licht“. Der Tag und das Jahr werden beide nach ihrem Rhythmus gemessen. In deinem Horoskop spricht die Sonne von deinem Kern: von der Wärme in dir, von dem Licht, das dich zu dem macht, was du bist."},
{id:"p_ay",n:"Mond",t:"Der Mond: Kamer",k:"Unser Nachbar, der sein Licht von der Sonne leiht und mit seinem Gesicht die Zeit zählt.",m:"Kamer ist der alte türkische Name des Mondes. Die Divan-Dichtung nennt ihn den Wesir der Sonne, und tatsächlich bekommt er sein Licht von ihr. Im Türkischen bedeutet das Wort „ay“ sowohl dieses Licht am Himmel als auch einen Monat von dreißig Tagen; auch im Deutschen sind Mond und Monat verwandt. Lange Zeit zählten die Menschen die Zeit nach seinen Phasen. In deinem Horoskop spricht der Mond von deinen Gefühlen: davon, was dich beruhigt, und davon, was du brauchst."},
{id:"p_merkur",n:"Merkur",t:"Merkur: Utarid",k:"Der schnellste Planet, benannt nach dem Boten der Götter.",m:"Utarid ist der alte türkische Name des Merkur. Die Römer benannten ihn nach dem flinken Boten der Götter; die Griechen nannten ihn Hermes. Er umrundet die Sonne in 88 Tagen, schneller als jeder andere Planet. Die Menschen früherer Zeiten glaubten, wenn er einem anderen Planeten begegne, nehme er dessen Wesen an. In deinem Horoskop zeigt Merkur, wie du denkst und wie du dich in Worte fasst."},
{id:"p_venus",n:"Venus",t:"Venus: Zühre",k:"Der Hirtenstern, Morgenstern und Abendstern zugleich.",m:"Zühre ist der alte türkische Name der Venus; die Menschen auf dem Land nennen sie auch den Hirtenstern. In alten Texten ist sie Morgenstern und Abendstern zugleich und außerdem „das kleine Glück“. Die Römer gaben ihr den Namen ihrer Göttin der Liebe und der Schönheit; sie ist der einzige Planet, der nach einer Göttin benannt ist. In deinem Horoskop zeigt Venus, was du liebst und wie du liebst."},
{id:"p_mars",n:"Mars",t:"Mars: Merih",k:"Der Planet, dessen rotem Licht die Menschen früher mit Respekt und Vorsicht begegneten.",m:"Merih ist der alte türkische Name des Mars; auf Persisch hieß er auch Behram, auf Arabisch „der Rote“. Die Römer gaben diesem roten Licht den Namen ihres Kriegsgottes; die Griechen nannten ihn Ares. Die alte Überlieferung betrachtete ihn ein wenig mit Vorsicht, und doch ist dieselbe Kraft auch der Mut, der dich auf den Weg bringt. In deinem Horoskop zeigt Mars deine Energie, deinen Mut und wie du dich für das einsetzt, was du willst."},
{id:"p_jupiter",n:"Jupiter",t:"Jupiter: Müşteri",k:"Der größte Planet, benannt nach dem König der Götter.",m:"Müşteri ist der alte türkische Name des Jupiter; man nannte ihn auch Hürmüz. Die Römer benannten ihn nach dem König ihrer Götter, die Griechen nach Zeus; er ist zugleich der größte Planet des Sonnensystems. Eine alte Versdichtung, Mihr ü Müşteri, erzählt von zwei treuen Freunden, die die Namen der Sonne und des Jupiter tragen. In deinem Horoskop zeigt Jupiter, wo du wächst und durch welche Tür dein Glück hereinkommt."},
{id:"p_saturn",n:"Saturn",t:"Saturn: Zühal",k:"Der geduldige Planet, benannt nach dem Gott der Zeit.",m:"Zühal ist der alte türkische Name des Saturn; die Römer benannten ihn nach ihrem Gott des Ackerbaus und der Zeit. Er umrundet die Sonne in etwa 29 Jahren, der langsamste der Planeten, die man mit bloßem Auge sehen kann. Die alten Astrologen hielten ihn für einen schweren Planeten; doch seine Langsamkeit spricht von Geduld und sein Gewicht von Arbeit, die Bestand hat. In deinem Horoskop zeigt Saturn die Lektionen, die du mit der Zeit lernst, und die Dinge, die du für die Dauer baust."}];
return K})();
if(typeof module!=="undefined")module.exports=KUT_DE;
/* Yedi Gök (Sieben Himmel) — German texts (V0.8.4). Same keys as lang_tr.js; translated from the Turkish in the warm V0.7.4 tone, with "du".
   Planet, sign and point names arrive as Turkish data keys and are rendered here (PN, PL[..].n).
   German nouns stay capitalised: templates never lower-case a noun; where reading.js hands in a lower-cased label (BRIEF.best), cap() restores it.
   Dates: reading.js glues "day + MON" ("17 Dezember"); DN/fx below add the German day dot ("17. Dezember", "3.–5. Dezember").
   SIGNT[i][0] are adjective lists used predicatively or as adverbs only ("du bist …", "du reagierst …"), so they never need endings;
   SIGNT[i][1] are bare infinitive phrases, always placed after a colon ("Was dich antreibt: …").
   PL[..]: n = name, a = accusative and d = dative with "dein-" ("deine Geburtssonne" / "deiner Geburtssonne"); np = d (Turkish np is dative), ng = genitive.
   acc and tk are chosen so that nominative and accusative look the same; every tk is an "x und y" list (plural verb). */
var LANG_DE=(function(){
const cap=s=>String(s).charAt(0).toLocaleUpperCase("de")+String(s).slice(1);
const nl=l=>l.length>1?l.slice(0,-1).join(", ")+" und "+l[l.length-1]:l.join("");
const MON=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const WD=["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
/* German day dot: "17 Dezember" → "17. Dezember", "3–5 Dezember" → "3.–5. Dezember", "3, 8 Mai" → "3., 8. Mai" (only before a month name) */
const DRX=new RegExp("\\b(\\d{1,2})(?=(?:(?:–|, )\\d{1,2})* (?:"+MON.join("|")+")\\b)","g");
const fx=s=>String(s).replace(DRX,"$1.");
const DN=d=>`${d}.`;
const SIGNS=["Widder","Stier","Zwillinge","Krebs","Löwe","Jungfrau","Waage","Skorpion","Schütze","Steinbock","Wassermann","Fische"];
const LOC=["im Widder","im Stier","in den Zwillingen","im Krebs","im Löwen","in der Jungfrau","in der Waage","im Skorpion","im Schützen","im Steinbock","im Wassermann","in den Fischen"];
const DAT=["in den Widder","in den Stier","in die Zwillinge","in den Krebs","in den Löwen","in die Jungfrau","in die Waage","in den Skorpion","in den Schützen","in den Steinbock","in den Wassermann","in die Fische"];
const ABL=["aus dem Widder","aus dem Stier","aus den Zwillingen","aus dem Krebs","aus dem Löwen","aus der Jungfrau","aus der Waage","aus dem Skorpion","aus dem Schützen","aus dem Steinbock","aus dem Wassermann","aus den Fischen"];
/* bare sign name → "im Widder" / "in der Waage" (other text passes through) */
const im=s=>{const i=SIGNS.indexOf(s);return i>=0?LOC[i]:"in "+s};
const PN={"Güneş":"Sonne","Ay":"Mond","Merkür":"Merkur","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptun","Plüton":"Pluto","Kuzey Düğüm":"Nordknoten","Yükselen":"Aszendent","MC":"MC","Rahu":"Rahu","Ketu":"Ketu"};
const pn=p=>PN[p]||p;
/* article where German needs one: "die Sonne", "der Mond"; planets stay bare ("Mars", "Venus") */
const ARTN={"Sonne":"die","Mond":"der","Nordknoten":"der","Aszendent":"der","MC":"das"};
const pA=p=>{const n=pn(p);return ARTN[n]?ARTN[n]+" "+n:n},pS=p=>cap(pA(p));
const ASPN={"kavuşum":"Konjunktion","altmışlık":"Sextil","kare":"Quadrat","üçgen":"Trigon","karşıt":"Opposition"};
/* followed by a dative: "im Quadrat zu deiner Geburtssonne" */
const ASPL={"kavuşum":"in Konjunktion mit","altmışlık":"im Sextil zu","kare":"im Quadrat zu","üçgen":"im Trigon zu","karşıt":"in Opposition zu"};
const DOM=["du selbst, dein Auftreten und Neuanfänge","Geld, Einkommen und das, was dir wichtig ist","Kommunikation, kurze Wege, Geschwister und Nachbarn","Zuhause, Familie und innere Ruhe","Liebe, Freude, Kreativität und Kinder","Alltagsarbeit, Routinen und Gesundheitsgewohnheiten","Beziehungen, Partnerschaften und Vereinbarungen","gemeinsames Geld, Schulden und tiefe Gefühle","ferne Orte, Bildung, Überzeugungen und das große Ganze","Beruf, Ansehen und Ziele","Freunde, dein Umfeld, Teams und Hoffnungen","Ruhe, deine innere Welt und Abschlüsse"];
const MH=["Der Mond steht in deinem eigenen Haus: Deine Gefühle sind klar, deine Energie ist genau da, wo sie hingehört. Nimm dir Zeit für dich und gönn deinem Äußeren ein wenig Pflege; fang etwas Neues an, auch wenn es klein ist. Heute fällst du anderen leichter auf.",
"Heute kreisen deine Gedanken um Geld, Komfort und das, was dir wichtig ist. Wirf einen Blick auf deine Ausgaben, leg ein wenig zur Seite oder kauf dir etwas, das dir guttut. Dein Gefühl von Sicherheit nährt sich heute auch ein bisschen aus einem ruhigen Polster in der Tasche.",
"Ein lebhafter, gesprächiger Tag. Nachrichten, kurze Wege, Geschwister und Nachbarn rücken in den Vordergrund. Schreiben, anrufen und liegengebliebene Antworten erledigen geht heute leicht. Dein Kopf ist schnell; pass nur auf, dass du dich nicht verzettelst.",
"Ein Tag, der dich nach innen und nach Hause zieht. Familie, Haushalt und Erholung gehen vor; große Auftritte draußen sind heute nicht dran. Verbring den Abend ruhig zu Hause, mit deinen Liebsten oder mit dir allein.",
"Ein Tag für Freude, Liebe und Kreativität. Die Luft ist wunderbar für Flirts, Hobbys, Spiel und dafür, dich auszudrücken. Verwöhn dich ein bisschen; deine Freude steckt auch die Menschen um dich herum an.",
"Ein Tag für Arbeit und Ordnung. Erledige, was sich angesammelt hat, mach deine Liste schlanker und kehr zu deinen gesunden Gewohnheiten zurück. Kleine, aber regelmäßige Schritte entlasten dich heute sehr.",
"Heute stehen die anderen im Mittelpunkt. Gespräche zu zweit, Partnerschaften und Beziehungen rücken nach vorn; Einigung fällt leichter als sonst. Zuhören bringt dir heute mehr, als deine eigene Geschichte zu erzählen.",
"Ein Tag, an dem deine Gefühle tief und zart sind. Gemeinsames Geld, Schulden oder etwas, das an dir nagt, kann zur Sprache kommen; lass dich auf keine großen Risiken ein. Überfordere dich nicht und ruh dich früh aus; morgen fühlt sich alles leichter an.",
"Ein Tag, um deinen Horizont zu weiten. Schön zum Lernen, Pläneschmieden, für Verbindungen in die Ferne und für Gespräche mit Tiefgang. Tritt ein wenig aus dem Alltagstrubel heraus und schau auf das große Ganze; das tut dir gut.",
"Ein Tag für deinen Beruf und dafür, gesehen zu werden. Konzentrier dich auf deine Ziele; kümmere dich um Vorgesetzte, Amtliches und deinen Ruf. Was du heute leistest, wird bemerkt, also zeig dich von deiner besten Seite.",
"Ein geselliger Tag voller Hoffnung. Freunde, Teamarbeit und neue Kontakte tun dir gut. Melde dich bei jemandem, den du lange nicht angerufen hast, oder schließ dich einer Gruppe an.",
"Ein stiller, nach innen gewandter Tag. Ruh dich aus, bring Angefangenes zu Ende und gönn dir Zeit mit dir allein. Wenn deine Energie niedrig ist, ist das völlig normal; heute ist wenig tun und gut ausruhen die beste Wahl."];
const MHS=["Zeit für dich","Geld und Komfort","Kommunikation","Zuhause und Familie","Freude und Liebe","Arbeit und Routine","Beziehungen","ein zarter Tag","weite Horizonte","Beruf","Geselligkeit","Ruhe"];
const PH=["Neumond","Zunehmende Sichel","Erstes Viertel","Zunehmender Mond","Vollmond","Abnehmender Mond","Letztes Viertel","Balsamischer Mond"];
const PHT=["Zeit zum Säen: Setz deine Absicht und fang etwas Neues an.","Gib dem, was du begonnen hast, Kraft; die ersten Schritte werden jetzt leichter.","Zeit, zu entscheiden und zu handeln; das Hindernis vor dir bringt dich in Bewegung.","Zeit für Feinschliff und Geduld; du kommst dem Ergebnis näher.","Die Gefühle sind stark, deine Mühe wird sichtbar. Eine schöne Zeit, um etwas abzuschließen und zu feiern.","Zeit zum Teilen; gib weiter, was du gelernt hast.","Zeit, Bilanz zu ziehen und loszulassen; sortier aus, was dir zur Last geworden ist.","Zeit für Ruhe und Abschluss; sammle deine Kraft vor dem neuen Zyklus."];
const QN=["Neumond","Erstes Viertel","Vollmond","Letztes Viertel"];
const PL={"Güneş":{n:"Sonne",a:"deine Geburtssonne",d:"deiner Geburtssonne",np:"deiner Geburtssonne",ng:"deiner Geburtssonne",acc:"dein Selbstbild und dein Selbstvertrauen",tk:"Aufmerksamkeit und Lebenskraft",pv:"dieser Bereich steht jetzt in deinem Fokus."},
"Ay":{n:"Mond",a:"deinen Geburtsmond",d:"deinem Geburtsmond",np:"deinem Geburtsmond",ng:"deines Geburtsmondes",acc:"deine Gefühle und dein Familienleben",tk:"Gefühle und Stimmungen",pv:"deine Gefühle sammeln sich in diesem Bereich."},
"Merkür":{n:"Merkur",a:"deinen Geburts-Merkur",d:"deinem Geburts-Merkur",np:"deinem Geburts-Merkur",ng:"deines Geburts-Merkur",acc:"dein Denken und deine Art zu kommunizieren",tk:"Gespräche, Neuigkeiten und Entscheidungen",pv:"in diesem Bereich rücken Nachrichten, Pläne und Entscheidungen nach vorn."},
"Venüs":{n:"Venus",a:"deine Geburts-Venus",d:"deiner Geburts-Venus",np:"deiner Geburts-Venus",ng:"deiner Geburts-Venus",acc:"deine Beziehungen und deine Freuden",tk:"Liebe, Genuss und Geld",pv:"hier warten Freude, Harmonie und eine Chance beim Geld."},
"Mars":{n:"Mars",a:"deinen Geburts-Mars",d:"deinem Geburts-Mars",np:"deinem Geburts-Mars",ng:"deines Geburts-Mars",acc:"deine Willenskraft und deine Energie",tk:"Energie, Mut und Wettbewerb",pv:"hier ist deine Energie hoch; überstürz nichts und halt dich aus Streit heraus."},
"Jüpiter":{n:"Jupiter",a:"deinen Geburts-Jupiter",d:"deinem Geburts-Jupiter",np:"deinem Geburts-Jupiter",ng:"deines Geburts-Jupiter",acc:"deine Überzeugungen und deine Chancen",tk:"Wachstum und Chancen",pv:"dieser Bereich wächst; bleib offen für die Gelegenheiten, die kommen."},
"Satürn":{n:"Saturn",a:"deinen Geburts-Saturn",d:"deinem Geburts-Saturn",np:"deinem Geburts-Saturn",ng:"deines Geburts-Saturn",acc:"deine Pflichten und die Ordnung in deinem Leben",tk:"Verantwortung und Geduld",pv:"dieser Bereich verlangt Verantwortung und Geduld von dir."},
"Uranüs":{n:"Uranus",a:"deinen Geburts-Uranus",d:"deinem Geburts-Uranus",np:"deinem Geburts-Uranus",ng:"deines Geburts-Uranus",acc:"dein Bedürfnis nach Freiheit",tk:"plötzlicher Wandel und Befreiung",pv:"hier sind Überraschungen und Veränderungen unterwegs."},
"Neptün":{n:"Neptun",a:"deinen Geburts-Neptun",d:"deinem Geburts-Neptun",np:"deinem Geburts-Neptun",ng:"deines Geburts-Neptun",acc:"deine Träume und deine Intuition",tk:"Inspiration und Unklarheit",pv:"hier gibt es Inspiration, auch wenn nicht alles klar zu erkennen ist."},
"Plüton":{n:"Pluto",a:"deinen Geburts-Pluto",d:"deinem Geburts-Pluto",np:"deinem Geburts-Pluto",ng:"deines Geburts-Pluto",acc:"Fragen von Macht und Kontrolle",tk:"tiefe Verwandlung und Erneuerung",pv:"hier läuft eine tiefe, langsame Verwandlung."},
"Kuzey Düğüm":{n:"Nordknoten",a:"deinen Nordknoten",d:"deinem Nordknoten",np:"deinem Nordknoten",ng:"deines Nordknotens",acc:"die Richtung deines Lebens"},
"Yükselen":{n:"Aszendent",a:"deinen Aszendenten",d:"deinem Aszendenten",np:"deinem Aszendenten",ng:"deines Aszendenten",acc:"deine Wirkung auf andere und deine Neuanfänge"},
"MC":{n:"MC",a:"dein MC",d:"deinem MC",np:"deinem MC",ng:"deines MC",acc:"deine Laufbahn und dein Ansehen"}};
/* natal point in dative / accusative; unknown names pass through */
const natD=p=>PL[p]?PL[p].d:pn(p),natA=p=>PL[p]?PL[p].a:pn(p);
function aspSentence(tr,nat,type){const a=PL[tr],b=PL[nat],tk=cap(a.tk),T=pS(tr);
 if(type==="kavuşum")return `${T} läuft gerade über ${b.a}. ${tk} berühren ${b.acc} ganz direkt.`;
 if(type==="üçgen")return `${T} bildet ein Trigon zu ${b.d}. ${tk} unterstützen ${b.acc} ganz mühelos.`;
 if(type==="altmışlık")return `${T} bildet ein Sextil zu ${b.d}. ${tk} bieten dir eine kleine Chance, ${b.acc} zu stärken.`;
 if(type==="kare")return `${T} bildet ein Quadrat zu ${b.d}. ${tk} setzen ${b.acc} etwas unter Spannung; nutzt du diese Spannung gut, bringt sie dich weiter.`;
 return `${T} steht in Opposition zu ${b.d}. Jetzt braucht es ein Gleichgewicht, hier ${a.tk}, dort ${b.acc}; oft kommt das Thema über einen anderen Menschen zu dir.`}
const SIGNT=[["mutig, direkt und schnell","handeln und als Erstes losgehen"],["ruhig, geduldig und beständig","Sicherheit, Komfort und greifbare Ergebnisse erreichen"],["neugierig, gedanklich flink und gesprächig","lernen, reden und Abwechslung erleben"],["feinfühlig, fürsorglich und treu","dazugehören und die Menschen schützen, die du liebst"],["warmherzig, stolz und großzügig","gesehen werden, Anerkennung bekommen und etwas erschaffen"],["sorgfältig, analytisch und hilfsbereit","nützlich sein und alles in Ordnung bringen"],["freundlich, fair und harmonisch","Gleichgewicht, Schönheit und gute Beziehungen schaffen"],["intensiv, tief und entschlossen","in die Tiefe gehen und echte Bindungen eingehen"],["optimistisch, freiheitsliebend und offenherzig","entdecken, lernen und Sinn finden"],["ernsthaft, diszipliniert und ehrgeizig","etwas Solides aufbauen und dein Ziel erreichen"],["unabhängig, erfinderisch und eigenständig","frei bleiben und anders denken"],["sensibel, intuitiv und verträumt","fühlen, träumen und Verbindung spüren"]];
/* Vedisch */
const TARAT=["Der Tag deines eigenen Sterns: Deine Gefühle sind stark, dein Körper ist empfindsam. Die vedische Tradition sieht darin einen Tag, um zu dir selbst zurückzukehren; übereile nichts Wichtiges. Viel Wasser, ein ruhiges Tempo und früh schlafen gehen tun dir gut.",
"Der Stern der Fülle. Ein unterstützter Tag für Geld, Einkäufe und neue Vorhaben. Fordere eine Zahlung ein, die du aufgeschoben hast, oder triff die kleine Geldentscheidung, die du zurückgehalten hast.",
"Der Stern der Hindernisse. Ein Tag, an dem Dinge stocken oder sich verzögern können; verschieb große Entscheidungen, Unterschriften und Reisen, wenn es geht. Wenn dein Plan stockt, erzwing nichts; warte auf den nächsten Tag.",
"Der Stern von Frieden und Heilung. Ein schöner Tag zum Ausruhen, für Arbeiten im Haus und um gut für dich zu sorgen. Körper und Geist wollen sich erholen; lass es zu.",
"Der Stern des Widerstands. Reibung und Sturheit mit anderen können aufkommen. Lass dich auf keinen Streit ein; heb die Stimme nicht, auch wenn du recht hast. Still und allein an deinen Aufgaben zu arbeiten bringt heute mehr.",
"Der Stern des Erfolgs. Zielgerichtete Arbeit trägt Früchte; ein starker Tag, um etwas Wichtiges abzuschließen oder zu beginnen. Mach dich bereit, den Lohn deiner Mühe zu sehen.",
"Der schwere Stern. Heute ermüdest du vielleicht schnell; achte darauf, zu bewahren, was du hast. Fang nichts Neues an und geh keine Risiken ein. Die vedische Tradition rät an diesem Tag, ruhig zu bleiben und jemandem etwas Gutes zu tun.",
"Der Stern der Freunde. Gegenseitige Hilfe und gute Beziehungen rücken nach vorn; gut für Zusammenarbeit, Treffen und Versöhnung. Die Menschen begegnen dir heute wärmer.",
"Der Stern der engsten Freunde. Unterstützung, Harmonie und Glück; im vedischen Kalender einer der besten Tage für wichtige Schritte. Wenn du um etwas bitten oder ein Angebot machen willst, dann heute."];
const TARATR=["Geburt","Fülle","Hindernis","Frieden","Widerstand","Erfolg","Mühe","Freund","enger Freund"];
const CHANDRA="Chandrashtama: Der Mond steht im 8. Haus, gezählt ab deinem Mondzeichen. Die vedische Tradition sieht darin einen Tag, an dem Gefühle zart sind und Dinge leicht ins Stocken geraten; verschieb wichtige Anfänge und ruh dich aus.";
const VARA=["Sonnentag: Führung und Amtliches.","Mondtag: Gefühle, Familie und Erholung.","Marstag: Mut und Dinge erledigen; lass dich auf keinen Streit ein.","Merkurtag: Nachrichten, Handel und Lernen.","Jupitertag: Bildung, Rat und gute Taten.","Venustag: Liebe, Kunst und Genuss.","Saturntag: Disziplin, schwere Arbeit und Geduld."];
const GOCH={"Güneş":["Leichtigkeit bei deinem Ansehen, deiner Energie und Amtlichem.","du ermüdest vielleicht schnell; geh behutsam mit Autoritäten um."],"Mars":["Mut, ein Vorsprung vor der Konkurrenz und die Kraft, Dinge zu Ende zu bringen.","überstürz nichts; Vorsicht vor Streit und Zerstreutheit."],"Merkür":["Erfolg im Handel, beim Schreiben und Lernen.","es kann Missverständnisse und Verzögerungen geben; prüf deine Unterlagen."],"Venüs":["Genuss in Liebe, Komfort und Geld.","in der Liebe kann es etwas abkühlen, oder es gibt unnötige Ausgaben."],"Jüpiter":["Wachstum, Glück und wohlwollende Menschen.","die Erwartungen sind hoch, Ergebnisse können sich verzögern; übertreib es nicht."],"Satürn":["der Lohn deiner Mühe und Gewinne, die bleiben.","es gibt Last und Verzögerung; eine Zeit, die Geduld verlangt."],"Rahu":["ungewöhnliche Chancen, und dein Ehrgeiz zahlt sich aus.","Verwirrung und zu viel Wollen; bleib realistisch."]};
const DTH={"Ketu":"Rückzug nach innen, Loslassen und Spiritualität","Venüs":"Beziehungen, Komfort, Kunst und Geld","Güneş":"Autorität, Beruf und Sichtbarkeit","Ay":"Gefühle, Zuhause, Umgang mit Menschen und Wandel","Mars":"Energie, Mut, Besitz und Wettbewerb","Rahu":"Ehrgeiz, das Fremde und Ungewöhnliche und schneller Wandel","Jüpiter":"Wissen, Wachstum, Lehrer und Glück","Satürn":"Disziplin, Mühe, Verantwortung und Dinge, die bleiben","Merkür":"Verstand, Handel, Kommunikation und Lernen"};
const NAKT=["schnell, heilend, der Stern der Neuanfänge","intensiv, ein Lastenträger, der Stern von Wandlung und Verantwortung","scharf, reinigend, ein mutiger Feuerstern","anziehend, fruchtbar, kreativ und mit Sinn für Schönheit","neugierig, suchend, eine wandernde Seele","stürmisch, klug, reißt das Alte ein, um neu zu bauen","zuversichtlich, heimkehrend, der Stern der Erneuerung","nährend, schützend, das gesegnetste Nakshatra","intuitiv, strategisch, tief und geheimnisvoll","edel, den eigenen Wurzeln treu, der Stern der Führung","fröhlich, kreativ, der Stern von Liebe und Erholung","treu, hilfsbereit, der Stern dauerhafter Partnerschaft","geschickt, schafft mit den eigenen Händen, praktisch","strahlend, ein Gestalter, der schöne Dinge erschafft","unabhängig, beweglich, frei wie der Wind","ehrgeizig, zielstrebig, entschlossen","freundlich, treu, erfolgreich an fernen Orten","beschützend, übernimmt Verantwortung, stark","geht an die Wurzel, ein Forscher, der Stern tiefer Veränderung","unbesiegt, überzeugend, reinigend","bleibender Sieg, grundsatztreu und ehrlich","zuhörend, lernend, gibt Wissen weiter","rhythmisch, reich, musikalisch und gesellig","heilend, geheimnisvoll, ein unabhängiger Denker","leidenschaftlich, idealistisch, verwandelnd","tief, geduldig, weise und gelassen","Wegweiser der Reisenden, mitfühlend, vollendet den Kreis"];
/* Chinesisch */
const TGT=["Eine Zeit, auf deine eigene Kraft zu bauen. Selbstständig arbeiten und mit Gleichgesinnten zusammenhalten tut dir gut; Konkurrenz und Sturheit können ebenfalls wachsen. Triff deine eigenen Entscheidungen, aber achte auch den Raum der anderen.",
"Eine Zeit des Teilens und der Rivalität. Deine soziale Energie ist hoch; bei Geld und dem, was dir zusteht, sei jedoch achtsam. Schütz deinen Anteil in Partnerschaften und lass dich nicht zu unnötigen Ausgaben hinreißen. Verleih kein Geld; halt deinen Geldbeutel fest.",
"Eine Zeit für Genuss und Kreativität. Ideal, um etwas zu erschaffen, für gutes Essen, Hobbys und um dich frei auszudrücken. In dieser Phase bringt es dir Glück, so zu handeln, wie dein Herz es dir sagt.",
"Eine Zeit für Ausdruck und neue Ideen. Deine Einfälle sind brillant, deine Worte scharf. Streite nicht mit Autoritäten und rüttle nicht an den Regeln. Steck deine Kreativität in die Arbeit und sag, was du sagen musst, mit sanfteren Worten.",
"Eine Zeit der Chancen und der Bewegung. Gut für unerwartete Gewinne, Handel und neue Kontakte. Erkenne die Chance, aber denk daran: Geld, das schnell kommt, kann auch schnell wieder gehen.",
"Eine Zeit für regelmäßiges Einkommen und Verantwortung. Deine Mühe wird belohnt; gut für Budget, Planung und solide Schritte. Wer geduldig und ordentlich ist, gewinnt.",
"Eine Zeit von Druck und Herausforderung. Eine Phase, die Mut braucht; vielleicht musst du dich einer schwierigen Lage stellen. Sei nicht zu streng mit dir, kenn deine Grenzen und lass Konflikte nicht größer werden.",
"Eine Zeit für Ordnung und Ansehen. Gut für Amtliches, Regeln, Vorgesetzte und Verantwortung. Aufrichtig und ehrlich zu handeln bringt dir dauerhaften Respekt.",
"Eine Zeit für Intuition und Rückzug nach innen. Gut für Recherche, ungewöhnliches Wissen und Arbeit allein. Geh ein wenig auf Abstand zur Menge und hör auf deine innere Stimme.",
"Eine Zeit für Unterstützung und Lernen. Gut für Mentoren, die Älteren in der Familie, Papierkram und Erholung. Scheu dich nicht, um Hilfe zu bitten; Unterstützung kommt in dieser Phase leicht."];
/* RELT: reading.js puts the animal (with article) in front of a copy whose first letter is lower-cased ("Das Schwein gerät …") and also shows it alone, so each starts with a verb */
const RELT={clash:["Gerät mit deinem Tageszweig in Konflikt (冲): Plötzliche Änderungen, Bewegung und etwas Reibung in Beziehungen sind möglich. Verschieb wichtige Entscheidungen.","Gerät mit deinem Jahreszweig in Konflikt: In deinem Umfeld, in der Familie oder bei sozialen Plänen kann sich Unerwartetes ändern."],combine:["Schließt mit deinem Tageszweig eine heimliche Freundschaft (六合): Harmonie, Einigung und Nähe.","Schließt mit deinem Jahreszweig eine heimliche Freundschaft: Unterstützung aus deinem Umfeld."],harm:["Hat verborgene Reibung mit deinem Tageszweig (害): Kleine Kränkungen und Missverständnisse sind möglich.","Hat verborgene Reibung mit deinem Jahreszweig: Im Umfeld kann es kleine Kränkungen geben."],harmony:["Bildet mit deinem Tageszweig eine dreifache Harmonie (三合): Zusammenarbeit und Fluss.","Bildet mit deinem Jahreszweig eine dreifache Harmonie: Es läuft gut mit den Menschen um dich."],same:["Wiederholt deinen Tageszweig (伏吟): Alte Themen können wieder auftauchen.","Wiederholt deinen Jahreszweig: Ein altes Thema kann zurückkehren."]};
const STAR={peach:["Pfirsichblüte","Charme, Aufmerksamkeit und Romantik wachsen."],noble:["Edler Helfer","unerwartete Unterstützung und hilfsbereite Menschen."],horse:["Reisendes Pferd","Bewegung, Reisen und Veränderung."],acad:["Akademischer Stern","Glück beim Lernen, bei Prüfungen und beim Schreiben."]};
const DMT=["ein großer Baum: aufrecht, wachstumshungrig, ein Pionier mit Prinzipien","Ranke und Blüte: biegsam, anpassungsfähig, wächst durch Beziehungen","die Sonne: warm, großzügig, erhellt alle und ist weithin sichtbar","Kerzenlicht: aufrichtig, intuitiv, konzentriert und inspirierend","ein Berg: stabil, verlässlich, schützend und geduldig","Gartenerde: nährend, fruchtbar, praktisch und umgänglich","Schwert und Stahl: entschlossen, mutig, gerecht und scharf","ein Juwel: elegant, sorgfältig, mit Sinn für Schönheit, kostbar","Ozean und Fluss: kraftvoll, frei, immer in Bewegung und weitherzig","Regen und Tau: intuitiv, still, nährend und klug"];
const ANIT=["klug, schnell, erkennt Chancen","fleißig, geduldig, verlässlich","mutig, leidenschaftlich, eine Führungsnatur","sanft, diplomatisch, anmutig","stark, charismatisch, durchsetzungsfähig","weise, intuitiv, strategisch","frei, energiegeladen, gesellig","kreativ, mitfühlend, mit Sinn für Schönheit","klug, lustig, vielseitig","sorgfältig, ehrlich, fleißig","treu, gerecht, beschützend","großzügig, gutherzig, genießt das Leben"];
/* Japanisch (Neun-Sterne-Ki) */
const KT=["","biegsam, intuitiv und anpassungsfähig; wie Wasser passt du dich auch schwierigen Lagen an.","fleißig, geduldig und unterstützend; die Erde, die durch Mühe wachsen lässt.","energiegeladen, schnell und erfinderisch; der junge Baum, der den ersten Schritt macht.","harmonisch, verlässlich und kommunikationsstark; Verbindungen, die sich wie der Wind ausbreiten.","eine starke Führungsnatur in der Mitte; die Erde, die alles verwandelt.","würdevoll, verantwortungsbewusst und zielstrebig; der Himmel, der von oben schaut.","gesellig, fröhlich und gesprächig; das Metall, das das Leben genießt.","entschlossen, sparsam und gibt dem Wandel die Richtung; fest wie ein Berg.","strahlend, intuitiv und mit Sinn für Schönheit; das Feuer, das gern gesehen wird."];
const PALT=["Palast Mitte („alle acht Richtungen geschlossen“): eine Zeit des Innehaltens und Überprüfens. Pflege und Vorbereitung statt großer Anfänge.","Palast Nordwest: eine aktive, ehrgeizige Phase; Rückenwind von oben und Glück im Beruf.","Palast West: Ernte, Geld, Genuss und Liebe; halt deine Ausgaben im Maß.","Palast Nordost: Wandel und Wendepunkt; Zuhause, Besitz und Neuordnung.","Palast Süd: der Höhepunkt; Aufmerksamkeit, Ehre und Sichtbarkeit. Auch Geheimnisse und Trennungen können ans Licht kommen.","Palast Nord: Ruhe und wenig Energie; Zeit, Samen für den neuen Zyklus zu säen.","Palast Südwest: Vorbereitung und Arbeit; Zeit, geduldig ein Fundament zu legen.","Palast Ost: Aufbruch und Sprung nach vorn; neue Projekte und schnelle Fortschritte.","Palast Südost: Vertrauen, Verbindungen, Gespräche über Heirat und ferne Orte; die Dinge kommen ins Lot."];
const KRT={gen:["nährt dich","Der Stern des Tages nährt dich: ein Tag voller Unterstützung und Glück. Du kannst heute einen wichtigen Schritt setzen; es läuft leichter, als du erwartest."],same:["teilt dein Element","Der Stern des Tages teilt dein Element: ein harmonischer, entspannter Tag. Wenn du einfach du selbst bist, fügt sich alles."],drain:["zieht Energie von dir","Heute gibst du deine Energie: ein Tag des Helfens und Dienens. Unterstütz andere, ohne dich zu erschöpfen, und halt dir den Abend für Erholung frei."],ctrlByMe:["steht unter deinem Einfluss","Du lenkst den Tag, aber es kostet Mühe. Wenn du nicht stur wirst und nichts halb fertig liegen lässt, siehst du Ergebnisse."],ctrlMe:["fordert dich etwas heraus","Der Stern des Tages fordert dich etwas heraus: Sei achtsam und verschieb große Vorhaben. Heute einen Schritt zurückzutreten ist keine Schwäche, sondern eine kluge Wahl."]};
/* Numerologie */
const NUM={1:["Anfang","Fang etwas Neues an, mach den ersten Schritt. Geh heute voran; du brauchst niemandes Zustimmung.","Ein Monat der Neuanfänge: Mach den ersten Schritt. Die erste Monatshälfte eignet sich besonders, um ein aufgeschobenes Projekt zu starten.","Das erste Jahr eines neuen Neun-Jahres-Zyklus: Zeit, Samen zu säen.","Führungskraft und Pionier: öffnet sich den eigenen Weg."],
2:["Zusammenarbeit","Sei geduldig, arbeite mit anderen zusammen, hör zu. Heute bringt dich Anpassen weiter als Drängen; kleine Gesten öffnen große Türen.","Ein Monat für Beziehungen und Zusammenarbeit: nichts überstürzen. Partnerschaften und Zweierbeziehungen rücken nach vorn; Geduld zahlt sich aus.","Ein Jahr der Partnerschaft und Geduld.","Diplomatie: Harmonie, Zusammenarbeit und Intuition."],
3:["Ausdruck","Rede, schreib, geh unter Leute; zeig deine Kreativität. Deine Freude steckt an; ein Treffen oder etwas, das du teilst, belebt den Tag.","Ein geselliger, kreativer Monat. Einladungen, Treffen und Gelegenheiten, dich auszudrücken, nehmen zu.","Ein Jahr für Ausdruck, Kreativität und Geselligkeit.","Ausdruck: Kreativität, Kommunikation und Lebensfreude."],
4:["Ordnung","Plane, ordne, bring deine Arbeit zu Ende. Heute zahlt sich Disziplin aus; Halbfertiges abzuschließen erleichtert dich.","Ein Monat für Arbeit und Ordnung: Leg ein Fundament. Gut, um Ordnung in Zuhause, Arbeit und Gesundheit zu bringen; anstrengend, aber ergiebig.","Ein Jahr harter Arbeit und neuer Fundamente.","Aufbau: Ordnung, Fleiß und Verlässlichkeit."],
5:["Wandel","Sei flexibel; bleib offen für Überraschungen und neue Erfahrungen. Aus der Routine auszubrechen tut dir gut, aber sei bei spontanen Entscheidungen vorsichtig.","Ein bewegter Monat: Reisen und Veränderung. Bleib offen für Ungeplantes; Flexibilität zahlt sich aus.","Ein Jahr des Wandels, der Freiheit und der Bewegung.","Freier Geist: Wandel, Erfahrung und Bewegung."],
6:["Verantwortung","Nimm dir Zeit für dein Zuhause, deine Familie und die Menschen, die du liebst. Heute schenkt es dir Frieden, jemanden zu unterstützen oder dein Zuhause zu pflegen.","Ein Monat für Verantwortung und Beziehungen. Familie und Zuhause stehen im Fokus; vielleicht braucht jemand deine Unterstützung.","Ein Jahr für Zuhause, Familie, Verantwortung und Verbindlichkeit.","Fürsorge: Familie, Verantwortung und Mitgefühl."],
7:["Rückzug nach innen","Denk nach, forsche, sei ein wenig allein; entscheide nicht vorschnell. Heute flüstert dir die Stille die richtige Antwort zu.","Ein Monat für Innenschau und Recherche. Erwarte keine schnellen Ergebnisse; ein guter Monat zum Lernen und Nachdenken.","Ein Jahr der Recherche, der Innenschau und der Vertiefung.","Forschergeist: Tiefe, Wissen und Innenschau."],
8:["Kraft","Ein Tag für Entscheidungen und Ergebnisse bei Geld und Arbeit. Setz deine Kraft ein, verhandle, aber bleib im Gleichgewicht.","Ein Monat der Kraft und der Ergebnisse: Arbeit und Geld rücken nach vorn. Zeit, den Lohn deiner Mühe einzufordern und wichtige Entscheidungen zu treffen.","Ein Jahr der Ernte, des Geldes und der Kraft.","Führung: Kraft, Geld und Ergebnisse."],
9:["Abschluss","Beende, lass los, räum auf; fang nichts Neues an. Der beste Tag, um etwas hinter dir zu lassen, das dich erschöpft.","Ein Monat des Abschlusses: Lass das Alte gehen. Bring Halbfertiges zu Ende und schaff Platz; heb neue Anfänge für den nächsten Monat auf.","Das letzte Jahr des Zyklus: abschließen und loslassen.","Menschlichkeit: Abschluss, Mitgefühl und das große Ganze."],
11:["Intuition","Vertrau deiner Intuition; ein Tag der Inspiration. Schreib die Ideen auf, die dir kommen; heute ist dein Gespür schneller als dein Verstand.","Ein Monat der Inspiration. Deine Intuition ist stark; kreative und spirituelle Arbeit rückt nach vorn.","Meisterjahr 11: Inspiration und Intuition.","Meisterzahl 11: Intuition, Inspiration und Orientierung."],
22:["Baumeister","Denk groß, bau solide. Ein starker Tag, um das Fundament für einen langfristigen Plan zu legen.","Ein Monat für große Vorhaben. Eine starke Phase, um Dinge zu bauen, die bleiben.","Meisterjahr 22: ein Jahr, um Großes aufzubauen.","Meisterzahl 22: Baumeister, der große Werke errichtet."],
33:["Lehrer","Teile und lehre. Wenn du jemandem weitergibst, was du weißt, tut es auch dir gut.","Ein Monat des Lehrens. Eine Phase, die wächst, je mehr du teilst.","Meisterjahr 33.","Meisterzahl 33: Lehre und Heilung."]};
const PERS={ay:"Mondzeichen",yuk:"Aszendent",bati:"Westlich",vedik:"Vedisch",cin:"Chinesisch",japon:"Japanisch",num:"Numerologie",hepsi:"Alle Systeme"};
const TOP={ask:"Liebe",is:"Arbeit",para:"Geld",sag:"Energie"};
const TOPS={ask:"Liebe",is:"Arbeit",para:"Geld",sag:"Energie"};
/* 5 Stufen (1–5 Punkte), je 2–3 Sätze; der erste Satz steht auch allein, darum muss er für sich verständlich sein */
const TLVL={
 ask:["In der Liebe liegt gerade etwas Spannung in der Luft. Empfindlichkeit, Missverständnisse und ein Gefühl von Distanz entstehen leicht. Heb große Gespräche und wichtige Entscheidungen für einen ruhigeren Tag auf; kleine, warme Gesten sagen jetzt mehr als viele Worte.",
  "In der Liebe ist es gerade zart und empfindlich; Erwartungen werden vielleicht nicht erfüllt, kleine Holpersteine sind möglich. Sei geduldig und hör zuerst deinem Gegenüber zu. Wenn du einen wichtigen Schritt planst, warte auf die unterstützten Tage.",
  "In der Liebe ist es ruhig und ausgeglichen; große Hochs und Tiefs sind nicht zu erwarten. Eine schöne Zeit, um eure Beziehung zu nähren und gemeinsam kleine Freuden zu planen. Für ein neues Kennenlernen gibt es keinen besonderen Schub, aber auch nichts, was im Weg steht.",
  "In der Liebe ist es warm und unterstützt; Nähe entsteht wie von selbst, und deine Gefühle kannst du gut aussprechen. Plane ein Date und bring kleine Überraschungen in deine Beziehung. Wenn du Single bist, fällst du unter Menschen leichter auf.",
  "Eine wunderbar unterstützte Zeit für die Liebe: Dein Charme ist groß, und die Chance, dass er erwidert wird, ist stark. Die beste Zeit für Flirts, einen ersten Schritt, ein wichtiges Gespräch oder einen neuen Schritt in deiner Beziehung. Schieb die Gelegenheit nicht auf."],
 is:["Bei der Arbeit ist es gerade herausfordernd: Verzögerungen, Reibung und unerwartete Hindernisse sind möglich. Verschieb heikle Entscheidungen, Unterschriften und Neuanfänge, wenn du kannst. Jetzt ist es wichtiger, zu bewahren, was du hast, als es zu vergrößern.",
  "Eine Zeit, in der du bei der Arbeit vorsichtig vorangehst. Prüf Details doppelt, formulier Nachrichten klar und denk nach, bevor du etwas versprichst. Bleib bei deiner Routine; heb große Schritte für die unterstützten Tage auf.",
  "Die Arbeit läuft in gewohntem Tempo; Routineaufgaben gehen gut voran. Gut zum Planen, Ordnen und um Halbfertiges abzuschließen. Kein besonderer Rückenwind, aber auch nichts, was im Weg steht.",
  "Eine ergiebige Zeit für die Arbeit: Du kannst deine Pläne umsetzen und den Lohn deiner Mühe sehen. Gut für Besprechungen, Angebote und neue Aufgaben. Scheu dich nicht, sichtbar zu sein.",
  "Eine sehr starke Zeit für die Arbeit: Zeit, gesehen und unterstützt zu werden und Ergebnisse zu erzielen. Eine der besten Phasen für wichtige Gespräche, ein Angebot, eine Beförderung oder einen neuen Job. Steck dir große Ziele."],
 para:["Beim Geld ist gerade Achtsamkeit gefragt: Eine unerwartete Ausgabe oder eine verspätete Zahlung ist möglich. Halt dich von großen Geschäften, Geldverleihen und riskanten Vorhaben fern. Jetzt ist es dein größter Gewinn, dein Budget zu schützen.",
  "Eine Zeit, in der du mit Geld vorsichtig sein solltest. Bleib bei deinem Budget und verschieb Spontankäufe. Prüf Zahlungen und Verträge sorgfältig.",
  "Beim Geld ist es ausgeglichen und ruhig. Schau dir Einnahmen und Ausgaben an und leg ein wenig zur Seite. Weder eine große Chance noch eine große Belastung ist in Sicht.",
  "Eine unterstützte Zeit für Geld: Gewinne, gute Einkäufe und nützliche Vereinbarungen sind möglich. Fordere ein, was dir zusteht, verhandle über Preise, verkaufe. Nutz die Chancen, aber behalt das richtige Maß.",
  "Eine sehr starke Zeit für Geld: Gewinne, Chancen und gute Geschäfte rücken nach vorn. Eine der am stärksten unterstützten Zeiten für einen Verkauf, eine neue Einnahmequelle oder eine wichtige Anschaffung. Triff deine Entscheidungen trotzdem mit Bedacht."],
 sag:["Deine Energie ist gerade niedrig: Vielleicht fühlst du dich müde, schläfst schlecht oder hast wenig Antrieb. Stell Erholung an die erste Stelle, zwing dich zu nichts und mach deinen Plan leichter. Jetzt ist wenig, aber regelmäßige Bewegung das Beste.",
  "Deine Energie schwankt gerade; an einem Tag fühlst du dich gut, am nächsten müde. Achte auf deinen Schlaf, deine Mahlzeiten und deinen Tagesrhythmus. Verteil volle Tage auf die unterstützten Zeiten.",
  "Deine Energie ist auf ihrem üblichen Stand. Es reicht, bei deiner jetzigen Routine zu bleiben; ein großes Hoch oder Tief ist nicht in Sicht. Kurze Spaziergänge und regelmäßiger Schlaf halten dich im Gleichgewicht.",
  "Deine Energie ist gerade gut; Bewegung, Sport und Zeit an der frischen Luft fallen leicht. Eine gute Zeit, gesunde Gewohnheiten zu stärken. Du kannst diese Energie auch nutzen, um Aufgeschobenes zu erledigen.",
  "Deine Energie ist sehr hoch: Lebenskraft und Begeisterung sind stark. Die ideale Zeit, um mit einem neuen Sport oder einer Gesundheitsroutine anzufangen. Pass nur auf, dass du es nicht übertreibst."]};
const SAGNOT="Der Bereich Energie beschreibt deinen Rhythmus von Erholung und Bewegung; er ist keine medizinische Vorhersage. Sprich bei Entscheidungen zu deiner Gesundheit mit deiner Ärztin oder deinem Arzt.";
/* ein Planet läuft durch ein Haus: kurze Wirkung (Häuser 1–12); report.js setzt den Punkt */
const HT={
 "Güneş":["Lebenskraft und Selbstvertrauen sind hoch","Geld und Einkommen stehen im Fokus","Nachrichten, kurze Wege und Lernen gehen schnell","Zuhause und Familie gehen vor","Freude, Liebe und Kreativität leuchten","Arbeitsroutine und Gesundheitsgewohnheiten stehen im Fokus","Beziehungen und Partnerschaften stehen im Fokus","gemeinsames Geld und tiefere Themen beschäftigen dich; die Energie kann sinken","Lernen, Reisen und große Pläne","Beruf und Sichtbarkeit sind auf dem Höhepunkt","Freunde, Teams und Chancen auf Gewinn","Erholung und Innenwelt; die Energie ist niedrig"],
 "Venüs":["Charme und Harmonie wachsen","Geld und schöne Einkäufe sind unterstützt","liebe Worte und angenehme Treffen","Frieden zu Hause und Freude am Verschönern","Liebe, Flirt und Genuss sind unterstützt","Harmonie und kleine Freuden bei der Arbeit","Harmonie und Nähe in deinen Beziehungen","Nähe vertieft sich; Unterstützung über gemeinsames Geld","Freude aus der Ferne oder auf Reisen","Wohlwollen und Unterstützung im Beruf","neue Bekanntschaften und Gewinne im Freundeskreis","verborgene Gefühle und stille Romantik"],
 "Mars":["die Energie ist hoch, aber Vorsicht vor Hast und Ärger","die Ausgaben werden schneller","scharfe Worte und volle Straßen; sprich ruhig","Spannung zu Hause oder Energie für Reparaturen","die Leidenschaft wächst, die Rivalität auch","viel Arbeit; achte auf deine Müdigkeit","halt dich aus Streit in deiner Beziehung heraus","riskante Vorhaben und Müdigkeit; sei vorsichtig","mutige Pläne und Reisen","Aufbruch und Wettbewerb im Beruf","Bewegung und gemeinsame Ziele im Team","die Energie zieht sich nach innen; nimm dir Zeit zum Ausruhen"],
 "Jüpiter":["persönliches Wachstum und Zuversicht","Einkommen und materielles Wachstum","Chancen durch Lernen, Schreiben und dein nahes Umfeld","Wachstum bei Zuhause, Familie und Besitz","Glück in Liebe, Freude und Kreativität","Rückenwind bei der Arbeit, Erholung für die Gesundheit","Glück in Beziehungen und Partnerschaften","Unterstützung durch gemeinsame Mittel und Kredite","Bildung, Ausland und das große Ganze","Aufstieg im Beruf","Umfeld, Team und Einkommen wachsen","innerer Frieden und unsichtbarer Schutz"],
 "Satürn":["die Verantwortung wird schwerer; achte auf Erholung","eine Zeit für ein knappes Budget","Ernsthaftigkeit und Mühe in der Kommunikation","mehr Verantwortung bei Zuhause und Familie","Ernst in der Liebe, weniger Genuss","die Arbeit nimmt zu; überfordere deinen Körper nicht","eine Prüfung und Verbindlichkeit in Beziehungen","Vorsicht bei Schulden und gemeinsamem Geld","Disziplin beim Lernen und in Glaubensfragen","Aufstieg im Beruf durch Mühe","Wählerisch sein im Umfeld; langfristige Gewinne","Müdigkeit und Rückzug; erlaub dir, dich auszuruhen"]};
/* Begründungstexte */
const PNAT={"Güneş":"Die Sonne bringt Licht und Aufmerksamkeit in den Bereich, in dem sie steht; diese Themen rücken ganz von selbst in die Mitte deines Lebens.",
 "Venüs":"Venus bringt Harmonie, Genuss und Charme in den Bereich, den sie durchläuft; dort fließt alles süßer und leichter.",
 "Mars":"Mars bringt Energie und Tempo in den Bereich, den er durchläuft; er setzt Dinge in Bewegung, kann aber auch Hast, Reibung und Müdigkeit bringen.",
 "Jüpiter":"Jupiter vergrößert und öffnet Türen; das Haus, in dem er steht, ist etwa ein Jahr lang der Ort, aus dem die Chancen kommen.",
 "Satürn":"Saturn bremst und prüft; in seinem Haus verlangt er Mühe, Geduld und Verantwortung, und sein Lohn kommt spät, aber er bleibt."};
const PTOP={
 "Güneş":{ask:["In der Liebe fällt es leichter, gesehen zu werden und dich auszudrücken; trau dich, den ersten Schritt zu machen.","Vorsicht vor Stolz-Konflikten in der Beziehung; wähl Verständnis statt Rechthaben."],is:["Bei der Arbeit bist du sichtbarer; gut, um deine Leistung zu zeigen und mit Vorgesetzten zu sprechen.","Deine Aufmerksamkeit bei der Arbeit ist vielleicht zerstreut; vereinfache deine Prioritäten."],para:["Du achtest mehr auf Geld; eine gute Zeit, Einnahmen und Ausgaben durchzugehen.","Behalt deine Ausgaben im Blick; verschieb große Anschaffungen."],sag:["Deine Lebenskraft ist hoch; Sport und Zeit draußen tun dir gut.","Weil das Licht der Sonne nach innen gewandt ist, kann deine Energie sinken; stell Schlaf und Erholung an die erste Stelle."]},
 "Venüs":{ask:["Dein Charme wächst; eine schöne Zeit für Dates, Flirts und um deine Beziehung zu versüßen.","Deine Gefühle wenden sich nach innen; kleine, stille Gesten zeigen deine Liebe am besten."],is:["Bei der Arbeit herrschen Harmonie und Wohlwollen; gut für Teamarbeit und Verhandlungen.","Bei der Arbeit kann der Genuss die Oberhand gewinnen; bleib bei deiner Disziplin."],para:["Beim Geld gibt es schöne Chancen und gute Käufe; auch Ausgaben für Genuss können steigen.","Behalt Ausgaben für Vergnügen im Blick."],sag:["Gut, um dich zu pflegen, gut zu essen und dich auszuruhen.","Lass Bequemlichkeit nicht zu Trägheit werden."]},
 "Mars":{ask:["Leidenschaft und Mut wachsen; sie geben dir den Schwung, dich jemandem zu öffnen, den du magst.","In der Beziehung können Streit und Ungeduld aufkommen; vermeide harte Worte."],is:["Deine Energie und dein Ehrgeiz bei der Arbeit sind hoch; gut, um schwierige Aufgaben abzuschließen.","Hast und Reibung können etwas verderben; halt dich aus Streit heraus."],para:["Beim Geld kannst du schnell handeln, geh aber keine unnötigen Risiken ein.","Plötzliche, spontane Ausgaben können zunehmen; bleib bei deinem Budget."],sag:["Deine Energie ist hoch; ideal für Sport, aber übertreib es nicht.","Vielleicht fühlst du dich müde und angespannt; sei achtsam und lass deine Erholung nicht ausfallen."]},
 "Merkür":{ask:["Nachrichten und Gespräche nähren deine Beziehung; gut, um dein Herz zu öffnen.","Missverständnisse sind möglich; führ wichtige Gespräche von Angesicht zu Angesicht."],is:["Nachrichten, Besprechungen und Vereinbarungen werden leichter.","Kommunikationspannen und Verzögerungen sind möglich; prüf deine Unterlagen."],para:["Gut für Handel, Verhandlungen und Einkäufe.","Lies Rechnungen und Verträge sorgfältig."],sag:["Dein Kopf ist lebendig; Spaziergänge und leichte Bewegung tun dir gut.","Dein Kopf kann ermüden und der Schlaf schwerer kommen; reduzier die Bildschirmzeit."]},
 "Jüpiter":{ask:["Die Tür zum Glück steht der Liebe offen: Neue Begegnungen und eine wachsende Beziehung sind unterstützt.","Die Erwartungen sind hoch; lass in deiner Beziehung nichts aufbauschen."],is:["Wachstum, Beförderung oder neue Jobchancen bei der Arbeit; hilfsbereite Menschen tauchen auf.","Nimm dir nicht zu viel vor; geh achtsam mit deinen Versprechen um."],para:["Einer der am stärksten unterstützten Bereiche für Gewinn und materielles Wachstum.","Zu viel Optimismus kann deine Ausgaben in die Höhe treiben."],sag:["Erholung und Heilung sind unterstützt; gesunde Gewohnheiten zu beginnen fällt leichter.","Pass auf, dass du nicht übertreibst: beim Essen, bei der Arbeit oder beim Geldausgeben."]},
 "Satürn":{ask:["Ernst und Verbindlichkeit kommen in deine Beziehung; gut für Schritte, die bleiben.","In der Liebe kann es Distanz, Kühle oder eine Prüfung geben; Geduld und ehrliche Gespräche helfen."],is:["Bei der Arbeit bringt dir Mühe dauerhafte Ergebnisse; gut für langfristige Pläne.","Die Arbeit fühlt sich schwer und langsam an; teil deine Aufgaben in kleine Stücke."],para:["Langfristiges Sparen und regelmäßiges Einkommen sind unterstützt.","Eine Zeit für ein knappes Budget; streich Kosten, die du nicht brauchst."],sag:["Ein disziplinierter Tagesablauf tut dir gut.","Vielleicht fühlst du dich müde und schwer; bleib bei deinem Schlaf- und Erholungsrhythmus."]}};
const DSTX=["","Ein Tag des Sterns Eins Weißes Wasser: Er trägt die Energie von Intuition, Nähe und Ruhe. Gut für tiefe Gespräche und stille Arbeit.","Ein Tag des Sterns Zwei Schwarze Erde: Er trägt die Energie von Fleiß und Unterstützung. Gut für geduldige Arbeit, Aufgaben im Haus und um anderen zu helfen.","Ein Tag des Sterns Drei Jadegrünes Holz: Er trägt die Energie von Anfang und Tempo. Etwas Neues zu beginnen und in Schwung zu kommen fällt leicht.","Ein Tag des Sterns Vier Grünes Holz: Er trägt die Energie von Vertrauen und Verbindung. Gut für Beziehungen, Vereinbarungen und Kontakte in die Ferne.","Ein Tag des Sterns Fünf Gelbe Erde: Er trägt eine starke, aber schwere Energie. Keine großen Veränderungen; sammle, was du schon in den Händen hast.","Ein Tag des Sterns Sechs Weißes Metall: Er trägt die Energie von Verantwortung und Führung. Gut für wichtige Treffen und Amtliches.","Ein Tag des Sterns Sieben Rotes Metall: Er trägt die Energie von Genuss, Geld und Gespräch. Gut für Treffen, Einkäufe und Feiern.","Ein Tag des Sterns Acht Weiße Erde: Er trägt die Energie von Wandel und Aufbau. Gut für Besitz, Sparen und Neuordnung.","Ein Tag des Sterns Neun Purpurnes Feuer: Er trägt die Energie von Sichtbarkeit und Intuition. Aufmerksamkeit bekommst du leicht, aber auch Streit und Trennungen können ans Licht kommen."];
const VARAX=["Sonnentag (Sonntag): ein Tag für Führung, Amtliches und Sichtbarkeit. In der vedischen Tradition gelingen heute Dinge mit Autoritäten leichter.","Mondtag (Montag): Gefühle, Familie und Erholung rücken nach vorn. Gut, um nahe Beziehungen und dein Zuhause zu pflegen.","Marstag (Dienstag): die Energie von Mut und Erledigen. Gut für körperliche Arbeit und Wettbewerb, aber halt dich aus Streit heraus.","Merkurtag (Mittwoch): ein Tag für Nachrichten, Handel und Lernen. Vereinbarungen, Einkäufe und Papierkram gehen leichter.","Jupitertag (Donnerstag): ein Tag für Bildung, Rat und gute Taten. Gut für Schritte bei Geld und Wachstum.","Venustag (Freitag): ein Tag für Liebe, Kunst und Genuss. Der schönste Tag der Woche für ein Date, ein Geschenk und Zeit für schöne Dinge.","Saturntag (Samstag): ein Tag für Disziplin, schwere Arbeit und Geduld. Gut für langfristige Aufgaben, schwer für Freizeitpläne."];
const LOVEX={E:"In der chinesischen Tradition stehen die Reichtumssterne (偏財, 正財) im Horoskop eines Mannes für die Partnerin oder den Partner. An den Tagen und in den Monaten, in denen dieser Stern kommt, wird die Liebe lebendig, und Kennenlernen und Annäherung fallen leichter.",K:"In der chinesischen Tradition stehen die Autoritätssterne (七殺, 正官) im Horoskop einer Frau für den Partner oder die Partnerin. An den Tagen und in den Monaten, in denen dieser Stern kommt, wird die Liebe lebendig, und Kennenlernen und Annäherung fallen leichter."};
const NUMT={1:{ask:"Mach in der Liebe den ersten Schritt; gut, um jemand Neues kennenzulernen.",is:"Starke Energie, um ein neues Projekt oder einen neuen Job zu beginnen.",para:"Gut, um eine neue Einkommensidee zu starten; eigene Entscheidungen fallen leicht.",sag:"Gut, um mit einem neuen Sport oder einer gesunden Gewohnheit anzufangen."},
2:{ask:"In der Liebe zahlen sich Sanftheit und Zuhören aus; eine harmonische Energie für deine Beziehung.",is:"Teamarbeit und Zusammenarbeit rücken nach vorn; nichts überstürzen.",para:"Partnerschaft und Teilen stehen im Fokus; lass große Entscheidungen warten.",sag:"Gefühlsmäßige Empfindlichkeit kann sich im Körper zeigen; ein ruhiges Tempo tut dir gut."},
3:{ask:"Eine gesellige, fröhliche Energie; gut für Flirts und lustige Dates.",is:"Du glänzt bei Präsentationen, beim Schreiben und in der Kommunikation.",para:"Ausgaben für Vergnügen können steigen; Chancen kommen vielleicht aus geselligen Runden.",sag:"Freude und Bewegung heben deine Energie; pass auf, dass du dich nicht verzettelst."},
4:{ask:"In der Liebe rücken Vertrauen und Beständigkeit nach vorn; solide Schritte statt Romantik.",is:"Geplante, disziplinierte Arbeit zahlt sich aus.",para:"Gut für Budgetplanung und regelmäßiges Sparen.",sag:"Sehr gut, um eine feste Routine aufzubauen; Vorsicht vor Überarbeitung."},
5:{ask:"Eine lebhafte Energie voller Überraschungen; gute Chancen, neue Menschen kennenzulernen.",is:"Wandel und Flexibilität sind gefragt; bleib offen für unerwartete Chancen.",para:"Vorsicht bei spontanen Ausgaben und riskanten Entscheidungen.",sag:"Bewegung und Reisen tun dir gut; ein unregelmäßiger Rhythmus kann dich ermüden."},
6:{ask:"Zuhause, Familie und Verbindlichkeit rücken nach vorn; eine warme, schützende Energie für deine Beziehung.",is:"Zeit, Verantwortung zu übernehmen und andere zu unterstützen.",para:"Ausgaben für Zuhause und Familie können anstehen.",sag:"Sorg für dich so gut, wie du für andere sorgst."},
7:{ask:"Eine nach innen gewandte Energie; dein Wunsch nach Alleinsein kann sich in der Beziehung wie Distanz anfühlen.",is:"Gut für Recherche, Lernen und tiefes Nachdenken; erwarte keine schnellen Ergebnisse.",para:"Überstürz keine Geldentscheidungen; erkundige dich und warte ab.",sag:"Ruhe, Schlaf und Stille sind die Medizin dieser Zahl."},
8:{ask:"Eine starke, entschlossene Energie; achte auf den Drang, in der Beziehung die Kontrolle zu übernehmen.",is:"Starke Energie, um Ergebnisse zu erzielen, zu führen und wichtige Entscheidungen zu treffen.",para:"Die stärkste Zahl für Geld- und Geschäftsentscheidungen; Chancen auf Gewinn und Vereinbarungen.",sag:"Ein schnelles Tempo kann dich ermüden; setz deine Kraft ausgewogen ein."},
9:{ask:"Eine Energie des Abschließens und Verzeihens; gut, um ein altes Thema ruhen zu lassen.",is:"Bring Halbfertiges zu Ende; fang keine neue Arbeit an.",para:"Zeit, Altes auszusortieren; keine gute Zeit für neue Investitionen.",sag:"Eine Energie des Loslassens und Aufräumens; Müdigkeit ist normal, also ruh dich aus."}};
NUMT[11]=NUMT[2];NUMT[22]=NUMT[4];NUMT[33]=NUMT[6];
function ord(n){return "."}
const H=h=>`${h}.`;
const GOCHX=(p,h,g)=>`${cap(GOCH[p][g?0:1])} In der vedischen Tradition gilt ${pA(p)} im ${H(h)} Haus, gezählt ab deinem Mondzeichen, als ${g?"günstig":"herausfordernd"}.`;
/* Bausteine für den Zusammenfassungs-Absatz */
const SUM={pos:(t,lab)=>`Die stärkste Unterstützung beim Thema ${cap(t)}: ${lab}.`,neg:lab=>`Was es etwas schwerer macht: ${lab}.`,none:"Gerade wirkt nichts Starkes auf dieses Thema; alles nimmt seinen gewohnten Lauf.",
 bestD:d=>`Deine am stärksten unterstützten Tage: ${fx(d)}.`,hardD:d=>`Tage, an denen du etwas vorsichtiger sein darfst: ${fx(d)}.`,bestM:m=>`Deine besten Monate: ${m}.`,hardM:m=>`Monate, in denen du vorsichtiger sein darfst: ${m}.`,next:d=>`In den kommenden Tagen ist dein bester Tag dafür: ${fx(d)}.`,
 tip:{ask:"Wenn du ein wichtiges Date oder Gespräch planst, wähl eine unterstützte Zeit.",is:"Leg wichtige Besprechungen, Angebote und Neuanfänge in unterstützte Zeiten.",para:"Heb Kaufen, Verkaufen, das Eintreiben von Zahlungen und Preisgespräche für unterstützte Zeiten auf.",sag:"Verteil volle Tage auf unterstützte Zeiten; in schwierigeren Zeiten geht Erholung vor."}};
/* kurze Begründungs-Etiketten: kein Doppelpunkt am Anfang (reading.js brief() schneidet beim ersten ":" ";" "·") */
const R_={moonH:h=>`Mond im ${H(h)} Haus (${MHS[h-1]})`,plH:(p,h)=>`${pn(p)} im ${H(h)} Haus: ${HT[p][h-1]}`,asp:(tr,nat,type)=>`${pn(tr)} ${ASPL[type]||type} ${natD(nat)}`,
 tara:(ta,nm)=>`Mond im Tara ${nm} (${TARATR[ta]})`,chandra:"Chandrashtama-Tag",goch:(p,h,g)=>`${pn(p)} im ${H(h)} Haus ab deinem Mondzeichen (${g?"unterstützend":"herausfordernd"})`,vara:wd=>VARA[wd].split(":")[0],sadeSati:"Phase von Sade Sati",tg:(nm,zh)=>`Einfluss „${nm}“ (${zh})`,
 rel:(r,y)=>`${{clash:"Konflikt",combine:"Heimliche Freundschaft",harm:"Verborgene Reibung",harmony:"Dreifache Harmonie",same:"Wiederholung"}[r]} mit deinem ${y?"Jahreszweig":"Tageszweig"}`,star:k=>STAR[k][0],kr:k=>`Der Stern des Tages ${KRT[k][0]}`,ds:nm=>`Stern des Tages ${nm}`,
 pal:(p,y)=>`Palast ${p} des ${y?"Jahres":"Monats"}`,num:(lbl,n)=>`${{"gün":"Persönlicher Tag","ay":"Persönlicher Monat","yıl":"Persönliches Jahr"}[lbl]||lbl} ${n} (${NUM[n]?NUM[n][0]:""})`,sysTop:(sys,txt)=>`${sys}: ${txt}`};
/* Jahrestexte */
const NUMY={1:"Ein neuer Neun-Jahres-Zyklus beginnt. Die Samen, die du jetzt säst, prägen die kommenden Jahre: das richtige Jahr für einen neuen Job, neue Gewohnheiten und eine neue Richtung. Geh deinen eigenen Weg und mach den Schritt, den du aufgeschoben hast.",
2:"Ein Jahr der Geduld und Zusammenarbeit. Was du im letzten Jahr begonnen hast, wächst langsam; Beziehungen, Partnerschaften und Details rücken nach vorn. Zuhören bringt dich weiter als Drängen.",
3:"Ein Jahr für Ausdruck und Geselligkeit. Gut zum Schreiben, Reden, Erschaffen und um gesehen zu werden. Pass auf, dass du dich nicht verzettelst; bündle deine Energie in wenigen Projekten.",
4:"Ein Jahr der Arbeit und der Fundamente. Ideal für Ordnung, Budget, eine Gesundheitsroutine und um etwas Solides aufzubauen. Anstrengend, aber die Ergebnisse bleiben.",
5:"Ein Jahr des Wandels und der Freiheit. Reisen, Umzug, neue Menschen und unerwartete Chancen. Sei flexibel, aber triff keine zerstreuten Entscheidungen.",
6:"Ein Jahr der Verantwortung, des Zuhauses und der Beziehungen. Familie, Zuhause, Verbindlichkeit und für andere da sein rücken nach vorn. Beziehungen werden ernster.",
7:"Ein Jahr der Innenschau und der Vertiefung. Recherche, Lernen, spirituelle Suche und auf dich selbst hören. Ein Jahr der Tiefe statt schneller Gewinne.",
8:"Ein Jahr der Kraft, des Geldes und der Ergebnisse. Deine Mühe wird belohnt: Beförderung, große Aufgaben und Geldentscheidungen. Setz deine Kraft ausgewogen ein.",
9:"Das Abschlussjahr des Zyklus. Beende, was enden soll, sortiere Dinge und Beziehungen und schaff Platz. Heb große Neuanfänge für das nächste Jahr auf.",
11:"Meisterjahr 11: ein Jahr der Inspiration und Intuition. Es trägt die Geduld der 2 auf einer höheren Schwingung; schone deine Nerven.",
22:"Meisterjahr 22: ein Jahr, um Großes aufzubauen. Es trägt den Fleiß der 4 in größerem Maßstab; gut für ein Werk, das bleibt.",
33:"Meisterjahr 33: ein Jahr des Lehrens und Heilens."};
const TAISUI={same:"Das Jahr deines eigenen Zeichens (本命年): ein Jahr der Veränderungen und Prüfungen; die Tradition rät in diesem Jahr zu Achtsamkeit und Einfachheit.",clash:"Ein Jahr im Konflikt mit deinem Zeichen (沖太歲): Ein Umzug, ein Jobwechsel oder unerwartete Veränderungen in Beziehungen sind möglich; sei vorsichtig mit plötzlichen Entscheidungen.",harm:"Ein Jahr verborgener Reibung mit deinem Zeichen (害太歲): Geh behutsam mit kleinen Kränkungen und Gerede um.",combine:"Ein Jahr heimlicher Freundschaft mit deinem Zeichen (六合): ein unterstützendes, harmonisches Jahr.",harmony:"Ein Jahr dreifacher Harmonie mit deinem Zeichen (三合): Unterstützung und Fluss durch die Menschen um dich.",none:"Das Tier des Jahres verhält sich neutral zu deinem Zeichen: weder ein besonderer Konflikt noch eine besondere Harmonie."};
const YRELT={same:"Der Jahreszweig gleicht deinem Tageszweig: Alte Themen kommen wieder hoch.",clash:"Der Jahreszweig steht im Konflikt mit deinem Tageszweig: ein Jahr der Veränderung zu Hause, in Beziehungen oder in deiner Lebensweise.",harm:"Der Jahreszweig hat verborgene Reibung mit deinem Tageszweig: kleine Kränkungen in nahen Beziehungen.",combine:"Der Jahreszweig ist ein heimlicher Freund deines Tageszweigs: Harmonie und Unterstützung in nahen Beziehungen.",harmony:"Der Jahreszweig steht in dreifacher Harmonie mit deinem Tageszweig: Die Dinge kommen gut in Fluss."};
const ECL={"Güneş":"eine Tür zu einem Neuanfang öffnet sich","Ay":"ein Abschluss, ein Ergebnis oder ein emotionaler Höhepunkt"};
/* adjectives agreeing with "Finsternis" (feminine): "Totale Sonnenfinsternis"; "Halbschatten-" is a prefix and is joined without a space ("Halbschatten-Mondfinsternis") */
const ETYPE={total:"totale",annular:"ringförmige",partial:"partielle",penumbral:"Halbschatten-",hybrid:"hybride"};
const finst=(ty,k)=>{const f=k==="Güneş"?"Sonnenfinsternis":"Mondfinsternis",t=String(ty||"");return !t?f:/-$/.test(t)?t+f:t+" "+f};
const BRIEF_ABL={ay:"deine Mondzeichen-Deutung",yuk:"deine Aszendenten-Deutung",bati:"dein westliches Horoskop",vedik:"dein vedisches Horoskop",cin:"dein chinesisches Horoskop",japon:"dein Neun-Sterne-Ki-Horoskop",num:"deine Numerologie"};
const BRIEF={title:"Kurz gesagt",
 mood:{gun:["Heute ist ein etwas anstrengender Tag; geh es langsam und sanft an.","Heute ist ein ausgeglichener, ruhiger Tag.","Heute ist der Fluss auf deiner Seite."],hafta:["Diese Woche verlangt Geduld; geh deine Schritte langsam.","Diese Woche fühlt sich ausgeglichen und ruhig an.","Diese Woche ist der Fluss auf deiner Seite."],ay:["Dieser Monat verlangt Geduld; sei nicht zu streng mit dir.","Dieser Monat fühlt sich ausgeglichen und ruhig an.","Diesen Monat ist der Fluss auf deiner Seite."],yil:["Dieses Jahr verlangt Mühe und Geduld.","Dieses Jahr fühlt sich ausgeglichen an; Höhen und Tiefen bleiben im üblichen Maß.","Dieses Jahr ist der Fluss meist auf deiner Seite."]},
 /* reading.js hands in a lower-cased topic label here ("liebe"); cap() gives the noun its capital back */
 best:t=>`Am hellsten leuchtet gerade das Thema ${cap(t)}.`,why:f=>`Der Grund: ${f}.`,whyP:k=>`Auch ${BRIEF_ABL[k]} bestätigt das.`,
 worst:t=>`Das Thema ${cap(t)} braucht etwas Achtsamkeit.`,whyN:f=>`Dahinter steckt: ${f}.`,whyNP:k=>`Auch ${BRIEF_ABL[k]} zeigt das.`,
 calm:{gun:"Nichts scheint gegen dich zu arbeiten; leb den Tag in deinem eigenen Tempo.",hafta:"Nichts scheint gegen dich zu arbeiten; leb die Woche in deinem eigenen Tempo.",ay:"Nichts scheint gegen dich zu arbeiten; leb den Monat in deinem eigenen Tempo.",yil:"Nichts scheint gegen dich zu arbeiten; leb das Jahr in deinem eigenen Tempo."},
 mild:t=>`Beim Thema ${cap(t)} kann es kleine Wellen geben, aber nichts Ernstes.`,
 use:x=>`Mach das Beste daraus: ${x}.`,
 bestAct:{ask:"nimm dir Zeit für die Menschen, die du liebst, öffne dein Herz, plane ein Date",is:"schließ eine wichtige Aufgabe ab, mach dein Angebot, zeig dich",para:"geh dein Budget durch, fordere ein, was dir zusteht, verhandle gut",sag:"beweg dich ein bisschen, schlaf gut, sorg für deinen Körper"},
 worstAct:{ask:"Lass kleine Kränkungen nicht wachsen; lass Empfindlichkeiten los.",is:"Überstürz keine großen Entscheidungen und Unterschriften.",para:"Lass dich nicht zu Spontankäufen hinreißen und verleih kein Geld.",sag:"Erschöpf dich nicht und schieb deine Erholung nicht auf."},
 flat:"Kein Bereich sticht heraus; bleib bei deiner Routine und geh in kleinen Schritten voran.",
 days:(b,w)=>`Dein bester Tag ist ${fx(b)}${w?`, und am vorsichtigsten darfst du am ${fx(w)} sein`:""}.`,months:(b,w)=>`Deine besten Monate: ${b}${w?`; behutsamer angehen: ${w}`:""}.`};
const UI={kinds:{gun:"Täglich",hafta:"Wöchentlich",ay:"Monatlich",yil:"Jährlich",dogum:"Geburtshoroskop"},
 yearMood:"Stimmung des Jahres",topics:"Liebe, Arbeit, Geld, Energie",why:"Warum?",summary:"Zusammenfassung",best:"Am meisten Rückenwind",hard:"Behutsam angehen",bestDays:"Unterstützte Tage",hardDays:"Behutsame Tage",bestMonths:"Unterstützte Monate",hardMonths:"Behutsame Monate",
 monthly:"Monat für Monat",general:"Allgemein",showGeneral:"Auch die allgemeine Deutung zeigen",yearFx:"Die wichtigsten Einflüsse des Jahres",slow:"Langsame Planeten",eclipses:"Finsternisse",retro:"Rückläufigkeiten",sr:"Solarhoroskop (Geburtstagshoroskop)",prof:"Haus des Jahres (Profektion)",outer:"Große Transite",
 dasha:"Dasha-Perioden",goch:"Jupiter, Saturn und Rahu",yearPillar:"Die Jahressäule",luck:"10-Jahres-Glücksphase",monthPillars:"Monatssäulen",palYear:"Palast des Jahres",palMonths:"Paläste der Monate",pYear:"Dein persönliches Jahr",pMonths:"Persönliche Monate",
 noTimeYuk:s=>`Da keine Geburtszeit angegeben ist, wurde statt deines Aszendenten dein Sonnenzeichen ${s} verwendet.`,rangeY:"Das ganze Jahr",tpMood:t=>`Stimmung beim Thema ${cap(t)}`,
 noNatalTopic:p=>`Für die Ansicht „${p}“ gibt es keine Geburtsdeutung nach Themen. Du kannst Westlich, Aszendent, Chinesisch oder Alle Systeme wählen oder einen Zeitraum aussuchen, um die Themen aus diesem Blickwinkel zu sehen.`,
 calNote:"Im chinesischen und japanischen Kalender beginnt das Jahr um den 4. Februar; der Januar steht noch unter dem Einfluss des Vorjahres.",
 luckNeedsSex:"Für die 10-Jahres-Glücksphasen kannst du links im Formular ein Geschlecht wählen (freiwillig).",
 yukNote:"In der Aszendenten-Ansicht werden die Häuser Zeichen für Zeichen gezählt: Dein Aszendent ist das 1. Haus, das nächste Zeichen das 2. So arbeiten die klassischen Zeitungshoroskope."};
/* Namen der östlichen Systeme (Schlüssel wie in eastern.js) */
const ANI=["Ratte","Büffel","Tiger","Hase","Drache","Schlange","Pferd","Ziege","Affe","Hahn","Hund","Schwein"];
const ANITR=["Fare","Öküz","Kaplan","Tavşan","Ejderha","Yılan","At","Keçi","Maymun","Horoz","Köpek","Domuz"];
const ANIART=["die","der","der","der","der","die","das","die","der","der","der","das"];
const EL=["Holz","Feuer","Erde","Metall","Wasser"];
const NM={pl:PN,yy:["Yang","Yin"],ani:ANI,
 stn:["Yang-Holz","Yin-Holz","Yang-Feuer","Yin-Feuer","Yang-Erde","Yin-Erde","Yang-Metall","Yin-Metall","Yang-Wasser","Yin-Wasser"],
 el:EL,
 tg:["Freund","Rivale","Essensgott","Verletzender Beamter","Indirekter Reichtum","Direkter Reichtum","Sieben Tötungen","Direkter Beamter","Indirekte Ressource","Direkte Ressource"],
 kn:["","Eins Weißes Wasser","Zwei Schwarze Erde","Drei Jadegrünes Holz","Vier Grünes Holz","Fünf Gelbe Erde","Sechs Weißes Metall","Sieben Rotes Metall","Acht Weiße Erde","Neun Purpurnes Feuer"],
 pal:["Mitte","Nordwest","West","Nordost","Süd","Nord","Südwest","Ost","Südost"],
 dir:{"Kuzey":"Norden","Güney":"Süden","Doğu":"Osten","Batı":"Westen","Kuzeydoğu":"Nordosten","Güneybatı":"Südwesten","Kuzeybatı":"Nordwesten","Güneydoğu":"Südosten","Merkez":"Mitte"},
 nak:["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"],
 tara:["Janma","Sampat","Vipat","Kshema","Pratyari","Sadhaka","Vadha","Mitra","Param Mitra"]};
/* animal with its article, nominative ("die Ratte", "das Pferd"); Turkish names accepted; reading.js capitalises it at sentence start */
const artA=a=>{let s=String(a);const t=ANITR.indexOf(s);if(t>=0)s=ANI[t];const i=ANI.indexOf(s);return i<0?s:ANIART[i]+" "+s};
/* element + animal as one compound with the animal's article: "das Feuer-Pferd" */
const ea=(e,a)=>{const x=artA(a),m=/^(der|die|das) (.*)$/.exec(x);return m?`${m[1]} ${e}-${m[2]}`:`${e}-${x}`};
const nlA=n=>Array.isArray(n)?nl(n.map(artA)):artA(n);
/* V0.8: Satzbausteine des Deutungsmotors (reading.js). Planeten- und Zeichennamen kommen als türkische Schlüssel;
   Dasha-Herrscher, Horoskopherrscher u. Ä. kommen schon deutsch (pn), pA() nimmt beides. */
const TX={
 yukAsc:"deinem Aszendenten",yukSun:"deinem Sonnenzeichen",lblMoon:"deinem Mondzeichen",/* dative: always after "ab" */
 loveE:"Reichtumsstern (der Partnerstern im Horoskop eines Mannes)",loveK:"Autoritätsstern (nach alter Regel der Partnerstern im Horoskop einer Frau)",
 annM:a=>` (${a}-Monat)`,annY:a=>` (${a}-Jahr)`,
 moonIng:(t,to,h2,mhs)=>`Um ${t} Uhr wechselt der Mond ${DAT[to]}; in der zweiten Tageshälfte rückt das Thema des ${H(h2)} Hauses (${mhs}) nach vorn.`,
 own1Moon:"Der Mond läuft durch dein eigenes Mondzeichen: ein Tag der emotionalen Erneuerung; hör auf deine innere Stimme.",own1Sun:"Der Mond läuft durch dein Zeichen: ein Tag, um zu dir zurückzukehren und neue Kraft zu schöpfen.",
 mhHead:(loc,lbl,mh,mhs)=>`Mond ${loc}, im ${H(mh)} Haus ab ${lbl}: ${mhs}`,
 batiMoon:(h,dom)=>`Heute läuft der Mond durch das ${H(h)} Haus deines Geburtshoroskops (${dom}).`,batiMoon2:(h,dom)=>`Der Mond läuft durch das ${H(h)} Haus deines Geburtshoroskops (${dom}).`,
 bg:"Im Hintergrund: ",slowAsp:(tr,nat,type)=>`${pn(tr)} ${ASPL[type]||type} ${natD(nat)}`,batiHead:(h,mhs)=>`Mond in deinem ${H(h)} Haus: ${mhs}`,
 vedMoon:(nk,n,tara,tr)=>`Heute steht der Mond im Nakshatra ${nk}; von deinem Geburtsstern aus gezählt ist das Tara Nummer ${n}, ${tara} (${tr}).`,vedMoon2:(nk,n)=>`Heute steht der Mond im Nakshatra ${nk}; von deinem Geburtsstern aus gezählt ist das Tara Nummer ${n}.`,
 dayPl:t=>`Planet des Tages: ${t}`,dasha:(a,b,c,f1,f2)=>`Periode: Hauptperiode ${a}, Unterperiode ${b}, Kurzperiode ${c} (${fx(f1)} – ${fx(f2)}).`,
 vedHead:(tara,tr,ch)=>`Tara ${tara} (${tr})${ch?" · Chandrashtama":""}`,
 cinDay:(pil,stn,ani,tg,tgz)=>`Die Tagessäule ist ${pil} (${stn}-${ani}). Ihr Himmelsstamm ist für dich ${tg} (${tgz}):`,cinDay2:(pil,tg)=>`Die Tagessäule ist ${pil}; ihr Himmelsstamm ist für dich ${tg}.`,
 dayAnimal:a=>`Das Tier des Tages: ${a}.`,
 starDay:(n,t)=>`Stern des Tages „${n}“: ${t}`,monthMood:t=>`Die Grundstimmung des Monats: ${t}`,cinHead:(pil,ani,tg,cl)=>`Tag ${pil} (${ani}): ${tg}${cl?" · Konflikt":""}`,
 jpStar:(ks,kn,me)=>`Der Stern des Tages ist ${ks} (${kn}); dein Stern ist ${me}.`,jpStar2:(kn,me)=>`Der Stern des Tages ist ${kn}; dein Stern ist ${me}.`,thisMonth:t=>`Die Stimmung dieses Monats: ${t}`,jpHead:(ks,t)=>`Der Stern des Tages ${ks} ${t}`,
 numHead:(n,k)=>`Persönlicher Tag ${n}: ${k}`,numDay:n=>`Dein persönlicher Tag ist die ${n}.`,numPMY:(pm,a,py,b)=>`Persönlicher Monat ${pm} (${a}), persönliches Jahr ${py} (${b}).`,
 headK:(kind,pers)=>`${kind} · ${pers}`,
 noMove:"Gerade wirkt nichts deutlich auf dieses Thema; alles nimmt seinen gewohnten Lauf.",
 kGun:"Täglich",kHafta:"Wöchentlich",kAy:"Monatlich",dayMoodAll:"Grundstimmung des Tages",dayMood:"Stimmung des Tages",weekMood:"Stimmung der Woche",monthMoodT:"Stimmung des Monats",nextDays:"Die nächsten Tage",strongest:p=>`Stärkstes Signal (${p}):`,
 bgRow:(p,loc,h)=>`${pn(p)} ${loc}, ${H(h)} Haus`,bgChg:(p,lb,h,dom,pv)=>`${pS(p)} ist ins ${H(h)} Haus gewechselt${lb?`, gezählt ab ${lb}`:""} (${dom}): ${pv}`,dayBg:"Der Hintergrund des Tages",
 thDay:"Tag",thAll:"Gesamt",wkBest:(a,b)=>`Am stärksten unterstützter Tag: <b>${fx(a)}</b>. Am behutsamsten angehen: <b>${fx(b)}</b>.`,qLine:(qn,loc,h,dom)=>`${qn} ${loc}, in deinem ${H(h)} Haus (${dom}).`,
 ingH:(p,s,h)=>`${pS(p)} wechselt ${DAT[s]}, in dein ${H(h)} Haus.`,ing:(p,s)=>`${pS(p)} wechselt ${DAT[s]}.`,stat:(p,r)=>`${pS(p)} ${r?"wird rückläufig":"wird wieder direktläufig"}`,mercWarn:". Rechne mit Verzögerungen bei Nachrichten, Verträgen und Technik",
 chDays:l=>`Chandrashtama-Tage: ${fx(l)}. Leg wichtige Anfänge möglichst nicht auf diese Tage.`,dashaW:(a,b,c,t)=>`Periode: ${a} / ${b} / ${c}. Im Vordergrund: ${t}.`,
 clashDays:l=>`Konflikttage: ${fx(l)}.`,nobleDays:l=>`Tage des Edlen Helfers: ${fx(l)}.`,jpDays:l=>`Tage, an denen dein Stern unterstützt wird: ${fx(l)}.`,numWeek:(pm,t)=>`Diese Woche, persönlicher Monat ${pm}: ${t}`,wkHl:"Höhepunkte der Woche",
 moBest:(a,b)=>`Am stärksten unterstützte Tage: ${fx(a)}. Behutsame Tage: ${fx(b)}.`,
 moSun:(lb,h1,d1,h2,d2,pv)=>`Zu Monatsbeginn steht die Sonne im ${H(h1)} Haus ab ${lb} (${d1})${h2?`, ab Monatsmitte im ${H(h2)} Haus (${d2})`:""}: ${pv}`,plInH:(p,h,dom,pv)=>`${pn(p)} im ${H(h)} Haus (${dom}): ${pv}`,
 moLun:(qn,h,isNew,dom)=>`${qn} im ${H(h)} Haus. ${isNew?`Ein Samen für einen Neuanfang bei diesen Themen: ${dom}.`:`Ein Ergebnis oder ein Höhepunkt bei diesen Themen: ${dom}.`}`,
 moThemes:"Die Hauptthemen des Monats",mo8:l=>` Zarte Tage, an denen der Mond durch das 8. Haus läuft: ${fx(l)}.`,days:"Tage",secMoonSign:"Mondzeichen",
 moSunB:(s1,s2,dom,pv)=>`Diesen Monat läuft die Sonne durch dein ${H(s1)} Haus${s2?` und weiter in dein ${H(s2)}`:""} (${dom}): ${pv}`,moLunB:(qn,loc,h,ct)=>`${qn} ${loc}, in deinem ${H(h)} Haus${ct.length?`, genau auf ${nl(ct.map(natD))}`:""}.`,
 eclH:(k,h)=>`${finst("",k)} in deinem ${H(h)} Haus. Finsternisse sind starke Anfänge und Abschlüsse, die sich über sechs Monate entfalten.`,
 moMoves:"Die wichtigsten Bewegungen des Monats",persTr:"Persönliche Transite",bigBg:"Die großen Einflüsse im Hintergrund",secBati:"Westlich",
 moDasha0:(m,dm,a,da,span)=>`Periode: Unterperiode ${a} (${da}) innerhalb der Hauptperiode ${m} (${dm}), ${fx(span)}`,moShort:pr=>`. Kurzperioden in diesem Monat: ${fx(pr)}.`,
 gocharaT:"Die Planeten ab deinem Mondzeichen gezählt (Gochara)",dashaSat:"Dasha und Saturn",chDays2:l=>` Chandrashtama-Tage: ${fx(l)}.`,secVed:"Vedisch",
 moPil:(pil,stn,ani,tg,t)=>`Monatssäule ${pil} (${stn}-${ani}), für dich ${tg}: ${t}`,cinMonthNote:"Im chinesischen Kalender wechseln die Monate mit den Sonnenabschnitten, darum ändert sich die Säule mitten im Monat (etwa zwischen dem 4. und 8.).",
 yrPil:(pil,stn,ani,tg)=>`Jahressäule ${pil} (${stn}-${ani}), für dich ${tg}.`,peachDays:l=>`Tage der Pfirsichblüte: ${fx(l)}.`,moEnergy:"Die Energie des Monats",secCin:"Chinesisch",
 moJp:(ks,me,pal,t)=>`Der Zentralstern dieses Monats ist ${ks}; dein Stern ${me} steht diesen Monat im Palast ${pal}. ${t}`,yrJp:(pal,t)=>`Grundstimmung des Jahres (Palast ${pal}): ${t}`,moPalace:"Palast des Monats",jpFed:l=>`Tage, an denen dein Stern genährt wird: ${fx(l)}.`,careDays:l=>`Behutsame Tage: ${fx(l)}.`,secJp:"Japanisch",
 pmT:(n,t)=>`Dein persönlicher Monat ist die ${n}: ${t}`,pyT:(n,t)=>`Dein persönliches Jahr ist die ${n}: ${t}`,moNum:"Die Zahl des Monats",d1:l=>`Deine Anfangstage (persönlicher Tag 1): ${fx(l)}.`,d8:l=>`Deine Tage für Geld und Entscheidungen (persönlicher Tag 8): ${fx(l)}.`,secNum:"Numerologie",secAll:"Gesamt",
 allYear:"Das ganze Jahr",fromStart:"Jahresbeginn",toEnd:"Jahresende",
 prof:(h,sg,a,dom,lord)=>`Ein Jahr des ${H(h)} Hauses (${sg}, Alter ${a}). Im Vordergrund: ${dom}. Herrscher des Jahres ist ${pA(lord)}; die Bewegungen dieses Planeten spürst du das ganze Jahr über stärker.${h===1?" Ein neuer Zwölf-Jahres-Zyklus beginnt.":""}`,before:f=>`Vor dem ${fx(f)}: `,after:f=>`Nach dem ${fx(f)}: `,
 hMoon:"Die Häuser werden ab deinem Mondzeichen gezählt.",hAsc:"Die Häuser werden ab deinem Aszendenten gezählt.",hNat:sys=>`Die Häuser sind die deines Geburtshoroskops (${sys}).${sys==="Porphyry"?" Innerhalb des Polarkreises lässt sich Placidus nicht berechnen, darum wurde Porphyry verwendet.":""}`,hSun:"Da keine Geburtszeit angegeben ist, werden die Häuser ab deinem Sonnenzeichen gezählt.",
 slowH:(p,loc,h,dom)=>`${pn(p)} ${loc}, in deinem ${H(h)} Haus (${dom})`,inH:(h,t)=>`im ${H(h)} Haus (${t})`,jupSum:a=>`Jupiter ${a.join(", danach ")}.`,
 sr1:(f,y,t)=>`Die Sonne kehrt am ${fx(f)} ${y} um ${t} Uhr an ihren Platz bei deiner Geburt zurück (berechnet für deinen Geburtsort). Das Horoskop dieses Moments beschreibt die Stimmung der zwölf Monate nach deinem Geburtstag.`,sr2:(sg,t)=>`Der Aszendent dieses Jahres steht ${im(sg)}: In diesem Jahr wirkst du ${t}.`,sr3:(h,dom)=>`Sonne im ${H(h)} Haus. Die Hauptbühne des Jahres: ${dom}.`,sr4:(h,dom)=>`Mond im ${H(h)} Haus. Dein emotionaler Fokus: ${dom}.`,srSum:(h,dom)=>` In deinem Solarhoroskop steht die Sonne im ${H(h)} Haus (${dom}).`,
 exact:l=>`Exakt: ${fx(l)}.`,eclY:(ty,k,loc,h,dom,t)=>`${cap(finst(ty,k))} ${loc}, in deinem ${H(h)} Haus (${dom}): ${t}.`,retroY:(p,r,loc,h,dom)=>`${pn(p)} rückläufig: ${fx(r)}, ${loc}, in deinem ${H(h)} Haus. Eine Zeit, um zu überprüfen, mit Verzögerungen zu rechnen und Vergangenes noch einmal anzuschauen. Betroffen: ${dom}.`,
 shortP:pr=>`Kurzperioden: ${fx(pr)}.`,dashaSum:(a,b,t)=>`Periode ${a} / ${b}: ${t}.`,gochY:(p,loc,h,ok,t)=>`${pn(p)} ${loc} (vedisch), im ${H(h)} Haus ab deinem Mondzeichen, ${ok?"unterstützend":"herausfordernd"}: ${t}`,yrEnd:t=>` Gegen Jahresende: ${t}`,
 cinYr:(y,pil,stn,ani,f,tg,tgz,t)=>`Das Jahr ${y} ist ${pil} (${stn}-${ani}) und beginnt am ${fx(f)}. Sein Himmelsstamm ist für dich ${tg} (${tgz}): ${t}`,starYr:(n,t)=>`Stern des Jahres „${n}“: ${t}`,cinSum:(pil,ani,tg,t)=>`Für dich ist das Jahr ${pil} (${ani}) ${tg}. ${t}.`,
 luckCur:(pil,stn,ani,y1,y2,tg,tgz,t)=>`${pil} (${stn}-${ani}), ${y1} – ${y2}: für dich ${tg} (${tgz}). ${t}`,luckNext:(f,pil)=>`Am ${fx(f)} beginnt eine neue 10-Jahres-Phase: ${pil}.`,luckDir:(fw,a)=>`Deine Glücksphasen laufen ${fw?"vorwärts":"rückwärts"} und haben im Alter von ${String(a).replace(".",",")} Jahren begonnen.`,
 moPilL:(pil,ani,tg)=>`Monat ${pil} (${ani}) · ${tg}`,yrJpC:(y,ks,kn,me,pal,t)=>`Der Zentralstern von ${y} ist ${ks} (${kn}). In diesem Jahr steht dein Stern ${me} im Palast ${pal}. ${t}`,jpSum:(p,r)=>`Dein Stern steht im Palast ${p}:${r}`,palM:(p,r)=>`Palast ${p} ·${r}`,
 uniY:(n,k)=>`Universelles Jahr ${n}: Für alle steht das Thema „${k}“ an.`,pyS:(n,t)=>`Persönliches Jahr ${n}: ${t}`,pmL:(n,t)=>`persönlicher Monat ${n} · ${t}`,thMonth:"Monat",
 nwVen:(l,t)=>`<b>Venus ${l}:</b> In der Liebe bist du ${t[0]}; in einer Beziehung wünschst du dir vor allem: ${t[1]}.`,nwMarsL:(l,t)=>`<b>Mars ${l}:</b> Deine Leidenschaft zeigst du ${t[0]}.`,nw7:(s,t)=>`<b>Dein 7. Haus beginnt ${im(s)}:</b> Dich ziehen Menschen an, die ${t[0]} sind.`,nwVenH:(h,d)=>`<b>Venus in deinem ${H(h)} Haus:</b> Liebe und Freude finden dich vor allem über diese Themen: ${d}.`,
 nwMC:(s,t)=>`<b>MC ${im(s)}:</b> Im Beruf fällst du auf, weil du ${t[0]} bist; was dich erfüllt: ${t[1]}.`,nwSunH:(h,d)=>`<b>Sonne in deinem ${H(h)} Haus:</b> Die meiste Energie steckst du in diese Themen: ${d}.`,nwSatH:(h,d)=>`<b>Saturn in deinem ${H(h)} Haus:</b> Diesen Bereich gewinnst du mit Mühe und Zeit: ${d}.`,
 nwSunL:(l,t)=>`<b>Sonne ${l}:</b> Bei der Arbeit gehst du ${t[0]} vor; was dich antreibt: ${t[1]}.`,nwSatL:(l,t)=>`<b>Saturn ${l}:</b> Deine Disziplin ist ${t[0]}.`,nw2:(s,t)=>`<b>Dein 2. Haus beginnt ${im(s)}:</b> Mit Geld gehst du ${t[0]} um.`,nwJupH:(h,d)=>`<b>Jupiter in deinem ${H(h)} Haus:</b> Glück und Fülle kommen vor allem über diese Themen: ${d}.`,
 nwJupL:(l,t)=>`<b>Jupiter ${l}:</b> Fülle wächst, wenn du dem Raum gibst, was du liebst: ${t[1]}.`,nwVenP:(l,t)=>`<b>Venus ${l}:</b> Beim Geldausgeben bist du ${t[0]}.`,nwAsc:(s,t)=>`<b>Aszendent ${im(s)}:</b> Deine Ausstrahlung ist ${t[0]}.`,nw6:(s,t)=>`<b>Dein 6. Haus beginnt ${im(s)}:</b> Dir tut ein Alltag gut, in dem du ${t[0]} sein darfst.`,nwMarsE:(l,t)=>`<b>Mars ${l}:</b> Deine Energie setzt du ${t[0]} ein.`,
 ncQ:n=>n===0?"in deinem Horoskop kommt es nicht vor":`in deinem Horoskop kommt es ${n}-mal vor`,
 ncWealth:(e,q,n)=>`<b>Dein Reichtumselement ist ${e}</b> (das Element, über das dein Tagesmeister herrscht); ${q}. ${n===0?"Geld kommt nicht fertig ins Haus; du gehst den Chancen selbst nach. Die Jahre und Phasen, in denen dein Reichtumselement stark wird, öffnen die Tür.":n>=3?"Geldchancen gibt es reichlich; die eigentliche Aufgabe ist, sie festzuhalten.":"Geld kommt ausgewogen herein; regelmäßiges Einkommen passt zu dir."}`,
 ncCareer:(e,q,n)=>`<b>Dein Element für Beruf und Autorität ist ${e}</b>; ${q}. ${n===0?"Ein eigener Weg passt besser zu dir als starre Regeln und Vorgaben.":n>=3?"Es gibt viel Verantwortung und Druck; Führungsrollen kommen zu dir, also denk ans Ausruhen.":"Dein Verhältnis zu Institutionen und Regeln ist ausgeglichen."}`,
 ncOut:(e,q,n)=>`<b>Dein Element für Ausdruck und Talent ist ${e}</b>; ${q}: ${n>=2?"du verdienst, indem du erschaffst und dich ausdrückst.":"deine Talente sichtbar zu machen braucht bewusste Mühe."}`,
 ncPartner:(e,sex,q,n)=>`<b>Dein Partnerstern ist ${e}</b> (${sex==="E"?"das Reichtumselement im Horoskop eines Mannes":"das Autoritätselement im Horoskop einer Frau"}); ${q}. ${n===0?"Beziehungen öffnen sich oft mit den Jahren und Phasen: Die Jahre, in denen dieses Element stark wird, öffnen der Liebe die Tür.":n>=3?"Es gibt viel Interesse; wählerisch zu sein ist wichtig.":"Deine Beziehungsenergie ist ausgeglichen."}`,
 ncNoSex:"Traditionell wird der Partnerstern nach Geschlecht gelesen (das Reichtumselement im Horoskop eines Mannes, das Autoritätselement im Horoskop einer Frau). Wenn du magst, kannst du links im Formular ein Geschlecht wählen.",ncPeach:a=>`<b>Dein Pfirsichblüten-Tier ist ${artA(a)}:</b> In seinen Jahren, Monaten und Tagen wächst dein Charme.`,
 ncBal:(l,mx,mn)=>`<b>Deine Elementbalance:</b> ${l}. Am stärksten ist ${mx}, am schwächsten ${mn}. Die Tradition empfiehlt Farben, Richtungen und Gewohnheiten, die das schwächere Element nähren.`,ncRes:(e,q,n)=>`<b>Dein Element der Kraftquellen ist ${e}</b> (das Element, das dich nährt); ${q}: ${n>=2?"deine Quellen für Unterstützung und Erholung sind stark.":"nimm dir bewusst Zeit für Erholung und lass dich von anderen unterstützen."}`,
 nbSun:(s,t)=>`<b>Sonne ${im(s)}.</b> Im Kern bist du ${t[0]}. Lebendig hält dich vor allem: ${t[1]}.`,nbMoon:(s,t)=>`<b>Mond ${im(s)}.</b> Gefühlsmäßig reagierst du ${t[0]}. Was dich tröstet: ${t[1]}.`,nbAsc:(s,t)=>`<b>Aszendent ${im(s)}.</b> Beim ersten Kennenlernen wirkst du ${t[0]}. Neuen Situationen begegnest du mit dem Wunsch: ${t[1]}.`,nbSunH:(h,d)=>`<b>Sonne im ${H(h)} Haus:</b> Die Hauptbühne deines Lebens: ${d}.`,threeLayers:"Drei Kernschichten",
 nyAsc:(has,s,t)=>`<b>${has?`Aszendent ${im(s)}`:`Sonne ${im(s)}`}.</b> ${has?"Beim ersten Kennenlernen wirkst du":"Im Kern bist du"} ${t[0]}. Neuen Situationen begegnest du mit dem Wunsch: ${t[1]}.`,nyRuler:(p,l,h,d)=>`<b>Dein Horoskopherrscher ist ${pA(p)}:</b> ${l}, im ${H(h)} Haus, Zeichen für Zeichen gezählt. Die Richtung deines Lebens formt sich vor allem über diese Themen: ${d}.`,
 nyRow:(h,s,d,pls)=>`<b>${H(h)} Haus ${im(s)}</b> (${d})${pls.length?": "+pls.join(", "):""}`,nyHead:(has,s)=>`${has?"Dein Aszendent":"Dein Sonnenzeichen"} ist ${s}`,signHouses:"Ganzzeichen-Häuser",
 naHead:s=>`Dein Mondzeichen ist ${s}`,na1:t=>`Gefühlsmäßig reagierst du ${t[0]}. Was dich tröstet: ${t[1]}.`,na2:(h,d)=>`Der Mond steht im ${H(h)} Haus deines Geburtshoroskops. Dein emotionales Gleichgewicht stützt sich vor allem auf: ${d}.`,na2no:"Da keine Geburtszeit angegeben ist, wurde das Haus des Mondes nicht berechnet.",na3:p=>`Bei deiner Geburt stand der Mond in der Phase „${p}“.`,na4:"Die täglichen, wöchentlichen und monatlichen Mondzeichen-Deutungen nehmen dieses Zeichen als dein 1. Haus.",
 nvLagna:s=>`Dein vedischer Aszendent (Lagna) ist ${s}.`,nvMoon:(s,nk,pd,t,l)=>`Der Mond steht ${im(s)}, im Pada ${pd} des Nakshatra ${nk}: ${t}. Herrscher des Nakshatra ist ${pA(l)}.`,nvSun:s=>`In deinem vedischen Horoskop steht die Sonne ${im(s)}.`,nvHead:"Dein vedisches Geburtshoroskop",nvNow:l=>`Du bist jetzt in der Hauptperiode ${l}`,nvMaha:(l,span,t)=>`Hauptperiode ${l}, ${fx(span)}: ${t}.`,
 pil:{h:"Stunde",d:"Tag",m:"Monat",y:"Jahr"},you:"Du",hidden:h=>`${h} (verborgen)`,ncDM:(st,stn)=>`Dein Tagesmeister ist ${st}, ${stn}`,ncSign:(e,a,t)=>`Dein chinesisches Zeichen ist ${ea(e,a)}: ${t}.`,ncElems:l=>`Sichtbare Elementbalance: ${l}.`,
 ncStars:(p,n,h)=>`Dein Pfirsichblüten-Tier (Charme) ist ${artA(p)}, deine Edlen Helfer sind ${nlA(n)}, und dein Reisendes Pferd ist ${artA(h)}.`,ncSolar:t=>`Die Stundensäule nutzt die wahre Sonnenzeit: ${t}.`,ncNoHour:"Da keine Geburtszeit angegeben ist, gibt es keine Stundensäule.",
 njHead:(ks,kn)=>`Dein Hauptstern ist ${ks}, ${kn}`,njOut:t=>`Der Charakter, den du nach außen zeigst: ${t}`,njIn:(ks,kn,t)=>`Dein Monatsstern ist ${ks} (${kn}), dein innerer Charakter: ${t}`,njYears:"Dein Palast, Jahr für Jahr",
 nnLP:n=>`Deine Lebenszahl ist die ${n}`,nnBD:(n,k)=>`Deine Geburtstagszahl ist die ${n}: ${k}.`,nnName:"Die Zahlen in deinem Namen",nnEx:(n,t)=>`Ausdruckszahl (alle Buchstaben) ${n}: ${t}`,nnSu:(n,t)=>`Seelenzahl (Vokale) ${n}: ${t}.`,nnPe:(n,t)=>`Persönlichkeitszahl (Konsonanten) ${n}: ${t}.`,nnPY:"Persönliche Jahre",
 nhW:(a,b,c)=>`Westlich: Sonne ${im(a)}, Mond ${im(b)}${c?`, Aszendent ${im(c)}`:""}.`,nhV:(nk,a,b)=>`Vedisch: Mond im Nakshatra ${nk}; jetzt in der Periode ${a}/${b}.`,nhC:(st,stn,e,a)=>`Chinesisch: Dein Tagesmeister ist ${st} ${stn}; dein Zeichen ist ${ea(e,a)}.`,nhJ:(ks,kn)=>`Japanisch: Dein Hauptstern ist ${ks} ${kn}.`,nhN:n=>`Numerologie: Deine Lebenszahl ist die ${n}.`,nhHead:"Alle Systeme auf einen Blick",
 kNatal:"Geburtshoroskop",bySys:"Nach System",noEff:"Kein klarer Einfluss.",dayByDay:"Tag für Tag",noCare:"In diesem Monat gibt es für dieses Thema keinen Tag, an dem du besonders vorsichtig sein müsstest.",
 goch:(p,h,g,t)=>`${pn(p)} im ${H(h)} Haus ab deinem Mondzeichen, ${g?"unterstützend":"herausfordernd"}: ${t}`,gochR:(h,g,t)=>`Rahu im ${H(h)} Haus, ${g?"unterstützend":"herausfordernd"}: ${t}`,
 ss12:"Du bist in der aufsteigenden Phase von Sade Sati: Die Ausgaben können steigen, Schlaf und Energie können sinken; lass Lasten los, die du nicht brauchst.",ss1:"Du bist auf dem Höhepunkt von Sade Sati: Verantwortung und Druck wachsen; eine Zeit des emotionalen Reifens. Achte gut auf deine Erholung.",ss2:"Du bist in der abklingenden Phase von Sade Sati: letzte Anpassungen bei Geld und Familienleben; die Last wird leichter.",ss4:"Saturn steht im 4. Haus ab deinem Mondzeichen (die kleine Saturnphase): Zuhause und innere Ruhe wiegen schwerer.",ss8:"Saturn steht im 8. Haus ab deinem Mondzeichen (Ashtama Shani): Rechne mit unerwarteten Hindernissen und überstürz nichts.",ssNo:h=>`Saturn steht im ${H(h)} Haus ab deinem Mondzeichen; du bist nicht in Sade Sati.`,healthNote:"Der Bereich Energie beschreibt deinen Rhythmus von Erholung und Bewegung; er ist keine medizinische Vorhersage."
};
return {MON,WD,SIGNS,LOC,DAT,ABL,DOM,MH,MHS,PH,PHT,QN,PL,SIGNT,TARAT,TARATR,CHANDRA,VARA,GOCH,DTH,NAKT,TGT,RELT,STAR,DMT,ANIT,KT,PALT,KRT,NUM,PERS,aspSentence,
 TOP,TOPS,TLVL,SAGNOT,HT,R_,NUMY,TAISUI,YRELT,ECL,ETYPE,UI,PNAT,PTOP,DSTX,VARAX,LOVEX,GOCHX,SUM,NUMT,BRIEF,BRIEF_ABL,TX,NM,PN,ASPN,ord,LC:"de",
 WDF:(w,d)=>`${w}, ${fx(d)}`,/* "Donnerstag, 17. Dezember" (reading.js fdw; also used as h2 heading) */
 YS:" ",/* Monat und Jahr: "Dezember 2026" */
 /* German extras for other packs and for a small engine hook (see report): day dot, date fixer, sign phrase, articles */
 DN,fx,im,pA,artA,ea,natD,natA,finst};
})();
if(typeof module!=="undefined")module.exports=LANG_DE;
/* Yedi Gök — Geschichten zur Nacht (V0.8.4), German. The fifth shelf of the Library (Bibliothek).
   Twelve original bedtime stories for adults, one for each sign: calm, hopeful, ending in peace. Written for this app;
   no sentences taken from known tales, books or songs. German versions of masal_tr.js: same stories, scenes, paragraphs and order.
   Turkish names and places are kept in Turkish spelling; old planet names (Kamer, Utarid, Zühre, Merih, Müşteri, Zühal) are glossed at first mention.
   Reader is addressed with "du". Ids m_koc … m_balik (story memory "gokyuzu_hikaye"). s: sign order (0 Widder … 11 Fische), w: German word count.
   Each story ends with "Gute Nacht." (ui_mod_de kut.END must match /\s*Gute Nacht\.?\s*$/). */
var MASAL_DE=(function(){const M={};
M.UI={
 shelf:"Geschichten zur Nacht",
 shelfSub:"Zwölf Geschichten für die zwölf Zeichen, geschrieben für Erwachsene. Lies eine vor dem Einschlafen, laut oder leise für dich; jede dauert vier, fünf Minuten.",
 mine:n=>"Die Geschichte deines Zeichens",
 dk:n=>`${n} Minuten Lesezeit`,
 back:"Zurück zur Bibliothek",
 end:"Gute Nacht",
 invite:n=>`Für heute Nacht: ${n}`,
 why:{ilk:"Etwas Kurzes vor dem Schlafen",dolunay:"Heute Nacht ist Vollmond",yeniay:"Heute Nacht ist Neumond",dogum:"Alles Gute zum Geburtstag"}
};

M.L=[
{id:"m_koc",s:0,n:"Die Geschichte des Widders",t:"Das Feuer auf dem Hügel",k:"Nermin, die immer als Erste losläuft, hütet in der längsten Nacht des Jahres das Feuer auf dem Hügel und lernt das Geheimnis der Glut.",w:649,m:[
"In einem Bergdorf, wo der Winterschnee knietief liegt, lebte Nermin. Was auch geschah, sie lief als Erste los. Trat der Bach über die Ufer, stand sie als Erste in den Stiefeln. Knarrte ein Dachbalken, lehnte sie als Erste die Leiter an. Kalbte nachts eine Kuh beim Nachbarn, klopfte sie als Erste an die Tür.",
"Die Leute liebten sie. „Mit Nermin haben wir keine Angst“, sagten sie, und sie hörte es gern. Doch seit einiger Zeit fand sie nachts keinen Schlaf. Kaum lag sie im Bett, wanderten ihre Gedanken durchs Dorf: Wessen Dach war undicht, wem fehlte Holz, was kam morgen zuerst? Ihr Körper war müde, aber ihr Herz immer einen Schritt voraus.",
"Es gab einen alten Brauch: In der längsten Nacht des Jahres brannte oben auf dem Hügel bis zum Morgen ein Feuer, damit Reisende auf verschneiten Wegen das Licht sahen und ins Dorf fanden. Als gefragt wurde, wer es hüten wolle, stand Nermin auf, bevor jemand anderes den Mund öffnen konnte. „Ich mache das“, sagte sie.",
"Die alte Hebamme Saniye, von allen Großmutter genannt, sah sie lange an. „Setz dich wenigstens heute Nacht einmal hin, mein Kind.“ Nermin lachte. „Mach ich, Großmutter. Am Feuer.“ Aber beide wussten: Sitzen war nie Nermins Stärke gewesen.",
"Am Abend stieg sie hinauf. Oben öffnete sich der Himmel weit, und die Sterne schienen zum Greifen nah. Die Alten sagten, der Himmel habe sieben Stockwerke, in jedem wohne ein Planet. Doch Nermin schaute nicht hinauf. Sie schlug den Feuerstein, die Flammen schossen empor, und unermüdlich legte sie nach; je höher das Feuer loderte, desto ruhiger wurde ihr. Aber noch vor Mitternacht war der halbe Holzstoß verbraucht. „So reicht es nie bis zum Morgen“, dachte sie.",
"Da setzte sich ein alter Reisender im roten Kaftan ihr gegenüber, das Gesicht im Flammenschein wie Kupfer. Er wärmte die Hände und lächelte. „Ich heiße Merih“, sagte er, und Nermin wusste, dass man den Mars früher auf Türkisch so nannte. „Ich komme aus dem fünften Himmel. Dein Feuer gefällt mir. Aber du hetzt es.“",
"„Wie kann man denn ein Feuer hetzen?“, fragte Nermin.",
"Merih schob die Flammen mit einem Zweig auseinander; darunter glühte tiefrote Glut. „Sieh her“, sagte er. „Die Flamme ist prächtig, jeder sieht sie. Aber bis zum Morgen wärmt die Glut. Sie ruft nicht, sie eilt nicht, sie wärmt still, wer neben ihr sitzt. Du warst all die Jahre die Flamme. Versuch heute Nacht, ein wenig Glut zu sein.“",
"Nermin schwieg eine Weile. Dann legte sie nur noch zwei dicke Scheite auf die Glut und deckte die Ränder leicht mit Asche zu. Das Feuer wurde niedriger, aber es ging nicht aus, sondern brannte mit geduldigem, orangefarbenem Licht weiter. Für einen Reisenden in der Ferne war auch das genug.",
"Schweigend saßen die beiden da. Unten schliefen die Dächer unter dem Schnee, aus den Schornsteinen stiegen dünne Rauchfäden. Zum ersten Mal sah Nermin auf ihr Dorf hinab, ohne etwas in Ordnung bringen zu wollen. Alle waren zu Hause, jeder trug seine eigene Nacht. Bei diesem Gedanken fiel eine Last von ihren Schultern.",
"„Die Welt dreht sich also auch, wenn ich nicht renne“, sagte sie.",
"Merih lachte. „Sie dreht sich. Und wenn du ein wenig ruhst, läufst du morgen umso schöner.“",
"Irgendwann hob Nermin den Kopf. Merih war fort. Nur ein rötlicher Stern leuchtete ruhig im Osten. Sie grüßte ihn mit einem kleinen Nicken.",
"Dann hüllte sie sich in ihr Tuch und lehnte sich an einen warmen Felsen. Die Glut knisterte langsam wie ein Herzschlag, und ihr Atem fand denselben Takt. Sie sog die kalte, klare Luft ein und ließ sie langsam los. Morgen würde sie vielleicht wieder als Erste loslaufen. Aber heute Nacht gab es nichts zu tun. Das Feuer brannte, das Dorf schlief, die Reisenden fanden ihren Weg. Lass jetzt auch du deine Schultern sinken. Du bist heute genug gelaufen. Was morgen zu tun ist, darf bis morgen warten; die Glut bleibt warm bis zum Morgen. Gute Nacht."]},
{id:"m_boga",s:1,n:"Die Geschichte des Stiers",t:"Das Brot der Müllerin",k:"Als der Bach gefriert und ihre Mühle stillsteht, erinnert sich Gülsüm Hanım im Licht des Abendsterns daran, dass auch das Ruhen eine Arbeit ist.",w:646,m:[
"Am Ilgın-Bach, zwischen Weiden, stand eine alte Wassermühle. Gülsüm Hanım hatte sie von ihrem Mann geerbt, der vor vielen Jahren gestorben war. Sie liebte den Klang des Mühlsteins; sein tiefes, gleichmäßiges Brummen schenkte ihr Frieden. Die Leute brachten ihren Weizen, holten ihr Mehl und sagten beim Gehen jedes Mal: „Brot aus deinem Mehl ist etwas anderes.“",
"Gülsüm tat jede Arbeit mit Geduld. Sie mahlte ohne Eile, siebte das Mehl fein und band jeden Sack einzeln zu. Nur eines mochte sie gar nicht: das Stillstehen. Stand die Mühle, war ihr, als stünde alles still.",
"Ihre Nachbarin Nebahat zog sie oft auf: „Gülsüm, wenn du dich eine Stunde hinsetzt, stürzt die Mühle nicht ein.“ Gülsüm lachte, setzte sich aber nicht. Selbst an Festtagen zählte sie morgens die Säcke. Der Stein sollte sich drehen, das Mehl fließen, alles an seinem Platz bleiben. Was sich nicht veränderte, gab ihr Sicherheit.",
"In jenem Winter kam die Kälte früh. Eines Morgens war der Bach zugefroren; das Wasser erreichte das Rad nicht mehr, und der Stein verstummte. Den ganzen Tag lief Gülsüm durch die Mühle, prüfte das Rad, säuberte die Rinne, versuchte das Eis aufzuschlagen. Doch der Bach ging seinen eigenen Weg. Am Abend war sie erschöpft, und die Stille rauschte in ihren Ohren.",
"In der Nacht fand sie keinen Schlaf. Sie machte Feuer im Küchenherd und begann, damit ihre Hände nicht leer blieben, Teig zu kneten: Mehl, lauwarmes Wasser, eine Prise Salz. Lange knetete sie, und dabei kam ihr die Stimme ihres Mannes in den Sinn. Auch er hatte Brot geliebt. Nach dem Kneten deckte er den Teig immer mit einem sauberen Tuch zu, stellte die Schüssel neben den Herd und sagte: „Jetzt warten wir.“",
"„Worauf warten wir?“, fragte Gülsüm dann.",
"„Dass der Teig ruht“, sagte er. „Ohne Ruhe geht kein Teig auf. Knete, so viel du willst; seine Kraft sammelt er im Ruhen.“",
"Gülsüm deckte die Schüssel zu und sah aus dem Fenster. Der Himmel war klar. Im Westen, genau über dem Berg, stand ein heller Stern. Im Dorf nannte man ihn den Hirtenstern, die Alten nannten ihn Zühre; so hieß die Venus früher auf Türkisch. Abends erschien er als Erster, nie eilig, nie gehetzt. Als Kind hatte Gülsüm mit ihrer Mutter im Hof gesessen und sich bei ihm etwas gewünscht. Jetzt, während sie ihn ansah, wurde es in ihr langsamer.",
"Nach einer Weile hob sie das Tuch an. Der Teig war still aufgegangen. Niemand hatte ihn berührt, niemand gedrängt. Er hatte nur gewartet, nur geruht. Gülsüm lächelte und dachte an die Mühle. Vielleicht war es mit dem Stein ebenso, vielleicht auch mit dem Bach. Wenn das Eis taute, würde das Wasser wiederkommen und der Stein sich drehen. Bis dahin durfte auch die Mühle ruhen.",
"Am Morgen standen die Kinder des Dorfes vor der Tür; sie hatten den Brotduft gerochen. Gülsüm holte die warmen Laibe aus dem Ofen und gab jedem ein Stück. Draußen schneite es, die Mühle schwieg. Aber die Küche war warm, das Brot war gut, und auch das war eine Art, sich zu drehen.",
"Den ganzen Winter knetete sie jeden Abend Teig, deckte ihn zu und wartete. Sie lernte das Warten. Im Frühling taute das Eis, und der Bach floss wieder. Als sich der Stein zum ersten Mal drehte, schien ihr sein Klang ein wenig tiefer. Vielleicht hatte auch er den Winter über geruht.",
"An diesem Tag fand Nebahat sie vor der Mühle sitzend, ein Glas Tee in der Hand. „Nanu, Gülsüm, was ist los?“ „Nichts“, sagte Gülsüm. „Ich sitze hier und höre dem Stein zu.“",
"Denk dir jetzt auch deinen Tag wie einen Teig. Du hast ihn geknetet, Mühe hineingelegt, getan, was du konntest. Nun deck ihn zu. Den Rest darf die Nacht übernehmen. Lockere deine Schultern, leg die Hände auf die Decke. Atme langsam ein und langsam aus. Während du ruhst, geht das Gute in dir still auf. Am Morgen wirst du es sehen. Gute Nacht."]},
{id:"m_ikizler",s:2,n:"Die Geschichte der Zwillinge",t:"Der Schreiber der Karawanserei",k:"Tarık, der für alle anderen Briefe schreibt, schreibt eines Nachts neben Utarid (Merkur) zum ersten Mal drei Zeilen für sich selbst und schließt das Tintenfass.",w:646,m:[
"An der Straße nach Konya stand eine große Karawanserei mit steinernen Mauern. Im Hof knieten Kamele, in den Ställen wieherten Pferde, in den Kammern schliefen Reisende aus aller Herren Länder. Neben dem Tor stand ein kleiner Tisch, und an diesem Tisch saß Tarık. Tarık schrieb Briefe.",
"Die meisten Reisenden konnten weder lesen noch schreiben. Der eine wollte seiner Mutter in Aleppo Nachricht geben, der andere seinen Teilhaber in Bursa nach einer Schuld fragen, ein dritter der Liebsten in der Ferne ein paar schöne Worte schreiben. Tarık hörte allen zu und brachte ihre Worte zu Papier. Eine Stunde die Rechnungen eines Händlers, die nächste die Sehnsucht einer jungen Braut. Seine Feder stand nie still.",
"Tarık liebte diese Arbeit, denn seine Neugier war groß. Jeder Reisende hatte eine Geschichte, und er wollte sie alle kennen. Nur nachts gab es ein Problem. Sobald er lag, redeten die Stimmen des Tages in seinem Kopf weiter: die Zahlen des Händlers, die Worte der Braut, die Wegbeschreibung eines Hirten, der halbe Vers eines Dichters. Alles ging durcheinander. Tarık wälzte sich hin und her und zählte bis zum Morgen seine Gedanken.",
"Eines Nachts stand er wieder auf, ging in den Hof und setzte sich an seinen Tisch. Der Himmel war klar. Dicht über dem Horizont, wo die Sonne untergegangen war, sah er ein kleines, zitterndes Licht. Es war nicht sehr hell, aber es flackerte unruhig, als könnte es nicht an seinem Platz bleiben.",
"„Kannst du auch nicht schlafen?“, fragte eine Stimme.",
"Tarık hob den Kopf. Am anderen Ende des Tisches saß ein schmaler Mann, eine Feder in der Hand, ein Schreibzeug am Gürtel, die Augen hell vor Neugier.",
"„Ich bin Utarid“, sagte der Mann, und Tarık wusste, dass man den Merkur früher auf Türkisch so nannte. „Die Alten nennen mich den Schreiber des Himmels. Ich wohne im zweiten Himmel und schreibe alle Nachrichten der Sterne auf.“",
"„Dann schläfst du sicher nie“, sagte Tarık. „Alle Nachrichten des Himmels! Mir wird schon von den paar Reisenden hier schwindlig.“",
"Utarid lachte. „Ich schlafe. Aber vorher schreibe ich jede Nacht einen letzten Brief, an niemanden, nur an mich selbst. Drei Zeilen. Dann schließe ich mein Schreibzeug. Solange das Tintenfass offen ist, ruht die Feder nicht.“",
"„Und was schreibst du in die drei Zeilen?“",
"„In die erste etwas Schönes, das ich heute gelernt habe. In die zweite etwas, das mich zum Lächeln gebracht hat. In die dritte die Arbeit, die ich auf morgen verschiebe. Was aufgeschrieben ist, muss mein Kopf nicht festhalten. Das hält das Papier.“",
"Tarık zog ein Blatt heran und überlegte. In die erste Zeile schrieb er: „Ein alter Mann aus Erzurum hat mir heute erzählt, dass es zwanzig Namen für Schnee gibt.“ In die zweite: „Die junge Braut Saliha hat geweint, als ich ihr den Brief vorlas, und dann gelacht.“ In die dritte: „Die Rechnung des Händlers rechne ich morgen früh noch einmal nach.“",
"Dann klappte er den Deckel des Tintenfasses zu. Es machte leise klick. Dieses kleine Geräusch hallte in ihm nach wie eine Tür, die sich schließt.",
"Als er aufsah, war Utarid fort, und das kleine Licht am Horizont ging gerade unter. Tarık winkte ihm zu, steckte das gefaltete Blatt in die Tasche und ging in seine Kammer.",
"Als er sich hinlegte, kamen die Stimmen wieder, aber ferner und weicher, als wären sie alle aufgeschrieben und an ihren Platz gerückt. Tarık jagte sie nicht fort. Er hörte ihnen nur zu und ließ sie ziehen. Im Hof seufzte ein Kamel. Der Brunnen plätscherte leise.",
"Schreib auch du dir heute Nacht drei Zeilen, auf Papier oder nur in Gedanken: etwas, das du gelernt hast, etwas, das dich zum Lächeln gebracht hat, und eine Arbeit, die du auf morgen verschiebst. Dann klapp das Tintenfass zu. Deine Neugier ist morgen noch da, sie geht nirgendwohin. Jetzt dürfen sich die Gedanken einer nach dem anderen in ihre Kammern zurückziehen. Dein Atem wird langsamer, deine Feder ruht. Gute Nacht."]},
{id:"m_yengec",s:3,n:"Die Geschichte des Krebses",t:"Die Lampe im Fenster",k:"Saadet Hanım, deren Kinder weit fort leben, bemerkt, dass derselbe Mond auch vor ihren Fenstern steht.",w:635,m:[
"An der Ägäis, in einer kleinen Stadt, wo die Olivenhaine bis ans Meer hinabreichen, stand ein Haus aus Stein. Es hatte blaue Fensterläden, und im Hof wuchs ein alter Feigenbaum. In diesem Haus lebte Saadet Hanım.",
"Einst war das Haus voller Leben. Drei Kinder waren hier aufgewachsen, waren die Treppen hinaufgerannt, auf den Feigenbaum geklettert und hatten abends am Küchentisch Hausaufgaben gemacht. Saadet Hanım hatte alle satt gemacht, alle zugedeckt, allen zugehört. Das Haus war ihre Schale, und was darin war, wollte sie schützen.",
"Dann wurden die Kinder groß. Eines ging nach Istanbul, eines nach Izmir, das jüngste ans andere Ufer des Meeres. Das Haus wurde still. Trotzdem blieb alles an seinem Platz. Saadet lüftete die Kinderzimmer, strich die Betten glatt und kochte jeden Abend einen Topf mehr. Falls jemand käme.",
"Jeden Donnerstag ging sie hinunter auf den Markt und suchte die schönsten Tomaten aus. Die Händler kannten sie. „Wer soll das alles essen, Saadet?“, neckten sie. „Vielleicht kommen sie ja“, sagte sie dann. Kamen sie nicht, verteilte sie alles an die Nachbarn. Die Hände einer Mutter bleiben nicht so leicht leer.",
"Nachts stellte sie eine kleine Lampe ins Fenster. Früher hatte sie sie angezündet, damit die Kinder heimfanden, wenn es spät wurde. Jetzt kam niemand mehr spät, aber die Lampe brannte noch immer. In ihrem Schein saß Saadet, schaute aufs Meer und dachte an ihre Kinder. Haben sie gegessen, frieren sie, sind sie allein? Die Sehnsucht lag ihr wie ein Stein auf der Brust.",
"An einem Herbstabend stieg der volle Mond über dem Meer auf. Sein Licht floss ins Zimmer, auf den Tisch, auf die alten Fotos der Kinder, auf die Blätter des Feigenbaums. Lange sah Saadet Hanım es an.",
"Als sie ein Kind war, hatte ihre Mutter ihr einmal gesagt: „Der Mond schaut in alle Fenster zugleich. Wenn du zu ihm hinaufsiehst, sieht vielleicht gerade jemand in der Ferne auch hinauf.“ Saadet Hanım hatte das jahrelang vergessen. Jetzt fiel es ihr wieder ein.",
"Sie nahm das Telefon und rief ihre Tochter an. Die war in Istanbul und gerade von der Arbeit nach Hause gekommen. Ihre Stimme klang müde.",
"„Mama, ist etwas passiert?“",
"„Nein, mein Kind. Schau mal aus dem Fenster. Siehst du den Mond?“",
"Es wurde still. Dann hörte sie ihre Tochter lachen. „Ich sehe ihn, Mama. Ich stehe auf dem Balkon. Er ist riesig.“",
"Eine Weile sahen beide schweigend denselben Mond an, die eine über der Ägäis, die andere über den Lichtern der Stadt. In diesem Augenblick verstand Saadet etwas. Ihre Schale war nicht nur dieses Haus aus Stein. Die Schale war das, was ihre Kinder in sich trugen: die Lieder, die sie ihnen beigebracht hatte, die Gebete am Tisch, der Duft der Winterabende. Wohin die Kinder auch gingen, das Zuhause ging mit ihnen.",
"Nach dem Gespräch füllte sie das zu viel gekochte Essen in eine Schüssel. Morgen würde sie es ihrer Nachbarin Emine bringen. Auch Emines Sohn lebte weit fort; auch sie sah abends aus dem Fenster. Vielleicht würden sie beim nächsten Vollmond zusammensitzen und gemeinsam hinaufschauen.",
"Dann löschte sie die Lampe. Sie brauchte sie nicht mehr. Am Himmel stand der Mond und würde die ganze Nacht vor jedem Fenster Wache halten, hier, in Istanbul und am anderen Ufer des Meeres.",
"Saadet Hanım legte sich ins Bett. Mondlicht fiel auf die Decke. Von fern kam leise das Rauschen des Meeres. Der Stein auf ihrer Brust war ein wenig leichter geworden.",
"Denk auch du heute Nacht an die Menschen, die du liebst, aber nicht voller Sorge. Ihr seid unter demselben Himmel. Vertrau sie heute Nacht dem Mond an; er schaut in jedes Fenster. Auch deine Schale geht mit deiner Liebe zu ihnen. Und nun kehr in dein eigenes Nest zurück. Zieh die Decke über die Schultern, atme tief ein und langsam wieder aus. Das Meer schläft, der Mond hält Wache. Gute Nacht."]},
{id:"m_aslan",s:4,n:"Die Geschichte des Löwen",t:"Der Erzähler ohne Stimme",k:"Sadık Efendi, die strahlendste Stimme im Kaffeehaus, verliert eines Tages seine Stimme; der Mond erinnert ihn daran, dass auch die Sonne ruht.",w:645,m:[
"Im alten Istanbul, in einer schmalen Gasse hinab nach Kadırga, lag ein kleines Kaffeehaus. An Winterabenden war es gedrängt voll, und alle warteten auf Sadık Efendi, den Meddah: einen jener alten Erzähler, die mit Stimme, Tuch und Stock ganze Geschichten lebendig machten.",
"Er warf sich das Tuch über die Schulter, stieß den Stock auf den Boden und begann. Mal donnerte seine Stimme wie die eines Paschas, mal wurde sie zart wie ein Spatz. Er brachte alle zum Lachen und zum Weinen. „Gingen alle Laternen aus, seine Stimme würde den Raum noch erhellen“, sagten die Leute.",
"Dieses Licht verschenkte er großzügig: Er erzählte vor der Tür eines kranken Kindes und sang einer einsamen Witwe ein Festtagslied. Doch in ihm wohnte eine heimliche Angst: „Wenn ich nicht mehr erzählen kann, sieht mich keiner mehr an. Ich bin nichts als meine Stimme.“",
"Eines Wintermorgens war seine Stimme fort. „Eine Erkältung“, sagte der Arzt. „Ein paar Tage schweigen, dann geht es vorüber.“ Er lief im Haus auf und ab; vor dem Spiegel brachte er nur ein Krächzen heraus. Für ihn waren diese Tage wie ein ganzes Leben. Am Abend konnte er nicht ins Kaffeehaus und auch nicht zu Hause bleiben. Also zog er den Mantel an und ging hinunter ans Ufer.",
"Die Gassen waren leer. Am Brunnen schlief eine Katze, aus der Bäckerei duftete warmes Brot. Die wenigen Leute, die vorbeikamen, sahen sich nicht nach ihm um. Zum ersten Mal dachte Sadık Efendi darüber nach, wie es ist, unsichtbar zu sein. Und er staunte: Es tat nicht so weh, wie er geglaubt hatte.",
"Das Meer war ruhig, auch das letzte Rot am Horizont war verblasst. Er setzte sich auf den Rand eines an Land gezogenen Bootes und sah zum Himmel. Der Mond ging auf, voll und weiß, und breitete einen silbernen Weg über das Wasser.",
"Nach einer Weile kam über diesen silbernen Weg eine sanfte Stimme: „Warum bist du so traurig?“",
"Sadık Efendi traute seinen Ohren nicht. Es war der Mond: Kamer, wie man ihn früher auf Türkisch nannte, das Licht des ersten Himmels.",
"Antworten konnte er nicht. Aber Kamer brauchte keine Stimme, um zuzuhören. „Du glaubst, du hättest dein Licht verloren“, sagte er. „Wo ist die Sonne heute Abend? Sie ruht und hat mir ihr Licht anvertraut; dieses Silber ist ihr Licht. Niemand sagt: ‚Die Sonne hat uns vergessen.‘ Alle wissen, dass sie am Morgen wiederkommt. Auch ich werde jeden Monat schmaler, und drei Nächte lang sieht mich keiner. Dann komme ich wieder, und niemand ist mir böse.“",
"„So ist es auch mit dir“, fuhr Kamer fort. „Die Leute kommen nicht nur wegen deiner Geschichten. Sie kommen, um dich zu sehen. Während deine Stimme ruht, bleibt deine Liebe, wo sie ist. Lass auch einmal andere leuchten. Und hör du einmal zu.“",
"Er schloss die Augen. Die Wellen schlugen sacht an die Steine. In der Ferne spielte jemand die Ney, die Rohrflöte. Ein Hund bellte und verstummte. Wie viele Klänge es gab, für die er vor lauter Erzählen nie Zeit gehabt hatte.",
"Auf dem Heimweg sah er durch die angelehnte Tür des Kaffeehauses seinen Lehrling Hasan, der mit zitternden Händen eine Geschichte erzählte, die er von ihm gelernt hatte. Alle hörten still zu. Einer schob ihm wortlos einen Stuhl hin, die anderen nickten. Sadık Efendi setzte sich, ein warmes Glas Tee in den Händen. Zum ersten Mal hörte er einer Geschichte aus der letzten Reihe zu, und er war glücklich.",
"In der Nacht fiel Mondlicht durchs Fenster, und seine Brust war leicht. Vielleicht kam die Stimme auch morgen nicht zurück, auch übermorgen nicht. Aber er wusste nun, dass sein Licht nirgendwohin gegangen war. Auch du musst heute Nacht nicht leuchten. Vertrau dein Licht für eine Nacht dem Mond an. Lass die Schultern weich werden, den Atem länger. Du musst nichts tun, um geliebt zu werden. Ruh dich aus wie die Sonne; am Morgen gehst du wieder auf. Gute Nacht."]},
{id:"m_basak",s:5,n:"Die Geschichte der Jungfrau",t:"Die Kamille, die niemand säte",k:"Nurten, die in ihrem Garten jeden Mangel sieht, lernt von einer wilden Kamille, dass nichts vollkommen sein muss.",w:638,m:[
"Am Fuß des Kazdağı, des alten Idagebirges, lebte in einem nach Thymian duftenden Dorf eine Frau namens Nurten. Hinter ihrem Haus lag ein kleiner Garten mit Minze, Salbei, Linde, Kamille und mehr Kräutern, als man aufzählen kann. Sie trocknete sie, füllte sie in Säckchen und gab sie denen, die sie brauchten: Lindenblüten für das hustende Kind, Kamille für den schlaflosen Alten, Melisse für die müde Mutter.",
"Die Leute vertrauten ihr. Nurten arbeitete sorgfältig: Sie pflückte zur richtigen Stunde, trocknete im richtigen Schatten und beschriftete jedes Säckchen. Sie kannte jede Handbreit ihres Gartens. Aber sie sah immer, was fehlte. War unter tausend Blättern ein gelbes, ging ihr Blick zu ihm. War unter hundert gelungenen Arbeiten eine halbe, blieben ihre Gedanken daran hängen.",
"Elvan, die Tochter der Nachbarn, hatte sie einmal gefragt: „Tante, warum duften deine Kräuter so gut?“ Nurten hatte gelächelt, aber gedacht hatte sie etwas anderes: „Sie könnten besser duften.“ Nie konnte sie zu sich selbst sagen: „Es ist gut so.“",
"Abends ging sie durch den Garten und zählte auf, was noch zu tun war. Hier ist nicht gejätet. Dieser Setzling steht schief. An diesem Säckchen ist die Naht verrutscht. Nachts im Bett war die Liste noch immer nicht zu Ende; Nurten starrte an die Decke und dachte an morgen. Ihr Garten war wie eine Prüfung, die nie aufhört.",
"In einer Sommernacht fand sie wieder keinen Schlaf. Sie nahm die Laterne und ging hinaus. Der Halbmond gab ein weiches Licht. Zwischen den Reihen dachte sie an ihre Lehrmeisterin, die alte Heilerin Hayriye. Hayriyes Garten war nie vollkommen gewesen: Die Kräuter wuchsen durcheinander, der Zaun war auf einer Seite schief. Und doch hatte das halbe Dorf dort Heilung gefunden.",
"Einmal hatte die kleine Nurten Unkraut ausreißen wollen. „Warte“, hatte Hayriye gesagt. „Schau erst, was es ist.“ Es war ein gelb blühendes Johanniskraut. Hayriye hatte gelacht. „Ein Garten ist nicht schön, weil er vollkommen ist, mein Kind. Er ist schön, weil Mühe und Liebe in ihm stecken. Und manchmal, weil man ihn ein wenig machen lässt, was er will.“",
"Nurten stellte die Laterne ab und sah ihren Garten zum ersten Mal nicht zählend an, sondern schauend. Im Mondlicht glänzte die Minze wie Silber, über dem Salbei glomm ein Glühwürmchen. Und unten am Zaun, wo sie nie etwas gesät hatte, war ein kleines Büschel Kamille aufgegangen. Der Wind musste sie hergetragen haben. Niemand hatte sie gegossen. Aber sie war da, und sie war schön.",
"Nurten bückte sich und berührte die Blüten. Sie würde sie nicht ausreißen. Dann betrachtete sie den schief gepflanzten Setzling. Schief war er, ja. Aber er war grün geworden. Sie dachte an die verrutschte Naht des Säckchens. Verrutscht war sie, ja. Aber die Lindenblüten darin hatten ein Kind gesund gemacht.",
"In dieser Nacht schrieb sie nichts Neues auf ihre Liste, sondern strich etwas davon. Dann noch etwas. Je kürzer die Liste wurde, desto lockerer wurden ihre Schultern. Der Garten war nicht vollkommen. Aber er lebte, er duftete, er heilte. Das war genug. Es war sogar mehr als genug.",
"Auf dem Rückweg pflückte sie eine Handvoll Minze. In der Küche brühte sie sich ein Glas Lindenblütentee auf. Meistens brühte sie Tee für andere. Heute Nacht war er für sie. Sie hielt das Glas in beiden Händen und atmete den Dampf ein. Die Wärme breitete sich von den Fingerspitzen bis zu den Handgelenken aus. Ihre Hände dufteten nach Minze.",
"Hör auch du heute Nacht auf zu zählen, was noch fehlt. Nicht alles, was du heute getan hast, musste vollkommen sein. Du hast dir Mühe gegeben, das genügt. Auch ein etwas schief gepflanzter Setzling wächst. Auch die Kamille, die niemand gesät hat, ist schön. Schließ jetzt deine Liste, schließ deine Augen. Denk an den Duft von Lindenblüten, stell dir vor, du hältst ein warmes Glas in den Händen. Atme ein, atme aus. Der Garten wächst auch in der Nacht. Gute Nacht."]},
{id:"m_terazi",s:6,n:"Die Geschichte der Waage",t:"Beide Waagschalen",k:"Die Schneiderin Leman Hanım, die niemandem Nein sagen kann, lernt am Ufer des Goldenen Horns, auch sich selbst auf die Waage zu legen.",w:643,m:[
"Am Goldenen Horn, im Erdgeschoss eines der bunten Häuser von Balat, gab es eine kleine Schneiderei. Auf der Scheibe stand „Schneiderei Leman“. Drinnen standen eine Nähmaschine, ein Bügeleisen und ein großer Spiegel, und von Wand zu Wand lagen Stoffballen.",
"Leman Hanım nähte alle Brautkleider des Viertels, die Festtagskleider, die Schulkittel, den einzigen Anzug eines Großvaters. Die Leute kamen nicht nur zum Nähenlassen. Sie setzten sich und erzählten von ihrem Kummer. Leman hörte allen zu und gab allen recht, besänftigte die Zornigen, versöhnte die Gekränkten. Waren Nachbarn uneins, hieß es: „Was Leman Hanım sagt, das gilt.“",
"Nein sagen konnte sie nicht. Wollte jemand zwei Tage vor dem Fest noch ein Kleid, nähte sie bis nach Mitternacht. Versprach jemand, später zu zahlen, schwieg sie. Konnte sich jemand nicht für eine Farbe entscheiden, dachte sie für andere mit und behielt ihre eigene Meinung doch für sich. Sie wollte niemanden kränken. Waren alle zufrieden, war auch sie es. Oder sie glaubte es.",
"Eines Abends, als sie den Laden schloss, sah sie sich im Spiegel. Jahrelang hatten andere vor diesem Spiegel ihre Kleider anprobiert. Ein eigenes Kleid besaß sie nicht mehr. Sie trug immer dieselbe graue Strickjacke. Ihr Gesicht war müde. Einen Augenblick lang erkannte sie sich nicht.",
"Sie schloss ab und ging ans Ufer. Das Wasser des Goldenen Horns war dunkel geworden, drüben gingen die Lichter an. Von fern tutete eine Fähre. Die Möwen drehten ihre letzten Runden und zogen sich auf die Dächer zurück. Am westlichen Himmel stand ein heller Stern, vor allen anderen erschienen, ganz allein.",
"Leman Hanım setzte sich auf eine Bank. Neben sie setzte sich eine elegant gekleidete Frau. Ihr Schal hatte die Farbe des Abendhimmels. Ihr Lächeln kam Leman bekannt vor.",
"„Ich bin Zühre“, sagte die Frau, und Leman wusste, dass man die Venus, den Abendstern, früher auf Türkisch so nannte. „Abends zeige ich mich als Erste. Durch das Fenster deines Ladens hast du mich oft gesehen, aber nie bist du stehen geblieben, um mich anzuschauen.“",
"„Ich hatte keine Zeit“, sagte Leman Hanım.",
"Zühre nickte. „Ich weiß. Du hältst die Waage für alle. Aber eine Waage hat zwei Schalen. In die eine hast du alle anderen gelegt. Die andere hast du leer gelassen. So bleibt eine Waage nicht im Gleichgewicht. Sie neigt sich immer zu einer Seite.“",
"„Was soll ich in die andere Schale legen?“",
"„Dich selbst“, sagte Zühre. „Deine Müdigkeit, die Farbe, die du dir wünschst, die Neins, die du sagen möchtest. Auch die gehören auf die Waage. Keine Sorge, die Leute werden dich deswegen nicht weniger lieben. Eine Waage im Gleichgewicht wiegt für alle gerechter.“",
"Leman Hanım schwieg lange. Dann lachte sie. Ihr fiel ein, dass sie sich seit ihrer Kindheit ein nachtblaues Kleid gewünscht hatte. Nie hatte sie es genäht. Den Stoff hatte sie immer beiseitegelegt, weil er bestimmt jemand anderem besser stehen würde.",
"Am nächsten Morgen öffnete sie eine Stunde später als sonst. Sie holte den nachtblauen Stoff aus dem Regal und schnitt zuerst ihr eigenes Kleid zu. Die Hand mit der Schere zitterte nicht; sie war sich so sicher wie seit Jahren nicht. Am Nachmittag wollte eine Kundin ein Kleid bis zum Fest. Leman lächelte freundlich. „Nach dem Fest geht es.“ Die Kundin stutzte, dann sagte sie: „Gut.“ Die Welt war nicht untergegangen. An der Tür drehte sich die Kundin noch einmal um: „Ihnen auch ein schönes Fest, Leman Hanım.“",
"Am Abend betrachtete sie sich in ihrem neuen Kleid im Spiegel. Diesmal erkannte sie sich.",
"Leg heute Nacht auch dich selbst in die andere Waagschale. An wen hast du heute gedacht, wen wolltest du zufriedenstellen? Das ist alles schön. Jetzt bist du an der Reihe. Auch deine Müdigkeit gehört auf die Waage, auch deine Wünsche. Ein freundliches Nein ist auch eine Form von Liebe. Lass die Schultern los, bring deinen Atem ins Gleichgewicht. Einmal beim Einatmen, einmal beim Ausatmen. Langsam gleichen sich die Schalen aus. Gute Nacht."]},
{id:"m_akrep",s:7,n:"Die Geschichte des Skorpions",t:"Die Sterne im Brunnen",k:"Kadir, der seit Jahren eine Kränkung wie einen Stein mit sich trägt, lässt sie eines Nachts in den Dorfbrunnen fallen; die Sterne kehren an ihren Platz zurück.",w:641,m:[
"Mitten in der Steppe, in einem Dorf, wo selbst der Wind müde innehielt, gab es einen alten Brunnen. Sein steinerner Rand war von den Händen vieler Jahrhunderte glatt geworden. Tagsüber schöpften die Leute dort Wasser, abends saßen sie am Rand und plauderten. Doch nach Mitternacht kam nur einer: Kadir.",
"Kadir sprach wenig. Seine tiefen Augen sahen ins Innere der Dinge. Die Leute vertrauten ihm Geheimnisse an, und er verriet keines. Sein eigenes aber teilte er mit niemandem: eine alte Kränkung. Ein Mensch, dem er sehr vertraut hatte, hatte ihn auf halbem Weg im Stich gelassen. Seitdem stand um sein Herz eine stille Mauer.",
"Er stellte sich die Kränkung wie einen Stein vor, klein genug für eine Hand, aber sehr schwer. Tagsüber vergaß er ihn, doch nachts legte er sich wieder auf seine Brust. Dann kam kein Schlaf, und er ging zum Brunnen.",
"In dieser Nacht war es bitterkalt und so klar, dass die Sterne zum Greifen nah schienen. Kadir stützte die Ellbogen auf den Rand und blickte ins dunkle Wasser. Auch am Grund des Brunnens leuchteten Sterne, als hätte sich im Inneren der Erde ein zweiter Himmel geöffnet.",
"Dann zog er einen echten Stein aus der Tasche. Er hatte ihn am Tag jener Kränkung am Wegrand aufgehoben, warum, wusste er nicht. Vielleicht, um nicht zu vergessen. Vielleicht, um eines Tages zu wissen, was er damit tun sollte. Der Stein lag kalt und immer gleich schwer in seiner Hand.",
"Weit weg bellte ein Hund, im Stall regte sich eine Kuh. Das Dorf schlief tief. „Wie lange soll ich dich noch tragen?“, flüsterte Kadir. Seine Stimme fiel in den Brunnen, hallte nach und erlosch.",
"Da begriff er etwas. Den Stein zu tragen, hatte ihn nicht beschützt. Die Mauer hatte niemanden ausgesperrt, nur ihn selbst eingeschlossen. Jede Nacht ließ die Kränkung einen längst vergangenen Tag von Neuem geschehen. Jener Mensch war längst fort. Nur Kadir stand noch immer an jenem Wegrand.",
"Verzeihen, dachte er, heißt nicht, so zu tun, als sei nichts geschehen. Es war geschehen und hatte wehgetan. Aber er musste den Schmerz nicht jede Nacht in der Tasche tragen. Loslassen hieß nicht vergessen, nur die Last ablegen. Das konnte er für sich selbst tun, ohne dass es jemand erfuhr. Außer dem Brunnen und dem Himmel.",
"Er streckte die Hand über den Brunnen. Sie wollte sich nicht öffnen; die Finger waren es seit Jahren gewohnt, den Stein festzuhalten. Kadir ließ sich Zeit. Er atmete tief ein. Noch einmal. Dann lockerte er einen Finger nach dem anderen.",
"Der Stein fiel. Einen Augenblick war nichts zu hören, dann, aus großer Tiefe, ein weiches Plätschern. Die Sterne auf dem Wasser zerstoben und zitterten, Lichtringe liefen an die Brunnenwände. Kadir hielt den Atem an. Die Ringe wurden kleiner, das Wasser beruhigte sich, und die Sterne kehrten einer nach dem anderen an ihren Platz zurück. Keiner war verloren. Der Himmel war wieder da, heller als zuvor.",
"Kadir legte die Hand auf die Brust. Dort war eine Leichtigkeit. Vielleicht war die Kränkung nicht ganz fort, aber sie wog nicht mehr wie ein Stein, eher wie eine Feder, ein Blatt. Etwas, das man tragen konnte. Vielleicht würde es mit der Zeit davonfliegen.",
"Im Osten zeigte sich noch kein Zeichen des Morgens; die Nacht war noch lang. Kadir ging nach Hause, zog die Decke über sich, legte sich zum ersten Mal seit Jahren auf den Rücken und ließ die Arme sinken. Seine Brust hob und senkte sich ruhig.",
"Denk auch du heute Nacht an einen Stein, den du mit dir trägst. Vielleicht eine Kränkung, der du nicht einmal einen Namen gegeben hast. Du musst ihn jetzt nicht loslassen. Lockere nur ein wenig die Hand. Öffne die Finger, einen nach dem anderen. Das Wasser des Brunnens nimmt alles still in sich auf, und die Sterne kehren an ihren Platz zurück. Atme ein, atme langsam aus. Deine Brust darf leicht werden. Gute Nacht."]},
{id:"m_yay",s:8,n:"Die Geschichte des Schützen",t:"Die letzte Karawane",k:"In der letzten Nacht seiner letzten Reise hört Yusuf Ağa, vierzig Jahre lang Karawanenführer, von Müşteri (Jupiter), dass man einen Weg nicht nur mit den Füßen geht.",w:650,m:[
"Vierzig Jahre lang hatte Yusuf Ağa Karawanen geführt, von Aleppo nach Bursa, von Täbris nach Konya, über Berge und Ebenen, am Rand der Wüsten entlang. Herbergen erkannten das Geläut seiner Kamele von Weitem, Basare hielten nach ihm Ausschau. Der Weg war sein Zuhause. Blieb er irgendwo länger als drei Nächte, wurde ihm eng ums Herz.",
"Doch seine Knie waren nicht mehr wie früher, und morgens in den Sattel zu kommen, dauerte. Sein Sohn Selim war erwachsen und kannte die Wege. Diesmal sollte Selim die Karawane führen, und Yusuf Ağa würde in seinem Haus im Städtchen bleiben.",
"In der letzten Nacht der letzten Reise rasteten sie in einer Karawanserei. Die Kamele lagen, die Lasten waren abgeladen. Am Feuer im Hof plauderten die Reisenden; einer spielte die Saz, die alte Langhalslaute, ein anderer erzählte. Yusuf Ağa hörte eine Weile zu, dann stieg er die steinernen Stufen hinauf aufs flache Dach.",
"Über dem weiten Dach breitete sich der Himmel wie ein endloser Teppich. Yusuf Ağa lehnte sich an den Stein, und seine Augen fanden sofort das vertraute Licht: Müşteri, wie man den Jupiter früher auf Türkisch nannte, der große, gelbliche Stern des sechsten Himmels, der gemessen seine Bahn zog. Vierzig Jahre lang hatte er jede Nacht zu ihm aufgesehen und ihn gefragt, wenn er den Weg verloren hatte.",
"„Alter Freund“, sagte Yusuf Ağa leise, „ich werde nicht mehr aufbrechen.“",
"Der Wind summte leise am Rand des Daches, und Yusuf Ağa war, als antworte ihm der geduldige Stern. „Auch ich gehe nicht jede Nacht denselben Weg. Ich gehe langsam; in zwölf Jahren umrunde ich den Himmel einmal. Manchmal sieht es aus, als ginge ich rückwärts. Aber ich bin immer unterwegs. Einen Weg geht man nicht nur mit den Füßen.“",
"Yusuf Ağa lachte. „Was für eine Reise soll ein alter Mann denn in seinem Haus machen?“",
"„Vierzig Jahre bist du durch die Welt gezogen“, sagte die Stimme. „Jetzt reise durch das, was du gesehen hast. Jede Herberge ist eine Geschichte, jeder Basar ein Buch. Erzähl sie deinen Enkeln, den Nachbarn, den Jungen im Kaffeehaus. Wenn eine Geschichte erzählt wird, bricht auch der Zuhörer auf.“",
"Yusuf Ağa schloss die Augen. Er roch die Gewürze im Basar von Aleppo. Er sah Mondlicht auf dem Schnee der Hochebene von Erzurum, schmeckte den Tee eines Teppichhändlers in Täbris, sah die Sonne am Rand einer Wüste aufgehen. Nichts davon war verloren; er trug alles in sich. Das war nicht die Last von vierzig Jahren, sondern ihr Schatz.",
"Von unten kam Selims Stimme; er sah nach den Kamelen und besprach mit den Männern den nächsten Tag. Sie klang ruhig und sicher, und Yusuf Ağa hörte darin seine eigene Jugend. Einen Augenblick zog sich ihm das Herz zusammen, dann wurde aus der Wehmut langsam Stolz. Der Weg endete nicht. Er ging nur in andere Hände über.",
"Selim kam aufs Dach und setzte sich neben seinen Vater. „Schläfst du nicht, Vater?“",
"„Ich habe mit einem alten Freund gesprochen“, sagte Yusuf Ağa und zeigte hinauf. „Dieser große Stern. Wenn du den Weg verlierst, schau zu ihm. Er geht langsam, aber er ist immer unterwegs.“",
"Selim schaute hinauf; eine Weile schwiegen beide. Rauch stieg wie ein dünnes Band vom Feuer auf. Die Saz war verstummt, die Reisenden lagen in ihre Decken gewickelt, die Kamele atmeten tief.",
"Yusuf Ağas Lider wurden schwer. Der Schlaf fühlte sich an wie die Ankunft in einer Herberge: die Last abgeladen, die Schuhe ausgezogen, der Rücken an einer warmen Wand. Morgen würde die Karawane ohne ihn aufbrechen, und das war das Natürlichste der Welt.",
"Stell dir auch du heute Nacht vor, dass du irgendwo am Weg Rast machst. Lade deine Last ab, streck die Füße aus. Die Orte, die du gesehen hast, die Menschen, die du kennst, sind alle in dir an ihrem Platz. Am Himmel zieht ein Stern langsam dahin, ohne Eile. Eil auch du dich nicht. Atme ein, atme aus. Der Weg ist auch morgen noch da. Gute Nacht."]},
{id:"m_oglak",s:9,n:"Die Geschichte des Steinbocks",t:"Heimkehr von der Hochweide",k:"Die Hirtin Şerife bringt die Herde heil von der Hochweide hinunter und lernt beim Blick auf Zühal (Saturn), den langsamsten Wanderer, ihre Last abzulegen.",w:643,m:[
"Hoch im Kaçkar-Gebirge, auf den Sommerweiden über den letzten Bäumen, stand Şerifes Steinhütte. Den ganzen Sommer hütete sie dort die Herde des Dorfes: zweihundert Schafe, dreißig Ziegen und Karabaş, den alten Hirtenhund. Sie stand vor der Sonne auf und legte sich erst hin, wenn die Sterne kamen. Jede Arbeit hatte ihre Zeit, jede Zeit ihre Arbeit.",
"„Ist die Herde bei Şerife, sind wir ruhig“, sagten die Leute. Verlief sich ein Lamm, fand sie es; kam ein Wolf, spürte sie ihn; zog ein Sturm auf, wusste sie es einen Tag vorher. Nie klagte sie, nie wirkte sie müde. Aber müde war sie. Sie sagte es nur nicht.",
"In jenem Jahr kam der Herbst früh. Eines Morgens lag der erste Reif auf dem Gras; es war Zeit für den Abtrieb. Drei Tage dauerte der Weg hinunter ins Dorf, über steile Hänge, schmale Pfade und schäumende Bäche. Şerife packte, verschloss die Hütte und trieb die Herde vor sich her.",
"Drei Tage ging sie ohne Pause, vorne Karabaş, hinten sie selbst, und die Herde floss wie ein Fluss den Hang hinab. Ein Lamm verfing sich im Gestrüpp, sie befreite es. Eine Ziege kletterte in die Felsen, sie holte sie zurück. Selbst wenn sie nachts am Feuer einnickte, war ein Ohr bei der Herde.",
"Nach der dritten Nacht erreichten sie das Dorf. Alle standen vor den Türen. Die Kinder zählten die Lämmer, die Frauen brachten heiße Suppe. Kein einziges Tier fehlte. Der Dorfvorsteher drückte Şerife die Hand. „Danke, mein Kind. Wieder hast du alle heil zurückgebracht.“",
"In dieser Nacht lag Şerife in ihrem eigenen Bett, aber der Schlaf kam nicht. Wie so oft in den letzten Jahren stand sie auf und stieg aufs Dach. Ihre Hände waren leer, und das fühlte sich seltsam an. Sie suchte etwas zu tun: ein Schaf zum Zählen, einen Zaun zum Flicken, eine Tür zum Nachsehen.",
"Der Himmel war klar. Die Sterne waren nicht so nah wie oben, aber sie waren da. Im Westen, über den Bergen, stand ein blasses, gelbliches Licht: Zühal, wie man den Saturn früher auf Türkisch nannte. Ihr Vater hatte ihn ihr gezeigt, als sie klein war. „Der siebte Himmel, das oberste Stockwerk“, hatte er gesagt. „Er ist der langsamste Wanderer. Neunundzwanzig Jahre braucht er für eine Runde.“",
"Neunundzwanzig Jahre, dachte Şerife, fast so lange, wie sie lebte. Ein Wanderer ohne Eile und ohne Klage. Und zum ersten Mal fragte sie sich: Ob auch Zühal manchmal stehen blieb? Jedes Jahr schien er ein paar Monate lang rückwärts zu gehen, hatte ihr Vater erzählt. Vielleicht ruhte er sich dann aus. Vielleicht schaute er auf den Weg zurück.",
"Ein leichter Wind strich ihr übers Haar, und ihr war, als käme ein Gedanke von diesem langsamen Licht herüber: Eine Last zu tragen ist eine Arbeit. Eine Last abzulegen ist auch eine. Und die zweite ist schwerer.",
"Erst da merkte sie, wie angespannt ihre Schultern waren, nicht seit drei Tagen, vielleicht seit drei Jahren. Sie war so gewohnt, alles zu tragen, dass sie nicht wusste, was tun, wenn sie nichts trug. Dabei war die Herde im Pferch, der Hund schlief vor der Tür, und niemand erwartete heute Nacht etwas von ihr.",
"Langsam ließ sie die Schultern sinken, legte die Hände auf die Knie, die Handflächen nach oben. Leere Hände. Zum ersten Mal fühlte sich diese Leere nicht wie ein Mangel an, sondern wie ein Geschenk.",
"Unten im Pferch blökte ein Lamm, und seine Mutter antwortete ruhig. Dann Stille. Şerife lächelte. Alle waren da, alle in Sicherheit. Sie selbst auch.",
"Leg auch du heute Nacht deine Last für einen Moment ab. Was heute zu tun war, hast du getan; was liegen blieb, geht auch morgen noch. Lass die Schultern sinken, dreh die Handflächen nach oben. Am Himmel hält selbst der langsamste Wanderer inne. Atme ein, atme langsam aus. Die Herde ist im Pferch, die Tür ist zu, das Feuer glimmt nur noch. Gute Nacht."]},
{id:"m_kova",s:10,n:"Die Geschichte des Wassermanns",t:"Die Uhr des Viertels",k:"Der Uhrmacher Ekrem, der sich immer ein wenig außen vor fühlt, erfährt eines Nachts am Brunnen, dass er die Zeit seines Viertels ist.",w:647,m:[
"In Kuzguncuk, auf halber Höhe der steilen Gasse, stand ein alter Brunnen. Sein Marmorbecken war von den Jahren abgewetzt, sein Wasserspeier mit einer kupfernen Blüte verziert. Im oberen Stock des Holzhauses gegenüber wohnte Ekrem. Er war Uhrmacher. Er reparierte stehengebliebene Uhren, eingerostete Kompasse und alte Spieldosen, die sonst niemand mehr reparieren konnte.",
"Im Viertel mochte man Ekrem, fand ihn aber ein wenig sonderbar. Wenn alle schlafen gingen, arbeitete er; wenn alle aufstanden, schlief er. Sprach man im Kaffeehaus über Fußball, erzählte er von der Entfernung der Sterne. Auf Hochzeiten stand er in einer Ecke und sah zu. Man achtete ihn, doch Ekrem fühlte sich oft wie unter einer Glasglocke: Er sah und hörte alle, aber berühren konnte er niemanden so richtig.",
"In einer Winternacht saß er an seinem Arbeitstisch. Vor ihm lag eine kleine Spieldose, die ein Kind gebracht hatte. Beim Öffnen sollte sich eine Ballerina drehen, aber sie drehte sich nicht. Ekrem klemmte sich die Lupe ins Auge und prüfte die winzigen Zahnräder. Keines war gebrochen; nur eines war um Haaresbreite verrutscht.",
"Er setzte das Zahnrad an seinen Platz und öffnete den Deckel. Die Ballerina drehte sich, und eine feine Melodie erfüllte den Raum. Ekrem lächelte. Dann sah er aus dem Fenster. Die Gasse war menschenleer. Die Laternen malten gelbe Kreise auf das Pflaster. Vom Brunnen kam das feine Geräusch fließenden Wassers.",
"Da kam ihm ein Gedanke. Jedes Zahnrad in dieser Spieldose war anders als die anderen. Manche groß, manche klein; manche drehten sich schnell, manche langsam. Keines glich dem anderen. Aber fehlte auch nur eines, würde sich die Ballerina nicht drehen. Anders zu sein hieß nicht, am falschen Platz zu sein.",
"Ekrem zog seinen Mantel an und ging hinunter. Am Brunnen hielt er die Hände ins kalte Wasser und wusch sich das Gesicht. Als er den Kopf hob, sah er den Himmel. Die Wolken hatten sich verzogen. Die Sterne lagen über den Bosporus verstreut.",
"Ekrem kannte die Namen der Sterne aus alten Büchern. Anders als die Planeten wechselten die Fixsterne nie ihren Platz. Hundert, tausend Lichtjahre lagen zwischen ihnen; keiner berührte den anderen. Und doch bildeten sie Sternbilder. Wer von fern hinsah, sah ein Ganzes: einen Wasserkrug, eine Waage, einen Bogen. Jeder leuchtete an seinem Platz, und zusammen zeichneten sie ein Bild.",
"Hinter ihm knarrte eine Tür. Aus dem Eckhaus war die alte Tante Melek getreten, eine Tonkanne in der Hand. „Ekrem, mein Junge, was machst du denn um diese Zeit hier?“",
"„Ich habe zu den Sternen hinaufgeschaut“, sagte Ekrem.",
"Tante Melek hielt ihre Kanne unter den Brunnen. „Meine Uhr hast du letzten Monat repariert“, sagte sie. „Vierzig Jahre alt, ein Andenken an meinen Mann. Jeden Morgen, wenn sie schlägt, denke ich an dich. Und so geht es allen hier. Die Uhr an meiner Tür, die Wanduhr in Hüseyins Laden, die Glocke in der Schule, alle hast du wieder zum Laufen gebracht. Du bist die Zeit dieses Viertels, mein Junge. Wusstest du das nicht?“",
"Ekrem brachte kein Wort heraus. Tante Melek füllte ihre Kanne, wünschte ihm eine gute Nacht und ging nach Hause. Ekrem blieb am Brunnen stehen. In seiner Brust war es, als hätte sich irgendwo in der Glasglocke ein feiner Riss aufgetan. Laue Luft strömte herein.",
"Zurück in der Werkstatt öffnete er den Deckel der Spieldose noch einmal. Die Ballerina drehte sich, die Melodie spielte. Ekrem dämpfte das Licht über dem Arbeitstisch. Das Ticken der vielen Uhren an der Wand erfüllte den Raum. Jede schlug in einem anderen Ton, aber alle zusammen klangen wie ein ruhiger Regen.",
"Denk auch du heute Nacht an die Orte, an denen du dich anders fühlst. Dieses Anderssein trennt dich nicht; es gibt dir deinen Platz. Wer von fern hinsieht, sieht dich als Teil des Ganzen. Die Sterne am Himmel zeichnen ein Bild, ohne einander zu berühren. Atme ein. Hör auf das Ticken der Uhren, auf das Fließen des Brunnens. Auch du gehörst zu diesem Bild. Gute Nacht."]},
{id:"m_balik",s:11,n:"Die Geschichte der Fische",t:"Dem Meer anvertraut",k:"Dilek, die den Kummer aller in sich aufnimmt, sieht in ihrem sanft schaukelnden Boot, dass das Meer alles trägt und sich an nichts festhält.",w:644,m:[
"Auf einer kleinen Insel in der Ägäis, ganz am Ende des Hafens, lag Dileks blau gestrichenes Ruderboot vertäut. Tagsüber unterrichtete Dilek Zeichnen an der Inselschule, abends ruderte sie hinaus. Sie fischte nicht; sie trieb nur auf dem Wasser und lauschte. Man nannte sie „die Tochter des Meeres“, denn niemand wusste so gut wie sie, wie das Meer vor dem Sturm verstummt und nach dem Regen wieder zu atmen beginnt.",
"Dilek fühlte den Kummer anderer wie ihren eigenen. War ein Schulkind traurig, ging ihr sein Gesicht den ganzen Tag nicht aus dem Sinn. Ging das Boot des Nachbarn kaputt, fand sie keinen Schlaf. Hörte sie von einem Unglück in einem fernen Land, dachte sie tagelang an die Menschen dort. Ihr Herz war wie ein Schwamm: Es sog alles auf und konnte nichts loslassen.",
"Auch heute war so ein Tag gewesen. In der Schule hatte ein Mädchen geweint, weil seine Mutter krank war. Auf dem Markt hatte ein alter Fischer von seinen zerrissenen Netzen erzählt. Im Kaffeehaus hatte jemand von seiner Einsamkeit gesprochen. Dilek hatte alles in sich aufgenommen. Jetzt war ihre Brust zum Überlaufen voll, und sie wusste nicht, wohin damit.",
"Sie machte das Boot los und glitt mit lautlosen Ruderschlägen aus dem Hafen. Am Bug hing eine kleine Laterne und zeichnete einen zitternden goldenen Pfad aufs Wasser. Das Meer war glatt, kein Wind, keine Welle. Nur unter dem Boot das leise, gleichmäßige Atmen des Wassers.",
"Als die Hafenlichter klein geworden waren, holte sie die Ruder ein. Das Boot schaukelte von selbst, ganz langsam, wie eine Wiege. Dilek legte sich auf den Rücken, den Kopf ans Heck. Über ihr spannte sich die Milchstraße von einem Ende zum anderen wie ein weißer Schleier.",
"Sie ließ eine Hand ins Wasser hängen. Es war lau und glitt ihr wie Seide durch die Finger. Was dieses Meer alles trägt, dachte sie: versunkene Schiffe, verlorene Ringe, Regen und Tränen, alles, was die Flüsse bringen, die Müdigkeit aller Küsten. Und doch war es ruhig, still genug, um die Sterne zu spiegeln.",
"Das Meer trug alles und hielt doch nichts fest. Was kam, blieb eine Weile, sank in die Tiefe, löste sich auf, mischte sich mit Salz und Licht und wurde zu etwas anderem. Es wies keinen Kummer zurück, aber an keinem hielt es sich fest.",
"Dilek atmete tief ein und dachte an alles, was ihre Brust füllte: an das weinende Mädchen, an die zerrissenen Netze, an den einsamen Mann. Sie dachte an alle mit Liebe. Dann ließ sie eines nach dem anderen los, langsam, als glitte es mit dem Wasser durch ihre Finger. Nicht, um es zu vergessen, sondern um es tragen zu können. Morgen würde sie wieder zuhören und da sein. Heute Nacht durfte sie alles dem Meer anvertrauen.",
"Fern rief ein Nachtvogel. Ein Fisch tauchte auf und wieder ab und hinterließ einen silbernen Ring. Die Laterne knarrte leise. Dilek schloss die Augen. Das Boot schaukelte, nach rechts, nach links, nach rechts, nach links, wie damals, als ihre Mutter sie auf dem Schoß gewiegt hatte.",
"Der Mond war aufgegangen, eine schmale Sichel: Kamer, wie man ihn früher auf Türkisch nannte, der nächste der Himmel, der Wanderer, der der Erde am meisten gleicht. Sein Licht legte einen silbernen Weg übers Wasser, und Dilek war, als sagte es ihr: Auch du bist wie das Meer. Du kannst alles tragen. Halte dich nur nicht fest.",
"Lange blieb sie so liegen. Dann richtete sie sich auf und ruderte in den Hafen zurück. Ihre Brust war leichter, noch immer voll, aber sie lief nicht mehr über. Tief, wie das Meer.",
"Denk auch du heute Nacht an alles, was du den Tag über in dich aufgenommen hast. Den Kummer anderer, deine eigene Müdigkeit. Leg alles für eine Weile ins Wasser. Nichts davon geht verloren; es ruht nur. Spür, wie das Boot schaukelt. Nach rechts, nach links. Atme ein, atme aus. Das Meer trägt dich. Gute Nacht."]}
];
return M})();
if(typeof module!=="undefined")module.exports=MASAL_DE;
/* Mein Himmelsbericht (Gökyüzü Raporum) — German texts (V0.8.4). Same keys as rapor_tr.js.
   Planet names that arrive as Turkish keys (e.g. the chart ruler) are rendered through PN; houses are written "im 7. Haus".
   CARD.* receive SIGNT[s][0] from lang_de (adjectives, "mutig, direkt und schnell"): German predicative and adverbial adjectives
   don't inflect, so every frame uses them that way ("bist du …", "wirkst du …", "reagierst du …"); SIGNT[s][1] and DOM[] always
   follow a colon, so they can be any noun or infinitive phrase. Reader addressed with "du"; the compatibility texts speak to
   both people with "ihr". All sentences are gender-neutral.
   PK values are nominative noun phrases without an article (they are subjects in ui_mod_de rap.pairS/sigAngP);
   AK values start with a plural finite verb ("… und … fließen leicht ineinander: …").
   German nouns keep their capital letter, so the year heading uses the YWF hook ("2027: Prüfungsjahr, 2028: Aufbaujahr"). */
var RAPOR_DE=(function(){
const PN={"Güneş":"Sonne","Ay":"Mond","Merkür":"Merkur","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptun","Plüton":"Pluto"};
const pn=p=>PN[p]||p;
const SECS={harita:"Horoskop",yillar:"Nächste 3 Jahre",sayilar:"Zahlen",dogu:"Blick des Ostens",uyum:"Harmonie"};
const SECD={harita:"Dein Geburtshoroskop, seine fünf Signaturen und dein Charakter, Schicht für Schicht",
 yillar:"Liebe, Arbeit, Geld und Energie Jahr für Jahr; datierte Ereignisse und Tage für deinen Kalender",
 sayilar:"Lebenszyklus, persönliche Jahre, Kernzahlen und die Schicksalsmatrix",
 dogu:"Die Jahre, in denen vier Systeme zusammentreffen, BaZi, dein vedisches Horoskop und Neun-Sterne-Ki",
 uyum:"Wie gut du mit einem anderen Profil harmonierst: der gemeinsame Wert aus sieben Systemen, westliche Synastrie, die 36 vedischen Punkte, China, Neun-Sterne-Ki und Numerologie"};
const PK={"Güneş":"Identität und Willenskraft","Ay":"Gefühle und Bedürfnisse","Merkür":"Denken und Kommunikation","Venüs":"Liebe, Genuss und Werte","Mars":"Energie und Mut","Jüpiter":"Wachstum und Zuversicht","Satürn":"Verantwortung und Grenzen","Uranüs":"Freiheit und plötzlicher Wandel","Neptün":"Fantasie und Intuition","Plüton":"Macht und Verwandlung","Kuzey Düğüm":"die Richtung deines Wachstums","Yükselen":"Auftreten und erster Eindruck","MC":"Beruf und dein Platz in der Welt"};
const AK={"kavuşum":"sind eng miteinander verwoben: Kommt das eine ins Spiel, kommt auch das andere","üçgen":"fließen leicht ineinander: eine der natürlichen Gaben deines Horoskops","altmışlık":"öffnen einander Türen: eine Chance, die sich mit etwas Einsatz auftut","kare":"reiben sich aneinander: Diese Spannung kann ermüden, aber sie lässt dich wachsen","karşıt":"stehen einander gegenüber: Sie lehren dich, zwischen zwei Polen ins Gleichgewicht zu finden"};
/* CORN[i][0] is the name of the angle (bare noun, ui_mod_de rap.sigAngP adds what it needs); CORN[i][1] is a short noun list without articles */
const CORN=[["Aszendent","Auftreten, Körper und deine Art, dem Leben zu begegnen"],null,null,["IC (Himmelstiefe)","Zuhause, Familie und Wurzeln"],null,null,["Deszendent","Beziehungen und Partnerschaften"],null,null,["MC (Himmelsmitte)","Beruf und dein Platz in der Welt"]];
/* headings: by the sign's element [fire, earth, air, water] */
const HL={"Güneş":["Ein Mensch, der sein Licht mutig leuchten lässt","Ein Mensch, der langsam, aber beständig baut","Ein Mensch, der von Ideen und Verbindungen lebt","Ein Mensch, der sich von Gefühlen leiten lässt"],
 "Ay":["Schnelle, ehrliche Stürme, die bald vorüberziehen","Ein Herz, das Sicherheit und Ordnung sucht","Eine Innenwelt, die sich im Gespräch beruhigt","Tiefe, schützende Gefühle"],
 "Yükselen":["Ein lebhafter, direkter erster Eindruck","Eine ruhige Ausstrahlung, die Vertrauen schenkt","Eine lockere, gesellige, neugierige Art","Eine sanfte, intuitive, aufmerksame Art"],
 "Merkür":["Ein schneller, direkter Verstand","Ein praktischer, methodischer Verstand","Ein neugieriger Verstand, der Verbindungen knüpft","Ein intuitiver Verstand mit gutem Gedächtnis"],
 "Venüs":["Eine leidenschaftliche, offene Liebe","Eine treue, sinnliche Liebe","Eine freundschaftliche, freie Liebe","Eine tiefe, zärtliche Liebe"],
 "Mars":["Eine Energie, die schnell startet","Eine geduldige, ausdauernde Energie","Eine Energie, die durch Ideen in Gang kommt","Eine Energie, die mit Gefühlen wächst"],
 "Jüpiter":["Das Glück kommt mit Mut","Das Glück kommt mit Fleiß und Geduld","Das Glück kommt durch Menschen und Ideen","Das Glück kommt durch Intuition und Güte"],
 "Satürn":["Ein Feuer, das Geduld lernt","Disziplin, die feste Fundamente legt","Verantwortung, die Ordnung ins Denken bringt","Stärke, die aus emotionaler Reife wächst"]};
const CARD={
 sun:(a,n,h,dom)=>`Im Kern bist du ${a}. Was dich lebendig macht: ${n}.${h?` Die Sonne steht in deinem ${h}. Haus, der Hauptbühne deines Lebens: ${dom}.`:""}`,
 moon:(a,n,h,dom)=>`Emotional reagierst du ${a}. Was dich innerlich beruhigt: ${n}.${h?` Der Mond steht in deinem ${h}. Haus; dein inneres Gleichgewicht findest du vor allem über diese Themen: ${dom}.`:""}`,
 asc:(a,n)=>`Auf den ersten Blick wirkst du ${a}. Neuen Situationen begegnest du mit diesem Wunsch: ${n}.`,
 ruler:(rl,loc,h,dom)=>` Dein Horoskopherrscher, ${pn(rl)}, steht ${loc}, im ${h}. Haus; die Richtung deines Lebens prägen vor allem diese Themen: ${dom}.`,
 merc:(a,n,h,dom)=>`Dein Denken ist ${a}. Was deinen Geist am meisten nährt: ${n}.${h?` Merkur steht in deinem ${h}. Haus; dein Kopf beschäftigt sich vor allem mit diesen Themen: ${dom}.`:""}`,
 ven:(a,n,h,dom)=>`In der Liebe bist du ${a}. Was dich glücklich macht: ${n}.${h?` Venus steht in deinem ${h}. Haus; Genuss, Harmonie und Gewinn kommen vor allem von hier: ${dom}.`:""}`,
 mars:(a,n,h,dom)=>`Deine Energie setzt du ${a} ein. Was dich in Bewegung bringt: ${n}.${h?` Mars steht in deinem ${h}. Haus; deine Kämpfe führst du vor allem auf diesem Feld: ${dom}.`:""}`,
 jup:(a,n,h,dom)=>`Chancen ergreifst du ${a}. Was dich wachsen lässt: ${n}.${h?` Jupiter steht in deinem ${h}. Haus; Türen öffnen sich vor allem hier: ${dom}.`:""}`,
 sat:(a,n,h,dom)=>`Mit der Zeit lehrt dich das Leben, ${a} zu sein; diese Lektion braucht Geduld.${h?` Saturn steht in deinem ${h}. Haus; Mühe und Verantwortung liegen vor allem auf diesem Feld: ${dom}. Mit der Zeit wird genau das dein festester Boden.`:""}`,
 nodes:(loc,h,dom,h2,dom2)=>`Der Nordknoten des Mondes steht ${loc}${h?`, im ${h}. Haus`:""}. Die Richtung deines Wachstums in diesem Leben: ${h?dom:"die Themen dieses Zeichens"}.${h2?` Der Südknoten liegt am anderen Ende, im ${h2}. Haus: ${dom2}. Das ist der Bereich, den du schon kennst und in dem du dich zu Hause fühlst. Lehn dich nicht zu sehr daran an; geh Schritte nach Norden.`:""}`,
 phase:(ph,pht)=>`Bei deiner Geburt stand der Mond in dieser Phase: ${ph}. ${pht}`,
 fort:(loc,h,dom)=>` Der Glückspunkt steht ${loc}, im ${h}. Haus; am leichtesten fließen die Dinge von selbst auf diesem Feld: ${dom}.`};
const CARDK={sun:"Sonne",moon:"Mond",asc:"Aszendent",merc:"Merkur",ven:"Venus",mars:"Mars",jup:"Jupiter",sat:"Saturn"};
/* years: 5 levels (hard → very supported) */
const LV={genel:["Prüfung und Geduld","Langsam und behutsam","Ausgeglichen, normal","Getragen und fließend","Aufbruch und Wachstum"],
 ask:["Klarheit und Prüfung","Wechselhaft, braucht Geduld","Ruhig und normal","Warm und getragen","Strahlend für die Liebe"],
 is:["Last und Neuordnung","Langsamer Fortschritt","Stabil","Produktiv und sichtbar","Start und Aufstieg"],
 para:["Vorsicht und Sparen","Wechselhaft, Budget zählt","Ausgeglichen","Gewinne begünstigt","Ein Jahr des Wachstums"],
 sag:["Ruhe zuerst","Tempo anpassen","Normal","Voller Energie","Lebendig und stark"]};
/* report.js uses YWF for the section title ("2027: Prüfungsjahr, 2028: Aufbaujahr"); without it, it would lowercase the first word, which German can't do */
const YW=["Prüfungsjahr","Geduldsjahr","Jahr des Gleichgewichts","Aufbaujahr","Aufbruchsjahr"],YWF=(y,w)=>`${y}: ${w}`;
const DO={ask:["Lass Unklarheit nicht andauern; sag deutlich, was du willst. Heb große Entscheidungen für die Zeit nach den schwierigsten Monaten des Jahres auf.","Nimm dir regelmäßig Zeit für deine Beziehung; kleine, beständige Gesten machen in diesem Jahr einen großen Unterschied.","Halte dein Herz offen: ein getragenes Jahr für neue Begegnungen und große Schritte. Nutze deine besten Monate."],
 is:["Statt dich in etwas Neues zu stürzen, festige, was du schon hast. Lies Verträge sorgfältig und teile die Last.","Geh beständig voran; ein gutes Jahr, um eine Fähigkeit auszubauen oder deine Abläufe zu ordnen.","Starte das neue Vorhaben in diesem Jahr; zeig dich in den am besten getragenen Monaten und nutze deine Kontakte."],
 para:["Leg etwas Geld zur Seite und versuch nicht, auf Pump zu wachsen. Verschieb große Anschaffungen auf später.","Schau dir dein Budget an; denk darüber nach, deine Einkommensquellen breiter aufzustellen.","Die Türen zum Einkommen stehen offen; ein gutes Jahr, um eine neue Einnahmequelle aufzubauen. Halte Partnerschaften trotzdem schriftlich fest."],
 sag:["Plane Ruhe fest ein: Schlaf, Wasser und Bewegung tun dir in diesem Jahr am meisten gut. Lass deine jährliche Vorsorge nicht ausfallen.","Halte dein Tempo im Gleichgewicht; lass auf volle Wochen Ruhe folgen.","Deine Energie ist hoch; ein gutes Jahr für Sport und neue Gewohnheiten. Übertreib es nur nicht."]};
const HTOP={1:["sag"],2:["para"],3:["is"],4:["sag"],5:["ask"],6:["is","sag"],7:["ask"],8:["para"],9:["is"],10:["is"],11:["para"],12:["sag"]};
const RTOP={"Merkür":["is"],"Venüs":["ask","para"],"Mars":["sag","is"]};
const LTOP={"Venüs":["ask","para"],"Jüpiter":["para","ask"],"Güneş":["is"],"Satürn":["is","sag"],"Mars":["sag","is"],"Ay":["ask","sag"],"Merkür":["is"],"Rahu":["is"],"Ketu":["sag"]};
const TGTOP=[["para"],["para"],["is"],["is"],["para"],["para"],["is"],["is"],["sag"],["sag"]];
/* what each of the Ten Gods means in the birth chart (period texts are in TGT); noun phrases without articles */
const TGN=["Unabhängigkeit, Gleichgesinnte und Zusammenhalt","Wettstreit, Mut und Teilen","Genuss, Schaffen und freier Selbstausdruck","Talent, Neues und das Hinterfragen von Regeln","Gelegenheiten, Unternehmungsgeist und Geld in Bewegung","Beständiges, hart erarbeitetes Geld und Treue","Stärke unter Druck, Mut und Disziplin","Pflicht, Ordnung, Ansehen und Verantwortung","Intuition, ungewöhnliches Wissen und Lernen aus eigener Kraft","Unterstützung, Lernen, Dokumente und Mentoren"];
const PTOP={"Güneş":["is","sag"],"Ay":["ask","sag"],"Merkür":["is"],"Venüs":["ask","para"],"Mars":["sag","is"],"Jüpiter":["para"],"Satürn":["is"],"Yükselen":["sag","ask"],"MC":["is"],"Uranüs":["is"],"Neptün":["sag"],"Plüton":["para"]};
const SSP={12:"Aufstieg",1:"Höhepunkt",2:"Abstieg"};
const NOTE={para:"Das sind symbolische Tendenzen; stütz Geldentscheidungen auf deine eigenen Berechnungen.",sag:"Der Bereich Energie ist keine medizinische Vorhersage, sondern eine symbolische Lesart deines Bedarfs an Ruhe und Bewegung. Wenn dich etwas beschwert, sprich mit deiner Ärztin oder deinem Arzt."};
/* numbers */
const PIN={1:"auf eigenen Füßen stehen, vorangehen, von Grund auf aufbauen",2:"Partnerschaft, Geduld und Diplomatie",3:"Ausdruck, Kreativität und Geselligkeit",4:"Arbeit, Ordnung und ein solides Fundament",5:"Freiheit, Wandel und Erfahrung",6:"Zuhause, Familie, Verantwortung und Gemeinschaft",7:"Forschen, Einkehr und Spezialisierung",8:"Kraft, Autorität und die Ernte deiner Mühe",9:"Vollenden, Loslassen und das große Ganze",11:"Inspiration, Intuition und anderen den Weg zeigen",22:"Aufbau im großen Maßstab, Meisterschaft",33:"Lehren, Heilen und Beschützen"};
const CHL={0:"Wahlfreiheit: Es gibt keine feste Lektion, alles liegt in deiner Hand",1:"dich zu zeigen und nicht im Schatten anderer zu bleiben",2:"zu große Empfindlichkeit und Abhängigkeit von der Zustimmung anderer",3:"Scheu, dich auszudrücken, oder Verzettelung",4:"Starrheit, zu viel Arbeit oder Unordnung",5:"Ungeduld und die Balance zwischen Freiheit und Verantwortung",6:"die Verantwortung aller auf die eigenen Schultern zu laden",7:"Zweifel und das Gefühl, allein zu sein",8:"ein gesundes Verhältnis zu Geld und Macht zu finden"};
const KAR={1:"eigene Entscheidungen treffen und die Initiative ergreifen",2:"Geduld, Zusammenarbeit und Feingefühl",3:"Selbstausdruck und Lebensfreude",4:"Ordnung, Disziplin und Fleiß",5:"offen für Wandel sein und sich anpassen",6:"Verantwortung übernehmen und Liebe zeigen",7:"nach innen gehen, in die Tiefe gehen und vertrauen",8:"Frieden schließen mit materieller Ordnung und Autorität",9:"vollenden, vergeben und loslassen"};
const NUMH={lp:"Lebensweg",bd:"Geburtstag",ex:"Ausdruck · voller Name",su:"Seelenwunsch · Vokale",pe:"Persönlichkeit · Konsonanten",ma:"Reifezahl",hp:"Verborgene Leidenschaft",kl:"Karmische Lektionen"};
/* the East; dir and col are bare nouns, alan a noun list without articles */
const ELX=[{dir:"Osten",col:"Grün",alan:"Bildung, Verlagswesen, Design und alles, was wachsen lässt"},{dir:"Süden",col:"Rot und Orange",alan:"Sichtbarkeit, Energie, Medien und Bühne"},{dir:"Mitte und Nordosten",col:"Erdtöne und Gelb",alan:"Immobilien, Bauwesen, Vermittlung und Beständigkeit"},{dir:"Westen",col:"Weiß und Silber",alan:"Maschinen, Ingenieurwesen, Technik und Finanzen"},{dir:"Norden",col:"Schwarz und Dunkelblau",alan:"Handel, Logistik, Reisen und Kommunikation"}];
const SEASON={yaz:"Ein im Sommer geborenes Horoskop braucht zuerst Wasser, das die Hitze ausgleicht.",kis:"Ein im Winter geborenes Horoskop braucht zuerst Feuer, das wärmt.",diger:"Die Jahreszeit ist ausgeglichen; gebraucht wird das schwächste Element."};
/* y may be one year or a list of years, n a number or number word from ui_mod_de */
const CONV={hard:(y,n)=>`Für ${y} zeigen ${n} Systeme zugleich eine herausfordernde Zeit an. Setz dann statt auf große Anfänge lieber darauf, Vorhandenes zu festigen, und gönn dir Ruhe.`,good:(y,n)=>`Für ${y} zeigen ${n} Systeme zugleich Rückenwind an: das beste Fenster für große Schritte.`,none:"Die Systeme treffen sich in keinem bestimmten Jahr; den eigenen Rat jedes Systems findest du weiter unten."};
const UI={make:"Bericht erstellen",making:"Wird berechnet…",pdf:"Als PDF speichern",file:"Als Datei teilen",fileDl:"Als Datei laden",close:"Zurück zur Auswahl",start:"Startjahr",need:"Um den Bericht zu erstellen, wähle zuerst ein Profil oder leg eines an.",
 intro:"Eine ausführliche Deutung deines Geburtshoroskops: Wähl die Abschnitte aus, und der Bericht ist in wenigen Sekunden auf diesem Handy fertig. Wenn du magst, kannst du ihn als PDF speichern und aufheben oder teilen.",
 noTime:"Da die Geburtszeit nicht bekannt ist, werden Aszendent, Häuser und Horoskoprad nicht gezeigt; Hauswechsel und Solar-Return wurden nicht berechnet.",
 foot:"Astrologie und Numerologie sind symbolische Systeme, keine wissenschaftlich belegten Methoden der Vorhersage. Dieser Bericht ist eine schöne Lektüre und ein Spiegel, um über dich nachzudenken.",
 calc:"Berechnung: Astronomy Engine (mit Swiss Ephemeris abgeglichen), tropischer Tierkreis, wahrer Mondknoten. Im vedischen Teil Lahiri-Ayanamsa."};
/* ---- V0.6.5 compatibility ---- */
/* REL: report.js lowercases REL for uyTitle/uyNote; ui_mod_de should capitalise it again (German nouns) */
const UY={REL:{ask:"Liebe",arkadas:"Freundschaft",aile:"Familie",is:"Arbeit"},
 SYS:{bati:"Westliche Synastrie",vedik:"Vedisch, 36 Punkte",cin:"Chinesisches BaZi",japon:"Neun-Sterne-Ki",num:"Numerologie",el:"Elemente"},
 W:{ask:{bati:.35,vedik:.25,cin:.15,japon:.1,num:.1,el:.05},arkadas:{bati:.4,vedik:.05,cin:.15,japon:.1,num:.15,el:.15},aile:{bati:.35,vedik:.1,cin:.2,japon:.15,num:.1,el:.1},is:{bati:.4,vedik:.05,cin:.2,japon:.1,num:.15,el:.1}},
 V:[["Eine fordernde, aber lehrreiche Verbindung","Eure Rhythmen sind sehr verschieden; Geduld und offene Gespräche tragen diese Verbindung."],["Eine Harmonie, die Einsatz braucht","Eure Unterschiede sind deutlich; je mehr ihr eine gemeinsame Sprache findet, desto näher kommt ihr euch."],["Eine ausgeglichene Harmonie","Leichte und schwere Seiten halten sich die Waage; wohin die Beziehung geht, bestimmen eure Entscheidungen."],["Eine starke Harmonie","Ihr versteht und ergänzt euch leicht."],["Eine sehr starke Harmonie","Die meisten Systeme sagen dasselbe: Ihr tut einander gut."]],
 PAIR:{"Güneş|Ay":["Das eine ist Licht, das andere Zuhause: eine der klassischen Signaturen guter Harmonie. Ihr ergänzt euch ganz natürlich.","Charakter und Gefühle verstehen sich leicht; zusammen fühlt ihr euch entspannt und wie zu Hause.","Was ihr wollt und was ihr braucht, gerät manchmal aneinander; diese Spannung hält die Beziehung aber auch lebendig."],
  "Venüs|Mars":["Eine starke Anziehung: Leidenschaft und Romantik treffen sich an einem Punkt.","Die Anziehung fließt leicht und natürlich; Nähe entsteht ohne Mühe.","Viele Funken, aber auch Reibung; lernt zu reden, bevor aus Leidenschaft Streit wird."],
  "Ay|Ay":["Euer emotionaler Rhythmus ist derselbe; ihr versteht euch ohne Worte.","Eure emotionalen Bedürfnisse passen zusammen; miteinander kommt ihr zur Ruhe.","Ihr reagiert emotional verschieden; was der eine Mensch braucht, kann dem anderen zu viel werden."],
  "Venüs|Venüs":["Euer Geschmack und eure Sprache der Liebe ähneln sich sehr.","Was ihr schön findet, darüber seid ihr euch leicht einig.","Ihr zeigt Liebe auf verschiedene Weise; lernt die Sprache des anderen."],
  "Merkür|Merkür":["Ihr sprecht dieselbe Sprache; eure Ideen nähren sich gegenseitig.","Reden und Planen fällt euch gemeinsam leicht.","Ihr denkt verschieden; Klarheit hilft gegen Missverständnisse."],
  "Güneş|Güneş":["Ähnliche Charaktere: Ihr schaut in dieselbe Richtung.","Ihr schätzt das Wesen des anderen.","Zwei starke Willen: Klärt die Frage „Wer führt?“ von Anfang an."],
  "Ay|Venüs":["Zärtlichkeit und Liebe treffen sich an einem Punkt: Ihr verwöhnt einander.","Liebe und Zärtlichkeit fließen leicht.","Ihr erwartet Liebe auf verschiedene Weise; baut Brücken mit kleinen Gesten."],
  "Güneş|Venüs":["Bewunderung und Liebe: Ihr seht das Schönste im anderen.","Ihr tut einander gut und genießt die Zeit zusammen.","Zwischen Bewunderung und Erwartung kann es kleine Kränkungen geben."],
  "Mars|Mars":["Ihr bewegt euch im selben Tempo; gemeinsam bringt ihr Dinge zu Ende.","Eure Energien stützen sich gegenseitig.","Zwei feurige Energien: Lasst Wettstreit nicht zu Streit werden."],
  "Ay|Mars":["Eine schützende, belebende Verbindung; Gefühle steigen schnell.","Das eine bringt in Gang, das andere nimmt sich der Sache an.","Gefühle und Ärger können schnell aufflammen; lernt, ruhig zu bleiben."],
  "Güneş|Mars":["Ihr spornt euch gegenseitig an; zusammen werdet ihr mutig.","Energie und Wille sind im Einklang.","Es kann zu einem Kräftemessen kommen; wählt statt Rivalität ein gemeinsames Ziel."],
  "Merkür|Ay":["Ihr teilt eure Gefühle, indem ihr darüber sprecht.","Einander zuzuhören fällt leicht.","Zwischen Gesagtem und Gefühltem kann es Missverständnisse geben."],
  "Satürn":["Bindung und Verantwortung: eine ernste, dauerhafte Verbindung, die sich manchmal schwer anfühlen kann.","Eine Verbindung, die Vertrauen und Beständigkeit schenkt; mit der Zeit wird sie stärker.","Eine Seite kann sich von der anderen eingeengt fühlen; sprecht offen über eure Erwartungen."],
  "Jüpiter":["Großzügigkeit und Wachstum: Ihr bringt einander Glück.","Ihr unterstützt und ermutigt einander.","Lasst die Erwartungen nicht zu groß werden; der gute Wille überwiegt ohnehin."]},
 PPOS:{"Güneş":"Sonne","Ay":"Mond","Merkür":"Merkur","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Yükselen":"Aszendent","MC":"MC"},
 EL:["Feuer","Erde","Luft","Wasser"],ELC:{same:"dasselbe Element: Ihr versteht euch leicht",good:"Elemente, die einander nähren",mid:"verschiedene, aber ergänzende Elemente",hard:"gegensätzliche Elemente: ein anderer Rhythmus, der Geduld braucht"},
 KOOTA:["Varna (Grad der Harmonie)","Vashya (Anziehung)","Tara (Glück)","Yoni (Nähe)","Graha Maitri (geistiger Einklang)","Gana (Temperament)","Bhakoot (Familie und Wohlstand)","Nadi (Gesundheit und Nachkommen)"],
 GUNA:[[18,"Die vedische Tradition sieht darin eine schwache Verbindung; es gibt Themen, an denen ihr gemeinsam arbeiten werdet."],[24,"Eine annehmbare Verbindung."],[30,"Eine gute Verbindung."],[37,"Eine sehr gute Verbindung."]],
 DOSHA:{nadi:"Nadi-Dosha: dasselbe Nadi. Die vedische Tradition sieht darin einen Punkt, der bei Gesundheit und Nachkommen Achtsamkeit braucht.",bhakoot:"Bhakoot-Dosha: der Abstand zwischen euren Mondzeichen (2/12, 5/9 oder 6/8). Nach der Tradition braucht die Harmonie in Geld- und Familienfragen hier etwas Einsatz."},
 CIN:{combine:"Geheime Freunde (六合): natürliche Nähe und Verständnis.",harmony:"Dreifache Harmonie (三合): aus demselben Team, gemeinsam stark.",clash:"Zusammenstoß (冲): verschiedene Rhythmen, anfällig für Reibung; braucht Einsatz.",harm:"Verborgene Reibung (害): Kleine Kränkungen können sich ansammeln.",same:"Dasselbe Tier: ähnliche Art, eine vertraute Energie.",none:"Neutral: weder besondere Anziehung noch Zusammenstoß."},
 DM:{stemc:"Eure Himmelsstämme verbinden sich (合): eine der stärksten Harmonie-Signaturen im BaZi.",same:"Dasselbe Element: Ihr versteht euch leicht, wollt aber vielleicht beide dasselbe.",gen:(a,b)=>`Nährende Beziehung, ${a} → ${b}: Das eine gibt, das andere wächst.`,ctrl:(a,b)=>`Lenkende Beziehung, ${a} → ${b}: Das eine steuert, das andere fühlt sich vielleicht eingeengt.`},
 AK:{"kavuşum":"sind eng miteinander verwoben: Kommt das eine ins Spiel, kommt auch das andere","üçgen":"fließen leicht ineinander: Ihr versteht euch ohne Mühe","altmışlık":"öffnen einander Türen: Mit etwas Einsatz gelingt euch gemeinsam Schönes","kare":"reiben sich aneinander: Das erzeugt Spannung, lässt euch aber wachsen","karşıt":"stehen einander gegenüber: Das lehrt euch, ins Gleichgewicht zu finden"},
 KIG:{same:"Sterne desselben Elements: eine entspannte, vertraute Harmonie.",gen:"Einer eurer Sterne nährt den anderen: eine stützende Verbindung.",ctrl:"Einer eurer Sterne drückt den anderen: eine Verbindung, die Einsatz braucht."},
 NUM:{same:"Derselbe Lebensweg: Ihr seht das Leben mit ähnlichen Augen.",group:"Zahlen aus derselben Familie: Eure Rhythmen passen zusammen.",diff:"Verschiedene Rhythmen: Ihr könnt euch ergänzen, aber es braucht Geduld."},
 DO:{ask:"Nutzt eure Stärken bewusst und macht aus den schwierigen Aspekten ein Gesprächsthema, keinen Streitpunkt. Ein gemeinsames Ritual (ein wöchentliches Treffen, ein Spaziergang zu zweit) stärkt die Verbindung am meisten.",
  arkadas:"Gemeinsame Interessen und regelmäßiger Kontakt tragen diese Freundschaft. Wo es schwieriger ist, reicht es, offen zu reden, ohne gekränkt zu sein.",
  aile:"In der Familie entscheiden Geduld und gegenseitiger Respekt. Verschiedene Rhythmen anzunehmen, bringt euch näher, als sie ändern zu wollen.",
  is:"Klärt Rollen und Erwartungen von Anfang an schriftlich. Wo ihr harmoniert, gemeinsam arbeiten und wo es schwerer ist, getrennte Verantwortung übernehmen: So werdet ihr produktiver."}};
/* ---- V0.6.5 Destiny Matrix (core points) ---- */
const MX={title:"Schicksalsmatrix",intro:"Die Schicksalsmatrix ist ein in Russland und Osteuropa sehr beliebtes System, das dein Geburtsdatum über die 22 Karten der Großen Arkana liest (die Methode von Natalja Ladini). Hier siehst du die Kernpunkte der Matrix.",
 P:{a:["Persönlichkeit","Tag: wie Menschen dich zuerst sehen"],b:["Talent","Monat: deine innere Kraftquelle und deine Ausdrucksweise"],c:["Materielle Welt","Jahr: Geld, Arbeit und weltliche Ziele"],d:["Karmische Aufgabe","Die Lektion, an der du in diesem Leben arbeiten darfst"],e:["Zentrum","Deine Komfortzone und dein Wesen; das Herz der Matrix"],sky:["Himmelslinie","Seelische Bestimmung: inneres Wachstum"],earth:["Erdlinie","Weltliche Bestimmung: materielles und soziales Wachstum"],pur:["Persönliche Bestimmung","Das Hauptthema, das du etwa bis zum 40. Lebensjahr lernst"]},
 U:"Die zentrale Energie der Beziehung (die Summe beider Zentren)"};
return {title:"Mein Himmelsbericht",UY,MX,TGN,PTOP,SECS,SECD,PK,AK,CORN,HL,CARD,CARDK,LV,YW,YWF,DO,HTOP,RTOP,LTOP,TGTOP,SSP,NOTE,PIN,CHL,KAR,NUMH,ELX,SEASON,CONV,UI};
})();
if(typeof module!=="undefined")module.exports=RAPOR_DE;
/* Tarot — German texts (V0.8.4). Same skeleton as tarot_tr.js / tarot_en.js / tarot_es.js. Card: [upright keywords, reversed keywords, upright meaning, reversed meaning, love, work, money, yes/no (1 yes, 0 unclear, -1 no)].
   Reader addressed as "du". tarot.js puts the FIRST sentence of a meaning (and of the love/work/money lines, and REVT) lower-cased after a colon into story sentences,
   so in German none of those first sentences starts with a noun (nouns stay capitalised): they start with an article, adjective, pronoun, preposition or verb.
   They use no abbreviations with a dot ("z. B."), because tarot.js cuts the first sentence at ". ". Card names never appear in their own texts.
   Card names: rank + "der" + suit via adFn ("Ass der Kelche", "Königin der Münzen"). Templates say "die Karte {C}" so that every name reads well whatever its gender. */
var TAROT_DE=(function(){
const MAJ_N=["Der Narr","Der Magier","Die Hohepriesterin","Die Herrscherin","Der Herrscher","Der Hierophant","Die Liebenden","Der Wagen","Die Kraft","Der Eremit","Das Rad des Schicksals","Die Gerechtigkeit","Der Gehängte","Der Tod","Die Mäßigkeit","Der Teufel","Der Turm","Der Stern","Der Mond","Die Sonne","Das Gericht","Die Welt"];
const ROMAN=["0","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];
const MAJ=[
["Neubeginn, Freiheit, Mut","Leichtsinn, Aufschieben, Sprung ohne Plan","Ein erster Schritt ins Unbekannte: Neugier, Freiheit und der Mut, bei null anzufangen. Auch wenn du nicht alles durchgerechnet hast, ist dein Herz ehrlich; du bist bereit für ein neues Abenteuer.","Ein Sprung ohne Plan oder ein Schritt, der immer wieder aufgeschoben wird. Ein wenig Achtsamkeit und ein wenig Mut – beides zusammen öffnet dir den Weg.","In der Liebe ein neuer, aufregender Anfang; leicht, verspielt und frei von Regeln.","Bei der Arbeit stehen ein neuer Weg, ein neues Vorhaben oder eine unerwartete Chance vor der Tür.","Beim Geld ist eine neue Idee zum Verdienen unterwegs; behalte beim Ausgeben trotzdem einen klaren Kopf.",1],
["Willenskraft, Können, Tatkraft","zerstreute Energie, ungenutztes Talent, Manipulation","Alles nötige Werkzeug liegt schon bereit: der Moment, aus einer Absicht eine Handlung zu machen. Wenn du dich konzentrierst, kannst du aufbauen, was du dir wünschst.","Das Talent ist da, wird aber zu breit verstreut. Zwischen Worten und Taten klafft vielleicht eine Lücke; lass dich in niemandes Spiel hineinziehen.","In der Liebe eine anziehende, überzeugende Ausstrahlung; ein guter Moment für den ersten Schritt.","Bei der Arbeit treten Können und Eigeninitiative in den Vordergrund; eine starke Karte für Präsentationen, Gründungen und neue Projekte.","Beim Geld die Chance, mit dem eigenen Können zu verdienen; Ideen können zu Einkommen werden.",1],
["Intuition, Geheimnisse, innere Stimme","überhörte Intuition, verborgene Informationen, oberflächliches Gerede","Die Antwort liegt innen, nicht außen: eine Zeit, der Intuition zu vertrauen und nichts zu überstürzen. Manches ist noch nicht ans Licht gekommen; beobachte in Ruhe.","Die innere Stimme wird überhört, oder jemand hält etwas zurück. Oberflächliche Gespräche verwirren dich.","In der Liebe unausgesprochene Gefühle; die andere Person behält ihre Empfindungen vielleicht für sich.","Bei der Arbeit behalte, was du weißt, für dich und beobachte; noch liegt nicht alles auf dem Tisch.","Beim Geld vertrau deiner Intuition, aber entscheide nicht, bevor alle Fakten da sind.",0],
["Fülle, Zärtlichkeit, Wachstum","Vernachlässigung, sich zu sehr anlehnen, blockierte Kreativität","Eine Karte der Fülle, der Liebe und der Fruchtbarkeit: Was gesät wurde, wächst. Je mehr Fürsorge du dir und den Menschen schenkst, die du liebst, desto mehr Fülle entsteht.","Sich selbst vernachlässigen oder sich zu sehr auf andere stützen. Deine Kreativität und deine Freude sind vielleicht ein wenig blockiert.","In der Liebe eine warme, nährende Zeit; die Beziehung wächst und wird tiefer.","Bei der Arbeit glänzen kreative Projekte; die Mühe trägt Früchte.","Beim Geld eine angenehme Zeit; auch die Ausgaben für Komfort können steigen.",1],
["Ordnung, Autorität, Stabilität","Starrheit, zu viel Kontrolle, Streit mit Autoritäten","Eine Zeit für Struktur, Disziplin und Verantwortung, für ein festes Fundament. Wenn du entschlossen und mit Plan handelst, hältst du die Zügel in der Hand.","Zu viel Kontrolle, Sturheit oder Reibung mit Autoritäten. Die Regeln engen dich vielleicht eher ein, als dass sie dich schützen.","In der Liebe Vertrauen und Verbindlichkeit; achte nur darauf, nicht kontrollierend oder distanziert zu wirken.","Bei der Arbeit stehen Führung und Ordnung im Vordergrund; das Verhältnis zu Vorgesetzten ist gut, und es ist eine ideale Zeit zum Planen.","Beim Geld diszipliniertes Haushalten und langfristige Sicherheit.",1],
["Tradition, Anleitung, Glaube","in alten Mustern feststecken, Rebellion, Dogma","Der bekannte, erprobte Weg funktioniert: Tradition, Institutionen und Menschen, die dich anleiten. Es gibt etwas Wichtiges, das du von jemandem lernen wirst.","In alten Mustern feststecken oder gegen jede Regel ankämpfen. Die Wahrheit eines anderen Menschen muss nicht deine sein.","In der Liebe ernste Absichten, Verbindlichkeit und traditionelle Schritte: die Beziehung offiziell machen oder die Familie kennenlernen.","Bei der Arbeit helfen bewährte Strukturen, Weiterbildung und der Rat erfahrener Menschen wirklich weiter.","Beim Geld nimm die vertrauten, sicheren Wege; halte dich vorerst von ungeprüften Neuheiten fern.",1],
["Liebe, Harmonie, eine Wahl des Herzens","Disharmonie, Unentschlossenheit, widersprüchliche Werte","Eine tiefe Verbindung oder eine Entscheidung, die aus dem Herzen getroffen werden will. Wenn du wählst, was zu deinen Werten passt, wird deine Beziehung stärker.","Ein Tauziehen zwischen Herz und Kopf; Unentschlossenheit. Vielleicht weichst du einer Entscheidung aus.","In der Liebe eine der stärksten Karten: gegenseitige Anziehung, Harmonie und eine wichtige Entscheidung über die Beziehung.","Bei der Arbeit Partnerschaft und Zusammenarbeit; eine Zeit, die Arbeit zu wählen, die zu deinen Werten passt.","Beim Geld eine Entscheidung zwischen zwei Möglichkeiten; gemeinsame Entscheidungen zählen.",1],
["Sieg, Entschlossenheit, Fortschritt","Richtungslosigkeit, Kontrollverlust, Hindernisse","Eine Karte, die Hindernisse mit Willen und Fokus überwindet: Der Sieg kommt durch Entschlossenheit. Halte gegensätzliche Kräfte im Gleichgewicht, dann kommst du schnell voran.","Die Richtung ist verloren, oder die Kontrolle entgleitet. Du wirst in viele Richtungen zugleich gezogen; leg zuerst deinen Kurs fest.","In der Liebe wird ein entschlossener Schritt gemacht; wichtig ist auch, wer die Richtung bestimmt.","Bei der Arbeit eine Zeit schneller Fortschritte, in der du der Konkurrenz voraus bist.","Beim Geld Gewinne durch entschlossenes Handeln; mit Disziplin ist das Ziel erreichbar.",1],
["innere Stärke, Geduld, Mitgefühl","Selbstzweifel, Wut, Erschöpfung","Wahre Stärke liegt in der Sanftheit: Eine schwierige Lage lässt sich mit Geduld und Mitgefühl meistern. Dein Mut kommt von innen.","Viel Selbstzweifel oder eine Wut, die sich schwer zügeln lässt. Finde deine innere Stärke wieder; sie ist immer noch da.","In der Liebe wird eine Bindung durch Geduld und Freundlichkeit stärker; Leidenschaft und Verständnis gehen zusammen.","Bei der Arbeit lässt sich eine schwierige Lage mit Ruhe und Beharrlichkeit meistern.","Beim Geld Geduld und Beständigkeit; es gibt keinen Grund zur Eile.",1],
["Rückzug nach innen, Suche, Weisheit","zu viel Alleinsein, Abkapselung, fehlende Verbindung","Eine Zeit, einen Schritt zurückzutreten und auf dich selbst zu hören: Die Antworten liegen in der Stille. Die Zeit, die du allein verbringst, zeigt dir den Weg.","Ein zu starker Rückzug, bei dem der Kontakt zu Menschen verloren geht. Ab einem gewissen Punkt nährt das Alleinsein nicht mehr.","In der Liebe ein wenig Abstand oder das Bedürfnis nach Zeit für dich; keine Eile, eine Zeit, sich selbst kennenzulernen.","Bei der Arbeit stehen Recherche, Spezialisierung und eigenständiges Arbeiten im Vordergrund; Tiefe zählt mehr als Sichtbarkeit.","Beim Geld sei sparsam und vorsichtig; für große Schritte ist es noch früh.",0],
["Zyklen, Glück, Wendepunkt","Rückschläge, Widerstand gegen Wandel, ein Kreislauf, der sich wiederholt","Das Rad dreht sich: eine unerwartete Veränderung, ein glücklicher Wendepunkt. Geh mit dem Fluss, dann ergreifst du die Gelegenheit.","Ein Rückschlag, den niemand in der Hand hat, oder ein Fehler, der sich wiederholt. Je mehr man sich gegen Veränderung stemmt, desto schwerer wird es.","In der Liebe hat das Schicksal die Hand im Spiel: eine unerwartete Begegnung oder ein neues Kapitel in der Beziehung.","Bei der Arbeit öffnet sich eine Tür des Glücks; sei bereit für Veränderung.","Beim Geld ein Auf und Ab; eine glückliche Phase – sorge dafür, dass sie anhält.",1],
["Gleichgewicht, Fairness, Folgen","Ungerechtigkeit, Ungleichgewicht, Verantwortung abschieben","Was man sät, das erntet man: Ehrlichkeit und Ausgewogenheit führen zum richtigen Ergebnis. Eine klare Karte für Vereinbarungen und Entscheidungen.","Ein Gefühl von Ungerechtigkeit oder ein Anteil, der nicht gesehen wird. Ein Gleichgewicht ist gestört; es wiederherzustellen, liegt in deiner Hand.","In der Liebe zählen Gleichberechtigung und Ehrlichkeit; schau, ob Geben und Nehmen im Gleichgewicht sind.","Bei der Arbeit Verträge, Behördliches und eine faire Bewertung; man bekommt, was man verdient.","Beim Geld halte das Gleichgewicht; Schulden, Kredite und Vereinbarungen sollen fair bleiben.",0],
["Warten, Hingabe, neue Sichtweise","vergebliches Warten, Opfer ohne Gegenleistung, Stillstand","Eine Zeit, innezuhalten, zu warten und die Dinge aus einem anderen Blickwinkel zu sehen. Wenn du aufhörst zu drängen, zeigt sich die Lösung von selbst.","Ein Warten, das nirgendwohin führt, oder ein Opfer, das nicht erwidert wird. Jetzt ist es Zeit, zu entscheiden.","In der Liebe ist etwas in der Schwebe; keine Eile, ein Wechsel der Perspektive hilft.","Bei der Arbeit Verzögerungen und Warten; betrachte das Projekt aus einem anderen Blickwinkel.","Beim Geld zahlt sich Warten aus; das ist nicht der Moment für einen großen Schritt.",0],
["Abschluss, Verwandlung, neues Kapitel","Widerstand gegen Wandel, nicht loslassen, Stillstand","Ein Kapitel schließt sich und macht Platz für das nächste; diese Karte bedeutet Verwandlung, nicht das Ende des Lebens. Würdige, was zu Ende geht, und mach Platz für die neue Seite.","Ein Festhalten an etwas, das enden muss, ein Widerstand gegen Veränderung. Was du nicht loslassen kannst, hält dich zurück.","In der Liebe eine tiefe Veränderung: Entweder endet eine Beziehung, oder die bestehende tritt in eine ganz neue Phase.","Bei der Arbeit endet eine Phase, und eine neue beginnt; Zeit, alte Methoden loszulassen.","Beim Geld endet die alte Ordnung; der Weg zu einer neuen Einkommensquelle beginnt.",0],
["Maß, Harmonie, Geduld","Übermaß, Ungleichgewicht, Ungeduld","Eine Zeit, den Mittelweg zu finden und die Dinge geduldig miteinander zu verbinden. Wenn Gegensätze in Harmonie zusammenkommen, folgt Heilung.","Zu viel auf der einen Seite, zu wenig auf der anderen; das Gleichgewicht ist verrutscht. Ungeduld verdirbt die Dinge.","In der Liebe Harmonie und Ruhe; zwei Menschen finden in einen gemeinsamen Schritt, langsam, aber sicher.","Bei der Arbeit ein ausgewogenes Tempo und Zusammenarbeit; geh in maßvollen Schritten voran.","Beim Geld gib maßvoll aus; meide jedes Übermaß.",1],
["Abhängigkeit, Leidenschaft, Einschränkung","Befreiung, Ketten sprengen, Bewusstwerdung","Eine Gewohnheit, eine Leidenschaft oder eine Beziehung, die bindet. Die Ketten sind lockerer, als sie scheinen; sie zu bemerken, ist der erste Schritt.","Eine Befreiung von etwas, das dich ausgelaugt hat. Die Freiheit beginnt.","In der Liebe starke Leidenschaft und Anziehung; lass dich nicht in Eifersucht oder Abhängigkeit hineinziehen.","Bei der Arbeit gibt es vielleicht eine Lage, die Energie raubt, oder eine Stelle, die man nur des Geldes wegen behält.","Beim Geld überprüfe Ausgaben und Schulden; nicht das Geld soll bestimmen.",-1],
["plötzliche Veränderung, Umbruch, Wahrheit kommt ans Licht","aufgeschobene Veränderung, Angst, knapp davongekommen","Etwas gerät ins Wanken, ja. Doch was fällt, ist ein Bau, der dich ohnehin nicht mehr getragen hat. Wenn sich der Staub legt, siehst du klarer, was echt ist, und der Weg öffnet sich.","Eine unvermeidliche Veränderung wird aufgeschoben, oder du kommst mit einem kleinen Schrecken davon. Wovor du Angst hast, hat dich vielleicht ohnehin nicht getragen.","In der Liebe ein plötzlicher Bruch oder eine Wahrheit, die ans Licht kommt; nach der Erschütterung kommt Klarheit.","Bei der Arbeit können unerwartete Veränderungen kommen; Pläne nehmen eine neue Form an.","Beim Geld kann eine unerwartete Ausgabe auftauchen; leg ein wenig zur Seite.",-1],
["Hoffnung, Inspiration, Heilung","Hoffnungslosigkeit, verlorener Glaube, Getrenntsein","Nach dem Sturm kommt die Hoffnung: Der Zukunft kannst du mit Vertrauen begegnen. Inspiration und heilende Kraft sind stark.","Ein Gefühl, als wären die Hoffnung oder der Glaube an dich selbst verloren. Das Licht ist noch da; nur fällt es dir gerade schwer, es zu sehen.","In der Liebe Hoffnung und Aufrichtigkeit; alte Wunden heilen.","Bei der Arbeit ist die Inspiration groß; langfristige Ziele verdienen Vertrauen.","Beim Geld eine langsame, aber hoffnungsvolle Erholung.",1],
["Unsicherheit, Illusion, Sorge","Nebel lichtet sich, Geheimnis wird enthüllt, Ängste lassen nach","Nicht alles ist, wie es scheint; eine Zeit der Unsicherheit und der Sorge. Vertrau deiner Intuition, aber entscheide nicht, bevor du dir sicher bist.","Der Nebel lichtet sich: Etwas Verborgenes kommt heraus, und die Ängste lassen nach. Die Klarheit kommt nach und nach.","In der Liebe gemischte Signale; vielleicht gibt es Unausgesprochenes oder verborgene Gefühle.","Bei der Arbeit fehlen Informationen; prüfe vor Verträgen und Entscheidungen alles zweimal.","Beim Geld ist nicht alles klar; fall nicht auf verlockende, aber zweifelhafte Angebote herein.",0],
["Freude, Erfolg, Klarheit","vorüberziehende Wolken, verspäteter Erfolg, zu viel Optimismus","Die positivste Karte im Tarot: Erfolg, Freude und Klarheit. Du weißt, was du willst, und das Licht ist auf dich gerichtet.","Der Erfolg kommt ein wenig später, oder die Freude versteckt sich hinter vorüberziehenden Wolken. Trotzdem ist die Richtung insgesamt gut.","In der Liebe Glück, Wärme und offen gezeigte Zuneigung; sehr positiv für eine Beziehung.","Bei der Arbeit Erfolg, Anerkennung und Sichtbarkeit.","Beim Geld Fülle und Erfolg; die Mühe wird belohnt.",1],
["Erwachen, Berufung, zweite Chance","harte Selbstkritik, den Ruf überhören, Aufschieben","Ein Erwachen und ein Ruf: eine Zeit, auf die Vergangenheit zurückzublicken und in ein neues Leben zu treten. Eine zweite Chance steht vor der Tür.","Zu hart über sich selbst urteilen oder einen Ruf von innen überhören. Eine Entscheidung wird immer wieder aufgeschoben.","In der Liebe sind ein Mensch aus der Vergangenheit oder eine zweite Chance möglich; alte Themen werden noch einmal besprochen.","Bei der Arbeit eine wichtige Entscheidung und eine neue Berufung im Beruf.","Beim Geld zeigen sich die Folgen früherer Entscheidungen; eine Zeit, neu zu bewerten.",1],
["Vollendung, Ganzheit, Erfolg","Unerledigtes, Verzögerung, ein noch offener Kreis","Ein Kreis schließt sich erfolgreich: Ganzheit, Feier und Ankommen am Ziel. Du bist bereit für eine neue, größere Reise.","Etwas hat sich noch nicht ganz geschlossen; der letzte Schritt fällt schwer. Um es zu vollenden, braucht es noch ein wenig Mühe.","In der Liebe Vollständigkeit und Harmonie; die Beziehung erreicht eine wichtige Etappe.","Bei der Arbeit wird ein Projekt abgeschlossen; Chancen können auch aus der Ferne kommen.","Beim Geld wird das Ziel erreicht.",1]];
const RANKN=["Ass","Zwei","Drei","Vier","Fünf","Sechs","Sieben","Acht","Neun","Zehn","Bube","Ritter","Königin","König"];
const SUITS=[
{key:"kupa",name:"Kelche",plural:"Kelche",el:"Wasser",cards:[
["neue Gefühle, Liebe, ein Herz, das sich öffnet","zurückgehaltene Gefühle, Leere, ein Herz, das sich verschließt","Das Herz öffnet sich für ein neues Gefühl: Liebe, Zärtlichkeit und ein emotionaler Anfang. Deine Gefühle sind bereit, überzufließen.","Zurückgehaltene Gefühle oder eine innere Leere. Dein Herz zu öffnen, fällt dir gerade schwer.","In der Liebe ein schöner Anfang: eine neue Beziehung oder Gefühle, die wieder frisch werden.","Bei der Arbeit kreative Inspiration und eine Gelegenheit, Freude zu haben.","Beim Geld eine Summe, die das Herz erleichtert; lass dich nicht zu Gefühlskäufen hinreißen.",1],
["Gegenseitigkeit, Verbindung, Anziehung","ungleiche Beziehung, Entfremdung, Missverständnis","Gegenseitige Anziehung und Gleichgewicht zwischen zwei Menschen: Eine starke Verbindung entsteht. Sehr gut für Partnerschaften und für eine Einigung.","Das Gleichgewicht in der Beziehung ist verrutscht; eine Seite gibt mehr. Wenn die Verständigung stockt, wird die Verbindung schwächer.","In der Liebe gegenseitige Zuneigung; die Gefühle gehen in beide Richtungen.","Bei der Arbeit steht eine starke Partnerschaft oder eine gute Zusammenarbeit vor der Tür.","Beim Geld Partnerschaft und faires Teilen.",1],
["Feier, Freundschaft, geteilte Freude","Übertreibung, Klatsch, Dritte mischen sich ein","Mit Freunden feiern, zusammenkommen, Freude teilen. Dein Umfeld ist da, um dich zu unterstützen.","Der Spaß geht vielleicht zu weit, und Klatsch kann sich verbreiten. Es könnte Missverständnisse um dich herum geben; nimm nicht alles Gesagte zu schwer.","In der Liebe fröhliche Treffen; lass niemanden zwischen euch kommen.","Bei der Arbeit gibt es im Team etwas zu feiern.","Beim Geld können die Ausgaben fürs Vergnügen steigen; Chancen kommen vielleicht auch über Freunde.",1],
["Unzufriedenheit, Gleichgültigkeit, Rückzug","Bewusstwerdung, neues Interesse, ins Handeln kommen","So viel Langeweile oder Rückzug, dass die gebotenen Chancen übersehen werden. Nimm dir einen Moment und überlege, was wirklich fehlt.","Ein Weg aus dem Trott: Ein neues Interesse regt sich. Du siehst die Gelegenheiten wieder.","In der Liebe Langeweile oder Gleichgültigkeit; übersieh nicht die Liebe, die dir angeboten wird.","Bei der Arbeit ist die Begeisterung gering; doch vielleicht gibt es ein Angebot, das übersehen wurde.","Beim Geld eine ruhige Zeit; schau dich genau um, damit keine Chance vorbeigeht.",0],
["Verlust, Bedauern, Enttäuschung","Annehmen, Heilung, nach vorn schauen","Der Blick auf das, was verloren ging, und Enttäuschung. Doch hinter dir stehen noch Kelche; nicht alles ist verloren.","Das Ende der Trauer: annehmen und wieder nach vorn schauen. Die Heilung beginnt.","In der Liebe Kränkung, Trennungsschmerz oder Reue; bleib nicht in der Vergangenheit stecken.","Bei der Arbeit eine Enttäuschung; doch es gibt eine Lehre daraus, und der Weg geht weiter.","Beim Geld ist ein kleiner Rückgang möglich; konzentrier dich auf das, was bleibt.",-1],
["Nostalgie, Unschuld, alte Freundschaften","in der Vergangenheit feststecken, nicht loslassen, erwachsen werden","Süße Erinnerungen an früher, ein vertrauter Mensch von damals oder eine Wärme, die bis in die Kindheit zurückreicht. Reine, aufrichtige Gefühle.","Zu fest an der Vergangenheit hängen. Um heute zu leben, musst du das Alte loslassen.","In der Liebe taucht vielleicht eine alte Flamme oder ein vertrautes Gesicht von früher wieder auf; eine unschuldige, zarte Verbindung.","Bei der Arbeit erweisen sich alte Kontakte und frühere Erfahrungen als nützlich.","Beim Geld kleine Geschenke, Unterstützung aus der Familie oder eine alte Schuld, die endlich beglichen wird.",1],
["Möglichkeiten, Träume, Illusion","Klarheit, realistische Entscheidung, Fokus","Viele Möglichkeiten liegen auf dem Tisch, aber nicht alle sind echt. Du musst Träume von der Wirklichkeit unterscheiden.","Der Nebel lichtet sich: Du bist bereit für eine realistische Wahl. Klarheit kommt.","In der Liebe lass dich nicht von Tagträumen mitreißen; sieh die andere Person, wie sie ist.","Bei der Arbeit viele Möglichkeiten, aber wenig Fokus; wähle die realistische.","Beim Geld fall nicht auf eingebildete Gewinne oder verlockende, aber vage Angebote herein.",0],
["Aufbruch, Suche, Zurücklassen","aus Angst bleiben, Unentschlossenheit, Umkehr","Zurücklassen, was nicht mehr erfüllt, um nach etwas Sinnvollerem zu suchen. Ein schwerer Weg, aber ein notwendiger.","Nicht loslassen können, was gehen sollte, oder aus Angst bleiben. Vielleicht willst du dem Alten noch eine Chance geben.","In der Liebe emotionale Distanz oder der Wunsch, eine Beziehung zu verlassen, die nicht erfüllt.","Bei der Arbeit gibt es vielleicht den Wunsch, eine Stelle zu verlassen, die keinen Sinn mehr hat.","Beim Geld eine Zeit, das Alte loszulassen und eine neue Richtung zu suchen.",-1],
["Wünsche, Zufriedenheit, Glück","Unzufriedenheit, Selbstgefälligkeit, ein Wunsch, der anders kommt als erwartet","Die Karte der Wünsche: Was du dir gewünscht hast, geht in Erfüllung. Zufriedenheit, Genuss und Freude an dir selbst.","Von außen sieht vielleicht alles gut aus, doch innen herrscht Unzufriedenheit. Wünsche kommen vielleicht anders, als du erwartest.","In der Liebe Glück und emotionale Erfüllung; ein Wunsch geht in Erfüllung.","Bei der Arbeit erreichte Ziele und echte Zufriedenheit.","Beim Geld eine angenehme, reiche Zeit.",1],
["Familienglück, Harmonie, Frieden","Spannung zu Hause, Entfremdung, gestörte Harmonie","Dauerhafter Frieden, Harmonie und Glück in Familie und Beziehungen. Die Karte der emotionalen Erfüllung.","Zu Hause gibt es vielleicht Spannungen, oder das erhoffte glückliche Bild fügt sich nicht zusammen. Eure Werte passen vielleicht nicht zueinander.","In der Liebe langfristiges Glück, eine gemeinsame Zukunft und der Traum von einer Familie.","Bei der Arbeit ein harmonisches Team und eine gute Balance zwischen Arbeit und Leben.","Beim Geld Sicherheit und Frieden für die Familie.",1],
["gefühlvolle Nachricht, Feingefühl, Kreativität","Verletzlichkeit, unreife Gefühle, Tagträumerei","Eine gefühlvolle Nachricht, eine süße Überraschung oder eine kreative Idee. Hör auf dein inneres Kind.","Emotionale Zerbrechlichkeit oder kindliche Reaktionen. Verlier dich nicht in Tagträumen.","In der Liebe eine süße Nachricht, ein Flirt oder eine romantische Überraschung.","Bei der Arbeit eine kreative Idee oder das Angebot eines Neuanfangs.","Beim Geld kleine, aber erfreuliche Neuigkeiten.",1],
["Romantik, ein Angebot, dem Herzen folgen","leere Versprechen, wechselhafte Gefühle, emotionale Spiele","Ein romantisches Angebot oder eine Nachricht voller Gefühl. Eine sanfte Energie, die dem Herzen folgt.","Unrealistische Versprechen oder Gefühle, die kommen und gehen. Den Worten folgen keine Taten.","In der Liebe ein romantisches Angebot, ein Werben und eine emotionale Öffnung.","Bei der Arbeit ein verlockendes Angebot; prüfe aber die Einzelheiten.","Beim Geld entscheide nicht nur nach Gefühl; wäge Angebote realistisch ab.",1],
["Mitgefühl, Intuition, emotionale Reife","Überempfindlichkeit, emotionale Erschöpfung, fehlende Grenzen","Eine mitfühlende, intuitive und emotional reife Energie. Andere zu verstehen und zu unterstützen, ist deine Stärke.","Zu viel von den Gefühlen anderer aufnehmen und sich selbst vernachlässigen. Du brauchst emotionale Grenzen.","In der Liebe tiefes Mitgefühl und Verständnis; ein Mensch an deiner Seite, der dich emotional trägt.","Bei der Arbeit Führung mit Einfühlung und Intuition; beratende und fürsorgliche Berufe.","Beim Geld kannst du deiner Intuition trauen; lass dich nicht zu Gefühlskäufen hinreißen.",1],
["emotionales Gleichgewicht, Reife, Diplomatie","Gefühle verdrängen, Kälte, Manipulation","Eine ruhige, reife Energie, die Gefühle in der Hand hat. Selbst in schweren Momenten kannst du ausgeglichen bleiben.","Ein Wegdrücken von Gefühlen oder ein Lenken anderer über Emotionen. Reaktionen können kalt oder widersprüchlich sein.","In der Liebe ein reifer, verlässlicher und emotional ausgeglichener Mensch an deiner Seite.","Bei der Arbeit Diplomatie, Vermittlung und ruhige Führung.","Beim Geld ein ausgeglichener, ruhiger Umgang.",1]]},
{key:"asa",name:"Stäbe",plural:"Stäbe",el:"Feuer",cards:[
["Inspiration, neues Vorhaben, Leidenschaft","Verzögerung, wenig Motivation, schwindende Begeisterung","Der Funke einer neuen Idee, einer Leidenschaft oder eines Vorhabens. Die Energie ist hoch; Zeit zu handeln.","Viel Begeisterung, aber keine Richtung, oder ein Anfang, der sich immer wieder verzögert. Du musst deine Motivation wiederfinden.","In der Liebe ein neuer Funke und eine starke Anziehung.","Bei der Arbeit ein kraftvoller Start für ein neues Projekt oder Vorhaben.","Beim Geld eine neue Einkommensquelle oder die Chance, etwas zu beginnen.",1],
["Planung, Weitblick, Entscheidung","Unentschlossenheit, kein klarer Plan, Angst vor dem Unbekannten","Eine Zeit, die Zukunft zu planen und dich der Welt zu öffnen. Die Kraft liegt in deinen Händen; entscheide, welchen Weg du gehst.","Ein unfertiger Plan oder Angst vor dem Unbekannten. Bleib nicht in deiner Komfortzone stecken.","In der Liebe Pläne für die Zukunft; vielleicht ist eine Wahl zwischen Beziehung und persönlichen Zielen nötig.","Bei der Arbeit rücken langfristige Pläne und neue Bereiche in den Vordergrund.","Beim Geld eine Zeit, einen Plan für die Zukunft zu machen.",1],
["Wachstum, Fortschritt, Chancen aus der Ferne","Verzögerung, Hindernisse, das erwartete Ergebnis bleibt aus","Die gemachten Schritte tragen erste Früchte; der Horizont weitet sich. Chancen kommen vielleicht von weit her.","Verzögerte Pläne oder ein Ergebnis, das ausbleibt. Sei geduldig und sieh dir deinen Plan noch einmal an.","In der Liebe eine Fernbeziehung oder ein gemeinsamer Blick in die Zukunft; die Beziehung wächst.","Bei der Arbeit Wachstum; Kontakte nach außen und ferne Orte gewinnen an Bedeutung.","Beim Geld kommen die Früchte der Mühe allmählich an.",1],
["Feier, Zuhause, Stabilität","Übergangszeit, Spannung zu Hause, verschobene Feier","Ein Fest, ein Zuhause und Frieden: Eine stabile Etappe ist erreicht. Freude, geteilt mit Familie und Freunden.","Ein vorübergehendes Ungleichgewicht zu Hause oder im Umfeld. Die Feier wird vielleicht verschoben, aber das Fundament ist stabil.","In der Liebe ein gemeinsames Zuhause, eine Verlobung oder ein Fest.","Bei der Arbeit wird eine erfolgreiche Etappe abgeschlossen, und das Team feiert.","Beim Geld Stabilität und erfreuliche Ausgaben für das Zuhause.",1],
["Wettbewerb, Konflikt, Meinungsverschiedenheiten","Konflikte meiden, Kompromiss, innere Unruhe","Viel Rivalität, Streit und aufeinanderprallende Ideen. Die Spannung ist hoch, aber vielleicht ist es eigentlich eine Probe oder sogar ein Spiel.","Das Ende eines Konflikts oder ein Streit, dem man aus dem Weg geht. Innere Unruhe kann noch bleiben.","In der Liebe sind Streit und kleine Machtkämpfe möglich.","Bei der Arbeit Rivalität und Meinungsverschiedenheiten; verschaff dir Gehör.","Beim Geld ein umkämpftes Klima; Verdienen kostet Mühe.",-1],
["Sieg, Anerkennung, Erfolg","späte Anerkennung, Überheblichkeit, kurzlebiger Erfolg","Ein Sieg und öffentliche Anerkennung: Der Erfolg wird gesehen. Eine Zeit für Selbstvertrauen und dafür, nach vorn zu treten.","Die Anerkennung lässt auf sich warten, oder der Erfolg hält nicht an. Gib dem Stolz nicht nach.","In der Liebe eine Beziehung, auf die man stolz sein kann; auch das Umfeld sieht sie gern.","Bei der Arbeit stehen Beförderung, Auszeichnungen und Anerkennung an.","Beim Geld zahlt sich der Erfolg aus.",1],
["Verteidigung, Widerstand, Kampf","Überforderung, Aufgeben, Rückzug","Was erreicht wurde, muss verteidigt werden. Wenn du im Recht bist, weiche nicht zurück.","Unter Druck überfordert, kurz vor dem Aufgeben. Wähle, welche Kämpfe du führst.","In der Liebe die Beziehung oder die eigenen Grenzen verteidigen; vielleicht gibt es Druck von außen.","Bei der Arbeit behaupte dich gegen die Konkurrenz.","Beim Geld bleib standhaft, um das Verdiente zu schützen.",1],
["Tempo, Nachrichten, rasches Vorankommen","Verzögerung, Fehler aus Eile, Warten","Die Dinge nehmen Fahrt auf: Nachrichten, Reisen und schnelle Entwicklungen. Was lange erwartet wurde, kommt in Bewegung.","Viele Verzögerungen oder Fehler, die aus Eile entstehen. Werde ein wenig langsamer.","In der Liebe schnelle Entwicklungen, Nachrichten und ein plötzlich aufflammendes Interesse.","Bei der Arbeit schneller Fortschritt, Neuigkeiten und Geschäftsreisen.","Beim Geld bewegt sich viel und schnell; erwartete Zahlungen können eintreffen.",1],
["Ausdauer, Endspurt, Vorsicht","Erschöpfung, ständige Abwehr, Aufgeben","Müde, aber fast am Ziel: ein letzter Kraftakt. Frühere Erfahrungen haben dich vorsichtig gemacht.","Völlig ausgebrannt oder ständig in der Defensive. Ohne Pause weiterzumachen, ist schwer.","In der Liebe eine Vorsicht, die von alten Verletzungen übrig ist; Vertrauen fällt schwer.","Bei der Arbeit Ausdauer im Endspurt; gib nicht auf.","Beim Geld rückt das Ende einer schweren Zeit näher.",0],
["Last, Verantwortung, zu viel auf sich nehmen","Last ablegen, abgeben, Erschöpfung","Zu viel Verantwortung und eine schwere Last, alles allein getragen. Du bist nah am Ziel, aber lerne zu teilen.","Die Lasten ablegen oder an den Punkt kommen, an dem sie nicht mehr zu tragen sind. Teile die Arbeit.","In der Liebe das Gewicht der Beziehung allein tragen; die Verantwortung ist ungleich verteilt.","Bei der Arbeit eine zu große Arbeitslast; gib einige Aufgaben ab.","Beim Geld können Verpflichtungen und Schulden schwer wiegen.",-1],
["Begeisterung, Entdeckung, Neuigkeiten","zerstreuter Fokus, Ungeduld, schwindende Begeisterung","Aufregende Neuigkeiten, eine neue Neugier oder Lust auf Entdeckungen. Eine mutige, neugierige Energie.","Eine Begeisterung, die schnell verfliegt, oder ein Schritt ohne Plan. Auch eine lästige Nachricht kann kommen.","In der Liebe eine flirtende Nachricht und ein aufregender Anfang.","Bei der Arbeit eine neue Idee oder eine Chance, etwas zu lernen.","Beim Geld eine kleine, aber aufregende Gelegenheit.",1],
["Leidenschaft, Abenteuer, Kühnheit","Übereilung, Unbeständigkeit, Wut","Eine leidenschaftliche, mutige Energie, die sich schnell bewegt. Abenteuer und Veränderung stehen vor der Tür.","Ohne nachzudenken losstürmen, eine Wut, die sich schwer zügeln lässt. Versuche, ruhig zu bleiben.","In der Liebe ein leidenschaftliches, aufregendes Interesse, das aber kurzlebig sein kann.","Bei der Arbeit schnelle Schritte; sei mutig, aber werde nicht ungeduldig.","Beim Geld mutige Entscheidungen; gib nicht überstürzt aus.",1],
["Selbstvertrauen, Wärme, Ausstrahlung","Eifersucht, erschüttertes Selbstvertrauen, forderndes Verhalten","Eine selbstbewusste, warme und charismatische Energie. Du wirkst auf Menschen und erweckst Dinge zum Leben.","Ein erschüttertes Selbstvertrauen oder Eifersucht. Deine Energie überrollt vielleicht andere.","In der Liebe eine anziehende, selbstbewusste und leidenschaftliche Energie.","Bei der Arbeit Führung, Unternehmungsgeist und Sichtbarkeit.","Beim Geld Gewinne, die aus dem Glauben an dich selbst kommen.",1],
["Vision, Führung, Unternehmungsgeist","Ungeduld, Herrschsucht, zu hohe Erwartungen","Die Energie einer visionären, mutigen und inspirierenden Führung. Denk groß und geh voran.","Zu viel Härte, Ungeduld und unrealistische Erwartungen. Schraube deine Erwartungen ein wenig herunter.","In der Liebe ein leidenschaftlicher, beschützender Mensch an deiner Seite, mit dem Geist einer Führungsperson.","Bei der Arbeit Unternehmungsgeist, Führung und große Projekte.","Beim Geld können mutige Vorhaben Gewinn bringen.",1]]},
{key:"kilic",name:"Schwerter",plural:"Schwerter",el:"Luft",cards:[
["Klarheit, Wahrheit, eine starke Idee","Verwirrung, falsche Entscheidung, scharfe Worte","Geistige Klarheit und eine Wahrheit, die ans Licht kommt. Mit einer starken Idee oder Entscheidung durchschneidest du den Nebel.","Viel Verwirrung oder eine verdrehte Wahrheit. Deine Worte sind scharf; wähle sie mit Bedacht.","In der Liebe bringt ein offenes, ehrliches Gespräch Klarheit.","Bei der Arbeit eine glänzende Idee, eine klare Entscheidung und ein frischer geistiger Neubeginn.","Beim Geld klare Rechnungen und vernünftige Entscheidungen.",1],
["Unentschlossenheit, Patt, Ausweichen","eine Entscheidung naht, Informationen kommen heraus, Überforderung","Zwischen zwei Möglichkeiten festgefahren, mit geschlossenen Augen. Wer der Entscheidung ausweicht, hält alles in der Starre.","Das Patt löst sich, oder du bist von zu vielen Informationen überwältigt. Jetzt ist es Zeit, zu entscheiden.","In der Liebe Zögern; Gefühle werden weggeschlossen, um sich den Dingen nicht stellen zu müssen.","Bei der Arbeit eine schwere Wahl; je länger sie aufgeschoben wird, desto festgefahrener wird alles.","Beim Geld fällt die Entscheidung schwer; schreib die Möglichkeiten auf und vergleiche sie.",0],
["Herzschmerz, Kummer, eine schmerzhafte Wahrheit","Heilung, Vergebung, der Schmerz lässt nach","Ein gebrochenes Herz und eine schmerzhafte Wahrheit. Die Wunde anzuerkennen, ist der erste Schritt zur Heilung.","Der Schmerz lässt nach: Heilung und Vergebung beginnen.","In der Liebe Kränkung oder Trennungsschmerz; vielleicht ist jemand dazwischengekommen.","Bei der Arbeit sind eine Enttäuschung oder harte Kritik möglich.","Beim Geld sind ein enttäuschender Rückgang oder eine unerwartete Ausgabe möglich.",-1],
["Ruhe, Erholung, Pause","Erschöpfung, Unruhe, keine Ruhe finden","Eine Zeit für Ruhe und Erholung: Eine Pause macht dich stärker. Stille heilt.","Eine Pause wäre nötig, aber sie kommt nicht; die Müdigkeit staut sich. Oder vielleicht ist es Zeit, aus der Pause zurückzukehren.","In der Liebe ein wenig Abstand und Ruhe; die Beziehung bekommt Raum zum Atmen.","Bei der Arbeit mach eine Pause, nimm dir frei oder überarbeite den Plan.","Beim Geld warte und überprüfe; Stillhalten ist vorerst besser.",0],
["Konflikt, leerer Sieg, verletzende Worte","Versöhnung, Reue, weitergehen","Was um des Sieges willen verloren geht: ein verletzender Streit und ein leerer Sieg. Recht zu haben, ist es nicht immer wert.","Nach dem Konflikt kommen Versöhnung oder Reue. Zeit, den Streit hinter dir zu lassen.","In der Liebe sind verletzende Streitereien und Machtkämpfe möglich.","Bei der Arbeit Rivalität, Klatsch oder unfaire Spiele.","Beim Geld achte auf unfairen Wettbewerb; behalte die Konten genau im Blick.",-1],
["Übergang, Aufbruch, ruhigere Gewässer","Vergangenheit lässt nicht los, verzögerter Übergang","Ein Übergang von einer schweren Zeit in ruhigere Gewässer. Eine Reise oder eine Veränderung bringt dir Erleichterung.","Der Übergang wird schwerer, oder das Gewicht der Vergangenheit lässt nicht los.","In der Liebe beruhigen sich die Dinge nach einer schweren Zeit; ein neues Kapitel.","Bei der Arbeit Veränderung, ein Umzug oder ein Wechsel in ein besseres Umfeld.","Beim Geld eine langsame, aber echte Erholung.",1],
["Strategie, Heimlichkeit, Verborgenes","Geständnis, Dinge kommen ans Licht, Gewissen","Verdeckte Züge; manches wird im Verborgenen gehalten. Nicht alles liegt offen; halte die Augen offen.","Versteckte Dinge kommen ans Licht, oder ein schlechtes Gewissen meldet sich. Eine Zeit für Ehrlichkeit.","In der Liebe sind Vertrauensprobleme oder Unausgesprochenes möglich.","Bei der Arbeit ist Strategie gefragt, aber bleib deinen Grundsätzen treu; vielleicht arbeitet jemand hinter den Kulissen.","Beim Geld achte auf versteckte Kosten und auf Angebote, die zu gut aussehen.",-1],
["Einschränkung, Hilflosigkeit, Selbstsabotage","Befreiung, neuer Blick, ein Ausweg","Ein Gefühl, gefangen zu sein, obwohl die Fesseln nicht so eng sind, wie sie scheinen. Die meisten Hindernisse liegen in deinem Kopf.","Raus aus dem Käfig im Kopf: Wege nach vorn zeigen sich.","In der Liebe das Gefühl, zurückgehalten zu werden, oder sich aus Angst nicht zu bewegen trauen.","Bei der Arbeit ein Gefühl der Hilflosigkeit; es gibt mehr Möglichkeiten, als es scheint.","Beim Geld ein Gefühl, festzustecken; such nach einer kreativen Lösung.",-1],
["Angst, Schlaflosigkeit, Sorgen","nachlassende Sorge, um Unterstützung bitten, Hoffnung","Nächtliche Sorgen: Ängste wachsen im Kopf ins Riesige. Wovor du Angst hast, ist im echten Leben meist kleiner als in deinen Gedanken.","Die Sorge lässt nach, oder du öffnest dich jemandem und bekommst Unterstützung.","In der Liebe Sorge und Grübeln; etwas beschäftigt den Kopf in der Nacht.","Bei der Arbeit Stress und Anspannung; geh die Dinge an, ohne sie aufzubauschen.","Beim Geld Sorgen; ein konkreter Plan bringt Erleichterung.",-1],
["Ende, Tiefpunkt, klarer Abschluss","Erholung, das Schlimmste ist vorbei","Etwas endet endgültig: der Tiefpunkt. Doch der dunkelste Moment ist vorbei; von hier aus geht es nur noch nach oben.","Das Schlimmste liegt hinter dir; langsam kommt die Erholung.","In der Liebe sind ein klares Ende oder eine tiefe Enttäuschung möglich.","Bei der Arbeit geht ein Projekt oder eine Stelle zu Ende; es entsteht Raum für ein neues Kapitel.","Beim Geld ist das der tiefste Punkt; von hier an kommt die Erholung.",-1],
["Neugier, Beobachtung, neue Idee","Klatsch, Sarkasmus, vorschnelle Worte","Ein neugieriger, aufmerksamer Geist, offen fürs Lernen. Nachrichten, Informationen oder Beobachtungen rücken in den Vordergrund.","Lass dich nicht in Klatsch oder sarkastische Bemerkungen verwickeln; denk nach, bevor du sprichst.","In der Liebe Neugier und Fragen; manchmal zu viel Analysieren.","Bei der Arbeit Recherche, Lernen und neue Ideen.","Beim Geld sammle Informationen und recherchiere; die Einzelheiten zählen.",0],
["Tempo, Entschlossenheit, Direktheit","Übereilung, Grobheit, Gedankenlosigkeit","Eine Energie, die schnell und entschlossen auf das Ziel zustürmt. Direkt und klar.","Angreifen, ohne nachzudenken, harte Worte. Eile bringt Fehler.","In der Liebe eine schnelle, direkte Art; übersieh nicht die Gefühle der anderen Person.","Bei der Arbeit schnelle Entscheidungen und mutige Schritte; aber überrenne niemanden.","Beim Geld schnelle Schritte; leg dein Geld nicht überstürzt fest.",0],
["Klarheit, Unabhängigkeit, offene Worte","Kälte, Härte, ein verschlossenes Herz","Eine klar denkende, unabhängige und ehrliche Energie. Du bringst deine Gefühle mit dem Verstand ins Gleichgewicht.","Eine zu harte oder kalte Art; alter Schmerz hat das Herz vielleicht verschlossen.","In der Liebe klare Grenzen und Unabhängigkeit; manchmal ein wenig distanziert.","Bei der Arbeit analytisches Denken, klare Kommunikation und Professionalität.","Beim Geld vernünftige, klare Entscheidungen.",0],
["Vernunft, Autorität, Fairness","Manipulation, Starrheit, Machtmissbrauch","Eine Autorität, die auf Logik, Fairness und Wissen beruht. Eine Zeit, mehr mit dem Kopf als mit dem Herzen zu entscheiden.","Eine Klugheit, die andere lenken will, oder eine Autorität, die starr und kalt geworden ist. Setze deine Macht fair ein.","In der Liebe ein vernünftiger, verlässlicher, aber emotional zurückhaltender Mensch an deiner Seite.","Bei der Arbeit fachkundiger Rat, Recht und strategische Führung.","Beim Geld triff logische, maßvolle Entscheidungen; frag bei Bedarf eine Fachperson.",1]]},
{key:"tilsim",name:"Münzen",plural:"Münzen",el:"Erde",cards:[
["Chance, Fülle, solider Start","verpasste Chance, schlechte Planung, Start ohne Fundament","Eine neue, solide Chance in der materiellen Welt: ein starker Start für Arbeit, Geld oder Körper.","Eine verpasste Chance oder ein unvollständiger Plan. Das Fundament des Anfangs ist vielleicht schwach.","In der Liebe ein solider, verlässlicher Anfang; echte Schritte werden gemacht.","Bei der Arbeit eine neue Stelle, ein Angebot oder eine konkrete Chance.","Beim Geld eine der positivsten Karten: neues Einkommen und Fülle.",1],
["Gleichgewicht, Anpassung, Aufgaben jonglieren","Ungleichgewicht, zerstreuter Fokus, Überlastung","Mehrere Aufgaben und Pflichten zugleich jonglieren. Flexibilität und Anpassungsfähigkeit rücken in den Vordergrund.","Das Gleichgewicht verrutscht: zu viel auf einmal. Setze Prioritäten.","In der Liebe die Beziehung mit anderen Verpflichtungen in Einklang bringen.","Bei der Arbeit vielseitige Aufgaben und Zeitmanagement.","Beim Geld halte Einnahmen und Ausgaben im Gleichgewicht; behalte den Geldfluss im Blick.",0],
["Teamarbeit, Handwerk, Anerkennung","Team im Missklang, nachlässige Arbeit, ungesehene Mühe","Gute Teamarbeit und Handwerkskunst: Mühe und Können werden anerkannt.","Ein Team im Missklang oder nachlässige Arbeit. Alle spielen eine andere Melodie.","In der Liebe gemeinsam etwas aufbauen; gemeinsame Projekte.","Bei der Arbeit Zusammenarbeit, Fachwissen und eine Mühe, die bemerkt wird.","Beim Geld ein Verdienst, der durch Mühe kommt.",1],
["Sparsamkeit, Kontrolle, Sicherheit","Geiz, nicht loslassen, unkontrollierte Ausgaben","Fest an dem halten, was da ist: Sicherheit und Sparen. Doch zu viel Kontrolle kann den Fluss stoppen.","Entweder zu viel Knauserigkeit oder die Kontrolle loslassen und zu viel ausgeben. Schau noch einmal, wie du Geld siehst.","In der Liebe Besitzdenken oder ein emotionales Sich-Verschließen.","Bei der Arbeit Stabilität, aber auch Widerstand gegen Veränderung.","Beim Geld Ersparnisse und Sicherheit; halte nur nicht zu fest.",0],
["Not, Entbehrung, sich ausgeschlossen fühlen","Erholung, Hilfe finden, das Ende der Not","Eine schwere Zeit, materiell oder emotional; das Gefühl, draußen in der Kälte zu stehen. Hilfe ist nah, aber du musst darum bitten.","Das Ende einer schweren Zeit: Erholung und Unterstützung finden.","In der Liebe Einsamkeit oder eine gemeinsam durchlebte Not.","Bei der Arbeit sind Sorgen um die Stelle oder schwierige Bedingungen möglich.","Beim Geld sind die Mittel knapp; zögere nicht, um Unterstützung zu bitten.",-1],
["Großzügigkeit, Teilen, Hilfe","ungleiches Geben, Schulden, Bedingungen","Das Gleichgewicht von Geben und Nehmen: Großzügigkeit, Hilfe und Teilen. Du bekommst Unterstützung oder gibst sie.","Was gegeben und was empfangen wird, ist aus dem Gleichgewicht; vielleicht gibt es eine Schuld oder Hilfe mit Bedingungen.","In der Liebe Großzügigkeit und gegenseitige Unterstützung; achte darauf, dass das Gleichgewicht stimmt.","Bei der Arbeit können Unterstützung, ein Bonus oder Hilfe kommen.","Beim Geld Hilfe, ein Geschenk oder faires Teilen; halte Kredite und Schulden klar.",1],
["Geduld, Investition, Bilanz ziehen","Ungeduld, vergebliche Mühe, schlechte Investition","Warten, bis die gesäte Saat aufgeht: Geduld und Weitblick. Halte kurz inne und sieh dir an, was du geschafft hast.","Eine Mühe, die sich nicht auszahlt, oder Ungeduld. Vielleicht musst du die Richtung ändern.","In der Liebe eine Beziehung, die sich mit der Zeit entfaltet und Geduld braucht.","Bei der Arbeit langfristige Mühe; Ergebnisse kommen langsam.","Beim Geld denk langfristig; nichts überstürzen.",0],
["Handwerk, Fleiß, Wachstum","Perfektionismus, Unlust, Mühe in die falsche Richtung","Echte Meisterschaft und Mühe: sich auf eine Fähigkeit konzentrieren und daran wachsen. Sorgfalt im Detail zahlt sich aus.","Zu viel Perfektionismus oder Unlust zu arbeiten. Deine Mühe geht vielleicht in die falsche Richtung.","In der Liebe Mühe und Sorgfalt investieren.","Bei der Arbeit Fleiß, Ausbildung und Spezialisierung.","Beim Geld ein Einkommen, das mit der Mühe wächst.",1],
["Unabhängigkeit, Fülle, Komfort","Angeberei, zu viel Ausgeben, finanzielle Abhängigkeit","Durch eigene Mühe erarbeitete Fülle und Unabhängigkeit. Komfort und Selbstständigkeit.","Zum Angeben Geld ausgeben, oder eine finanzielle Sicherheit, die von jemand anderem abhängt.","In der Liebe eine selbstständige, unabhängige und wählerische Haltung.","Bei der Arbeit Erfolg und die Früchte eigenständigen Arbeitens.","Beim Geld Fülle, Leichtigkeit und finanzielle Unabhängigkeit.",1],
["dauerhafter Wohlstand, Familie, Erbe","Geldsorgen in der Familie, wackeliges Fundament, Rückschläge","Dauerhafte Fülle, Familie und Sicherheit über Generationen. Eine Karte langfristigen Erfolgs.","In der Familie gibt es vielleicht Uneinigkeit über Geld, oder das materielle Fundament wackelt.","In der Liebe langfristige Bindung, Familiengründung und eine gemeinsame Zukunft.","Bei der Arbeit eine alteingesessene Institution, dauerhafter Erfolg oder ein Familienbetrieb.","Beim Geld dauerhafter Wohlstand, ein Erbe oder Besitz.",1],
["Lernen, Chance, Ziele","Aufschieben, Fokus verlieren, unrealistische Pläne","Eine neue Fähigkeit lernen oder die erste Nachricht von einer echten Chance. Ein ernsthafter, eifriger Anfang.","Die Dinge aufschieben oder sich nur schwer auf Ziele konzentrieren können.","In der Liebe ein langsames, aber aufrichtiges Interesse; ernste Absichten.","Bei der Arbeit Weiterbildung, ein Praktikum oder eine neue Stellenchance.","Beim Geld eine kleine, aber solide Chance; eine gute Zeit, mit dem Sparen anzufangen.",1],
["Stabilität, harte Arbeit, Verantwortung","Stillstand, zu viel Routine, Unlust","Langsamer, aber stetiger Fortschritt: eine verlässliche, fleißige und geduldige Energie.","Die Routine ist zu schwer geworden; Stillstand und Unlust.","In der Liebe eine verlässliche, treue, aber langsame Beziehung.","Bei der Arbeit beständige Arbeit und Verantwortung.","Beim Geld stetiges Sparen; regelmäßiges Wachstum statt eines plötzlichen Geldsegens.",1],
["Fülle, Praxissinn, Fürsorge","Vernachlässigung, Ungleichgewicht zwischen Arbeit und Zuhause, Materialismus","Eine praktische, großzügige und fürsorgliche Energie: Zuhause und Arbeit gut im Griff.","Sich selbst oder das Zuhause vernachlässigen; die Balance zwischen Arbeit und Zuhause stimmt nicht.","In der Liebe ein warmer, beruhigender und aufmerksamer Mensch an deiner Seite.","Bei der Arbeit praktisches Management und ein guter Umgang mit Ressourcen.","Beim Geld kluges Haushalten und Leichtigkeit.",1],
["Wohlstand, Erfolg, Verlässlichkeit","Gier, Sturheit, Statusbesessenheit","Materieller Erfolg, Verlässlichkeit und beständige Führung. Die Mühe verwandelt sich in Fülle.","Zu viel Fokus auf Geld oder Status, dazu Sturheit. Erinnere dich daran, was wirklich zählt.","In der Liebe ein beruhigender, großzügiger und beständiger Mensch an deiner Seite.","Bei der Arbeit geschäftlicher Erfolg und Führung.","Beim Geld sehr positiv: Fülle und eine solide Ordnung.",1]]}];
/* topic hint for a reversed card (tarot.js puts it first, then the first sentence of the reversed meaning) */
const REVT={maj:{ask:"In der Liebe ist die Energie dieser Karte blockiert; die Beziehung geht durch eine Phase nach innen.",is:"Bei der Arbeit kommt diese Energie verspätet oder läuft in die falsche Richtung; nichts überstürzen.",para:"Beim Geld ist die Kraft dieser Karte schwach; geh vorsichtig vor."},
 kupa:{ask:"In der Liebe werden Gefühle zurückgehalten, oder die Antwort bleibt schwach.",is:"Bei der Arbeit fehlen Motivation und Freude.",para:"Beim Geld entscheide nicht aus dem Gefühl heraus; du könntest es später bereuen."},
 asa:{ask:"In der Liebe sind Begeisterung und Anziehung verblasst oder fließen in die falsche Richtung.",is:"Bei der Arbeit ist die Energie zerstreut; Projekte verzögern sich.",para:"Beim Geld drohen überstürzte Entscheidungen und verstreute Ausgaben."},
 kilic:{ask:"In der Liebe stockt die Verständigung; Unausgesprochenes oder verletzende Worte stehen im Raum.",is:"Bei der Arbeit herrschen Verwirrung und Missverständnisse.",para:"Beim Geld ist ein Rechenfehler möglich; prüfe Entscheidungen zweimal."},
 tilsim:{ask:"In der Liebe können Vertrauen und Stabilität ein wenig wackeln.",is:"Bei der Arbeit lassen konkrete Ergebnisse auf sich warten.",para:"Beim Geld kann es eng werden; bring deine Ausgaben in Ordnung."}};

/* advice for each card (upright); no card names inside (tarot.js counts name repeats in the summary) */
const ADV_MAJ=["Denk nicht zu viel nach; mach einen kleinen, aber mutigen ersten Schritt und lerne den Rest unterwegs.","Zähl, was du hast: Talent, Kontakte, Zeit. Richte alles auf ein Ziel aus und fang heute an.","Nichts überstürzen; beobachte ein paar Tage, hör auf deine innere Stimme und warte, bevor du sprichst.","Sorge gut für dich; je mehr Zeit du dem schenkst, was dich nährt, desto mehr wächst alles um dich herum.","Mach einen Plan, setz klare Grenzen und steh zu deinem Wort.","Frag einen Menschen mit Erfahrung; diesmal ist der vertraute Weg der sicherste.","Triff die Wahl, bei der Herz und Werte in dieselbe Richtung zeigen; meide halbherzige Entscheidungen.","Leg deinen Kurs fest und schieb alles, was dich ablenkt, eine Weile beiseite.","Du kannst stark sein, ohne laut zu werden; komm mit Geduld und Freundlichkeit.","Gönn dir etwas Zeit allein; die Antwort findest du in der Stille, nicht im Trubel.","Wehr dich nicht gegen Veränderung; sei bereit, die Chance zu ergreifen, wenn sich das Rad dreht.","Sei ehrlich und halte die Rechnung klar; wenn du fair handelst, ist auch das Ergebnis fair.","Hör auf zu drängen, warte und betrachte die Sache aus einem ganz anderen Blickwinkel.","Beende, was enden muss; eine neue Seite öffnet sich erst, wenn die alte geschlossen ist.","Finde den Mittelweg; meide Extreme und geh ohne Hast weiter.","Benenne, was dich bindet; in dem Moment, in dem du es siehst, lockert sich die Kette.","Schau nicht zurück auf das, was vergangen ist; konzentrier dich darauf, an seiner Stelle etwas Festeres aufzubauen.","Halte deine Hoffnung lebendig; geh heute einen kleinen Schritt auf deinen langfristigen Traum zu.","Entscheide nicht, bevor du sicher bist; sammle Informationen, bis sich der Nebel lichtet.","Zeig dich und teile deine Freude; gerade jetzt ist das Licht auf dich gerichtet.","Nimm die Lehren der Vergangenheit an und folge dem Ruf in dir.","Feiere, was du vollendet hast; setz dir dann ein neues, größeres Ziel."];
const ADV_SUIT={
 kupa:["Öffne dein Herz; zeig, was du fühlst, und sei es nur mit einer kleinen Geste.","Schaff mit der anderen Person eine gleichberechtigte, ehrliche Grundlage; die Beziehung soll von beiden Seiten genährt werden.","Triff dich mit den Menschen, die du liebst; geteilte Freude macht dich stärker.","Schau dir die Chancen vor dir noch einmal an; verpass nichts Gutes, nur weil dir langweilig ist.","Konzentrier dich auf das, was bleibt, nicht auf das, was gegangen ist; auch Trauer gehört zur Heilung.","Melde dich bei einer schönen Verbindung von früher; aber vergiss nicht, heute zu leben.","Schreib deine Träume auf und such die realistischen heraus.","Hab keine Angst, zu verlassen, was dich nicht mehr erfüllt; etwas Sinnvolleres wartet.","Sprich deinen Wunsch laut aus; zu wissen, was du willst, ist schon der halbe Weg.","Nimm dir Zeit für Familie und vertraute Menschen; dort wächst der Frieden am meisten.","Hör auf dein inneres Kind; drück deine Gefühle durch Spiel, Schreiben oder Kunst aus.","Mach einen romantischen Schritt, aber lass deinen Worten Taten folgen.","Während du andere verstehst, schütze auch deine eigenen Grenzen.","Lenke deine Gefühle, aber begrab sie nicht; bleib ruhig und sprich offen."],
 asa:["Fang an, solange die Idee noch heiß ist; wer den ersten Schritt aufschiebt, löscht den Funken.","Skizziere das große Bild und plane deinen ersten Zug.","Halte deinen Horizont weit; sei bereit für Chancen aus der Ferne.","Feiere die Etappe, die du erreicht hast; geteilte Freude stärkt Verbindungen.","Mach aus dem Streit einen freundschaftlichen Wettlauf; steck deine Energie ins Erschaffen, nicht ins Kämpfen.","Steh zu deinem Erfolg, aber bleib bescheiden.","Weiche nicht zurück, wo du im Recht bist; halte klar deine Linie.","Das Tempo ist auf deiner Seite; beantworte wartende Nachrichten und lass die Dinge fließen.","Du bist auf der Zielgeraden; halte noch ein wenig durch und gönn dir danach unbedingt Ruhe.","Teile deine Last; du musst nicht alles allein tragen.","Folge deiner Neugier; fang an, etwas Neues zu lernen.","Sei mutig, aber spring nicht ohne Nachdenken; lenke dein Tempo.","Vertrau dir und zeig dich; deine Wärme zieht Menschen an.","Teile deine Vision und inspiriere andere; geh voran."],
 kilic:["Sag die Wahrheit offen; Klarheit macht alles leichter.","Öffne die Augen und entscheide; Aufschieben zieht den Knoten nur fester.","Übergeh deinen Schmerz nicht; nimm ihn an, teile ihn und gib der Heilung Zeit.","Mach eine Pause; auch Ausruhen ist ein Handeln.","Willst du recht haben oder Frieden? Tritt aus dem verletzenden Streit heraus.","Wähle den Weg aus der schweren Zeit; steuere ruhigere Gewässer an.","Du musst nicht jede Karte zeigen, aber gib deine Ehrlichkeit nicht auf.","Erkenne, dass dich deine eigenen Gedanken binden; durchbrich den Kreis mit einem kleinen Schritt.","Schreib deine Sorgen auf und teile sie mit jemandem; Ängste, die im Dunkeln wachsen, schrumpfen im Licht.","Nimm an, dass vorbei ist, was vorbei ist; nach dem Tiefpunkt geht es nur noch nach oben.","Stell Fragen und grab tiefer; aber gib nicht gleich weiter, was du hörst.","Sei schnell und klar, aber überrenne niemanden.","Sprich offen und setz deine Grenzen; Klarheit, verbunden mit Freundlichkeit, ist stark.","Entscheide mit Logik und hol dir bei Bedarf den Rat einer Fachperson."],
 tilsim:["Mach einen konkreten Schritt; ein kleiner Anfang ist der erste Stein eines soliden Fundaments.","Ordne deine Prioritäten; versuch nicht, alles auf einmal zu tragen.","Arbeite mit anderen zusammen; bring dein Können ins Team ein.","Schütze deine Sicherheit, aber lass das Geld auch fließen.","Zögere nicht, um Hilfe zu bitten; schwere Zeiten werden leichter, wenn man sie teilt.","Halte Geben und Nehmen im Gleichgewicht.","Sei geduldig; der Samen wächst unter der Erde.","Investiere Zeit in dein Können; werde jeden Tag ein bisschen besser.","Genieß die Früchte deiner eigenen Mühe; schütze deine Unabhängigkeit.","Denk langfristig; schenk deine Fürsorge der Familie und dem, was bleibt.","Fang an, etwas Neues zu lernen, oder beginne, ein wenig zur Seite zu legen.","Geh langsam, aber sicher voran; Beständigkeit zahlt sich aus.","Kümmere dich um Arbeit und Zuhause; finde praktische Lösungen.","Verwalte deine Mittel klug und sei großzügig."]};
const REVADV={maj:"Die Karte ist umgekehrt erschienen; ihre Energie ist blockiert oder fließt in die falsche Richtung. Erkenne zuerst, was dich zurückhält.",kupa:"Begrab deine Gefühle nicht; sei ehrlich mit dir und mit der anderen Person.",asa:"Sammle deine Energie; bündle verstreute Begeisterung auf ein einziges Ziel.",kilic:"Bring den Lärm in deinem Kopf zur Ruhe; denk noch einmal nach, bevor du ein endgültiges Urteil fällst.",tilsim:"Überprüfe deine konkreten Schritte und dein Budget; bau nicht größer, bevor das Fundament steht."};
/* opening sentences by the role of the position: {C} card, {K} keywords, {P} position.
   ROLE is looked up by the DISPLAYED position name (tarot.js: T.ROLE[c.pos[0]]), so it keeps the Turkish keys (same skeleton as tarot_tr.js) and adds the German (and English) position names below.
   "Thema des Monats" / "Thema des Jahres" must match ui_mod_de.js tarot.monthTheme / yearTheme.
   Templates say "die Karte {C}" (nominative and accusative are the same), so "Der Turm" or "Ass der Kelche" both read well; "umgekehrt" stands after a comma. */
const ROLE={"Günün kartı":"now","Cevap":"now","Durum":"now","Şu anki durum":"now","Şimdi":"now","Şimdiki durum":"now","Ayın teması":"theme","Yılın teması":"theme","Geçmiş":"past","Neden bitti":"root","Temel":"root","Gizli etkiler":"hidden","Umutlar ve korkular":"hidden","Gelecek":"future","Yakın gelecek":"future","Sonuç":"out","Olası sonuç":"out","A'nın sonucu":"out","B'nin sonucu":"out","Geri dönüş ihtimali":"out","Engel":"block","Tavsiye":"adv","Hazırlık":"adv","Sen":"self","Senin hislerin":"self","Şu anki enerjin":"self","Güçlü yanın":"self","O":"other","Onun sana bakışı":"other","Ne düşünüyor":"other","Ne hissediyor":"other","Ne yapmak istiyor":"other","Onun şimdiki hisleri":"other","Kimi çekiyorsun":"other","Aranızdaki bağ":"bond","Çevre":"env",
 "Karte des Tages":"now","Antwort":"now","Lage":"now","Aktuelle Lage":"now","Gegenwart":"now","Wo du jetzt stehst":"now","Thema des Monats":"theme","Thema des Jahres":"theme","Vergangenheit":"past","Warum es endete":"root","Grundlage":"root","Verborgene Einflüsse":"hidden","Hoffnungen und Ängste":"hidden","Zukunft":"future","Nahe Zukunft":"future","Ergebnis":"out","Mögliches Ergebnis":"out","Ergebnis von A":"out","Ergebnis von B":"out","Chance auf Rückkehr":"out","Hindernis":"block","Rat":"adv","Vorbereitung":"adv","Du":"self","Deine Gefühle":"self","Deine Energie jetzt":"self","Deine Stärke":"self","Die andere Person":"other","Wie du gesehen wirst":"other","Gedanken":"other","Gefühle":"other","Absicht":"other","Gefühle der Person":"other","Wen du anziehst":"other","Eure Verbindung":"bond","Umfeld":"env",
 /* English position names too (never shown in German; kept so the pack matches tarot_en.js key for key) */
 "Card of the day":"now","Answer":"now","Situation":"now","Current situation":"now","Present":"now","Where you are now":"now","Theme of the month":"theme","Theme of the year":"theme","Past":"past","Why it ended":"root","Foundation":"root","Hidden influences":"hidden","Hopes and fears":"hidden","Future":"future","Near future":"future","Outcome":"out","Likely outcome":"out","Outcome of A":"out","Outcome of B":"out","Chance of a return":"out","Obstacle":"block","Advice":"adv","Preparation":"adv","You":"self","Your feelings":"self","Your energy now":"self","Your strength":"self","Them":"other","Their view of you":"other","What they think":"other","What they feel":"other","What they want to do":"other","Their feelings now":"other","Who you attract":"other","The bond between you":"bond","Surroundings":"env"};
const ROLET={now:["Die Karte {C} beschreibt das Bild im Moment: {K}.","Im Moment zeigt das Bild die Karte {C}, umgekehrt: {K}."],theme:["Das Hauptthema dieser Zeit ist die Karte {C}: {K}.","Das Thema dieser Zeit ist die Karte {C}, umgekehrt: {K}. Mit dieser Energie Frieden zu schließen, ist die Lektion dieser Zeit."],
 past:["In der Vergangenheit liegt die Karte {C}. Was diese Sache bis heute trägt: {K}.","In der Vergangenheit liegt die Karte {C}, umgekehrt; Spuren davon sind noch zu spüren: {K}."],root:["An der verborgenen Wurzel liegt die Karte {C}: {K}.","An der Wurzel liegt die Karte {C}, umgekehrt: {K}. Vielleicht liegt hier der eigentliche Kern."],
 hidden:["Auf der unsichtbaren Seite steht die Karte {C}: {K}.","Auf der unsichtbaren Seite steht die Karte {C}, umgekehrt: {K}. Sie kann dich beeinflussen, ohne dass du es merkst."],future:["In der kommenden Zeit erwartet dich die Karte {C}: {K}.","Die nahe Zukunft zeigt die Karte {C}, umgekehrt: {K}. Wenn du vorbereitet bist, wird vieles leichter."],
 out:["Wenn alles so weitergeht, wartet die Karte {C}: {K}.","Auf dem Platz des Ergebnisses liegt die Karte {C}, umgekehrt: {K}. Das Ergebnis ist noch nicht geschrieben; deine Schritte können es ändern."],block:["Was dir im Weg steht, ist die Karte {C}: {K}. Im Moment bremst diese Energie dich ein wenig.","Auf dem Platz des Hindernisses liegt die Karte {C}, umgekehrt: {K}."],
 adv:["Als Rat erscheint die Karte {C}: {K}.","Auf dem Platz des Rats liegt die Karte {C}, umgekehrt; tappe nicht in Fallen wie diese: {K}."],self:["Auf deiner Seite steht die Karte {C}: {K}.","Auf deiner Seite steht die Karte {C}, umgekehrt: {K}."],other:["Auf der Seite der anderen Person steht die Karte {C}: {K}.","Auf der Seite der anderen Person steht die Karte {C}, umgekehrt: {K}."],
 bond:["Die Karte {C} beschreibt die Energie zwischen euch: {K}.","In eurer Verbindung liegt die Karte {C}, umgekehrt: {K}. Das ist die Seite eurer Beziehung, an der ihr gemeinsam arbeiten könnt."],env:["In deinem Umfeld zeigt sich die Karte {C}: {K}.","In deinem Umfeld zeigt sich die Karte {C}, umgekehrt: {K}."],
 time:["Für {P} erscheint die Karte {C}: {K}.","Für {P} erscheint die Karte {C}, umgekehrt: {K}."],pos:["Auf dem Platz „{P}“ liegt die Karte {C}: {K}.","Auf dem Platz „{P}“ liegt die Karte {C}, umgekehrt: {K}."]};
const DAYT={kupa:"Das Hauptthema heute sind Gefühle und Beziehungen: Ein Gespräch, eine Nachricht oder eine kleine Geste kann den Ton des Tages bestimmen.",asa:"Das Hauptthema heute sind Energie und Bewegung: In dir steckt ein Funke, etwas anzufangen oder voranzubringen.",kilic:"Das Hauptthema heute sind Kopf und Entscheidungen: Klar zu denken und ehrlich zu sprechen, macht vieles leichter.",tilsim:"Das Hauptthema heute sind Arbeit, Geld und Körper: Kleine, konkrete, praktische Schritte machen den Tag gut.",
 major:"Eine Karte der Großen Arkana ist erschienen: Heute ist kein gewöhnlicher Tag. Ein kleines Ereignis oder eine plötzliche Erkenntnis kann Teil eines größeren Prozesses sein.",court:"Das ist eine Hofkarte: Heute kann ein Mensch (vielleicht du, vielleicht jemand in deinem Umfeld) die Farbe des Tages bestimmen.",
 rev:"Die Karte ist umgekehrt erschienen: Die Energie ist da, aber blockiert oder nach innen gewendet. Heute reicht es, einfach hinzuschauen; du musst nichts erzwingen.",shadow:"Lass dich im Lauf des Tages nicht von diesen Schatten einfangen:"};
const STORY={open:(nm,q)=>{const s=q?`zu deiner Frage „${q}“ erzählen die Karten diese Geschichte.`:"in dieser Legung erzählen die Karten diese Geschichte.";return nm?`${nm}, ${s}`:s.charAt(0).toUpperCase()+s.slice(1)},start:(c,t)=>`Am Anfang steht die Karte ${c}: ${t}`,block:(c,t)=>`Das Hindernis vor dir ist die Karte ${c}: ${t}`,adv:(c,t)=>`Die Karten weisen dir den Weg mit der Karte ${c}: ${t}`,end:(c,t)=>`Und am Ende kommt die Karte ${c}: ${t}`,
 close:{pos:"Alles in allem hast du Rückenwind. Ergreif die Chancen, die die Karten zeigen, ohne sie aufzuschieben, dann wird diese gute Richtung noch stärker.",mix:"Alles in allem hängt das Ergebnis vor allem von deinen eigenen Schritten ab. Stütz dich auf die unterstützenden Karten und hör auch darauf, was die herausfordernden sagen.",neg:"Alles in allem ist das eine Zeit, behutsam vorzugehen. Die herausfordernden Karten sind kein Ende; sie zeigen, wo Achtsamkeit nötig ist. Geh mit diesem Wissen weiter, dann kann sich das Bild ändern."}};

const CATS=[["gunluk","Täglich"],["ask","Liebe"],["is","Arbeit & Geld"],["karar","Entscheidung"],["zaman","Zeit"],["derin","Ausführlich"]];
const SPREADS={
 gunun:{cat:"gunluk",name:"Karte des Tages",short:"1 Karte",desc:"Bleibt den ganzen Tag gleich: die Energie von heute.",daily:true,pos:[["Karte des Tages","Die Energie, die dich heute am meisten betrifft."]]},
 evet:{cat:"gunluk",name:"Ja / Nein",short:"1 Karte",desc:"Eine Antwort mit einer Karte auf eine klare Frage.",pos:[["Antwort","Die Antwort auf deine Frage liegt in dieser Karte."]]},
 evet3:{cat:"gunluk",name:"Ja / Nein · 3 Karten",short:"3 Karten",desc:"Die Mehrheit von drei Karten entscheidet.",pos:[["Lage","Wo deine Frage heute steht."],["Einfluss","Die Kraft, die das Ergebnis formt."],["Richtung","Der Weg zum Ergebnis."]]},
 deat:{cat:"gunluk",name:"Lage · Hindernis · Rat",short:"3 Karten",desc:"Ein kurzer, klarer Wegweiser.",pos:[["Lage","Das Bild im Moment."],["Hindernis","Die Schwierigkeit vor dir."],["Rat","Was zu tun ist."]],adv:2},
 iliski:{cat:"ask",name:"Beziehungslegung",short:"7 Karten",desc:"Du, die andere Person und eure Verbindung.",topic:"ask",pos:[["Du","Wo du in dieser Beziehung gerade stehst."],["Die andere Person","Wo die andere Person gerade steht."],["Wie du gesehen wirst","Was die andere Person über dich fühlt und denkt."],["Eure Verbindung","Die Energie zwischen euch beiden."],["Hindernis","Die Schwierigkeit vor euch beiden."],["Rat","Was dir die Karten raten."],["Mögliches Ergebnis","Wohin es führt, wenn es so weitergeht."]],out:6,adv:5},
 onun:{cat:"ask",name:"Kopf und Herz",short:"3 Karten",desc:"Was denkt die Person, was fühlt sie, was wird sie tun?",topic:"ask",pos:[["Gedanken","Was die Person über dich denkt."],["Gefühle","Was die Person für dich fühlt."],["Absicht","Was die Person vorhat und welchen Schritt sie machen könnte."]]},
 eski:{cat:"ask",name:"Ex-Beziehung",short:"5 Karten",desc:"Warum endete es, was fühlt die Person jetzt, gibt es einen Weg zurück?",topic:"ask",pos:[["Warum es endete","Die Wurzel der Trennung."],["Gefühle der Person","Was die Person heute für dich fühlt."],["Deine Gefühle","Was in dir vorgeht."],["Chance auf Rückkehr","Die Energie des Wiederzusammenkommens."],["Rat","Was in dieser Sache am besten ist."]],out:3,adv:4},
 yeniask:{cat:"ask",name:"Neue Liebe",short:"5 Karten",desc:"Wen ziehst du an, und wie werdet ihr euch begegnen?",topic:"ask",pos:[["Deine Energie jetzt","Wie offen du für die Liebe bist."],["Wen du anziehst","Die Energie des Menschen, der in dein Leben treten könnte."],["Wo und wie","Der Ort oder die Art, wie ihr euch begegnet."],["Hindernis","Was dich oder die andere Person zurückhält."],["Rat","Was du tun kannst, um die Liebe anzuziehen."]],adv:4},
 kariyer:{cat:"is",name:"Karriere",short:"5 Karten",desc:"Wo stehst du, was ist deine Stärke, was liegt vor dir?",topic:"is",pos:[["Wo du jetzt stehst","Wo du heute im Beruf stehst."],["Deine Stärke","Dein größter Trumpf."],["Hindernis","Was dich bremst."],["Chance","Eine Tür, die sich dir öffnen könnte."],["Ergebnis","Wenn es so weitergeht."]],out:4},
 para:{cat:"is",name:"Geldfluss",short:"4 Karten",desc:"Woher kommt das Geld, und wohin geht es?",topic:"para",pos:[["Einnahmen","Woher das Geld kommt."],["Ausgaben","Wo das Geld versickert."],["Chance","Eine Gelegenheit, die sich lohnt."],["Rat","Der richtige Schritt beim Geld."]],adv:3},
 gorusme:{cat:"is",name:"Gespräch oder Angebot",short:"3 Karten",desc:"Vorbereitung, Stimmung des Treffens, Ergebnis.",topic:"is",pos:[["Vorbereitung","Wie du dich auf das Treffen vorbereitest."],["Das Treffen","Die Stimmung des Treffens."],["Ergebnis","Das wahrscheinliche Ergebnis."]],out:2},
 uclu:{cat:"karar",name:"Vergangenheit · Gegenwart · Zukunft",short:"3 Karten",desc:"Woher eine Sache kommt und wohin sie geht.",pos:[["Vergangenheit","Die Einflüsse, die diese Sache bis heute gebracht haben."],["Gegenwart","Die Lage und die Energie im Moment."],["Zukunft","Die wahrscheinliche Entwicklung, wenn es so weitergeht."]],out:2},
 ikiyol:{cat:"karar",name:"Zwei Wege",short:"6 Karten",desc:"Stell zwei Möglichkeiten nebeneinander.",pos:[["Aktuelle Lage","Der Moment der Wahl."],["Weg A","Die Energie der ersten Möglichkeit."],["Ergebnis von A","Das wahrscheinliche Ergebnis, wenn du die erste Möglichkeit wählst."],["Weg B","Die Energie der zweiten Möglichkeit."],["Ergebnis von B","Das wahrscheinliche Ergebnis, wenn du die zweite Möglichkeit wählst."],["Rat","Was die Karten raten."]],adv:5},
 hafta:{cat:"zaman",name:"Die nächsten 7 Tage",short:"7 Karten",desc:"Eine Karte für jeden Tag.",dyn:"hafta"},
 ay:{cat:"zaman",name:"Die nächsten 4 Wochen",short:"5 Karten",desc:"Das Thema des Monats und die Energie Woche für Woche.",dyn:"ay"},
 yil:{cat:"zaman",name:"Die nächsten 12 Monate",short:"13 Karten",desc:"Das Thema des Jahres und die Energie Monat für Monat.",dyn:"yil"},
 kelt:{cat:"derin",name:"Keltisches Kreuz",short:"10 Karten",desc:"Der umfassendste Blick auf eine Sache.",pos:[["Aktuelle Lage","Der Kern der Sache."],["Hindernis","Was deinen Weg blockiert oder kreuzt."],["Grundlage","Die Wurzel der Sache, die verborgenen Ursachen."],["Vergangenheit","Ein Einfluss, der gerade vergeht."],["Ziel","Dein bewusstes Ziel, das Beste, was geschehen könnte."],["Nahe Zukunft","Der Einfluss der kommenden Wochen."],["Du","Deine Haltung zu dieser Sache."],["Umfeld","Die Menschen und Umstände um dich herum."],["Hoffnungen und Ängste","Die Hoffnungen und Sorgen, die du in dir trägst."],["Ergebnis","Das wahrscheinliche Ergebnis, wenn es so weitergeht."]],out:9},
 atnali:{cat:"derin",name:"Hufeisen",short:"7 Karten",desc:"Von der Vergangenheit bis zum Ergebnis, verborgene Einflüsse eingeschlossen.",pos:[["Vergangenheit","Der Einfluss, der hinter dir liegt."],["Gegenwart","Die Lage heute."],["Verborgene Einflüsse","Faktoren, die du nicht siehst."],["Hindernis","Die Schwierigkeit vor dir."],["Umfeld","Die Menschen um dich herum."],["Rat","Was die Karten raten."],["Ergebnis","Das wahrscheinliche Ergebnis."]],out:6,adv:5},
 bzr:{cat:"derin",name:"Körper · Geist · Seele",short:"3 Karten",desc:"Ein Blick auf dich in drei Schichten.",pos:[["Körper","Dein Körper, deine Energie und dein Tagesrhythmus."],["Geist","Deine Gedanken und deine Entscheidungen."],["Seele","Deine innere Welt und deine Suche nach Sinn."]]}};
const MAJ_EN=["The Fool","The Magician","The High Priestess","The Empress","The Emperor","The Hierophant","The Lovers","The Chariot","Strength","The Hermit","Wheel of Fortune","Justice","The Hanged Man","Death","Temperance","The Devil","The Tower","The Star","The Moon","The Sun","Judgement","The World"];
const RANK_EN=["Ace","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Page","Knight","Queen","King"],SUIT_EN={kupa:"Cups",asa:"Wands",kilic:"Swords",tilsim:"Pentacles"};
const ASTRO=["Element Luft (Uranus)","Merkur","Mond","Venus","Widder","Stier","Zwillinge","Krebs","Löwe","Jungfrau","Jupiter","Waage","Element Wasser (Neptun)","Skorpion","Schütze","Steinbock","Mars","Wassermann","Fische","Sonne","Element Feuer (Pluto)","Saturn"];
const SIGNCARD=[4,5,6,7,8,9,11,13,14,15,17,18],PLANETCARD={"Güneş":19,"Ay":2,"Merkür":1,"Venüs":3,"Mars":16,"Jüpiter":10,"Satürn":21};
const SUITX={kupa:"Die Kelche sind die Farbe des Wassers: Gefühle, Beziehungen, Intuition und Herzensangelegenheiten.",asa:"Die Stäbe sind die Farbe des Feuers: Leidenschaft, Energie, Tatendrang und Kreativität.",kilic:"Die Schwerter sind die Farbe der Luft: Denken, Kommunikation, Entscheidungen und Konflikte.",tilsim:"Die Münzen sind die Farbe der Erde: Geld, Arbeit, Körper und greifbare Ergebnisse."};
const QS=[["Was fühlt die Person wirklich für mich?","onun","ask"],["Gibt es ein Zurück mit meiner alten Liebe?","eski","ask"],["Was erwartet mich diese Woche?","hafta","genel"],["Welchen Weg soll ich wählen?","ikiyol","genel"],["Worauf soll ich mich im Beruf konzentrieren?","kariyer","is"],["Was bringt mir das kommende Jahr?","yil","genel"],["Warum kann ich einfach kein Geld sparen?","para","para"],["Eine Botschaft für heute","gunun","genel"]];
const SYN={
 maj0:"In dieser Legung gibt es keine Karte der Großen Arkana: Die Sache bewegt sich im alltäglichen Fluss des Lebens und wird vor allem von deinen eigenen Entscheidungen geformt.",
 maj1:(n)=>`Die einzige Karte der Großen Arkana in dieser Legung ist die Karte ${n}: Der Kern der Sache sammelt sich in ihr.`,
 majMany:(k,t)=>`${k} von ${t} Karten in dieser Legung gehören zu den Großen Arkana: Diese Sache ist Teil eines wichtigen Kapitels deines Lebens. Die Ereignisse bewegen sich zum Teil außerhalb deiner Kontrolle, getragen von einer größeren Strömung.`,
 suit:{kupa:"Die Kelche führen die Legung an: Gefühle, Beziehungen und das Herz stehen im Kern der Sache.",asa:"Die Stäbe führen die Legung an: Energie, Leidenschaft und der Drang zu handeln treten in den Vordergrund.",kilic:"Die Schwerter führen die Legung an: Gedanken, Entscheidungen und vielleicht etwas geistige Anspannung bestimmen den Ton.",tilsim:"Die Münzen führen die Legung an: Geld, Arbeit und greifbare Ergebnisse stehen im Mittelpunkt der Sache."},
 noCupLove:"In dieser Legung gibt es keine Kelche: Bei dieser Liebesfrage wiegen Verstand, Umstände und Entscheidungen mehr als Gefühle.",
 noPentMoney:"In dieser Legung gibt es keine Münzen: Beim Geld sind noch keine konkreten Schritte gemacht worden, oder andere Dinge entscheiden.",
 revMany:"Die meisten Karten sind umgekehrt erschienen: Die Energie ist nach innen gewendet, und der Prozess verzögert sich oder stockt. Klarheit muss zuerst von innen kommen.",
 revNone:"Es gibt keine umgekehrten Karten: Die Energie ist offen und fließt.",
 courts:"Es gibt mehrere Hofkarten: Andere Menschen spielen in dieser Sache eine große Rolle.",
 aces:"Es gibt mehrere Asse: eine starke Zeit für Neuanfänge.",
 rank:{2:"Mehrere Zweien: Wahl, Partnerschaft und Gleichgewicht treten hervor.",3:"Mehrere Dreien: Wachstum, Zusammenarbeit und erste Ergebnisse.",4:"Mehrere Vieren: Es gibt Stabilität; lass sie nur nicht zum Stillstand werden.",5:"Mehrere Fünfen: Konflikt, Veränderung und ein fordernder Übergang.",6:"Mehrere Sechsen: Harmonie, Hilfe und eine Bewegung hin zu etwas Besserem.",7:"Mehrere Siebenen: Nachdenken, Geduld und eine Prüfung.",8:"Mehrere Achten: Bewegung, Meisterschaft und Veränderung.",9:"Mehrere Neunen: Du näherst dich der letzten Etappe.",10:"Mehrere Zehnen: Ein Kreis schließt sich."},
 tone:{pos:"die Richtung ist insgesamt positiv: Die meisten Karten zeigen auf etwas, das dich trägt.",mix:"das Bild ist gemischt: Manche Kräfte helfen, andere fordern dich heraus; deine Schritte entscheiden über das Ergebnis.",neg:"die Richtung wirkt herausfordernd. Tarot erzählt kein festes Schicksal; es zeigt, wohin sich die Dinge gerade bewegen, und die Richtung zu ändern, liegt in deiner Hand."},
 link:(a,b,t)=>`Die Energie der Karte ${a} am Anfang erreicht die Ergebniskarte ${b} und ${t==="pos"?"findet einen guten Ausgang":t==="neg"?"kommt an einem herausfordernden Punkt an":"kommt an einem Punkt an, der noch nicht klar ist"}.`,
 advice:(c,txt,rev)=>rev?`Auf dem Platz des Rats liegt die Karte ${c} als sanfte Warnung: ${txt}`:`Der Rat der Karten kommt mit der Karte ${c}: ${txt}`,
 love:(a,b)=>`Auf deiner Seite steht die Karte ${a}, auf der Seite der anderen Person die Karte ${b}.`,
 yn3:(y,n,b)=>`Von den drei Karten ${y===1?"sagt":"sagen"} ${y} Ja, ${n} ${n===1?"sagt":"sagen"} Nein und ${b} ${b===1?"bleibt":"bleiben"} unklar.`,
 path:(a,b,d)=>d>0.5?`Weg A (${a}) hat mehr Rückenwind; Weg B (${b}) ist fordernder.`:d<-0.5?`Weg B (${b}) hat mehr Rückenwind; Weg A (${a}) ist fordernder.`:`Beide Wege tragen eine ähnliche Energie; die Wahl hängt von deinen Prioritäten ab. Auf Weg A liegen ${a}, auf Weg B ${b}.`,
 timeBest:(p,c)=>`Am meisten Rückenwind hat ${p}: ${c}.`,timeHard:(p,c)=>`Am meisten Achtsamkeit braucht ${p}: ${c}.`,theme:(c)=>`Das Thema dieser Zeit ist die Karte ${c}.`,
 mind:(a,b,c)=>`In den Gedanken der Person liegt die Karte ${a}, in den Gefühlen die Karte ${b}, in den Absichten die Karte ${c}.`,
 back:(c,v)=>`Auf dem Platz der Rückkehr liegt die Karte ${c}: ${v>0?"Die Tür ist nicht ganz geschlossen; wenn die Umstände stimmen, ist eine neue Annäherung möglich.":v<0?"Wieder zusammenzukommen, wirkt schwer; die Energie zeigt eher auf Abschluss und Weitergehen.":"Im Moment gibt es kein klares Zeichen; es hängt von den Schritten ab, die ihr beide macht."}`,
 daily:"Die Karte des Tages bleibt den ganzen Tag gleich; morgen kommt eine neue Karte.",
 yn:{1:["JA","Die Karte ist positiv: Die Antwort neigt zu Ja."],0:["UNKLAR","Die Karte gibt keine klare Antwort: Die Umstände haben sich noch nicht geformt, oder die Antwort hängt stark von deinen eigenen Schritten ab."],"-1":["NEIN","Die Karte ist nicht dafür: Im Moment neigt die Antwort zu Nein."]}};
const UI={title:"Tarot",cats:CATS,rev:"umgekehrt",up:"aufrecht",cards:"Karte für Karte",whole:"Die ganze Legung",question:"Deine Frage",noQ:"Keine Frage eingegeben; die Karten werden allgemein gedeutet.",
 birth:(nm,list)=>`${nm?nm+", deine":"Deine"} Geburtskarte: ${list}.`,note:"Tarot ist ein symbolisches Werkzeug; die Karten werden zufällig gezogen, und die Deutungen sind zur Unterhaltung und zum Nachdenken über dich selbst gedacht.",
 topicLbl:{genel:"Allgemein",ask:"Liebe",is:"Arbeit",para:"Geld"},kw:"Schlüsselwörter",tapHint:"Tippe auf die Karten, um sie einzeln aufzudecken.",openAll:"Alle aufdecken",advice:"Rat"};
/* German card names: rank + "der" + suit ("Ritter der Kelche", "Ass der Stäbe"; Turkish puts the suit first: "Kupa Şövalyesi") */
const adFn=(s,r)=>`${r} der ${s}`;
return {adFn,ADV_MAJ,ADV_SUIT,REVADV,ROLE,ROLET,STORY,DAYT,MAJ_N,ROMAN,MAJ,RANKN,SUITS,REVT,SPREADS,SYN,UI,CATS,MAJ_EN,RANK_EN,SUIT_EN,ASTRO,SIGNCARD,PLANETCARD,SUITX,QS};
})();
if(typeof module!=="undefined")module.exports=TAROT_DE;
/* Yedi Gök — Finsternisse und Mondstationen (V0.8.4), Deutsch. Gleiche Schlüssel wie tutulma_tr.js.
   Regel für Geschichten: Die lange Fassung kommt nur bei der ersten Begegnung und an besonderen Tagen; das Telefon merkt es sich, danach kommt die kurze.
   Namen und Himmelsorte der Mondstationen folgen dem Mondkapitel des Marifetname (Erzurumlu İbrahim Hakkı, 1757);
   „wofür sie gut sind“ stammt aus älteren arabischen Quellen derselben Tradition (Wahl der Stunde). Jeder Satz ist für diese App neu auf Deutsch geschrieben.
   Die Namen der Stationen (n) bleiben wie in tutulma_tr.js / tutulma_en.js (Şerateyn, Buteyn …).
   tutulma.js reicht einige Bausteine aus ui_mod_*.js weiter (Prozent, Uhrzeit, Dauer, Wochentag + Uhrzeit) und die Zeichen-Wendung LANG.LOC;
   die kleinen Helfer unten nehmen die türkische, englische, russische, spanische oder deutsche Form an und geben Deutsch zurück.
   Hinweis: tutulma.js lcR() schreibt nur für ru/es klein; Deutsch bleibt bewusst außen vor (Substantive groß). Anrede „du“, geschlechtsneutral. */
var TUT_DE=(function(){
const NB="\u00a0";
/* "%59'u" / "59%" / "59 %" / 59 / 59.5 -> "59 %" (Dezimalkomma, geschütztes Leerzeichen) */
const P=x=>{const m=/(\d+(?:[.,]\d+)?)/.exec(String(x));return m?m[1].replace(".",",")+NB+"%":String(x)};
const pl=(n,one,many)=>`${n} ${+n===1?one:many}`;
/* "6 dakika 23 saniye" / "6 minutes 23 seconds" / "6 минут 23 секунды" / "6 minutos y 23 segundos" / "6 Minuten 23 Sekunden" -> "6 Minuten und 23 Sekunden" */
const D=x=>{const s=String(x),a=/(\d+)\s*(?:dakika|minut|min|минут)/i.exec(s),b=/(\d+)\s*(?:saniye|second|segund|sekund|sec|seg|sek|секунд)/i.exec(s);
 if(!a&&!b)return s;const M=a?pl(a[1],"Minute","Minuten"):"",S=b?pl(b[1],"Sekunde","Sekunden"):"";return M&&S?`${M} und ${S}`:M||S};
/* Uhrzeit: "01:05" -> "1:05 Uhr", "16:04" -> "16:04 Uhr" */
const U=t=>{const m=/(\d{1,2}):(\d{2})/.exec(String(t));return m?`${+m[1]}:${m[2]} Uhr`:String(t)};
/* Wochentag + Uhrzeit -> "am Donnerstag um 14:05 Uhr"
   (nimmt "Perşembe 14:05'te", "Thursday at 14:05", "в четверг в 14:05", "el jueves a las 14:05", "Donnerstag um 14:05 Uhr" …) */
const WD={"sonntag":"Sonntag","montag":"Montag","dienstag":"Dienstag","mittwoch":"Mittwoch","donnerstag":"Donnerstag","freitag":"Freitag","samstag":"Samstag","sonnabend":"Samstag",
 "pazar":"Sonntag","pazartesi":"Montag","salı":"Dienstag","çarşamba":"Mittwoch","perşembe":"Donnerstag","cuma":"Freitag","cumartesi":"Samstag",
 "sunday":"Sonntag","monday":"Montag","tuesday":"Dienstag","wednesday":"Mittwoch","thursday":"Donnerstag","friday":"Freitag","saturday":"Samstag",
 "domingo":"Sonntag","lunes":"Montag","martes":"Dienstag","miércoles":"Mittwoch","miercoles":"Mittwoch","jueves":"Donnerstag","viernes":"Freitag","sábado":"Samstag","sabado":"Samstag",
 "воскресенье":"Sonntag","понедельник":"Montag","вторник":"Dienstag","среда":"Mittwoch","среду":"Mittwoch","четверг":"Donnerstag","пятница":"Freitag","пятницу":"Freitag","суббота":"Samstag","субботу":"Samstag"};
const W=x=>{const s=String(x).replace(/['’](?:te|ta|de|da)\b/g,"").trim(),tm=/(\d{1,2}:\d{2})/.exec(s);
 const words=s.toLowerCase().split(/[^a-zäöüßçğışáéíóúñа-яё]+/i).filter(Boolean);let wd=null;for(const w of words)if(WD[w]){wd=WD[w];break}
 if(!tm)return wd?`am ${wd}`:s;return `${wd?`am ${wd} `:""}um ${U(tm[1])}`};
/* Grad mit Dezimalkomma */
const DG=o=>String(o).replace(".",",");
/* Zeichen-Wendung aus LANG.LOC -> "im Zeichen Widder" (nimmt "im Widder", "in Aries", "Koç'ta", "en Aries", "Widder" …) */
const SG={"Koç":"Widder","Boğa":"Stier","İkizler":"Zwillinge","Yengeç":"Krebs","Aslan":"Löwe","Başak":"Jungfrau","Terazi":"Waage","Akrep":"Skorpion","Yay":"Schütze","Oğlak":"Steinbock","Kova":"Wassermann","Balık":"Fische",
 "Aries":"Widder","Taurus":"Stier","Gemini":"Zwillinge","Cancer":"Krebs","Leo":"Löwe","Virgo":"Jungfrau","Libra":"Waage","Scorpio":"Skorpion","Sagittarius":"Schütze","Capricorn":"Steinbock","Aquarius":"Wassermann","Pisces":"Fische",
 "Tauro":"Stier","Géminis":"Zwillinge","Cáncer":"Krebs","Escorpio":"Skorpion","Sagitario":"Schütze","Capricornio":"Steinbock","Acuario":"Wassermann","Piscis":"Fische"};
const DEZ=["Widder","Stier","Zwillinge","Krebs","Löwe","Jungfrau","Waage","Skorpion","Schütze","Steinbock","Wassermann","Fische"];
const LO=s=>{s=String(s==null?"":s).trim();const k0=s.replace(/^(?:im\s+Zeichen|im|in\s+den|in\s+der|in|en)\s+/i,"").replace(/['’].*$/,"").trim(),k=SG[k0]||k0;
 if(DEZ.indexOf(k)>=0)return "im Zeichen "+k;return /^(im|in)\s/i.test(s)?s:"im Zeichen "+k};
/* Art der Finsternis, die tutulma.js kleingeschrieben übergibt -> "partielle Sonnenfinsternis" (Adjektiv klein, Substantiv groß) */
const KN=k=>{const s=String(k);for(const g in T.KIND)for(const t in T.KIND[g]){const v=T.KIND[g][t];if(v.toLocaleLowerCase("de")===s.toLocaleLowerCase("de"))return v.replace(/^(\S+)\s/,(a,w)=>w.toLocaleLowerCase("de")+" ")}return s};
const T={
 title:"Finsternisse",
 intro:"Die ältesten Begegnungen am Himmel: Der Mond zieht vor der Sonne vorbei oder tritt in den Schatten der Erde. Wann ist die nächste Finsternis, wie sieht sie von deiner Stadt aus aus, und was berührt sie in deinem Horoskop?",
 nextSolar:"Die nächste Sonnenfinsternis",nextLunar:"Die nächste Mondfinsternis",
 left:(d,h)=>d>0?`noch ${pl(d,"Tag","Tage")}${h>0?` und ${pl(h,"Stunde","Stunden")}`:""}`:h>0?`noch ${pl(h,"Stunde","Stunden")}`:"gleich ist es so weit",
 now:"Gerade jetzt",
 KIND:{
  "Güneş":{total:"Totale Sonnenfinsternis",annular:"Ringförmige Sonnenfinsternis",partial:"Partielle Sonnenfinsternis"},
  "Ay":{total:"Totale Mondfinsternis",partial:"Partielle Mondfinsternis",penumbral:"Halbschatten-Mondfinsternis"}},
 KDESC:{
  "Güneş":{total:"Der Mond bedeckt die Sonne ganz. Für ein paar Minuten wird der Tag zur Nacht, die Vögel verstummen, und am Himmel erscheinen Sterne.",
   annular:"Der Mond wirkt ein wenig kleiner als die Sonne; ihre Mitte wird dunkel, und am Rand bleibt ein feiner Ring aus Feuer.",
   partial:"Der Mond bedeckt einen Teil der Sonne; sie sieht aus, als hätte jemand ein Stück von ihr abgebissen."},
  "Ay":{total:"Der Mond taucht ganz in den Schatten der Erde ein und färbt sich kupferrot. Dieses Leuchten ist das Licht aller Sonnenauf- und -untergänge der Erde, das auf den Mond fällt.",
   partial:"Der Schatten der Erde fällt auf einen Teil des Mondes; eine Seite wird langsam dunkel und dann wieder hell.",
   penumbral:"Der Mond zieht nur durch den äußeren Schatten der Erde. Er verblasst ein wenig, sein Licht wird weicher; die meisten merken es nicht, doch wer genau hinsieht, erkennt es."}},
 /* wie es von der gewählten Stadt aus aussieht */
 here:"Von hier aus",place:"Ort",placeChange:"Stadt ändern",placeHint:"Von welcher Stadt aus willst du die Finsternis sehen? Schreib den Namen der Stadt.",placeReset:"Zurück zu meinem Geburtsort",placeDef:"Istanbul",
 solVis:(pc,a,b,c)=>`Etwa <b>${P(pc)}</b> der Sonne werden bedeckt. Die Finsternis beginnt um ${U(a)}, ist um ${U(b)} am tiefsten und endet um ${U(c)}.`,
 solTot:(a,b,m)=>`Diese Stadt liegt im Pfad der Totalität: Dunkel wird es von ${U(a)} bis ${U(b)}, etwa ${D(m)} lang.`,
 solAnn:(a,b,m)=>`Von dieser Stadt aus ist der Ring zu sehen: von ${U(a)} bis ${U(b)}, etwa ${D(m)} lang.`,
 solLow:"Die Sonne steht zu dieser Zeit tief am Horizont; such dir einen Platz mit freier Sicht nach Osten oder Westen.",
 solRise:"Die Finsternis beginnt vor Sonnenaufgang; die Sonne geht schon verfinstert auf.",
 solSet:"Die Sonne geht unter, bevor die Finsternis vorbei ist; der letzte Teil spielt sich unter dem Horizont ab.",
 solNo:"Diese Finsternis ist von dieser Stadt aus nicht zu sehen.",
 solNextHere:(d,k,pc)=>`Die nächste Sonnenfinsternis, die du von dieser Stadt aus sehen kannst: <b>${d}</b>, eine ${KN(k)}; etwa ${P(pc)} der Sonne werden bedeckt.`,
 lunVis:(a,b,c)=>`Der gut sichtbare Teil der Finsternis dauert von ${U(a)} bis ${U(c)}; am tiefsten ist sie um ${U(b)}.`,
 lunPen:(a,b,c)=>`Der Mond steht von ${U(a)} bis ${U(c)} im äußeren Schatten; am dunkelsten ist er um ${U(b)}.`,
 lunAll:"Der Mond bleibt während der ganzen Finsternis über dem Horizont: Wenn der Himmel klar ist, kannst du sie von Anfang bis Ende verfolgen.",
 lunPart:"Von dieser Stadt aus ist ein Teil der Finsternis zu sehen; eine Weile steht der Mond unter dem Horizont.",
 lunRise:t=>`Der Mond geht schon verfinstert auf, gegen ${U(t)}.`,
 lunSet:t=>`Der Mond geht gegen ${U(t)} unter, während die Finsternis noch andauert.`,
 lunNo:"In dieser Stadt bleibt der Mond während der ganzen Finsternis unter dem Horizont, deshalb ist sie von hier aus nicht zu sehen. Die andere Hälfte der Welt schaut zu.",
 safe:"Schau nie mit bloßem Auge, durch eine Sonnenbrille oder durch die Handykamera in die Sonne. Nimm eine Finsternisbrille (ISO 12312-2) oder lass das Bild durch ein kleines Loch in einem Stück Karton auf den Boden fallen. Nur in den wenigen Minuten der Totalität, wenn die Sonne ganz bedeckt ist, darfst du mit bloßem Auge hinsehen.",
 lunSafe:"Eine Mondfinsternis kannst du ohne Gefahr mit bloßem Auge beobachten; mit einem Fernglas siehst du die Veränderungen auf dem Mondgesicht noch besser.",
 /* Karte */
 mapHead:"Von der Welt aus gesehen",
 mapSol:"Die gelbe Fläche zeigt, wo die Finsternis partiell zu sehen ist; die dunkle Linie ist der ungefähre Pfad des Kernschattens des Mondes.",
 mapSolP:"Die gelbe Fläche zeigt, wo die Finsternis zu sehen ist. Bei dieser Finsternis berührt der Kernschatten des Mondes die Erde nicht.",
 mapLun:"Die helle Fläche zeigt, wo der Mond im tiefsten Moment der Finsternis am Himmel steht: Die Menschen dort können sie sehen.",
 mapNote:"Die Karte ist ungefähr: Die Küstenlinien sind vereinfacht, die Pfade wurden Minute für Minute berechnet.",
 cityDot:"Deine Stadt",
 /* das Haus in deinem Horoskop */
 houseHead:"In deinem Horoskop",
 houseNeed:"Um zu sehen, in welches Haus deines Geburtshoroskops die Finsternis fällt, gib zuerst deine Geburtsdaten ein.",
 houseSol:(h,t,s)=>`Diese Finsternis fällt ${LO(s)} in das <b>${h}. Haus</b> deines Geburtshoroskops: ${t}. Sonnenfinsternisse schlagen eine neue Seite auf; in den kommenden Monaten tut es dir gut, in diesem Teil deines Lebens einen kleinen Samen zu säen.`,
 houseLun:(h,t,s)=>`Bei dieser Finsternis steht der Mond ${LO(s)}, im <b>${h}. Haus</b> deines Geburtshoroskops: ${t}. Mondfinsternisse lassen etwas reifen und bringen es zum Abschluss; eine gute Zeit, eine Last abzulegen, die du nicht mehr tragen musst.`,
 houseNoTime:"Weil deine Geburtszeit unbekannt ist, werden die Häuser von deinem Sonnenzeichen aus gezählt.",
 conj:(p,o)=>`Die Finsternis fällt ganz nah an einen Punkt deines Geburtshoroskops, ${p} (${DG(o)}° Abstand): Diese hier betrifft dich ein wenig persönlicher.`,
 HT:["du selbst, deine Wirkung auf andere und Neuanfänge","Geld, Arbeit und das, was dir wertvoll ist","Geschwister, dein Umfeld, Nachrichten und kurze Wege","Zuhause, Familie und Wurzeln","Liebe, Kinder, Kreativität und Freude","Alltagsaufgaben, Routinen und die Fürsorge für deinen Körper","Beziehungen, Partnerschaften und Ehe","gemeinsame Lasten, gemeinsames Geld und tiefe Bindungen","ferne Wege, Lernen und das, woran du glaubst","Beruf, der Weg, in den du deine Mühe steckst, und deine Ziele","Freunde, Gemeinschaft und deine Hoffnungen","deine innere Welt, Ruhe und Kapitel, die sich schließen"],
 PGEN:{"Güneş":"Sonne","Ay":"Mond","Merkür":"Merkur","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptun","Plüton":"Pluto","Kuzey Düğüm":"Nordknoten","Yükselen":"Aszendent","MC":"MC"},
 /* Liste */
 listHead:"Kommende Finsternisse",listVis:pc=>`hier ${P(pc)}`,listLun:"von hier sichtbar",listLunP:"von hier teils sichtbar",listNo:"von hier nicht sichtbar",
 /* Geschichten */
 storyHead:"Geschichten vom Himmel: Wie haben Menschen eine Finsternis empfangen?",
 storyMore:"Weiterlesen",
 storyNote:"Diese Geschichten hast du schon einmal ganz gelesen; jetzt erscheinen ihre kurzen Fassungen. Du kannst sie jederzeit öffnen und noch einmal lesen.",
 /* 2. August 2027 */
 hookHead:"2. August 2027: die Finsternis des Jahrhunderts",
 hook:"Der Mond wird die Sonne lange bedecken: Der Pfad der Totalität führt vom Atlantik zur Straße von Gibraltar und dann entlang Nordafrikas bis nach Ägypten, Arabien und in den Jemen. Es ist eine der längsten totalen Finsternisse, die in diesem Jahrhundert vom Land aus zu sehen sind.",
 hookLuxor:m=>`In Luxor wird der Tag für mehr als sechs Minuten zur Nacht.`,
 hookHere:(c,pc)=>`${c}: Etwa ${P(pc)} der Sonne werden bedeckt.`,
 hookTrip:"Wer sich danach sehnt, die Totalität zu erleben, für den könnten Ägypten oder Südspanien ein Grund zum Reisen sein: Von solchen wenigen Minuten erzählt man ein Leben lang.",
 /* Rad des Tages und Zeile auf der Startseite */
 teaser:(k,d,n)=>`${k}: ${d}${n>0?` · noch ${pl(n,"Tag","Tage")}`:n===0?" · heute":""}`,
 today:"Heute gibt es eine Finsternis am Himmel",
 todayLink:"Seite „Finsternisse“ öffnen",
 /* vor einer Uhrzeit */
 at:"um",atT:t=>`um ${U(t)}` /* „um 1:05 Uhr“, „um 16:04 Uhr“ */
};
/* ---------- Finsternis-Geschichten aus aller Welt ---------- */
T.STORIES=[
 {id:"t_anadolu",t:"Anatolien: der Klang der Töpfe",
  k:"Wenn sich in Anatolien der Mond verfinsterte, kam das ganze Dorf auf die Straße und schlug auf Töpfe und Kessel, um den Mond zurückzurufen.",
  m:"In der Nacht, in der sich der Mond verfinsterte, schlief in den Dörfern Anatoliens niemand. Jemand rief vom Dach, ein anderer klopfte an die Tür der Nachbarn, und bald stand das ganze Dorf auf der Straße. Die einen schlugen auf Kupferkessel, die anderen auf Blechdosen; Trommeln wurden gespielt, und die Kinder schrien, so laut sie konnten. Man glaubte, ein Drache oder ein Dschinn habe den Mond gepackt, und der Lärm würde ihn verjagen. Heute wissen wir, dass der Lärm den Mond nicht gerettet hat. Aber eines hat er jedes Mal bewirkt: Als die Dunkelheit kam, riefen die Menschen einander. Und das Licht kam zurück."},
 {id:"t_cin",t:"China: der Himmelshund",
  k:"Im alten China glaubte man, ein Hund am Himmel beiße in die Sonne, und vertrieb ihn mit Trommeln und Gongs.",
  m:"Wenn im alten China die Sonne dunkel zu werden begann, dachten die Menschen, ein Hund am Himmel, Tiangou, beiße ein Stück von ihr ab. Alle schlugen auf das, was gerade zur Hand war, Trommeln, Gongs, Kochtöpfe, damit der Hund erschrak und losließ. Die wichtigste Aufgabe der Hofastronomen war es, eine Finsternis vorher anzukündigen; wer das nicht schaffte, soll es schwer gehabt haben. Jedes Mal ließ der Hund die Sonne wieder los. Vielleicht wollte er sie nie verschlucken; vielleicht brauchte er nur ein wenig Licht."},
 {id:"t_hint",t:"Indien: Rahus Jagd",
  k:"In der indischen Geschichte jagt Rahu, dessen Kopf vom Körper getrennt wurde, Sonne und Mond; wenn er sie verschluckt, schlüpft das Licht durch seine Kehle wieder hinaus.",
  m:"In der indischen Geschichte teilten die Götter gerade Amrita, den Nektar der Unsterblichkeit, als sich ein Asura namens Rahu verkleidet unter sie mischte und einen Schluck nahm. Sonne und Mond bemerkten es und sagten es Vishnu, der Rahus Kopf im selben Augenblick vom Körper trennte. Doch der Nektar war schon durch seine Kehle geflossen, und so blieb der Kopf unsterblich. Seitdem jagt Rahu die Sonne und den Mond, die ihn verraten haben, und wenn er sie erwischt, verschluckt er sie. Weil er aber keinen Körper hat, kann er sie nicht behalten: Das Licht schlüpft durch seine Kehle wieder hinaus. Im vedischen Horoskop sind Rahu und Ketu die Knoten der Mondbahn, und Finsternisse geschehen tatsächlich immer in der Nähe dieser Punkte. Vielleicht ist das das Schönste an der Geschichte: Keine Dunkelheit kann das Licht für immer festhalten."},
 {id:"t_viking",t:"Die Wikinger: Sköll und Hati",
  k:"In der nordischen Geschichte jagen zwei Wölfe hinterher, Sköll der Sonne und Hati dem Mond; wenn sie nahe kommen, wird das Licht dunkel.",
  m:"In den nordischen Sagen trägt Sól die Sonne über den Himmel und ihr Bruder Máni den Mond. Zwei Wölfe folgen ihnen: Sköll jagt die Sonne, Hati den Mond. Kommt ein Wolf nahe heran, wird das Licht trüb, und die Menschen schrien und machten Lärm, um ihn zu vertreiben. Die Sage erzählt, dass die Wölfe sie eines Tages einholen werden, doch dieser Tag ist noch nicht gekommen. Bei jeder Finsternis entkommt die Sonne aufs Neue, und das Rennen über den Himmel geht weiter."},
 {id:"t_kusuf",t:"Küsuf- und Husuf-Gebete",
  k:"In der islamischen Tradition heißt eine Sonnenfinsternis küsuf und eine Mondfinsternis husuf; die Zeit der Finsternis ist eine Zeit für Gebet und Güte.",
  m:"In der islamischen Tradition heißt eine Sonnenfinsternis küsuf und eine Mondfinsternis husuf. An dem Tag, an dem Ibrahim, der Sohn des Propheten Muhammad, starb, verfinsterte sich die Sonne, und die Menschen brachten es mit dem Tod des Kindes in Verbindung. Der Prophet aber sagte, Sonne und Mond seien Zeichen Gottes und verfinsterten sich nicht wegen des Todes oder der Geburt eines Menschen; er rief die Menschen zum Gebet, zum Bittgebet und zu Almosen. Seitdem gilt die Zeit einer Finsternis nicht als Zeit der Angst, sondern des Nachdenkens und der Güte. Das Küsuf-Gebet wird in der Moschee mit der Gemeinde verrichtet, das Husuf-Gebet meist zu Hause."}
];
/* ---------- Mondstationen (Marifetname) ---------- */
T.MZ={
 head:"Mondstation",sub:"aus dem Marifetname",
 now:(n,i)=>`Heute steht der Mond in der <b>${i}. Station: ${n}</b>`,
 until:t=>`Die nächste Station erreicht er ${W(t)}.`,
 since:t=>`In diese Station ist der Mond ${W(t)} eingetreten.`,
 suits:"Gut für",wait:"Lieber warten",mid:"Dazwischen",
 intro:"Als Erzurumlu İbrahim Hakkı 1757 das Marifetname schrieb, beschrieb er auch den Himmel: Der Mond vollendet seine Reise, indem er an 28 Stationen je eine Nacht rastet. Jede Station (türkisch menzil, eine Mondstation) hat einen Namen, ein paar Sterne und eine ganz eigene Stimmung. Die Menschen früher richteten ihre Vorhaben nach diesen Stationen: In dieser Nacht bricht man auf, in dieser Nacht pflanzt man einen Setzling, in dieser Nacht gibt man kein Versprechen. Hier zeigen wir dir, wo der Mond heute rastet.",
 note:"Die Namen der Stationen stammen aus dem Mondkapitel des Marifetname; wofür jede gut ist, wurde aus älteren Quellen derselben Tradition zusammengetragen. Jede Station ist etwa 12°51′ breit und wird in gleichen Abschnitten vom Anfang des Widders an gezählt.",
 /* V0.7.5 (A6): ein ehrlicher Hinweis zur Zählung */
 sayimBas:"Wie werden die Stationen gezählt?",
 sayim:"Hier werden die Stationen so gezählt wie in den alten Büchern der arabischen und europäischen Astrologie (etwa der Ghāyat al-Ḥakīm, in Europa als Picatrix bekannt): 28 gleiche Abschnitte ab 0° Widder. Die Sterne, nach denen die Stationen benannt sind, stehen heute jedoch etwa 24° weiter, weil sich der Himmel über Jahrtausende langsam verschiebt (Präzession); die beiden Sterne von Şerateyn etwa stehen heute bei rund 4° Stier. Wenn der Mond also „in Şerateyn“ steht, ist er nicht unbedingt neben diesen Sternen: Eine Station ist ein Abschnitt der Mondbahn, kein Stück Himmel. Die Nakshatras der indischen Tradition dagegen werden an den Sternen selbst gemessen (siderischer Tierkreis).",
 adVeren:y=>`ihre Sterne: ${y}`,
 nasil:"So liest du das",
 newOne:"Deine erste Begegnung mit dieser Station:",
 L:[
 {n:"Şerateyn",a:"die zwei Zeichen",y:"die zwei hellen Sterne an den Hörnern des Widders",
  u:["Aufbruch zu einer Reise","Selbstfürsorge und Ruhe","Einkäufe"],b:["Verlobung und Heirat","Beginn einer Partnerschaft","das Versprechen einer neuen Freundschaft"],
  h:"Die alten Araber wussten, dass der Frühling da war, wenn diese beiden Sterne in der Morgendämmerung aufgingen; der Name bedeutet „die zwei Zeichen“. Mit ihnen beginnt das Jahr, und mit ihnen beginnt auch der Weg des Mondes durch 28 Stationen."},
 {n:"Buteyn",a:"der kleine Bauch",y:"drei schwache Sterne im Bauch des Widders",
  u:["Saat und Setzlinge","Aufbruch zu einer Reise"],b:["Verlobung und Heirat","Beginn einer neuen Arbeit"],
  h:"Drei schwache Sterne, die nur ein aufmerksames Auge findet. Die Alten hielten diese Station für Dinge frei, die geduldig und still wachsen."},
 {n:"Süreyya (Ülker)",a:"die kleine Fülle",y:"der Sternhaufen der Plejaden auf dem Rücken des Stiers",
  u:["jemandem etwas Gutes tun","Reisen über Land","einem Lebewesen ein Zuhause geben"],b:["Verlobung und Heirat","eine ungleiche Partnerschaft","Aussaat"],
  h:"Anatoliens Ülker, die Sieben Schwestern der Griechen. Hirten und Bauern lasen die Jahreszeiten daran ab, wo die Plejaden am Himmel standen. Dieser kleine Haufen, der zu blinzeln scheint, hält die Fülle aus seinem Namen immer wach."},
 {n:"Deberan",a:"der Folgende",y:"das rote Auge des Stiers, Aldebaran",
  u:["ein Geschäft gründen, jemandem Arbeit geben","Bauen und Reparieren","ein Schritt zum Sparen oder zu einer neuen Aufgabe"],b:["Verlobung und Heirat","eine lange Reise"],
  h:"Sein Name bedeutet „der Folgende“, denn er geht jede Nacht nach den Plejaden auf. Dieser rote Stern, der so geduldig folgt, galt als Station von Mühe und Entschlossenheit."},
 {n:"Hak'a",a:"der weiße Fleck",y:"der kleine Sternhaufen am Kopf des Orion (Cebbar, „der Riese“)",
  u:["Verlobung und Heirat","mit dem Lernen beginnen","Heilung, Selbstfürsorge","Aufbruch zu einer Reise","Haare schneiden lassen"],b:["eine Geschäftspartnerschaft eingehen"],
  h:"Ein kleiner, nebliger Lichtfleck am Kopf des großen Himmelsjägers. Die Alten zählten ihn zu den schönsten Anfängen, die ein Monat haben kann."},
 {n:"Hen'a",a:"das Brandzeichen",y:"die Sterne an den Füßen der Zwillinge",
  u:["für dein Recht eintreten, ein faires Gespräch","Partnerschaft","Aufbruch zu einer Reise"],b:["Aussaat","Geld leihen","etwas in Verwahrung geben"],
  h:"Den Alten erschienen die Sterne an den Füßen der Zwillinge wie das Brandzeichen eines Kamels. Die Station, an der du deine Spur hinterlässt und klar sagst, was du meinst."},
 {n:"Zirâ'",a:"der Arm",y:"die beiden Köpfe der Zwillinge, Kastor und Pollux",
  u:["Frieden schließen, Herzen versöhnen","Putzen und Ausmisten","Arbeit auf dem Land"],b:["Kauf von Haus oder Grundstück"],
  h:"Die alten Araber sahen in den beiden hellen Sternen der Zwillinge den ausgestreckten Arm eines riesigen Löwen am Himmel. Ein Arm, der sich entgegenstreckt: die schönste Nacht, um Frieden zu schließen."},
 {n:"Nesre",a:"die Nasenspitze",y:"der neblige Haufen in der Mitte des Krebses (die Krippe)",
  u:["Heilung, Ruhe","Anschaffungen fürs Zuhause","Reisen"],b:["Verlobung und Heirat","Partnerschaft","ein Jobwechsel"],
  h:"Eine Lichtwolke in der Mitte des Krebses, mit bloßem Auge schwer zu erkennen. Die Alten sahen darin die Nase des Himmelslöwen: eine Station, die Witterung aufnimmt und spürt, was kommt."},
 {n:"Tarf",a:"der Blick",y:"die Augen des Löwen",
  u:["Haus und Tür sichern","Grenzen ziehen"],b:["ein neuer Bau","Aussaat","Partnerschaft","Reisen"],
  h:"Die Augen des Löwen. Die Station des wachsamen Blicks: besser, um zu hüten, was du hast, als um etwas Neues anzufangen."},
 {n:"Cebhe",a:"die Stirn",y:"Stirn und Herz des Löwen, Regulus",
  u:["Verlobung und Heirat","Partnerschaft","Bauen"],b:["Reisen","Geld verleihen"],
  h:"Regulus leuchtet auf der Stirn des Löwen; sein Name bedeutet „kleiner König“. Die Station würdevoller, sicherer Schritte."},
 {n:"Zübre",a:"die Mähne",y:"die Mähne des Löwen",
  u:["Säen und Bauen","Partnerschaft","Arbeit, die Mut braucht"],m:["Reisen","Handel"],b:[],
  h:"Die dichte Mähne des Löwen. Eine Station, die die Alten liebten, um Kraft zu sammeln und nach vorn zu treten."},
 {n:"Sarfe",a:"die Wende",y:"der Schwanz des Löwen, Denebola",
  u:["Bauen, Vermieten","Arbeit auf dem Land","Verlobung und Heirat","neue Kleidung"],b:["Reisen","ein Jobwechsel"],
  h:"Ihr Name bedeutet „die Wende“: Wenn dieser Stern in der Morgendämmerung erschien, sagten die Menschen, die Hitze habe sich gewendet und die Luft werde kühler. Die Station, an der du einer Sache eine neue Richtung gibst."},
 {n:"Avvâ",a:"der Rufende",y:"die Sterne an der Schulter der Jungfrau",
  u:["Aussaat","Aufbruch zu einer Reise","Verlobung und Heirat","Heilung","eine ältere Person um einen Gefallen bitten","Haare schneiden lassen"],b:[],
  h:"Sterne, die von der Schulter der Jungfrau rufen. Die Alten hielten diese Station für offen für fast alles: eine gute Nacht, um an eine Tür zu klopfen."},
 {n:"Simâk",a:"der Hochgehaltene",y:"die Ähre in der Hand der Jungfrau, Spica",
  u:["Verlobung und Heirat","Heilung","Arbeit auf dem Land","Arbeit und Partnerschaft","eine Seereise"],b:["eine lange Reise über Land"],
  h:"Die Ähre in der Hand der Jungfrau, Spica. Ein Erntestern; die Alten glaubten, dass Schritte in dieser Station Früchte tragen."},
 {n:"Gafr",a:"die Decke",y:"drei schwache Sterne am Saum der Jungfrau",
  u:["Arbeit mit Wasser und Brunnen","Umzug","Kaufen und Verkaufen","Arbeit"],b:["Reisen","Partnerschaft","Verlobung und Heirat"],
  h:"Drei schwache Sterne, die sich zu verstecken scheinen; der Name bedeutet „die Decke“. Die Station der unsichtbaren Arbeit, der Vorbereitung von Fundamenten und Wasser."},
 {n:"Zübânâ",a:"die Scheren",y:"die Scheren des Skorpions, heute die Schalen der Waage",
  u:["Arbeiten, Arbeit suchen"],b:["Reisen","eine große Vereinbarung","Aussaat","Verlobung und Heirat","Partnerschaft"],
  h:"Zwei Sterne, die einst als Scheren des Skorpions galten, heute die beiden Schalen der Waage. Die Station, an der du abwägst und ohne Eile wartest."},
 {n:"İklîl",a:"die Krone",y:"drei Sterne, wie eine Krone auf die Stirn des Skorpions gesetzt",
  u:["neue Kleidung","Bauen","Liebe zeigen","Heilung","Aufbruch zu einer Reise","einem Lebewesen ein Zuhause geben"],b:["Partnerschaft","ein Jobwechsel"],
  h:"Drei Sterne reihen sich wie eine Krone auf der Stirn des Skorpions. Die Station, an der du Dinge mit Liebe schmückst und einem Menschen zeigst, wie viel er dir bedeutet."},
 {n:"Kalb",a:"das Herz",y:"das rote Herz des Skorpions, Antares",
  u:["Bauen, Haus oder Grundstück","um eine Beförderung bitten","Aussaat","Heilung"],b:["Partnerschaft","ein Jobwechsel"],
  h:"Antares, das rote Herz des Skorpions. An Sommerabenden glüht er im Süden wie ein Stück Glut. Die Station, an der du auf dein Herz hörst und etwas Solides beginnst."},
 {n:"Şevle",a:"der erhobene Schwanz",y:"der Stachel des Skorpions",
  u:["für dein Recht eintreten","Reisen über Land","Bäume pflanzen"],b:["Partnerschaft","ein Jobwechsel","eine Seereise"],
  h:"Der Stachel des Skorpions, in die Luft gereckt. Die Station, an der du standhaft bleibst und sagst, was gesagt werden muss."},
 {n:"Na'âim",a:"die Strauße",y:"acht Sterne im Schützen",
  u:["einem Lebewesen ein Zuhause geben"],m:["Reisen"],b:["Partnerschaft"],
  h:"Die Alten verglichen diese acht Sterne mit Straußen, die zum Ufer der Milchstraße hinuntergehen, um zu trinken, und dann zurückkehren. Die Station des Gehens und Wiederkommens, des Heimfindens."},
 {n:"Belde",a:"die leere Ebene",y:"eine kahle, sternarme Stelle über dem Schützen",
  u:["Bauen","Aussaat","ein großer Kauf"],b:["ein Jobwechsel"],
  h:"Ein kahles Stück Himmel mit wenigen Sternen; der Name bedeutet „die leere Ebene“. Auch Leere hat ihren Platz: Sie schafft Raum, damit etwas Neues entstehen kann."},
 {n:"Sa'd-ı Zâbih",a:"das Glück dessen, der opfert",y:"die Sterne an den Hörnern des Steinbocks",
  u:["Heilung","Aufbruch zu einer Reise","Partnerschaft"],b:["Verlobung und Heirat","ein Jobwechsel"],
  h:"Die erste der vier „Glücks“-Stationen. Die Alten glaubten, dass sich das Glück langsam öffnet, während der Mond durch sie zieht."},
 {n:"Sa'd-ı Bül'a",a:"das Glück des Verschlingers",y:"die Sterne am Kopf des Wassermanns",
  u:["neue Kleidung","Partnerschaft","Heilung"],b:["Verlobung und Heirat","Reisen","etwas in Verwahrung geben"],
  h:"Ihr Name kommt von einem Stern, der seinen Nachbarn zu verschlucken scheint. Die Station, an der du etwas aufnimmst, es sich setzen lässt und zur Ruhe kommst."},
 {n:"Sa'd-ı Su'ûd",a:"das Glück der Glücke",y:"die Schulter des Wassermanns",
  u:["Heilung","Arbeiten","sich von einer Last befreien"],m:["Reisen"],b:["Verlobung und Heirat","Partnerschaft"],
  h:"Ihr Name bedeutet „das Glücklichste vom Glück“. Man sagte, wenn sie aufging, wurde der Winter milder und der Regen brachte Fülle."},
 {n:"Sa'd-ı Ahbiye",a:"das Glück der Zelte",y:"der Wasserkrug des Wassermanns",
  u:["das Zuhause sichern","eine langsame, aber sichere Reise"],b:["Verlobung und Heirat","Aussaat","Partnerschaft","ein Jobwechsel"],
  h:"Man sagte, wenn diese Sterne aufgingen, kämen die Tiere unter der Erde aus ihren Bauen; der Name selbst kommt von Zelten. Die Station, an der du an dein eigenes Dach, dein eigenes Nest denkst."},
 {n:"Ferg-i Mukaddem",a:"die erste Tülle des Eimers",y:"zwei Sterne des geflügelten Pferdes (Pegasus)",
  u:["Arbeiten","Bauen","Aufbruch zu einer Reise"],b:["Verlobung und Heirat","Partnerschaft"],
  h:"Die Öffnung des großen Eimers am Himmel. Die Alten empfanden diese Station als die Zeit, sich an die Arbeit zu machen und die Mühe fließen zu lassen."},
 {n:"Ferg-i Muahhar",a:"die zweite Tülle des Eimers",y:"die Sterne, wo Pegasus und Andromeda sich treffen",
  u:["Aussaat","Handel","Verlobung und Heirat"],b:["Reisen","ein Jobwechsel","Geld verleihen oder leihen"],
  h:"Die andere Öffnung des Eimers. Der Ort, an dem fließendes Wasser die Erde erreicht: eine gute Station, damit Gepflanztes Wurzeln schlägt."},
 {n:"Reşâ",a:"das Brunnenseil",y:"in der Andromeda, der Bauch des Fisches (Batnü'l-Hût)",
  u:["Handel","Aussaat","Heilung","Verlobung und Heirat"],m:["Reisen"],b:["Geld verleihen oder leihen","Partnerschaft"],
  h:"Die letzte Station des Mondes; ihr Name bedeutet „das Brunnenseil“, ihr anderer Name „der Bauch des Fisches“. Danach kehrt der Mond nach Şerateyn zurück, und der Kreis schließt sich. Wie das Seil, das Wasser aus dem Brunnen zieht, ist ihr Ende an einen Anfang geknüpft."}
 ]};
return T})();
if(typeof module!=="undefined")module.exports=TUT_DE;
/* Yedi Gök — interface text (V0.8.4), German. Same keys as ui_tr.js; see the notes there.
   Reader addressed with «du»; gender-neutral sentences. Buttons, tabs and labels kept short for the 320 px phone view
   (long compounds get a soft hyphen \u00ad where they stand alone in a narrow box).
   LC: casing rules (toLocaleUpperCase), LOC: date and time format (toLocaleDateString). */
var UI_DE=(function(){
return {LC:"de",LOC:"de-DE",
/* ---- fixed text on the page ---- */
dom:{
 h1:"Yedi Gök",
 sub:"Sieben Himmel: dein Geburtshoroskop, Tages- und Jahresdeutungen und Tarot. Der Name stammt von den sieben Himmeln der alten Sternkunde. Alles wird in diesem Browser berechnet; nichts, was du eingibst, wird irgendwohin gesendet.",
 nav_label:"Bereich",
 gok:"☉︎ Himmelskarte",
 gun:"☼︎ Rad des Tages",
 tut:"◐︎ Finsternisse",
 kut:"§ Bibliothek",
 tarot:"✦ Tarot",
 rapor:"☷ Mein Himmelsbericht",
 tnav_fal:"Karten legen",
 tnav_senin:"Deine Karten",
 tnav_sozluk:"Kartenlexikon",
 tnav_gecmis:"Verlauf",
 tnav_album:"Kartenalbum",
 step_1_tv_fal:"1 · Was möchtest du die Karten fragen?",
 tq_placeholder:"Schreib deine Frage oder lass das Feld leer. Die Karten sprechen auch ohne Frage.",
 tqs_sum:"Beispielfragen",
 step_2_tv_fal:"2 · Legung",
 step_3_tv_fal:"3 · Welches Thema?",
 ttop_genel:"Allgemein",
 ttop_ask:"Liebe",
 ttop_is:"Beruf",
 ttop_para:"Geld",
 trev:" Umgekehrte Karten zulassen",
 tshuf:"Karten mischen",
 tundo:"Rückgängig",
 tauto:"Für mich ziehen",
 tout_empty:"Schreib deine Frage (oder lass sie leer), wähle Legung und Thema und drück dann auf <b>Karten mischen</b>. Alle 78 Karten liegen offen vor dir; wähle deine mit deiner Frage im Sinn und dreh sie dann eine nach der anderen um.",
 tss_placeholder:"Karte suchen: deutscher oder englischer Name (z. B. Turm, tower)",
 gecmis_h:"Frühere Legungen",
 thclr:"Alle löschen",
 rsel_h:"Mein Himmelsbericht",
 lbl_rpart:"Mit wem?",
 lbl_rrel:"Beziehung",
 rrel_ask:"Liebe",
 rrel_arkadas:"Freundschaft",
 rrel_aile:"Familie",
 rrel_is:"Geschäft",
 lbl_ry0:"Ab welchem Jahr?",
 rmake:"Bericht erstellen",
 rpdf:"Als PDF speichern",
 rfile:"Als Datei teilen",
 rshare:"✧ Harmoniekarte",
 rback:"← Zurück zur Auswahl",
 skt:"Karte zum Teilen",
 skx:"Schließen",
 skf_story:"Story 9:16",
 skf_post:"Post 4:5",
 sknl:"Namen zeigen",
 sks:"Teilen",
 skd:"Bild speichern",
 gneed_h:"Rad des Tages",
 gneed_p:"Glücksstunden, die Farbe des Tages und „Wofür ist heute ein guter Tag?“ richten sich nach deinen Geburtsdaten. Gib sie zuerst im Bereich Himmelskarte ein oder probier das Beispiel aus.",
 gneed_gok:"Daten eingeben",
 gneed_ornek:"Beispiel ansehen",
 step_1_f:"1 · Für wen?",
 lbl_ad:"Vorname",
 lbl_soyad:"Nachname",
 lbl_tarih:"Geburtsdatum",
 lbl_saat:"Geburtszeit",
 saatyok:" Ich kenne meine Geburtszeit nicht (dann gilt 12:00; Aszendent und Häuser werden nicht berechnet)",
 lbl_yer:"Geburtsort",
 yer_placeholder:"Stadt oder Ort eingeben, z. B. Berlin",
 yerinfo:"Noch nicht gewählt",
 manual_sum:"Nicht in der Liste? Koordinaten von Hand eingeben",
 lbl_lat:"Breite (Nord +)",
 lbl_lon:"Länge (Ost +)",
 lbl_tz:"Zeitzone",
 lbl_cins:"Geschlecht (optional)",
 cins_bos:"Keine Angabe",
 cins_K:"Weiblich",
 cins_E:"Männlich",
 cins_not:"Wird nur im chinesischen System verwendet: für den Partnerstern und die zehnjährigen Glücksphasen.",
 submit:"Deutung zeigen",
 kaydet:"Als Profil speichern",
 ornek:"Beispiel: Deniz",
 sil:"Profil löschen",
 yedek_sum:"Profil-Sicherung",
 yedek_p:"Profile und frühere Legungen werden nur in diesem Browser gespeichert. Um sie auf einen anderen Computer oder ein anderes Handy zu bringen, exportiere sie in eine Datei und importiere sie dort.",
 disa:"Exportieren",
 iceb:"Importieren",
 kodin_placeholder:"Profil-Link oder Code einfügen",
 kodekle:"Per Code hinzufügen",
 paylasd_sum:"Teilen · auf anderes Gerät",
 ayard_sum:"Einstellungen",
 quick_h:"Schnellmenü",
 qedit:"Bearbeiten",
 qadd:"+ Auswahl hinzufügen",
 step_2_m_gok:"2 · Was möchtest du lesen?",
 kinds_gun:"Heute",
 kinds_yarin:"Morgen",
 kinds_hafta:"Diese Woche",
 kinds_ay:"Dieser Monat",
 kinds_yil:"Dieses Jahr",
 kinds_gelecek:"Nächstes Jahr",
 kinds_dogum:"Geburtshoroskop",
 lbl_seldate:"Anderes Datum:",
 step_3_m_gok:"3 · Aus welcher Sicht?",
 persps_ay:"Mondzeichen",
 persps_ay2:"Klassisches Horoskop nach deinem Mondzeichen",
 persps_yuk:"Aszendent",
 persps_yuk2:"Klassisches Horoskop nach deinem Aszendenten",
 persps_bati:"Westlich",
 persps_bati2:"Dein Geburtshoroskop und die Transite der Planeten",
 persps_vedik:"Vedisch",
 persps_vedik2:"Indisch: Nakshatra, Tara und Dasha-Perioden",
 persps_cin:"Chinesisch",
 persps_cin2:"BaZi: die Säulen von Tag und Monat",
 persps_japon:"Japanisch",
 persps_japon2:"Neun-Sterne-Ki: der Stern des Tages und dein Palast",
 persps_num:"Numerologie",
 persps_num2:"Deine persönlichen Tages-, Monats- und Jahreszahlen",
 persps_hepsi:"Alles in einem",
 persps_hepsi2:"Alle Systeme auf einem Bildschirm, mit Punkten für jeden Tag",
 step_4_m_gok:"4 · Welches Thema?",
 topics_genel:"Allgemein",
 topics_ask:"Liebe",
 topics_is:"Beruf",
 topics_para:"Geld",
 topics_sag:"Energie",
 out_empty:"Gib links deine Daten ein und drück auf <b>Deutung zeigen</b>. Zum Ausprobieren nimm den Knopf <b>Beispiel: Deniz</b>. Sobald du einmal gelesen hast, passt sich die Deutung sofort an, wenn du Zeitraum oder Sicht änderst.",
 footer:"Astrologie und Numerologie sind symbolische Systeme; diese Deutungen sind zur Unterhaltung und zum Nachdenken über dich selbst gedacht. Der Bereich Energie ist keine medizinische Vorhersage. Rechenkern: Astronomy Engine (MIT-Lizenz, Don Cross). Städtedaten: GeoNames (CC BY 4.0). Weltkarte: Natural Earth (gemeinfrei). Mondstationen, die sieben Himmel und das Tefviz-name: Erzurumlu İbrahim Hakkı, Marifetname (1757, gemeinfrei); die Erläuterungen sind neu geschrieben. Geschichten der Sternzeichen: neu erzählt nach den alten Überlieferungen von Aratos, Eratosthenes und Hyginus. Tropischer Tierkreis, Placidus-Häuser (Porphyry innerhalb des Polarkreises), wahrer Mondknoten. Zeitzonen und Sommerzeit-Verlauf stammen aus der Zeitzonen-Datenbank des Browsers. Tarotbilder: das Rider–Waite–Smith-Deck, 1909, gezeichnet von Pamela Colman Smith (gemeinfrei; Scans von Steve P., steve-p.org). Hintergründe, Kartenrückseite und Symbol: mit KI erstellt.",
 totop_label:"Nach oben",
 totop_title:"Nach oben"
},
/* ---- main script (app.html) ---- */
app:{
 /* date and number formats: German «17. Dezember 2026», «17.12.2026», «50 %» */
 tarih:(d,ay,y)=>`${d}. ${ay} ${y}`,
 tarihNum:iso=>iso.split("-").reverse().join("."),
 yuzde:n=>`${n}\u00a0%`,
 /* place of birth search */
 listedenSec:"Aus der Liste wählen",
 /* birth chart and tables */
 big3:["Sonne","Mond","Aszendent"],
 ev:n=>`${n}. Haus`,
 ayBelirsiz:"Zeit unbekannt, kann um ±6° abweichen",
 doguUfku:"Osthorizont",
 haritaH:"Horoskop und Tabellen",
 saatYok12:"(Zeit unbekannt, 12:00)",
 saatYokNot:"Da die Geburtszeit unbekannt ist, werden Aszendent, Häuser und Rad nicht gezeigt. Die Zeichen der Planeten und die Aspekte gelten trotzdem.",
 cark:"Rad des Geburtshoroskops",
 gezegenler:"Planeten",
 thCisim:"Himmelskörper",
 thBurc:"Zeichen",
 thDerece:"Grad",
 thEv:"Haus",
 evBaslari:"Häuserspitzen",
 acilar:"Aspekte",
 /* form checks */
 errAd:"Bitte gib einen Vornamen ein.",
 errTarih:"Bitte gib ein Geburtsdatum ein.",
 errSaat:"Bitte gib eine Geburtszeit ein (oder setz das Häkchen, wenn du sie nicht kennst).",
 errYer:"Wähle den Geburtsort aus der Liste oder gib die Koordinaten von Hand ein.",
 yorumHata:m=>`Die Deutung konnte nicht berechnet werden: ${m}`
,
 /* profile form and buttons */
 secilmedi:"Noch nicht gewählt",
 yeniKisi:"+ Neue Person",
 profSil:"Profil löschen",
 silTekrar:"Wirklich löschen?",
 kaydetDegis:"Änderungen speichern",
 kaydetProf:"Als Profil speichern",
 kayitYok:"Der Browser erlaubt kein Speichern; das Profil bleibt nur für diese Sitzung.",
 hesapHata:m=>`Berechnung nicht möglich: ${m}`,
 yeniKisiBos:"Gib die Daten der neuen Person ein und drück auf <b>Deutung zeigen</b>. Damit sie bleiben, drück auf <b>Als Profil speichern</b>.",
 degisKaydedildi:"Änderungen gespeichert.",
 kaydedildi:ad=>`${ad} ist gespeichert. Beim nächsten Öffnen geht es direkt mit der Deutung los.`,
 silindi:ad=>`${ad} wurde gelöscht.`,
 farkli:"Diese Angaben weichen vom gespeicherten Profil ab. Drück auf „Änderungen speichern“, um sie zu behalten.",
 /* quick menu (shortcuts) */
 kisayolYok:"Noch keine Kurzwahl. Wähle unten Zeitraum, Sicht und Thema und drück dann auf „Auswahl hinzufügen“.",
 bitti:"Fertig",
 duzenle:"Bearbeiten",
 kisaVar:"Diese Kurzwahl gibt es schon.",
 kisaMax:"Du kannst bis zu 12 Kurzwahlen anlegen.",
 eklendi:k=>`Hinzugefügt: ${k}`,
 /* profile backup */
 profYok:"Noch keine gespeicherten Profile.",
 yedekBaslik:"Sicherung von Yedi Gök",
 yedekPaylasildi:"Sicherung geteilt. Öffne sie auf dem anderen Gerät über Profil → Profil-Sicherung → Importieren.",
 disaOk:n=>`${n} ${n===1?"Profil":"Profile"} in eine Datei exportiert (Ordner „Downloads“).`,
 iceOk:(a,u,s,f)=>`${a} ${a===1?"Profil":"Profile"} hinzugefügt, ${u} aktualisiert${s?`, ${s} übersprungen (Angaben fehlen oder sind beschädigt)`:""}${f?`, ${f} ${f===1?"Legung":"Legungen"} hinzugefügt`:""}.`,
 kodHata:"Der Code ließ sich nicht lesen. Füg den ganzen Link oder Code ein.",
 profEk:(ad,guncel)=>guncel?`${ad} aktualisiert.`:`${ad} hinzugefügt.`,
 /* Profile → Share: sharing the app and the profile */
 shr:{
  appH:"App teilen",
  appP:"Lass die andere Person diesen Code mit der Handykamera scannen: Die App öffnet sich und lässt sich von dort zum Startbildschirm hinzufügen. Oder schick den Link einfach per Nachricht.",
  qrApp:"QR-Code der App",
  gonder:"Link senden",
  kopyala:"Link kopieren",
  profH:"Profil auf ein anderes Gerät bringen",
  profP:"Um es vom Computer aufs Handy oder von Handy zu Handy zu bringen, scanne den Code mit der Kamera des anderen Geräts. Die Daten reisen im #-Teil der Adresse und werden nie an einen Server gesendet.",
  qrGoster:"Profil-QR-Code zeigen",
  qrGizle:"Profil-QR-Code ausblenden",
  profGonder:"Profil-Link senden",
  kodKopyala:"Code kopieren",
  profOnce:"Speichere zuerst ein Profil; dann kannst du es von hier auf ein anderes Gerät bringen.",
  appTitle:"Yedi Gök · Sieben Himmel",
  appText:"Dein Geburtshoroskop, tägliche Deutungen und Tarot aus sieben Blickwinkeln. Lässt sich aufs Handy installieren und funktioniert offline.",
  /* p: shared, k: copied */
  bagOk:{p:"Link geteilt.",k:"Link kopiert."},
  profBagOk:{p:"Profil-Link geteilt.",k:"Profil-Link kopiert."},
  kopyaYok:url=>`Kopieren nicht möglich; die Adresse lautet: ${url}`,
  profTitle:"Yedi-Gök-Profil",
  profText:ad=>`Profil von ${ad}: Wenn du diesen Link öffnest, wird es zur App hinzugefügt.`,
  kodOk:"Code kopiert. Füg ihn auf dem anderen Gerät unter Profil → Profil-Sicherung → Per Code hinzufügen ein.",
  kopyalanamadi:"Kopieren nicht möglich."
 },
 /* profile link window on opening (#p=…); the name in eklendiH comes HTML-escaped */
 pi:{
  hataH:"Der Profil-Link ließ sich nicht öffnen",
  hataP:"Der Link wurde vielleicht unvollständig oder beschädigt kopiert. Bitte die Person, ihn noch einmal zu schicken.",
  tamam:"OK",
  geldiH:"Ein Profil ist angekommen",
  soru:"Auf diesem Gerät hinzufügen? Die Daten bleiben nur auf diesem Gerät.",
  ekle:"Hinzufügen",
  vazgec:"Abbrechen",
  kopyalandi:"Kopiert ✓",
  kopyalanamadi:"Nicht kopiert",
  eklendiH:ad=>`${ad} hinzugefügt`,
  iosP:"Wenn du die App vom Startbildschirm nutzt, füg es auch dort hinzu: Kopiere den Code und füg ihn in der App unter <b>Profil → Profil-Sicherung → Per Code hinzufügen</b> ein."
 },
 /* tarot: reading */
 gununKarti:"Tageskarte zeigen",
 karistir:"Karten mischen",
 kart:n=>`Karte ${n}`,
 tSec:(n,k)=>`Wähle ${n} ${n===1?"Karte":"Karten"} mit deiner Frage im Sinn · ${k}/${n}`,
 tHazir:"Deine Karten sind bereit …",
 yenidenCek:"Neu ziehen",
 yeniSoru:"Neue Frage",
 /* tarot: your cards; the name in seninH comes HTML-escaped */
 seninBos:"Dieser Bereich arbeitet mit deinem gespeicherten Profil. Gib deine Daten im Bereich <b>Himmelskarte</b> ein und drück auf <b>Als Profil speichern</b>.",
 seninRk:"Deine Karten",
 seninH:ad=>`${ad}, die Tarotkarten, die dich beschreiben`,
 seninP:"Dein Geburtsdatum, deine Zeichen und die persönliche Zahl dieses Jahres, mit ihren Entsprechungen im Tarot. Tipp auf eine Karte, um sie im Lexikon zu öffnen.",
 /* tarot: dictionary filter (order: all, major arcana, cups, wands, swords, pentacles) */
 sf:["Alle","Große Arkana","Kelche","Stäbe","Schwerter","Münzen"]
,
 /* tarot: dictionary and past readings */
 kartYok:"Keine Karte passt zu dieser Suche.",
 onceki:"← Zurück",
 sonraki:"Weiter →",
 ters:" (umgekehrt)",
 silAria:"Löschen",
 falYok:"Noch keine gespeicherten Legungen. Jede Legung wird hier aufbewahrt (nur in diesem Browser).",
 tumunuSil:"Alle löschen",
 /* My Sky Report */
 uyumOnce:"Für eine Harmonie-Deutung füg zuerst ein zweites Profil hinzu (Profil → Neue Person oder per QR-Code).",
 saatBilinmiyor:"Zeit unbekannt",
 bolumSec:"Wähle mindestens einen Abschnitt.",
 uyumKim:"Wähle für die Harmonie-Deutung aus, mit wem.",
 raporHata:m=>`Der Bericht konnte nicht erstellt werden: ${m}`,
 yazdirHata:"Drucken ließ sich nicht öffnen; du kannst den Bericht mit „Als Datei teilen“ speichern und im Browser drucken.",
 yazdirIos:"Wenn sich Drucken nicht öffnet: Als Datei teilen → In Safari öffnen → Teilen → Drucken.",
 yazdirPdf:"Wähle im Druckfenster „Als PDF speichern“ als Ziel.",
 raporDosya:"bericht",          /* rapor dosyasının adı: yedigok_<bu>_<ad>_<tarih>.html */
 raporIndi:"Berichtsdatei heruntergeladen: Du kannst sie im Browser öffnen, lesen, teilen oder drucken.",
 /* short dates: card album (first three letters of the month), share card */
 gunAyK:(d,ay)=>`${d}. ${ay.slice(0,3)}`,
 gunAy:(d,ay)=>`${d}. ${ay}`,
 gunHafta:(gunAy,hg)=>`${hg}, ${gunAy}`,
 /* Wheel of the Day, eclipses, Library; the message in error texts comes HTML-escaped */
 dogumYerin:"dein Geburtsort",
 istanbul:"Istanbul",
 gunHata:m=>`Das Rad des Tages konnte nicht berechnet werden: ${m}`,
 tutHata:m=>`Die Finsternisse konnten nicht berechnet werden: ${m}`,
 kutHata:m=>`Die Bibliothek ließ sich nicht öffnen: ${m}`,
 /* Settings: language choice (written in two languages, so anyone can find it) */
 dilH:"Sprache · Language"
},
/* ---- phone view (mobile.js) ---- */
mob:{
 geri:"Zurück",
 bolumler:"Bereiche",
 /* bottom tabs (keep short: five tabs on a 320 px screen) */
 tab:{ana:"Start",yorum:"Deutung",tarot:"Tarot",profil:"Profil",paylas:"Teilen"},
 /* screen titles (keep the order of the screens) */
 T:{ana:"Yedi Gök",zaman:"Wann?",aci:"Welche Sicht?",konu:"Welches Thema?",yorum:"Deutung",tmenu:"Tarot",tsoru:"Was möchtest du die Karten fragen?",tacilim:"Legung",tkonu:"Thema",tdeste:"Wähle deine Karten",tfal:"Deine Legung",tsenin:"Deine Karten",tsozluk:"Kartenlexikon",tgecmis:"Frühere Legungen",profil:"Profil",paylas:"Teilen",rapor:"Himmelsbericht",gun:"Rad des Tages",talbum:"Dein Kartenalbum",tut:"Finsternisse",kut:"Bibliothek"},
 /* reading steps */
 needP:"Für Deutungen brauchst du zuerst deine Geburtsdaten.",
 profOlustur:"Profil anlegen",
 ornekDene:"Beispiel ansehen",
 ileri:"Weiter →",
 yorumGoster:"Deutung zeigen →",
 /* tarot menu: [title, subtitle]; order: read, card of the day, your cards, dictionary, album, past */
 tmenu:[["Karten legen","Frage, Legung und Karten wählen"],["Tageskarte","Bleibt den ganzen Tag gleich"],["Deine Karten","Deine Geburts- und Zeichenkarten"],["Kartenlexikon","Die Bedeutung aller 78 Karten"],["Kartenalbum","Sammle die Karten von 21 Tagen"],["Verlauf","Deine früheren Legungen"]],
 dmBuyuk:"Große Arkana",
 dmTum:"Ganzes Deck",
 dhint:"← Seitlich wischen: Alle 78 Karten sind hier →",
 /* profile summary; the name in duzenliyorsun comes HTML-escaped */
 duzenle:"Daten bearbeiten",
 duzenliyorsun:ad=>`Du bearbeitest die Daten von <b>${ad}</b>. Wenn du fertig bist, drück auf <b>Änderungen speichern</b>.`,
 vazgec:"Abbrechen",
 yeniKisi:"Neue Person",
 yeniKisiP:"Gib die Geburtsdaten ein und drück auf <b>Als Profil speichern</b>; dann startet die App jedes Mal mit deiner Deutung.",
 /* home screen install hint */
 iosH:"Aufs iPhone holen",
 iosP:"Tippe auf <b>Teilen</b> (das Quadrat mit dem Pfeil nach oben) und wähle <b>Zum Home-Bildschirm</b>. Die App öffnet sich dann mit eigenem Symbol und funktioniert auch offline. Leg dein Profil nach der Installation in der App an; Daten aus Safari werden nicht übernommen.",
 kurH:"Aufs Handy holen",
 kurP:"Füg die App zum Startbildschirm hinzu; sie öffnet sich mit eigenem Symbol und funktioniert auch offline.",
 yukle:"App installieren",
 gizle:"Ausblenden",
 /* home tiles: [title, subtitle]; order: Wheel of the Day, Report, Sky events, Library, New reading, Card of the day, Read the cards, Share */
 ana:[["Rad des Tages","Glücksstunden, Farbe des Tages, wofür heute ein guter Tag ist, und der Mondkalender"],["Mein Himmelsbericht","Dein Horoskop, die nächsten 3 Jahre, deine Zahlen und der Blick des Ostens; als PDF speichern"],["Himmels\u00adereignisse","Rückläufige Planeten, Vollmonde, Sonnenwenden, Tagundnachtgleichen und Finsternisse; dazu das Haus, in das sie bei dir fallen"],["Bibliothek","Geschichten der Sternzeichen, Himmelsmärchen und Texte aus dem Marifetname"],["Neue Deutung","Zeitraum, Sicht und Thema wählen"],["Tageskarte","Eine Karte für heute"],["Karten legen","Stell deine Frage, wähle deine Karten"],["Teilen","Die App oder dein Profil senden"]],
 hosH:"Willkommen",
 hosP:"Gib deine Geburtsdaten einmal ein, dann startet die App jedes Mal mit deiner Tagesdeutung. Alles wird auf diesem Handy berechnet; deine Daten werden nirgendwohin gesendet.",
 bugunTum:"Die ganze Deutung für heute →"
},
/* ---- share cards (share.js) ---- */
share:{
 /* top and bottom lines of the card; head is written in spaced capitals */
 head:"✦  YEDI GÖK  ✦",
 foot:"Yedi Gök · der Himmel aus sieben Blickwinkeln",
 /* match percentage: German puts a (non-breaking) space before % */
 yuzde:n=>`${n}\u00a0%`
},
/* ---- profiles (profiles.js) ---- */
prof:{
 /* period name of a quick-menu shortcut (key: period + offset) */
 kc:{gun0:"Heute",gun1:"Morgen",hafta0:"Diese Woche",ay0:"Dieser Monat",yil0:"Dieses Jahr",yil1:"Nächstes Jahr",dogum0:"Geburtshoroskop"},
 /* errors when importing a backup file */
 errJson:"Die Datei ließ sich nicht lesen (kein JSON).",
 errBos:"In dieser Datei wurden keine Profile gefunden."
}
}})();
if(typeof module!=="undefined")module.exports=UI_DE;
/* Yedi Gök — interface text inside the modules (V0.8.4), German. Same keys as ui_mod_tr.js; see the notes there.
   Turkish suffix helpers are replaced by German ones: dates «17. Dezember», «Donnerstag, 17. Dezember», headings «Dezember 2027»;
   genitive of names «Annas Himmel», «Deniz’ Sonne»; Sun and Moon get their article where German needs it («die Sonne», «der Mond»).
   Natal points are built from LANG.PL[x].n with the right article («deiner Geburts-Sonne», «deinem Geburts-Mond»),
   so sentences do not depend on the case of a ready-made phrase. Reader addressed with «du», gender-neutral sentences.
   German nouns are capitalised: where the engine lower-cases an inserted word (tagKig, peT, uyNote, uyTitle), it is capitalised again here. */
var UIM_DE=(function(){
const S=v=>String(v==null?"":v);
const cap=s=>{s=S(s);return s.charAt(0).toLocaleUpperCase("de")+s.slice(1)};
const lc1=s=>{s=S(s);return s.charAt(0).toLocaleLowerCase("de")+s.slice(1)};
/* month name as given by LANG.MON / MON (nominative, «Dezember»); any leading «im»/«der» is dropped */
const mo=s=>cap(S(s).replace(/^(?:im|der|den|des)\s+/i,""));
/* genitive of a name: «Anna» → «Annas», «Deniz» → «Deniz’», «Hans» → «Hans’» */
const gen=w=>{w=S(w);return /(?:s|ß|x|z|ce)$/i.test(w)?`${w}’`:`${w}s`};
const dat=w=>w;          /* German needs no suffix; the caller writes «bis zum …» itself */
const ve=(a,b)=>`${a} und ${b}`;
const list=a=>a.length>1?a.slice(0,-1).join(", ")+" und "+a[a.length-1]:a.join("");
const pct=n=>`${n}\u00a0%`;
/* planet names (German display name or Turkish key, with or without article) */
const PDE={"Güneş":"Sonne","Ay":"Mond","Merkür":"Merkur","Venüs":"Venus","Mars":"Mars","Jüpiter":"Jupiter","Satürn":"Saturn","Uranüs":"Uranus","Neptün":"Neptun","Plüton":"Pluto","Kuzey Düğüm":"Nordknoten","Yükselen":"Aszendent"};
const bare=p=>S(p).replace(/^(?:der|die|das|dem|den|des)\s+/i,"");
const nm=p=>{const b=bare(p);return PDE[b]||b};
/* grammatical gender: f = Sonne, Venus; n = MC; everything else masculine */
const GF={"Sonne":"f","Venus":"f","MC":"n","Medium Coeli":"n","IC":"n"};
const gg=p=>GF[nm(p)]||"m";
/* «die Sonne», «der Mond», «der Nordknoten», «Mars» */
const ART={"Sonne":"die Sonne","Mond":"der Mond","Nordknoten":"der Nordknoten","Aszendent":"der Aszendent","MC":"das MC"};
const art=p=>ART[nm(p)]||nm(p);
const cart=p=>cap(art(p));
/* natal point in the dative: «deiner Geburts-Sonne», «deinem Geburts-Mond», «deinem Geburts-MC» */
const natD=P=>{if(!P)return "";const n=nm(P.n||P.np||"");return `${gg(n)==="f"?"deiner":"deinem"} Geburts-${n}`};
/* Chinese animals in the genitive: «Jahr des Pferdes», «Jahr der Ratte» (Turkish keys accepted too) */
const ANG={"Ratte":"der Ratte","Büffel":"des Büffels","Ochse":"des Ochsen","Tiger":"des Tigers","Hase":"des Hasen","Drache":"des Drachen","Schlange":"der Schlange","Pferd":"des Pferdes","Ziege":"der Ziege","Schaf":"des Schafs","Affe":"des Affen","Hahn":"des Hahns","Hund":"des Hundes","Schwein":"des Schweins",
 "Fare":"der Ratte","Öküz":"des Büffels","Kaplan":"des Tigers","Tavşan":"des Hasen","Ejderha":"des Drachen","Yılan":"der Schlange","At":"des Pferdes","Keçi":"der Ziege","Maymun":"des Affen","Horoz":"des Hahns","Köpek":"des Hundes","Domuz":"des Schweins"};
const jahrDes=a=>ANG[bare(a)]?`Jahr ${ANG[bare(a)]}`:`Jahr: ${a}`;
const yrs=n=>n===1?"Jahr":"Jahre";
return {
LC:"de",Q:["„","“"],
dec:",",
pct,ve,list,gen,dat,
merhaba:ad=>`Hallo, ${ad}`,   /* home screen title on the phone */
asp:{"kavuşum":"Konjunktion","altmışlık":"Sextil","kare":"Quadrat","üçgen":"Trigon","karşıt":"Opposition"},
MON:["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],
WD:["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],          /* getDay() order */
WDS:["Mo","Di","Mi","Do","Fr","Sa","So"],                                                 /* calendar header, from Monday */
dayMon:(d,mon)=>`${d}. ${mo(mon)}`,            /* «15. März» */
monYear:(mon,y)=>`${mo(mon)} ${y}`,            /* «März 2027» */

/* ================= TAROT (tarot.js) ================= */
tarot:{
 /* work and money words, filtered out of a card's keywords in love readings */
 ISW:/\bTeam\b|Budget|Beförderung|befördert|\bChef\b|Vorgesetzt|Zahlungseingang|Inkasso|\bInvestition|Geldanlage|\bRechnung|Arbeitsplatz|\bBüro|\bKolleg|Karriere|\bGehalt|\bLohn\b|\bGeschäft|\bFirma|\bKunde\b|\bKundin/i,
 /* health question: if the user's question contains these, no yes/no answer is given */
 SAGQ:/Gesundheit|gesund|krank|Krankheit|Erkrankung|\bArzt|Ärzt|Krankenhaus|Klinik|Spital|schwanger|Schwangerschaft|\bBaby|Entbindung|\bGeburt\b|Operation|operiert|\bOP\b|Behandlung|Therapie|Diagnose|Befund|Blutwerte|Laborwerte|Medikament|Tablette|Krebserkrankung|Krebsdiagnose|Tumor|heilen|Heilung|genesen|Genesung|gesund werden/i,
 /* positions of the time spreads; «Thema des Monats» and «Thema des Jahres» must also stand in TAROT.ROLE under the "theme" key */
 posDay:(wd,dm)=>`${wd}, ${dm}`,
 todayE:"Die Energie von heute.",dayE:"Die Energie dieses Tages.",
 monthTheme:"Thema des Monats",monthThemeD:"Die Grundenergie der nächsten vier Wochen.",
 week:(k,a,b)=>`Woche ${k} · ${a}–${b}`,weekE:"Die Energie dieser Woche.",
 yearTheme:"Thema des Jahres",yearThemeD:"Die Grundenergie der nächsten 12 Monate.",
 monthE:"Die Energie dieses Monats.",
 /* reading */
 revTag:" (umgekehrt)",
 rk:s=>`Tarot · ${s}`,
 cardAria:(i,p)=>`Karte ${i}: ${p}`,
 dayCard:(n,c)=>`${n?n+", d":"D"}eine Karte für heute: ${c}`,
 theirView:(c,t)=>` Wie diese Person dich sieht, zeigt ${c}: ${t}`,
 inShort:t=>` Kurz gesagt: ${t}`,
 /* card dictionary */
 elOf:e=>`Element: ${cap(e)}`,
 major:"Große Arkana",minor:"Kleine Arkana · ",
 up:"Aufrecht",rev:"Umgekehrt",byTopic:"Nach Themen",love:"Liebe:",work:"Beruf:",money:"Geld:",
 yn:(a,b)=>`Ja / Nein: aufrecht ${a}, umgekehrt ${b}.`,
 /* your cards */
 SIGNS:["Widder","Stier","Zwillinge","Krebs","Löwe","Jungfrau","Waage","Skorpion","Schütze","Steinbock","Wassermann","Fische"],
 bcT:"Deine Geburtskarte",bcW:l=>`Die Quersumme deines Geburtsdatums ergibt ${l.join(" → ")}. Das ist die Grundenergie, die du dein Leben lang in dir trägst.`,
 bc2T:"Deine zweite Geburtskarte",bc2W:"Die Karte, die entsteht, wenn die Zahl deiner Geburtskarte auf eine Ziffer gebracht wird: die innere Stütze deiner Grundenergie.",
 sunT:s=>`Dein Sonnenzeichen: ${s}`,sunW:"Die Entsprechung deines Zeichens im Tarot: die Karte deines Wesenskerns und deiner Hauptrichtung im Leben.",
 moonT:s=>`Dein Mondzeichen: ${s}`,moonW:"Die Karte deiner seelischen Bedürfnisse und deiner inneren Welt.",
 ascT:s=>`Dein Aszendent: ${s}`,ascW:"Die Karte der Energie, die du ausstrahlst, und des ersten Eindrucks, den du machst.",
 pyT:y=>`Die Karte des Jahres ${y}`,pyW:n=>`Deine persönliche Jahreszahl ist die ${n}: die wichtigste Lektion und das Thema dieses Jahres.`
},

/* ================= RAD DES TAGES (gun.js) ================= */
gun:{
 /* joins the "good for / not good for" reasons; mixed: one positive, one negative (two reasons at most) */
 joinWhy:(a,mixed)=>mixed?a.join(", aber "):list(a),
 /* day heading: «Dienstag, 15. Dezember» */
 gdate:(d,mon,wd)=>`${wd}, ${d}. ${mo(mon)}`,
 dayAria:(d,mon,ph,loc)=>`${d}. ${mo(mon)}: ${ph}, Mond ${loc}`,
 atTime:(n,t)=>`${n} um ${t} Uhr.`,
 placePh:"z. B. Berlin",
 /* colour of the day: «Dienstag, Tag des Mars»; gen: GUN.GEN form («des Mars», «der Sonne») */
 wdOf:(wd,gen)=>`${wd}, Tag ${/^(?:der|des)\s/.test(S(gen))?gen:`des ${nm(gen)}`}`,
 /* current planetary hour: «Stunde der Venus (14:05–15:02)» */
 hourOf:(gen,a,b)=>`Stunde ${/^(?:der|des)\s/.test(S(gen))?gen:`des ${nm(gen)}`} (${a}–${b})`,
 /* angel numbers (numbers as nouns: «die Vier») */
 DN:["Null","Eins","Zwei","Drei","Vier","Fünf","Sechs","Sieben","Acht","Neun"],
 rep:n=>` ${n}-mal wiederholt, wird die Botschaft noch stärker.`,
 sumDigit:(dn,t)=>`Die ${dn} in der Quersumme: ${t}`
},

/* ================= BIBLIOTHEK (kutuphane.js) ================= */
kut:{
 END:/\s*(?:Gute Nacht|Schlaf gut)[.!…]?\s*$/,   /* the closing «Gute Nacht» of a bedtime story (the reader puts it on its own line) */
 title:(n,t)=>`${n}: ${t}`,
 gezArt:"(?:(?:der|die|Der|Die)\\s)?",          /* optional article before a planet name in the daily reading («: die Sonne», «: Venus») */
 gezEnd:"(?=[\\s'’.,:;)„“—<])"
},

/* ================= FINSTERNISSE UND HIMMELSEREIGNISSE (tutulma.js) ================= */
tut:{
 /* coverage, bare: «59 %» */
 pcA:n=>pct(n),
 /* time: «um 16:04 Uhr» */
 tmL:(t,h,m)=>`um ${t} Uhr`,
 /* «Dienstag, 15. Dezember 2026» */
 fdate:(d,mon,y,wd)=>`${wd}, ${d}. ${mo(mon)} ${y}`,
 dmy:(d,mon,y)=>`${d}. ${mo(mon)} ${y}`,
 /* duration: «2 Minuten 14 Sekunden» */
 dur:(m,s)=>m?`${m} ${m===1?"Minute":"Minuten"}${s?` ${s} ${s===1?"Sekunde":"Sekunden"}`:""}`:`${s} ${s===1?"Sekunde":"Sekunden"}`,
 placePh:"z. B. Berlin",
 /* «Vollmond im Löwen»: event name + LANG.LOC */
 nameIn:(n,loc)=>`${n} ${loc}`,
 /* «Dienstag um 14:05 Uhr» */
 wdTime:(wd,tm)=>`${wd} ${tm}`,
 storyOf:n=>`${n}: die Geschichte`
},

/* ================= BERICHT (report.js) ================= */
rap:{
 /* --- Chart: five signatures --- */
 sigStel:(loc,n,h)=>`${n} Planeten ${loc}${h?`, in deinem ${h}. Haus`:""}`,
 sigStelP:(names,center)=>`${cap(list(names.map(art)))} stehen im selben Zeichen. Hier liegt der Schwerpunkt deines Lebens: ${center}. Die Themen dieser Planeten mischen sich und werden gemeinsam stärker.`,
 sigAng:p=>`${nm(p)} an einer Achse`,
 sigAngP:(p,cn,o,pk)=>`${cart(p)} steht nur ${o}° von einer Achse deines Horoskops entfernt (${bare(cn[0])}). Planeten nahe den Achsen gehören zu den sichtbarsten Themen eines Horoskops: Das Thema ${pk} tritt in deinem Leben immer wieder hervor, vor allem hier: ${cn[1]}.`,
 /* two planet meanings and the aspect meaning (RAPOR.AK / RAPOR.UY.AK) */
 pairS:(a,b,ak)=>`${a} und ${b} ${ak}.`,
 /* --- Chart: cards --- */
 house:h=>`${h}. Haus`,
 nodesK:(a,b)=>`Mondknoten · ${a} – ${b}`,
 nodesH:"Die Richtung deines Wachstums in diesem Leben",
 /* --- Chart: section --- */
 wheelCap:"Links der Aszendent (AC), oben das MC. Korallenrote Linien sind spannungsvolle Aspekte, fliederfarbene harmonische.",
 sigH:"Die fünf Signaturen deines Horoskops",
 calcH:"Wie wurde dieses Horoskop berechnet?",
 porph:"Innerhalb des Polarkreises lässt sich Placidus nicht berechnen, deshalb wurden die Häuser mit Porphyry berechnet.",
 placidus:"Häuser nach dem Placidus-System.",
 thBody:"Himmelskörper",thSign:"Zeichen",thDeg:"Grad",thHouse:"Haus",
 charH:"Charakter, Schicht für Schicht",
 /* --- Years: events --- */
 /* tr: transiting planet (display name), P: LANG.PL[natal], type: aspect key, at: aspect display name */
 shortAsp:(tr,P,type,at)=>`${cart(tr)} ${type==="kavuşum"?"auf":type==="karşıt"?"gegenüber":`im ${cap(at)} zu`} ${natD(P)}`,
 ingL:(p,h)=>`${cart(p)} tritt in dein ${h}. Haus`,
 ingT:(p,h,first,dom,ht)=>`${cart(p)} ${first?`in deinem ${h}. Haus`:`tritt in dein ${h}. Haus`} (${dom}): ${ht}`,
 /* lasts from the start of the year; end: last day (none: until the end of the year) */
 fromYS:end=>`Ab Jahresbeginn${end?` bis zum ${end}`:""}`,
 /* eclipse; kind: "Güneş" or "Ay" (data key), et: eclipse type (LANG.ETYPE), P: LANG.PL[natal] or null */
 eclL:(et,kind,P)=>`${kind==="Güneş"?"Sonnenfinsternis":"Mondfinsternis"} (${lc1(et)})${P?` auf ${natD(P)}`:""}`,
 eclT:(et,kind,loc,h,dom,ecl,P,o)=>`${kind==="Güneş"?"Sonnenfinsternis":"Mondfinsternis"} (${lc1(et)}) ${loc}, in deinem ${h}. Haus (${dom}): ${ecl}.${P?` Sie fällt nur ${o}° neben ${natD(P)}: Ihre Wirkung ist stark und entfaltet sich innerhalb von 6 bis 12 Monaten.`:""}`,
 retL:p=>`${nm(p)} rückläufig`,
 retT:(p,loc,h,dom,merc)=>`${cart(p)} läuft rückläufig ${loc}, in deinem ${h}. Haus. Für diese Themen (${dom}) ist es eine Zeit des Überprüfens, der Verzögerungen und der Rückkehr zu Altem.${merc?" Prüf Verträge lieber zweimal.":""}`,
 dashaL:l=>`Vedische ${nm(l)}-Hauptperiode beginnt`,
 dashaT:(l,y,t)=>`Die vedische ${nm(l)}-Hauptperiode beginnt (bis ${y}): ${t}.`,
 subL:(a,b)=>`Vedisch ${nm(a)}/${nm(b)} beginnt`,
 subT:(a,b,end,t)=>`Die vedische Unterperiode ${nm(a)}/${nm(b)} beginnt (bis ${end}): ${t}.`,
 ssL:ph=>`Sade Sati: ${ph}`,
 ssEndL:"Sade Sati endet",
 ssEndT:"Saturn verlässt dein Mondzeichen: Die siebeneinhalb Jahre der Sade Sati gehen zu Ende, und die Last wird spürbar leichter.",
 /* cj: Chinese pillar (甲子), el: element, ani: animal, tg: Ten Gods name, tgt: its meaning */
 baziT:(cj,el,ani,tg,tgt)=>`BaZi: Das Jahr ${cj} (${el}-${ani}) ist für dich ${tg}. ${tgt}`,
 /* --- Years: heading tags --- */
 tagPY:n=>`Persönliches Jahr ${n}`,
 tagTarot:n=>`Tarot: ${n}`,
 tagBazi:(cj,el,ani,own)=>`BaZi: ${cj} ${el}-${ani}${own?", dein eigenes Jahr":""}`,
 tagKig:p=>`Kigaku: ${cap(p)}`,
 tagVed:(a,b)=>`Vedisch: ${nm(a)}/${nm(b)}`,
 tagSS:ph=>`Sade Sati: ${ph}`,
 /* solar return paragraph (HTML); o.d arrives as day + month («17. Dezember») */
 sunRet:o=>`<b>Solarhoroskop (${o.d} ${o.y} – ${o.d} ${o.y+1}):</b> Der Aszendent des Jahres ist ${o.sign} und fällt in das ${o.hN}. Haus deines Geburtshoroskops; das Thema des Jahres: ${o.dN}. Die Sonne steht im ${o.sH}. Haus, die Bühne des Jahres: ${o.dS}. Jupiter unterstützt dich aus dem ${o.jH}. Haus (${o.dJ}), und Saturn verlangt Einsatz im ${o.tH}. Haus (${o.dT}).`,
 /* --- Years: section --- */
 genel:"Allgemein",
 yearsLead:"Westliche Transite, Finsternisse, Solarhoroskop, vedische Perioden und Sade Sati, BaZi-Jahre, das japanische Neun-Sterne-Ki, Numerologie und Tarot, alles zusammen. Hervorgehoben sind die Stellen, an denen mehr als ein System auf dasselbe zeigt.",
 lgP:"Unterstützend",lgM:"Gemischt",lgC:"Fordernd",
 noEvent:"Dieses Jahr berührt kein großes Himmelsereignis dieses Thema; alles nimmt seinen gewohnten Lauf.",
 doH:"Was du tun kannst:",
 calH:"Im Kalender markieren",
 /* --- Numbers --- */
 pinH:i=>`Du stehst jetzt auf dem ${["ersten","zweiten","dritten","vierten"][i]} Höhepunkt deines Lebenszyklus`,
 pinLead:(n,t)=>`In der pythagoreischen Numerologie wird das Leben in vier „Höhepunkte“ geteilt. Dein jetziger Höhepunkt ist die ${n}: ${t}.`,
 ageFrom:a=>`Ab ${a} ${a===1?"Jahr":"Jahren"}`,
 ageRng:(a,b)=>`${a}–${b} Jahre`,
 todayAge:n=>`Heute · ${n} ${yrs(n)}`,
 thPin:"Höhepunkt",thYears:"Jahre",thNum:"Zahl",thChl:"Aufgabe",thRead:"Deutung",
 yrAfter:y=>`Nach ${y}`,
 chl:t=>`Aufgabe: ${t}.`,
 hereNow:"Hier stehst du jetzt.",
 pyH:"Persönliche Jahre",
 pyNote:"Persönliches Jahr = Geburtsmonat + Geburtstag + die Ziffern des jeweiligen Jahres. Jedes Jahr geht einen Schritt weiter in einem Zyklus von neun Jahren; die 1 ist ein Jahr des Neubeginns, die 9 ein Jahr des Abschlusses.",
 suT:a=>`Was du dir im Innersten am meisten wünschst: ${a}`,
 peT:(t,a)=>`Nach außen wirkst du so: ${cap(t)}. ${cap(a)}`,
 maT:t=>`Die Summe aus Lebensweg und Ausdruckszahl; sie zeigt sich etwa ab 35 bis 40 deutlicher. ${t}`,
 hpT:a=>`${a.length>1?"Die Zahlen, die":"Die Zahl, die"} in deinem Namen am häufigsten ${a.length>1?"vorkommen":"vorkommt"}: Leidenschaft für ${list(a)}.`,
 klT:a=>`In deinem Namen fehlen Buchstaben mit diesen Werten. Was dieses Leben dich lernen lassen möchte: ${a.join("; ")}.`,
 klNone:"Dein Name enthält Buchstaben mit jedem Wert von 1 bis 9: keine karmischen Lektionen.",
 coreH:"Kernzahlen",
 /* Destiny Matrix */
 mxAria:"Schicksalsmatrix",
 mxH:(t,n,c)=>`${t}: Dein Zentrum ist die ${n}, ${c}`,
 mxCap:"Links der Tag, oben der Monat, rechts das Jahr, unten die karmische Aufgabe, in der Mitte das Zentrum.",
 /* --- Compatibility --- */
 /* «Annas Sonne»: name + RAPOR.UY.PPOS form */
 own:(n,p)=>`${gen(n)} ${p}`,
 uyNote:(rel,b,v)=>`Die Gesamtpunktzahl ist ein Durchschnitt, gewichtet nach Art der Beziehung (bei „${cap(rel)}“: westliche Synastrie ${pct(b)}, vedisch ${pct(v)}).`,
 goodK:"Eure Stärken",goodH:"Verbindungen, die leicht fließen",noGood:"Keine leichte Verbindung sticht heraus; die Harmonie entsteht hier durch gemeinsamen Einsatz.",
 hardK:"Worauf ihr achten könnt",hardH:"Verbindungen, die Einsatz verlangen",noHard:"Kein schwieriger Aspekt sticht heraus.",
 synH:"Westliche Synastrie",synLead:"Die Aspekte zwischen den Planeten beider Horoskope. Die sieben stärksten Verbindungen:",
 thBond:"Verbindung",thAsp:"Aspekt",
 elH:"Elemente:",
 vedH:t=>`Vedische Harmonie: ${t} / 36`,
 thKoota:"Koota",thPts:"Punkte",
 vedMoons:(a,nka,sa,b,nkb,sb)=>`${a}: Mond im Nakshatra ${nka}, ${sa} (vedisch). ${b}: Mond im Nakshatra ${nkb}, ${sb}.`,
 gunaScale:"In der vedischen Tradition gelten 18 Punkte und mehr als annehmbar, 24 und mehr als gut.",
 gunaNote:"Ashtakoota (Guna Milan) wurde für die Harmonie in der Ehe entwickelt; bei Freundschaften und Arbeitsbeziehungen zählt es weniger. Die Punkte für Yoni und Vashya werden mit vereinfachten Tabellen berechnet.",
 cinK:"Chinesisches BaZi",yrAnimals:"Jahrestiere:",
 spouseP:(a,b)=>`Partnerpaläste (Tageszweige: ${a} und ${b}):`,
 dmP:(a,b)=>`Tagesmeister (${a} und ${b}):`,
 kigK:"Neun-Sterne-Ki",
 numK:"Numerologie",
 lpH:(a,b)=>`Lebenswege ${a} und ${b}`,
 relNum:(n,t)=>`Die Zahl eurer Beziehung ist die ${n}: ${t}`,
 relCardK:"Die Karte eurer Beziehung",
 relCardP:"Die Summe der beiden Geburtskarten.",
 /* --- The East --- */
 sys:{bati:"Westlich",vedik:"Vedisch",cin:"Chinesisch",japon:"Japanisch"},
 calmYear:"Ruhiges Jahr",
 vedLab:(a,b,ss)=>`${nm(a)}/${nm(b)}${ss?`, Sade Sati: ${ss}`:""}`,
 cinLab:(ani,tg)=>`${jahrDes(ani)} · ${tg}`,
 palLab:p=>`Palast: ${p}`,
 /* how many systems meet: goes into RAPOR.CONV.hard/good («zwei Systeme») */
 nn:["","ein","zwei","drei","vier"],
 dH:"Vier Systeme, Jahr für Jahr",
 dLead:"Westliche Astrologie, vedische Astrologie, das chinesische BaZi und das japanische Neun-Sterne-Ki werden unabhängig voneinander berechnet. Hier siehst du, wo sie sich in den nächsten sieben Jahren treffen (die Farben zeigen die Unterschiede zwischen den Jahren innerhalb jedes Systems):",
 /* BaZi */
 pil:{saat:"Stunde",gun:"Tag",ay:"Monat",yil:"Jahr"},
 pilYou:" · du",
 dmName:"Tagesmeister",
 hidden:h=>`Verborgen: ${h}`,
 nextYrs:a=>` In den kommenden Jahren: ${a.join(", ")}.`,
 baziH:(cj,yy,el)=>`BaZi: ${cj}, ${yy}-${el}`,
 elCap:"Gleichgewicht der Elemente, die verborgenen Stämme eingeschlossen (Haupt 1, Mitte 0,5, Rest 0,3).",
 dmBold:(st,yy,el)=>`Dein Tagesmeister ist ${st}, ${yy}-${el}.`,
 domBold:tg=>`Vorherrschende Energie: ${tg}.`,
 domP:t=>`Das Thema, das sich in deinem Horoskop am häufigsten wiederholt: ${t}.`,
 yearAni:(el,ani)=>`Dein chinesisches Zeichen ist ${el}-${ani}:`,
 noHour:"Da die Geburtszeit unbekannt ist, fehlt die Stundensäule.",
 usefulK:"Hilfreiches Element",
 usefulP:(season,el,dir,col,alan,el2,alan2)=>`${season} Element ${el}: Himmelsrichtung ${dir}, Farben ${col}; passende Bereiche: ${alan}. Die zweite Stütze ist ${el2}: ${alan2}.`,
 spouseK:(br,ani)=>`Partnerpalast · ${br} ${ani}`,
 spouseH:"Was du in einer Beziehung suchst",
 spouseTx:(ani,tg,tgn)=>`Das untere Zeichen der Tagessäule ist der Partnerpalast. Bei dir: ${ani}; der Hauptstamm darin ist für dich ${tg}. In einer Beziehung suchst du ${tgn}; bei jemandem, der diese Energie mitbringt, fühlst du dich zu Hause.`,
 starsK:"Besondere Sterne",starsH:"Pfirsichblüte, edler Helfer, reisendes Pferd",
 luckH:"Zehnjährige Glückssäulen",
 luckP:m=>`Das Leben schreitet in zehnjährigen Säulen voran, die aus dem Moment der Geburt abgeleitet werden. Deine wechseln alle zehn Jahre, jeweils etwa im ${mo(m)}.`,
 luckNow:"Jetzt",luckNext:"Danach",
 luckCard:(tg,t)=>`Der Himmelsstamm ist für dich ${tg}: ${t}`,
 luckNeedSex:"Für die zehnjährigen Glückssäulen muss im Profil ein Geschlecht gewählt sein (optional).",
 yyH:(a,b)=>`Jahr für Jahr: ${a}–${b}`,
 thYear:"Jahr",thPillar:"Säule",thForYou:"Für dich",
 /* Vedic */
 vedH2:(asc,nk)=>`Dein vedisches Horoskop: ${asc?`Aszendent ${asc}, `:""}Mond im Nakshatra ${nk}`,
 vedLead:"Die indische Astrologie rechnet mit den wirklichen Sternen; ihre Zeichen liegen etwa 24° hinter den westlichen. Darum kann dein vedisches Horoskop anders aussehen.",
 thNak:"Nakshatra",thHouseMoon:"Haus ab Mond",
 nakB:(nk,pada)=>`Mond im ${pada}. Pada des Nakshatra ${nk}:`,
 nakLord:l=>`Herrscher des Nakshatra: ${nm(l)}.`,
 dashaNowB:l=>`Du bist jetzt in der ${nm(l)}-Hauptperiode`,
 subNow:(l,t)=>`Unterperiode ${nm(l)}: ${t}.`,
 dashaH:"Dasha-Perioden",
 today:"Heute",
 thSub:"Unterperiode",thDate:"Datum",
 /* Sade Sati heading; ph: current phase (or null), y: year the next one starts */
 ssH:(inNow,ph,y)=>`Sade Sati: ${inNow?(ph?`Du bist jetzt in der Phase „${ph}“`:"Du bist gerade mittendrin"):`Die nächste beginnt ${y}`}`,
 ssGen:"Es ist eine Zeit der Verantwortung, des Reifens und des Loslassens von allem, was nicht mehr nötig ist.",
 ssP:(x,runs)=>`Sade Sati sind die rund siebeneinhalb Jahre, in denen Saturn das Zeichen vor deinem Mondzeichen, dein Mondzeichen selbst und das Zeichen danach durchläuft; es ist die meistbesprochene Zeit der vedischen Astrologie. ${x} In den meisten Deutungen gehen Menschen aus dieser Zeit mit einem festeren Fundament hervor.${runs?` Die Sade-Sati-Zeiten deines Lebens: ${runs}.`:""}`,
 /* Japanese */
 kigH:"Mit den Augen Japans: Neun-Sterne-Ki",
 kigLead:"Kyusei Kigaku verbindet dein Geburtsjahr und deinen Geburtsmonat mit einem der neun Sterne des Lo-Shu-Quadrats. Jedes Jahr wandern die Sterne in einen anderen Palast des Quadrats; der Palast, in dem ein Stern steht, prägt die Stimmung dieses Jahres.",
 honB:(ks,kn)=>`Dein Hauptstern ist ${ks}, ${kn}:`,
 getB:(ks,kn)=>`Dein Monatsstern ist ${ks}, ${kn}:`,
 getP:"dein inneres Wesen.",
 thPalace:"Palast",thAir:"Stimmung des Jahres",
 /* Tarot */
 tarH:n=>`Deine Tarotkarte: ${n}`,
 tarP:l=>`Deine Geburtskarte: ${l}. Sie ergibt sich aus der Summe aller Ziffern deines Geburtsdatums und begleitet dich ein Leben lang.`,
 tarYH:"Die Karten der Jahre",
 tarYNote:"Jahreskarte = Geburtsmonat + Geburtstag + das jeweilige Jahr. Sie wechselt an jedem Geburtstag.",
 /* --- Report shell --- */
 noTime:"Zeit unbekannt",
 uyTitle:(a,b,rel)=>`${a} und ${b}: Harmonie (${cap(rel)})`,
 skyTitle:n=>n?`${gen(n)} Himmel`:"Dein Himmel",
 made:d=>`Erstellt am ${d.toLocaleDateString("de-DE",{day:"numeric",month:"long",year:"numeric"})}`,
 tabsAria:"Abschnitte des Berichts",
 brand:"Yedi Gök · Sieben Himmel · sshankssl.github.io/gokyuzu"
}
}})();
if(typeof module!=="undefined")module.exports=UIM_DE;
