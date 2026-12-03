/* IAQD 102 (Aqeedah 2) — Midterm Exam Prep Flagship Cards
   Pins two top-level exam-prep cards at the very top of `noel/aqeedah-2/midterm`:
   1. midterm-master-quiz: 30-Question Mixed Midterm Exam Simulator (Units 1–4, L1–13) + 4 Cram Cheat-Sheets
   2. midterm-56-questions: All 56 Official IOU Midterm Study Questions (Q1–Q56) Active-Recall Flashcard Deck */
(() => {
  'use strict';

  /* =========================================================================
     1. MIDTERM EXAM SIMULATOR (30 MIXED QUESTIONS · L1–13)
     ========================================================================= */
  cur.ex('noel/aqeedah-2/midterm/midterm-master-quiz', {
    title: '★ Midterm Exam Simulator (30 Mixed Questions · L1–13)',
    k: 'Mock Exam · 30 Qs',
    blurb: '30 non-duplicate exam-trap MCQs & True/False across Units 1–4 (RoF pp. 7–71 + Qadar Q139/152/155), plus 4 last-minute cram cheat-sheets.',
    intro: 'Exam instructions for IAQD 102 Midterm (Lectures 1–13, The Radiance of Faith pp. 7–71 + Qadar Q139/152/155): Take all 30 mixed questions cold without peeking at notes. Every question targets a classic IOU exam trap across Units 1–4. Use "Missed only" afterwards to drill weak spots, then open the 4 Key-Point Cram Cheat-Sheets below for final review.',
    visual: {
      kind: 'quiz',
      id: 'iaqd102_midterm_master',
      title: 'IAQD 102 Midterm Mock Exam (30 Questions)',
      questions: [
        /* ---------- UNIT 1 (L1–2 · RoF pp. 7–13) : 7 Questions ---------- */
        {
          q: 'Where was Ibn Qudāmah al-Maqdisī born, and in which school of Islamic law (madhhab) did he become the leading authority?',
          tag: 'Unit 1 · L1–2',
          opts: [
            'Baghdad, Iraq — Shāfiʿī madhhab',
            'Jammāʿīl (Nablus, Palestine) — Ḥanbalī madhhab',
            'ʿUnayzah, Najd — Ḥanbalī madhhab',
            'Damascus, Syria — Mālikī madhhab'
          ],
          a: 1,
          exp: 'Ibn Qudāmah was born in 1146 CE in the village of Jammāʿīl in Nablus, Palestine, moved to Damascus at age 10, studied in Baghdad, and became the leading authority of the Ḥanbalī madhhab (author of al-Mughnī and Lumʿat al-Iʿtiqād). ʿUnayzah was Shaykh Ibn al-ʿUthaymīn’s birthplace.',
          ref: 'RoF pp. 7–8 · Midterm Q1'
        },
        {
          q: 'How are Allāh’s Beautiful Names (al-Asmāʾ al-Ḥusnā) determined, and is their total count capped at 99?',
          tag: 'Unit 1 · L1–2',
          opts: [
            'Derived by human reason (ʿaql); strictly limited to 99 names.',
            'Fixed solely by revelation (tawqīfī); limited to 99 names.',
            'Fixed solely by revelation (tawqīfī); infinite and NOT limited to 99.',
            'Established by scholarly consensus (ijmāʿ); infinite in number.'
          ],
          a: 2,
          exp: 'Allāh’s Names are strictly tawqīfī (known only through Qurʾān and authentic Sunnah, never human reason) and are NOT limited to 99—proven by the duʿāʾ "...or You kept exclusively in Your hidden knowledge." The 99-names ḥadīth means memorizing and acting upon any 99 enters Paradise, like saying "I have 100 dirhams prepared for charity."',
          ref: 'RoF pp. 9–10 · Midterm Q4'
        },
        {
          q: 'Every transitive (mutaʿaddī) Divine Name—such as ar-Raḥmān—simultaneously refers to which three things?',
          tag: 'Unit 1 · L1–2',
          opts: [
            'Allāh’s Essence (adh-Dhāt), the Attribute (aṣ-Ṣifah) within it, and its Consequential Effect (al-Athar).',
            'Allāh’s Will (Mashīʾah), His Throne (ʿArsh), and His Angels.',
            'Literal wording (ẓāhir), hidden allegory (bāṭin), and modality (kayfiyyah).',
            'Positive affirmation (ithbāt), human analogy (tamthīl), and reward.'
          ],
          a: 0,
          exp: 'Under Ibn al-ʿUthaymīn’s Second Rule, every Divine Name refers to (1) Allāh’s Essence (adh-Dhāt), (2) the Attribute contained in the name (e.g., mercy in ar-Raḥmān), and (3) the Consequential Effect (al-Athar) on creation when the name is transitive (mutaʿaddī).',
          ref: 'RoF p. 10 · Midterm Q5'
        },
        {
          q: 'Which forbidden error occurs when a person mentally imagines a specific physical structure or "how" for Allāh’s attribute WITHOUT directly comparing it to a particular creature?',
          tag: 'Unit 1 · L1–2',
          opts: [
            'Taʿṭīl (denial/stripping of attributes)',
            'Taḥrīf (distorting textual meaning)',
            'Tamthīl (likening to creation)',
            'Takyīf (specifying/imagining modality)'
          ],
          a: 3,
          exp: 'Exam trap: Tamthīl is comparing Allāh’s attribute to a creature’s attribute (e.g., "Allāh’s hand is like a human hand"). Takyīf is imagining or asking about a specific modality ("how") even without naming a creature. Both are forbidden because human imagination is bound by sensory experience of created matter.',
          ref: 'RoF pp. 11–12 · Midterm Q10'
        },
        {
          q: 'How should an attribute that represents perfection in one context and deficiency in another—such as plotting (makr) or scheming (kayd)—be treated in creed?',
          tag: 'Unit 1 · L1–2',
          opts: [
            'Negated from Allāh under all circumstances.',
            'Affirmed unconditionally in every context.',
            'Affirmed where it shows power and just retaliation against oppressors, and negated in all other situations.',
            'Reinterpreted purely as a figure of speech for human psychology.'
          ],
          a: 2,
          exp: 'Pure deficiencies (death, ignorance, inability) are negated absolutely. Contextual attributes like plotting or scheming are neither affirmed nor negated absolutely: they are affirmed when reciprocating against plotters/oppressors (e.g., "They plot and Allāh plots," 8:30) and negated otherwise.',
          ref: 'RoF pp. 10–11 · Midterm Q7'
        },
        {
          q: 'True or False: When the Qurʾān negates a negative attribute (Ṣifah Salbiyyah) from Allāh—such as oppression or fatigue—creed requires only denying the flaw, without affirming any opposite perfection.',
          tag: 'Unit 1 · L1–2',
          opts: ['True', 'False'],
          a: 1,
          exp: 'False. Negation in the Qurʾān is never bare negation; denying a negative attribute (e.g., oppression, sleep, fatigue) simultaneously requires affirming the absolute perfection of its opposing positive attribute (e.g., perfect justice, eternal vigilance and power).',
          ref: 'RoF p. 11 · Midterm Q8'
        },
        {
          q: 'In Shaykh al-ʿUthaymīn’s four-step refutation of the Muʿaṭṭilah (those who deny or distort Allāh’s attributes), what is the core foundational rule linking Allāh’s Essence and His Attributes?',
          tag: 'Unit 1 · L1–2',
          opts: [
            'Allāh’s Essence is comprehensible to reason, whereas His Attributes are purely metaphorical.',
            'Whatever is said concerning Allāh’s Essence may be said concerning His characteristics.',
            'Attributes of action must always be interpreted away as created effects.',
            'Negative attributes take precedence over affirmative attributes.'
          ],
          a: 1,
          exp: 'The 4 ways to refute the Muʿaṭṭilah are: (1) they contradict the ẓāhir of Qurʾān & Sunnah, (2) they contradict the Salaf, (3) they lack any sound dalīl, and (4) the rule: "Whatever is said concerning Allāh’s Essence may be said concerning His characteristics"—His Essence is real yet unlike creation, so His Attributes are real yet unlike created attributes.',
          ref: 'RoF pp. 12–13 · Midterm Q11'
        },

        /* ---------- UNIT 2 (L3–6 · RoF pp. 14–27) : 8 Questions ---------- */
        {
          q: 'Regarding beginning actions with the Basmalah, which statement is accurate according to the commentary?',
          tag: 'Unit 2 · L3–6',
          opts: [
            'The ḥadīth "Every important act not begun with Bismillāh is deformed (ajtar)" is authentic, and reciting Basmalah before entering the bathroom is Sunnah.',
            'The "ajtar" ḥadīth is weak (ḍaʿīf), and adding Basmalah before entering the bathroom is NOT authentic; however, Basmalah is mustaḥabb based on authentic narrations for wuḍūʾ, eating, and intimacy.',
            'Basmalah is obligatory (wājib) before every worldly act, proven solely by al-Khaṭīb’s narration.',
            'Basmalah is only authentic before eating and is an innovation before wuḍūʾ.'
          ],
          a: 1,
          exp: 'Classic exam trap: The general "ajtar" ḥadīth collected by al-Khaṭīb is NOT authentic (Irwāʾ al-Ghalīl 1:29–30), and adding Basmalah before entering the bathroom is NOT authentic (Tamām al-Minnah). Yet starting with Allāh’s name is established as mustaḥabb via authentic narrations for wuḍūʾ, eating, and sexual relations.',
          ref: 'RoF pp. 14–15 · Midterm Q12'
        },
        {
          q: 'Which distinction accurately contrasts the Divine Names ar-Raḥmān and ar-Raḥīm?',
          tag: 'Unit 2 · L3–6',
          opts: [
            'ar-Raḥīm is exclusive to Allāh and denotes universal mercy; ar-Raḥmān denotes mercy only for believers.',
            'Both names are exclusive to Allāh and cannot appear in indefinite form for any human.',
            'ar-Raḥmān is exclusive to Allāh and denotes all-encompassing universal mercy to all creation; ar-Raḥīm denotes specific mercy for the believers and can be used metaphorically in indefinite form for humans.',
            'ar-Raḥmān refers to worldly sustenance only, whereas ar-Raḥīm refers only to forgiveness on the Day of Judgment.'
          ],
          a: 2,
          exp: 'ar-Raḥmān belongs exclusively to Allāh (never applied to creation) and signifies His universal mercy embracing believers and disbelievers alike. ar-Raḥīm signifies the specialized mercy reserved for believers (33:43) and can describe humans in a limited sense (e.g., the Prophet ﷺ in 9:128).',
          ref: 'RoF pp. 15–16 · Midterm Q15'
        },
        {
          q: 'Why is the human mind incapable of imagining Allāh’s Essence (Dhāt) even though imagination can conjure mythical creatures like a unicorn?',
          tag: 'Unit 2 · L3–6',
          opts: [
            'Because human imagination can only recombine sensory composites of created things already witnessed, and the finite mind cannot encompass the Uncreated Infinite.',
            'Because Allāh’s Essence has no real existence outside human thought.',
            'Because imagining Allāh is only forbidden in this world, though the mind can fully encompass Him mathematically.',
            'Because Arabic lacks nouns to convey any real meaning of Allāh’s attributes.'
          ],
          a: 0,
          exp: 'Human imagination works like a collage—combining horse, stag, lion, or narwhal parts already perceived by the senses. Because Allāh is Uncreated with nothing like Him (42:11), the finite mind has zero sensory reference and cannot encompass the Infinite.',
          ref: 'RoF pp. 16–18 · Midterm Q17'
        },
        {
          q: 'In the three categories/rules of Taʾwīl (interpretation), how is diverting a text from its apparent meaning based on vain desires—with some Arabic linguistic basis, yet WITHOUT attributing deficiency to Allāh—classified?',
          tag: 'Unit 2 · L3–6',
          opts: [
            'Explicit disbelief (Kufr)',
            'Permissible ijtihād',
            'Sin (Maʿṣiyah), not Kufr',
            'Ḥaqīqah (true ultimate reality known to Allāh alone)'
          ],
          a: 2,
          exp: 'The 3 categories of Taʾwīl: (1) Diverting a text to imply deficiency/imperfection in Allāh = Kufr (disbelief); (2) Diverting a text out of desires/fanaticism with some Arabic linguistic basis without implying deficiency = Maʿṣiyah (sin); (3) Taʾwīl meaning the actual reality/outcome (e.g., Day of Judgment in 3:7) = known to Allāh alone.',
          ref: 'RoF pp. 19–21 · Midterm Q19'
        },
        {
          q: 'True or False: Whether a Sharīʿah text is "clear" (Muḥkam) or "obscure" (Mutashābih) can be relative to a reader’s Arabic proficiency and depth of knowledge.',
          tag: 'Unit 2 · L3–6',
          opts: ['True', 'False'],
          a: 0,
          exp: 'True. Clarity and obscurity are relative: what seems obscure to a layperson or innovator due to limited linguistic or textual knowledge may be completely clear to those firmly grounded in knowledge (ar-rāsikhūn fil-ʿilm).',
          ref: 'RoF pp. 21–22 · Midterm Q20–21'
        },
        {
          q: 'Which righteous Umayyad Caliph banned the public cursing of ʿAlī on pulpits, ordered the first official compilation of Ḥadīth, and said: "Stop where the people [the Companions] stopped, for they stopped based on knowledge..."?',
          tag: 'Unit 2 · L3–6',
          opts: [
            'Imām Aḥmad ibn Ḥanbal',
            'ʿUmar ibn ʿAbd al-ʿAzīz',
            'Imām al-Awzāʿī',
            'Abū Bakr al-Athramī'
          ],
          a: 1,
          exp: 'ʿUmar ibn ʿAbd al-ʿAzīz (d. 720 CE) is known for his piety/justice (often called the 5th Rightly Guided Caliph), banning the cursing of ʿAlī on pulpits, ordering the official compilation of ḥadīth under az-Zuhrī, and authoring the famous counsel to halt at the boundaries of the Ṣaḥābah.',
          ref: 'RoF pp. 24–25 · Midterm Q25–26'
        },
        {
          q: 'Who was Imām al-Awzāʿī, where was he from, and why did his madhhab eventually disappear?',
          tag: 'Unit 2 · L3–6',
          opts: [
            'Jurist of Madīnah; disappeared after being outlawed during the Miḥnah.',
            'Jurist of Kūfah; absorbed completely into the Shāfiʿī school.',
            'Supreme jurist of Syria (Shām); disappeared because his students did not systematically compile and codify his rulings into a formal school.',
            'Scholar of Baghdad; disappeared because he wrote no works on creed or law.'
          ],
          a: 2,
          exp: 'ʿAbd ar-Raḥmān al-Awzāʿī (d. 774 CE) was the great Imām of Syria (Shām). His madhhab vanished because his students did not codify and institutionalize his legal rulings like the four surviving schools. He famously warned: "Beware of people’s opinions even if they beautify them with speech."',
          ref: 'RoF pp. 25–26 · Midterm Q27–28'
        },
        {
          q: 'How did al-Athramī (student of Imām Aḥmad) silence speculative innovators regarding Allāh’s Attributes?',
          tag: 'Unit 2 · L3–6',
          opts: [
            'He asked whether the Prophet ﷺ and the four Rightly Guided Caliphs knew what the innovators claimed and remained silent—proving "sufficient for you is what was sufficient for them."',
            'He challenged them to a formal Aristotelian syllogism competition in Baghdad.',
            'He conceded that the Ṣaḥābah were unaware of creed and relied only on later kalām.',
            'He cited a weak ḥadīth prohibiting the study of Arabic grammar.'
          ],
          a: 0,
          exp: 'al-Athramī trapped the innovators with a dilemma: did the Prophet ﷺ, Abū Bakr, ʿUmar, ʿUthmān, and ʿAlī know your view? When they admitted the Ṣaḥābah knew revelation yet never called people to speculative kalām, he replied: "Then sufficient for you is what was sufficient for them!"',
          ref: 'RoF pp. 26–27 · Midterm Q29'
        },

        /* ---------- UNIT 3 (L7–9 · RoF pp. 28–59) : 8 Questions ---------- */
        {
          q: 'Which grouping correctly classifies the attributes listed in Midterm Q30 into Dhātiyyah (Essential) vs. Fiʿliyyah (Active/Voluntary)?',
          tag: 'Unit 3 · L7–9',
          opts: [
            'Dhātiyyah: Coming, Pleasure, Loving, Anger · Fiʿliyyah: Face, Hands, Self',
            'Dhātiyyah: Face, Hands, Self · Fiʿliyyah: Coming, Pleasure, Loving, Anger',
            'All seven are exclusively Dhātiyyah because Allāh never changes.',
            'All seven are exclusively Fiʿliyyah because they are mentioned in verses.'
          ],
          a: 1,
          exp: 'Face (Wajh), Two Hands (Yadān), and Self (Nafs) are Ṣifāt Dhātiyyah—eternally inherent to Allāh’s Essence and never separate from Him. Coming (Majīʾ/Ityān), Pleasure (Riḍā), Loving (Maḥabbah), and Anger (Ghaḍab) are Ṣifāt Fiʿliyyah—tied to His Will and occurring when and how He wills.',
          ref: 'RoF pp. 28–34 · Midterm Q30'
        },
        {
          q: 'How is the Divine Attribute of Speech (Kalām) classified according to Ahlus-Sunnah?',
          tag: 'Unit 3 · L7–9',
          opts: [
            'Purely Dhātiyyah; Allāh spoke once in eternity and cannot speak at specific times.',
            'Purely Fiʿliyyah; Allāh acquired the ability to speak only after creating Mūsā.',
            'Both Dhātiyyah (in origin/ability, as He is eternally a Speaker) and Fiʿliyyah (in individual instances, speaking when and what He wills with real letters and sound).',
            'Neither Dhātiyyah nor Fiʿliyyah; it is a created sound placed in Gabriel.'
          ],
          a: 2,
          exp: 'Speech is a classic midterm trap: it is Dhātiyyah in origin (Allāh has always been characterized with Speech, since muteness is a defect) AND Fiʿliyyah in its individual occurrences (He speaks whenever He wills, to whom He wills, with real words and voice—e.g., to Mūsā and on the Day of Judgment).',
          ref: 'RoF pp. 47–51 · Midterm Q38'
        },
        {
          q: 'How do the Muʿtazilites and the Ashʿarites differ on the Divine Attribute of Speech (Kalām) and the Qurʾān?',
          tag: 'Unit 3 · L7–9',
          opts: [
            'Muʿtazilites say the Qurʾān is uncreated; Ashʿarites say it is created.',
            'Muʿtazilites say Allāh’s speech/Qurʾān is created (makhlūq); Ashʿarites say Allāh has an eternal internal meaning without letters or sound (Kalām Nafsī) and the Arabic Qurʾān is a created expression (ʿibārah) of it.',
            'Both sects affirm that Allāh speaks with real letters and voice whenever He wills.',
            'Ashʿarites affirm real letters and voice, while Muʿtazilites teach Kalām Nafsī.'
          ],
          a: 1,
          exp: 'Muʿtazilites (and Jahmites) claim the Qurʾān is entirely created. Ashʿarites invent Kalām Nafsī—an eternal internal meaning without letters or sound—making the Arabic Qurʾān we recite a created expression (ʿibārah). Ahlus-Sunnah affirm the Qurʾān is Allāh’s uncreated spoken Word, and Ibn Qudāmah refutes Kalām Nafsī with 6 proofs (e.g., it is heard in 9:6, written in Muṣḥafs, and divided into sūrahs/nāsikh-mansūkh).',
          ref: 'RoF pp. 48–54 · Midterm Q39–41'
        },
        {
          q: 'How do the Ashʿarites and Muʿtazilites interpret Allāh’s "Pleasure" (Riḍā) and "Anger" (Ghaḍab), and how do they handle the ḥadīth of Descent (Nuzūl)?',
          tag: 'Unit 3 · L7–9',
          opts: [
            'Muʿtazilites deny them and interpret them as reward/punishment; Ashʿarites interpret them as eternal will to reward/punish, and reinterpret Nuzūl as the descent of His mercy, angels, or command.',
            'Both affirm real anger and literal descent of Allāh’s Essence without asking how.',
            'Ashʿarites deny Allah has any Will, while Muʿtazilites affirm literal Nuzūl.',
            'Both sects reject Ṣaḥīḥ al-Bukhārī on Nuzūl as fabricated.'
          ],
          a: 0,
          exp: 'Fearing emotional change or physical motion, Muʿtazilites reduce Riḍā/Ghaḍab to reward/punishment; Ashʿarites reduce them to Allāh’s eternal will to reward/punish, and reinterpret Nuzūl as the descent of mercy/angels/command. Ahlus-Sunnah affirm real pleasure, anger, and descent befitting His Majesty without takyīf or tamthīl.',
          ref: 'RoF pp. 32–39 · Midterm Q31–32'
        },
        {
          q: 'What exact four-part rule did Imām Mālik ibn Anas state before expelling the man who asked "how" Allāh rose over the Throne (al-istiwāʾ)?',
          tag: 'Unit 3 · L7–9',
          opts: [
            '"Istiwāʾ means conquest (istawlā), the how is known to scholars, believing is optional, and asking is praiseworthy."',
            '"Istiwāʾ is unknown, the how is known, believing is recommended, and asking is permissible."',
            '"The istiwāʾ is known, the how is incomprehensible, believing in it is obligatory, and asking about it [the how] is an innovation (bidʿah)."',
            '"Istiwāʾ is purely metaphorical, and no attribute can be affirmed literally."'
          ],
          a: 2,
          exp: 'Imām Mālik’s golden rule: "Al-istiwāʾ maʿlūm, wal-kayf majhūl, wal-īmān bihi wājib, was-suʾāl ʿanhu bidʿah." Note also why interpreting istiwāʾ as istawlā (conquest) is false: conquest implies the Throne previously belonged to someone else or required a struggle!',
          ref: 'RoF pp. 45–47 · Midterm Q36–37'
        },
        {
          q: 'What are the two Arabic meanings of as-Samīʿ (All-Hearing), and which of them is appropriate for Allāh?',
          tag: 'Unit 3 · L7–9',
          opts: [
            '1) Perceiving all sounds (al-idrāk) and 2) Answering supplications (al-istijābah) — BOTH are appropriate and affirmed for Allāh.',
            '1) Perceiving sounds and 2) Physical ear anatomy — only the first is affirmed.',
            '1) Answering supplications and 2) Metaphorical insight — perceiving sounds is denied.',
            '1) Silent internal awareness and 2) Obedience — neither is literal.'
          ],
          a: 0,
          exp: 'as-Samīʿ carries two authentic meanings: (1) al-Idrāk (perceiving every audible sound, secret or loud) and (2) al-Istijābah (answering duʿāʾ, as in 14:39: "My Lord is the Hearer of supplication"). Both are affirmed for Allāh in a manner befitting His perfection.',
          ref: 'RoF pp. 43–44 · Midterm Q35'
        },
        {
          q: 'When deniers of Seeing Allāh (the Jahmites, Muʿtazilites, and Khawārij) cite Sūrah al-Anʿām 6:103 ("Vision cannot comprehend Him"), how does Ahlus-Sunnah refute them?',
          tag: 'Unit 3 · L7–9',
          opts: [
            'By declaring 6:103 abrogated by 75:22–23.',
            'By proving that idrāk ("comprehend") means complete encompassing (iḥāṭah), not mere seeing (ruʾyah)—and that the ḥadīth of the full moon compares the clarity of seeing, NOT Allāh to the moon.',
            'By agreeing that Allāh cannot be seen with physical eyes, only known intellectually.',
            'By stating 6:103 applies only to angels, never to humans in Paradise.'
          ],
          a: 1,
          exp: 'In Arabic, idrāk = total encompassing (iḥāṭah). Believers WILL see Allāh with their eyes in Paradise (Q. 75:22–23; Bukhārī/Muslim), without encompassing Him. And the ḥadīth "you will see your Lord as you see the full moon" compares the act of seeing (clear, uncrowded), NOT Allāh’s Essence to the moon.',
          ref: 'RoF pp. 54–58 · Midterm Q42–44'
        },
        {
          q: 'True or False: Authentic evidence—including Abū Dharr’s ḥadīth in Ṣaḥīḥ Muslim ("Nūrun annā arāhu" — Light, how could I see Him?) and ʿĀʾishah’s statement—establishes that Prophet Muḥammad ﷺ did NOT physically see Allāh during the Miʿrāj.',
          tag: 'Unit 3 · L7–9',
          opts: ['True', 'False'],
          a: 0,
          exp: 'True. When Abū Dharr asked the Prophet ﷺ if he saw his Lord during the Miʿrāj, he replied: "Nūrun annā arāhu" (There was light/a veil of light—how could I see Him?), and ʿĀʾishah affirmed he did not physically see Allāh in this life (citing 6:103).',
          ref: 'RoF pp. 58–59 · Midterm Q45'
        },

        /* ---------- UNIT 4 (L10–13 · RoF pp. 60–71 + Qadar Q139/152/155) : 7 Questions ---------- */
        {
          q: 'When the terms Qaḍāʾ and Qadar are mentioned together in the same context, what is the precise distinction between them—and what is Ahlus-Sunnah’s view of the human soul (Rūḥ)?',
          tag: 'Unit 4 · L10–13',
          opts: [
            'Qadar is executive fulfillment in time; Qaḍāʾ is eternal pre-ordainment; the soul is an uncreated part of Allāh.',
            'Qadar is eternal pre-ordainment/measurement; Qaḍāʾ is the executive materialization in time; the human soul is a created entity distinct from Allāh.',
            'They always have opposite meanings even when used separately; the soul is eternal.',
            'Qadar applies only to believers; Qaḍāʾ applies only to disbelievers.'
          ],
          a: 1,
          exp: 'When mentioned separately, Qaḍāʾ and Qadar are synonymous; together, Qadar = eternal pre-ordainment/measurement, and Qaḍāʾ = executive fulfillment in reality. Also, the human soul (Rūḥ/Nafs) is strictly a CREATED entity ("My Spirit" in 38:72 is an honorific attribution like "House of Allāh").',
          ref: 'RoF pp. 67–71 · Midterm Q46'
        },
        {
          q: 'What is the correct sequence of the Four Levels (Components) of Belief in Qadar?',
          tag: 'Unit 4 · L10–13',
          opts: [
            'Creation (Khalq) → Will (Mashīʾah) → Knowledge (ʿIlm) → Recording (Kitābah)',
            'Recording (Kitābah) → Knowledge (ʿIlm) → Creation (Khalq) → Will (Mashīʾah)',
            'Knowledge (ʿIlm) → Recording (Kitābah) → Will (Mashīʾah) → Creation (Khalq)',
            'Will (Mashīʾah) → Knowledge (ʿIlm) → Recording (Kitābah) → Compulsion (Jabr)'
          ],
          a: 2,
          exp: 'The 4 Levels of Qadar: (1) al-ʿIlm (eternal all-encompassing Knowledge), (2) al-Kitābah (Recording in al-Lawḥ al-Maḥfūẓ 50,000 years before creating heavens and earth), (3) al-Mashīʾah (universal executive Will & Power), and (4) al-Khalq (Allāh creating all things, including human deeds and choices).',
          ref: 'Qadar Q139 · Midterm Q47'
        },
        {
          q: 'Which matching correctly links the deviant groups on Qadar to their ideological/Greek/historical roots?',
          tag: 'Unit 4 · L10–13',
          opts: [
            'Qadariyyah (free-will extremists denying Qadar) → Magians/Zoroastrians; Jabriyyah (fatalists denying human choice) → Greek determinism; Christian theologians → Qadariyyah.',
            'Jabriyyah → Magians/Zoroastrians; Qadariyyah → Greek fatalism; Christian theologians → Jabriyyah.',
            'Qadariyyah → Stoic determinism; Jabriyyah → Murjiʾah; Christian theologians → Ahlus-Sunnah.',
            'Both Qadariyyah and Jabriyyah trace directly to the Ṣaḥābah.'
          ],
          a: 0,
          exp: 'Exam trap! Qadariyyah deny Qadar and claim humans create their own deeds independently—making them the "Magians (Zoroastrians) of this Ummah" (twin-creator dualism). Jabriyyah deny human choice completely—rooted in Greek philosophical determinism/fatalism. Christian theologians largely fell into the Qadariyyah camp (radical free will) to avoid attributing evil to God.',
          ref: 'Qadar Q155 · Midterm Q48–49'
        },
        {
          q: 'Which statement accurately describes how the Two Types of Divine Will (al-Irādah al-Kawniyyah vs. al-Irādah ash-Sharʿiyyah) operate in human acts?',
          tag: 'Unit 4 · L10–13',
          opts: [
            'In acts of obedience (e.g., ṣalāh), only Sharʿiyyah operates; in sin, both Wills operate.',
            'In acts of obedience, BOTH Kawniyyah and Sharʿiyyah operate; in acts of sin/kufr, ONLY Kawniyyah operates (Allāh permits it to happen, though He forbids and dislikes it via Sharʿiyyah).',
            'Kawniyyah can be resisted by human free will, while Sharʿiyyah happens inevitably.',
            'Both Wills are identical in every respect.'
          ],
          a: 1,
          exp: 'al-Irādah al-Kawniyyah (Universal/Creative Will) governs everything that occurs (inevitable; covers good and evil). al-Irādah ash-Sharʿiyyah (Legislative/Prescriptive Will) governs what Allāh loves and commands (may be obeyed or disobeyed). Obedience = BOTH Wills; Disobedience = ONLY Kawniyyah.',
          ref: 'Qadar Q152/Q155 · Midterm Q51–52'
        },
        {
          q: 'Why does Allāh’s Wisdom reject creating anything 100% evil from all aspects, and why did He create Iblīs despite knowing he would rebel?',
          tag: 'Unit 4 · L10–13',
          opts: [
            'Because Allāh’s power was limited when creating Iblīs.',
            'Because everything Allāh decrees serves higher wisdoms—testing faith, distinguishing the sincere, opening the door to repentance and jihād, and manifesting His Names of Justice, Mercy, and Forgiveness.',
            'Because Iblīs was created with zero choice under Jabriyyah determinism.',
            'Because evil is an uncreated force independent of Allāh.'
          ],
          a: 1,
          exp: 'As al-Ḥakīm, Allāh never creates pure, purposeless evil. Even Iblīs and trials serve overriding wisdoms: testing mankind, cultivating patience/repentance/jihād, and manifesting Divine attributes of Justice, Protection, and Forgiveness.',
          ref: 'Qadar Q152 · Midterm Q50, Q53'
        },
        {
          q: 'True or False: In the Prophet’s ﷺ duʿāʾ "All good is in Your hands and evil is not attributable to You" (Q152), evil resides directly within Allāh’s own actions rather than in created consequences.',
          tag: 'Unit 4 · L10–13',
          opts: ['True', 'False'],
          a: 1,
          exp: 'False. Every action emanating directly from Allāh is pure good, justice, and wisdom. Evil exists only relatively in the created outcomes/consequences experienced due to human earnings (kasb) or trials—never attributable to Allāh directly.',
          ref: 'Qadar Q152 · Midterm Q50'
        },
        {
          q: 'Which of the following proves that Qadar CANNOT be used as an excuse to justify sin?',
          tag: 'Unit 4 · L10–13',
          opts: [
            'The Prophet ﷺ commanded "Act, for each is facilitated for what he was created for," and Allāh condemned Iblīs and the polytheists for blame-shifting onto decree ("Because You sent me astray" / "If Allāh had willed, we would not have committed shirk").',
            'Human beings have no awareness of choice between voluntary movement and involuntary trembling.',
            'Allāh holds humans accountable even for things completely outside their capacity.',
            'Sins happen outside Allāh’s knowledge, so Qadar does not apply to sins.'
          ],
          a: 0,
          exp: 'Qadar is NEVER an excuse for sin: (1) The Prophet ﷺ commanded action ("Act, for each is facilitated..."); (2) Allāh holds souls accountable only within their capacity and real choice; (3) Iblīs ("Because You sent me astray") and mushrikīn (6:148) were condemned for using decree as a pretext, whereas Ādam and believers said "We have wronged ourselves"; (4) Humans instinctively distinguish voluntary acts from involuntary tremors.',
          ref: 'Qadar Q155 · Midterm Q55'
        }
      ]
    },
    cards: [
      [
        'Top 10 Arabic Terms to Memorize',
        'Tawqīfī, Taḥrīf, Taʿṭīl, Tamthīl, Takyīf, Dhātiyyah vs Fiʿliyyah, Muḥkam vs Mutashābih, Kalām Nafsī, Idrāk, Kawniyyah vs Sharʿiyyah.',
        [
          'Tawqīfī (توقيفي): Fixed solely by revelation (Qurʾān & authentic Sunnah). Applies to all Names and Attributes of Allāh—never derived by human reason (ʿaql).',
          'Taḥrīf (تحريف): Distorting or twisting a text away from its obvious Arabic linguistic meaning (ẓāhir) without authentic proof (e.g., twisting Two Hands to "power").',
          'Taʿṭīl (تعطيل): Denying or emptying Allāh’s Names/Attributes of their true meanings (the core error of the Muʿaṭṭilah / Jahmiyyah).',
          'Tamthīl (تمثيل): Likening Allāh’s attribute to a created attribute (e.g., "His hand is like my hand")—explicitly forbidden by Q. 42:11.',
          'Takyīf (تكييف): Asking "how" or mentally imagining a specific modality/structure for Allāh’s attribute even without comparing it to a specific creature.',
          'Ṣifāt Dhātiyyah vs. Fiʿliyyah: Dhātiyyah = eternally inseparable from Allāh’s Essence (Life, Knowledge, Face, Hands, Self, Hearing, Sight). Fiʿliyyah = tied to His Will and action (Istiwāʾ, Coming, Descent, Pleasure, Anger, Laughter). Speech (Kalām) is BOTH!',
          'Muḥkam vs. Mutashābih: Muḥkam = clear, unequivocal texts; Mutashābih = texts whose modality/reality is beyond human grasp (clarity/obscurity can also be relative to the reader’s knowledge).',
          'Kalām Nafsī (كلام نفسي): The Ashʿarite claim that Allāh’s speech is one eternal internal meaning without letters or sound, making the Arabic Qurʾān a created expression (ʿibārah). Refuted by Ibn Qudāmah’s 6 proofs.',
          'Idrāk vs. Ruʾyah: In Q. 6:103, idrāk = complete encompassing (iḥāṭah), which vision cannot do; ruʾyah = real seeing in Paradise (Q. 75:22–23), which is affirmed.',
          'Irādah Kawniyyah vs. Sharʿiyyah: Kawniyyah = Universal Creative Will (everything that happens, good or bad); Sharʿiyyah = Legislative Prescriptive Will (what Allāh loves and commands).'
        ]
      ],
      [
        'Scholar-to-Quote Matching Table',
        'Match each Imām/scholar (Mālik, Aḥmad, Shāfiʿī, ʿUmar b. ʿAbd al-ʿAzīz, al-Awzāʿī, al-Athramī) to his exact exam quote & role.',
        [
          'Exam Tip: Questions Q22–Q29 & Q37 test whether you can identify WHO said WHICH quote and WHY—especially Mālik on Istiwāʾ, ʿUmar II on stopping where the Ṣaḥābah stopped, al-Awzāʿī on Syrian fiqh & beautified opinions, and al-Athramī’s rhetorical question.'
        ],
        {
          visual: {
            kind: 'matrix',
            cols: ['Scholar', 'Identity / Era', 'Key Quote / Position on Exam'],
            rows: [
              ['Ibn Qudāmah al-Maqdisī', 'Born 1146 CE in Jammāʿīl (Nablus, Palestine); Ḥanbalī Imām', 'Author of Lumʿat al-Iʿtiqād & al-Mughnī; gives 6 proofs refuting Kalām Nafsī.'],
              ['Ibn al-ʿUthaymīn', 'Born 1347 AH in ʿUnayzah; Council of Eminent Scholars', 'Commentator on RoF; authored al-Qawāʿid al-Muthlā (4 Rules on Asmāʾ wa-Ṣifāt).'],
              ['Imām Mālik ibn Anas', 'd. 179 AH; Imām of Madīnah (Dār al-Hijrah)', '"Istiwāʾ is known, the how is incomprehensible, believing in it is obligatory, and asking about it is bidʿah." Expelled the questioner.'],
              ['Imām Aḥmad ibn Ḥanbal', '780–855 CE; Imām of Ahlus-Sunnah, Ḥanbalī founder', 'Stood firm in the Miḥnah defending that the Qurʾān is the uncreated Speech of Allāh.'],
              ['Imām ash-Shāfiʿī', '767–820 CE; founder of Shāfiʿī madhhab', 'Condemned anyone who rejects or alters Allāh’s Names/Attributes after proof is established.'],
              ['ʿUmar ibn ʿAbd al-ʿAzīz', 'd. 720 CE; Umayyad Caliph ("5th Rāshid")', '"Stop where the people [Ṣaḥābah] stopped, for they stopped based on knowledge..." Banned cursing ʿAlī; ordered ḥadīth compilation.'],
              ['Imām al-Awzāʿī', 'd. 774 CE; jurist of Syria (Shām); madhhab uncodified', '"Beware of people’s opinions even if they beautify them with speech."'],
              ['Aḥmad al-Athramī', 'd. 896 CE; prominent student of Imām Aḥmad', '"Did the Messenger ﷺ, Abū Bakr, ʿUmar, ʿUthmān, and ʿAlī know it?... Sufficient for you is what was sufficient for them!"']
            ]
          }
        }
      ],
      [
        'Sects Cheat Sheet (Attributes & Qadar)',
        'Ahlus-Sunnah vs. Muʿaṭṭilah, Jahmiyyah, Muʿtazilah, Ashʿariyyah, Khawārij, Qadariyyah, Jabriyyah & Christians.',
        [
          'Exam Tip: Distinguish carefully between Muʿtazilah and Ashʿariyyah on (1) Pleasure/Anger, (2) Speech/Qurʾān, and (3) Ruʾyatullāh—and between Qadariyyah (Magian roots) and Jabriyyah (Greek determinism) on Qadar.'
        ],
        {
          visual: {
            kind: 'matrix',
            cols: ['Group / Sect', 'Attributes / Qurʾān / Ruʾyah', 'Qadar / Historical Root'],
            rows: [
              ['Ahlus-Sunnah (Salaf)', 'Affirm all texts literally without taḥrīf, taʿṭīl, takyīf, or tamthīl. Qurʾān = uncreated Speech (Dhātiyyah + Fiʿliyyah). Believers see Allāh in Paradise.', 'Golden mean: affirm all 4 levels of Qadar AND real accountable human choice.'],
              ['Jahmiyyah', 'Extreme taʿṭīl (strip all attributes); istiwāʾ = istawlā; Qurʾān created; deny Ruʾyatullāh.', 'Early determinist leanings (Jabriyyah roots).'],
              ['Muʿtazilah', 'Deny attributes (taʿṭīl); Pleasure = reward, Anger = punishment; Qurʾān = created; deny Ruʾyatullāh via 6:103.', 'Align with Qadariyyah on human creation of deeds ("People of Justice").'],
              ['Ashʿariyyah', 'Affirm 7 attributes only; Pleasure/Anger = eternal will to reward/punish; Nuzūl = angels/mercy; Speech = Kalām Nafsī (recited Qurʾān = created expression).', 'Kasb (acquisition) theory; distinct from Salaf on attributes & Kalām.'],
              ['Khawārij (extreme)', 'Deny Ruʾyatullāh in Paradise alongside Jahmiyyah & Muʿtazilah.', 'Extreme takfīr for major sins.'],
              ['Qadariyyah', '—', 'Deny Qadar; claim humans create their own deeds independently. Linked to Magians (Zoroastrian dualism).'],
              ['Jabriyyah', '—', 'Deny human will/choice; claim humans are forced like feathers in wind. Linked to Greek determinism/fatalism.'],
              ['Christian Theologians', 'Triune / incarnational deviations from Tawḥīd.', 'Fell into Qadariyyah (radical free will) to avoid making God responsible for evil.']
            ]
          }
        }
      ],
      [
        '4 Levels & 2 Wills of Qadar',
        'ʿIlm → Kitābah → Mashīʾah → Khalq + Kawniyyah vs. Sharʿiyyah 2×2 operation matrix + Iblīs & anti-fatalism rules.',
        [
          'Level 1 — al-ʿIlm (Knowledge): Allāh knows everything eternally—past, present, future, and how it will occur.',
          'Level 2 — al-Kitābah (Recording): Recorded in al-Lawḥ al-Maḥfūẓ 50,000 years before creating heavens and earth.',
          'Level 3 — al-Mashīʾah (Will & Power): Whatever Allāh wills happens; whatever He does not will never happens.',
          'Level 4 — al-Khalq (Creation): Allāh creates everything, including human beings, their real choices, and their deeds.',
          'Two Wills Matrix: Acts of Obedience (ṣalāh, īmān) = BOTH Kawniyyah (happened) + Sharʿiyyah (loved/commanded). Acts of Sin/Kufr = ONLY Kawniyyah (permitted for greater wisdom), NOT Sharʿiyyah (hated/forbidden).',
          'Why Evil & Iblīs Exist: Allāh’s direct acts are pure good; evil exists only in created consequences/kasb. Allāh’s wisdom rejects 100% pure evil—Iblīs & trials test sincerity and manifest Justice, Mercy, and Forgiveness.',
          'Why Qadar Never Excuses Sin: (1) "Act, for each is facilitated..."; (2) Accountability matches real choice/capacity; (3) Iblīs & mushrikīn condemned for blame-shifting; (4) Humans know voluntary acts vs. involuntary tremors.'
        ],
        {
          visual: {
            kind: 'matrix',
            cols: ['Human Act Type', 'Kawniyyah (Creative Will)', 'Sharʿiyyah (Legislative Will)', 'Example'],
            rows: [
              ['Obedience performed by believer', 'YES (occurred by Allāh’s will)', 'YES (loved & commanded)', 'Abū Bakr’s īmān, ṣalāh, charity'],
              ['Sin / Kufr that occurs', 'YES (permitted for higher wisdom)', 'NO (hated & forbidden)', 'Iblīs’s rebellion, Pharaoh’s kufr'],
              ['Obedience commanded but NOT done', 'NO (Allāh did not decree its occurrence)', 'YES (loved & commanded)', 'Abū Lahab’s faith (commanded, never occurred)'],
              ['Sin neither commanded nor done', 'NO', 'NO', 'What Allāh forbade and prevented']
            ]
          }
        }
      ]
    ],
    sum: 'Master the 4 Rules of Asmāʾ wa-Ṣifāt, the scholars & 3 rules of Taʾwīl, Dhātiyyah vs. Fiʿliyyah (plus Speech as both), Mālik’s Istiwāʾ rule, Ruʾyatullāh (6:103 idrāk vs. ruʾyah), and the 4 Levels & 2 Wills of Qadar to ace every trap on the IAQD 102 Midterm.'
  });

  /* =========================================================================
     2. ALL 56 MIDTERM STUDY QUESTIONS — ACTIVE RECALL DECK
     ========================================================================= */
  cur.ex('noel/aqeedah-2/midterm/midterm-56-questions', {
    title: '★ All 56 Midterm Study Questions — Active Recall Deck',
    k: 'Active Recall · Q1–56',
    blurb: 'All 56 official IOU Midterm Study Questions (Q1–Q56) as interactive self-test flashcards with Show Answer & Needs Review tracking.',
    intro: 'Every single official IOU Midterm Study Question (Q1–Q56 from Midterm Study Questions.pdf) turned into an interactive Active-Recall deck. Try answering in your head first, tap "Show answer", then mark "Got it ✓" or "Review ↻" and filter by "Needs review"!',
    visual: {
      kind: 'flashcards',
      id: 'iaqd102_midterm_56',
      title: 'Official IOU Midterm Study Questions (Q1–Q56)',
      items: [
        /* ---------- UNIT 1 (Q1–Q11) ---------- */
        {
          num: 'Q1',
          tag: 'Unit 1 · L1–2',
          q: 'Where was Ibn Qudaamah born and in what school of Islamic Law (math’hab) did he study?',
          a: 'Ibn Qudāmah al-Maqdisī was born in 1146 CE in the village of Jammāʿīl in Nablus, Palestine. He studied and became the leading authority of the Ḥanbalī school of Islamic law (madhhab).',
          ref: 'RoF p. 7'
        },
        {
          num: 'Q2',
          tag: 'Unit 1 · L1–2',
          q: 'What is obligatory regarding the texts of the Qur’aan and Sunnah in relationship to the meanings of Allah’s Names and Attributes?',
          a: 'It is obligatory to keep the implications of Allāh’s Names and Attributes according to their obvious Arabic linguistic meanings (ẓāhir) without distortion (taḥrīf) or denial (taʿṭīl), because the Qurʾān was revealed in clear Arabic and speaking about Allāh without revealed knowledge is forbidden (7:33).',
          ref: 'RoF pp. 8–9'
        },
        {
          num: 'Q3',
          tag: 'Unit 1 · L1–2',
          q: 'Explain what is meant by the statement, “All of Allah’s Names are Beautiful”?',
          a: 'Every one of Allāh’s Names represents absolute perfection and beauty with zero deficiency or imperfection—whether in its literal wording, the Divine Attribute it contains, or its consequential effect.',
          ref: 'RoF p. 9'
        },
        {
          num: 'Q4',
          tag: 'Unit 1 · L1–2',
          q: 'How many Names does Allah have and how are they determined?',
          a: 'Allāh’s Names are infinite (not limited to 99); He has Names known only to Him in the unseen knowledge, and the 99-names ḥadīth means memorizing and acting upon any 99 enters Paradise. They are determined solely by divine revelation (tawqīfī) through the Qurʾān and authentic Sunnah—never by human intellect (ʿaql).',
          ref: 'RoF pp. 9–10'
        },
        {
          num: 'Q5',
          tag: 'Unit 1 · L1–2',
          q: 'Briefly discuss what Allah’s Names refer to and what is meant by their effects.',
          a: 'Every Divine Name refers simultaneously to three things: (1) Allāh’s Essence (adh-Dhāt), (2) the Attribute (aṣ-Ṣifah) contained in it (e.g., greatness in al-ʿAẓīm), and (3) the Consequential Effect (al-Athar) when the name is transitive (mutaʿaddī)—such as ar-Raḥmān implying mercy bestowed upon creation.',
          ref: 'RoF p. 10'
        },
        {
          num: 'Q6',
          tag: 'Unit 1 · L1–2',
          q: 'Clarify what is meant by the statement: “All of Allah’s Attributes are attributes of perfection.”',
          a: 'All of Allāh’s Attributes (such as life, knowledge, power, hearing, sight, and wisdom) are transcendent attributes of absolute perfection and praise (ṣifāt kamāl wa thanāʾ) without any deficiency, weakness, or limitation.',
          ref: 'RoF p. 10'
        },
        {
          num: 'Q7',
          tag: 'Unit 1 · L1–2',
          q: 'What is to be done with an attribute that represents deficiency without any element of perfection or an attribute represents perfection from one aspect and imperfection from another?',
          a: 'An attribute of pure deficiency (e.g., death, ignorance, inability) is absolutely negated from Allāh. An attribute representing perfection in one context and deficiency in another (e.g., plotting or scheming) is neither affirmed nor negated absolutely: it is affirmed where it displays power and just retaliation against oppressors (Q. 8:30) and negated in all other contexts.',
          ref: 'RoF pp. 10–11'
        },
        {
          num: 'Q8',
          tag: 'Unit 1 · L1–2',
          q: 'Explain the meaning of the positive and negative attributes of Allah.',
          a: 'Positive (Thubūtiyyah) Attributes are those Allāh affirmed for Himself in revelation (life, knowledge, hearing), which must be affirmed befitting His majesty. Negative (Salbiyyah) Attributes are those Allāh negated from Himself (oppression, fatigue, sleep), which must be denied while firmly believing in the absolute perfection of their opposite positive attributes (e.g., perfect justice and power).',
          ref: 'RoF p. 11'
        },
        {
          num: 'Q9',
          tag: 'Unit 1 · L1–2',
          q: 'Briefly discuss the difference between personal and consequential affirmative attributes of Allah.',
          a: 'Personal (Dhātiyyah) Attributes are eternally and inseparably associated with Allāh’s Essence (e.g., hearing, sight, knowledge). Consequential (Fiʿliyyah) Attributes are tied to Allāh’s Will (mashīʾah)—if He wills, He does them, and if He wills, He does not (e.g., istiwāʾ above the Throne, descending). Speech (Kalām) is Dhātiyyah in origin and Fiʿliyyah in individual occurrences.',
          ref: 'RoF p. 11'
        },
        {
          num: 'Q10',
          tag: 'Unit 1 · L1–2',
          q: 'Is it possible to describe the hows about Allah’s Attributes?',
          a: 'No—it is impossible and forbidden. While the linguistic meaning is known in clear Arabic, the modality (kayfiyyah) is unknown to creation. Both Tamthīl (likening to creation) and Takyīf (imagining a specific physical structure without comparing to a creature) are forbidden because human imagination is bound by sensory experience of created things.',
          ref: 'RoF pp. 11–12'
        },
        {
          num: 'Q11',
          tag: 'Unit 1 · L1–2',
          q: 'Summarize the four ways to refute those who deny or misinterpret Allah’s Names and Attributes.',
          a: 'Deniers/distorters (al-Muʿaṭṭilah) are refuted in 4 ways: (1) They contradict the obvious meanings (ẓāhir) of Qurʾān and Sunnah; (2) They contradict the consensus and methodology of the Salaf; (3) They possess no authentic evidence (dalīl); (4) The core principle: "Whatever is said concerning Allāh’s Essence may be said concerning His characteristics"—His Essence is real and unlike creation, so His Attributes are real and unlike created attributes.',
          ref: 'RoF pp. 12–13'
        },

        /* ---------- UNIT 2 (Q12–Q29) ---------- */
        {
          num: 'Q12',
          tag: 'Unit 2 · L3–6',
          q: 'What is the evidence for beginning every act with the Basmalah?',
          a: 'Although the general ḥadīth "Every act of importance not begun with Bismillāh is deformed (ajtar)" is unauthentic (ḍaʿīf), starting deeds with the Basmalah is mustaḥabb based on numerous authentic narrations for specific acts: wuḍūʾ (Abū Dāwūd, Ibn Mājah, Tirmidhī), eating (Abū Dāwūd, Tirmidhī), and sexual relations (Ṣaḥīḥ Muslim). Note: adding Basmalah before entering the bathroom is NOT authentic.',
          ref: 'RoF pp. 14–15'
        },
        {
          num: 'Q13',
          tag: 'Unit 2 · L3–6',
          q: 'Why did Ibn Qudaamah mention in his introduction that Allah’s knowledge is everywhere?',
          a: 'To affirm Allāh’s absolute omniscience and encompassment over all things: while His Essence (Dhāt) is transcendent above His Throne (istiwāʾ), His knowledge, awareness, and sight encompass every atom, secret, and unspoken thought across the entire universe.',
          ref: 'RoF pp. 15–16'
        },
        {
          num: 'Q14',
          tag: 'Unit 2 · L3–6',
          q: 'Explain which of Allah’s attributes is affirmed by denying that Allah can become too busy.',
          a: 'Denying that Allāh can become too busy or fatigued (e.g., Q. 50:38; 57:4) affirms His absolute, infinite Power (Qudrah) and perfect Knowledge (ʿIlm)—proving that managing countless affairs simultaneously never tires, burdens, or distracts Him.',
          ref: 'RoF pp. 15–16'
        },
        {
          num: 'Q15',
          tag: 'Unit 2 · L3–6',
          q: 'Clarify the difference between the Names ar-Rahmaan and ar-Raheem.',
          a: 'ar-Raḥmān is exclusive to Allāh (never used for humans) and denotes His all-encompassing, universal mercy toward all creation (believers and disbelievers). ar-Raḥīm denotes the specific mercy reserved for the believers (33:43), and can be used in indefinite form for humans in a limited sense (e.g., describing the Prophet ﷺ in 9:128).',
          ref: 'RoF pp. 15–16'
        },
        {
          num: 'Q16',
          tag: 'Unit 2 · L3–6',
          q: 'Briefly discuss how Allah’s wisdom is manifest in His creatures.',
          a: 'Allāh’s Wisdom (Ḥikmah) is manifest in creating the heavens, earth, and all creatures with purposeful design, balance, and utility—refuting the claim that creation was made in sport or vain purposelessness without divine guidance through prophets (Q. 21:16).',
          ref: 'RoF pp. 16–17'
        },
        {
          num: 'Q17',
          tag: 'Unit 2 · L3–6',
          q: 'Why are human minds unable to imagine Allah’s essence when human imagination is capable of imagining virtually anything?',
          a: 'Human imagination relies entirely on sensory data and recombining composites of created things already seen (e.g., imagining a unicorn by stitching together horse, stag, lion, and narwhal parts). Because Allāh is the Uncreated Creator with no likeness (42:11), the finite human mind cannot grasp or encompass the Infinite.',
          ref: 'RoF pp. 16–18'
        },
        {
          num: 'Q18',
          tag: 'Unit 2 · L3–6',
          q: 'What is the correct position regarding Allah’s Attributes mentioned in the Qur’aan and authentic Sunnah?',
          a: 'The position of Ahlus-Sunnah wal-Jamāʿah is to affirm all Names and Attributes proven in the Qurʾān and authentic Sunnah according to their true, apparent meanings befitting Allāh’s majesty—without taʿṭīl (denial), taḥrīf (distortion), takyīf (asking how), or tamthīl (likening to creation).',
          ref: 'RoF pp. 18–19'
        },
        {
          num: 'Q19',
          tag: 'Unit 2 · L3–6',
          q: 'Identify and briefly explain the three main rules concerning interpretation (ta’weel) of Allah’s Names and Attributes.',
          a: '(1) Disbelief (Kufr): Diverting a text from its apparent meaning to something that attributes deficiency or imperfection to Allāh. (2) Sin (Maʿṣiyah): Diverting a text out of vain desires/fanaticism with some Arabic linguistic basis, without attributing deficiency to Allāh. (3) True Reality (Ḥaqīqah): Taʾwīl meaning the actual ultimate outcome/reality (e.g., of the Last Day), known to Allāh alone (3:7).',
          ref: 'RoF pp. 19–21'
        },
        {
          num: 'Q20',
          tag: 'Unit 2 · L3–6',
          q: 'Explain the two categories into which texts from the Qur’aan and Sunnah addressing the Divine Attributes may be divided.',
          a: '(1) Clear (Muḥkam): Texts whose linguistic expressions and meanings are unequivocal and must be affirmed as they stand. (2) Obscure (Mutashābih): Texts whose precise modality or ultimate details lie beyond human comprehension, which must be believed in while delegating their exact reality/how to Allāh ("We believe in it; all of it is from our Lord," 3:7).',
          ref: 'RoF pp. 19–22'
        },
        {
          num: 'Q21',
          tag: 'Unit 2 · L3–6',
          q: 'Discuss the relative nature of clarity and obscurity regarding Sharee’ah texts.',
          a: 'Clarity and obscurity are relative to the reader’s Arabic linguistic mastery, breadth of textual knowledge, and guidance: what appears obscure to a layperson or innovator may be completely clear to those firmly grounded in knowledge (ar-rāsikhūn fil-ʿilm).',
          ref: 'RoF pp. 21–22'
        },
        {
          num: 'Q22',
          tag: 'Unit 2 · L3–6',
          q: 'Who was Ahmad ibn Hambal and what was his significance regarding Tawheed al-Asmaa was-Sifaat?',
          a: 'Imām Aḥmad ibn Ḥanbal (780–855 CE) was the Imām of Ahlus-Sunnah wal-Jamāʿah and founder of the Ḥanbalī madhhab. He stood steadfast during the Miḥnah (Inquisition) defending the creed that the Qurʾān is the uncreated Speech of Allāh and that all authentic attributes must be affirmed literally without taʾwīl or tashbīh.',
          ref: 'RoF pp. 22–23'
        },
        {
          num: 'Q23',
          tag: 'Unit 2 · L3–6',
          q: 'What was the position of Imaam ash-Shaafi‘ee regarding one who rejected Allah’s Names and Attributes after evidence was given?',
          a: 'Imām ash-Shāfiʿī (767–820 CE) strongly condemned anyone who rejects or alters Allāh’s established Names and Attributes after clear evidence from revelation has been presented, equating such stubborn rejection with straying from the path of the Ṣaḥābah and Salaf.',
          ref: 'RoF p. 23'
        },
        {
          num: 'Q24',
          tag: 'Unit 2 · L3–6',
          q: 'Identify what the Prophet (ﷺ) instructed his followers to bite on to firmly with their molars and explain what was meant by his instruction.',
          a: 'He instructed believers to bite firmly with their molars onto his Sunnah and the Sunnah of the Rightly Guided Caliphs (al-Khulafāʾ ar-Rāshidūn). This vivid metaphor commands fierce tenacity, unyielding adherence, and refusing to let go of authentic guidance amidst trials and religious innovations (bidʿah).',
          ref: 'RoF pp. 23–24'
        },
        {
          num: 'Q25',
          tag: 'Unit 2 · L3–6',
          q: 'Who was ‘Umar ibn ‘Abdul-‘Azeez and what are three things that he was known for in Islamic history?',
          a: 'He was the righteous Umayyad Caliph and great-grandson of ʿUmar ibn al-Khaṭṭāb (d. 720 CE). Known for: (1) Uncompromising justice and piety, often called the fifth Rightly Guided Caliph; (2) Banning the public cursing of ʿAlī from the pulpits; (3) Ordering the first official compilation of Ḥadīth under Imām az-Zuhrī.',
          ref: 'RoF pp. 24–25'
        },
        {
          num: 'Q26',
          tag: 'Unit 2 · L3–6',
          q: 'Explain the meanings of the underlined words and phrases in his statement: “Stop where the people stopped, for they stopped based on knowledge…”',
          a: '"The people" refers to the Companions (Ṣaḥābah); "stop where they stopped" means halting strictly at the boundaries of creed and practice established by them without adding speculative kalām or innovations, because their restraint rested on deep knowledge, direct prophetic insight, and superior ability to uncover truth.',
          ref: 'RoF pp. 24–25'
        },
        {
          num: 'Q27',
          tag: 'Unit 2 · L3–6',
          q: 'Who was Imaam al-Awzaa‘ee, where was he from, and why did his Math’hab disappear?',
          a: 'ʿAbd ar-Raḥmān ibn ʿAmr al-Awzāʿī (d. 774 CE) was the leading jurist and Imām of Syria (Shām). His madhhab disappeared because his students did not systematically compile, record, and institutionalize his legal rulings into a codified school like the four surviving madhhabs.',
          ref: 'RoF pp. 25–26'
        },
        {
          num: 'Q28',
          tag: 'Unit 2 · L3–6',
          q: 'What was meant by his warning, “… Beware of peoples’ opinions even if they beautify them with speech,”?',
          a: 'He warned against following human rationalism, speculative philosophy (kalām), and polished rhetoric that contradict or undermine the clear texts of the Qurʾān and Sunnah, no matter how eloquent or intellectually persuasive they appear.',
          ref: 'RoF p. 26'
        },
        {
          num: 'Q29',
          tag: 'Unit 2 · L3–6',
          q: 'Who was al-Athramee and what was meant by his question, “Did Allah’s Messenger (ﷺ), Aboo Bakr, ‘Umar, ‘Uthmaan and ‘Alee know [what you are claiming] or not?”',
          a: 'Aḥmad ibn Muḥammad al-Athramī (d. 896 CE) was a prominent student of Imām Aḥmad. His rhetorical dilemma silenced innovators: if the Prophet ﷺ and the four Caliphs knew revelation and yet remained silent about your speculative creed while sticking to Qurʾānic terms, then "what was sufficient for them is sufficient for us."',
          ref: 'RoF pp. 26–27'
        },

        /* ---------- UNIT 3 (Q30–Q45) ---------- */
        {
          num: 'Q30',
          tag: 'Unit 3 · L7–9',
          q: 'Explain whether the Divine Attributes of “face, hands, self, coming, pleasure, loving, and anger,” are Sifaat Thaatiyyah or Fi‘liyyah and why.',
          a: 'Face (Wajh), Two Hands (Yadān), and Self (Nafs) are Ṣifāt Dhātiyyah because Allāh is eternally qualified with them and they never separate from His Essence. Coming (Majīʾ/Ityān), Pleasure (Riḍā), Loving (Maḥabbah), and Anger (Ghaḍab) are Ṣifāt Fiʿliyyah because they are tied to His Will and occur when and how He wills.',
          ref: 'RoF pp. 28–34'
        },
        {
          num: 'Q31',
          tag: 'Unit 3 · L7–9',
          q: 'Discuss how the Ash‘arites and Mu‘tazilites interpret the attributes of “pleasure and anger”.',
          a: 'Muʿtazilites deny real pleasure and anger (taʿṭīl), claiming they imply emotional change, and interpret pleasure as "reward" and anger as "punishment." Ashʿarites also deny them as occurring states, interpreting pleasure as Allāh’s eternal will to reward and anger as His eternal will to punish.',
          ref: 'RoF pp. 33–34'
        },
        {
          num: 'Q32',
          tag: 'Unit 3 · L7–9',
          q: 'How do the Ash‘arites and others reconcile authentic hadeeths which mention Allah’s descent, laughter, etc.?',
          a: 'Ashʿarites and Muʾawwilah apply figurative reinterpretation (taʾwīl), claiming literal meanings imply bodily motion or emotion—e.g., interpreting Descent (Nuzūl) as the descent of His mercy, angels, or command, and Laughter (Ḍaḥik) as rewarding or showing mercy. Ahlus-Sunnah affirm the real attributes befitting His majesty without takyīf or tashbīh.',
          ref: 'RoF pp. 34–39'
        },
        {
          num: 'Q33',
          tag: 'Unit 3 · L7–9',
          q: 'With regard to the hadeeth “Your Lord is amazed at a young man without the desires of youth,” how do scholars interpret this Divine Attribute which implies the unexpected?',
          a: 'While human amazement arises from ignorance or surprise, ignorance is impossible for Allāh. Scholars explain Divine Amazement (ʿajab) as an active attribute expressing Allāh’s high regard, approval, and great reward for an exceptional, rare act of devotion (like a youth restraining desires for Allāh’s sake), free of any ignorance or human limitation.',
          ref: 'RoF pp. 39–40'
        },
        {
          num: 'Q34',
          tag: 'Unit 3 · L7–9',
          q: 'Is the attribute in the verse, “Nothing is similar to Him,” a positive or negative attribute and what does it affirm?',
          a: 'It is a negative attribute (Ṣifah Salbiyyah / Tanzīhiyyah) because it negates all resemblance, equality, or defects from Allāh. Simultaneously, it affirms the absolute, supreme perfection (kamāl muṭlaq) of all His Attributes—unique and incomparable to any creature.',
          ref: 'RoF pp. 42–43'
        },
        {
          num: 'Q35',
          tag: 'Unit 3 · L7–9',
          q: 'What are the two meanings of the Attribute “All-Hearing (as-Samee‘)” and which of them is appropriate for Allah?',
          a: 'The two meanings are: (1) al-Idrāk (perceiving/hearing all audible sounds, secret or loud) and (2) al-Istijābah (accepting and answering supplications, Q. 14:39). BOTH meanings are fully appropriate and affirmed for Allāh.',
          ref: 'RoF pp. 43–44'
        },
        {
          num: 'Q36',
          tag: 'Unit 3 · L7–9',
          q: 'Explain the common interpretation of the Attribute “settling on (istawaa) the throne” and prove why it is false.',
          a: 'Jahmites and Muʿtazilites interpret istawā as istawlā (conquering or seizing control). This is false because: (1) Linguistically, istawlā implies a prior owner or struggle for dominion—which is blasphemy regarding the Creator; (2) It contradicts the consensus of the Salaf and clear Arabic meaning of rising/ascending above the Throne (ʿuluww and istiqrār) befitting His majesty.',
          ref: 'RoF pp. 45–46'
        },
        {
          num: 'Q37',
          tag: 'Unit 3 · L7–9',
          q: 'Who was Imaam Maalik ibn Anas and why did he expel the questioner who asked about “settling on the throne” from his circle of learning?',
          a: 'Imām Mālik ibn Anas (d. 179 AH) was the leading scholar of Madīnah and founder of the Mālikī madhhab. When a man asked "How did He rise over the Throne?", Mālik declared: "The istiwāʾ is known, the how is incomprehensible, believing in it is obligatory, and asking about it is an innovation (bidʿah)"—and expelled him because asking "how" (takyīf) is heretical innovation.',
          ref: 'RoF pp. 46–47'
        },
        {
          num: 'Q38',
          tag: 'Unit 3 · L7–9',
          q: 'Clarify whether the Divine Attribute of “Speech” is a Sifaat Thaatiyyah or Fi‘liyyah and explain why?',
          a: 'Speech (Kalām) is BOTH: it is Dhātiyyah in origin and ability (Allāh has always been characterized as One who speaks, since muteness is a defect) AND Fiʿliyyah in individual utterances (Allāh speaks whenever He wills, what He wills, to whom He wills—with real words and sound).',
          ref: 'RoF pp. 47–49'
        },
        {
          num: 'Q39',
          tag: 'Unit 3 · L7–9',
          q: 'Discuss the position of the Mu‘tazilites and Ash‘arites regarding the Divine Attribute of Speech.',
          a: 'Muʿtazilites claim Allāh’s speech is created (makhlūq), denying that Allāh actually speaks with words or voice. Ashʿarites invent Kalām Nafsī—claiming Allāh has only one eternal internal meaning without letters or sound, and that the Arabic Qurʾān is merely a created expression (ʿibārah) of that internal meaning.',
          ref: 'RoF pp. 48–51'
        },
        {
          num: 'Q40',
          tag: 'Unit 3 · L7–9',
          q: 'Explain the significance of the various positions relative to the Qur’aan itself.',
          a: 'For Ahlus-Sunnah, the Qurʾān is the literal, uncreated Speech of Allāh (from Him it came and to Him it returns). For Jahmites and Muʿtazilites, the Qurʾān is completely created. For Ashʿarites, the recited Arabic Qurʾān is a created expression of an uncreated internal meaning (Kalām Nafsī). The Salaf condemned calling the Qurʾān created as Jahmī disbelief/deviation.',
          ref: 'RoF pp. 50–52'
        },
        {
          num: 'Q41',
          tag: 'Unit 3 · L7–9',
          q: 'Mention three of the six evidences used by Ibn Qudaamah to prove that the Qur’aan is not Allah’s eternal speech which exists as a meaning within Allah.',
          a: '(1) Hearing/Recitation: Q. 9:6 says people "hear the Word of Allāh," whereas an internal abstract meaning cannot be heard by ears. (2) Writing in Books: The Qurʾān is written in Muṣḥafs with real letters and words. (3) Division & Abrogation: The Qurʾān has sūrahs, āyāt, parts, and abrogating/abrogated verses (nāsikh wa mansūkh), which an indivisible eternal mental concept cannot have.',
          ref: 'RoF pp. 52–54'
        },
        {
          num: 'Q42',
          tag: 'Unit 3 · L7–9',
          q: 'Identify the evidence used by those who claim that Allah cannot be seen in either this life or the next, give its interpretation and support your explanation with evidence from the Qur’aan and Sunnah.',
          a: 'Deniers cite Q. 6:103: "Vision cannot comprehend (tudrikuhu) Him." Correction: idrāk means total encompassing (iḥāṭah), NOT mere seeing (ruʾyah)—humans will see Allāh without encompassing Him. Counter-proof: Qurʾān 75:22–23 ("Faces that Day will be radiant, looking at their Lord") and the mutawātir ḥadīth in Bukhārī/Muslim ("You will see your Lord with your own eyes just as you see the full moon").',
          ref: 'RoF pp. 54–56'
        },
        {
          num: 'Q43',
          tag: 'Unit 3 · L7–9',
          q: 'Refute the argument against the hadeeth of the Moon which claims its inauthenticity because it compares Allah to the full moon.',
          a: 'The ḥadīth does NOT compare Allāh (the Object seen) to the moon; it compares the ACT OF SEEING (ruʾyah)—just as people see the full moon clearly without crowding, obstruction, or doubt, so too will believers see Allāh clearly in Paradise ("you will not be harmed/crowded in seeing Him").',
          ref: 'RoF pp. 56–57'
        },
        {
          num: 'Q44',
          tag: 'Unit 3 · L7–9',
          q: 'Which sects of the past and present denied that Allah would be seen in Paradise?',
          a: 'Past sects: the Jahmiyyah, Muʿtazilah, and extreme Khawārij. Present groups: modern rationalists, neo-Muʿtazilites, and modernist philosophical currents that reinterpret texts about seeing Allāh metaphorically as "spiritual awareness" or "reward."',
          ref: 'RoF pp. 57–58'
        },
        {
          num: 'Q45',
          tag: 'Unit 3 · L7–9',
          q: 'Identify one proof that Prophet Muhammad (ﷺ) did not see Allah during his ascension.',
          a: 'In Ṣaḥīḥ Muslim, Abū Dharr al-Ghifārī asked the Prophet ﷺ: "Did you see your Lord?" He replied: "Nūrun annā arāhu" (Light—how could I see Him? i.e., a veil of light prevented physical vision). Likewise, ʿĀʾishah firmly refuted the claim using Q. 6:103.',
          ref: 'RoF pp. 58–59'
        },

        /* ---------- UNIT 4 (Q46–Q56) ---------- */
        {
          num: 'Q46',
          tag: 'Unit 4 · L10–13',
          q: 'Explain the difference between the terms: Qadaa and Qadar.',
          a: 'When used separately, Qaḍāʾ and Qadar are synonymous. When mentioned together: Qadar is Allāh’s eternal pre-ordainment and exact measurement of all things (planning/decree), while Qaḍāʾ is the universal executive implementation and materialization of that decree when it occurs in time.',
          ref: 'RoF pp. 67–71 · Qadar'
        },
        {
          num: 'Q47',
          tag: 'Unit 4 · L10–13',
          q: 'Briefly explain the four components of Qadar.',
          a: '(1) al-ʿIlm (Knowledge): Allāh’s eternal knowledge encompasses everything in general and detail. (2) al-Kitābah (Recording): Allāh wrote all decrees in al-Lawḥ al-Maḥfūẓ 50,000 years before creating the heavens and earth. (3) al-Mashīʾah (Will): Whatever Allāh wills occurs; whatever He does not will never occurs. (4) al-Khalq (Creation): Allāh is the Creator of all things, including human beings and their deeds.',
          ref: 'Qadar Q139'
        },
        {
          num: 'Q48',
          tag: 'Unit 4 · L10–13',
          q: 'Identify the two main groups among Muslims that erred regarding Qadar, and link them to their Greek antecedents.',
          a: '(1) Al-Qadariyyah (free-will extremists) denied Qadar and claimed humans create their own deeds independently—linked to Magian/Zoroastrian dualism (twin creators). (2) Al-Jabriyyah (fatalist determinists) denied human free will and choice, claiming humans are forced like feathers in the wind—linked to Greek philosophical determinism/fatalism.',
          ref: 'Qadar Q155'
        },
        {
          num: 'Q49',
          tag: 'Unit 4 · L10–13',
          q: 'In what group did Christian theologians fall and why?',
          a: 'Christian theologians largely fell into the Qadariyyah camp (radical free-will advocates/deniers of Qadar) because they struggled to reconcile divine justice with evil and predestination, asserting autonomous human free will so God would not be blamed for human sin and suffering.',
          ref: 'Qadar Q155'
        },
        {
          num: 'Q50',
          tag: 'Unit 4 · L10–13',
          q: 'Why is it said that Allah’s wisdom rejects that He would create anything completely evil from all aspects?',
          a: 'Because Allāh is al-Ḥakīm (The All-Wise) and al-Quddūs (Free from all defect). Every creation serves noble wisdoms—testing faith, cultivating patience and repentance, or manifesting His Names of Justice, Healing, and Forgiveness. Creating 100% pure, purposeless evil contradicts Divine Wisdom and Perfection.',
          ref: 'Qadar Q152'
        },
        {
          num: 'Q51',
          tag: 'Unit 4 · L10–13',
          q: 'Identify the two types of Divine Will, explain the difference between the two and discuss human acts in which both Wills operate and those in which only one operates.',
          a: '(1) al-Irādah al-Kawniyyah (Universal/Creative Will): Encompasses everything that actually occurs in creation (good or evil) and is inevitable. (2) al-Irādah ash-Sharʿiyyah (Legislative/Prescriptive Will): Encompasses what Allāh loves and commands (faith, obedience), whether obeyed or not. Both Wills operate in acts of obedience (e.g., ṣalāh); ONLY Kawniyyah operates in sins/kufr (permitted for wisdom, though hated legislatively).',
          ref: 'Qadar Q152, Q155'
        },
        {
          num: 'Q52',
          tag: 'Unit 4 · L10–13',
          q: 'Explain how Allah can will and desire what is displeasing to Himself.',
          a: 'Allāh does NOT love sin via His Legislative Will (Sharʿiyyah), yet He permits and decrees its occurrence via His Universal Will (Kawniyyah) because it leads to greater, beloved ends—such as testing sincerity, inspiring repentance, and manifesting His Names of Justice and Mercy.',
          ref: 'Qadar Q152, Q155'
        },
        {
          num: 'Q53',
          tag: 'Unit 4 · L10–13',
          q: 'Why did Allah create Iblees when He knew before creating Iblees that he would disobey Him and misguide Adam and Eve?',
          a: 'Creating Iblīs actualizes profound divine wisdoms: it establishes the ultimate moral test for mankind, separates the sincere from the rebellious, creates the arena for repentance, patience, jihād, and reliance on Allāh, and manifests Allāh’s majestic attributes of Justice, Protection, and Forgiveness.',
          ref: 'Qadar Q152'
        },
        {
          num: 'Q54',
          tag: 'Unit 4 · L10–13',
          q: 'Summarize five benefits from belief in Qadar.',
          a: '(1) Completes īmān (6th pillar) and Tawḥīd ar-Rubūbiyyah; (2) Builds true reliance on Allāh (tawakkul) alongside taking means; (3) Grants steadfastness in calamity (patience) and humility in success (gratitude); (4) Eliminates envy and jealousy over provision/status; (5) Instills courage in facing danger since lifespans are fixed.',
          ref: 'Qadar Q155'
        },
        {
          num: 'Q55',
          tag: 'Unit 4 · L10–13',
          q: 'Give five evidences that Qadar cannot be used to justify sin.',
          a: '(1) The Prophet ﷺ rejected fatalism and commanded: "Act, for each will be facilitated for what he was created for"; (2) Allāh holds souls accountable only within their choice and capacity (2:286); (3) Iblīs used decree as an excuse ("Because You sent me astray") and was cursed, whereas believers say "We have wronged ourselves"; (4) Everyone instinctively distinguishes voluntary acts from involuntary tremors; (5) Allāh condemned the mushrikīn (6:148) for saying "If Allāh had willed, we would not have committed shirk."',
          ref: 'Qadar Q155'
        },
        {
          num: 'Q56',
          tag: 'Unit 4 · L10–13',
          q: 'What are three characteristics of the moral character which Qadar builds?',
          a: '(1) Humility and gratitude in success—crediting Allāh rather than ego; (2) Calm resilience and patience in hardship ("Innā lillāhi wa innā ilayhi rājiʿūn"); (3) Fearlessness and moral integrity—upholding truth without fearing people, knowing provision and lifespan belong solely to Allāh.',
          ref: 'Qadar Q155'
        }
      ]
    },
    sum: 'All 56 official IOU Midterm Study Questions (Q1–Q56) covered end-to-end. Drill every card until every item is marked "Got it ✓" and your "Needs review" filter is empty.'
  });

  /* =========================================================================
     3. PIN BOTH FLAGSHIP CARDS AT THE VERY TOP OF `noel/aqeedah-2/midterm`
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
    const pinned = ['midterm-master-quiz', 'midterm-56-questions'];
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
