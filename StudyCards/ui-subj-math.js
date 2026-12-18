'use strict';
/* the calculator in Spanish, Portuguese, French, Italian, German, Dutch, Swedish and Norwegian (see uiRows in uilang.js). One row per line:  English | es | pt | fr | it | de | nl | sv | nb
   # = a number, % = what is between the quotes. Names, symbols and code stay as they are. */
uiRows('math', `
Scientific | Científica | Científica | Scientifique | Scientifica | Wissenschaftlich | Wetenschappelijk | Vetenskaplig | Vitenskapelig
Graphing | Gráficas | Gráficos | Graphiques | Grafici | Graphen | Grafieken | Grafer | Grafer
Other tip percent | Otro porcentaje de propina | Outra porcentagem de gorjeta | Autre pourcentage de pourboire | Altra percentuale di mancia | Anderer Trinkgeldsatz | Ander fooipercentage | Annan dricksprocent | Annen tipsprosent
Fewer people | Menos personas | Menos pessoas | Moins de personnes | Meno persone | Weniger Personen | Minder personen | Färre personer | Færre personer
More people | Más personas | Mais pessoas | Plus de personnes | Più persone | Mehr Personen | Meer personen | Fler personer | Flere personer
Bill amount | Importe de la cuenta | Valor da conta | Montant de l’addition | Importo del conto | Rechnungsbetrag | Bedrag van de rekening | Notans belopp | Regningsbeløp
Split between | Dividir entre | Dividir entre | Partager entre | Dividi tra | Aufteilen auf | Verdelen over | Dela mellan | Del mellom
person | persona | pessoa | personne | persona | Person | persoon | person | person
Tax and rounding | Impuestos y redondeo | Impostos e arredondamento | Taxes et arrondi | Tasse e arrotondamento | Steuer und Runden | Btw en afronden | Moms och avrundning | Moms og avrunding
Tax amount (optional) | Impuestos (opcional) | Valor dos impostos (opcional) | Montant des taxes (facultatif) | Importo delle tasse (facoltativo) | Steuerbetrag (freiwillig) | Btw-bedrag (optioneel) | Momsbelopp (valfritt) | Momsbeløp (valgfritt)
Tip on the total after tax | Propina sobre el total con impuestos | Gorjeta sobre o total com impostos | Pourboire sur le total avec taxes | Mancia sul totale con le tasse | Trinkgeld auf die Summe mit Steuer | Fooi over het totaal met btw | Dricks på summan efter moms | Tips på summen etter moms
Round each person up to a whole amount | Redondear lo de cada persona hacia arriba | Arredondar a parte de cada pessoa para cima | Arrondir la part de chacun au supérieur | Arrotonda per eccesso la quota di ognuno | Jeden Anteil auf einen ganzen Betrag aufrunden | Ieders deel naar boven afronden op een heel bedrag | Avrunda varje persons del uppåt till ett helt belopp | Rund av hver persons del opp til et helt beløp
Tip (#%) | Propina (#%) | Gorjeta (#%) | Pourboire (#%) | Mancia (#%) | Trinkgeld (#%) | Fooi (#%) | Dricks (#%) | Tips (#%)
Total | Total | Total | Total | Totale | Summe | Totaal | Totalt | Totalt
Quick look at this bill | Resumen de esta cuenta | Resumo desta conta | Aperçu de cette addition | Riepilogo di questo conto | Kurzer Blick auf diese Rechnung | Snel overzicht van deze rekening | Snabb titt på notan | Rask titt på regningen
tip # | propina # | gorjeta # | pourboire # | mancia # | Trinkgeld # | fooi # | dricks # | tips #
Tip is worked out on the bill before tax by default. Tick “%” to tip on the whole bill. | La propina se calcula sobre la cuenta sin impuestos. Marca “con impuestos” para calcularla sobre toda la cuenta. | A gorjeta é calculada sobre a conta sem impostos. Marque “com impostos” para calcular sobre a conta toda. | Le pourboire est calculé sur l’addition hors taxes. Coche « avec taxes » pour le calculer sur toute l’addition. | La mancia si calcola sul conto senza tasse. Spunta “con le tasse” per calcolarla su tutto il conto. | Das Trinkgeld wird normalerweise auf die Rechnung ohne Steuer berechnet. Hak „mit Steuer“ an, um es auf die ganze Rechnung zu berechnen. | De fooi wordt standaard berekend over de rekening zonder btw. Vink ‘met btw’ aan om fooi te geven over de hele rekening. | Dricksen räknas som standard på notan före moms. Kryssa i ”%” för att ge dricks på hela notan. | Tipset regnes som standard av regningen før moms. Kryss av for «%» for å gi tips av hele regningen.
Angles in degrees or radians | Ángulos en grados o radianes | Ângulos em graus ou radianos | Angles en degrés ou en radians | Angoli in gradi o radianti | Winkel in Grad oder Bogenmaß | Hoeken in graden of radialen | Vinklar i grader eller radianer | Vinkler i grader eller radianer
Type or tap: #(#+#)^#, sin #, √#… | Escribe o toca: #(#+#)^#, sin #, √#… | Digite ou toque: #(#+#)^#, sin #, √#… | Écris ou touche : #(#+#)^#, sin #, √#… | Scrivi o tocca: #(#+#)^#, sin #, √#… | Tippen oder antippen: #(#+#)^#, sin #, √#… | Typ of tik: #(#+#)^#, sin #, √#… | Skriv eller tryck: #(#+#)^#, sin #, √#… | Skriv eller trykk: #(#+#)^#, sin #, √#…
Calculation | Cálculo | Cálculo | Calcul | Calcolo | Rechnung | Berekening | Beräkning | Utregning
Sine | Seno | Seno | Sinus | Seno | Sinus | Sinus | Sinus | Sinus
Cosine | Coseno | Cosseno | Cosinus | Coseno | Kosinus | Cosinus | Cosinus | Cosinus
Tangent | Tangente | Tangente | Tangente | Tangente | Tangens | Tangens | Tangens | Tangens
Natural log (base e) | Logaritmo natural (base e) | Logaritmo natural (base e) | Logarithme naturel (base e) | Logaritmo naturale (base e) | Natürlicher Logarithmus (Basis e) | Natuurlijke logaritme (grondtal e) | Naturlig logaritm (bas e) | Naturlig logaritme (grunntall e)
Log base # | Logaritmo en base # | Logaritmo na base # | Logarithme en base # | Logaritmo in base # | Logarithmus zur Basis # | Logaritme met grondtal # | Logaritm med bas # | Logaritme med grunntall #
Inverse sine | Arcoseno | Arco seno | Arc sinus | Arcoseno | Arkussinus | Arcsinus | Arcussinus | Arcsinus
Inverse cosine | Arcocoseno | Arco cosseno | Arc cosinus | Arcocoseno | Arkuskosinus | Arccosinus | Arcuscosinus | Arccosinus
Inverse tangent | Arcotangente | Arco tangente | Arc tangente | Arcotangente | Arkustangens | Arctangens | Arcustangens | Arctangens
e to the power | e elevado a | e elevado a | e puissance | e elevato a | e hoch | e tot de macht | e upphöjt till | e opphøyd i
# to the power | # elevado a | # elevado a | # puissance | # elevato a | # hoch | # tot de macht | # upphöjt till | # opphøyd i
Squared | Al cuadrado | Ao quadrado | Au carré | Al quadrato | Hoch zwei | Kwadraat | I kvadrat | I andre
Cubed | Al cubo | Ao cubo | Au cube | Al cubo | Hoch drei | Derde macht | I kubik | I tredje
To the power | Elevado a | Elevado a | Puissance | Elevato a | Hoch | Tot de macht | Upphöjt till | Opphøyd i
Square root | Raíz cuadrada | Raiz quadrada | Racine carrée | Radice quadrata | Quadratwurzel | Vierkantswortel | Kvadratrot | Kvadratrot
Cube root | Raíz cúbica | Raiz cúbica | Racine cubique | Radice cubica | Kubikwurzel | Derdemachtswortel | Kubikrot | Kubikkrot
Absolute value | Valor absoluto | Valor absoluto | Valeur absolue | Valore assoluto | Betrag | Absolute waarde | Absolutbelopp | Absoluttverdi
Factorial | Factorial | Fatorial | Factorielle | Fattoriale | Fakultät | Faculteit | Fakultet | Fakultet
Percent | Porcentaje | Porcentagem | Pourcentage | Percentuale | Prozent | Procent | Procent | Prosent
The last answer | El último resultado | O último resultado | Le dernier résultat | L’ultimo risultato | Das letzte Ergebnis | Het laatste antwoord | Det senaste svaret | Det siste svaret
One over | Uno entre | Um sobre | Un sur | Uno fratto | Eins durch | Eén gedeeld door | Ett genom | Én delt på
Change sign | Cambiar el signo | Trocar o sinal | Changer le signe | Cambia segno | Vorzeichen wechseln | Teken omdraaien | Byt tecken | Bytt fortegn
Clear memory | Borrar la memoria | Limpar a memória | Effacer la mémoire | Cancella la memoria | Speicher löschen | Geheugen wissen | Rensa minnet | Tøm minnet
Use the number in memory | Usar el número de la memoria | Usar o número da memória | Utiliser le nombre en mémoire | Usa il numero in memoria | Die Zahl im Speicher nutzen | Het getal in het geheugen gebruiken | Använd talet i minnet | Bruk tallet i minnet
Add the answer to memory | Sumar el resultado a la memoria | Somar o resultado à memória | Ajouter le résultat à la mémoire | Aggiungi il risultato alla memoria | Das Ergebnis zum Speicher addieren | Het antwoord bij het geheugen optellen | Lägg till svaret i minnet | Legg svaret til minnet
Take the answer away from memory | Restar el resultado de la memoria | Subtrair o resultado da memória | Retirer le résultat de la mémoire | Togli il risultato dalla memoria | Das Ergebnis vom Speicher abziehen | Het antwoord van het geheugen aftrekken | Dra av svaret från minnet | Trekk svaret fra minnet
Times # to the power | Por # elevado a | Vezes # elevado a | Fois # puissance | Per # elevato a | Mal # hoch | Keer # tot de macht | Gånger # upphöjt till | Ganger # opphøyd i
Remainder | Resto | Resto | Reste | Resto | Rest | Rest | Rest | Rest
Divide | Dividir | Dividir | Diviser | Diviso | Geteilt | Delen | Delat med | Delt på
Times | Por | Vezes | Fois | Per | Mal | Keer | Gånger | Ganger
Minus | Menos | Menos | Moins | Meno | Minus | Min | Minus | Minus
Plus | Más | Mais | Plus | Più | Plus | Plus | Plus | Pluss
Comma, for nCr(#, #) or max(#, #) | Coma, para nCr(#, #) o max(#, #) | Vírgula, para nCr(#, #) ou max(#, #) | Virgule, pour nCr(#, #) ou max(#, #) | Virgola, per nCr(#, #) o max(#, #) | Komma, für nCr(#, #) oder max(#, #) | Komma, voor nCr(#, #) of max(#, #) | Komma, för nCr(#, #) eller max(#, #) | Komma, for nCr(#, #) eller max(#, #)
Work it out | Calcular | Calcular | Calculer | Calcola | Ausrechnen | Uitrekenen | Räkna ut | Regn ut
Type with your keyboard or tap the keys. | Escribe con el teclado o toca las teclas. | Digite no teclado ou toque nas teclas. | Écris au clavier ou touche les touches. | Scrivi con la tastiera o tocca i tasti. | Tippe mit der Tastatur oder tippe auf die Tasten. | Typ met je toetsenbord of tik op de toetsen. | Skriv med tangentbordet eller tryck på tangenterna. | Skriv med tastaturet eller trykk på tastene.
works it out, | calcula, | calcula, | calcule, | calcola, | rechnet aus, | rekent het uit, | räknar ut, | regner ut,
clears. You can write | borra. Puedes escribir | apaga. Você pode escrever | efface. Tu peux écrire | cancella. Puoi scrivere | löscht. Du kannst schreiben: | wist. Je kunt schrijven: | rensar. Du kan skriva | tømmer. Du kan skrive
. Tap a line in the history to use it again. | . Toca una línea del historial para usarla otra vez. | . Toque uma linha do histórico para usá-la de novo. | . Touche une ligne de l’historique pour la réutiliser. | . Tocca una riga della cronologia per riusarla. | . Tippe auf eine Zeile im Verlauf, um sie wiederzuverwenden. | . Tik op een regel in de geschiedenis om hem opnieuw te gebruiken. | . Tryck på en rad i historiken för att använda den igen. | . Trykk på en linje i historikken for å bruke den igjen.
Hide this line | Ocultar esta línea | Ocultar esta linha | Masquer cette ligne | Nascondi questa riga | Diese Zeile ausblenden | Deze lijn verbergen | Dölj den här linjen | Skjul denne linjen
like #x + #, x^#, sin(x) | como #x + #, x^#, sin(x) | como #x + #, x^#, sin(x) | comme #x + #, x^#, sin(x) | come #x + #, x^#, sin(x) | z. B. #x + #, x^#, sin(x) | zoals #x + #, x^#, sin(x) | som #x + #, x^#, sin(x) | som #x + #, x^#, sin(x)
Line # | Línea # | Linha # | Ligne # | Riga # | Zeile # | Lijn # | Linje # | Linje #
Remove this line | Quitar esta línea | Remover esta linha | Supprimer cette ligne | Togli questa riga | Diese Zeile entfernen | Deze lijn verwijderen | Ta bort den här linjen | Fjern denne linjen
Graph of your lines | Gráfica de tus líneas | Gráfico das suas linhas | Graphique de tes lignes | Grafico delle tue righe | Graph deiner Linien | Grafiek van je lijnen | Graf över dina linjer | Graf over linjene dine
Zoom in | Acercar | Aproximar | Zoom avant | Ingrandisci | Vergrößern | Inzoomen | Zooma in | Zoom inn
Zoom out | Alejar | Afastar | Zoom arrière | Riduci | Verkleinern | Uitzoomen | Zooma ut | Zoom ut
Back to the start | Volver al inicio | Voltar ao início | Revenir au début | Torna all’inizio | Zurück zum Anfang | Terug naar het begin | Tillbaka till början | Tilbake til start
Where each line crosses the x-axis | Dónde cruza cada línea el eje x | Onde cada linha cruza o eixo x | Où chaque ligne coupe l’axe des x | Dove ogni riga incrocia l’asse x | Wo jede Linie die x-Achse schneidet | Waar elke lijn de x-as snijdt | Där varje linje korsar x-axeln | Der hver linje krysser x-aksen
Where two lines meet | Dónde se cruzan dos líneas | Onde duas linhas se encontram | Où deux lignes se croisent | Dove si incontrano due righe | Wo sich zwei Linien treffen | Waar twee lijnen elkaar raken | Där två linjer möts | Der to linjer møtes
The highest and lowest points (peaks and dips) | Los puntos más altos y más bajos (picos y valles) | Os pontos mais altos e mais baixos (picos e vales) | Les points les plus hauts et les plus bas (sommets et creux) | I punti più alti e più bassi (picchi e valli) | Die höchsten und tiefsten Punkte (Gipfel und Täler) | De hoogste en laagste punten (toppen en dalen) | De högsta och lägsta punkterna (toppar och dalar) | De høyeste og laveste punktene (topper og bunner)
＋ Add a line | ＋ Añadir una línea | ＋ Adicionar uma linha | ＋ Ajouter une ligne | ＋ Aggiungi una riga | ＋ Linie hinzufügen | ＋ Lijn toevoegen | ＋ Lägg till en linje | ＋ Legg til en linje
Zeros | Ceros | Zeros | Zéros | Zeri | Nullstellen | Nulpunten | Nollställen | Nullpunkter
Where lines cross | Cruces de líneas | Cruzamentos | Croisements | Incroci | Schnittpunkte | Snijpunten | Där linjer korsas | Der linjer krysses
Highs & lows | Máximos y mínimos | Máximos e mínimos | Maximums et minimums | Massimi e minimi | Hoch- & Tiefpunkte | Toppen & dalen | Toppar & dalar | Topper & bunner
Drag to move · scroll or pinch to zoom · tap the graph to trace · angles in radians | Arrastra para mover · usa la rueda o pellizca para hacer zoom · toca la gráfica para seguirla · ángulos en radianes | Arraste para mover · use a roda ou faça pinça para dar zoom · toque no gráfico para seguir · ângulos em radianos | Fais glisser pour déplacer · molette ou pincement pour zoomer · touche le graphique pour suivre · angles en radians | Trascina per spostare · rotella o pizzico per lo zoom · tocca il grafico per seguirlo · angoli in radianti | Ziehen zum Verschieben · Scrollen oder Zusammenziehen zum Zoomen · Tippe auf den Graphen zum Nachfahren · Winkel im Bogenmaß | Sleep om te verplaatsen · scroll of knijp om te zoomen · tik op de grafiek om te volgen · hoeken in radialen | Dra för att flytta · skrolla eller nyp för att zooma · tryck på grafen för att följa den · vinklar i radianer | Dra for å flytte · rull eller knip for å zoome · trykk på grafen for å følge den · vinkler i radianer
Type each line in terms of x: | Escribe cada línea en función de x: | Escreva cada linha em função de x: | Écris chaque ligne en fonction de x : | Scrivi ogni riga in funzione di x: | Schreib jede Linie in Abhängigkeit von x: | Typ elke lijn in termen van x: | Skriv varje linje med x: | Skriv hver linje med x:
. Tap a colored dot to hide a line. | . Toca un punto de color para ocultar una línea. | . Toque um ponto colorido para ocultar uma linha. | . Touche un point de couleur pour masquer une ligne. | . Tocca un punto colorato per nascondere una riga. | . Tippe auf einen farbigen Punkt, um eine Linie auszublenden. | . Tik op een gekleurde stip om een lijn te verbergen. | . Tryck på en färgad prick för att dölja en linje. | . Trykk på en farget prikk for å skjule en linje.
⓪ Zeros | ⓪ Ceros | ⓪ Zeros | ⓪ Zéros | ⓪ Zeri | ⓪ Nullstellen | ⓪ Nulpunten | ⓪ Nollställen | ⓪ Nullpunkter
Tip | Propina | Gorjeta | Pourboire | Mancia | Trinkgeld | Fooi | Dricks | Tips
Other | Otro | Outro | Autre | Altro | Andere | Overig | Annat | Annet
`);
