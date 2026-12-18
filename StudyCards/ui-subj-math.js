'use strict';
/* the calculator in Spanish, Portuguese, French, Italian and German (see uiRows in uilang.js). One row per line:  English | es | pt | fr | it | de
   # = a number, % = what is between the quotes. Names, symbols and code stay as they are. */
uiRows('math', `
Scientific | Científica | Científica | Scientifique | Scientifica | Wissenschaftlich
Graphing | Gráficas | Gráficos | Graphiques | Grafici | Graphen
Other tip percent | Otro porcentaje de propina | Outra porcentagem de gorjeta | Autre pourcentage de pourboire | Altra percentuale di mancia | Anderer Trinkgeldsatz
Fewer people | Menos personas | Menos pessoas | Moins de personnes | Meno persone | Weniger Personen
More people | Más personas | Mais pessoas | Plus de personnes | Più persone | Mehr Personen
Bill amount | Importe de la cuenta | Valor da conta | Montant de l’addition | Importo del conto | Rechnungsbetrag
Split between | Dividir entre | Dividir entre | Partager entre | Dividi tra | Aufteilen auf
person | persona | pessoa | personne | persona | Person
Tax and rounding | Impuestos y redondeo | Impostos e arredondamento | Taxes et arrondi | Tasse e arrotondamento | Steuer und Runden
Tax amount (optional) | Impuestos (opcional) | Valor dos impostos (opcional) | Montant des taxes (facultatif) | Importo delle tasse (facoltativo) | Steuerbetrag (freiwillig)
Tip on the total after tax | Propina sobre el total con impuestos | Gorjeta sobre o total com impostos | Pourboire sur le total avec taxes | Mancia sul totale con le tasse | Trinkgeld auf die Summe mit Steuer
Round each person up to a whole amount | Redondear lo de cada persona hacia arriba | Arredondar a parte de cada pessoa para cima | Arrondir la part de chacun au supérieur | Arrotonda per eccesso la quota di ognuno | Jeden Anteil auf einen ganzen Betrag aufrunden
Tip (#%) | Propina (#%) | Gorjeta (#%) | Pourboire (#%) | Mancia (#%) | Trinkgeld (#%)
Total | Total | Total | Total | Totale | Summe
Quick look at this bill | Resumen de esta cuenta | Resumo desta conta | Aperçu de cette addition | Riepilogo di questo conto | Kurzer Blick auf diese Rechnung
tip # | propina # | gorjeta # | pourboire # | mancia # | Trinkgeld #
Tip is worked out on the bill before tax by default. Tick “%” to tip on the whole bill. | La propina se calcula sobre la cuenta sin impuestos. Marca “con impuestos” para calcularla sobre toda la cuenta. | A gorjeta é calculada sobre a conta sem impostos. Marque “com impostos” para calcular sobre a conta toda. | Le pourboire est calculé sur l’addition hors taxes. Coche « avec taxes » pour le calculer sur toute l’addition. | La mancia si calcola sul conto senza tasse. Spunta “con le tasse” per calcolarla su tutto il conto. | Das Trinkgeld wird normalerweise auf die Rechnung ohne Steuer berechnet. Hak „mit Steuer“ an, um es auf die ganze Rechnung zu berechnen.
Angles in degrees or radians | Ángulos en grados o radianes | Ângulos em graus ou radianos | Angles en degrés ou en radians | Angoli in gradi o radianti | Winkel in Grad oder Bogenmaß
Type or tap: #(#+#)^#, sin #, √#… | Escribe o toca: #(#+#)^#, sin #, √#… | Digite ou toque: #(#+#)^#, sin #, √#… | Écris ou touche : #(#+#)^#, sin #, √#… | Scrivi o tocca: #(#+#)^#, sin #, √#… | Tippen oder antippen: #(#+#)^#, sin #, √#…
Calculation | Cálculo | Cálculo | Calcul | Calcolo | Rechnung
Sine | Seno | Seno | Sinus | Seno | Sinus
Cosine | Coseno | Cosseno | Cosinus | Coseno | Kosinus
Tangent | Tangente | Tangente | Tangente | Tangente | Tangens
Natural log (base e) | Logaritmo natural (base e) | Logaritmo natural (base e) | Logarithme naturel (base e) | Logaritmo naturale (base e) | Natürlicher Logarithmus (Basis e)
Log base # | Logaritmo en base # | Logaritmo na base # | Logarithme en base # | Logaritmo in base # | Logarithmus zur Basis #
Inverse sine | Arcoseno | Arco seno | Arc sinus | Arcoseno | Arkussinus
Inverse cosine | Arcocoseno | Arco cosseno | Arc cosinus | Arcocoseno | Arkuskosinus
Inverse tangent | Arcotangente | Arco tangente | Arc tangente | Arcotangente | Arkustangens
e to the power | e elevado a | e elevado a | e puissance | e elevato a | e hoch
# to the power | # elevado a | # elevado a | # puissance | # elevato a | # hoch
Squared | Al cuadrado | Ao quadrado | Au carré | Al quadrato | Hoch zwei
Cubed | Al cubo | Ao cubo | Au cube | Al cubo | Hoch drei
To the power | Elevado a | Elevado a | Puissance | Elevato a | Hoch
Square root | Raíz cuadrada | Raiz quadrada | Racine carrée | Radice quadrata | Quadratwurzel
Cube root | Raíz cúbica | Raiz cúbica | Racine cubique | Radice cubica | Kubikwurzel
Absolute value | Valor absoluto | Valor absoluto | Valeur absolue | Valore assoluto | Betrag
Factorial | Factorial | Fatorial | Factorielle | Fattoriale | Fakultät
Percent | Porcentaje | Porcentagem | Pourcentage | Percentuale | Prozent
The last answer | El último resultado | O último resultado | Le dernier résultat | L’ultimo risultato | Das letzte Ergebnis
One over | Uno entre | Um sobre | Un sur | Uno fratto | Eins durch
Change sign | Cambiar el signo | Trocar o sinal | Changer le signe | Cambia segno | Vorzeichen wechseln
Clear memory | Borrar la memoria | Limpar a memória | Effacer la mémoire | Cancella la memoria | Speicher löschen
Use the number in memory | Usar el número de la memoria | Usar o número da memória | Utiliser le nombre en mémoire | Usa il numero in memoria | Die Zahl im Speicher nutzen
Add the answer to memory | Sumar el resultado a la memoria | Somar o resultado à memória | Ajouter le résultat à la mémoire | Aggiungi il risultato alla memoria | Das Ergebnis zum Speicher addieren
Take the answer away from memory | Restar el resultado de la memoria | Subtrair o resultado da memória | Retirer le résultat de la mémoire | Togli il risultato dalla memoria | Das Ergebnis vom Speicher abziehen
Times # to the power | Por # elevado a | Vezes # elevado a | Fois # puissance | Per # elevato a | Mal # hoch
Remainder | Resto | Resto | Reste | Resto | Rest
Divide | Dividir | Dividir | Diviser | Diviso | Geteilt
Times | Por | Vezes | Fois | Per | Mal
Minus | Menos | Menos | Moins | Meno | Minus
Plus | Más | Mais | Plus | Più | Plus
Comma, for nCr(#, #) or max(#, #) | Coma, para nCr(#, #) o max(#, #) | Vírgula, para nCr(#, #) ou max(#, #) | Virgule, pour nCr(#, #) ou max(#, #) | Virgola, per nCr(#, #) o max(#, #) | Komma, für nCr(#, #) oder max(#, #)
Work it out | Calcular | Calcular | Calculer | Calcola | Ausrechnen
Type with your keyboard or tap the keys. | Escribe con el teclado o toca las teclas. | Digite no teclado ou toque nas teclas. | Écris au clavier ou touche les touches. | Scrivi con la tastiera o tocca i tasti. | Tippe mit der Tastatur oder tippe auf die Tasten.
works it out, | calcula, | calcula, | calcule, | calcola, | rechnet aus,
clears. You can write | borra. Puedes escribir | apaga. Você pode escrever | efface. Tu peux écrire | cancella. Puoi scrivere | löscht. Du kannst schreiben:
. Tap a line in the history to use it again. | . Toca una línea del historial para usarla otra vez. | . Toque uma linha do histórico para usá-la de novo. | . Touche une ligne de l’historique pour la réutiliser. | . Tocca una riga della cronologia per riusarla. | . Tippe auf eine Zeile im Verlauf, um sie wiederzuverwenden.
Hide this line | Ocultar esta línea | Ocultar esta linha | Masquer cette ligne | Nascondi questa riga | Diese Zeile ausblenden
like #x + #, x^#, sin(x) | como #x + #, x^#, sin(x) | como #x + #, x^#, sin(x) | comme #x + #, x^#, sin(x) | come #x + #, x^#, sin(x) | z. B. #x + #, x^#, sin(x)
Line # | Línea # | Linha # | Ligne # | Riga # | Zeile #
Remove this line | Quitar esta línea | Remover esta linha | Supprimer cette ligne | Togli questa riga | Diese Zeile entfernen
Graph of your lines | Gráfica de tus líneas | Gráfico das suas linhas | Graphique de tes lignes | Grafico delle tue righe | Graph deiner Linien
Zoom in | Acercar | Aproximar | Zoom avant | Ingrandisci | Vergrößern
Zoom out | Alejar | Afastar | Zoom arrière | Riduci | Verkleinern
Back to the start | Volver al inicio | Voltar ao início | Revenir au début | Torna all’inizio | Zurück zum Anfang
Where each line crosses the x-axis | Dónde cruza cada línea el eje x | Onde cada linha cruza o eixo x | Où chaque ligne coupe l’axe des x | Dove ogni riga incrocia l’asse x | Wo jede Linie die x-Achse schneidet
Where two lines meet | Dónde se cruzan dos líneas | Onde duas linhas se encontram | Où deux lignes se croisent | Dove si incontrano due righe | Wo sich zwei Linien treffen
The highest and lowest points (peaks and dips) | Los puntos más altos y más bajos (picos y valles) | Os pontos mais altos e mais baixos (picos e vales) | Les points les plus hauts et les plus bas (sommets et creux) | I punti più alti e più bassi (picchi e valli) | Die höchsten und tiefsten Punkte (Gipfel und Täler)
＋ Add a line | ＋ Añadir una línea | ＋ Adicionar uma linha | ＋ Ajouter une ligne | ＋ Aggiungi una riga | ＋ Linie hinzufügen
Zeros | Ceros | Zeros | Zéros | Zeri | Nullstellen
Where lines cross | Cruces de líneas | Cruzamentos | Croisements | Incroci | Schnittpunkte
Highs & lows | Máximos y mínimos | Máximos e mínimos | Maximums et minimums | Massimi e minimi | Hoch- & Tiefpunkte
Drag to move · scroll or pinch to zoom · tap the graph to trace · angles in radians | Arrastra para mover · usa la rueda o pellizca para hacer zoom · toca la gráfica para seguirla · ángulos en radianes | Arraste para mover · use a roda ou faça pinça para dar zoom · toque no gráfico para seguir · ângulos em radianos | Fais glisser pour déplacer · molette ou pincement pour zoomer · touche le graphique pour suivre · angles en radians | Trascina per spostare · rotella o pizzico per lo zoom · tocca il grafico per seguirlo · angoli in radianti | Ziehen zum Verschieben · Scrollen oder Zusammenziehen zum Zoomen · Tippe auf den Graphen zum Nachfahren · Winkel im Bogenmaß
Type each line in terms of x: | Escribe cada línea en función de x: | Escreva cada linha em função de x: | Écris chaque ligne en fonction de x : | Scrivi ogni riga in funzione di x: | Schreib jede Linie in Abhängigkeit von x:
. Tap a colored dot to hide a line. | . Toca un punto de color para ocultar una línea. | . Toque um ponto colorido para ocultar uma linha. | . Touche un point de couleur pour masquer une ligne. | . Tocca un punto colorato per nascondere una riga. | . Tippe auf einen farbigen Punkt, um eine Linie auszublenden.
⓪ Zeros | ⓪ Ceros | ⓪ Zeros | ⓪ Zéros | ⓪ Zeri | ⓪ Nullstellen
Tip | Propina | Gorjeta | Pourboire | Mancia | Trinkgeld
Other | Otro | Outro | Autre | Altro | Andere
`);
