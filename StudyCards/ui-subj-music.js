'use strict';
/* the Music studio in Spanish, Portuguese, French and Italian (see uiRows in uilang.js). One row per line:  English | es | pt | fr | it
   # = a number, % = what is between the quotes. Names, symbols and code stay as they are. */
uiRows('music', `
/ Music studio | / Estudio de música | / Estúdio de música | / Studio de musique | / Studio musicale
Music studio | Estudio de música | Estúdio de música | Studio de musique | Studio musicale
Music | Música | Música | Musique | Musica
Theory | Teoría | Teoria | Théorie | Teoria
Ear training | Entrenamiento auditivo | Treino auditivo | Oreille musicale | Educazione dell’orecchio
Tuner | Afinador | Afinador | Accordeur | Accordatore
Drum machine | Caja de ritmos | Bateria eletrônica | Boîte à rythmes | Drum machine
Music maker | Creador de música | Criador de música | Créateur de musique | Crea musica
Sheet music | Partituras | Partituras | Partitions | Spartiti
Instrument | Instrumento | Instrumento | Instrument | Strumento
Move every note up or down by whole octaves | Subir o bajar todas las notas octavas enteras | Subir ou descer todas as notas em oitavas inteiras | Monter ou descendre toutes les notes d’octaves entières | Sposta tutte le note su o giù di ottave intere
Octave | Octava | Oitava | Octave | Ottava
Move every note up or down by half steps: +# plays C as D | Subir o bajar todas las notas por semitonos: +# toca C como D | Subir ou descer todas as notas em semitons: +# toca C como D | Monter ou descendre toutes les notes par demi-tons : +# joue C comme D | Sposta tutte le note su o giù di semitoni: +# suona C come D
Pitch (half steps) | Altura (semitonos) | Altura (semitons) | Hauteur (demi-tons) | Altezza (semitoni)
Make it a little sharp or flat. # cents = # half step | Un poco más agudo o grave. # cents = # semitono | Um pouco mais agudo ou grave. # cents = # semitom | Un peu plus aigu ou plus grave. # cents = # demi-ton | Un po’ più acuto o più grave. # cent = # semitono
Fine tune (cents) | Afinación fina (cents) | Ajuste fino (cents) | Réglage fin (cents) | Intonazione fine (cent)
How bright or muffled it sounds | Lo brillante o apagado que suena | O quanto soa brilhante ou abafado | Son côté brillant ou étouffé | Quanto suona brillante o smorzato
Brightness | Brillo | Brilho | Brillance | Brillantezza
How slowly each note starts: # = right away, more = a slow swell | Lo despacio que empieza cada nota: # = enseguida, más = entrada lenta | Quão devagar cada nota começa: # = na hora, mais = entrada lenta | La lenteur d’attaque de chaque note : # = tout de suite, plus = montée lente | Quanto lentamente parte ogni nota: # = subito, di più = attacco lento
Attack | Ataque | Ataque | Attaque | Attacco
How long each note fades after it ends | Cuánto tarda cada nota en apagarse al terminar | Quanto cada nota demora para sumir depois de acabar | Combien de temps chaque note s’estompe après la fin | Quanto dura la coda di ogni nota dopo la fine
Release | Liberación | Liberação | Relâchement | Rilascio
How loud this instrument is | Lo fuerte que suena este instrumento | Quão alto soa este instrumento | Le volume de cet instrument | Quanto è forte questo strumento
Volume | Volumen | Volume | Volume | Volume
Use a preset | Usar un ajuste guardado | Usar uma predefinição | Utiliser un préréglage | Usa un preset
Use a preset… | Usar un ajuste guardado… | Usar uma predefinição… | Utiliser un préréglage… | Usa un preset…
Starter presets | Ajustes de inicio | Predefinições iniciais | Préréglages de départ | Preset di base
Save this instrument’s sound with a name | Guardar el sonido de este instrumento con un nombre | Salvar o som deste instrumento com um nome | Enregistrer le son de cet instrument sous un nom | Salva il suono di questo strumento con un nome
Load presets from a .json file | Cargar ajustes desde un archivo .json | Carregar predefinições de um arquivo .json | Charger des préréglages depuis un fichier .json | Carica preset da un file .json
Save a preset first | Guarda un ajuste primero | Salve uma predefinição primeiro | Enregistre d’abord un préréglage | Salva prima un preset
Save as preset | Guardar como ajuste | Salvar como predefinição | Enregistrer comme préréglage | Salva come preset
Preview | Escuchar | Ouvir | Écouter | Ascolta
Back to normal | Volver a lo normal | Voltar ao normal | Revenir à la normale | Torna normale
That file is too big to be a presets file | Ese archivo es demasiado grande para ser de ajustes | Esse arquivo é grande demais para ser de predefinições | Ce fichier est trop gros pour être un fichier de préréglages | Quel file è troppo grande per essere un file di preset
That file isn’t a presets file (it isn’t valid JSON) | Ese archivo no es de ajustes (no es un JSON válido) | Esse arquivo não é de predefinições (não é um JSON válido) | Ce fichier n’est pas un fichier de préréglages (JSON non valide) | Quel file non è un file di preset (non è un JSON valido)
That file has no Estudiamos sound presets in it | Ese archivo no tiene ajustes de sonido de Estudiamos | Esse arquivo não tem predefinições de som do Estudiamos | Ce fichier ne contient aucun préréglage de son Estudiamos | Quel file non contiene preset di suono di Estudiamos
Imported sound | Sonido importado | Som importado | Son importé | Suono importato
Import | Importar | Importar | Importer | Importa
Export | Exportar | Exportar | Exporter | Esporta
Export just this one | Exportar solo este | Exportar só este | Exporter seulement celui-ci | Esporta solo questo
In Theory, notes always play at their real pitch so the lessons stay right; octave, pitch and fine tune change the Music maker. | En Teoría, las notas suenan siempre a su altura real para que las lecciones sean correctas; octava, altura y afinación fina cambian el Creador de música. | Na Teoria, as notas sempre tocam na altura real para as lições ficarem certas; oitava, altura e ajuste fino mudam o Criador de música. | Dans Théorie, les notes jouent toujours à leur vraie hauteur pour que les leçons restent justes ; octave, hauteur et réglage fin modifient le Créateur de musique. | In Teoria le note suonano sempre alla loro altezza reale perché le lezioni restino giuste; ottava, altezza e intonazione fine cambiano Crea musica.
Piano | Piano | Piano | Piano | Pianoforte
Synth | Sintetizador | Sintetizador | Synthé | Synth
Bass | Bajo | Baixo | Basse | Basso
Bells | Campanas | Sinos | Cloches | Campane
Organ | Órgano | Órgão | Orgue | Organo
Pluck | Pulsado | Dedilhado | Pincé | Pizzicato
Strings | Cuerdas | Cordas | Cordes | Archi
Flute | Flauta | Flauta | Flûte | Flauto
Brass | Metales | Metais | Cuivres | Ottoni
Marimba | Marimba | Marimba | Marimba | Marimba
Electric piano | Piano eléctrico | Piano elétrico | Piano électrique | Piano elettrico
Steel drum | Steel drum | Steel drum | Steel drum | Steel drum
Sound for | Sonido para | Som para | Son pour | Suono per
Waveform | Forma de onda | Forma de onda | Forme d’onde | Forma d’onda
Sine: soft and pure | Senoidal: suave y pura | Senoidal: suave e pura | Sinus : doux et pur | Sinusoide: morbida e pura
Triangle: mellow | Triangular: cálida | Triangular: suave | Triangle : moelleux | Triangolare: morbida
Square: hollow, #-bit | Cuadrada: hueca, # bits | Quadrada: oca, # bits | Carré : creux, # bits | Quadra: vuota, # bit
Sawtooth: buzzy and bright | Diente de sierra: zumbona y brillante | Dente de serra: zumbido e brilho | Dent de scie : vibrant et brillant | Dente di sega: ronzante e brillante
instant | instantáneo | instantâneo | instantané | istantaneo
normal | normal | normal | normal | normale
#-bit lead (Synth) | Melodía # bits (Sintetizador) | Solo # bits (Sintetizador) | Lead # bits (Synthé) | Lead # bit (Synth)
#-bit lead | Melodía # bits | Solo # bits | Lead # bits | Lead # bit
Chiptune bass (Bass) | Bajo chiptune (Bajo) | Baixo chiptune (Baixo) | Basse chiptune (Basse) | Basso chiptune (Basso)
Chiptune bass | Bajo chiptune | Baixo chiptune | Basse chiptune | Basso chiptune
Warm pad (Strings) | Fondo cálido (Cuerdas) | Pad quente (Cordas) | Nappe chaude (Cordes) | Pad caldo (Archi)
Warm pad | Fondo cálido | Pad quente | Nappe chaude | Pad caldo
Deep bass (Bass) | Bajo profundo (Bajo) | Baixo grave (Baixo) | Basse profonde (Basse) | Basso profondo (Basso)
Deep bass | Bajo profundo | Baixo grave | Basse profonde | Basso profondo
Music box (Bells) | Caja de música (Campanas) | Caixinha de música (Sinos) | Boîte à musique (Cloches) | Carillon (Campane)
Music box | Caja de música | Caixinha de música | Boîte à musique | Carillon
Soft flute (Flute) | Flauta suave (Flauta) | Flauta suave (Flauta) | Flûte douce (Flûte) | Flauto dolce (Flauto)
Soft flute | Flauta suave | Flauta suave | Flûte douce | Flauto dolce
Retro organ (Organ) | Órgano retro (Órgano) | Órgão retrô (Órgão) | Orgue rétro (Orgue) | Organo retrò (Organo)
Retro organ | Órgano retro | Órgão retrô | Orgue rétro | Organo retrò
Glass keys (Electric piano) | Teclas de cristal (Piano eléctrico) | Teclas de vidro (Piano elétrico) | Touches de verre (Piano électrique) | Tasti di vetro (Piano elettrico)
Glass keys | Teclas de cristal | Teclas de vidro | Touches de verre | Tasti di vetro
Piano keyboard | Teclado de piano | Teclado de piano | Clavier de piano | Tastiera del pianoforte
Tap any key to hear it. You can also play with your computer keyboard: | Toca cualquier tecla para oírla. También puedes tocar con el teclado del ordenador: | Toque qualquer tecla para ouvir. Você também pode tocar com o teclado do computador: | Touche une note pour l’entendre. Tu peux aussi jouer avec le clavier de l’ordinateur : | Tocca un tasto per sentirlo. Puoi anche suonare con la tastiera del computer:
are the white keys from C, and | son las teclas blancas desde C, y | são as teclas brancas a partir de C, e | sont les touches blanches à partir de C, et | sono i tasti bianchi da C, e
the black keys. | las negras. | as pretas. | les touches noires. | i tasti neri.
Circle of fifths | Círculo de quintas | Círculo das quintas | Cycle des quintes | Circolo delle quinte
Tap a key. Outside: major keys. Inside: their relative minors. | Toca una tonalidad. Fuera: tonalidades mayores. Dentro: sus relativas menores. | Toque um tom. Fora: tons maiores. Dentro: seus relativos menores. | Touche une tonalité. À l’extérieur : les majeures. À l’intérieur : leurs relatives mineures. | Tocca una tonalità. Fuori: tonalità maggiori. Dentro: le relative minori.
has no sharps or flats; its relative minor is | no tiene sostenidos ni bemoles; su relativa menor es | não tem sustenidos nem bemóis; seu relativo menor é | n’a ni dièse ni bémol ; sa relative mineure est | non ha diesis né bemolli; la sua relativa minore è
Tap to hear each chord. Many songs use just I, IV, V and vi. | Toca para oír cada acorde. Muchas canciones usan solo I, IV, V y vi. | Toque para ouvir cada acorde. Muitas músicas usam só I, IV, V e vi. | Touche pour entendre chaque accord. Beaucoup de chansons utilisent seulement I, IV, V et vi. | Tocca per sentire ogni accordo. Tante canzoni usano solo I, IV, V e vi.
Starting note | Nota inicial | Nota inicial | Note de départ | Nota di partenza
Show | Mostrar | Mostrar | Afficher | Mostra
Scales | Escalas | Escalas | Gammes | Scale
Chords | Acordes | Acordes | Accords | Accordi
Intervals | Intervalos | Intervalos | Intervalles | Intervalli
Interval | Intervalo | Intervalo | Intervalle | Intervallo
Scale | Escala | Escala | Gamme | Scala
Chord | Acorde | Acorde | Accord | Accordo
Minor #nd (m#, # half step) | #.ª menor (m#, # semitono) | #ª menor (m#, # semitom) | #e mineure (m#, # demi-ton) | #ª minore (m#, # semitono)
Major #nd (M#, # half steps) | #.ª mayor (M#, # semitonos) | #ª maior (M#, # semitons) | #e majeure (M#, # demi-tons) | #ª maggiore (M#, # semitoni)
Minor #rd (m#, # half steps) | #.ª menor (m#, # semitonos) | #ª menor (m#, # semitons) | #e mineure (m#, # demi-tons) | #ª minore (m#, # semitoni)
Major #rd (M#, # half steps) | #.ª mayor (M#, # semitonos) | #ª maior (M#, # semitons) | #e majeure (M#, # demi-tons) | #ª maggiore (M#, # semitoni)
Perfect #th (P#, # half steps) | #.ª justa (P#, # semitonos) | #ª justa (P#, # semitons) | #e juste (P#, # demi-tons) | #ª giusta (P#, # semitoni)
Tritone (TT, # half steps) | Tritono (TT, # semitonos) | Trítono (TT, # semitons) | Triton (TT, # demi-tons) | Tritono (TT, # semitoni)
Minor #th (m#, # half steps) | #.ª menor (m#, # semitonos) | #ª menor (m#, # semitons) | #e mineure (m#, # demi-tons) | #ª minore (m#, # semitoni)
Major #th (M#, # half steps) | #.ª mayor (M#, # semitonos) | #ª maior (M#, # semitons) | #e majeure (M#, # demi-tons) | #ª maggiore (M#, # semitoni)
Octave (P#, # half steps) | Octava (P#, # semitonos) | Oitava (P#, # semitons) | Octave (P#, # demi-tons) | Ottava (P#, # semitoni)
Minor #nd | #.ª menor | #ª menor | #e mineure | #ª minore
Major #nd | #.ª mayor | #ª maior | #e majeure | #ª maggiore
Minor #rd | #.ª menor | #ª menor | #e mineure | #ª minore
Major #rd | #.ª mayor | #ª maior | #e majeure | #ª maggiore
Perfect #th | #.ª justa | #ª justa | #e juste | #ª giusta
Minor #th | #.ª menor | #ª menor | #e mineure | #ª minore
Major #th | #.ª mayor | #ª maior | #e majeure | #ª maggiore
Tritone | Tritono | Trítono | Triton | Tritono
Note names | Nombres de las notas | Nomes das notas | Noms des notes | Nomi delle note
Perfect #th up from C | #.ª justa por encima de C | #ª justa acima de C | #e juste au-dessus de C | #ª giusta sopra C
# half steps apart. | Separadas por # semitonos. | # semitons de distância. | À # demi-tons d’écart. | A # semitoni di distanza.
Major | Mayor | Maior | Majeur | Maggiore
Minor | Menor | Menor | Mineur | Minore
Natural minor | Menor natural | Menor natural | Mineure naturelle | Minore naturale
Harmonic minor | Menor armónica | Menor harmônica | Mineure harmonique | Minore armonica
Melodic minor (up) | Menor melódica (subiendo) | Menor melódica (subindo) | Mineure mélodique (montante) | Minore melodica (ascendente)
Major pentatonic | Pentatónica mayor | Pentatônica maior | Pentatonique majeure | Pentatonica maggiore
Minor pentatonic | Pentatónica menor | Pentatônica menor | Pentatonique mineure | Pentatonica minore
Blues | Blues | Blues | Blues | Blues
Dorian mode | Modo dórico | Modo dórico | Mode dorien | Modo dorico
Phrygian mode | Modo frigio | Modo frígio | Mode phrygien | Modo frigio
Lydian mode | Modo lidio | Modo lídio | Mode lydien | Modo lidio
Mixolydian mode | Modo mixolidio | Modo mixolídio | Mode mixolydien | Modo misolidio
Chromatic | Cromática | Cromática | Chromatique | Cromatica
Happy and bright. Whole, whole, half, whole, whole, whole, half. | Alegre y luminosa. Tono, tono, semitono, tono, tono, tono, semitono. | Alegre e brilhante. Tom, tom, semitom, tom, tom, tom, semitom. | Joyeuse et lumineuse. Ton, ton, demi-ton, ton, ton, ton, demi-ton. | Allegra e luminosa. Tono, tono, semitono, tono, tono, tono, semitono.
Sad or serious. The relative minor starts on the #th note of a major scale. | Triste o seria. La relativa menor empieza en la #.ª nota de una escala mayor. | Triste ou séria. O relativo menor começa na #ª nota de uma escala maior. | Triste ou grave. La relative mineure commence sur la #e note d’une gamme majeure. | Triste o seria. La relativa minore parte dalla #ª nota di una scala maggiore.
Minor with a raised #th: a big jump between the #th and #th notes. | Menor con la #.ª elevada: un gran salto entre la #.ª y la #.ª nota. | Menor com a #ª elevada: um salto grande entre a #ª e a #ª notas. | Mineure avec la #e haussée : un grand saut entre la #e et la #e note. | Minore con la #ª alzata: un grande salto tra la #ª e la #ª nota.
Minor with a raised #th and #th on the way up. | Menor con la #.ª y la #.ª elevadas al subir. | Menor com a #ª e a #ª elevadas na subida. | Mineure avec les #e et #e haussées en montant. | Minore con la #ª e la #ª alzate in salita.
Five notes, no half steps. Hard to sound wrong! | Cinco notas, sin semitonos. ¡Es difícil que suene mal! | Cinco notas, sem semitons. Difícil soar errado! | Cinq notes, sans demi-tons. Difficile de sonner faux ! | Cinque note, niente semitoni. Difficile stonare!
Five notes used everywhere in rock and blues solos. | Cinco notas que se usan en todas partes en solos de rock y blues. | Cinco notas usadas em toda parte em solos de rock e blues. | Cinq notes utilisées partout dans les solos de rock et de blues. | Cinque note usate ovunque negli assoli rock e blues.
Minor pentatonic plus the “%” (the flat #th). | Pentatónica menor más la “blue note” (la #.ª bemol). | Pentatônica menor mais a “blue note” (a #ª bemol). | Pentatonique mineure plus la « blue note » (la #e bémol). | Pentatonica minore più la “blue note” (la #ª bemolle).
Minor with a brighter #th. | Menor con una #.ª más luminosa. | Menor com uma #ª mais brilhante. | Mineure avec une #e plus lumineuse. | Minore con una #ª più luminosa.
Minor with a flat #nd: a dark, Spanish sound. | Menor con la #.ª bemol: un sonido oscuro y español. | Menor com a #ª bemol: um som escuro e espanhol. | Mineure avec la #e bémol : un son sombre et espagnol. | Minore con la #ª bemolle: un suono scuro e spagnolo.
Major with a raised #th: dreamy. | Mayor con la #.ª elevada: de ensueño. | Maior com a #ª elevada: sonhador. | Majeure avec la #e haussée : rêveur. | Maggiore con la #ª alzata: sognante.
Major with a flat #th: bluesy and rocky. | Mayor con la #.ª bemol: a blues y a rock. | Maior com a #ª bemol: com cara de blues e rock. | Majeure avec la #e bémol : blues et rock. | Maggiore con la #ª bemolle: blues e rock.
All twelve notes, every half step. | Las doce notas, semitono a semitono. | As doze notas, semitom a semitom. | Les douze notes, demi-ton par demi-ton. | Tutte le dodici note, semitono per semitono.
Steps: W – W – H – W – W – W – H | Pasos: T – T – S – T – T – T – S | Passos: T – T – S – T – T – T – S | Pas : T – T – D – T – T – T – D | Passi: T – T – S – T – T – T – S
(W = whole step, H = half step) | (T = tono, S = semitono) | (T = tom, S = semitom) | (T = ton, D = demi-ton) | (T = tono, S = semitono)
Diminished | Disminuido | Diminuto | Diminué | Diminuito
Augmented | Aumentado | Aumentado | Augmenté | Aumentato
Dominant #th | #.ª de dominante | #ª da dominante | #e de dominante | #ª di dominante
Major #th chord | Acorde de #.ª mayor | Acorde de #ª maior | Accord de #e majeure | Accordo di #ª maggiore
Diminished #th | #.ª disminuida | #ª diminuta | #e diminuée | #ª diminuita
Sus# | Sus# | Sus# | Sus# | Sus#
# – # – #. Happy. | # – # – #. Alegre. | # – # – #. Alegre. | # – # – #. Joyeux. | # – # – #. Allegro.
# – ♭# – #. Sad. | # – ♭# – #. Triste. | # – ♭# – #. Triste. | # – ♭# – #. Triste. | # – ♭# – #. Triste.
# – ♭# – ♭#. Tense. | # – ♭# – ♭#. Tenso. | # – ♭# – ♭#. Tenso. | # – ♭# – ♭#. Tendu. | # – ♭# – ♭#. Teso.
# – # – ♯#. Floating, unsettled. | # – # – ♯#. Flotante, inquieto. | # – # – ♯#. Flutuante, inquieto. | # – # – ♯#. Flottant, instable. | # – # – ♯#. Sospeso, instabile.
# – # – #. Open, neither happy nor sad. | # – # – #. Abierto, ni alegre ni triste. | # – # – #. Aberto, nem alegre nem triste. | # – # – #. Ouvert, ni joyeux ni triste. | # – # – #. Aperto, né allegro né triste.
# – # – #. Wants to resolve to major. | # – # – #. Pide resolver a mayor. | # – # – #. Quer resolver para maior. | # – # – #. Veut se résoudre en majeur. | # – # – #. Vuole risolvere in maggiore.
# – # – # – ♭#. Wants to move home. | # – # – # – ♭#. Pide volver a casa. | # – # – # – ♭#. Quer voltar para casa. | # – # – # – ♭#. Veut rentrer à la maison. | # – # – # – ♭#. Vuole tornare a casa.
# – # – # – #. Soft and jazzy. | # – # – # – #. Suave y jazzero. | # – # – # – #. Suave e jazzístico. | # – # – # – #. Doux et jazzy. | # – # – # – #. Morbido e jazz.
# – ♭# – # – ♭#. Mellow. | # – ♭# – # – ♭#. Cálido. | # – ♭# – # – ♭#. Suave. | # – ♭# – # – ♭#. Moelleux. | # – ♭# – # – ♭#. Morbido.
All minor thirds. Spooky! | Todo terceras menores. ¡Da miedo! | Só terças menores. Assustador! | Que des tierces mineures. Inquiétant ! | Tutte terze minori. Inquietante!
Play one by one | Tocar una a una | Tocar uma a uma | Jouer une par une | Suona una alla volta
Play | Tocar | Tocar | Jouer | Suona
Stop | Parar | Parar | Arrêter | Ferma
Metronome | Metrónomo | Metrônomo | Métronome | Metronomo
Key | Tonalidad | Tom | Tonalité | Tonalità
Major or minor scale | Escala mayor o menor | Escala maior ou menor | Gamme majeure ou mineure | Scala maggiore o minore
Name the note | Nombra la nota | Diga a nota | Nomme la note | Indovina la nota
Listen to two notes. How far apart are they? | Escucha dos notas. ¿A qué distancia están? | Ouça duas notas. Qual a distância entre elas? | Écoute deux notes. Quel est leur écart ? | Ascolta due note. Quanto sono distanti?
Listen to the chord. What kind is it? | Escucha el acorde. ¿De qué tipo es? | Ouça o acorde. De que tipo é? | Écoute l’accord. De quel type est-il ? | Ascolta l’accordo. Di che tipo è?
Listen to the scale. Is it major or minor? | Escucha la escala. ¿Es mayor o menor? | Ouça a escala. É maior ou menor? | Écoute la gamme. Majeure ou mineure ? | Ascolta la scala. È maggiore o minore?
First you hear C, then a mystery note. Which note is it? | Primero oyes C y luego una nota misteriosa. ¿Qué nota es? | Primeiro você ouve C, depois uma nota misteriosa. Que nota é? | D’abord tu entends C, puis une note mystère. Laquelle est-ce ? | Prima senti C, poi una nota misteriosa. Quale nota è?
Start listening | Empezar a escuchar | Começar a ouvir | Commencer l’écoute | Inizia ad ascoltare
Hear it again | Oír otra vez | Ouvir de novo | Réécouter | Riascolta
Hear it | Escuchar | Ouvir | Écouter | Ascolta
Next ▶ | Siguiente ▶ | Próximo ▶ | Suivant ▶ | Avanti ▶
They’re | Son | São | Ce sont | Sono
Tap Start and allow the microphone | Toca Empezar y permite el micrófono | Toque Começar e permita o microfone | Touche Commencer et autorise le micro | Tocca Inizia e consenti il microfono
Start tuning | Empezar a afinar | Começar a afinar | Commencer à accorder | Inizia ad accordare
Stop listening | Dejar de escuchar | Parar de ouvir | Arrêter l’écoute | Smetti di ascoltare
Any note | Cualquier nota | Qualquer nota | N’importe quelle note | Qualsiasi nota
Guitar (standard) | Guitarra (estándar) | Violão (padrão) | Guitare (standard) | Chitarra (standard)
Bass guitar | Bajo eléctrico | Baixo elétrico | Guitare basse | Basso elettrico
Ukulele | Ukelele | Ukulele | Ukulélé | Ukulele
Violin | Violín | Violino | Violon | Violino
Viola | Viola | Viola | Alto | Viola
Cello | Violonchelo | Violoncelo | Violoncelle | Violoncello
Shows the nearest note to whatever you play or sing. Pick an instrument to tune its strings. | Muestra la nota más cercana a lo que toques o cantes. Elige un instrumento para afinar sus cuerdas. | Mostra a nota mais próxima do que você tocar ou cantar. Escolha um instrumento para afinar as cordas. | Affiche la note la plus proche de ce que tu joues ou chantes. Choisis un instrument pour accorder ses cordes. | Mostra la nota più vicina a quello che suoni o canti. Scegli uno strumento per accordarne le corde.
The sound from your microphone stays on this device. Within ±# cents counts as in tune. | El sonido del micrófono se queda en este dispositivo. A ±# cents o menos cuenta como afinado. | O som do microfone fica neste dispositivo. Até ±# cents conta como afinado. | Le son du micro reste sur cet appareil. À ±# cents près, c’est juste. | Il suono del microfono resta su questo dispositivo. Entro ±# cent è intonato.
Tap a string to hear its note. The string you’re closest to lights up, and turns green when it’s in tune. | Toca una cuerda para oír su nota. Se ilumina la cuerda más cercana y se pone verde cuando está afinada. | Toque uma corda para ouvir a nota. A corda mais próxima acende e fica verde quando está afinada. | Touche une corde pour entendre sa note. La corde la plus proche s’allume et devient verte quand elle est juste. | Tocca una corda per sentirne la nota. La corda più vicina si illumina e diventa verde quando è intonata.
Hear this string’s note | Oír la nota de esta cuerda | Ouvir a nota desta corda | Écouter la note de cette corde | Ascolta la nota di questa corda
This browser can’t make or hear sound. | Este navegador no puede crear ni oír sonido. | Este navegador não consegue criar nem ouvir som. | Ce navigateur ne peut ni produire ni entendre de son. | Questo browser non può creare né sentire suoni.
This browser can’t use the microphone here. Try Chrome or Edge, or open Estudiamos on a secure (https) address. | Este navegador no puede usar el micrófono aquí. Prueba Chrome o Edge, o abre Estudiamos en una dirección segura (https). | Este navegador não pode usar o microfone aqui. Tente o Chrome ou o Edge, ou abra o Estudiamos num endereço seguro (https). | Ce navigateur ne peut pas utiliser le micro ici. Essaie Chrome ou Edge, ou ouvre Estudiamos sur une adresse sécurisée (https). | Questo browser non può usare il microfono qui. Prova Chrome o Edge, o apri Estudiamos da un indirizzo sicuro (https).
The microphone is blocked. Allow it in your browser’s site settings, then try again. | El micrófono está bloqueado. Permítelo en los ajustes del sitio del navegador y vuelve a intentarlo. | O microfone está bloqueado. Permita nas configurações do site do navegador e tente de novo. | Le micro est bloqué. Autorise-le dans les réglages du site de ton navigateur, puis réessaie. | Il microfono è bloccato. Consentilo nelle impostazioni del sito del browser, poi riprova.
No microphone was found. | No se encontró ningún micrófono. | Nenhum microfone encontrado. | Aucun micro trouvé. | Nessun microfono trovato.
Play or sing one note | Toca o canta una nota | Toque ou cante uma nota | Joue ou chante une note | Suona o canta una nota
In tune! | ¡Afinado! | Afinado! | Juste ! | Intonato!
Much too low | Demasiado grave | Grave demais | Beaucoup trop grave | Troppo basso
Much too high | Demasiado agudo | Agudo demais | Beaucoup trop aigu | Troppo alto
↑ A little low: tighten / go up | ↑ Un poco grave: tensa / sube | ↑ Um pouco grave: aperte / suba | ↑ Un peu grave : tends / monte | ↑ Un po’ basso: tendi / sali
↓ A little high: loosen / go down | ↓ Un poco agudo: afloja / baja | ↓ Um pouco agudo: afrouxe / desça | ↓ Un peu aigu : détends / descends | ↓ Un po’ alto: allenta / scendi
Tempo | Tempo | Andamento | Tempo | Tempo
Swing | Swing | Swing | Swing | Swing
A click on every beat while it plays | Un clic en cada pulso mientras suena | Um clique em cada tempo enquanto toca | Un clic à chaque temps pendant la lecture | Un clic a ogni battito mentre suona
The beat | El ritmo | A batida | Le rythme | Il ritmo
How many beats in a bar | Cuántos pulsos hay en un compás | Quantos tempos há num compasso | Combien de temps par mesure | Quanti battiti in una battuta
Start from a beat | Empezar con un ritmo | Começar com uma batida | Partir d’un rythme | Parti da un ritmo
Start from a beat… | Empezar con un ritmo… | Começar com uma batida… | Partir d’un rythme… | Parti da un ritmo…
Master volume | Volumen general | Volume geral | Volume général | Volume generale
Too loud: turn something down | Demasiado alto: baja algo | Alto demais: abaixe alguma coisa | Trop fort : baisse quelque chose | Troppo forte: abbassa qualcosa
Mute this drum | Silenciar este tambor | Silenciar este tambor | Couper cette percussion | Silenzia questa percussione
Metronome off | Metrónomo apagado | Metrônomo desligado | Métronome coupé | Metronomo spento
Time | Compás | Compasso | Mesure | Tempo
Rock beat | Ritmo de rock | Batida de rock | Rythme rock | Ritmo rock
Four on the floor | Cuatro en el suelo | Quatro no chão | Four on the floor | Cassa dritta
Boom bap | Boom bap | Boom bap | Boom bap | Boom bap
Latin groove | Ritmo latino | Groove latino | Groove latin | Groove latino
Half time | Medio tiempo | Meio tempo | Demi-temps | Half time
March | Marcha | Marcha | Marche | Marcia
Mixer | Mezclador | Mixer | Table de mixage | Mixer
Master | General | Geral | Général | Generale
Drums | Batería | Bateria | Batterie | Batteria
The bars show how loud each part is right now. Instruments appear here once their track has notes. | Las barras muestran lo fuerte que suena cada parte ahora. Los instrumentos aparecen aquí cuando su pista tiene notas. | As barras mostram quão alto cada parte soa agora. Os instrumentos aparecem aqui quando a faixa deles tem notas. | Les barres montrent le volume de chaque partie en ce moment. Les instruments apparaissent ici dès que leur piste a des notes. | Le barre mostrano quanto suona forte ogni parte ora. Gli strumenti compaiono qui quando la loro traccia ha delle note.
Kick | Bombo | Bumbo | Grosse caisse | Cassa
Snare | Caja | Caixa | Caisse claire | Rullante
Hi-hat | Charles | Chimbal | Charleston | Charleston
Open hat | Charles abierto | Chimbal aberto | Charleston ouvert | Charleston aperto
Clap | Palmas | Palmas | Clap | Battito di mani
Low tom | Tom grave | Tom grave | Tom basse | Tom basso
High tom | Tom agudo | Tom agudo | Tom aigu | Tom alto
Cowbell | Cencerro | Cowbell | Cloche | Campanaccio
Clear beat | Borrar ritmo | Limpar batida | Effacer le rythme | Cancella ritmo
Play my music maker tracks too | Tocar también mis pistas del creador de música | Tocar também minhas faixas do criador de música | Jouer aussi mes pistes du créateur de musique | Suona anche le mie tracce di Crea musica
Tap a box to add a hit, tap again for a louder hit, a third time to remove it. # boxes = # beat. | Toca una casilla para añadir un golpe, otra vez para uno más fuerte y una tercera para quitarlo. # casillas = # ritmo. | Toque uma casa para adicionar uma batida, de novo para uma mais forte e uma terceira vez para tirar. # casas = # batida. | Touche une case pour ajouter un coup, encore pour un coup plus fort, une troisième fois pour l’enlever. # cases = # rythme. | Tocca una casella per aggiungere un colpo, di nuovo per uno più forte, una terza volta per toglierlo. # caselle = # ritmo.
Tracks | Pistas | Faixas | Pistes | Tracce
Muted: tap to play this track | Silenciada: toca para oír esta pista | Silenciada: toque para tocar esta faixa | Coupée : touche pour jouer cette piste | Silenziata: tocca per suonare questa traccia
Make up a melody in this scale | Inventar una melodía en esta escala | Inventar uma melodia nesta escala | Inventer une mélodie dans cette gamme | Inventa una melodia in questa scala
Each instrument is its own track with its own key and scale. Tap an instrument to write its part; | Cada instrumento es una pista con su propia tonalidad y escala. Toca un instrumento para escribir su parte; | Cada instrumento é uma faixa com seu próprio tom e escala. Toque num instrumento para escrever a parte dele; | Chaque instrument est une piste avec sa propre tonalité et sa gamme. Touche un instrument pour écrire sa partie ; | Ogni strumento è una traccia con la sua tonalità e scala. Tocca uno strumento per scriverne la parte;
chooses which tracks play. | elige qué pistas suenan. | escolhe quais faixas tocam. | choisit les pistes qui jouent. | sceglie quali tracce suonano.
Saved for this instrument and kept in your saved songs. | Se guarda para este instrumento y en tus canciones guardadas. | Salvo para este instrumento e nas suas músicas salvas. | Enregistré pour cet instrument et dans tes chansons enregistrées. | Salvato per questo strumento e nelle tue canzoni salvate.
Play the drum beat too | Tocar también el ritmo de batería | Tocar a batida da bateria também | Jouer aussi le rythme de batterie | Suona anche il ritmo di batteria
Clear this track | Borrar esta pista | Limpar esta faixa | Effacer cette piste | Cancella questa traccia
Clear all tracks | Borrar todas las pistas | Limpar todas as faixas | Effacer toutes les pistes | Cancella tutte le tracce
All tracks cleared | Pistas borradas | Faixas limpas | Pistes effacées | Tracce cancellate
Surprise melody | Melodía sorpresa | Melodia surpresa | Mélodie surprise | Melodia a sorpresa
Add to tray | Añadir a la bandeja | Adicionar à bandeja | Ajouter au plateau | Aggiungi al vassoio
Save song | Guardar canción | Salvar música | Enregistrer la chanson | Salva canzone
Name your song | Ponle nombre a tu canción | Dê um nome à sua música | Nomme ta chanson | Dai un nome alla tua canzone
Open a saved song | Abrir una canción guardada | Abrir uma música salva | Ouvrir une chanson enregistrée | Apri una canzone salvata
Open a saved song… | Abrir una canción guardada… | Abrir uma música salva… | Ouvrir une chanson enregistrée… | Apri una canzone salvata…
Every row is a note of the scale, so it always fits. The darker rows are the key note. | Cada fila es una nota de la escala, así que siempre encaja. Las filas más oscuras son la tónica. | Cada linha é uma nota da escala, então sempre combina. As linhas mais escuras são a tônica. | Chaque ligne est une note de la gamme, donc ça va toujours bien. Les lignes plus foncées sont la tonique. | Ogni riga è una nota della scala, quindi sta sempre bene. Le righe più scure sono la tonica.
Tray | Bandeja | Bandeja | Plateau | Vassoio
# of # parts | # de # partes | # de # partes | # parties sur # | # parti su #
Play tray | Tocar bandeja | Tocar bandeja | Jouer le plateau | Suona il vassoio
Loop off | Bucle desactivado | Loop desligado | Boucle coupée | Ciclo spento
Loop on | Bucle activado | Loop ligado | Boucle activée | Ciclo attivo
Make a part above, then tap | Crea una parte arriba y toca | Crie uma parte acima e toque | Crée une partie ci-dessus, puis touche | Crea una parte qui sopra, poi tocca
Make a part above, then tap 📥 Add to tray | Crea una parte arriba y toca 📥 Añadir a la bandeja | Crie uma parte acima e toque 📥 Adicionar à bandeja | Crée une partie ci-dessus, puis touche 📥 Ajouter au plateau | Crea una parte qui sopra, poi tocca 📥 Aggiungi al vassoio
Each part is one bar of everything in the grid: every track that’s on, plus the drum beat. Drag parts (or use ◀ ▶▶) to change the order. | Cada parte es un compás de todo lo que hay en la cuadrícula: todas las pistas activas más el ritmo de batería. Arrastra las partes (o usa ◀ ▶▶) para cambiar el orden. | Cada parte é um compasso de tudo o que está na grade: todas as faixas ligadas e a batida. Arraste as partes (ou use ◀ ▶▶) para mudar a ordem. | Chaque partie est une mesure de tout ce qui est dans la grille : chaque piste active, plus le rythme de batterie. Fais glisser les parties (ou utilise ◀ ▶▶) pour changer l’ordre. | Ogni parte è una battuta di tutto ciò che c’è nella griglia: ogni traccia attiva più il ritmo di batteria. Trascina le parti (o usa ◀ ▶▶) per cambiare l’ordine.
opens a part in the grid; change it and tap | abre una parte en la cuadrícula; cámbiala y toca | abre uma parte na grade; mude e toque | ouvre une partie dans la grille ; modifie-la et touche | apre una parte nella griglia; cambiala e tocca
Update part | Actualizar parte | Atualizar parte | Mettre à jour la partie | Aggiorna parte
Done editing | Terminar | Concluir edição | Terminer | Fine modifica
Empty tray | Vaciar bandeja | Esvaziar bandeja | Vider le plateau | Svuota vassoio
The tray is full: remove a part first | La bandeja está llena: quita una parte primero | A bandeja está cheia: tire uma parte primeiro | Le plateau est plein : enlève d’abord une partie | Il vassoio è pieno: togli prima una parte
The tray is full (# parts) | La bandeja está llena (# partes) | A bandeja está cheia (# partes) | Le plateau est plein (# parties) | Il vassoio è pieno (# parti)
Add some notes or drum hits first | Añade primero algunas notas o golpes de batería | Adicione algumas notas ou batidas primeiro | Ajoute d’abord quelques notes ou coups de batterie | Aggiungi prima qualche nota o colpo di batteria
Name this part (for example Intro, Verse, Chorus) | Ponle nombre a esta parte (por ejemplo Intro, Estrofa, Estribillo) | Dê um nome a esta parte (por exemplo Intro, Verso, Refrão) | Nomme cette partie (par exemple Intro, Couplet, Refrain) | Dai un nome a questa parte (per esempio Intro, Strofa, Ritornello)
Take all the parts out of the tray? | ¿Sacar todas las partes de la bandeja? | Tirar todas as partes da bandeja? | Retirer toutes les parties du plateau ? | Togliere tutte le parti dal vassoio?
Part removed from the tray | Parte quitada de la bandeja | Parte retirada da bandeja | Partie retirée du plateau | Parte tolta dal vassoio
Tray emptied | Bandeja vaciada | Bandeja esvaziada | Plateau vidé | Vassoio svuotato
Drag to change the order | Arrastra para cambiar el orden | Arraste para mudar a ordem | Fais glisser pour changer l’ordre | Trascina per cambiare l’ordine
Tap to rename (e.g. Verse, Chorus) | Toca para cambiar el nombre (p. ej. Estrofa, Estribillo) | Toque para renomear (ex.: Verso, Refrão) | Touche pour renommer (ex. Couplet, Refrain) | Tocca per rinominare (es. Strofa, Ritornello)
Move earlier | Mover antes | Mover para antes | Déplacer plus tôt | Sposta prima
Move later | Mover después | Mover para depois | Déplacer plus tard | Sposta dopo
Play from this part | Tocar desde esta parte | Tocar a partir desta parte | Jouer à partir de cette partie | Suona da questa parte
Open this part in the grid to change it | Abrir esta parte en la cuadrícula para cambiarla | Abrir esta parte na grade para mudá-la | Ouvrir cette partie dans la grille pour la modifier | Apri questa parte nella griglia per cambiarla
Remove from the tray | Quitar de la bandeja | Tirar da bandeja | Retirer du plateau | Togli dal vassoio
𝄞 Treble clef staff | 𝄞 Pentagrama en clave de sol | 𝄞 Pauta na clave de sol | 𝄞 Portée en clé de sol | 𝄞 Pentagramma in chiave di violino
Staff & clefs | Pentagrama y claves | Pauta e claves | Portée et clés | Pentagramma e chiavi
Note values | Figuras musicales | Figuras musicais | Valeurs des notes | Valori delle note
Time signatures | Compases | Fórmulas de compasso | Signatures rythmiques | Indicazioni di tempo
♯ Key signatures | ♯ Armaduras | ♯ Armaduras de clave | ♯ Armures | ♯ Armature di chiave
Dynamics & tempo | Dinámica y tempo | Dinâmica e andamento | Nuances et tempo | Dinamica e tempo
Repeats & road map | Repeticiones y recorrido | Repetições e roteiro | Reprises et parcours | Ritornelli e percorso
Note-reading quiz | Prueba de lectura de notas | Teste de leitura de notas | Quiz de lecture de notes | Quiz di lettura delle note
𝄞 Treble clef | 𝄞 Clave de sol | 𝄞 Clave de sol | 𝄞 Clé de sol | 𝄞 Chiave di violino
𝄢 Bass clef | 𝄢 Clave de fa | 𝄢 Clave de fá | 𝄢 Clé de fa | 𝄢 Chiave di basso
𝄞 Treble | 𝄞 Sol | 𝄞 Sol | 𝄞 Sol | 𝄞 Violino
𝄢 Bass | 𝄢 Fa | 𝄢 Fá | 𝄢 Fa | 𝄢 Basso
Spaces | Espacios | Espaços | Interlignes | Spazi
The treble clef curls around the | La clave de sol se enrosca alrededor de la | A clave de sol se enrola em volta da | La clé de sol s’enroule autour de la | La chiave di violino si avvolge attorno alla
G line | línea de G | linha de G | ligne de G | linea del G
(#nd line), so it’s also called the G clef. Middle C sits on one ledger line below the staff. | (#.ª línea), por eso también se llama clave de G. El C central está en una línea adicional debajo del pentagrama. | (#ª linha), por isso também se chama clave de G. O C central fica numa linha suplementar abaixo da pauta. | (#e ligne), d’où son autre nom de clé de G. Le C du milieu est sur une ligne supplémentaire sous la portée. | (#ª linea), per questo si chiama anche chiave di G. Il C centrale sta su un taglio addizionale sotto il pentagramma.
The bass clef’s two dots sit around the | Los dos puntos de la clave de fa rodean la | Os dois pontos da clave de fá ficam em volta da | Les deux points de la clé de fa entourent la | I due punti della chiave di basso stanno attorno alla
F line | línea de F | linha de F | ligne de F | linea del F
(#th line), so it’s also called the F clef. Middle C sits on one ledger line above the staff. | (#.ª línea), por eso también se llama clave de F. El C central está en una línea adicional encima del pentagrama. | (#ª linha), por isso também se chama clave de F. O C central fica numa linha suplementar acima da pauta. | (#e ligne), d’où son autre nom de clé de F. Le C du milieu est sur une ligne supplémentaire au-dessus de la portée. | (#ª linea), per questo si chiama anche chiave di F. Il C centrale sta su un taglio addizionale sopra il pentagramma.
Every note from below the staff to above it — tap one to hear it | Todas las notas desde debajo del pentagrama hasta encima: toca una para oírla | Todas as notas de baixo até acima da pauta: toque numa para ouvir | Toutes les notes de sous la portée jusqu’au-dessus : touche-en une pour l’entendre | Tutte le note da sotto a sopra il pentagramma: toccane una per sentirla
Notes go up the alphabet as they go up the staff: A B C D E F G, then back to A. | Las notas avanzan por el alfabeto al subir por el pentagrama: A B C D E F G, y vuelta a A. | As notas sobem no alfabeto conforme sobem na pauta: A B C D E F G, e voltam para A. | Les notes suivent l’alphabet en montant sur la portée : A B C D E F G, puis retour à A. | Le note salgono nell’alfabeto mentre salgono sul pentagramma: A B C D E F G, poi di nuovo A.
Ledger lines | Las líneas adicionales | As linhas suplementares | Les lignes supplémentaires | I tagli addizionali
are short extra lines for notes above or below the five lines. Piano music uses both clefs together (the | son líneas cortas extra para notas por encima o por debajo de las cinco líneas. La música de piano usa las dos claves juntas (el | são linhas curtas extras para notas acima ou abaixo das cinco linhas. A música de piano usa as duas claves juntas (o | sont de petites lignes en plus pour les notes au-dessus ou en dessous des cinq lignes. La musique pour piano utilise les deux clés ensemble (le | sono brevi linee extra per le note sopra o sotto le cinque linee. La musica per pianoforte usa le due chiavi insieme (il
grand staff | sistema de piano | sistema de piano | grand système | doppio pentagramma
): treble for the right hand, bass for the left, with middle C between them. | ): sol para la mano derecha, fa para la izquierda, con el C central entre ambas. | ): sol para a mão direita, fá para a esquerda, com o C central entre elas. | ) : sol pour la main droite, fa pour la gauche, avec le C du milieu entre les deux. | ): violino per la mano destra, basso per la sinistra, con il C centrale in mezzo.
On the staff | En el pentagrama | Na pauta | Sur la portée | Sul pentagramma
With ledger lines | Con líneas adicionales | Com linhas suplementares | Avec lignes supplémentaires | Con tagli addizionali
What note is this? | ¿Qué nota es? | Que nota é esta? | Quelle est cette note ? | Che nota è?
Next note → | Siguiente nota → | Próxima nota → | Note suivante → | Nota successiva →
Count up or down from the nearest line you know, one letter per line or space. | Cuenta hacia arriba o abajo desde la línea más cercana que conozcas, una letra por línea o espacio. | Conte para cima ou para baixo a partir da linha mais próxima que você conhece, uma letra por linha ou espaço. | Compte vers le haut ou le bas depuis la ligne la plus proche que tu connais, une lettre par ligne ou interligne. | Conta su o giù dalla linea più vicina che conosci, una lettera per linea o spazio.
Hear how long it lasts | Oír cuánto dura | Ouvir quanto dura | Écouter sa durée | Ascolta quanto dura
How notes split | Cómo se dividen las notas | Como as notas se dividem | Comment les notes se divisent | Come si dividono le note
Counted in #/# time, where a quarter note gets one beat. A | Contado en #/#, donde la negra vale un pulso. Un | Contado em #/#, em que a semínima vale um tempo. Uma | Compté en #/#, où la noire vaut un temps. Un | Contato in #/#, dove la semiminima vale un battito. Una
rest | silencio | pausa | silence | pausa
is a silence that lasts just as long as its note. | dura lo mismo que su nota. | dura o mesmo que a sua nota. | dure aussi longtemps que sa note. | dura quanto la sua nota.
Whole note | Redonda | Semibreve | Ronde | Semibreve
# beats | # pulsos | # tempos | # temps | # battiti
Whole rest | Silencio de redonda | Pausa de semibreve | Pause | Pausa di semibreve
Hangs below the #th line | Cuelga de la #.ª línea | Pendurada na #ª linha | Pend sous la #e ligne | Appesa sotto la #ª linea
Half note | Blanca | Mínima | Blanche | Minima
Half rest | Silencio de blanca | Pausa de mínima | Demi-pause | Pausa di minima
Sits on the #rd line, like a hat | Se apoya en la #.ª línea, como un sombrero | Fica sobre a #ª linha, como um chapéu | Posée sur la #e ligne, comme un chapeau | Poggiata sulla #ª linea, come un cappello
Quarter note | Negra | Semínima | Noire | Semiminima
# beat | # pulso | # tempo | # temps | # battito
Quarter rest | Silencio de negra | Pausa de semínima | Soupir | Pausa di semiminima
The squiggle | El garabato | O rabisco | Le gribouillis | Lo scarabocchio
Eighth note | Corchea | Colcheia | Croche | Croma
½ beat | ½ pulso | ½ tempo | ½ temps | ½ battito
Eighth rest | Silencio de corchea | Pausa de colcheia | Demi-soupir | Pausa di croma
One flag | Un corchete | Uma bandeirola | Un crochet | Una coda
Sixteenth note | Semicorchea | Semicolcheia | Double croche | Semicroma
¼ beat | ¼ de pulso | ¼ de tempo | ¼ de temps | ¼ di battito
Sixteenth rest | Silencio de semicorchea | Pausa de semicolcheia | Quart de soupir | Pausa di semicroma
Two flags | Dos corchetes | Duas bandeirolas | Deux crochets | Due code
# whole | # redonda | # semibreve | # ronde | # semibreve
= # halves | = # blancas | = # mínimas | = # blanches | = # minime
= # quarters | = # negras | = # semínimas | = # noires | = # semiminime
= # eighths | = # corcheas | = # colcheias | = # croches | = # crome
= # sixteenths | = # semicorcheas | = # semicolcheias | = # doubles croches | = # semicrome
Dotted notes | Notas con puntillo | Notas pontuadas | Notes pointées | Note puntate
A dot adds | Un puntillo añade | Um ponto acrescenta | Un point ajoute | Un punto aggiunge
half | la mitad | metade | la moitié | metà
the note’s value again. Dotted half = # + # = | del valor de la nota. Blanca con puntillo = # + # = | do valor da nota. Mínima pontuada = # + # = | de la valeur de la note. Blanche pointée = # + # = | del valore della nota. Minima puntata = # + # =
. Dotted quarter = # + ½ = | . Negra con puntillo = # + ½ = | . Semínima pontuada = # + ½ = | . Noire pointée = # + ½ = | . Semiminima puntata = # + ½ =
#½ beats | #½ pulsos | #½ tempo | #½ temps | #½ battiti
Ties and triplets | Ligaduras y tresillos | Ligaduras e quiálteras | Liaisons et triolets | Legature e terzine
tie | ligadura | ligadura | liaison | legatura
(curved line between two notes of the same pitch) joins them into one long note. A | (línea curva entre dos notas de la misma altura) las une en una nota larga. Un | (linha curva entre duas notas da mesma altura) une as duas numa nota longa. Uma | (ligne courbe entre deux notes de même hauteur) les réunit en une longue note. Un | (linea curva tra due note della stessa altezza) le unisce in una nota lunga. Una
triplet | tresillo | quiáltera | triolet | terzina
(a little #) squeezes three notes into the time of two. | (un # pequeño) mete tres notas en el tiempo de dos. | (um # pequeno) põe três notas no tempo de duas. | (un petit #) fait tenir trois notes dans le temps de deux. | (un piccolo #) fa stare tre note nel tempo di due.
Tap a note to hear how long it lasts at # beats a minute. | Toca una nota para oír cuánto dura a # pulsos por minuto. | Toque uma nota para ouvir quanto dura a # batidas por minuto. | Touche une note pour entendre sa durée à # temps par minute. | Tocca una nota per sentire quanto dura a # battiti al minuto.
top number | número de arriba | número de cima | chiffre du haut | numero in alto
says how many beats are in each bar (measure). The | dice cuántos pulsos hay en cada compás. El | diz quantos tempos há em cada compasso. O | indique combien de temps il y a dans chaque mesure. Le | dice quanti battiti ci sono in ogni battuta. Il
bottom number | número de abajo | número de baixo | chiffre du bas | numero in basso
says which note gets one beat: # = quarter note, # = eighth note, # = half note. | dice qué figura vale un pulso: # = negra, # = corchea, # = blanca. | diz qual figura vale um tempo: # = semínima, # = colcheia, # = mínima. | indique quelle note vaut un temps : # = noire, # = croche, # = blanche. | dice quale nota vale un battito: # = semiminima, # = croma, # = minima.
Four quarter-note beats in a bar. The most common one, also written as | Cuatro pulsos de negra por compás. El más común, también escrito como | Quatro tempos de semínima por compasso. O mais comum, também escrito como | Quatre temps de noire par mesure. La plus courante, aussi notée | Quattro battiti di semiminima per battuta. Il più comune, scritto anche
(“%”). | (“compasillo”). | (“compasso quaternário”). | (« mesure à quatre temps »). | (“tempo comune”).
Count: | Cuenta: | Conte: | Compte : | Conta:
ONE two three four | UNO dos tres cuatro | UM dois três quatro | UN deux trois quatre | UNO due tre quattro
ONE two three | UNO dos tres | UM dois três | UN deux trois | UNO due tre
ONE two | UNO dos | UM dois | UN deux | UNO due
ONE two three FOUR five six | UNO dos tres CUATRO cinco seis | UM dois três QUATRO cinco seis | UN deux trois QUATRE cinq six | UNO due tre QUATTRO cinque sei
ONE two three FOUR five | UNO dos tres CUATRO cinco | UM dois três QUATRO cinco | UN deux trois QUATRE cinq | UNO due tre QUATTRO cinque
ONE two three FOUR five six… | UNO dos tres CUATRO cinco seis… | UM dois três QUATRO cinco seis… | UN deux trois QUATRE cinq six… | UNO due tre QUATTRO cinque sei…
Count: ONE two three four | Cuenta: UNO dos tres cuatro | Conte: UM dois três quatro | Compte : UN deux trois quatre | Conta: UNO due tre quattro
Count: ONE two three | Cuenta: UNO dos tres | Conte: UM dois três | Compte : UN deux trois | Conta: UNO due tre
Count: ONE two | Cuenta: UNO dos | Conte: UM dois | Compte : UN deux | Conta: UNO due
Count: ONE two three FOUR five six | Cuenta: UNO dos tres CUATRO cinco seis | Conte: UM dois três QUATRO cinco seis | Compte : UN deux trois QUATRE cinq six | Conta: UNO due tre QUATTRO cinque sei
Count: ONE two three FOUR five | Cuenta: UNO dos tres CUATRO cinco | Conte: UM dois três QUATRO cinco | Compte : UN deux trois QUATRE cinq | Conta: UNO due tre QUATTRO cinque
Count: ONE two three FOUR five six… | Cuenta: UNO dos tres CUATRO cinco seis… | Conte: UM dois três QUATRO cinco seis… | Compte : UN deux trois QUATRE cinq six… | Conta: UNO due tre QUATTRO cinque sei…
Three beats in a bar: waltzes and many folk songs. | Tres pulsos por compás: valses y muchas canciones populares. | Três tempos por compasso: valsas e muitas músicas folclóricas. | Trois temps par mesure : les valses et beaucoup de chansons populaires. | Tre battiti per battuta: valzer e molte canzoni popolari.
Two beats in a bar: marches and polkas. | Dos pulsos por compás: marchas y polcas. | Dois tempos por compasso: marchas e polcas. | Deux temps par mesure : marches et polkas. | Due battiti per battuta: marce e polke.
Six eighth notes, felt as two big beats of three. | Seis corcheas, sentidas como dos pulsos grandes de tres. | Seis colcheias, sentidas como dois tempos grandes de três. | Six croches, ressenties comme deux grands temps de trois. | Sei crome, sentite come due grandi battiti da tre.
Two half-note beats. Also written as ¢ (“%”). Feels fast. | Dos pulsos de blanca. También se escribe ¢ (“compás partido”). Se siente rápido. | Dois tempos de mínima. Também escrito ¢ (“compasso binário”). Parece rápido. | Deux temps de blanche. Aussi noté ¢ (« alla breve »). Semble rapide. | Due battiti di minima. Scritto anche ¢ (“tempo tagliato”). Sembra veloce.
Five beats, often felt as # + # or # + #. | Cinco pulsos, a menudo sentidos como # + # o # + #. | Cinco tempos, muitas vezes sentidos como # + # ou # + #. | Cinq temps, souvent ressentis comme # + # ou # + #. | Cinque battiti, spesso sentiti come # + # o # + #.
Four big beats of three eighths each: blues ballads. | Cuatro pulsos grandes de tres corcheas cada uno: baladas de blues. | Quatro tempos grandes de três colcheias cada: baladas de blues. | Quatre grands temps de trois croches chacun : ballades blues. | Quattro grandi battiti di tre crome ciascuno: ballate blues.
Bar lines | Las barras de compás | As barras de compasso | Les barres de mesure | Le stanghette
divide the music into bars. A | dividen la música en compases. Una | dividem a música em compassos. Uma | divisent la musique en mesures. Une | dividono la musica in battute. Una
double bar line | doble barra | barra dupla | double barre | doppia stanghetta
marks the end of a section, and a thin line with a thick one marks the very end. Try these in the Music studio’s drum machine: it has a time signature picker. | marca el final de una sección, y una línea fina con una gruesa marca el final de todo. Pruébalos en la caja de ritmos del Estudio de música: tiene selector de compás. | marca o fim de uma seção, e uma linha fina com uma grossa marca o fim de tudo. Experimente na bateria eletrônica do Estúdio de música: ela tem seletor de compasso. | marque la fin d’une section, et un trait fin suivi d’un épais marque la toute fin. Essaie-les dans la boîte à rythmes du Studio de musique : elle a un choix de mesure. | segna la fine di una sezione, e una linea sottile con una spessa segna la fine di tutto. Provale nella drum machine dello Studio musicale: ha un selettore di tempo.
Order of sharps | Orden de los sostenidos | Ordem dos sustenidos | Ordre des dièses | Ordine dei diesis
Order of flats | Orden de los bemoles | Ordem dos bemóis | Ordre des bémols | Ordine dei bemolli
attle”. Trick: the major key is one half step | attle”. Truco: la tonalidad mayor está un semitono | attle”. Dica: o tom maior fica um semitom | attle ». Astuce : la tonalité majeure est un demi-ton | attle”. Trucco: la tonalità maggiore è un semitono
above the last sharp | por encima del último sostenido | acima do último sustenido | au-dessus du dernier dièse | sopra l’ultimo diesis
The same words backwards: “ | Las mismas palabras al revés: “ | As mesmas palavras ao contrário: “ | Les mêmes mots à l’envers : « | Le stesse parole al contrario: “
ather”. Trick: the key is the | ather”. Truco: la tonalidad es el | ather”. Dica: o tom é o | ather ». Astuce : la tonalité est le | ather”. Trucco: la tonalità è il
second-to-last flat | penúltimo bemol | penúltimo bemol | l’avant-dernier bémol | penultimo bemolle
(F major has just one flat: B♭). | (F mayor solo tiene un bemol: B♭). | (F maior tem só um bemol: B♭). | (F majeur n’a qu’un bémol : B♭). | (F maggiore ha un solo bemolle: B♭).
Play the scale | Tocar la escala | Tocar a escala | Jouer la gamme | Suona la scala
share this key signature (they’re | comparten esta armadura (son tonalidades | compartilham esta armadura (são tons | partagent cette armure (ce sont des tonalités | condividono questa armatura (sono tonalità
relative | relativas | relativos | relatives | relative
keys). No sharps or flats: all white keys on a piano. | ). Sin sostenidos ni bemoles: todas teclas blancas en el piano. | ). Sem sustenidos nem bemóis: só teclas brancas no piano. | ). Ni dièse ni bémol : toutes les touches blanches du piano. | ). Niente diesis né bemolli: tutti tasti bianchi sul pianoforte.
No sharps or flats: all white keys on a piano. | Sin sostenidos ni bemoles: todas teclas blancas en el piano. | Sem sustenidos nem bemóis: só teclas brancas no piano. | Ni dièse ni bémol : toutes les touches blanches du piano. | Niente diesis né bemolli: tutti tasti bianchi sul pianoforte.
A key signature sits right after the clef on every line. An | La armadura va justo después de la clave en cada línea. Una | A armadura fica logo depois da clave em cada linha. Um | L’armure se place juste après la clé à chaque ligne. Une | L’armatura sta subito dopo la chiave su ogni rigo. Un
accidental | alteración | acidente | altération | accidente
(♯ sharp, ♭ flat, ♮ natural) written next to a note changes it until the end of that bar. | (♯ sostenido, ♭ bemol, ♮ becuadro) junto a una nota la cambia hasta el final del compás. | (♯ sustenido, ♭ bemol, ♮ bequadro) ao lado de uma nota muda a nota até o fim do compasso. | (♯ dièse, ♭ bémol, ♮ bécarre) écrite à côté d’une note la modifie jusqu’à la fin de la mesure. | (♯ diesis, ♭ bemolle, ♮ bequadro) scritto accanto a una nota la cambia fino alla fine della battuta.
Dynamics: how loud | Dinámica: qué tan fuerte | Dinâmica: quão forte | Nuances : quel volume | Dinamica: quanto forte
as soft as possible | lo más suave posible | o mais suave possível | le plus doux possible | il più piano possibile
very soft | muy suave | muito suave | très doux | molto piano
soft | suave | suave | doux | piano
medium soft | medio suave | meio suave | moyennement doux | mezzo piano
medium loud | medio fuerte | meio forte | moyennement fort | mezzo forte
loud | fuerte | forte | fort | forte
very loud | muy fuerte | muito forte | très fort | molto forte
as loud as possible | lo más fuerte posible | o mais forte possível | le plus fort possible | il più forte possibile
Tempo: how fast (beats per minute) | Tempo: qué tan rápido (pulsos por minuto) | Andamento: quão rápido (batidas por minuto) | Tempo : quelle vitesse (battements par minute) | Tempo: quanto veloce (battiti al minuto)
very slow and serious | muy lento y solemne | muito lento e solene | très lent et grave | molto lento e solenne
slow and broad | lento y amplio | lento e amplo | lent et large | lento e ampio
slow, at ease | lento, tranquilo | lento, à vontade | lent, à l’aise | lento, comodo
at a walking pace | a paso de caminar | no passo de uma caminhada | à l’allure de la marche | a passo d’uomo
medium speed | velocidad media | velocidade média | vitesse moyenne | velocità media
a little lively | algo animado | um pouco animado | un peu animé | un po’ vivace
fast and bright | rápido y alegre | rápido e alegre | rapide et joyeux | veloce e brillante
lively and fast | vivo y rápido | vivo e rápido | vif et rapide | vivace e veloce
very fast | muy rápido | muito rápido | très rapide | molto veloce
as fast as possible | lo más rápido posible | o mais rápido possível | le plus vite possible | il più veloce possibile
Changes and articulation | Cambios y articulación | Mudanças e articulação | Changements et articulation | Variazioni e articolazione
get gradually louder | subir poco a poco el volumen | ficar mais forte aos poucos | de plus en plus fort | sempre più forte
diminuendo (decrescendo) | diminuendo (decrescendo) | diminuendo (decrescendo) | diminuendo (decrescendo) | diminuendo (decrescendo)
get gradually softer | bajar poco a poco el volumen | ficar mais suave aos poucos | de plus en plus doux | sempre più piano
a sudden strong accent | un acento fuerte repentino | um acento forte repentino | un accent fort et soudain | un accento forte improvviso
gradually slow down | ir más despacio poco a poco | desacelerar aos poucos | ralentir peu à peu | rallentare gradualmente
gradually speed up | ir más rápido poco a poco | acelerar aos poucos | accélérer peu à peu | accelerare gradualmente
back to the speed from before | volver a la velocidad de antes | voltar à velocidade de antes | revenir à la vitesse d’avant | torna alla velocità di prima
staccato (dot over a note) | staccato (punto sobre una nota) | staccato (ponto sobre uma nota) | staccato (point sur une note) | staccato (punto sopra una nota)
short and detached | corto y separado | curto e destacado | court et détaché | corto e staccato
tenuto (line over a note) | tenuto (línea sobre una nota) | tenuto (linha sobre uma nota) | tenuto (trait sur une note) | tenuto (lineetta sopra una nota)
hold it for its full length | mantenla toda su duración | segure por toda a duração | tiens-la toute sa durée | tienila per tutta la durata
accent | acento | acento | accent | accento
play that note stronger | toca esa nota más fuerte | toque essa nota mais forte | joue cette note plus fort | suona quella nota più forte
fermata | calderón | fermata | point d’orgue | corona
hold the note longer than written | mantén la nota más de lo escrito | segure a nota mais do que o escrito | tiens la note plus longtemps qu’écrit | tieni la nota più a lungo di quanto scritto
slur | ligadura de expresión | ligadura de expressão | liaison d’expression | legatura di portamento
play the notes smoothly connected (legato) | toca las notas unidas con suavidad (legato) | toque as notas ligadas com suavidade (legato) | joue les notes liées en douceur (legato) | suona le note unite dolcemente (legato)
Most music words are Italian. The ▶ buttons tick at the slow end of each tempo. | La mayoría de los términos musicales son italianos. Los botones ▶ marcan el extremo lento de cada tempo. | A maioria dos termos musicais é italiana. Os botões ▶ marcam a ponta lenta de cada andamento. | La plupart des mots de musique sont italiens. Les boutons ▶ battent au plus lent de chaque tempo. | La maggior parte dei termini musicali è italiana. I pulsanti ▶ battono all’estremo lento di ogni tempo.
Start repeat | Inicio de repetición | Início da repetição | Début de reprise | Inizio ritornello
Go back to here when you reach the end-repeat sign. | Vuelve aquí al llegar al signo de fin de repetición. | Volte aqui ao chegar ao sinal de fim da repetição. | Reviens ici quand tu arrives au signe de fin de reprise. | Torna qui quando arrivi al segno di fine ritornello.
End repeat | Fin de repetición | Fim da repetição | Fin de reprise | Fine ritornello
Go back to the start-repeat sign (or the beginning) and play that part again. | Vuelve al signo de inicio de repetición (o al principio) y toca esa parte otra vez. | Volte ao sinal de início da repetição (ou ao começo) e toque essa parte de novo. | Reviens au signe de début de reprise (ou au début) et rejoue cette partie. | Torna al segno di inizio ritornello (o all’inizio) e risuona quella parte.
#st and #nd endings | #.ª y #.ª casilla | #ª e #ª casa | #re et #e fins | #ª e #ª volta
Play the #st ending the first time. On the repeat, skip it and play the #nd ending. | Toca la #.ª casilla la primera vez. Al repetir, sáltala y toca la #.ª casilla. | Toque a #ª casa na primeira vez. Na repetição, pule e toque a #ª casa. | Joue la #re fin la première fois. À la reprise, saute-la et joue la #e fin. | Suona la #ª volta la prima volta. Alla ripetizione, saltala e suona la #ª volta.
“%”: go back to the very beginning. | “Desde el principio”: vuelve al comienzo de todo. | “Do começo”: volte ao início de tudo. | « Depuis le début » : reviens tout au début. | “Dall’inizio”: torna proprio all’inizio.
“%”: go back to the 𝄋 sign. | “Desde el signo”: vuelve al signo 𝄋. | “Do sinal”: volte ao sinal 𝄋. | « Depuis le signe » : reviens au signe 𝄋. | “Dal segno”: torna al segno 𝄋.
“%”: stop here after a D.C. or D.S. | “Fin”: para aquí después de un D.C. o D.S. | “Fim”: pare aqui depois de um D.C. ou D.S. | « Fin » : arrête-toi ici après un D.C. ou un D.S. | “Fine”: fermati qui dopo un D.C. o D.S.
A tail ending. “%” means jump ahead to the 𝄌 sign. | Un final añadido. “Al coda” significa saltar al signo 𝄌. | Um final extra. “Para a coda” significa pular para o sinal 𝄌. | Une fin ajoutée. « Vers la coda » veut dire sauter au signe 𝄌. | Un finale aggiunto. “Alla coda” vuol dire saltare al segno 𝄌.
Go back to the beginning and play until Fine. | Vuelve al principio y toca hasta Fine. | Volte ao começo e toque até Fine. | Reviens au début et joue jusqu’à Fine. | Torna all’inizio e suona fino a Fine.
Go back to the sign, play to “%”, then jump to the coda. | Vuelve al signo, toca hasta “al coda” y salta a la coda. | Volte ao sinal, toque até “para a coda” e pule para a coda. | Reviens au signe, joue jusqu’à « vers la coda », puis saute à la coda. | Torna al segno, suona fino a “alla coda”, poi salta alla coda.
Reading the road map | Leer el recorrido | Ler o roteiro | Lire le parcours | Leggere il percorso
Before you play, scan the page for repeat signs, endings, D.C., D.S., Fine and Coda so you know the path. Example: | Antes de tocar, busca en la página repeticiones, casillas, D.C., D.S., Fine y Coda para saber el recorrido. Ejemplo: | Antes de tocar, procure na página repetições, casas, D.C., D.S., Fine e Coda para saber o caminho. Exemplo: | Avant de jouer, repère sur la page les reprises, les fins, D.C., D.S., Fine et Coda pour connaître le parcours. Exemple : | Prima di suonare, cerca nella pagina ritornelli, volte, D.C., D.S., Fine e Coda per conoscere il percorso. Esempio:
with Fine after B → play A B, A B again, C, then A B and stop. | con Fine después de B → toca A B, A B otra vez, C, luego A B y para. | com Fine depois de B → toque A B, A B de novo, C, depois A B e pare. | avec Fine après B → joue A B, A B encore, C, puis A B et arrête. | con Fine dopo B → suona A B, di nuovo A B, C, poi A B e fermati.
Lines: Every Good Bird Does Fly. | Líneas: Every Good Bird Does Fly (E G B D F). | Linhas: Every Good Bird Does Fly (E G B D F). | Lignes : Every Good Bird Does Fly (E G B D F). | Linee: Every Good Bird Does Fly (E G B D F).
Spaces spell FACE. | Los espacios forman FACE. | Os espaços formam FACE. | Les interlignes forment FACE. | Gli spazi formano FACE.
Lines: Good Bikes Don’t Fall Apart. | Líneas: Good Bikes Don’t Fall Apart (G B D F A). | Linhas: Good Bikes Don’t Fall Apart (G B D F A). | Lignes : Good Bikes Don’t Fall Apart (G B D F A). | Linee: Good Bikes Don’t Fall Apart (G B D F A).
Spaces: All Cows Eat Grass. | Espacios: All Cows Eat Grass (A C E G). | Espaços: All Cows Eat Grass (A C E G). | Interlignes : All Cows Eat Grass (A C E G). | Spazi: All Cows Eat Grass (A C E G).
(bottom to top): E G B D F — “ | (de abajo arriba): E G B D F — “ | (de baixo para cima): E G B D F — “ | (de bas en haut) : E G B D F — « | (dal basso in alto): E G B D F — “
(bottom to top): F A C E — they spell “ | (de abajo arriba): F A C E — forman “ | (de baixo para cima): F A C E — formam “ | (de bas en haut) : F A C E — ils forment « | (dal basso in alto): F A C E — formano “
(bottom to top): G B D F A — “ | (de abajo arriba): G B D F A — “ | (de baixo para cima): G B D F A — “ | (de bas en haut) : G B D F A — « | (dal basso in alto): G B D F A — “
(bottom to top): A C E G — “ | (de abajo arriba): A C E G — “ | (de baixo para cima): A C E G — “ | (de bas en haut) : A C E G — « | (dal basso in alto): A C E G — “
Score # / # · streak # · best streak # | Puntos # / # · racha # · mejor racha # | Pontos # / # · sequência # · melhor sequência # | Score # / # · série # · meilleure série # | Punti # / # · serie # · serie migliore #
streak # | racha # | sequência # | série # | serie #
`);
/* music lines built from a note name and a scale, chord, drum or key name */
{ const T = x => uiFind(x, false) ?? x, lo = x => T(x).toLowerCase(), E = e => e || '';
  const Q = { es: ['mayor', 'menor'], pt: ['maior', 'menor'], fr: ['majeur', 'mineur'], it: ['maggiore', 'minore'] };
  const K = (L, s) => s.replace(/ (major|minor)$/, (m, q) => ' ' + Q[L][q === 'major' ? 0 : 1]);
  const N = { es: ['ninguna', 'sostenido', 'sostenidos', 'bemol', 'bemoles'], pt: ['nenhum', 'sustenido', 'sustenidos', 'bemol', 'bemóis'], fr: ['aucune', 'dièse', 'dièses', 'bémol', 'bémols'], it: ['nessuna', 'diesis', 'diesis', 'bemolle', 'bemolli'] };
  const S = (L, n, a) => !n ? N[L][0] : `${n} ${a === '♯' ? N[L][n > 1 ? 2 : 1] : N[L][n > 1 ? 4 : 3]} ${a}`;
  const ALL = f => ({ es: f('es'), pt: f('pt'), fr: f('fr'), it: f('it') });
  uiLikeAll([
    [/^(\S+) (major|minor)$/, ALL(L => m => K(L, m))],
    [/^Chords in (\S+) major$/, { es: (m, r) => `Acordes en ${r} mayor`, pt: (m, r) => `Acordes em ${r} maior`, fr: (m, r) => `Accords en ${r} majeur`, it: (m, r) => `Accordi in ${r} maggiore` }],
    [/^(\S+) (.+) scale$/, { es: (m, r, n) => `Escala de ${r} ${lo(n)}`, pt: (m, r, n) => `Escala de ${r} ${lo(n)}`, fr: (m, r, n) => `Gamme de ${r} ${lo(n)}`, it: (m, r, n) => `Scala di ${r} ${lo(n)}` }],
    [/^(\S+) (.+) chord$/, { es: (m, r, n) => `Acorde de ${r} ${lo(n)}`, pt: (m, r, n) => `Acorde de ${r} ${lo(n)}`, fr: (m, r, n) => `Accord de ${r} ${lo(n)}`, it: (m, r, n) => `Accordo di ${r} ${lo(n)}` }],
    [/^(.+) up from (\S+)$/, { es: (m, a, r) => `${T(a)} por encima de ${r}`, pt: (m, a, r) => `${T(a)} acima de ${r}`, fr: (m, a, r) => `${T(a)} au-dessus de ${r}`, it: (m, a, r) => `${T(a)} sopra ${r}` }],
    [/^(.+ (?:major|minor)) \/ (.+ (?:major|minor)) — (?:none|(\d+) ([♯♭]))$/, ALL(L => (m, a, b, n, x) => `${K(L, a)} / ${K(L, b)} — ${S(L, +n || 0, x)}`)],
    [/^Hear (.+)$/, { es: (m, x) => `Oír: ${T(x)}`, pt: (m, x) => `Ouvir: ${T(x)}`, fr: (m, x) => `Écouter : ${T(x)}`, it: (m, x) => `Ascolta: ${T(x)}` }],
    [/^(.+), step (\d+)$/, { es: (m, x, n) => `${T(x)}, paso ${n}`, pt: (m, x, n) => `${T(x)}, passo ${n}`, fr: (m, x, n) => `${T(x)}, pas ${n}`, it: (m, x, n) => `${T(x)}, passo ${n}` }],
    [/^(\S+ )?(.+) volume$/, { es: (m, e, x) => `${E(e)}Volumen: ${T(x)}`, pt: (m, e, x) => `${E(e)}Volume: ${T(x)}`, fr: (m, e, x) => `${E(e)}Volume : ${T(x)}`, it: (m, e, x) => `${E(e)}Volume: ${T(x)}` }],
    [/^(.+)’s own sound$/, { es: (m, x) => `${T(x)}: sonido propio`, pt: (m, x) => `${T(x)}: som próprio`, fr: (m, x) => `${T(x)} : son d’origine`, it: (m, x) => `${T(x)}: suono originale` }],
  ]); }
