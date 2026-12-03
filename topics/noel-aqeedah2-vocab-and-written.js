/* IOU Aqeedah 2 (IAQD 102) — Arabic ↔ English Technical Glossary (45 Terms),
   Write-Out Vocab Drill (20 Type-In Qs), and AI-Graded Written Exam Practice (15 Essay Qs). */
(() => {
  'use strict';

  const BASE = 'noel/aqeedah-2/midterm';

  /* =========================================================================
     1. VOCAB GLOSSARY (45 TERMS) + WRITE-OUT SPELLING & DEFINITION DRILL (20 Qs)
     ========================================================================= */
  cur.ex(`${BASE}/vocab-glossary-and-test`, {
    title: '★ Vocab Glossary & Write-Out Test (Arabic ↔ English · 45 Terms)',
    k: 'Subject Vocab · Type-In Quiz',
    blurb: 'Searchable Arabic ↔ English glossary of every technical term in IAQD 102, plus an interactive write-out spelling & definition test.',
    intro: 'Master every Arabic technical term in IAQD 102 (Lumʿat al-Iʿtiqād / Radiance of Faith & Qadar Q139/152/155) before the exam. Browse or filter the 45-term glossary below, then test your active recall without multiple-choice hints in the 20-question Write-Out Vocab Drill.',
    visual: {
      kind: 'vocab',
      id: 'iaqd102_vocab',
      title: 'IAQD 102 Technical Glossary (45 Essential Terms)',
      items: [
        {
          ar: 'العقيدة',
          tr: 'ʿAqīdah',
          en: 'Creed; firmly knotted articles of faith held in the heart without doubt',
          scope: 'Midterm',
          note: 'From the root ʿ-q-d (to tie firmly). Taught in IAQD 102 via Ibn Qudāmah’s Lumʿat al-Iʿtiqād.'
        },
        {
          ar: 'توحيد الأسماء والصفات',
          tr: 'Tawḥīd al-Asmāʾ waṣ-Ṣifāt',
          en: 'Oneness of Allah in His Beautiful Names and Transcendent Attributes',
          scope: 'Midterm',
          note: 'Affirming all Names & Attributes proven in Qurʾān & authentic Sunnah without taḥrīf, taʿṭīl, takyīf, or tamthīl.'
        },
        {
          ar: 'التوقيفي',
          tr: 'Tawqīfī',
          en: 'Bounded strictly by revelation (Qurʾān & Sunnah); cannot be invented by reason',
          scope: 'Midterm',
          note: 'Names & Attributes cannot be derived by ʿaql (human intellect); naming Allah otherwise speaks without knowledge (Q. 7:33).'
        },
        {
          ar: 'الأسماء الحسنى',
          tr: 'al-Asmāʾ al-Ḥusnā',
          en: 'Allah’s Most Beautiful Names, free of any deficiency in wording, meaning, or effect',
          scope: 'Midterm',
          note: 'Infinite (not capped at 99); every transitive name refers to Dhāt (Essence), Ṣifah (Attribute), and Athar (Effect).'
        },
        {
          ar: 'الصفات الذاتية',
          tr: 'Ṣifāt Dhātiyyah',
          en: 'Essential / Personal Attributes eternally inseparable from Allah’s Essence',
          scope: 'Midterm',
          note: 'Examples: Life, Knowledge, Power, Hearing, Sight, Face, Two Hands, Self (Nafs).'
        },
        {
          ar: 'الصفات الفعلية',
          tr: 'Ṣifāt Fiʿliyyah',
          en: 'Active / Consequential Attributes tied to Allah’s Will (Mashīʾah) and choice',
          scope: 'Midterm',
          note: 'Examples: Istiwāʾ, Descent (Nuzūl), Coming on Judgment Day, Pleasure, Love, Anger, Laughter, Amazement.'
        },
        {
          ar: 'الصفات الثبوتية',
          tr: 'Ṣifāt Thubūtiyyah',
          en: 'Affirmative Attributes that Allah explicitly affirmed for Himself in revelation',
          scope: 'Midterm',
          note: 'Must be affirmed literally in a manner befitting Allah’s majesty (e.g., Life, Knowledge, Hearing, Mercy).'
        },
        {
          ar: 'الصفات السلبية',
          tr: 'Ṣifāt Salbiyyah',
          en: 'Negative Attributes that Allah negated from Himself to establish pure perfection',
          scope: 'Midterm',
          note: 'Denying oppression, sleep, fatigue, or likeness (Q. 42:11) simultaneously affirms the perfection of their opposites.'
        },
        {
          ar: 'التحريف',
          tr: 'Taḥrīf',
          en: 'Distortion of revealed wording or twisting a text away from its obvious meaning without proof',
          scope: 'Midterm',
          note: 'Example: twisting Allah’s “Two Hands” (Q. 5:64) to mean “power” (qudrah) or “favor” (niʿmah).'
        },
        {
          ar: 'التعطيل',
          tr: 'Taʿṭīl',
          en: 'Denial or stripping Allah of His Names and Attributes (partially or completely)',
          scope: 'Midterm',
          note: 'Practiced by the Jahmites and Muʿtazilites (al-Muʿaṭṭilah) under the pretext of avoiding anthropomorphism.'
        },
        {
          ar: 'التكييف',
          tr: 'Takyīf',
          en: 'Asking “how?” or mentally imagining a specific modality/structure for Allah’s Attributes',
          scope: 'Midterm',
          note: 'Forbidden because human imagination is bound by sensory experience of created matter; kayfiyyah belongs to Allah alone.'
        },
        {
          ar: 'التمثيل',
          tr: 'Tamthīl',
          en: 'Likening or comparing Allah’s Attributes directly to those of His creation',
          scope: 'Midterm',
          note: 'Explicitly refuted by Q. 42:11 (“Nothing is similar to Him, and He is the All-Hearing, the All-Seeing”).'
        },
        {
          ar: 'التأويل',
          tr: 'Taʾwīl',
          en: 'Diverting a text from its apparent meaning, or the ultimate reality (ḥaqīqah) of an event',
          scope: 'Midterm',
          note: 'Three rules: (1) implying deficiency = kufr; (2) based on desires with Arabic basis = sin; (3) ultimate reality known to Allah (Q. 3:7).'
        },
        {
          ar: 'الظاهر',
          tr: 'Ẓāhir',
          en: 'The obvious, plain Arabic linguistic meaning of a revealed text',
          scope: 'Midterm',
          note: 'Ibn al-ʿUthaymīn’s Rule 1: keep texts on their ẓāhir meaning because the Qurʾān was revealed in clear Arabic.'
        },
        {
          ar: 'المحكم',
          tr: 'Muḥkam',
          en: 'Clear, unequivocal scriptural texts whose wording and meaning are unambiguous',
          scope: 'Midterm',
          note: 'Obligatory to believe in and affirm their plain meanings without alteration.'
        },
        {
          ar: 'المتشابه',
          tr: 'Mutashābih',
          en: 'Texts whose precise modality or deeper reality is obscure or beyond human grasp',
          scope: 'Midterm',
          note: 'Clarity/obscurity can be relative to knowledge; those firmly grounded say “We believe in it; all of it is from our Lord” (Q. 3:7).'
        },
        {
          ar: 'البدعة',
          tr: 'Bidʿah',
          en: 'Heretical innovation in creed or worship lacking authentic basis in Qurʾān and Sunnah',
          scope: 'Midterm',
          note: 'Imām Mālik declared asking “how?” about Istiwāʾ a bidʿah; al-Athramī refuted innovators using the sufficiency of the Companions.'
        },
        {
          ar: 'السنة',
          tr: 'Sunnah',
          en: 'The Prophet’s ﷺ authentic guidance (sayings, actions, approvals) and established creed',
          scope: 'Midterm',
          note: 'The Prophet ﷺ commanded believers to bite firmly onto his Sunnah and that of the Rightly Guided Caliphs with their molars.'
        },
        {
          ar: 'السلف',
          tr: 'Salaf',
          en: 'The Pious Predecessors (Companions, Tābiʿūn, and early righteous scholars)',
          scope: 'Midterm',
          note: 'ʿUmar ibn ʿAbd al-ʿAzīz: “Stop where the people [Companions] stopped, for they stopped based on knowledge.”'
        },
        {
          ar: 'الاستواء',
          tr: 'Istiwāʾ',
          en: 'Allah’s real rising, settling, and ascending above His Throne befitting His Majesty',
          scope: 'Midterm',
          note: 'Affirmed in 7 Qurʾānic verses; Imām Mālik: “Istiwāʾ is known, the how is unknown, believing in it is obligatory, asking about it is bidʿah.”'
        },
        {
          ar: 'استولى',
          tr: 'Istawlā',
          en: 'To conquer, subjugate, or seize dominion after struggle (false reinterpretation of istawā)',
          scope: 'Midterm',
          note: 'Used by Jahmites/Muʿtazilites; linguistically false because it implies the Throne previously belonged to another or Allah struggled.'
        },
        {
          ar: 'العلو',
          tr: 'ʿUluww',
          en: 'Allah’s absolute Transcendence and Highness above all of His creation',
          scope: 'Midterm',
          note: 'Allah is above His Throne in Essence (Dhāt) while His knowledge, sight, and awareness encompass every atom.'
        },
        {
          ar: 'العرش والكرسي',
          tr: 'al-ʿArsh & al-Kursī',
          en: 'The Mighty Throne (highest created entity) and the Footstool (place of Allah’s two feet)',
          scope: 'Midterm',
          note: 'Ibn ʿAbbās explained al-Kursī as the place of the two feet, distinct from al-ʿArsh over which Allah made Istiwāʾ.'
        },
        {
          ar: 'الوجه واليدان',
          tr: 'al-Wajh & al-Yadān',
          en: 'Allah’s Face (Q. 55:27) and Two Outstretched Hands (Q. 5:64), real essential attributes',
          scope: 'Midterm',
          note: 'The dual form (yadayya, Q. 38:75) refutes interpreting Hands as “power” or “favor.”'
        },
        {
          ar: 'الكلام النفسي',
          tr: 'Kalām Nafsī',
          en: 'Ashʿarī doctrine claiming Allah’s speech is one eternal, silent internal meaning without letters or sound',
          scope: 'Midterm',
          note: 'Refuted by Ibn Qudāmah’s 6 proofs: Qurʾān is heard (Q. 9:6), written in Muṣḥafs, divided into sūrahs/verses, and abrogated.'
        },
        {
          ar: 'اللفظ',
          tr: 'Lafẓ',
          en: 'Utterance/pronunciation (our physical voice, ink, and paper are created, while the Qurʾān recited is Allah’s uncreated Speech)',
          scope: 'Midterm',
          note: 'Nuance clarified by Ahl al-Sunnah regarding reciting the uncreated Speech of Allah with created human vocal organs.'
        },
        {
          ar: 'رؤية الله',
          tr: 'Ruʾyatullāh',
          en: 'Believers literally seeing Allah with their eyes on Judgment Day and in Paradise',
          scope: 'Midterm',
          note: 'Proven by Q. 75:22–23 and the Ḥadīth of the Full Moon (which compares clarity of seeing, not Allah to the moon).'
        },
        {
          ar: 'الإدراك',
          tr: 'Idrāk',
          en: 'Complete encompassing or surrounding grasp (denied of human vision in Q. 6:103)',
          scope: 'Midterm',
          note: 'Muʿtazilites misread “Vision cannot encompass Him (lā tudrikuhu)” as denying Ruʾyah; you can see the sky without encompassing it.'
        },
        {
          ar: 'القضاء',
          tr: 'Qaḍāʾ',
          en: 'Allah’s universal, executive implementation and materialization of a decree when it occurs in time',
          scope: 'Midterm',
          note: 'When paired with Qadar: Qadar is the eternal measurement/plan and Qaḍāʾ is its execution; separately, they are synonymous.'
        },
        {
          ar: 'القدر',
          tr: 'Qadar',
          en: 'Allah’s eternal pre-ordainment and precise measurement of all things according to prior knowledge',
          scope: 'Midterm',
          note: '6th pillar of Īmān, built on four levels: Knowledge (ʿIlm), Recording (Kitābah), Will (Mashīʾah), and Creation (Khalq).'
        },
        {
          ar: 'اللوح المحفوظ',
          tr: 'al-Lawḥ al-Maḥfūẓ',
          en: 'The Preserved Tablet in which Allah recorded the decrees of all creation 50,000 years before heavens & earth',
          scope: 'Midterm',
          note: 'Allah’s eternal record in al-Lawḥ al-Maḥfūẓ never changes, even when angels’ scrolls show conditional shifts via duʿāʾ or ṣilat ar-raḥim.'
        },
        {
          ar: 'العلم',
          tr: 'al-ʿIlm',
          en: 'Level 1 of Qadar: Allah’s eternal, all-encompassing knowledge of all past, present, and future events',
          scope: 'Midterm',
          note: 'Not an atom in the heavens or earth escapes His awareness; covers both what will happen and how it will happen.'
        },
        {
          ar: 'الكتابة',
          tr: 'al-Kitābah',
          en: 'Level 2 of Qadar: Allah’s recording of all destined events and provisions in the Preserved Tablet',
          scope: 'Midterm',
          note: 'Confirmed by the Prophet’s ﷺ statement that the Pen wrote everything to occur until the Hour 50,000 years before creation.'
        },
        {
          ar: 'المشيئة',
          tr: 'al-Mashīʾah',
          en: 'Level 3 of Qadar: Allah’s absolute executive Will and Omnipotence—what He wills happens, what He wills not never happens',
          scope: 'Midterm',
          note: 'Will and Power necessitate each other (Q. 11:107 “Faʿʿālun limā yurīd”), while creatures retain real moral choice.'
        },
        {
          ar: 'الخلق',
          tr: 'al-Khalq',
          en: 'Level 4 of Qadar: Allah is the sole Creator of everything, including human beings, their capacity, and their actions',
          scope: 'Midterm',
          note: 'Refutes the Qadariyyah claim that humans independently create their own deeds.'
        },
        {
          ar: 'الإرادة الكونية',
          tr: 'Irādah Kawniyyah',
          en: 'Allah’s Universal / Creative Will governing everything that actually occurs in existence (good or evil)',
          scope: 'Midterm',
          note: 'Inevitable and irresistible; operates alone in sins/disbelief (permitted for higher wisdom) and with Sharʿiyyah in obedience.'
        },
        {
          ar: 'الإرادة الشرعية',
          tr: 'Irādah Sharʿiyyah',
          en: 'Allah’s Legislative / Prescriptive Will encompassing what He loves, commands, and is pleased with',
          scope: 'Midterm',
          note: 'Not always fulfilled by creatures (e.g., Allah loves faith from all, yet some disbelieve); always paired with love and pleasure.'
        },
        {
          ar: 'القدرية',
          tr: 'Qadariyyah',
          en: 'Deviant sect denying Qadar, claiming humans create their own acts independently of Allah’s will/knowledge',
          scope: 'Midterm',
          note: 'Dubbed “Magians (Zoroastrians) of this Ummah” for implying multiple creators; Christian free-will theology fell into this camp.'
        },
        {
          ar: 'الجبرية',
          tr: 'Jabriyyah',
          en: 'Fatalist sect claiming humans have zero free will or choice and are compelled like feathers in the wind',
          scope: 'Midterm',
          note: 'Linked to Greek philosophical determinism; destroys human accountability and contradicts Sharīʿah commands.'
        },
        {
          ar: 'الاحتجاج بالقدر',
          tr: 'Iḥtijāj bil-Qadar',
          en: 'Using Divine Decree as a false excuse to justify sin or abandon effort (like Iblīs and the mushrikīn)',
          scope: 'Midterm',
          note: 'Refuted by 5 proofs (e.g., “Act, for each is facilitated,” Q. 6:148, Iblīs’s curse vs. Ādam’s repentance, and human awareness of choice).'
        },
        {
          ar: 'الإيمان',
          tr: 'Īmān',
          en: 'Faith: inward belief of the heart, speech of the tongue, and actions of the limbs',
          scope: 'Final',
          note: 'Increases with obedience and decreases with sin; directly refutes both the Murjiʾah and the Khārijites.'
        },
        {
          ar: 'المرجئة',
          tr: 'Murjiʾah',
          en: 'Sect excluding bodily actions from Īmān, claiming faith is merely inner belief (or speech) and sins do not harm it',
          scope: 'Final',
          note: 'Opposite extreme of the Khārijites; refuted by Qurʾān and Sunnah proving action is an integral pillar of Īmān.'
        },
        {
          ar: 'الخوارج',
          tr: 'Khārijites (Khawārij)',
          en: 'Extremist sect declaring major sinners to be disbelievers eternally in Hell and rebelling against Muslim rulers',
          scope: 'Final',
          note: 'Ahl al-Sunnah hold a major sinner remains a believer deficient in faith (fāsiq), under Allah’s will, and eventually exits Hell.'
        },
        {
          ar: 'الإسراء والمعراج',
          tr: 'Isrāʾ & Miʿrāj',
          en: 'The Prophet’s ﷺ waking nocturnal journey from Makkah to Jerusalem and physical ascension through the heavens',
          scope: 'Final',
          note: 'Occurred physically while awake (Q. 17:1); during Miʿrāj the Prophet ﷺ saw Light, not Allah directly (Ṣaḥīḥ Muslim, Abū Dharr).'
        },
        {
          ar: 'الميزان والصراط والإجماع',
          tr: 'Mīzān · Ṣirāṭ · Ijmāʿ',
          en: 'Literal two-panned Scales of deeds, the Bridge over Hell, and binding Scholarly Consensus of the Ummah',
          scope: 'Final',
          note: 'Mīzān weighs deeds, scrolls (ṣuḥuf), and persons; believers cross al-Ṣirāṭ by their deeds; Ijmāʿ is a definitive proof in creed & law.'
        }
      ]
    },
    visuals: [
      {
        kind: 'vocab-test',
        id: 'iaqd102_vocab_write',
        title: 'Write-Out Vocab Drill (20 Type-In Questions)',
        items: [
          {
            prompt: 'Type the Arabic term (transliteration) for: Distorting revealed wording or twisting a text away from its obvious meaning without proof',
            tag: 'Midterm · L1–2',
            accept: ['tahrif', 'taḥrīf', 'tahreef'],
            display: 'Taḥrīf (التحريف) — Distortion of wording or meaning',
            hint: 'Starts with Tah...'
          },
          {
            prompt: 'Type the English meaning of: Tawqīfī (التوقيفي)',
            tag: 'Midterm · L1–2',
            accept: [
              'bounded strictly by revelation',
              'bounded by revelation',
              'determined by revelation',
              'fixed by revelation',
              'restricted to revelation',
              'only from quran and sunnah',
              'strictly by revelation'
            ],
            display: 'Tawqīfī (التوقيفي) — Bounded/determined strictly by revelation (Qurʾān & Sunnah)',
            hint: 'How are Allah’s Names & Attributes determined? Think: revelation vs. reason.'
          },
          {
            prompt: 'Type the Arabic term (transliteration) for: Stripping Allah of or denying His Names and Attributes',
            tag: 'Midterm · L1–2',
            accept: ['tatil', 'taʿṭīl', 'tateel', "ta'til", "ta'teel"],
            display: 'Taʿṭīl (التعطيل) — Denial / emptying of Allah’s Attributes',
            hint: 'Starts with Taʿ...'
          },
          {
            prompt: 'Type the English meaning of: Takyīf (التكييف)',
            tag: 'Midterm · L1–2',
            accept: [
              'asking how',
              'describing the how',
              'specifying modality',
              'specifying the how',
              'imagining how',
              'modality',
              'inquiring into how'
            ],
            display: 'Takyīf (التكييف) — Asking “how?” or specifying/imagining the modality of Allah’s Attributes',
            hint: 'Comes from kayfa (“how?”).'
          },
          {
            prompt: 'Type the Arabic term (transliteration) for: Likening or comparing Allah’s Attributes to those of His creation',
            tag: 'Midterm · L1–2',
            accept: ['tamthil', 'tamthīl', 'tamtheel', 'tashbih', 'tashbīh', 'tashbeeh'],
            display: 'Tamthīl (التمثيل) — Likening Allah’s Attributes to creation',
            hint: 'Starts with Tam... (from mithl, likeness).'
          },
          {
            prompt: 'Type the English meaning of: Ṣifāt Dhātiyyah (الصفات الذاتية)',
            tag: 'Midterm · L1–2 & L7',
            accept: [
              'essential attributes',
              'personal attributes',
              'attributes of essence',
              'eternal attributes of essence',
              'inseparable attributes'
            ],
            display: 'Ṣifāt Dhātiyyah (الصفات الذاتية) — Essential / Personal Attributes inseparable from Allah’s Essence',
            hint: 'Contrast with Fiʿliyyah (Active/Consequential).'
          },
          {
            prompt: 'Type the Arabic term (transliteration) for: Attributes tied to Allah’s Will and choice (e.g., Descent, Coming, Pleasure, Anger)',
            tag: 'Midterm · L1–2 & L7',
            accept: ['sifat filiyyah', 'ṣifāt fiʿliyyah', 'filiyyah', "fi'liyyah", 'sifat filiyya'],
            display: 'Ṣifāt Fiʿliyyah (الصفات الفعلية) — Consequential / Active Attributes tied to Allah’s Will',
            hint: 'Starts with Ṣifāt Fi...'
          },
          {
            prompt: 'Type the English meaning of: Ẓāhir (الظاهر)',
            tag: 'Midterm · L1–3',
            accept: [
              'obvious meaning',
              'apparent meaning',
              'obvious linguistic meaning',
              'plain meaning',
              'literal meaning'
            ],
            display: 'Ẓāhir (الظاهر) — The obvious, apparent Arabic linguistic meaning',
            hint: 'Rule 1 of Ibn al-ʿUthaymīn keeps texts on this meaning.'
          },
          {
            prompt: 'Type the Arabic term (transliteration) for: Heretical innovation in religion lacking proof from Qurʾān and Sunnah',
            tag: 'Midterm · L4–6',
            accept: ['bidah', 'bidʿah', "bid'ah", 'bida'],
            display: 'Bidʿah (البدعة) — Religious innovation',
            hint: 'Imām Mālik called asking how Allah made Istiwāʾ this.'
          },
          {
            prompt: 'Type the English meaning of: Salaf (السلف)',
            tag: 'Midterm · L4–6',
            accept: [
              'pious predecessors',
              'early righteous generations',
              'companions and early scholars',
              'predecessors',
              'early generations'
            ],
            display: 'Salaf (السلف) — The Pious Predecessors (Companions & early righteous generations)',
            hint: 'ʿUmar ibn ʿAbd al-ʿAzīz urged us to stop where they stopped.'
          },
          {
            prompt: 'Type the Arabic term (transliteration) for: The false Jahmite/Muʿtazilite reinterpretation of istawā meaning “conquered / took possession”',
            tag: 'Midterm · L8',
            accept: ['istawla', 'istawlā', 'istawlaa', 'istila', 'istīlāʾ'],
            display: 'Istawlā (استولى) — Conquest / taking forcible possession (false reinterpretation of istawā)',
            hint: 'Rhymes with istawā; starts with istaw...'
          },
          {
            prompt: 'Type the English meaning of: Kalām Nafsī (الكلام النفسي)',
            tag: 'Midterm · L9',
            accept: [
              'eternal internal speech',
              'eternal internal meaning',
              'silent internal speech',
              'internal speech without letters or sound',
              'unspoken mental meaning'
            ],
            display: 'Kalām Nafsī (الكلام النفسي) — Ashʿarī claim of an eternal, silent internal meaning without letters or sound',
            hint: 'Ashʿarī theory refuted by Ibn Qudāmah’s 6 proofs.'
          },
          {
            prompt: 'Type the Arabic term (transliteration) for: Complete encompassing or grasping (denied of human vision in Q. 6:103, as distinct from mere seeing)',
            tag: 'Midterm · L9',
            accept: ['idrak', 'idrāk', 'idraak', 'ihatah', 'iḥāṭah', 'ihaatah'],
            display: 'Idrāk (الإدراك) — Complete encompassing / grasping (distinct from Ruʾyah)',
            hint: 'From the verse “Lā tudrikuhu al-abṣār” (Q. 6:103).'
          },
          {
            prompt: 'Type the English meaning of: Ruʾyatullāh (رؤية الله)',
            tag: 'Midterm · L9',
            accept: [
              'seeing allah',
              'seeing allah in paradise',
              'vision of allah',
              'believers seeing allah',
              'seeing the lord'
            ],
            display: 'Ruʾyatullāh (رؤية الله) — Believers literally seeing Allah in the Hereafter / Paradise',
            hint: 'Proven by Q. 75:22–23 and the Ḥadīth of the Full Moon.'
          },
          {
            prompt: 'Type the Arabic term (transliteration) for: The Preserved Tablet in which Allah recorded all decrees 50,000 years before creating the heavens and earth',
            tag: 'Midterm · L10–12',
            accept: ['al-lawh al-mahfuz', 'al-lawḥ al-maḥfūẓ', 'lawh al-mahfuz', 'lawh mahfuz', 'al-lawh al-mahfoodh'],
            display: 'al-Lawḥ al-Maḥfūẓ (اللوح المحفوظ) — The Preserved Tablet',
            hint: 'Starts with al-Lawḥ...'
          },
          {
            prompt: 'Type the English meaning of: Irādah Kawniyyah (الإرادة الكونية)',
            tag: 'Midterm · L10–12',
            accept: [
              'universal will',
              'creative will',
              'universal creative will',
              'decree of everything that happens',
              'cosmic will'
            ],
            display: 'Irādah Kawniyyah (الإرادة الكونية) — Allah’s Universal / Creative Will governing all that occurs',
            hint: 'Contrast with Irādah Sharʿiyyah (Legislative Will).'
          },
          {
            prompt: 'Type the Arabic term (transliteration) for: Allah’s Legislative / Prescriptive Will encompassing what He loves and commands',
            tag: 'Midterm · L10–12',
            accept: ['iradah shariyyah', 'irādah sharʿiyyah', "iradah shar'iyyah", 'al-iradah ash-shariyyah', 'shariyyah'],
            display: 'Irādah Sharʿiyyah (الإرادة الشرعية) — Allah’s Legislative / Prescriptive Will',
            hint: 'Starts with Irādah Sha...'
          },
          {
            prompt: 'Type the English meaning of: Qadariyyah (القدرية)',
            tag: 'Midterm · L10–12',
            accept: [
              'deniers of qadar',
              'free will extremists',
              'sect denying qadar',
              'claim humans create their own actions',
              'magians of this nation'
            ],
            display: 'Qadariyyah (القدرية) — Sect denying Qadar and claiming humans independently create their own actions',
            hint: 'Called the “Magians of this Ummah”; opposite of Jabriyyah.'
          },
          {
            prompt: 'Type the Arabic term (transliteration) for: The fatalist sect claiming humans have zero choice and are compelled like feathers in the wind',
            tag: 'Midterm · L10–12',
            accept: ['jabriyyah', 'al-jabriyyah', 'jabrites'],
            display: 'Jabriyyah (الجبرية) — Fatalist determinists denying human choice',
            hint: 'From jabr (compulsion).'
          },
          {
            prompt: 'Type the English meaning of: Iḥtijāj bil-Qadar (الاحتجاج بالقدر)',
            tag: 'Midterm · L10–12',
            accept: [
              'using qadar to justify sin',
              'using decree as an excuse for sin',
              'justifying sin with qadar',
              'blaming destiny for sin',
              'excusing sin by qadar'
            ],
            display: 'Iḥtijāj bil-Qadar (الاحتجاج بالقدر) — Using Divine Decree as an invalid excuse to justify sin',
            hint: 'What Iblīs and the mushrikīn (Q. 6:148) tried to do.'
          }
        ]
      }
    ],
    sum: 'Mastering these 45 Arabic ↔ English terms—and drilling the 20 write-out questions without multiple-choice clues—locks in exact IAQD 102 terminology for both MCQs and written exam essays.'
  });

  /* =========================================================================
     2. AI-GRADED WRITTEN EXAM PRACTICE (15 HIGH-YIELD MIDTERM ESSAY Qs)
     ========================================================================= */
  cur.ex(`${BASE}/ai-written-exam`, {
    title: '★ AI-Graded Written Exam Practice (15 Essay & Explanation Qs)',
    k: 'Write-Out · AI Grader (server.py)',
    blurb: 'Type full written explanations to the 15 highest-yield Midterm exam questions and get instant /10 AI grading + missing-point feedback when server.py is running (or self-grade offline).',
    intro: 'Simulate the written explanation section of the IAQD 102 Midterm. Type your full answer from memory in your own words, then click “Grade with AI” (uses local server.py /api/grade when running) for an instant /10 score, what you got right, and missing rubric points—or reveal the official textbook rubric anytime to self-grade offline.',
    visual: {
      kind: 'ai-written',
      id: 'iaqd102_ai_written',
      title: 'IAQD 102 Written Explanation Exam (15 Questions)',
      questions: [
        {
          q: '1. Explain what is meant by the statement “All of Allah’s Names are Beautiful (al-Asmāʾ al-Ḥusnā),” how they are determined, and whether they are limited to 99.',
          tag: 'Unit 1 · Midterm Q3–4',
          rubric: '• Meaning of al-Ḥusnā: Every Name of Allah signifies absolute perfection and beauty with zero deficiency or flaw in its wording, the attribute it carries, or its effect.\n• How determined (Tawqīfī): Fixed strictly by Qurʾān and authentic Sunnah; human intellect (ʿaql) cannot invent Names for Allah (speaking without knowledge, Q. 7:33).\n• Count (99+ / Infinite): NOT limited to 99. Proven by the duʿāʾ (“...or You kept exclusively in Your hidden knowledge”). The 99-names ḥadīth guarantees Paradise to whoever memorizes, understands, and acts upon any 99 of them (like “I have 100 dirhams prepared for charity”).\n• Bonus point: Every transitive Name refers simultaneously to Essence (Dhāt), Attribute (Ṣifah), and Effect (Athar).',
          ref: 'RoF pp. 9–10 · Midterm Q3–5'
        },
        {
          q: '2. Explain the difference between Personal (Dhātiyyah) and Consequential/Active (Fiʿliyyah) Attributes with examples, and clarify why Allah’s Speech (Kalām) is both.',
          tag: 'Unit 1 & 3 · Midterm Q9, Q30, Q38',
          rubric: '• Ṣifāt Dhātiyyah (Essential/Personal): Attributes eternally and inseparably associated with Allah’s Essence, never dependent on His Will to exist—e.g., Life, Knowledge, Power, Hearing, Sight, Face, Two Hands, Self (Nafs).\n• Ṣifāt Fiʿliyyah (Active/Consequential): Attributes linked to Allah’s Will (Mashīʾah) and choice; if He wills, He performs them, and if He wills, He does not—e.g., Istiwāʾ, Descent (Nuzūl), Coming on Judgment Day, Pleasure, Love, Anger, Laughter.\n• Why Speech (Kalām) is BOTH: Dhātiyyah in origin/capability (Allah has always been and will always be a Speaker, since muteness is a deficiency), and Fiʿliyyah in individual occurrences (He speaks whenever He wills, whatever He wills, to whom He wills—e.g., to Mūsā—with real letters and sound).',
          ref: 'RoF pp. 11–12, 28–50 · Midterm Q9, Q30, Q38'
        },
        {
          q: '3. Explain Positive (Thubūtiyyah) vs. Negative (Salbiyyah) Attributes, and analyze what the verse “Nothing is similar to Him, and He is the All-Hearing, the All-Seeing” (Q. 42:11) negates and affirms.',
          tag: 'Unit 1 & 3 · Midterm Q8, Q34',
          rubric: '• Positive (Thubūtiyyah): Attributes Allah explicitly affirmed for Himself (e.g., Life, Knowledge, Hearing, Sight, Mercy), which must be affirmed literally in a manner befitting His majesty.\n• Negative (Salbiyyah): Attributes Allah negated from Himself (e.g., oppression, sleep, fatigue, death, ignorance); denying them in creed requires simultaneously affirming the absolute perfection of their opposing positive attributes (e.g., negating oppression affirms perfect justice).\n• Analysis of Q. 42:11: “Nothing is similar to Him” is a negative attribute (tanzīh) negating any flaw or likeness to creation (tamthīl) while affirming absolute, unique perfection; “and He is the All-Hearing, the All-Seeing” balances it with affirmation (ithbāt) of real attributes against total denial (taʿṭīl).',
          ref: 'RoF pp. 11, 41–43 · Midterm Q8, Q34'
        },
        {
          q: '4. Define the four forbidden errors regarding Allah’s Names and Attributes (Taḥrīf, Taʿṭīl, Takyīf, Tamthīl) and summarize the four ways to refute those who deny or misinterpret them.',
          tag: 'Unit 1 · Midterm Q10–11',
          rubric: '• The 4 Errors:\n  1. Taḥrīf: Distorting wording or diverting a text from its obvious meaning without proof (e.g., Hands → power).\n  2. Taʿṭīl: Denying or stripping Allah of His Names/Attributes.\n  3. Takyīf: Asking “how?” or mentally specifying/imagining the modality of an attribute.\n  4. Tamthīl: Likening Allah’s attributes to created attributes.\n• The 4 Refutations of Deniers (al-Muʿaṭṭilah):\n  1. They contradict the obvious Arabic meanings (ẓāhir) of Qurʾān and Sunnah.\n  2. They contradict the methodology and consensus of the Salaf.\n  3. They have no authentic evidence (dalīl) for their distortions.\n  4. Foundational rule: “Whatever is said concerning Allah’s Essence applies equally to His Attributes”—His Essence is real without resembling creation, and so are His Attributes.',
          ref: 'RoF pp. 8–13 · Midterm Q10–11'
        },
        {
          q: '5. Why are human minds unable to imagine Allah’s Essence or describe the “how” (kayfiyyah) of His Attributes, even though human imagination seems able to invent anything?',
          tag: 'Unit 2 · Midterm Q17',
          rubric: '• Sensory limitation of imagination: The human mind can only remix and recombine sensory data of created things it has previously seen or experienced (e.g., imagining a unicorn by combining a horse, stag, lion, or narwhal).\n• Finite vs. Infinite: A finite mind cannot encompass the Infinite, Uncreated Creator.\n• Uniqueness (Q. 42:11): Because nothing resembles Allah in any respect (“laysa kamithlihi shayʾ”), there is no created template from which the mind can picture His Essence or the modality (kayfiyyah) of His Attributes.',
          ref: 'RoF pp. 16–18 · Midterm Q17'
        },
        {
          q: '6. Identify and explain the three rules/categories of interpretation (Taʾwīl) regarding Allah’s Names and Attributes, and explain how texts divide into Muḥkam and Mutashābih.',
          tag: 'Unit 2 · Midterm Q19–21',
          rubric: '• Three Categories of Taʾwīl:\n  1. Kufr (Disbelief): Diverting a text from its apparent meaning to a meaning that implies deficiency or imperfection in Allah.\n  2. Maʿṣiyah (Sin): Diverting a text based on vain desires/fanaticism that has some basis in Arabic linguistics without attributing deficiency to Allah.\n  3. Ḥaqīqah (Ultimate Reality): The actual fulfillment/outcome of events (e.g., Day of Judgment realities), known to Allah alone (Q. 3:7).\n• Muḥkam vs. Mutashābih: Muḥkam are clear, unambiguous texts affirmed plainly; Mutashābih are texts whose modality or deeper reality is obscure. Clarity/obscurity is relative to a reader’s knowledge, and those firmly grounded say: “We believe in it; all of it is from our Lord.”',
          ref: 'RoF pp. 20–22 · Midterm Q19–21'
        },
        {
          q: '7. Explain the meaning of ʿUmar ibn ʿAbd al-ʿAzīz’s statement “Stop where the people stopped…” and summarize al-Athramī’s three-stage debate question silencing innovators.',
          tag: 'Unit 2 · Midterm Q25–26, Q29',
          rubric: '• ʿUmar ibn ʿAbd al-ʿAzīz’s Rule: “Stop where the people [the Companions] stopped, for they stopped based on knowledge and restrained themselves due to deep insight.” It commands halting strictly at the boundaries of revelation set by the Ṣaḥābah without adding speculative philosophy (kalām) or bidʿah, because they knew Arabic best and were first to every good.\n• al-Athramī’s 3-Stage Razor:\n  1. Did the Prophet ﷺ, Abū Bakr, ʿUmar, ʿUthmān, and ʿAlī know what you are claiming? (If “no,” you claim superior knowledge over them!)\n  2. When they admitted the Ṣaḥābah knew it: Did they call people to your view or remain silent on plain revealed terms?\n  3. When they admitted the Ṣaḥābah stayed silent: “Then what was sufficient for them is sufficient for you!”',
          ref: 'RoF pp. 24–27 · Midterm Q25–26, Q29'
        },
        {
          q: '8. Prove why the reinterpretation “istawā means istawlā (conquered)” is false, and state Imām Mālik’s full four-part rule when asked about Allah settling over the Throne.',
          tag: 'Unit 3 · Midterm Q36–37',
          rubric: '• Why “istawā = istawlā” is false:\n  1. Linguistic impossibility: Istawlā means conquering/seizing dominion after struggle or opposition—implying someone else previously owned the Throne or Allah had to fight for control, which is blasphemy.\n  2. Contradicts Arabic & Salaf consensus: The plain Arabic meaning known to the Salaf in all 7 verses is rising, ascending, and settling above (al-ʿuluww wal-istiqrār) in a manner befitting Allah.\n• Imām Mālik’s 4-Part Rule (after sweating and lowering his head):\n  1. “Al-istiwāʾ is known” (its Arabic meaning is clear);\n  2. “The how (kayf) is incomprehensible/unknown”;\n  3. “Believing in it is obligatory”;\n  4. “Asking about it (the how) is an innovation (bidʿah)”—and he ordered the questioner expelled.',
          ref: 'RoF pp. 44–46 · Midterm Q36–37'
        },
        {
          q: '9. Contrast the Muʿtazilī, Ashʿarī, and Ahl al-Sunnah positions on Allah’s Speech and the Qurʾān, and state three of Ibn Qudāmah’s six proofs refuting Kalām Nafsī.',
          tag: 'Unit 3 · Midterm Q39–41',
          rubric: '• Three Positions on Speech & the Qurʾān:\n  1. Muʿtazilites: Claim Allah’s speech is created (makhlūq) because letters and sound belong to creatures.\n  2. Ashʿarites: Claim Allah has one eternal, silent internal meaning (kalām nafsī) without letters or sound; the Arabic Qurʾān we recite is merely a created expression (ʿibārah).\n  3. Ahl al-Sunnah: The Qurʾān is Allah’s literal, uncreated Speech (ghayr makhlūq) uttered with real letters and voice (heard by Jibrīl & Mūsā), while our human voice/ink/paper (lafẓ) are created.\n• Any 3 of Ibn Qudāmah’s 6 Proofs against Kalām Nafsī:\n  1. Heard by ears: Q. 9:6 (“so that he may hear the Word of Allah”)—a silent mental meaning cannot be heard.\n  2. Written in Muṣḥafs: Real letters and words written in books cannot be an abstract unspoken concept.\n  3. Divided into sūrahs, verses, parts, and abrogating/abrogated rulings (nāsikh/mansūkh)—an indivisible eternal mental meaning cannot be split or recited piece by piece.\n  4. (Also valid: distinct commands/prohibitions/narrations; 10 rewards per letter recited; heard directly by Mūsā/Jibrīl.)',
          ref: 'RoF pp. 47–52 · Midterm Q39–41'
        },
        {
          q: '10. Refute the denial of Ruʾyatullāh (Seeing Allah) by correcting the misreading of Q. 6:103, defending the Ḥadīth of the Full Moon, and clarifying the Prophet’s ﷺ Miʿrāj report.',
          tag: 'Unit 3 · Midterm Q42–45',
          rubric: '• Deniers’ Claim (Muʿtazilites/Jahmites/Khawārij) & Q. 6:103: They cite “Vision cannot comprehend (tudriku) Him” as denying seeing. Correction: Idrāk means complete encompassing/surrounding (iḥāṭah), NOT mere seeing (ruʾyah)—just as one sees the sky without encompassing it.\n• Counter-Evidence: Q. 75:22–23 (“Faces that Day will be radiant, looking at their Lord”) and mutawātir aḥādīth.\n• Defending the Full Moon Ḥadīth: The simile (“just as you see the full moon”) compares the ACT of seeing (clarity, collective sight, no crowding or harm)—NOT Allah’s Essence to the moon.\n• Miʿrāj Clarification: In this world nobody sees Allah physically; Abū Dharr asked the Prophet ﷺ if he saw his Lord during Miʿrāj and he replied: “Nūrun annā arāhu” (“Light—how could I see Him?”), and ʿĀʾishah confirmed he did not see Allah with physical eyes.',
          ref: 'RoF pp. 53–59 · Midterm Q42–45'
        },
        {
          q: '11. Distinguish between Qaḍāʾ and Qadar, and explain the four essential components (levels) of belief in Qadar with evidence.',
          tag: 'Unit 4 · Midterm Q46–47',
          rubric: '• Qaḍāʾ vs. Qadar: When used together, Qadar is Allah’s eternal pre-ordainment and precise measurement of things before creation, while Qaḍāʾ is the universal executive implementation when the decree materializes in time. When mentioned separately, each encompasses the other.\n• The 4 Components of Qadar:\n  1. al-ʿIlm (Knowledge): Allah knows everything eternally, in general and detail, before it exists.\n  2. al-Kitābah (Recording): Allah wrote all decrees in al-Lawḥ al-Maḥfūẓ 50,000 years before creating heavens and earth.\n  3. al-Mashīʾah (Will & Power): Whatever Allah wills occurs without fail; whatever He does not will never occurs.\n  4. al-Khalq (Creation): Allah is the sole Creator of all things, including creatures, their capabilities, and their actions.',
          ref: 'RoF pp. 60–71 · Qadar Q139 · Midterm Q46–47'
        },
        {
          q: '12. Compare the Qadariyyah and Jabriyyah (including their Zoroastrian/Greek and Christian theological parallels) against the balanced middle path of Ahl al-Sunnah.',
          tag: 'Unit 4 · Midterm Q48–49',
          rubric: '• Qadariyyah (Free-Will Extremists): Deny Qadar and claim humans independently create their own actions outside Allah’s decree/knowledge. Linked to the Magians (Zoroastrians) who posited two creators (light/darkness, good/evil). Christian theologians generally fell into this camp—insisting on autonomous human free will to absolve God of responsibility for evil.\n• Jabriyyah (Determinist Extremists): Deny human choice, will, and capacity altogether, claiming humans are forced like feathers in the wind. Linked to Greek philosophical determinism/fatalism.\n• Ahl al-Sunnah (Golden Mean): Affirm both Allah’s absolute Qadar (all-encompassing Will and Creation) AND real human choice, capacity, and moral accountability.',
          ref: 'Qadar Q155 · Midterm Q48–49'
        },
        {
          q: '13. Define Allah’s Universal Will (al-Irādah al-Kawniyyah) and Legislative Will (al-Irādah ash-Sharʿiyyah), and show which Will operates in acts of obedience vs. acts of sin.',
          tag: 'Unit 4 · Midterm Q51',
          rubric: '• al-Irādah al-Kawniyyah (Universal/Creative Will): Encompasses everything that actually occurs in the universe—both good and evil, faith and disbelief. It is inevitable and irresistible, though not necessarily loved by Allah.\n• al-Irādah ash-Sharʿiyyah (Legislative/Prescriptive Will): Encompasses everything Allah loves, commands, and prescribes (faith, ṣalāh, righteousness). It is always tied to Allah’s love, though humans may choose to obey or disobey it.\n• Matrix of Human Acts:\n  - Obedience of a believer (e.g., Abū Bakr’s faith, praying ṣalāh): BOTH Wills operate (Allah commanded/loved it Sharʿiyyah AND decreed it to occur Kawniyyah).\n  - Sin/Disbelief (e.g., Abū Jahl’s kufr, theft): ONLY Kawniyyah operates (Allah permitted it to happen for higher wisdom, while hating and forbidding it Sharʿiyyah).',
          ref: 'Qadar Q152, Q155 · Midterm Q51'
        },
        {
          q: '14. Explain how Allah can decree/will what displeases Him, why His wisdom forbids creating pure (100%) evil, and why He created Iblīs knowing he would rebel and misguide humanity.',
          tag: 'Unit 4 · Midterm Q50, Q52–53',
          rubric: '• Willing what displeases Him: Allah does NOT love sin via His Legislative Will (Sharʿiyyah), yet He permits/decrees it via His Universal Will (Kawniyyah) as a means to a greater, beloved end (testing sincerity, repentance, justice).\n• No Pure Evil in Creation: Allah is al-Ḥakīm (All-Wise); all His acts are purely good, wise, and just. Evil exists only in relative consequences or creatures’ earnings (kasb), never as 100% purposeless evil.\n• Why Allah created Iblīs: To manifest supreme divine wisdoms—establishing the moral test distinguishing sincere believers from rebels, creating the arena for repentance, patience, jihād, and reliance on Allah, and manifesting Allah’s Names of Forgiveness, Protection, and Justice.',
          ref: 'Qadar Q152, Q155 · Midterm Q50, Q52–53'
        },
        {
          q: '15. Give five proofs that Qadar cannot be used as an excuse to justify sin (Iḥtijāj bil-Qadar) and summarize five practical benefits of believing in Qadar.',
          tag: 'Unit 4 · Midterm Q54–55',
          rubric: '• 5 Proofs Qadar Cannot Justify Sin:\n  1. Prophetic command: “Act, for each is facilitated for what he was created for” (rejecting fatalism).\n  2. Human capacity & accountability: Allah only charges souls within their real choice and capability (Q. 2:286).\n  3. Iblīs’s cursed excuse vs. Ādam’s repentance: Iblīs blamed decree (“Because You sent me astray”) and was cursed; believers say “We have wronged ourselves.”\n  4. Instinctive distinction: Everyone distinguishes voluntary acts from involuntary tremors and holds criminals responsible.\n  5. Qurʾānic condemnation: Allah rebuked the mushrikīn (Q. 6:148) for saying “If Allah had willed, we would not have committed shirk.”\n• 5 Benefits of Belief in Qadar:\n  1. Completes the 6th pillar of Īmān & Tawḥīd ar-Rubūbiyyah.\n  2. Builds true tawakkul (trusting Allah while taking lawful means/asbāb).\n  3. Steadiness: patience in calamity (“Innā lillāhi…”) & humility/gratitude in success.\n  4. Eliminates envy and greed knowing provision is apportioned.\n  5. Instills courage and moral integrity knowing lifespans are fixed.',
          ref: 'Qadar Q155 · Midterm Q54–55'
        }
      ]
    },
    sum: 'Writing full explanations for all 15 questions—and checking every bullet in the rubric or AI grader feedback—guarantees mastery of the entire IAQD 102 Midterm syllabus.'
  });

  /* =========================================================================
     3. PIN IN `noel/aqeedah-2/midterm` RIGHT AFTER `noel-lecture-gems`
     ========================================================================= */
  window.AFTER = window.AFTER || [];
  window.AFTER.push(function (DATA) {
    const mid =
      DATA &&
      DATA.noel &&
      DATA.noel.children &&
      DATA.noel.children['aqeedah-2'] &&
      DATA.noel.children['aqeedah-2'].children &&
      DATA.noel.children['aqeedah-2'].children.midterm;
    if (!mid || !mid.children) return;
    const pinned = [
      'midterm-master-quiz',
      'midterm-56-questions',
      'noel-lecture-gems',
      'ai-written-exam',
      'vocab-glossary-and-test'
    ];
    const reordered = {};
    for (const k of pinned) {
      if (mid.children[k]) reordered[k] = mid.children[k];
    }
    for (const k of Object.keys(mid.children)) {
      if (!reordered[k]) reordered[k] = mid.children[k];
    }
    mid.children = reordered;
  });
})();
