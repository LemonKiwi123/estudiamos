'use strict';
/* ================= Sentence Builder: Hebrew word list for the real sentences =================
   Type and meaning for common Hebrew words in the real sentences (data/real-he.json) that the builder's own word lists
   don't cover. One word per line: word|type|meaning, written without vowel points. Types are one letter to keep the list
   short (n noun, v verb, a describing word, d adverb, p pronoun, t determiner / number, r preposition, c conjunction,
   x small word) and are spelled out at load. Words with ו / ה / ב / ל / מ / ש / כ stuck on the front (והילד, בבית,
   שאני) are found from the plain word by rstag-he.js. Loaded after rsdict.js. */
RS_DICT_SRC.he = `לקח|v|took
חברי|n|my friends / friends of
בתי|n|my daughter / houses of
כפי|c|as (כפי ש: as)
שים|v|put! (שים לב: pay attention)
עלייך|p|on you / about you (woman)
ים|n|sea
להחליף|v|to change / to swap
שבר|v|broke
פני|n|face of (לפני: before)
להגן|v|to defend / to protect
להיות|v|to be
לבוא|v|to come
לרוץ|v|to run
לשיר|v|to sing
לקום|v|to get up
לקחת|v|to take / you took
לחכות|v|to wait
יכולתך|n|your ability (כמיטב יכולתך: as best you can)
יכולות|v|can (women)
אחריות|n|responsibility
מקומי|n|my place (במקומי: in my place)
להבטיח|v|to promise
תגידו|v|tell! (to all)
דרכי|n|my way
נוכחים|a|present (they)
דודי|n|my uncle
להזמין|v|to invite / to order
כבוד|n|honour / respect
משקל|n|weight
לאחור|d|backwards
מהי|p|what is (she / it)
מהו|p|what is (he / it)
כועסת|a|angry (woman)
צפה|v|watched / expected
יאהב|v|will love
ביקור|n|visit
עצמה|p|herself
בסיס|n|base
יד|n|hand
ידיים|n|hands
משקפיים|n|glasses
לסדר|v|to arrange / to tidy
עשרים|t|twenty
ביל|n|Bill
ג'ק|n|Jack
בוב|n|Bob
לינדה|n|Linda
בראון|n|Brown
צרות|n|troubles
להעלות|v|to raise / to upload
סכום|n|sum / amount
אילו|p|which / if
גמרתי|v|I finished
לשים|v|to put
שחיה|n|swimming
בנה|v|built / her son
סלח|v|forgive!
רגוע|a|calm
מסביב|d|around
קחי|v|take! (to a woman)
קחו|v|take! (to all)
מאמינים|v|believe (they / we)
אחותך|n|your sister
אחותו|n|his sister
נהנית|v|enjoy(s) (woman)
סגור|a|closed
זהירה|a|careful (woman)
חוקי|a|legal
נפש|n|soul
לברר|v|to find out
פריז|n|Paris
תנסי|v|try! (to a woman)
כוכב|n|star
נרדם|v|fell asleep
קשור|a|connected / tied
שילם|v|paid
להפסיד|v|to lose
נרגש|a|excited
לעלות|v|to go up / to cost
דמיון|n|imagination
מסוכנים|a|dangerous (they)
הללו|p|these (after a noun)
אנוש|n|humankind
רעה|a|bad (woman)
חתיכת|n|piece of
נזק|n|damage
קיוויתי|v|I hoped
הזמנתי|v|I invited / I ordered
קומה|n|floor (storey)
תיכון|n|high school
חיכיתי|v|I waited
לוח|n|board
נשארו|v|stayed (they) / are left
מגניב|a|cool
חכה|v|wait!
לבטל|v|to cancel
מצאת|v|you found
תוצאה|n|result
מתלונן|v|complain(s)
אינכם|x|you (all) are not
אינם|x|they are not
מחכים|v|wait (they / we)
מחכה|v|wait(s)
ביתי|n|my house
אויר|n|air
שמיים|n|sky
כביש|n|road
ארון|n|cupboard
תראי|v|look! (to a woman)
תראו|v|look! (to all)
ריח|n|smell
להתלונן|v|to complain
קונצרט|n|concert
נפלאה|a|wonderful (woman)
יופי|n|beauty / great!
ברוך|a|blessed (ברוך הבא: welcome)
להצטרף|v|to join
להתרגל|v|to get used to
לבסוף|d|in the end
בשבילו|p|for him
בשבילנו|p|for us
פרי|n|fruit
פירות|n|fruits
מנומס|a|polite
לטלפן|v|to phone
אנגליה|n|England
בעיקר|d|mainly
דווקא|d|actually / of all things
שבעה|t|seven
דין|n|law (עורך דין: lawyer)
דעתי|n|my opinion
מפחיד|a|scary
יצאה|v|went out (she)
אור|n|light
נמוך|a|low / short
יפני|a|Japanese
אלינו|p|to us
עליהם|p|on them / about them
רציני|a|serious
עסקים|n|business
נו|x|well? / come on
בנות|n|girls / daughters
שינה|n|sleep
זהב|n|gold
עין|n|eye
עיניים|n|eyes
לרקוד|v|to dance
אור|n|light
האם|x|(question: is / do …?)
לעזור|v|to help
לאכול|v|to eat
בסדר|a|OK / fine
כמעט|d|almost
לדעת|v|to know
לחזור|v|to come back / to go back
מיד|d|at once
להשאר|v|to stay
מעט|d|a little / few
לעזוב|v|to leave
כעת|d|now
להאמין|v|to believe
להבין|v|to understand
מנסה|v|try(ies)
לשבת|v|to sit
מקרה|n|case / chance (במקרה: by chance)
משפט|n|sentence / trial
משפטים|n|sentences
שאלה|n|question
להמתין|v|to wait
תיק|n|bag / case
להסביר|v|to explain
לגמור|v|to finish
לתפוס|v|to catch
הכי|d|the most
זהירות|n|care (בזהירות: carefully)
למדי|d|quite
לבדוק|v|to check
לתקן|v|to fix
לסמוך|v|to rely / to trust
להסתיר|v|to hide (something)
לגלות|v|to find out / to discover
הלא|x|isn’t it? / after all
להשיג|v|to get / to reach
כאילו|c|as if / like
בשר|n|meat
למעשה|d|in fact
לדעתי|d|in my opinion
לשוחח|v|to chat
דואר|n|mail / post office
צורה|n|shape / way
למכור|v|to sell
להסתתר|v|to hide
החוצה|d|outside (out)
ללא|r|without
טלפון|n|phone
מפחד|v|is afraid
להביא|v|to bring
גרמניה|n|Germany
ימי|n|days of
לעמוד|v|to stand
עתיד|n|future
עט|n|pen
לבחור|v|to choose
נושא|n|subject / topic
לקום|v|to get up
הצעה|n|offer / proposal
מכדי|r|too … to
להרשות|v|to allow / to afford
לכי|v|go! (to a woman)
לך|p|to you / go! (to a man)
מלא|a|full
מהירות|n|speed (במהירות: quickly)
נערה|n|girl
ישיבה|n|meeting / sitting
קהל|n|audience
מעיל|n|coat
להכיר|v|to get to know
להרשים|v|to impress
לזכור|v|to remember
מנהל|n|manager
נעליים|n|shoes
בחור|n|guy / young man
לסגור|v|to close
לחצות|v|to cross
משאית|n|truck
מידה|n|size / measure (במידה ש: if)
הבנה|n|understanding
רצית|v|you wanted
החלטה|n|decision
להעמיד|v|to put / to pretend
אחזור|v|I will come back
אעזור|v|I will help
מידי|d|too (much)
עובדה|n|fact
סוף-סוף|d|finally
לצחוק|v|to laugh
מצלמה|n|camera
חסרת|a|lacking / -less (woman)
להפגש|v|to meet
דברי|n|words of / my things
מולד|n|birth (חג המולד: Christmas)
ובכן|c|well / so
עבודתי|n|my work
לראותך|v|to see you
אני|p|I
לא|x|not / no
זה|p|this / it
אתה|p|you (man)
הוא|p|he / it
היא|p|she / it
מה|p|what
לי|p|to me / I have
תום|n|Tom
טום|n|Tom
מרי|n|Mary
דן|n|Dan
טוני|n|Tony
ג'ון|n|John
היה|v|was / there was
רוצה|v|want(s)
לך|p|to you / you have
על|r|on / about
יכול|v|can (man)
יש|v|there is / have
לעשות|v|to do / to make
כל|t|every / all
יותר|d|more
צריך|v|need(s) / must
יודע|v|know(s) (man)
כך|d|so / like this
אוהב|v|love(s) / like(s) (man)
אנו|p|we
אינני|x|I am not
טוב|a|good
אין|v|there isn’t / don’t have
הם|p|they
הן|p|they (women)
הייתי|v|I was
זאת|p|this (thing) / it
דבר|n|thing / word
יכולה|v|can (woman)
אחד|t|one
חושב|v|think(s) (man)
אותך|p|you (object)
אותו|p|him / it
אותה|p|her / it
אותי|p|me
אותם|p|them
אותנו|p|us
אתכם|p|you all (object)
משהו|p|something
מאד|d|very
מאוד|d|very
עכשיו|d|now
איך|d|how
ללכת|v|to go / to walk
רק|d|only
פה|d|here
עם|r|with
בבקשה|x|please / you’re welcome
אף|x|no / not any (אף פעם: never)
נראה|v|seem(s) / looks
לו|p|to him / he has
לה|p|to her / she has
לנו|p|to us / we have
לכם|p|to you all / you have
להם|p|to them / they have
כאן|d|here
אם|c|if
פעם|n|time (once)
זמן|n|time
נכון|a|right / true
אל|r|to / don’t
עדיין|d|still / yet
יודעת|v|know(s) (woman)
אתם|p|you (all)
אתן|p|you (women)
מי|p|who
עוד|d|more / still / another
אוהבת|v|love(s) / like(s) (woman)
יום|n|day
צריכים|v|need / must (they / we)
יכולים|v|can (they / we)
לראות|v|to see
חושבת|v|think(s) (woman)
עושה|v|do(es) / make(s)
שם|d|there / name
קשה|a|hard / difficult
צריכה|v|need(s) / must (woman)
איפה|d|where
אנחנו|p|we
ממש|d|really
של|r|of / belonging to
שלי|p|my / mine
שלך|p|your / yours
שלו|p|his
שלה|p|her / hers
שלנו|p|our / ours
שלכם|p|your (all)
שלהם|p|their
אכפת|a|care (אכפת לי: I care)
איכפת|a|care (איכפת לי: I care)
אתמול|d|yesterday
קצת|d|a little
תמיד|d|always
אבל|c|but
בטוח|a|sure / safe
בטוחה|a|sure / safe (woman)
איש|n|man / anyone
מחר|d|tomorrow
בוא|v|come! (to a man)
בואי|v|come! (to a woman)
בואו|v|come! / let’s
כסף|n|money / silver
מישהו|p|someone
שום|t|no / none at all
שיעורי|n|lessons of (שיעורי בית: homework)
חשבתי|v|I thought
היית|v|you were
איתך|p|with you
אתך|p|with you
פשוט|a|simple / simply
שוב|d|again
חייב|a|must / owe (man)
חייבת|a|must (woman)
חייבים|a|must (they / we)
הביתה|d|home (to home)
יהיה|v|will be
מכיר|v|know(s) (a person, a place)
מכירה|v|know(s) (woman)
קרה|v|happened
ראיתי|v|I saw
או|c|or
אמר|v|said
כולם|p|everyone
תן|v|give! (to a man)
תני|v|give! (to a woman)
בדיוק|d|exactly
איזה|p|which / what a
איזו|p|which / what a
אבא|n|dad
אמא|n|mum
אדם|n|person / man
עליך|p|on you / about you
לומר|v|to say
ללמוד|v|to learn / to study
יפה|a|beautiful / nice
בא|v|come(s)
באה|v|come(s) (woman)
אפשר|v|it’s possible / may
רוצים|v|want (they / we)
אולי|d|maybe
עד|r|until
גם|d|also / too
ממני|p|from me / than me
ממך|p|from you
ממנו|p|from him / from us
ממנה|p|from her
מכם|p|from you all
עשה|v|did / made
צרפתית|n|French
אנגלית|n|English
עברית|n|Hebrew
יפנית|n|Japanese
גרמנית|n|German
ספרדית|n|Spanish
סינית|n|Chinese
להגיד|v|to say / to tell
מתי|d|when
גדול|a|big
גדולה|a|big
גדולים|a|big
די|d|quite / enough
לבד|d|alone
למצוא|v|to find
הולך|v|go(es) / walk(s)
הולכת|v|go(es) (woman)
הולכים|v|go (they / we)
תהיה|v|will be / be!
הייתה|v|was (she / it)
היתה|v|was (she / it)
קפה|n|coffee
ארוחת|n|meal of (ארוחת בוקר: breakfast)
אוכל|n|food / eat(s)
כן|x|yes
עובד|v|work(s) (man)
עובדת|v|work(s) (woman)
ילדים|n|children
ילד|n|boy / child
מוקדם|d|early
גשם|n|rain
קורה|v|happen(s)
מסוגל|a|able / capable
מסוגלת|a|able / capable (woman)
אחר|a|other / else
אחרת|a|other / otherwise
אחרים|a|others
תוכל|v|you can / will you
תוכלי|v|you can (woman)
תוכלו|v|you can (all)
בית|n|house / home
לשמוע|v|to hear
אומר|v|say(s) (man)
אומרת|v|say(s) (woman)
אומרים|v|say (they / people)
מוכן|a|ready
מוכנה|a|ready (woman)
מוכנים|a|ready (they / we)
לשחות|v|to swim
קל|a|easy / light
מספיק|d|enough
תעשה|v|you will do / do!
תעשי|v|you will do (woman)
עשיתי|v|I did
שני|t|two / second
שתי|t|two (women’s words)
חולה|a|sick
כמו|r|like / as
שלוש|t|three
שלושה|t|three
לתת|v|to give
טובה|a|good (woman) / a favour
מהר|d|fast / quickly
ספר|n|book
לצאת|v|to go out / to leave
רצה|v|wanted
מסוכן|a|dangerous
מרגיש|v|feel(s) (man)
מרגישה|v|feel(s) (woman)
יודעים|v|know (they / we)
אוהבים|v|love / like (they / we)
מתכוון|v|mean(s) / intend(s)
מתכוונת|v|mean(s) (woman)
מתכוונים|v|mean (they / we)
אינו|x|he is not
אינה|x|she is not
איני|x|I am not
אינך|x|you are not
איננו|x|he is not / we are not
איננה|x|she is not
בן|n|son / boy (age: בן 10)
בת|n|daughter / girl (age: בת 10)
מקווה|v|hope(s)
אנשים|n|people
הגיע|v|arrived / came
הגיעה|v|arrived (she)
הגיעו|v|arrived (they)
תגיד|v|tell! / say!
תגידי|v|tell! (to a woman)
עבודה|n|work / job
אז|d|so / then
להישאר|v|to stay
שמח|a|happy / glad
שמחה|a|happy (woman) / joy
מאמין|v|believe(s)
מאמינה|v|believe(s) (woman)
יקרה|a|expensive / dear / will happen
יקר|a|expensive / dear
היו|v|were / there were
נראית|v|look(s) / seem(s) (woman)
בוקר|n|morning
שנים|n|years
נמצא|v|is found / is (located)
נמצאת|v|is (located) (woman)
לעבוד|v|to work
בעיה|n|problem
היטב|d|well
זו|p|this (woman’s word)
לקנות|v|to buy
לקרוא|v|to read / to call
עסוק|a|busy
עסוקה|a|busy (woman)
מעולם|d|never (ever)
יכולתי|v|I could
עומד|v|stand(s) / is about to
זוכר|v|remember(s)
זוכרת|v|remember(s) (woman)
עזרה|n|help
עליו|p|on him / about him
עליה|p|on her / about her
עלי|p|on me / about me
עליי|p|on me / about me
עלינו|p|on us / about us
עליכם|p|on you all
מוזר|a|strange
שמעתי|v|I heard
ישן|v|sleep(s) / old
קר|a|cold
יבוא|v|will come
אחרי|r|after
רואה|v|see(s)
רואים|v|see (they / we)
עושים|v|do / make (they / we)
כוס|n|glass / cup
אנא|x|please
אי|x|un- / not (אי אפשר: impossible)
רבים|a|many
רבה|a|much / great (תודה רבה: thanks a lot)
רב|a|much / great
גר|v|live(s) (man)
גרה|v|live(s) (woman)
ידעתי|v|I knew
רציתי|v|I wanted
לשאול|v|to ask
שלג|n|snow
איתו|p|with him
אתו|p|with him
איתה|p|with her
איתי|p|with me
אתי|p|with me
איתנו|p|with us
איתכם|p|with you all
לעולם|d|ever / never (לעולם לא)
במשך|r|during / for
חברים|n|friends
חבר|n|friend
מאוחר|d|late
חשוב|a|important
חשובה|a|important (woman)
משחק|n|game / play(s)
לענות|v|to answer
בשבילך|p|for you
בשבילי|p|for me
בשביל|r|for
נלך|v|let’s go / we will go
לאן|d|where to
דברים|n|things
היינו|v|we were
אמור|a|supposed to
אמורים|a|supposed to (they / we)
אפילו|d|even
לעתים|d|at times (לעתים קרובות: often)
לעיתים|d|at times
מאשר|r|than
כי|c|because / that
גרוע|a|bad / worse
תביא|v|bring!
חן|n|grace / charm (תודה: thanks)
חדש|a|new
חדשה|a|new (woman)
לשחק|v|to play
נשמע|v|sound(s)
נהיה|v|became / we will be
מדברת|v|speak(s) (woman)
מדבר|v|speak(s) (man)
כלום|p|nothing
ירד|v|went down / fell (rain)
מדוע|d|why
למה|d|why
יוצא|v|go(es) out
אפשרי|a|possible
צודק|a|right (man)
צודקת|a|right (woman)
שעות|n|hours
שעה|n|hour
פגשתי|v|I met
מורה|n|teacher
הר|n|mountain
דרך|n|way / road / through
הנה|x|here is / here
לומד|v|learn(s) / study(ies)
לומדת|v|learn(s) (woman)
לומדים|v|learn (they / we)
אבי|n|my father
אמי|n|my mother
אחי|n|my brother
אחותי|n|my sister
עשית|v|you did
לקרות|v|to happen
קרא|v|read / called
מזג|n|(מזג אוויר: weather)
נוכל|v|we can / we will be able
קורא|v|read(s) / call(s)
ספרים|n|books
ראשון|a|first
לגמרי|d|completely
אעשה|v|I will do
לנהוג|v|to drive
סוכר|n|sugar
לקבל|v|to get / to receive
תפסיק|v|stop!
מצטער|a|sorry (man)
מצטערת|a|sorry (woman)
לטפל|v|to take care of
קניתי|v|I bought
אסור|a|not allowed / forbidden
תוהה|v|wonder(s)
לבשל|v|to cook
יורד|v|go(es) down / fall(s)
חזק|a|strong
יצא|v|went out
עשוי|a|likely to / made of
לישון|v|to sleep
עלול|a|might / likely to
קטן|a|small
עבר|v|passed / the past
כה|d|so
ביקש|v|asked (for)
אהיה|v|I will be
עייף|a|tired
עייפה|a|tired (woman)
ניסיתי|v|I tried
לנצח|v|to win / forever
אחת|t|one
עבור|r|for
לחיות|v|to live
לנסוע|v|to travel / to go (by car, bus)
עשרה|t|ten
עשר|t|ten
לנסות|v|to try
כיף|n|fun
בלתי|x|un- / not
רגיל|a|usual / used to
שמור|a|kept / saved
מותר|a|allowed
כועס|a|angry
שנית|d|again / secondly
ערב|n|evening
חסר|a|missing / lacking
ידע|v|knew / knowledge
ראה|v|saw
חם|a|hot / warm
מושג|n|idea / clue
חי|v|live(s) / alive
תרצה|v|you will want / would you like
נאה|a|handsome / nice
גולף|n|golf
דיבר|v|spoke
קיבלתי|v|I got
מוצא|v|find(s)
מוצאת|v|find(s) (woman)
לבקר|v|to visit
מבינה|v|understand(s) (woman)
מבין|v|understand(s)
מבינים|v|understand (they / we)
הלוואי|x|I wish / if only
ראית|v|you saw
סליחה|x|sorry / excuse me
רכב|n|car / vehicle
נתן|v|gave
נתנה|v|gave (she)
נתתי|v|I gave
נתנו|v|gave (they) / we gave
מתנה|n|present / gift
מתנות|n|presents
ימים|n|days
רעיון|n|idea
תודה|x|thank you
קרובות|a|close (לעתים קרובות: often)
עצמי|p|myself
טועה|a|wrong / mistaken
ננסה|v|let’s try / we will try
לוקח|v|take(s)
מאושרת|a|happy (woman)
מאושר|a|happy
מאושרים|a|happy (they / we)
כמיטב|r|as best as (כמיטב יכולתי)
לשכוח|v|to forget
רע|a|bad
סוף|n|end
התחיל|v|started
אלי|p|to me
אליי|p|to me
אליך|p|to you
אלייך|p|to you (woman)
אליו|p|to him
אליה|p|to her
אליהם|p|to them
שונה|a|different
אכל|v|ate
מסכים|v|agree(s)
מסכימה|v|agree(s) (woman)
מסכימים|v|agree (they / we)
צעיר|a|young
צעירה|a|young (woman)
צעירים|a|young (they)
עשיר|a|rich
עשירה|a|rich (woman)
הכול|p|everything
הכל|p|everything
המון|d|lots / many
בני|n|sons of / my son
חוף|n|beach / shore
דומה|a|similar / alike
שנה|n|year
מצא|v|found
טניס|n|tennis
לבקש|v|to ask (for)
קודם|d|before / first
מן|r|from
לשכנע|v|to persuade
דקות|n|minutes
דקה|n|minute
לשתות|v|to drink
סתם|d|just / for no reason
מניח|v|suppose(s) / put(s)
מניחה|v|suppose(s) (woman)
אמת|n|truth
אך|c|but / only
למרות|r|despite / although
שאלות|n|questions
קרוב|a|near / close
תינוק|n|baby
רוח|n|wind / spirit
נראים|v|look / seem (they)
מילה|n|word
אוטובוס|n|bus
תתן|v|give! / you will give
שניה|n|second / a moment
שנייה|n|second / a moment
בין|r|between / among
כולנו|p|all of us
שלום|x|hello / peace / goodbye
טעות|n|mistake
טעויות|n|mistakes
אמרת|v|you said
זהיר|a|careful
כלל|n|rule (בכלל: at all)
לפגוש|v|to meet
להשתמש|v|to use
מכונית|n|car
קח|v|take!
לשלם|v|to pay
משוכנע|a|convinced
משוכנעת|a|convinced (woman)
שכחתי|v|I forgot
שותה|v|drink(s)
לרדת|v|to go down / to get off
כאב|n|pain / hurt
שבוע|n|week
חיי|n|life of / my life
ראש|n|head
חושבים|v|think (they / we)
אמרו|v|said (they)
מחפש|v|look(s) for
כדאי|a|worth it / should
קראתי|v|I read
אכלתי|v|I ate
גרם|v|caused / gram
תקווה|n|hope
שוקולד|n|chocolate
תשכח|v|you will forget / forget
תשכחי|v|forget (woman)
כואב|v|hurt(s)
תבוא|v|you will come / come
אוכלת|v|eat(s) (woman)
אלך|v|I will go
מסובך|a|complicated
צבע|n|colour
עשינו|v|we did
עשו|v|did (they)
היי|x|hi
פנאי|n|free time
הייתם|v|you (all) were
בוכה|v|cry(ies)
נהר|n|river
תדבר|v|speak! / you will speak
קיבלת|v|you got
מאוכזב|a|disappointed
מאוכזבת|a|disappointed (woman)
אלה|p|these
אלו|p|these
גורם|v|cause(s)
הצלחתי|v|I managed
נוספת|a|another / extra
נוסף|a|another / extra
לנגן|v|to play (music)
סיכוי|n|chance
כתבתי|v|I wrote
שיניים|n|teeth
צר|a|narrow / sorry (צר לי)
להראות|v|to show
לבצע|v|to carry out
לסיים|v|to finish
טלוויזיה|n|television
חשק|n|desire / feel like
זקוק|a|in need of
זקוקה|a|in need of (woman)
זקוקים|a|in need of (they / we)
מזל|n|luck
כובע|n|hat
בהחלט|d|definitely
רופא|n|doctor
כתב|v|wrote
מצאתי|v|I found
זהו|p|this is / that’s it
זוהי|p|this is
שייך|a|belongs
חג|n|holiday
נא|x|please
מגיע|v|arrive(s) / deserve(s)
מגיעה|v|arrive(s) (woman)
קנה|v|bought
גבוה|a|tall / high
נעשה|v|became / we will do
יגיע|v|will arrive
ספק|n|doubt
שפות|n|languages
שפה|n|language
סוג|n|kind / type
אלא|c|but rather / except
נהנה|v|enjoy(s)
הלכתי|v|I went
דובר|v|speak(s) (a language)
דוברת|v|speak(s) (woman)
מוזיקה|n|music
רעב|a|hungry
רעבה|a|hungry (woman)
אוויר|n|air
להיכנס|v|to enter / to come in
להכנס|v|to enter / to come in
שומע|v|hear(s)
הלכה|v|went (she)
חיה|n|animal / live(s) (woman)
התכוונתי|v|I meant
תלך|v|go! / you will go
לטייל|v|to travel / to go for a walk
חצי|n|half
מצחיק|a|funny
כולכם|p|all of you
לנקות|v|to clean
סיפרתי|v|I told
איבוד|n|(ללכת לאיבוד: to get lost)
בי|p|in me / at me
לב|n|heart
רושם|n|impression
נוסע|v|travel(s) / passenger
רבה|a|much
ייתכן|a|possible / maybe
יתכן|a|possible / maybe
חופש|n|holiday / freedom
לטפס|v|to climb
פתאום|d|suddenly
שמו|n|his name / they put
אהבתי|v|I loved / I liked
אופן|n|way (בשום אופן: no way)
רגל|n|foot / leg
לבלות|v|to spend time
נשארתי|v|I stayed
מרשים|a|impressive
קראת|v|you read
מועיל|a|useful
ניסה|v|tried
נשאר|v|stayed / left over
יחד|d|together
לדאוג|v|to worry / to take care
אמש|d|last night
לפתע|d|suddenly
ברור|a|clear
נכנס|v|came in / went in
לאט|d|slowly
טובים|a|good (they)
טובות|a|good (women)
עצמו|p|himself
עצמך|p|yourself
בטח|d|sure / of course
חיים|n|life
נורא|a|terrible / terribly
בגלל|r|because of
בה|p|in her / in it
בו|p|in him / in it
בך|p|in you
ניתן|v|it is possible / was given
סביבה|n|area / surroundings
קשר|n|contact / connection
נותן|v|give(s)
תזהר|v|be careful!
מוכר|a|familiar / seller
כרטיס|n|ticket / card
ציפור|n|bird
ציפורים|n|birds
נהדר|a|great / wonderful
פנימה|d|inside (into)
סופר|n|writer / supermarket
זקן|a|old / old man
תנסה|v|try!
קן|n|nest
תשובה|n|answer
דגים|n|fish
דג|n|fish
עבורי|p|for me
עבורך|p|for you
תמונות|n|pictures
תמונה|n|picture
תנו|v|give! (to all)
משפחה|n|family
כלבים|n|dogs
צופה|v|watch(es)
עוגה|n|cake
אשם|a|guilty
מגוחך|a|ridiculous
תפוחים|n|apples
תפוח|n|apple
סיפור|n|story
מודע|a|aware
נכשל|v|failed
מחשב|n|computer
כדורגל|n|football
נוכח|a|present / there
אוסטרליה|n|Australia
בגדים|n|clothes
תלוי|a|depends / hanging
ברירה|n|choice
נגמר|v|ran out / ended
להיפגש|v|to meet up
להתרכז|v|to concentrate
מוטב|a|better
לשקר|v|to lie
בחינה|n|exam
יצאתי|v|I went out
מטריד|a|bothering / worrying
משחקים|v|play (they) / games
אכן|d|indeed
קיים|a|exists
לצלם|v|to photograph
משעמם|a|boring
אמריקה|n|America
טיול|n|trip / walk
נוח|a|comfortable
חזר|v|came back
למד|v|learned / studied
תראה|v|look! / you will see
קונה|v|buy(s)
תאונה|n|accident
תאונת|n|accident of
מחיר|n|price
תור|n|queue / turn
אגיד|v|I will say
תוך|r|within
הפסקה|n|break
אח|n|brother
אחות|n|sister
שיר|n|song
אנסה|v|I will try
מעוניין|a|interested
מעוניינת|a|interested (woman)
תאטרון|n|theatre
לפגוע|v|to hurt
דעה|n|opinion
דעתך|n|your opinion
שעברה|a|last (that passed)
פעמיים|d|twice
אחרון|a|last
אחרונה|a|last (woman)
התנגדות|n|objection
סטודנטים|n|students
סטודנט|n|student
הולדת|n|birth (יום הולדת: birthday)
כיתה|n|class / classroom
לצפות|v|to watch / to expect
מבשלת|v|cook(s) (woman)
מבשל|v|cook(s)
תעזוב|v|leave!
גמלאות|n|retirement
אישי|a|personal
להתחבא|v|to hide
צחקו|v|laughed (they)
מדהים|a|amazing
מצחצח|v|brush(es) (teeth)
להטריד|v|to bother
עבדה|v|worked (she)
עבדתי|v|I worked
עוזבת|v|leave(s) (woman)
יכולת|n|ability / you could
אביך|n|your father
אביו|n|his father
אשאר|v|I will stay
בנים|n|sons / boys
זהירים|a|careful (they)
לכתוב|v|to write
מאחורי|r|behind
למטה|d|down / downstairs
למעלה|d|up / upstairs
פחות|d|less
סבור|a|of the opinion / think
סבורה|a|think (woman)
תה|n|tea
יחידי|a|only (one)
חש|v|feel(s)
חשתי|v|I felt
שווה|a|worth / equal
עולם|n|world
חולים|a|sick (they) (בית חולים: hospital)
לגבי|r|about / regarding
סיפר|v|told
פעמים|n|times
קיבל|v|got / received
אמרה|v|said (she)
אמרתי|v|I said
בקושי|d|hardly
נהג|n|driver / used to
נהגתי|v|I used to
נוהג|v|drive(s)
לילה|n|night
חמש|t|five
חמישה|t|five
שש|t|six
שבע|t|seven
שמונה|t|eight
ארבע|t|four
ארבעה|t|four
שלושים|t|thirty
ארבעים|t|forty
שלח|v|sent
לרוץ|v|to run
צורך|n|need
ארוך|a|long
ארוכה|a|long (woman)
הפסיק|v|stopped
לבכות|v|to cry
שקט|a|quiet
נכונה|a|right / true (woman)
מקבל|v|get(s) / receive(s)
קוראים|v|read (they) / is called
איבדתי|v|I lost
איבד|v|lost
מחבב|v|like(s)
נדבר|v|let’s talk / we will talk
מופתע|a|surprised
לשנות|v|to change
נתחיל|v|let’s start
להשאיר|v|to leave (something)
מילון|n|dictionary
עומדים|v|stand / are about to (they)
שמעת|v|you heard
מלח|n|salt
חלום|n|dream
עצבני|a|nervous / annoyed
צהריים|n|noon / afternoon
צהרים|n|noon / afternoon
מובן|a|understood (כמובן: of course)
סוד|n|secret
רשאי|a|allowed
רומנים|n|novels
רומן|n|novel / love affair
בריא|a|healthy
סרט|n|film
סרטים|n|films
לפעול|v|to act
החלטתי|v|I decided
החליט|v|decided
לרכוש|v|to buy / to acquire
יוצאים|v|go out (they / we)
תסתכל|v|look!
סבלנות|n|patience
תשאיר|v|leave!
שונים|a|different (they)
אשמח|v|I’d be glad
מתמטיקה|n|maths
סיפרת|v|you told
הזדמנות|n|chance / opportunity
שמך|n|your name
אהבה|n|love
חתולים|n|cats
חתול|n|cat
עזר|v|helped
עזרתי|v|I helped
פרחים|n|flowers
תפוזים|n|oranges
בוסטון|n|Boston
אהוב|a|favourite / beloved
גלידה|n|ice cream
לגור|v|to live (somewhere)
עובר|v|pass(es)
פתוח|a|open
פתוחה|a|open (woman)
לוודא|v|to make sure
לוותר|v|to give up
גינה|n|garden
בינינו|p|between us
תדאג|v|worry
סיבה|n|reason
יצליח|v|will succeed
שגיאה|n|mistake
ראשונה|a|first (woman)
עולה|v|go(es) up / cost(s)
אושר|n|happiness
סיימתי|v|I finished
מתחרט|v|regret(s)
לקחתי|v|I took
ביקשתי|v|I asked
לפתור|v|to solve
מונית|n|taxi
שוחה|v|swim(s)
חלקית|d|partly
להוסיף|v|to add
סכנה|n|danger
כוונה|n|intention
אדום|a|red
לשלוח|v|to send
להשלים|v|to complete
כאשר|c|when
רגילה|a|usual / used to (woman)
מוכרח|a|must
דוד|n|uncle
סופו|n|its end (בסופו של דבר: in the end)
דרכים|n|ways / roads
צוחק|v|laugh(s)
תמשיך|v|go on!
ביקרתי|v|I visited
אקח|v|I will take
עזבו|v|left (they)
עזב|v|left
ניפגש|v|we will meet
משתנה|v|change(s)
חיפשתי|v|I looked for
מתרחש|v|is happening
תקין|a|in order / OK
מקום|n|place
מסתתר|v|hide(s)
עצור|v|stop!
אשמה|n|guilt / guilty (woman)
הגון|a|fair / decent
מפתחות|n|keys
מפתח|n|key
דירה|n|flat / apartment
רדיו|n|radio
נמשך|v|lasted / goes on
נחוץ|a|needed
פנים|n|face / inside
תעופה|n|flight (שדה תעופה: airport)
שימושי|a|useful
פשוטה|a|simple (woman)
ידעו|v|knew (they)
נותנים|v|give (they)
לשקול|v|to consider
פסנתר|n|piano
ליל|n|night of
קדושים|n|saints
טוקיו|n|Tokyo
אחיך|n|your brother
כתבה|n|article / wrote (she)
נשך|v|bit
נסיעה|n|trip / ride
בלעדיך|p|without you
בחינם|d|for free
חל|v|applies / falls on
נפגשנו|v|we met
שיעור|n|lesson
לדמיין|v|to imagine
תרשה|v|allow
חיות|n|animals
לבטא|v|to pronounce
לחלוטין|d|completely
בעיות|n|problems
רגע|n|moment
פתח|v|opened
חלון|n|window
חלונות|n|windows
חום|n|heat / fever / brown
חלב|n|milk
סביר|a|reasonable / likely
הצליח|v|managed / succeeded
הצליחה|v|managed (she)
עשתה|v|did (she)
פי|n|mouth of / times (פי שניים: twice as)
ביצים|n|eggs
נגד|r|against
מתחיל|v|start(s)
מתחילים|v|start (they / we)
נחמד|a|nice
אופניים|n|bicycle
עוזר|v|help(s)
כותב|v|write(s)
ישר|d|straight
ריק|a|empty
ריקה|a|empty (woman)
נעים|a|pleasant (נעים מאוד: nice to meet you)
הוגן|a|fair
יעזור|v|will help
הלכנו|v|we went
שחקן|n|player / actor
הודעה|n|message
מכירים|v|know (they / we)
חזרה|n|back / return
סוס|n|horse
נפלא|a|wonderful
אורז|n|rice
חזקה|a|strong (woman)
תכופות|d|often
משקר|v|lie(s)
חודש|n|month
עצם|n|bone (בעצם: actually)
מנגן|v|play(s) (music)
מנגנת|v|play(s) (music) (woman)
עברו|v|passed (they)
קדימה|d|forward / come on
טבע|n|nature
לדוג|v|to fish
אישה|n|woman / wife
אשה|n|woman / wife
תחזור|v|come back!
נראו|v|looked (they)
אצטרך|v|I will need
חף|a|free of (חף מפשע: innocent)
פשע|n|crime
עמוק|a|deep
עסוקים|a|busy (they)
שיחק|v|played
כדורסל|n|basketball
הלוואה|n|loan
ירוק|a|green
מסתבר|v|it turns out
חסרי|a|lacking
מעצבן|a|annoying
תישאר|v|stay!
נותר|v|is left
נבון|a|wise
לזוז|v|to move
תקשיב|v|listen!
בקלות|d|easily
נשים|n|women
חלק|n|part
עניין|n|matter / interest
סובל|v|suffer(s)
אמון|n|trust
להזהר|v|to be careful
רחוק|a|far
תחת|r|under
רחוב|n|street
מבקש|v|ask(s) (for)
הבנתי|v|I understood
מעדיפה|v|prefer(s) (woman)
מעדיף|v|prefer(s)
יוכל|v|will be able
משרד|n|office
להתעלם|v|to ignore
כיצד|d|how
ערך|n|value
נקווה|v|let’s hope
דיברתי|v|I spoke
ידעת|v|you knew
משמעות|n|meaning
נעדר|a|missing / absent
חבל|n|a pity / rope
מזון|n|food
מטבח|n|kitchen
ציפיתי|v|I expected
למנוע|v|to prevent
יכולנו|v|we could
כפר|n|village
גילה|v|found out
מאמן|n|coach
תהיי|v|be! (woman)
הבדל|n|difference
לאחרונה|d|lately
כלים|n|dishes / tools
הכין|v|prepared
רצו|v|wanted (they) / ran
סבא|n|grandpa
סבתא|n|grandma
נהיגה|n|driving
חביב|a|kind / nice
תשאל|v|ask!
לסבול|v|to bear / to suffer
יעשה|v|will do
הרים|n|mountains
עתה|d|now
מעודי|d|ever (in my life)
שפת|n|language of / shore of
שומר|v|keep(s) / guard
אמיתי|a|real
הודה|v|admitted / thanked
קרב|n|battle (בקרב: among)
לאסוף|v|to collect / to pick up
להתנצל|v|to apologise
יקח|v|will take
גאה|a|proud
להודות|v|to thank / to admit
יפן|n|Japan
כדור|n|ball
קטנה|a|small (woman)
היות|v|being (היות ש: since)
לחפש|v|to look for
חושש|v|fear(s) / worry
חוששת|v|fear(s) (woman)
סופסוף|d|finally
מאמר|n|article
אדאג|v|I will take care
הבט|v|look!
להסתדר|v|to manage / to get along
הגעת|v|you arrived
הגעתי|v|I arrived
מתגעגע|v|miss(es)
קניות|n|shopping
זול|a|cheap
שינוי|n|change
תמצא|v|you will find
תקנה|v|buy!
אבוא|v|I will come
למדת|v|you learned
ראו|v|saw (they)
לסלוח|v|to forgive
אזל|v|ran out
להציע|v|to offer
קרובים|a|close / relatives
בדיחה|n|joke
הצלחת|v|you managed
כחול|a|blue
כולו|p|all of it
המשיכו|v|went on (they)
אוניברסיטה|n|university
תפקיד|n|role / job
תחרותי|a|competitive
מבוגרת|a|older / adult (woman)
מבוגר|a|older / adult
מפריע|v|bother(s)
עוגיות|n|cookies
חמים|a|warm
אורחים|n|guests
כמוהו|p|like him
כמוה|p|like her
כמוך|p|like you
מצאו|v|found (they)
מפתיע|a|surprising
מבחן|n|test
האמנתי|v|I believed
מרחק|n|distance
התרחש|v|happened
שכב|v|lay down
טרמפ|n|lift / hitchhike
להשתנות|v|to change
נהניתי|v|I enjoyed
יצטרך|v|will need
אגיע|v|I will arrive
עלה|v|went up / cost
קמתי|v|I got up
להפריע|v|to disturb
הצלחה|n|success
אהבת|v|you loved
שלישי|a|third / Tuesday
תפתח|v|open!
בטן|n|belly
בודדה|a|lonely (woman)
בודד|a|lonely
טועים|a|wrong (they)
כינור|n|violin
סוודר|n|sweater
חורף|n|winter
קיץ|n|summer
עשויים|a|likely to (they)
שולט|v|control(s) / is fluent in
תפנה|v|turn!
להועיל|v|to help / be useful
תחילה|d|at first
עיניו|n|his eyes
עיניי|n|my eyes
עיניך|n|your eyes
עיני|n|eyes of / my eyes
נכחו|v|were present (they)
איומה|a|awful (woman)
איום|a|awful
תכנית|n|plan / programme
תוכנית|n|plan / programme
פחדן|n|coward
תחתית|n|bottom
רעים|a|bad (they)
קורים|v|happen (they)
נוגע|v|touch(es)
מודה|v|admit(s) / thankful
משחקת|v|play(s) (woman)
זרה|a|foreign / strange (woman)
זר|a|foreign / stranger
הפתעה|n|surprise
לארגן|v|to organise
משפחתי|a|family / my family
ייקח|v|will take
השתנה|v|changed
דיברה|v|spoke (she)
מזכיר|v|remind(s) / secretary
רכבת|n|train
תשים|v|put!
שטויות|n|nonsense
דרכון|n|passport
להוכיח|v|to prove
תאחר|v|be late
הכנת|v|you prepared
גרמו|v|caused (they)
יורק|n|York (ניו יורק)
גמרת|v|you finished
עני|a|poor
אשאל|v|I will ask
חוש|n|sense
פסגת|n|top of
חדר|n|room
לובש|v|wear(s)
קולנוע|n|cinema
יעצה|v|advised (she)
תנסו|v|try! (all)
תאהב|v|you will love
יפגע|v|will hurt
השארתי|v|I left (something)
יכלה|v|could (she)
תודיע|v|let know
צרפתי|a|French
עשיתם|v|you (all) did
שתיים|t|two
שתים|t|two
הצלחנו|v|we managed
לתאר|v|to describe
חיפוש|n|search
אשכח|v|I will forget
אקנה|v|I will buy
מול|r|opposite / facing
תחנה|n|station / stop
תומך|v|support(s)
שואלת|v|ask(s) (woman)
שואל|v|ask(s)
לנעול|v|to lock
לימוד|n|study
למען|r|for the sake of
שמש|n|sun
תניח|v|put! / suppose
עניתי|v|I answered
בר|n|bar
מסיבה|n|party
מסיבת|n|party of
עץ|n|tree / wood
עצים|n|trees
רוב|n|most
פועל|v|work(s) / worker / verb
אוכלים|v|eat (they / we)
עמד|v|stood
עדיף|a|better / preferable
מצליח|v|succeed(s)
זוג|n|couple / pair
ענה|v|answered
חדשות|n|news
הלכו|v|went (they)
מצב|n|situation / state
ראוי|a|worthy / proper
תכף|d|soon / in a moment
נייר|n|paper
גבר|n|man
תרופה|n|medicine
כבד|a|heavy / liver
עניינים|n|matters
אחראי|a|responsible
הגיוני|a|logical
עורך|v|edit(s) / hold(s) (a party)
שרה|v|sing(s) (woman) / Sarah
מבטיח|v|promise(s)
אדיב|a|polite / kind
התקשר|v|called (phoned)
תתחיל|v|start!
צדק|n|justice / was right
טעים|a|tasty
להתפטר|v|to resign
נצא|v|let’s go out
טעם|n|taste
רבות|a|many (women’s words)
שלושים|t|thirty
אהב|v|loved / liked
להתמודד|v|to cope
הביט|v|looked
מלון|n|hotel
שניהם|p|both of them
אראה|v|I will see / I will show
מצוין|a|excellent
שיער|n|hair
קול|n|voice / sound
חוזר|v|come(s) back
ידוע|a|known
קנתה|v|bought (she)
רעש|n|noise
אפשרות|n|possibility
קרתה|v|happened
ישנה|v|there is / sleep(s) (woman) / old
מזוודה|n|suitcase
הסכים|v|agreed
שעון|n|clock / watch
היסטוריה|n|history
פתרון|n|solution
גיטרה|n|guitar
נולד|v|was born
נולדתי|v|I was born
שכח|v|forgot
חשבון|n|bill / account
סך|n|sum (בסך הכל: all in all)
אספרנטו|n|Esperanto
אספר|v|I will tell
גשר|n|bridge
עדין|a|gentle / delicate
פארק|n|park
תרצי|v|you will want (woman)
להקשיב|v|to listen
ישנתי|v|I slept
סקי|n|skiing
מוכרת|a|familiar / seller (woman)
טטואבה|n|Tatoeba
לקפוץ|v|to jump
דואג|v|worry(ies) / take(s) care
הוריו|n|his parents
הורים|n|parents
גדל|v|grew up
נראתה|v|looked (she)
מעורב|a|involved / mixed
היכן|d|where
המשיך|v|went on
רם|a|loud / high
לגרום|v|to cause
קצר|a|short
שכונה|n|neighbourhood
מיוחד|a|special
פנוי|a|free / available
תפס|v|caught
יחזור|v|will come back
ירקות|n|vegetables
תלמידים|n|students
ידידים|n|friends
ידיד|n|friend
חוץ|n|outside (חוץ מ: except)
מרבה|a|(למרבה המזל: luckily)
מים|n|water
לחם|n|bread
כלב|n|dog
עיר|n|city
ארץ|n|country / land
ישראל|n|Israel
ירושלים|n|Jerusalem
תל|n|hill (תל אביב: Tel Aviv)
אביב|n|spring
אוכל|v|eat(s) / food
הרבה|d|a lot / many
היום|d|today
לפעמים|d|sometimes
ביחד|d|together
אחרי|r|after
לפני|r|before / ago
ליד|r|next to
אצל|r|at (someone’s place)
בלי|r|without
מתחת|r|under
אחד|t|one
שתים|t|two
כמה|d|how much / a few
הזה|p|this (after a noun)
הזאת|p|this (after a noun)
הזו|p|this (after a noun)
ההוא|p|that (after a noun)
ההיא|p|that (after a noun)
האלה|p|these (after a noun)
כבר|d|already
אבל|c|but
ש|c|that / who
גברת|n|lady / Mrs
אדון|n|sir / Mr
מר|n|Mr / bitter`;
{ const T = { n: 'noun', v: 'verb', a: 'adj', d: 'adv', p: 'pron', t: 'det', r: 'prep', c: 'conj', x: 'part' };
  const m = new Map(); for (const line of RS_DICT_SRC.he.split('\n')) { const [w, t, g] = line.split('|'); if (w && t && !m.has(w.trim())) m.set(w.trim(), [T[t.trim()] || t.trim(), (g || '').trim()]); } RS_DICT.he = m; }
