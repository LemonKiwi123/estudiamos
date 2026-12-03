'use strict';
/* ================= Sentence Builder: Arabic word list for the real sentences =================
   Type and meaning for the 2,000 or so words in the real sentences (data/real-ar.json), most common first, written as
   they are spelt there: no vowel marks, with و ب ل ال and owner endings (كتابي, بالسيارة) still attached. rstag-ar.js
   takes those off to find words this list doesn't have. One word per line: word|type|meaning. Types: noun verb adj adv
   pron det prep conj part. Loaded after rsdict.js. */
RS_DICT_SRC.ar = `لا|part|no / not
من|prep|from / who
هل|part|(yes/no question)
في|prep|in / at
لم|part|did not (+ present form)
أن|conj|that / to
إلى|prep|to
هذا|det|this
ذلك|det|that
ما|pron|what / not
كان|verb|was / he was
هو|pron|he / it
أنا|pron|I
هذه|det|this (she, or things)
هنا|adv|here
على|prep|on
هي|pron|she / it
لماذا|adv|why
هناك|adv|there / there is
ماذا|pron|what
أين|adv|where
زيري|noun|Ziri
لي|prep|to me / mine
كل|det|every / all
أريد|verb|I want
ليس|verb|is not
أنت|pron|you
أحد|pron|anyone / someone
كنت|verb|I was / you were
شيء|noun|thing / something
جدا|adv|very
شيئا|noun|something / anything
الآن|adv|now
أي|det|any / which
عن|prep|about / from
سامي|noun|Sami
الذي|pron|who / which / that
تريد|verb|you want / she wants
المنزل|noun|the house / home
و|conj|and
يكن|verb|be (after لم: was not)
يعلم|verb|he knows
أعرف|verb|I know
كانت|verb|she was / it was
كيف|adv|how
لك|prep|to you / yours
لقد|part|(already: before a past verb)
إنه|part|he is / it is (indeed)
فضلك|noun|your kindness (من فضلك: please)
لن|part|will not
المدرسة|noun|the school
يحب|verb|he likes / loves
اليوم|adv|today
تلك|det|that (she, or things)
أحب|verb|I like / love
تعلم|verb|you know / she knows
بعد|prep|after / yet
مع|prep|with
ياني|noun|Yanni
يعرف|verb|he knows
تعرف|verb|you know / she knows
تحب|verb|you like / she likes
لدي|prep|I have
توم|noun|Tom
علي|prep|on me / I must
مناد|noun|Mennad
مجددا|adv|again
أنه|conj|that he / that it
يريد|verb|he wants
سيارة|noun|car
حدث|verb|happened
أعلم|verb|I know
إنها|part|she is / it is (indeed)
فعل|verb|did / to do
يتكلم|verb|he speaks
أبدا|adv|never / ever
الكتاب|noun|the book
غدا|adv|tomorrow
أخرى|adj|other / another
أستطيع|verb|I can
حتى|prep|until / even
البارحة|adv|yesterday
متى|adv|when
إن|part|indeed / if
لست|verb|I am not / you are not
ذهب|verb|he went
كثيرا|adv|a lot
بحاجة|noun|in need (of)
حقا|adv|really
كم|pron|how much / how many
ذهبت|verb|I went / she went
الذهاب|noun|going
البيت|noun|the house / home
يا|part|O / hey (calling someone)
يجب|verb|must
الوقت|noun|the time
يكون|verb|is / will be
أفضل|adj|better / best
الكثير|noun|a lot
يوجد|verb|there is
ذاك|det|that
هم|pron|they
يعمل|verb|he works
السيارة|noun|the car
لها|prep|to her / hers
نحن|pron|we
الماء|noun|the water
لديك|prep|you have
الباب|noun|the door
أنك|conj|that you
الأمازيغية|noun|Berber (the language)
بذلك|prep|with that / that
يحدث|verb|happens
يذهب|verb|he goes
المال|noun|the money
دائما|adv|always
العمل|noun|the work / job
مني|prep|from me / than me
أذهب|verb|I go
آخر|adj|other / last
الجزائر|noun|Algeria / Algiers
له|prep|to him / his
فقط|adv|only
قال|verb|he said
معي|prep|with me
أبي|noun|my father
النافذة|noun|the window
قد|part|may / already
أيضا|adv|too / also
قبل|prep|before
بسرعة|adv|quickly
اللحم|noun|the meat
يمكنني|verb|I can
لديه|prep|he has
وقت|noun|time
مكان|noun|place
الغرفة|noun|the room
به|prep|with it / in it
عاد|verb|came back
شخص|noun|person / someone
مرة|noun|time (once)
رسالة|noun|letter / message
يوم|noun|day
الليلة|adv|tonight
ماري|noun|Mary
الناس|noun|people
يعيش|verb|he lives
معك|prep|with you
الحقيقة|noun|the truth
ألا|part|isn’t it? / don’t…? (question)
منطقة|noun|area / region
القبائل|noun|Kabylie
بإمكانك|prep|you can
جيدا|adv|well
يأكل|verb|he eats
بي|prep|with me / me
تفعل|verb|you do / she does
تكون|verb|you are / she is
أعتقد|verb|I think
لو|conj|if
المدرس|noun|the teacher
بك|prep|with you / you
الأمر|noun|the matter
قليلا|adv|a little
الرجل|noun|the man
الدراجة|noun|the bike
ريمة|noun|Rima
بعض|det|some
كذلك|adv|like that / also
المستشفى|noun|the hospital
أظن|verb|I think
للغاية|adv|extremely
حصل|verb|happened / got
كرة|noun|ball
أني|conj|that I
أليس|part|isn’t it? / aren’t…? (question)
تعمل|verb|you work / she works
تأتي|verb|you come / she comes
رأيت|verb|I saw / you saw
منذ|prep|since / ago
عنه|prep|about him / about it
فيه|prep|in it
يمكنك|verb|you can
اتصل|verb|he called
الجميع|pron|everyone
جديدة|adj|new
أمي|noun|my mother
يعد|verb|is no longer (لم يعد)
المحطة|noun|the station
أخبرني|verb|tell me / he told me
الكتب|noun|the books
تأكل|verb|you eat / she eats
الموسيقى|noun|the music
الساعة|noun|the hour / the clock
التلفاز|noun|the TV
قلت|verb|I said / you said
الأسبوع|noun|the week
أنها|conj|that she / that it
نذهب|verb|we go
بدأ|verb|started
غير|adj|not / other than
يبدو|verb|seems
تذهب|verb|you go / she goes
الطبيب|noun|the doctor
المطبخ|noun|the kitchen
ربما|adv|maybe
أحتاج|verb|I need
أكن|verb|be (after لم: I was not)
تقول|verb|you say / she says
واحدة|noun|one
اشتريت|verb|I bought / you bought
التنس|noun|tennis
سوف|part|will
كتابا|noun|a book
أكبر|adj|bigger / older
أكثر|adv|more
فاضل|noun|Fadil
جميلة|adj|beautiful
تنس|noun|tennis
سمعت|verb|I heard / you heard
أحضر|verb|brought / bring
أكون|verb|I am / I will be
الطاولة|noun|the table
أتى|verb|came
الحافلة|noun|the bus
ساعة|noun|hour / watch
هكذا|adv|like this / so
أخي|noun|my brother
طلبت|verb|I asked / she asked
تعال|verb|come!
القيام|noun|doing
مساعدتك|noun|helping you / your help
عند|prep|at / at the home of
الخارج|noun|outside / abroad
كتبت|verb|I wrote / you wrote
ليلى|noun|Layla
دخل|verb|went in
بإمكاني|prep|I can
أحدا|pron|anyone / someone
عندي|prep|I have
جديد|adj|new
جيدة|adj|good
الكسكس|noun|the couscous
الحب|noun|love
الأرض|noun|the ground / the earth
إذا|conj|if
أتذكر|verb|I remember
العيادة|noun|the clinic
بالنسبة|prep|as for (بالنسبة لـ)
يستطيع|verb|he can
أقول|verb|I say
تبحث|verb|you are looking / she is looking
أفهم|verb|I understand
خائف|adj|afraid
عليك|prep|on you / you must
ليست|verb|she is not / it is not
يتحدث|verb|he speaks
جيد|adj|good
كتب|verb|he wrote / books
الرسالة|noun|the letter
معه|prep|with him
لهذا|prep|for this / that’s why
سعيد|adj|happy
العشاء|noun|dinner
المكان|noun|the place
الفندق|noun|the hotel
طلب|verb|he asked
أعمل|verb|I work
أمر|noun|matter / order
ها|part|here (ها هو: here he is)
بها|prep|with her / in it
بنا|prep|with us
مشكلة|noun|problem
سيكون|verb|will be
ليلة|noun|night
تلعب|verb|you play / she plays
طوال|prep|all through
البقاء|noun|staying
البيانو|noun|the piano
نحتاج|verb|we need
أراك|verb|I see you
الولد|noun|the boy
الجو|noun|the weather
عنك|prep|about you
تحبني|verb|you love me
رأى|verb|he saw
الحياة|noun|life
تتكلم|verb|you speak / she speaks
حياتي|noun|my life
منزل|noun|house / home
تحتاج|verb|you need / she needs
القطار|noun|the train
المطار|noun|the airport
وصلت|verb|I arrived / she arrived
الشخص|noun|the person
فكرة|noun|idea
صحيح|adj|right / true
حال|noun|state (كيف حالك: how are you)
أفعل|verb|I do
فعلت|verb|I did / you did
تذكر|verb|remember / you remember
بإمكانه|prep|he can
معها|prep|with her
عليه|prep|on him / he must
سمحت|verb|allowed (إذا سمحت: please)
لوكاس|noun|Lucas
تمطر|verb|it is raining
حل|noun|solution
تدعه|verb|let him
معنى|noun|meaning
تنظر|verb|you look / she looks
مهم|adj|important
للتو|adv|just (now)
منك|prep|from you / than you
كلب|noun|dog
إني|part|I (indeed)
أخيرا|adv|finally
يبحث|verb|he is looking
بالأمس|adv|yesterday
يحبون|verb|they like / love
المكتبة|noun|the library / the bookshop
منه|prep|from him / from it
أرى|verb|I see
شك|noun|doubt
الحديث|noun|talking / the conversation
أجرة|noun|fare (سيارة أجرة: taxi)
لديها|prep|she has
بخير|adj|fine / well
طبيبا|noun|a doctor
الماضي|adj|last / past
أتمنى|verb|I hope / I wish
سيأتي|verb|he will come
السؤال|noun|the question
يبكي|verb|he is crying
آكل|verb|I eat
إلا|part|except / only
تكن|verb|be (after لم / لا: you were not / don’t be)
أنني|conj|that I
فعله|verb|doing it / he did it
يرام|verb|(على ما يرام: all right)
يكفي|verb|is enough
يزال|verb|still (لا يزال)
ينبغي|verb|should
يمكن|verb|can / it is possible
خذ|verb|take!
يقل|verb|say (after لم: he didn’t say)
ساعدني|verb|help me / he helped me
السينما|noun|the cinema
تقوله|verb|you say it
أقرأ|verb|I read
نتحدث|verb|we talk
عادة|adv|usually
العربية|noun|Arabic
توقف|verb|stopped / stop!
رجل|noun|man
الأطفال|noun|the children
فتح|verb|opened
تعيش|verb|you live / she lives
جميل|adj|beautiful / nice
يأتي|verb|he comes
الفتاة|noun|the girl
تستطيع|verb|you can / she can
سعيدا|adj|happy
طويل|adj|long / tall
الفيلم|noun|the film
نظر|verb|looked
المتجر|noun|the shop
المساعدة|noun|help
مال|noun|money
عندك|prep|you have
خرج|verb|went out
مشغولا|adj|busy
رائعة|adj|wonderful
تعتقد|verb|you think / she thinks
بهذا|prep|with this / this
أردت|verb|I wanted / you wanted
أعد|verb|I promise / give back
نفس|det|the same
القدم|noun|the foot (كرة القدم: football)
النوم|noun|sleep
أعطني|verb|give me
ان|conj|that
لما|adv|why / when
أتحدث|verb|I speak
رائحة|noun|smell
كريهة|adj|bad (smell)
يريدون|verb|they want
تقلق|verb|worry (لا تقلق: don’t worry)
فلافيو|noun|Flavio
مهما|adj|important
أنظر|verb|I look / look!
بارد|adj|cold
تثق|verb|you trust
القليل|noun|a little
عد|verb|come back!
سألته|verb|I asked him
التين|noun|figs
يعلمون|verb|they know
غادر|verb|left
يرى|verb|he sees
عمل|noun|work / he worked
واحد|noun|one
أود|verb|I would like
نهاية|noun|end
العالم|noun|the world
كنا|verb|we were
أتعلم|verb|I learn / do you know?
الغذاء|noun|lunch / food
الطعام|noun|the food
أعيش|verb|I live
الحيوانات|noun|the animals
واحدا|noun|one
المكتب|noun|the office / the desk
اتصلت|verb|I called / she called
حياة|noun|life
أو|conj|or
يقطن|verb|he lives
بول|noun|Paul
أيام|noun|days
إلي|prep|to me
الآخر|adj|the other
بما|prep|with what (بما أن: since)
تعد|verb|you promise / no longer (لم تعد)
أم|conj|or (in questions) / mother
الماضية|adj|last / past
مما|prep|than what / of what
سيارته|noun|his car
التي|pron|who / which (she, or things)
ثلاثة|noun|three
عندما|conj|when
كي|conj|so that
منزلي|noun|my house
دراجته|noun|his bike
يحصل|verb|happens / gets
رقم|noun|number
أمس|adv|yesterday
تكتب|verb|you write / she writes
توبياس|noun|Tobias
أحاول|verb|I try
صديقي|noun|my friend
إلياس|noun|Elias
دراجة|noun|bike
أكلت|verb|I ate / she ate
شراء|noun|buying
مشغول|adj|busy
سهل|adj|easy
بيتي|noun|my house
تفاحة|noun|apple
تقل|verb|say (after لم / لا: you didn’t say / don’t say)
غاضب|adj|angry
أختي|noun|my sister
الرواق|noun|the hallway
سأبقى|verb|I will stay
أسمع|verb|I hear
زلت|verb|still (ما زلت: I am still)
أفكر|verb|I think
صحيحا|adj|right / true
ألبيرتو|noun|Alberto
الأيام|noun|the days
قليل|adj|little / few
الخروج|noun|going out
أساعدك|verb|I help you
حياته|noun|his life
واصل|verb|carried on
سمع|verb|heard
حاول|verb|tried
عبر|prep|across / through
تتحدث|verb|you speak / she speaks
الخطأ|noun|the mistake
قط|adv|ever (ما … قط: never)
يكتب|verb|he writes
أيمكنك|verb|can you?
علاقة|noun|connection / relationship
يسكن|verb|he lives
السماء|noun|the sky
عليها|prep|on her / she must
المشكلة|noun|the problem
يوما|noun|one day / a day
متأكد|adj|sure
المرأة|noun|the woman
المطر|noun|the rain
لعب|verb|played
النوافذ|noun|the windows
ألم|part|didn’t …? (question)
اذهب|verb|go!
خطر|noun|danger
قصة|noun|story
الى|prep|to
يجري|verb|is running / is going on
الحمام|noun|the bathroom
فتاة|noun|girl
جوناس|noun|Jonas
القسم|noun|the class / the department
اشترى|verb|he bought
خارج|prep|outside
معنا|prep|with us
قريبا|adv|soon
أصبح|verb|became
الاجتماع|noun|the meeting
الطابق|noun|the floor
العلوي|adj|upper
ماء|noun|water
الخيمة|noun|the tent
صباح|noun|morning
مثل|prep|like
الشاطئ|noun|the beach
فيها|prep|in it / in her
إليه|prep|to him
تفضل|verb|please / here you are
اسمه|noun|his name
مايكل|noun|Michael
عمي|noun|my uncle
الحين|noun|the moment (في الحين: right away)
جائع|adj|hungry
غرفتي|noun|my room
قلته|verb|I said it
نحب|verb|we like / love
قيادة|noun|driving
مدرسي|noun|my teacher / my school’s
لورينزو|noun|Lorenzo
الرياضيات|noun|maths
تحدثت|verb|I talked / she talked
قالت|verb|she said
عملك|noun|your work
تقرأ|verb|you read / she reads
سيارتك|noun|your car
متعب|adj|tired
تسكن|verb|you live / she lives
الحليب|noun|the milk
أتت|verb|she came
بشأن|prep|about
أنس|verb|forget (after لا / لم)
أنسى|verb|I forget
منها|prep|from her / from it
يصل|verb|arrives
حديقة|noun|garden / park
يقود|verb|drives
يمشي|verb|walks
سأكون|verb|I will be
ستمطر|verb|it will rain
أحبك|verb|I love you
طبيبة|noun|doctor (a woman)
نعلم|verb|we know
أمطرت|verb|it rained
اللغة|noun|the language
علينا|prep|on us / we must
شكرا|noun|thank you
سبب|noun|reason
لنا|prep|to us / ours
خطأ|noun|mistake
النار|noun|the fire
الكلاب|noun|the dogs
نسيت|verb|I forgot / you forgot
قراءة|noun|reading
أية|det|any
كتاب|noun|book
صغير|adj|small / young
يفهم|verb|understands
دعني|verb|let me
يثق|verb|trusts
بشيء|noun|(with / in) something
مرات|noun|times
عنده|prep|he has
الدراسة|noun|studying
صعبة|adj|hard
بعيدا|adv|far away
طالب|noun|student
يجد|verb|finds
الاتصال|noun|calling
بقي|verb|stayed
وصل|verb|arrived
الهاتف|noun|the phone
امرأة|noun|woman
أكل|verb|ate / eating
الأشياء|noun|the things
بد|noun|(لا بد: must)
تزال|verb|still (لا تزال)
فحسب|adv|only / just
مساعدة|noun|help
رائع|adj|wonderful
خائفا|adj|afraid
يمكننا|verb|we can
وظيفة|noun|job
قدمت|verb|I came / she came / I gave
موجود|adj|there / present
الأعلى|noun|the top / upstairs
اشترت|verb|she bought
طفل|noun|child
غادرت|verb|I left / she left
لمن|pron|whose / for whom
لطيفا|adj|kind / nice
متأخرا|adv|late
سهلا|adj|easy
ستيفان|noun|Stefan
مفتوحة|adj|open
تفعله|verb|you do it
بعيدة|adj|far
القراءة|noun|reading
خيار|noun|choice
نعم|part|yes
المبنى|noun|the building
الضجيج|noun|the noise
الشاي|noun|the tea
أشتري|verb|I buy
باردا|adj|cold
دراجتي|noun|my bike
هيا|part|come on
أعود|verb|I come back
صعب|adj|hard
ستفعل|verb|you will do
سنا|noun|in age (أكبر سنا: older)
يحبني|verb|he loves me
سيئا|adj|bad
فكر|verb|thought / think!
الانتظار|noun|waiting
توقفت|verb|I stopped / she stopped
ثمة|adv|there is
ظننت|verb|I thought
لدى|prep|at / has
دييغو|noun|Diego
الطريقة|noun|the way
يحبك|verb|he loves you
الأن|adv|now
الباص|noun|the bus
كتابك|noun|your book
اجلس|verb|sit down!
يعني|verb|means
تأت|verb|come (after لم: she didn’t come)
إصلاح|noun|fixing
تغلق|verb|you close / she closes
ينجح|verb|succeeds
قابلته|verb|I met him
ننسى|verb|we forget
العكس|noun|the opposite
ألعب|verb|I play
أتوقع|verb|I expect
أجلك|noun|your sake (من أجلك: for you)
قريب|adj|near
قوله|noun|saying it
الإنجليزية|noun|English
يملك|verb|owns
الكلب|noun|the dog
كبير|adj|big
لكن|conj|but
السباحة|noun|swimming
يشاهد|verb|watches
الكلام|noun|talking / speech
انتظر|verb|wait! / he waited
يستحق|verb|deserves
تناول|verb|eat / have (a meal)
الشجرة|noun|the tree
يفعل|verb|does
يلعب|verb|plays
غرفة|noun|room
صغيرة|adj|small
النهر|noun|the river
مشاهدة|noun|watching
نام|verb|slept
يقرأ|verb|reads
هاتفه|noun|his phone
التحدث|noun|speaking
سبق|verb|has already (سبق أن)
الغابة|noun|the forest
السمك|noun|the fish
الأمور|noun|things / matters
محطة|noun|station
رجلا|noun|a man
نريد|verb|we want
الشيء|noun|the thing
يحتاج|verb|needs
الأخرى|adj|the other
هلا|part|would you (please)
عشر|noun|ten
أشعر|verb|I feel
الحديقة|noun|the garden / the park
أكتب|verb|I write
الآخرين|noun|the others
عمله|noun|his work
خطير|adj|dangerous / serious
مدير|noun|manager
سأذهب|verb|I will go
بالحافلة|noun|by bus
الحادث|noun|the accident
الخبز|noun|the bread
أبحث|verb|I am looking
كلبا|noun|a dog
تعلمت|verb|I learned
أجد|verb|I find
الكرسي|noun|the chair
تقريبا|adv|almost
لطيف|adj|kind / nice
تفكر|verb|you think
السبب|noun|the reason
سيئة|adj|bad
يبقى|verb|stays
قل|verb|say!
ببطء|adv|slowly
أحدهم|pron|someone
التفاح|noun|the apples
محق|adj|right
يصرخ|verb|shouts
برونو|noun|Bruno
شئ|noun|thing / something
السوق|noun|the market
أدرس|verb|I study
غاضبة|adj|angry
تكلم|verb|speak! / he spoke
تبكي|verb|you cry / she cries
للمساعدة|noun|for help
غوستافو|noun|Gustavo
سؤال|noun|question
كلبي|noun|my dog
عندها|prep|she has
اسمها|noun|her name
ستكون|verb|will be / you will be
مساعدتي|noun|my help / helping me
يتغير|verb|changes
جئت|verb|I came / you came
مهمة|adj|important
البيتزا|noun|the pizza
للمال|noun|for money
كلوديو|noun|Claudio
قرأت|verb|I read / she read
لحظة|noun|moment
آمل|verb|I hope
عشرة|noun|ten
للمزيد|noun|for more
العلبة|noun|the box
أنهيت|verb|I finished
ثلاث|noun|three
بشكل|prep|in a way (بشكل جيد: well)
يقوله|verb|he says it
كهذا|prep|like this
أعدت|verb|I gave back / I did again
طعام|noun|food
العودة|noun|going back
مفتاح|noun|key
حول|prep|around / about
تخبرني|verb|you tell me
بهذه|prep|with this / in this
تريده|verb|you want it
تراه|verb|you see him
منزلك|noun|your house
داميانو|noun|Damiano
قبعة|noun|hat
لذيذ|adj|delicious
العنوان|noun|the address
أختك|noun|your sister
أنتظر|verb|I wait
إليها|prep|to her
جاهز|adj|ready
حار|adj|hot
ستعود|verb|will come back
تحتاجه|verb|you need it
أنام|verb|I sleep
قادم|adj|coming / next
مريض|adj|ill
القائمة|noun|the list / the menu
وحدك|adv|(by) yourself / alone
يعجبني|verb|I like it
وشك|noun|(على وشك: about to)
تريدني|verb|you want me
أتصل|verb|I call
آتي|verb|I come
تساعدني|verb|you help me
شعر|noun|hair / felt
وجد|verb|found
الطريق|noun|the road / the way
شخصا|noun|someone
أرسل|verb|sent / I send
صديق|noun|friend
يدرس|verb|studies
أطلق|verb|let go / released
يقول|verb|says
تركت|verb|I left
شاهد|verb|watched
وجدت|verb|I found
الليل|noun|the night
أغلق|verb|closed / close!
مدرسة|noun|school
المطعم|noun|the restaurant
النساء|noun|the women
عدة|det|several
مدرس|noun|teacher
ظهر|verb|appeared
سعيدة|adj|happy
الطفل|noun|the child
بدأت|verb|I started / she started
أول|adj|first
الأكل|noun|food / eating
تماما|adv|completely
تدرس|verb|you study / she studies
نفسك|pron|yourself
طريقة|noun|way
القصة|noun|the story
الأصدقاء|noun|the friends
أخذ|verb|took
كما|conj|as / like
تحدث|verb|spoke / you speak
سنوات|noun|years
تصبح|verb|becomes / you become
السيارات|noun|the cars
الشارع|noun|the street
القطط|noun|the cats
الرسائل|noun|the letters
السفر|noun|travelling
القهوة|noun|the coffee
تشعر|verb|you feel
منا|prep|from us / of us
يتصل|verb|calls
اللغات|noun|the languages
جديدا|adj|new
فستانا|noun|a dress
مدرسا|noun|a teacher
بيت|noun|house
ذاهب|adj|going
الأفلام|noun|the films
هدية|noun|present
الغد|noun|tomorrow
طويلا|adv|long / for a long time
تخرج|verb|you go out
الأغنية|noun|the song
غاضبا|adj|angry
أقل|adj|less
إليك|prep|to you
خرجت|verb|I went out / she went out
المغادرة|noun|leaving
أهذا|det|is this?
ولدت|verb|I was born / she was born
الرياضة|noun|sport
أصدقائي|noun|my friends
انه|part|he is / it is
نافذة|noun|window
هى|pron|she
وقف|verb|stood / stopped
الغداء|noun|lunch
التفاحة|noun|the apple
الفلم|noun|the film
ثانية|noun|second / again
هاتفي|noun|my phone
مفتوحا|adj|open
حالا|adv|right away
قديمة|adj|old
بنفسي|pron|by myself
تحبه|verb|you love him / you like it
انتهى|verb|ended / is over
الفرق|noun|the difference
المفضل|adj|favourite
رأيك|noun|your opinion
يغير|verb|changes
الكلمة|noun|the word
نوع|noun|kind
بعيد|adj|far
يظهر|verb|appears
مشكل|noun|problem
ثمن|noun|price
عنها|prep|about her / about it
أتساءل|verb|I wonder
أسرع|adj|faster / hurry!
الثلاجة|noun|the fridge
يركب|verb|rides / gets on
الأزهار|noun|the flowers
الجملة|noun|the sentence
قاعة|noun|hall
صاحب|noun|owner
أوليغ|noun|Oleg
تقطع|verb|you cut / she cuts
تتصل|verb|you call / she calls
أقوم|verb|I do
الرابعة|noun|four o’clock / the fourth
متأكدا|adj|sure
الحصول|noun|getting
كلمة|noun|word
بل|conj|but rather
تأخرت|verb|I was late / she was late
حان|verb|it is time
ذهبنا|verb|we went
سيحدث|verb|will happen
أحبه|verb|I love him / I like it
أغلقت|verb|I closed / she closed
الكرة|noun|the ball
مخطئ|adj|wrong
ركبت|verb|I got on / I rode
صوفية|noun|Sophia
أخ|noun|brother
غنيا|adj|rich
لغتك|noun|your language
المصرف|noun|the bank
كارلوس|noun|Carlos
ينتهي|verb|ends
مريضة|adj|ill
دراجتك|noun|your bike
انتظرت|verb|I waited
يغسل|verb|washes
الفتى|noun|the boy
رأيته|verb|I saw him
الفصل|noun|the class / the season
مكانك|noun|your place
ذاهبون|adj|going (we, they)
رأيتها|verb|I saw her
المشي|noun|walking
الحقيبة|noun|the bag
تقود|verb|you drive / she drives
غني|adj|rich
مفاتيح|noun|keys
القلعة|noun|the castle
سألتني|verb|you asked me / she asked me
عمري|noun|my age / my life
الحيوان|noun|the animal
نمت|verb|I slept
أراه|verb|I see him
متعبا|adj|tired
نأكل|verb|we eat
إيغور|noun|Igor
واثق|adj|sure / confident
أصدق|verb|I believe
يجعلك|verb|makes you
أبقى|verb|I stay
أدري|verb|I know (لا أدري: I don’t know)
بوريس|noun|Boris
واجبي|noun|my duty / my homework
لغات|noun|languages
اسمي|noun|my name
تعني|verb|you mean / it means
للقيام|noun|to do
بثلاث|noun|at three
بإمكان|prep|can (بإمكان …)
قدم|verb|came / gave
فقد|verb|lost / so (indeed)
منزله|noun|his house
معا|adv|together
الجامعة|noun|the university
سنة|noun|year
الجديد|adj|the new
تبدو|verb|you seem / she seems
العام|noun|the year
الزرافات|noun|the giraffes
تملك|verb|you own / she owns
المحل|noun|the shop
يغادر|verb|leaves
مالا|noun|money
العيش|noun|living
ترك|verb|left
الملابس|noun|the clothes
المزيد|noun|more
الممكن|adj|possible
شجرة|noun|tree
بدون|prep|without
يسمع|verb|hears
الشهر|noun|the month
الأفضل|adj|the best
يسبق|verb|has … before (لم يسبق: never)
اختفى|verb|disappeared
قامت|verb|she did
حيوانات|noun|animals
سقط|verb|fell
عالم|noun|world
تفقد|verb|you lose
بجانب|prep|next to
تبدأ|verb|starts / you start
عادت|verb|she came back
كف|verb|stop!
سأل|verb|asked
لكل|det|for every
دقيقة|noun|minute
انظر|verb|look!
تعرفت|verb|I got to know / I recognised
رفض|verb|refused
يتحرك|verb|moves
أرادت|verb|she wanted
انها|part|she is / it is
بسهولة|adv|easily
الدرس|noun|the lesson
معرفة|noun|knowing
قصيرة|adj|short
للعمل|noun|for work
هادئا|adj|quiet
بأني|conj|that I
غابريال|noun|Gabriel
يسوق|verb|drives
الخطة|noun|the plan
الطبخ|noun|cooking
أعطاني|verb|he gave me
نعرف|verb|we know
إنني|part|I (indeed)
دخلت|verb|I went in / she went in
سائق|noun|driver
رفاق|noun|friends
هما|pron|they (two)
تحمل|verb|you carry / she carries
تظن|verb|you think
كانوا|verb|they were
ركوب|noun|riding
المساء|noun|the evening
غريبة|adj|strange
أخبرك|verb|I tell you
أغنية|noun|song
يدفع|verb|pays / pushes
أرني|verb|show me
المسألة|noun|the matter
بيل|noun|Bill
ينظر|verb|looks
أخرج|verb|I go out / take out
الخشب|noun|the wood
خلف|prep|behind
لهذه|prep|for this
تغير|verb|changed
أطول|adj|longer / taller
بكثير|adv|by far / much
بإمكاننا|prep|we can
جريدة|noun|newspaper
الاستماع|noun|listening
بالضبط|adv|exactly
المجيء|noun|coming
الأسئلة|noun|the questions
يتوقف|verb|stops
لكنه|conj|but he / but it
موجودة|adj|there / present
خلال|prep|during
يمكنه|verb|he can
إسعاف|noun|ambulance (سيارة إسعاف)
كثيرة|adj|many
أتيت|verb|I came / you came
العلم|noun|knowledge / science
توجد|verb|there is
تفهم|verb|you understand
البريد|noun|the post / mail
السادسة|noun|six o’clock / the sixth
صباحا|adv|in the morning
القاعدة|noun|the rule
جواز|noun|passport (جواز السفر)
صوت|noun|voice / sound
حسن|adj|good / fine
نصف|noun|half
ترى|verb|you see / she sees
أشك|verb|I doubt
أصلح|verb|fixed / I fix
راغبا|adj|wanting / willing
الفستان|noun|the dress
غرفته|noun|his room
أذكر|verb|I remember
أمام|prep|in front of
يضحك|verb|laughs
مارك|noun|Mark
الموضوع|noun|the subject
لتناول|noun|to have / eat
الوحيد|adj|the only
بسبب|prep|because of
الحاسوب|noun|the computer
البعض|pron|some (people)
حزينا|adj|sad
القدوم|noun|coming
ليتني|part|I wish (I)
تشاهد|verb|you watch / she watches
مكتبي|noun|my office / my desk
ممكن|adj|possible
ضحك|verb|laughed
زال|verb|still (ما زال)
منهم|prep|from them / of them
يصلح|verb|fixes
بناء|noun|building
جميلا|adj|beautiful
سيارتي|noun|my car
لربما|adv|maybe
الحادثة|noun|the incident
تتذكر|verb|you remember
تعزف|verb|you play (music) / she plays
ليلا|adv|at night
تعالي|verb|come! (to a woman)
يخبرني|verb|tells me
يكذب|verb|lies
ملابسك|noun|your clothes
أضعت|verb|I lost
ستذهب|verb|you will go / she will go
مسبقا|adv|already / in advance
تخاف|verb|you are afraid
إسمي|noun|my name
التنفس|noun|breathing
يتوقع|verb|expects
النمل|noun|the ants
حفاظة|noun|nappy
المنشفة|noun|the towel
القمر|noun|the moon
مساعدته|noun|helping him / his help
الحرية|noun|freedom
عندنا|prep|we have
المتحف|noun|the museum
طول|noun|length (طول اليوم: all day)
غالية|adj|expensive
سبعة|noun|seven
دع|verb|let!
المضرب|noun|the racket / the bat
إيفان|noun|Ivan
أتعرف|verb|do you know?
الإجابة|noun|the answer
الفن|noun|art
التفاصيل|noun|the details
جملة|noun|sentence
شاهدت|verb|I watched
وحيد|adj|alone / lonely
ذهبوا|verb|they went
جائعا|adj|hungry
يحبها|verb|he loves her / he likes it
البداية|noun|the beginning
سأعود|verb|I will come back
الجاز|noun|jazz
أحبها|verb|I love her / I like it
تحبها|verb|you love her / you like it
سيدي|noun|sir
لسبب|noun|for a reason
شربت|verb|I drank / she drank
ممتع|adj|fun / enjoyable
تعجبني|verb|I like her / I like it
افعل|verb|do!
أسئلة|noun|questions
أيا|det|any
نستطيع|verb|we can
كأسا|noun|a glass
تصل|verb|arrives / you arrive
آخذ|verb|I take
الخوف|noun|fear
بالراحة|noun|rested / at ease
العاشرة|noun|ten o’clock / the tenth
والديك|noun|your parents
يمكنها|verb|she can
هنالك|adv|there is / there
تسمع|verb|you hear / she hears
اقتصادية|adj|economic / cheap
حاجة|noun|need
أقدم|adj|older / I present
قطة|noun|cat
السوداء|adj|the black
أرد|verb|I answer / want (after لم)
حمل|verb|carried
الأرجح|adj|most likely (على الأرجح)
الدرجة|noun|the degree / the level
أقوله|verb|I say it
لأني|conj|because I
لفعل|noun|to do
العديد|noun|many
سكورة|noun|Skura
لليلى|noun|to Layla
أصدقاء|noun|friends
تحت|prep|under
يحاول|verb|tries
جميع|det|all
بجد|adv|hard (work hard)
طبيب|noun|doctor
انتقل|verb|moved
بأنه|conj|that he
يصدق|verb|believes
يتعلم|verb|learns
القادم|adj|next / coming
تم|verb|was done
لغة|noun|language
صورة|noun|picture
يشعر|verb|feels
يرد|verb|answers / want (after لم)
كوكب|noun|planet
بين|prep|between
الأشجار|noun|the trees
حاولت|verb|I tried / she tried
ولد|noun|boy / was born
بطريقة|noun|in a way
دقائق|noun|minutes
قام|verb|did / got up
جاء|verb|came
السياح|noun|the tourists
بأن|conj|that
البلدة|noun|the town
مطعم|noun|restaurant
كلبه|noun|his dog
مرحبا|part|hello
طويلة|adj|long / tall
عاش|verb|lived
بشدة|adv|hard / strongly
البستان|noun|the orchard
يتناول|verb|eats / has (a meal)
الجسر|noun|the bridge
الحفلة|noun|the party
يذكر|verb|remembers / mentions
فتحت|verb|I opened / she opened
الخاصة|adj|own / private
إنهم|part|they are (indeed)
الثلج|noun|the snow
آسف|adj|sorry
يفكر|verb|thinks
يحضر|verb|brings / attends
قرأ|verb|read (he read)
استمع|verb|listened
قفز|verb|jumped
زيارة|noun|visit
موعد|noun|appointment
تستحق|verb|you deserve / is worth
عني|prep|about me
خطيرة|adj|dangerous / serious
أطفال|noun|children
يستعمل|verb|uses
بدا|verb|seemed
اللعب|noun|playing
أخذت|verb|I took / she took
أتكلم|verb|I speak
قمت|verb|I did
وحيدا|adj|alone
أوقف|verb|stopped (something)
ساق|verb|drove
موقع|noun|site / place
الدخول|noun|going in
كسر|verb|broke
شاحنة|noun|lorry / truck
كلاب|noun|dogs
عملت|verb|I worked / she worked
أحيانا|adv|sometimes
ممرضة|noun|nurse
المفتاح|noun|the key
صادق|adj|honest
أخاف|verb|I am afraid
ربح|verb|won
حافلة|noun|bus
نائما|adj|asleep
عملا|noun|work / a job
الأقراص|noun|the pills / the discs
حمراء|adj|red
قاله|verb|he said it
قوية|adj|strong
وضع|verb|put
عالية|adj|high / loud
نظرت|verb|I looked / she looked
ضجة|noun|noise / fuss
أملك|verb|I own
الشاحنة|noun|the truck
رئيس|noun|boss / president
خطة|noun|plan
استمر|verb|went on
لذلك|conj|so / that’s why
فورا|adv|at once
كأنه|conj|as if he / as if it
الملح|noun|the salt
جميعا|adv|all (together)
تحصل|verb|you get / she gets
يستمع|verb|listens
يفتح|verb|opens
خيمته|noun|his tent
رسائل|noun|letters
مبكرا|adv|early
نفسي|pron|myself
مكانه|noun|his place
الأحمر|adj|the red
عما|prep|about what
أجمل|adj|more beautiful
مكتب|noun|office / desk
الطيور|noun|the birds
تسبح|verb|you swim / she swims
رن|verb|rang
غريب|adj|strange
ألقى|verb|threw
الشركة|noun|the company
أجل|noun|yes / sake (من أجل: for)
داخل|prep|inside
حب|noun|love
قرر|verb|decided
وحده|adv|alone (by himself)
إيجاد|noun|finding
ساعات|noun|hours
يقوم|verb|does
لأنه|conj|because he / because it
الجديدة|adj|the new
الحشرات|noun|the insects
الطائر|noun|the bird
نعيش|verb|we live
السكر|noun|the sugar
ينسى|verb|forgets
واضح|adj|clear
أقدر|verb|I can / I value
السلام|noun|peace (السلام عليكم: hello)
أصبحت|verb|I became / she became
تقبل|verb|you accept
الكاميرا|noun|the camera
انتهت|verb|ended
الكتابة|noun|writing
وراء|prep|behind
الوظيفة|noun|the job
صنعت|verb|I made / she made
مريضا|adj|ill
احب|verb|I love / like
دعينا|verb|let us (to a woman)
بأنك|conj|that you
مر|verb|passed
مارتينو|noun|Martino
تصرخ|verb|you shout / she shouts
اجتماع|noun|meeting
الأمس|noun|yesterday
نظيفة|adj|clean
يتكلمون|verb|they speak
الطقس|noun|the weather
مصنع|noun|factory
الزجاجة|noun|the bottle
صندوق|noun|box
تخبر|verb|you tell
أطلب|verb|I ask
فجأة|adv|suddenly
انهار|verb|collapsed
صديقة|noun|friend (a woman)
مستعدا|adj|ready
ترتدي|verb|you wear / she wears
يعتذر|verb|apologises
الأدغال|noun|the jungle
حقيقية|adj|real
خمسة|noun|five
الكل|pron|everyone
حقيبة|noun|bag
هاتفك|noun|your phone
لأنك|conj|because you
سعر|noun|price
يركض|verb|runs
عدت|verb|I came back
أقصد|verb|I mean
الجبال|noun|the mountains
بلا|prep|without
الركض|noun|running
الضجة|noun|the noise
سألت|verb|I asked / she asked
مشغولة|adj|busy
قويا|adj|strong
المشكل|noun|the problem
القبو|noun|the basement
الحجاب|noun|the headscarf
اقرأ|verb|read!
يرتدي|verb|wears
رودريغو|noun|Rodrigo
تلمس|verb|touch / you touch
تلو|prep|after (واحد تلو الآخر)
القصص|noun|the stories
وصلنا|verb|we arrived
ممتعا|adj|fun
تكذب|verb|you lie
بالكاد|adv|hardly
يشبه|verb|looks like
جدي|noun|my grandfather
سأفعل|verb|I will do
المحاولة|noun|trying
الخير|noun|good (صباح الخير: good morning)
أمها|noun|her mother
بهم|prep|with them
الحال|noun|the state (in the case)
الرضيع|noun|the baby
شقة|noun|flat
عليهم|prep|on them / they must
فخورة|adj|proud
فخور|adj|proud
أبوه|noun|his father
أعتذر|verb|I apologise
المأكولات|noun|food (dishes)
البحرية|adj|sea (seafood)
المهم|adj|the important (thing)
بالعمل|noun|with the work
المصنع|noun|the factory
عظيم|adj|great
موسيقى|noun|music
فهمت|verb|I understood
دفعت|verb|I paid / I pushed
أحمر|adj|red
تناولت|verb|I had (a meal)
معقدة|adj|complicated
إغلاق|noun|closing
الطلبة|noun|the students
وأنت|pron|and you
أعلى|adj|higher
مدرسنا|noun|our teacher
بالأمر|noun|(with) the matter
كأن|conj|as if
يعزف|verb|plays (music)
حاليا|adv|now / currently
مثيرة|adj|exciting
الجهة|noun|the side
للسباحة|noun|for swimming
العجوز|adj|the old (person)
تشتري|verb|you buy / she buys
يستطع|verb|could (after لم: couldn’t)
اللعبة|noun|the game / the toy
ضوء|noun|light
أسود|adj|black
قلبي|noun|my heart
بيته|noun|his house
صوتا|noun|a sound
تقم|verb|do (after لم: you didn’t)
المقعد|noun|the seat
إطفاء|noun|turning off
الظلام|noun|the dark
يده|noun|his hand
المرة|noun|the time (this time)
للاهتمام|noun|(مثير للاهتمام: interesting)
أخبرتني|verb|you told me / she told me
تصدق|verb|you believe
الأبد|noun|ever (إلى الأبد: forever)
تنوي|verb|you intend
سيء|adj|bad
أريدك|verb|I want you
تربح|verb|you win
عشرين|noun|twenty
العزف|noun|playing (music)
العمر|noun|age
ساعتي|noun|my watch
البتة|adv|at all
الضحك|noun|laughing
يتوجب|verb|must (يتوجب على)
سيحصل|verb|will happen / will get
استعمال|noun|using
البحيرة|noun|the lake
يسافر|verb|travels
الوصول|noun|arriving
الأولاد|noun|the boys / the children
يقال|verb|it is said
سفرك|noun|your trip
المنتزه|noun|the park
القاموس|noun|the dictionary
حصلت|verb|I got / she got
المستقبل|noun|the future
أمه|noun|his mother
إنك|part|you are (indeed)
للعيش|noun|to live
المفاتيح|noun|the keys
والدي|noun|my father / my parents
دان|noun|Dan
علم|verb|knew / flag
انا|pron|I
درس|verb|studied / lesson
طريق|noun|road / way
أخبر|verb|told
ينتظر|verb|waits
ابن|noun|son
السنة|noun|the year
شكر|verb|thanked
جلس|verb|sat
اعتقد|verb|thought
تتعلم|verb|you learn / she learns
كن|verb|be!
صغيرا|adj|small / young
قررت|verb|I decided
فرصة|noun|chance
السفينة|noun|the ship
سيذهب|verb|he will go
السعادة|noun|happiness
لاحقا|adv|later
أدخل|verb|I go in / let in
يعود|verb|comes back
هن|pron|they (women)
دعونا|verb|let us
دعنا|verb|let us
النظر|noun|looking
لاحظ|verb|noticed
الراحة|noun|rest
هؤلاء|det|these (people)
الأشخاص|noun|the people
لطالما|adv|always (for a long time)
التاريخ|noun|history / the date
تنام|verb|you sleep / she sleeps
الأسود|noun|the lions / the black
مجرد|adj|just / only
القط|noun|the cat
فسر|verb|explained
مهتما|adj|interested
باع|verb|sold
يتذكر|verb|remembers
ينام|verb|sleeps
أحببت|verb|I loved / I liked
رؤية|noun|seeing
الأسد|noun|the lion
بكل|prep|with all
يسير|verb|walks / goes
الثانوية|noun|secondary school
وضعت|verb|I put / she put
يقدم|verb|offers
أسبوع|noun|week
غابة|noun|forest
نحو|prep|towards
نوم|noun|sleep
سيعود|verb|he will come back
هاتف|noun|phone
كلنا|pron|all of us
عرض|noun|offer / show
الحفل|noun|the party
أصغر|adj|younger / smaller
عمره|noun|his age
القديمة|adj|the old
يطبخ|verb|cooks
الداخل|noun|inside
موقف|noun|stop (موقف الحافلة: bus stop)
بكم|adv|how much
بني|adj|brown
العشب|noun|the grass
الضوء|noun|the light
ست|noun|six
بتلك|prep|with that / that
مرض|noun|illness
بالكامل|adv|completely
زار|verb|visited
ضد|prep|against
نادرا|adv|rarely
تنتظر|verb|you wait / she waits
اعترف|verb|admitted
صحة|noun|health
بنفسه|pron|by himself
ماءا|noun|water
يأخذ|verb|takes
كتابة|noun|writing
مباشرة|adv|straight away
فهم|verb|understood
الحي|noun|the neighbourhood
عدد|noun|number
الحوض|noun|the sink / the pool
تحاول|verb|you try / she tries
بقية|noun|the rest
وجود|noun|being there
بنفسك|pron|by yourself
كله|pron|all of it
تغيرت|verb|changed
انت|pron|you
فعلته|verb|I did it / you did it
يعتقد|verb|thinks
لمدة|prep|for (a time)
أولا|adv|first
أحسن|adj|better
التقيت|verb|I met
فلن|part|then (he) will not
استعارة|noun|borrowing
لوحده|adv|alone
سن|noun|age / tooth
تقوم|verb|you do / she does
كيفية|noun|how (to)
حين|conj|when
يبدأ|verb|begins
حادث|noun|accident
يشتري|verb|buys
كامل|adj|whole
أطلقت|verb|I let out / she fired
يأبه|verb|cares (لا يأبه: doesn’t care)
بقيت|verb|I stayed / she stayed
صور|noun|pictures
لغتي|noun|my language
يعيشون|verb|they live
البوابة|noun|the gate
أزهارا|noun|flowers
سانتياغو|noun|Santiago
ابتسم|verb|smiled
المعلم|noun|the teacher
عرفت|verb|I knew / I found out
عمر|noun|age / Omar
دراسة|noun|study
بالمال|noun|with the money
يقم|verb|do (after لم: he didn’t)
تواصل|verb|stay in touch / carry on
بسيارة|noun|in / by a car
رجال|noun|men
الربيع|noun|spring
خسر|verb|lost
ماله|noun|his money
كليا|adv|completely
سأشتري|verb|I will buy
ملك|noun|king / belongs to
عزف|verb|played (music)
تسلق|verb|climbed
مؤخرا|adv|recently
أقفل|verb|locked / lock!
سؤالا|noun|a question
يعرفون|verb|they know
كتبا|noun|books
يغني|verb|sings
تصرف|verb|acted
مختلفة|adj|different
ألف|noun|thousand
قلقا|adj|worried
الهدايا|noun|the presents
يدخل|verb|goes in
انتقلت|verb|I moved / she moved
ينظف|verb|cleans
جهاز|noun|device
الآلة|noun|the machine
خير|noun|good
ارفع|verb|lift!
جاك|noun|Jack
أباه|noun|his father
أولاد|noun|boys / children
بتي|noun|Betty
يعجبه|verb|he likes (it)
عم|noun|uncle
الفاتورة|noun|the bill
كسرت|verb|I broke / she broke
الكعكة|noun|the cake
تنظيف|noun|cleaning
خط|noun|line / handwriting
ساعتين|noun|two hours
يقولون|verb|they say
قول|noun|saying
عنوان|noun|address
الأخبار|noun|the news
عينيه|noun|his eyes
معجبا|adj|admiring / a fan
يسقي|verb|waters
للماء|noun|for water
الأمل|noun|hope
تتناول|verb|you eat / she eats
الغناء|noun|singing
راكضا|adv|running
اللون|noun|the colour
جاءت|verb|she came
رفضت|verb|I refused / she refused
إفعل|verb|do!
لنذهب|verb|let’s go
لساعات|noun|for hours
محقا|adj|right
الجزيرة|noun|the island
سيارتها|noun|her car
وسط|noun|middle / centre
كذب|verb|lied / lie
شئت|verb|you want (إن شئت: if you like)
بصوت|noun|in a voice (loud / quiet)
رحلة|noun|trip
تطلب|verb|you ask / she asks
سماع|noun|hearing
القاعة|noun|the hall
لشراء|noun|to buy
جزء|noun|part
شغل|verb|turned on / work
مربى|noun|jam
القرية|noun|the village
ابني|noun|my son
الظهر|noun|noon / the back
تستعمل|verb|you use / she uses
الأخير|adj|the last
يجلس|verb|sits
لوسي|noun|Lucy
التفكير|noun|thinking
الرسم|noun|drawing
يطلب|verb|asks
إدموندو|noun|Edmundo
قابلت|verb|I met / she met
الإنترنت|noun|the internet
فريق|noun|team
الإفطار|noun|breakfast
الأشباح|noun|the ghosts
فترة|noun|period / while
فصل|noun|class / season
الأطباء|noun|the doctors
المشاهير|noun|famous people
تستمع|verb|you listen / she listens
يلمس|verb|touches
بعضنا|pron|each other (we)
مادة|noun|subject / material
فيما|prep|in what / while
بأنها|conj|that she / that it
الوضع|noun|the situation
عيد|noun|holiday (عيد ميلاد: birthday)
ميلادي|noun|my birth (عيد ميلادي: my birthday)
اترك|verb|leave!
أستعير|verb|I borrow
شحن|noun|charging
وقع|verb|fell / signed
بأي|prep|with any / in which
الشاب|noun|the young man
لبعض|prep|for some
لمساعدتك|noun|for helping you
حبة|noun|a piece / a pill
عمتي|noun|my aunt
قدمي|noun|my foot
أشكرك|verb|I thank you
السن|noun|age
بإمكانها|noun|she can
وقعت|verb|I fell / she fell
أبعد|adj|further
الأسفل|noun|downstairs / the bottom
شأنها|noun|her business
نادي|noun|club
تقف|verb|you stand / she stands
المرضى|noun|the patients
بالتأكيد|adv|certainly
الأوراق|noun|the papers
المحتمل|adj|likely (من المحتمل)
لأن|conj|because
تعتمد|verb|you rely / depends
عطلة|noun|holiday
آن|verb|it is time (آن الأوان)
أبيه|noun|his father
بالسيارة|noun|by car
دون|prep|without
صنع|verb|made
علمت|verb|I knew / I found out
الشمس|noun|the sun
القمامة|noun|the rubbish
لأي|prep|for any
سيفعل|verb|he will do
مضطرا|adj|forced / having to
لكي|conj|so that
أمضى|verb|spent (time)
السهل|adj|easy
لكنها|conj|but she / but it
العلب|noun|the boxes
أتريد|verb|do you want?
الواحد|noun|the one
البكاء|noun|crying
يتعرف|verb|recognises
رياضة|noun|sport
أصل|verb|I arrive / origin
بالقطار|noun|by train
قادرا|adj|able
الذين|pron|who (they)
تنسى|verb|you forget
تلفاز|noun|TV
الحد|noun|the limit
الأقل|adj|the least (على الأقل: at least)
تحضر|verb|you bring / you attend
مشيا|adv|on foot
التغيير|noun|change
عمرها|noun|her age
نفسه|pron|himself / the same
بحث|verb|searched
تلقى|verb|received
وجه|noun|face
بلد|noun|country
جامعة|noun|university
أيمكنني|verb|can I?
أصيب|verb|was hurt
أنهى|verb|finished
قطع|verb|cut
يساعد|verb|helps
الأول|adj|the first
أربعة|noun|four
أب|noun|father
مستشفى|noun|hospital
المفضلة|adj|favourite
أنقذ|verb|saved
يبيع|verb|sells
الفتيات|noun|the girls
طالبة|noun|student (a woman)
المقبل|adj|next
يخاف|verb|is afraid
السياقة|noun|driving
ارتدى|verb|put on
ملابسه|noun|his clothes
والديه|noun|his parents
مشاكل|noun|problems
للذهاب|noun|to go
خمس|noun|five
أعاد|verb|gave back / did again
يرقص|verb|dances
غريبا|adj|strange
ذات|noun|(ذات مرة: once)
البيض|noun|the eggs
معجب|adj|a fan / admiring
المشروع|noun|the project
ركب|verb|rode / got on
ولكن|conj|but
مختلف|adj|different
يتصرف|verb|behaves
للمنزل|noun|to the house
سار|verb|walked / went
سهلة|adj|easy
التقرير|noun|the report
الورق|noun|the paper
شهر|noun|month
فندق|noun|hotel
تصدر|verb|makes (a sound)
لكني|conj|but I
خبرة|noun|experience
جالسا|adj|sitting
كلا|part|no
لمساعدة|noun|to help
شرعية|adj|lawful
الجريدة|noun|the newspaper
غسل|verb|washed
التقى|verb|met
أننا|conj|that we
النمر|noun|the tiger
بينما|conj|while
آنذاك|adv|at that time
نظرة|noun|look
قضاء|noun|spending (time)
يتمكن|verb|manages
الحظ|noun|luck
فوق|prep|above / on top of
القيادة|noun|driving
الأبواب|noun|the doors
فستانها|noun|her dress
تسبب|verb|caused
فر|verb|ran away
طالبا|noun|a student
رمى|verb|threw
نظف|verb|cleaned
الشعر|noun|the hair / poetry
النهاية|noun|the end
أشياء|noun|things
تبع|verb|followed
الرجال|noun|the men
التالي|adj|next
يأت|verb|come (after لم: he didn’t come)
استمرت|verb|went on
السرعة|noun|speed
أراد|verb|wanted
صعد|verb|went up
أبناء|noun|sons / children
كعكة|noun|cake
لعبة|noun|game / toy
مليئة|adj|full
بالماء|noun|with water
غيرت|verb|I changed / she changed
خلفه|prep|behind him
يشتغل|verb|works
العلاج|noun|the treatment
يدع|verb|lets
أخت|noun|sister
درست|verb|I studied / she studied
ابنته|noun|his daughter
وجهه|noun|his face
تغادر|verb|you leave / she leaves
أثر|noun|trace / effect
أجاب|verb|answered
بالحقيقة|noun|the truth
يخبر|verb|tells
الأصوات|noun|the voices / sounds
ثبت|verb|fixed / proved
استقال|verb|resigned
وظيفته|noun|his job
الإنذار|noun|the alarm
النشيد|noun|the song (anthem)
الوطني|adj|national
رفع|verb|lifted
طبية|adj|medical
تدخل|verb|you go in / she goes in
تشبه|verb|you look like / she looks like
تحكم|verb|controlled / judge
حمية|noun|diet
يغلق|verb|closes
بأكمله|adv|whole / entirely
التعلم|noun|learning
بالملل|noun|bored
أزال|verb|removed
تقطن|verb|you live / she lives
مستاءا|adj|upset
يخسر|verb|loses
ارتداء|noun|wearing
رسم|verb|drew
المباراة|noun|the match / the game
غرفتك|noun|your room
النجاح|noun|success
العثور|noun|finding
أخته|noun|his sister
بالبرد|noun|cold
يحسن|verb|improves / is good at
الأخضر|adj|the green
بنفس|prep|with the same
التذاكر|noun|the tickets
حذاء|noun|shoes
إننا|part|we (indeed)
اكتشف|verb|discovered
الطب|noun|medicine
معهم|prep|with them
فقدت|verb|I lost / she lost
تظاهر|verb|pretended
رقص|verb|danced
آلة|noun|machine
اسم|noun|name
لديهم|prep|they have
رجاء|adv|please
حالة|noun|state / case
القبض|noun|arrest / catching
أتتطلع|verb|are you looking forward?
سرا|adv|secretly
الخلف|noun|the back
القانون|noun|the law
الفريق|noun|the team
طرد|verb|sent away / fired
أرسلت|verb|I sent / she sent
الطلاب|noun|the students
النظام|noun|the system
التكلم|noun|speaking
تخلى|verb|gave up
ساعد|verb|helped
نسي|verb|forgot
أسكن|verb|I live
بكى|verb|cried
أشعل|verb|lit / turned on
جدد|verb|renewed
بارع|adj|skilled
الدواء|noun|the medicine
الأم|noun|the mother
يهتم|verb|cares
يسبب|verb|causes
لهم|prep|to them / theirs
بابا|noun|a door / dad
واقفا|adj|standing
يعتمد|verb|depends / relies
رأيه|noun|his opinion
عام|noun|year
يد|noun|hand
الخلفي|adj|the back
ذكر|verb|mentioned
سحب|verb|pulled
فوت|verb|missed
نافذته|noun|his window
الشرفة|noun|the balcony
استعمل|verb|used
الثاني|adj|the second
التجاري|adj|shopping / business
يسبح|verb|swims
يدك|noun|your hand
أعطيت|verb|I gave
السيطرة|noun|control
شركة|noun|company
نتائج|noun|results
معروف|adj|known
لحم|noun|meat
البشر|noun|people / humans
تعاني|verb|you suffer
لزيارة|noun|to visit
استمتع|verb|enjoyed
المستودع|noun|the storeroom
أنتونيو|noun|Antonio
سابقا|adv|before / formerly
أفسد|verb|spoiled
زرت|verb|I visited
الرقص|noun|dancing
يقع|verb|is located / falls
الطاقة|noun|energy
جعلت|verb|I made / she made
الأسعار|noun|the prices
نقطة|noun|point
مثير|adj|exciting
دوما|adv|always
وجبة|noun|meal
تأخذ|verb|you take / she takes
حق|noun|right
أمسك|verb|held / caught
الجريمة|noun|the crime
ولا|conj|nor / and not
الطائرة|noun|the plane
أيها|part|O (calling someone)
تذكرني|verb|you remember me / remind me
القادمة|adj|next / coming
ابنة|noun|daughter
نزل|verb|went down
الأخيرة|adj|the last
جثة|noun|body
الرئيس|noun|the boss / the president
سياحي|adj|tourist
مشهور|adj|famous
ركض|verb|ran
يوميا|adv|every day
البناء|noun|building
ثم|conj|then
مساء|noun|evening
إيقاف|noun|stopping
نقل|verb|moved / carried
يتلقى|verb|receives
تجاهل|verb|ignored
الاتجاه|noun|the direction
الفيديو|noun|the video
يتبع|verb|follows
ليون|noun|Leon
فتى|noun|boy
حيث|conj|where
يمارس|verb|does (a sport)
مسكون|adj|haunted
لكم|prep|to you (all)
قطار|noun|train
المشاكل|noun|the problems
زالت|verb|still (ما زالت)
البحث|noun|searching
يرغب|verb|wishes
المياه|noun|the water
مرتين|noun|twice
أسرة|noun|family
كلما|conj|whenever
ترد|verb|you answer
المنطقة|noun|the area
صعبا|adj|hard
قطعت|verb|I cut / she cut
اسمك|noun|your name
عاما|noun|years (old)
صاح|verb|shouted
طرق|verb|knocked / roads
بدى|verb|seemed
حاسوب|noun|computer
قضى|verb|spent (time)
عدم|noun|not (lack of)
باب|noun|door
مظلة|noun|umbrella
مثالية|adj|perfect
يعتبر|verb|is considered
البلد|noun|the country
كشف|verb|revealed
صداقة|noun|friendship
جيبه|noun|his pocket
الأقدام|noun|the feet
بخصوص|prep|about
حذف|verb|deleted
صادقا|adj|honest
حفل|noun|party
الزفاف|noun|the wedding
بمفرده|adv|on his own
نشر|verb|published / spread
وعيه|noun|his consciousness
ليلي|noun|Lily
محلي|adj|local
ينزل|verb|goes down
حوالي|adv|about
استيقظ|verb|woke up
بالرغم|prep|despite (بالرغم من)
مسافة|noun|distance`;
{ const m = new Map(); for (const line of RS_DICT_SRC.ar.split('\n')) { const [w, t, g] = line.split('|'); if (w && t && !m.has(w.trim())) m.set(w.trim(), [t.trim(), (g || '').trim()]); } RS_DICT.ar = m; }
