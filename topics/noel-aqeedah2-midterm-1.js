/* IOU Aqeedah 2 (IAQD 102) — Door V ("Noel's Studies") + Course Folders + Midterm Units 1 & 2 (Lectures 1–6, RoF pp. 7–27).
   Covers Ibn Qudāmah's Lumʿat al-Iʿtiqād (Radiance of Faith) with Bilal Philips' commentary & Ibn al-ʿUthaymīn's Four Rules. */
(() => {
  'use strict';

  const { folder } = window.B;

  /* Preserve o.visuals if cur.ex omits it when building the article object */
  const ex = (path, o) => {
    cur.ex(path, o);
    const last = window.TOPICS && window.TOPICS[window.TOPICS.length - 1];
    if (last && last.node && last.node.article && o.visuals && !last.node.article.visuals) {
      last.node.article.visuals = o.visuals;
    }
  };

  /* ================= DOOR V & COURSE HIERARCHY ================= */
  topic(['noel'], {
    title: "Noel's Studies",
    n: 'V',
    k: 'V',
    color: '#38bdf8',
    hue: 0x38bdf8,
    blurb: 'IOU university courses, midterm study guides, active-recall decks, and interactive quizzes.'
  });

  folder('noel/aqeedah-2', {
    title: 'Aqeedah 2 (IAQD 102)',
    k: 'IOU · Midterm Ready',
    blurb: "Ibn Qudaamah's Radiance of Faith (Lumʿat al-Iʿtiqaad) & Bilal Philips' commentary — full midterm prep (L1–13) + final units (L14–25)."
  });

  folder('noel/aqeedah-2/midterm', {
    title: '★ Midterm Prep (Lectures 1–13)',
    k: '56 Study Qs · Quizzes',
    blurb: 'Everything tested on the Midterm: 30-Q Exam Simulator, all 56 official Study Questions as flashcards, and 4 visual study units.'
  });

  folder('noel/aqeedah-2/final', {
    title: 'Final Exam (Lectures 14–25)',
    k: '62 Study Qs · Quizzes',
    blurb: 'Faith (Īmān), Isrāʾ & Miʿrāj, Signs of the Hour, Hereafter, Companions, Rulers, Sects & 4 Madhāhib.'
  });

  /* ================= UNIT 1 · FOUR RULES (L1–2, RoF pp. 7–13) ================= */
  ex('noel/aqeedah-2/midterm/unit-1-four-rules', {
    title: 'Unit 1 · Ibn al-ʿUthaymīn’s Four Rules on Asmāʾ wa-Ṣifāt',
    k: 'Lectures 1–2 · RoF pp. 7–13 · Q1–11',
    blurb: 'Ibn Qudāmah’s biography, Shaykh al-ʿUthaymīn’s four foundational rules on Allah’s Names & Attributes, and refuting the Muʿaṭṭilah.',
    intro: 'Lectures 1–2 introduce the author of Lumʿat al-Iʿtiqād (Imām Ibn Qudāmah al-Maqdisī, 1146–1223 CE) and its primary modern commentator, Shaykh Muḥammad ibn Ṣāliḥ al-ʿUthaymīn (1347–1421 AH). Before reading a single line of Ibn Qudāmah’s creed, al-ʿUthaymīn lays down four non-negotiable rules governing Allah’s Beautiful Names (al-Asmāʾ al-Ḥusnā) and Transcendent Attributes (aṣ-Ṣifāt). Mastering these four rules—and the four errors they prevent—answers Midterm Study Questions 1 through 11.',
    visual: {
      kind: 'taxonomy',
      items: [
        {
          tag: 'Rule 01 · Obvious Meaning',
          tone: 't-gold',
          h: 'Keep Texts on Their Ẓāhir (Obvious Meaning)',
          p: 'It is obligatory to leave Allah’s Names and Attributes upon their clear Arabic linguistic meanings (maʿānīhā aẓ-ẓāhirah) without distortion (taḥrīf) or denial (taʿṭīl). Diverting a revealed word without authentic textual proof is speaking about Allah without knowledge (al-Aʿrāf 7:33).',
          ex: 'Exam example: “Rather, both His Hands are extended” (al-Māʾidah 5:64) affirms two real hands befitting His majesty—twisting “hands” to mean “power” (qudrah) is forbidden taḥrīf.'
        },
        {
          tag: 'Rule 02 · Beautiful Names',
          tone: 't-ok',
          h: 'Al-Asmāʾ al-Ḥusnā: Beautiful, Infinite, Tawqīfī',
          p: 'Every Name of Allah is maximally beautiful with zero deficiency. His Names are not capped at 99 (the ḥadīth promises Paradise for learning and acting on 99, like setting aside 100 dirhams for charity). They are strictly tawqīfī—fixed by Qurʾān and Sunnah alone, never invented by human intellect.',
          ex: 'Exam example: Every Name signifies (1) Allah’s Essence (adh-Dhāt), (2) the Attribute (aṣ-Ṣifah), and—if transitive—(3) the Consequential Effect (al-Athar), e.g., ar-Raḥmān → mercy to creation.'
        },
        {
          tag: 'Rule 03 · Divine Attributes',
          tone: '',
          h: 'Perfection, Affirmation & Three Core Questions',
          p: 'All of Allah’s Attributes are attributes of absolute perfection. They divide into Affirmative (Thubūtiyyah) vs. Negative (Salbiyyah), and Personal (Dhātiyyah) vs. Consequential (Fiʿliyyah). For every attribute, ask: Is it literal? (Yes.) Does it resemble creation? (No, 42:11.) Can its “how” (kayfiyyah) be known? (No.)',
          ex: 'Exam example: Denying oppression or fatigue (Salbiyyah) is never bare negation—it affirms the absolute perfection of the opposite (perfect justice, infinite power).'
        },
        {
          tag: 'Rule 04 · Refuting Deniers',
          tone: 't-warn',
          h: 'Answering al-Muʿaṭṭilah & al-Muʾawwilah',
          p: 'Those who deny or twist attributes (e.g., changing istiwāʾ / rising over the Throne to istīlāʾ / conquering) fail on four counts: they contradict the obvious Arabic text (ẓāhir), abandon the consensus of the Salaf, hold zero authentic evidence (dalīl), and violate the rule tying Essence to Attributes.',
          ex: 'Core rule: “Whatever is said concerning Allah’s Essence may be said concerning His characteristics.” Both are real, and neither resembles creation.'
        }
      ]
    },
    visuals: [
      {
        kind: 'compare',
        left: {
          title: 'Personal (Dhātiyyah) & Positive (Thubūtiyyah)',
          items: [
            ['Positive / Affirmative (Thubūtiyyah)', 'Attributes Allah explicitly affirmed for Himself in revelation—obligatory to affirm as befits His majesty (e.g., Life, Knowledge, Power, Hearing, Sight).'],
            ['Personal (Dhātiyyah)', 'Affirmative attributes eternally and inseparably tied to Allah’s Essence; He has always been and will always be described by them (e.g., Hearing, Sight, Knowledge, Face, Hands).'],
            ['Dual-Aspect (Speech / Kalām)', 'Personal (Dhātī) in origin because Allah is eternally a Speaker, yet Consequential (Fiʿlī) in individual instances because He speaks what He wills when He wills.']
          ]
        },
        right: {
          title: 'Consequential (Fiʿliyyah) & Negative (Salbiyyah)',
          items: [
            ['Negative (Salbiyyah)', 'Deficiencies Allah negated from Himself (e.g., sleep, fatigue, oppression, ignorance). Denying them simultaneously affirms the absolute perfection of their opposites (perfect justice, tireless power).'],
            ['Consequential (Fiʿliyyah)', 'Affirmative attributes tied to Allah’s will and action (mashīʾah): if He wills, He does them; if He wills, He does not (e.g., Istiwāʾ above the Throne, Descending in the last third of the night).'],
            ['Context-Dependent Perfection', 'Traits like plotting/scheming (makr) are perfection when countering oppressors (al-Anfāl 8:30) and deficiency elsewhere—so affirm only in context, never absolutely.']
          ]
        }
      },
      {
        kind: 'quiz',
        id: 'iaqd102_u1',
        title: 'Unit 1 Practice Quiz (10 Questions · L1–2)',
        questions: [
          {
            q: 'Which of the following best defines Taḥrīf in the context of Allāh’s Names and Attributes?',
            tag: 'Rule 1 · Taḥrīf',
            opts: [
              'Believing that Allāh’s attributes resemble those of His creation.',
              'Distorting or diverting the texts from their obvious linguistic meanings without evidence.',
              'Completely denying Allāh’s existence.',
              'Affirming Allāh’s attributes exactly as stated without questioning “how”.'
            ],
            a: 1,
            exp: 'Taḥrīf refers to distorting text meanings and twisting them away from their obvious (ẓāhir) linguistic import without authentic textual evidence.',
            ref: 'RoF pp. 8–9 · Midterm Q2'
          },
          {
            q: 'According to Shaykh al-ʿUthaymīn, how are Allāh’s Beautiful Names (al-Asmāʾ al-Ḥusnā) determined?',
            tag: 'Rule 2 · Tawqīfī',
            opts: [
              'Through human philosophical reasoning (ʿaql) and deduction.',
              'Solely by divine revelation (tawqīfī) through the Qurʾān and Sunnah.',
              'By scholarly consensus (ijmāʿ) of later generations.',
              'By linguistic derivation from Arabic root verbs.'
            ],
            a: 1,
            exp: 'Allāh’s names are strictly tawqīfī (fixed by revelation); human intellect cannot invent or derive names for Allāh.',
            ref: 'RoF p. 10 · Midterm Q4'
          },
          {
            q: 'What is the correct classification of the Divine Attribute of “Hearing” (as-Samʿ) according to Ibn al-ʿUthaymīn?',
            tag: 'Rule 3 · Classification',
            opts: [
              'Affirmative Personal (Dhātiyyah) Attribute',
              'Negative Attribute',
              'Affirmative Consequential (Fiʿliyyah) Attribute',
              'Metaphorical Attribute'
            ],
            a: 0,
            exp: '“Hearing” and “Sight” are personal (dhātiyyah) attributes because Allāh has always been and will always be inherently described with them.',
            ref: 'RoF p. 11 · Midterm Q9'
          },
          {
            q: 'True or False: Allāh’s names are strictly limited to exactly ninety-nine names mentioned in specific traditions.',
            tag: 'Rule 2 · 99+ Names',
            opts: ['True', 'False'],
            a: 1,
            exp: 'False. Allāh has numerous names beyond 99, including those kept exclusively in His unseen knowledge. The ḥadīth regarding 99 names means whoever memorizes, understands, and acts upon 99 of them enters Paradise.',
            ref: 'RoF p. 10 · Midterm Q4'
          },
          {
            q: 'Which term describes comparing Allāh’s attribute directly to a created attribute (e.g., saying Allāh’s hand is like a human hand)?',
            tag: 'Rule 3 · Tamthīl',
            opts: [
              'Taʿṭīl',
              'Taḥrīf',
              'Tamthīl (Resemblance)',
              'Takyīf (Modality)'
            ],
            a: 2,
            exp: 'Tamthīl is likening Allāh’s attributes to the attributes of His creation, which is strictly forbidden by Sūrah ash-Shūrā 42:11 (“Nothing is similar to Him”).',
            ref: 'RoF p. 12 · Qurʾān 42:11'
          },
          {
            q: 'How should an attribute that represents perfection in one context and deficiency in another (such as plotting or scheming against oppressors) be treated?',
            tag: 'Rule 3 · Context',
            opts: [
              'Affirmed absolutely under all circumstances.',
              'Denied absolutely under all circumstances.',
              'Affirmed when it indicates power and perfection in reciprocation, and negated in other situations.',
              'Interpreted purely as a metaphor for human psychology.'
            ],
            a: 2,
            exp: 'Such attributes indicate power and justice when responding to evildoers (and are affirmed there, as in al-Anfāl 8:30), but indicate deficiency in other contexts (and are negated elsewhere).',
            ref: 'RoF p. 11 · Midterm Q7'
          },
          {
            q: 'What does the denial of a negative attribute (such as denying that Allāh suffers from fatigue or oppression) require in Creed (ʿAqīdah)?',
            tag: 'Rule 3 · Salbiyyah',
            opts: [
              'Simply ignoring the attribute without further belief.',
              'Believing in the absolute perfection of its opposing positive attribute (e.g., perfect justice and infinite energy/power).',
              'Accepting that the opposite attribute is also non-existent.',
              'Interpreting the negation as a figurative exaggeration.'
            ],
            a: 1,
            exp: 'Negation in the Qurʾān is never bare; it always implies the absolute perfection of the opposite positive attribute.',
            ref: 'RoF p. 11 · Midterm Q8'
          },
          {
            q: 'True or False: The Muʿaṭṭilah are those who affirm Allāh’s attributes by taking them in their literal, obvious meanings without alteration.',
            tag: 'Rule 4 · Muʿaṭṭilah',
            opts: ['True', 'False'],
            a: 1,
            exp: 'False. The Muʿaṭṭilah are those who deny Allāh’s names and attributes by stripping them of their true meanings through false interpretations (taʾwīl).',
            ref: 'RoF pp. 12–13 · Midterm Q11'
          },
          {
            q: 'Which of the following represents a consequential (fiʿliyyah) attribute tied to Allāh’s divine will?',
            tag: 'Rule 3 · Fiʿliyyah',
            opts: [
              'Knowledge (ʿIlm)',
              'Life (Ḥayāh)',
              'Settling above the Throne (Istiwāʾ)',
              'Hearing (Samʿ)'
            ],
            a: 2,
            exp: 'Istiwāʾ (settling above the Throne) is a consequential attribute (fiʿliyyah) because it relates to Allāh’s active will and action.',
            ref: 'RoF p. 11 · Midterm Q9'
          },
          {
            q: 'What is the fundamental principle regarding Allāh’s Essence and His characteristics?',
            tag: 'Rule 4 · Essence & Attributes',
            opts: [
              'Allāh’s characteristics are identical to created characteristics in every physical detail.',
              'Whatever is said concerning Allāh’s essence may be said concerning His characteristics (i.e., His attributes are real and exist, but are entirely unlike created attributes).',
              'Allāh’s characteristics are mere metaphors representing abstract moral concepts.',
              'Human intellect can fully comprehend the physical essence of Allāh.'
            ],
            a: 1,
            exp: 'Just as Allāh’s essence is real without resembling created entities, His attributes are real without resembling created attributes.',
            ref: 'RoF p. 13 · Midterm Q11'
          }
        ]
      }
    ],
    cards: [
      {
        h: 'Ibn Qudāmah’s Biography (1146–1223 CE)',
        short: 'Born in Jammāʿīl (Nablus, Palestine); studied in Damascus & Baghdad; leading Ḥanbalī scholar.',
        p: [
          'Full Name & Birth: ʿAbdullāh ibn Muḥammad ibn Qudāmah ibn Miqdām al-Maqdisī, born in 1146 CE in the village of Jammāʿīl in Nablus, Palestine (Midterm Q1).',
          'Migration & Education: Moved to Damascus at age ten, studied the Qurʾān and memorized Mukhtaṣar al-Khiraqī. In 1165 CE he traveled to Baghdad with his uncle, al-Ḥāfiẓ ʿAbd al-Ghanī, studying under Ibn al-Mannī and becoming the foremost authority of the Ḥanbalī madhhab.',
          'Major Works: Fiqh (al-Mughnī, al-Kāfī, al-ʿUddah, al-ʿUmdah, al-Muqniʿ); ʿAqīdah (Lumʿat al-Iʿtiqād, Kitāb al-Qadar, Masʾalat al-ʿUluww, Dhamm at-Taʾwīl); Uṣūl al-Fiqh (Rawḍat an-Nāẓir).',
          'Commentator Note: Shaykh Muḥammad ibn Ṣāliḥ al-ʿUthaymīn (b. 1347 AH in ʿUnayzah; student of as-Saʿdī and Ibn Bāz; member of Hayʾat Kibār al-ʿUlamāʾ) authored al-Qawāʿid al-Muthlā and Fatḥ Rabb al-Bariyyah on this text.'
        ],
        more: { src: ['RoF pp. 7–8', 'Midterm Q1'] }
      },
      {
        h: '“All Names Are Beautiful” & 99+ Names',
        short: 'Zero deficiency in wording or meaning; infinite in count (not capped at 99); strictly tawqīfī.',
        p: [
          '“All of Allah’s Names are Beautiful” (al-Asmāʾ al-Ḥusnā): Every name signifies absolute perfection and beauty, free of any flaw in its literal wording, its implied attribute, or its resulting effect (Midterm Q3).',
          'Infinite Number (Ghayr Maḥdūdah): Allah has names beyond 99—proven by the Prophetic duʿāʾ: “…or You kept exclusively with Yourself in the knowledge of the unseen.” The 99-names ḥadīth means whoever memorizes, understands, and lives by any 99 enters Paradise (like saying “I have 100 dirhams set aside for charity,” which does not mean you own no more) (Midterm Q4).',
          'Strictly Tawqīfī: Determined solely by revelation (Qurʾān and authentic Sunnah). Human intellect (ʿaql) cannot invent names for Allah or deny revealed ones.'
        ],
        more: { src: ['RoF p. 10', 'Midterm Q3–4'] }
      },
      {
        h: 'What Allah’s Names Refer To & Their Effects',
        short: 'Every Name points to (1) Essence, (2) Attribute, and—when transitive—(3) Consequential Effect.',
        p: [
          '1. Allah’s Essence (adh-Dhāt): Every Name points to Allah Himself as the Named One.',
          '2. The Attribute (aṣ-Ṣifah): The quality contained within the Name—for example, al-ʿAẓīm contains greatness (al-ʿaẓamah), and al-ʿAlīm contains knowledge (al-ʿilm).',
          '3. The Consequential Effect (al-Athar): Present when the Name is transitive (mutaʿaddī), affecting creation—such as ar-Raḥmān (mercy reaching creation) or as-Samīʿ (Allah hearing every sound). Intransitive names like al-Ḥayy (The Ever-Living) signify Essence and Attribute without an external object (Midterm Q5).'
        ],
        more: { src: ['RoF p. 10', 'Midterm Q5'] }
      },
      {
        h: 'Three Categories of Attributes by Perfection',
        short: 'Pure perfection (affirm), pure deficiency (negate), and mixed context (affirm only in perfection).',
        p: [
          '1. Pure Perfection: Attributes like Life, Knowledge, Power, Hearing, Sight, and Wisdom are affirmed absolutely without any flaw (Midterm Q6).',
          '2. Pure Deficiency: Death, ignorance, sleep, fatigue, and inability carry no perfection in any context and are completely negated from Allah (Midterm Q7).',
          '3. Perfection in One Context, Deficiency in Another: Plotting, scheming, or mocking in retaliation against arrogant tyrants shows power and justice—so they are affirmed in that context (“They plot, and Allah plots” — al-Anfāl 8:30) and never attributed to Allah in absolute, unrestricted terms (Midterm Q7).'
        ],
        more: { src: ['RoF p. 11', 'Qurʾān 8:30', 'Midterm Q6–7'] }
      },
      {
        h: 'The 4 Errors: Taḥrīf, Taʿṭīl, Takyīf, Tamthīl',
        short: 'Distortion, denial, asking “how”, and likening to creation—all four are strictly forbidden.',
        p: [
          'Taḥrīf (Distortion): Twisting a revealed word away from its obvious Arabic meaning without textual proof (e.g., turning “Two Hands” into “power”).',
          'Taʿṭīl (Denial / Emptying): Rejecting Allah’s Names or Attributes altogether or stripping them of their real meanings.',
          'Tamthīl (Resemblance): Comparing Allah’s attribute directly to a creature’s attribute (e.g., “Allah’s hand is like a human hand”), violating Sūrah ash-Shūrā 42:11 (“Nothing is similar to Him”).',
          'Takyīf (Specifying Modality): Mentally picturing or asking “how” (kayfiyyah) an attribute looks or functions—even without comparing it to a specific creature. Human imagination cannot exceed sensory experience, so inquiring into “how” is speaking without knowledge (Midterm Q10).'
        ],
        more: { src: ['RoF pp. 8–12', 'Qurʾān 42:11', 'Midterm Q2, Q10'] }
      },
      {
        h: 'Four Ways to Refute the Deniers (al-Muʿaṭṭilah)',
        short: 'Contradicts ẓāhir, contradicts the Salaf, lacks any dalīl, and splits Essence from Attributes.',
        p: [
          '1. Contradiction of Ẓāhir: Their metaphorical readings (like changing istiwāʾ to istīlāʾ) violate the clear Arabic meanings of the Qurʾān and Sunnah.',
          '2. Contradiction of the Salaf: None of the Companions or early Imāms practiced speculative taʾwīl to strip away Allah’s attributes.',
          '3. Zero Authentic Evidence (Dalīl): They possess no Qurʾānic or Prophetic proof authorizing them to divert the words from their apparent import.',
          '4. Essence = Attributes Rule: “Whatever is said concerning Allah’s Essence may be said concerning His characteristics.” Just as Allah’s Essence is real yet unlike created essences, His attributes (Hearing, Sight, Istiwāʾ) are real yet unlike created attributes (Midterm Q11).'
        ],
        more: { src: ['RoF pp. 12–13', 'Midterm Q11'] }
      }
    ],
    sum: 'Keep texts on their ẓāhir Arabic meaning; Allah’s Names are infinite, tawqīfī, and signify Essence + Attribute + Effect; affirm all Attributes without taḥrīf, taʿṭīl, takyīf, or tamthīl.',
    credit: 'IOU IAQD 102 · Lumʿat al-Iʿtiqād (RoF pp. 7–13) · Lectures 1–2'
  });

  /* ================= UNIT 2 · SUBMISSION, TAʾWĪL & SALAF SCHOLARS (L3–6, RoF pp. 14–27) ================= */
  ex('noel/aqeedah-2/midterm/unit-2-submission-scholars', {
    title: 'Unit 2 · Submission, Taʾwīl & Leading Salaf Scholars',
    k: 'Lectures 3–6 · RoF pp. 14–27 · Q12–29',
    blurb: 'Basmalah rulings, ar-Raḥmān vs. ar-Raḥīm, the 3 Rules of Taʾwīl, clarity vs. obscurity, and five pillars of the Salaf.',
    intro: 'Lectures 3–6 walk through Ibn Qudāmah’s opening praise—the Basmalah, Allah’s all-encompassing knowledge and wisdom, and the impossibility of human minds imagining His Essence—before establishing the Salaf methodology on text interpretation. You will learn the three categories of taʾwīl, why clarity and obscurity (muḥkam vs. mutashābih) are relative to knowledge, and how five towering scholars—Imām Aḥmad, al-Shāfiʿī, ʿUmar ibn ʿAbd al-ʿAzīz, al-Awzāʿī, and al-Athramī—answered innovators. Covers Midterm Study Questions 12 through 29.',
    visual: {
      kind: 'steps',
      items: [
        {
          h: 'Rule 1 of Taʾwīl · Diverting to Deficiency = Kufr',
          sub: 'Changing a clear attribute to something unworthy of Allah is disbelief',
          p: [
            'Diverting a revealed text from its apparent meaning to an interpretation that attributes imperfection, weakness, or deficiency to Allah is explicit disbelief (kufr) (Midterm Q19).',
            'Example: Reading texts about Allah’s greatness or knowledge in a way that implies ignorance, limitation, or flaw.'
          ],
          more: { src: ['RoF pp. 19–20', 'Midterm Q19'] }
        },
        {
          h: 'Rule 2 of Taʾwīl · Diverting by Desire = Sin (Maʿṣiyah)',
          sub: 'Linguistic twisting without attributing deficiency is still sinful',
          p: [
            'Diverting a text away from its apparent meaning out of sectarian bias or vain desire—even if the twist has a loose basis in Arabic linguistics and does not ascribe a flaw to Allah—is a sin (maʿṣiyah), not kufr (Midterm Q19).',
            'Example: Interpreting Allah’s two Hands as “power” or “blessings” without textual proof.'
          ],
          more: { src: ['RoF pp. 19–20', 'Midterm Q19'] }
        },
        {
          h: 'Rule 3 of Taʾwīl · Ultimate Reality (Ḥaqīqah)',
          sub: 'The true outcome and modality known only to Allah',
          p: [
            'In the Qurʾān (Āl ʿImrān 3:7), taʾwīl also means the ultimate reality/outcome (ḥaqīqah) of events—such as the exact reality of the Day of Judgment or the unseen modality (kayfiyyah) of Allah’s attributes—whose knowledge belongs to Allah alone (Midterm Q19).'
          ],
          more: { src: ['RoF p. 20', 'Qurʾān 3:7', 'Midterm Q19'] }
        },
        {
          h: 'Muḥkam (Clear) vs. Mutashābih (Obscure) & Relative Clarity',
          sub: 'Clarity varies with knowledge; the firmly grounded submit to both',
          p: [
            'Texts divide into Muḥkam (clear, unequivocal wording and meaning) and Mutashābih (obscure in exact modality or detailed reality) (Midterm Q20).',
            'Clarity and obscurity are relative to the reader’s Arabic mastery and scholarly depth: what confuses a beginner or innovator may be crystal clear to those firmly grounded in knowledge (ar-rāsikhūn fī al-ʿilm) (Midterm Q21).'
          ],
          more: { src: ['RoF pp. 20–21', 'Midterm Q20–21'] }
        },
        {
          h: 'Submission: Affirm Without Tashbīh, Taʿṭīl, or Takyīf',
          sub: '“We believe in it; all of it is from our Lord” (3:7)',
          p: [
            'Al-ʿUthaymīn’s 3 summary rules of submission: (1) Affirm every Name and Attribute in the Qurʾān and authentic Sunnah without taʿṭīl; (2) Negate any likeness to creation (tashbīh / tamthīl, 42:11); (3) Halt all inquiry into “how” (kayfiyyah) (Midterm Q18).',
            'Those firmly grounded in knowledge accept the clear meaning and consign the unseen reality to Allah instead of chasing obscure verses to stir turmoil.'
          ],
          more: { src: ['RoF pp. 18–21', 'Qurʾān 3:7; 42:11', 'Midterm Q18'] }
        }
      ]
    },
    visuals: [
      {
        kind: 'matrix',
        cols: ['Scholar', 'Era / Background', 'Key Quote / Stance in RoF', 'Exam Takeaway'],
        rows: [
          [
            'Imām Aḥmad ibn Ḥanbal',
            '780–855 CE · Imām of Ahlus-Sunnah & founder of the Ḥanbalī madhhab; hero of the Miḥnah (Inquisition).',
            'Affirmed all authentic texts on Allah’s descent, the believers seeing Allah on Judgment Day, and His attributes literally without tashbīh or taʾwīl.',
            'Q22: Defended the uncreatedness of the Qurʾān & literal affirmation of Ṣifāt during state persecution.'
          ],
          [
            'Imām al-Shāfiʿī',
            '767–820 CE · Founder of the Shāfiʿī madhhab; early master of uṣūl al-fiqh.',
            'Strongly condemned anyone who rejects or alters Allah’s established Names and Attributes after clear proof has been presented.',
            'Q23: Stubborn rejection after evidence = straying from the path of the Ṣaḥābah and Salaf.'
          ],
          [
            'ʿUmar ibn ʿAbd al-ʿAzīz',
            'd. 720 CE · Righteous Umayyad Caliph (called 5th Khalīfah Rāshid); banned cursing ʿAlī; ordered ḥadīth compilation.',
            '“Stop where the people [Companions] stopped, for they stopped based on knowledge and restrained themselves due to deep insight…”',
            'Q25–26: Halt at the boundaries of the Ṣaḥābah; do not add speculative philosophy (kalām) or bidʿah.'
          ],
          [
            'Imām al-Awzāʿī',
            'd. 774 CE · Great jurist & Imām of Syria (Shām); his madhhab disappeared because students did not codify his rulings.',
            '“Beware of peoples’ opinions even if they beautify them with speech, for the affair of Islam is upright upon the path.”',
            'Q27–28: Reject polished rationalism when it clashes with revelation; know why his madhhab vanished.'
          ],
          [
            'al-Athramī',
            'd. 896 CE · Aḥmad ibn Muḥammad al-Athramī, leading student of Imām Aḥmad.',
            '“Did Allah’s Messenger ﷺ, Abū Bakr, ʿUmar, ʿUthmān, and ʿAlī know [what you claim] or not? … Then it is sufficient for you what was sufficient for them!”',
            'Q29: Silenced innovators by showing the Ṣaḥābah knew revelation yet avoided speculative terms.'
          ]
        ]
      },
      {
        kind: 'quiz',
        id: 'iaqd102_u2',
        title: 'Unit 2 Practice Quiz (10 Questions · L3–6)',
        questions: [
          {
            q: 'According to the textbook commentary, what is the authentic ruling regarding reciting the Basmalah before entering the bathroom?',
            tag: 'Basmalah · Sunnah',
            opts: [
              'Mandatory (Wājib)',
              'Highly recommended (Mustaḥabb)',
              'Not authentic / unsupported by authentic narrations (Ḍaʿīf)',
              'Strictly forbidden (Ḥarām)'
            ],
            a: 2,
            exp: 'Adding the Basmalah before entering the bathroom has no authentic basis (Tamām al-Munnah). The authentic Sunnah is to say: Allāhumma innī aʿūdhu bika min al-khubuthi wal-khabāʾith.',
            ref: 'RoF p. 14 · Midterm Q12'
          },
          {
            q: 'Which of the following best distinguishes between the Divine Names ar-Raḥmān and ar-Raḥīm?',
            tag: 'Divine Mercy · Names',
            opts: [
              'ar-Raḥmān is exclusively for Allāh and denotes universal mercy, whereas ar-Raḥīm denotes specific mercy for believers.',
              'ar-Raḥmān refers to worldly mercy only, while ar-Raḥīm refers to eternal punishment.',
              'Both names can be applied independently to human beings in the definite form.',
              'ar-Raḥīm is exclusively for Allāh, while ar-Raḥmān can be used for creation.'
            ],
            a: 0,
            exp: 'ar-Raḥmān is exclusively Allah’s name denoting universal mercy to all creation, while ar-Raḥīm refers to specialized mercy for believers (and can apply metaphorically to humans in indefinite form, as in 9:128).',
            ref: 'RoF p. 15 · Qurʾān 33:43; 9:128 · Midterm Q15'
          },
          {
            q: 'True or False: The human mind is capable of fully imagining and grasping the exact essence (Dhāt) of Allāh because human imagination is boundless.',
            tag: 'Essence · Limits of Mind',
            opts: ['True', 'False'],
            a: 1,
            exp: 'False. The human mind depends on sensory data and composites of created things previously witnessed; because Allah has no likeness, the finite mind cannot encompass the Infinite.',
            ref: 'RoF p. 16 · Midterm Q17'
          },
          {
            q: 'According to Shaykh al-ʿUthaymīn, what is the third rule governing Allāh’s Names and Attributes?',
            tag: '3 Rules · Kayfiyyah',
            opts: [
              'Diverting all texts to metaphorical meanings.',
              'Halting inquiry into the “how” (kayfiyyah) of Allāh’s attributes.',
              'Claiming that Allāh’s attributes are identical to human attributes.',
              'Suspending belief in ambiguous verses entirely.'
            ],
            a: 1,
            exp: 'Rule 3 requires affirming the meaning while completely abstaining from asking or speculating on the modality (“how”) of Allāh’s attributes.',
            ref: 'RoF p. 18 · Midterm Q18'
          },
          {
            q: 'Who stated the famous advice: “Stop where the people stopped, for they stopped based on knowledge and restrained themselves due to deep insight”?',
            tag: 'Salaf Scholars · ʿUmar II',
            opts: [
              'Imām Aḥmad ibn Ḥanbal',
              'ʿUmar ibn ʿAbd al-ʿAzīz',
              'Imām al-Awzāʿī',
              'Ibn Qudāmah al-Maqdisī'
            ],
            a: 1,
            exp: 'This pivotal statement of methodology regarding following the boundaries of the Ṣaḥābah is attributed to the righteous Caliph ʿUmar ibn ʿAbd al-ʿAzīz.',
            ref: 'RoF pp. 24–25 · Midterm Q25–26'
          },
          {
            q: 'True or False: Imām al-Awzāʿī’s legal school (madhhab) disappeared over time because his students failed to codify and compile his rulings into a formal judicial system.',
            tag: 'Salaf Scholars · al-Awzāʿī',
            opts: ['True', 'False'],
            a: 0,
            exp: 'True. Unlike the four surviving madhhabs, al-Awzāʿī’s legal opinions were not compiled and institutionalized by his disciples into a widespread school.',
            ref: 'RoF p. 25 · Midterm Q27'
          },
          {
            q: 'In the famous dialogue by al-Athramī silencing innovators, what was the core argument regarding the Companions (Ṣaḥābah)?',
            tag: 'Salaf Scholars · al-Athramī',
            opts: [
              'The Ṣaḥābah practiced speculative philosophy in secret.',
              'If the Ṣaḥābah did not need speculative innovations to understand ʿAqīdah, neither do we (“What was sufficient for them is sufficient for us”).',
              'The Ṣaḥābah explicitly endorsed theological taʾwīl.',
              'The Ṣaḥābah were unaware of matters concerning Allāh’s attributes.'
            ],
            a: 1,
            exp: 'Al-Athramī proved that since the Ṣaḥābah knew the revelation and remained upon plain textual terms without philosophical inventions, what was sufficient for them is sufficient for us.',
            ref: 'RoF p. 26 · Midterm Q29'
          },
          {
            q: 'What does the Qurʾānic verse “And the face of your Lord remains” (Sūrah ar-Raḥmān 55:27) affirm according to Ahlus-Sunnah?',
            tag: 'Submission · Attributes',
            opts: [
              'A metaphorical symbol for divine reward.',
              'An actual attribute of Allāh’s Face (Wajh) befitting His majesty without tashbīh.',
              'The survival of human souls.',
              'The destruction of the universe.'
            ],
            a: 1,
            exp: 'Ahlus-Sunnah affirms the literal attribute of Allah’s Face (Wajh) as a personal attribute (Ṣifah Dhātiyyah) without likening it to created faces.',
            ref: 'RoF p. 18 · Qurʾān 55:27 · Midterm Q18'
          },
          {
            q: 'True or False: Interpreting a divine attribute text in a way that attributes deficiency or imperfection to Allāh is classified as explicit disbelief (Kufr).',
            tag: '3 Rules of Taʾwīl',
            opts: ['True', 'False'],
            a: 0,
            exp: 'True. Under the three rules of taʾwīl, interpretations that impute flaws or deficiency to Allah constitute explicit kufr.',
            ref: 'RoF pp. 19–20 · Midterm Q19'
          },
          {
            q: 'What did the Prophet (ﷺ) specifically instruct believers to bite onto with their molars in the authentic ḥadīth?',
            tag: 'Sunnah vs Bidʿah',
            opts: [
              'Strict philosophical logic',
              'His Sunnah and the Sunnah of the Rightly Guided Caliphs',
              'The political treaties of the state',
              'Personal interpretations of ambiguous texts'
            ],
            a: 1,
            exp: 'The Prophet (ﷺ) commanded holding onto his Sunnah and the Sunnah of the Rightly Guided Caliphs (al-Khulafāʾ ar-Rāshidūn) with utmost firmness—biting onto them with the molars.',
            ref: 'RoF p. 23 · Abū Dāwūd 4607 · Midterm Q24'
          }
        ]
      }
    ],
    cards: [
      {
        h: 'Basmalah Evidence & Authentic Sunnahs',
        short: 'The general “ajtar/deformed” ḥadīth is weak, yet specific authentic reports make Basmalah mustaḥabb.',
        p: [
          'Weak Report Caution: The famous narration “Any important act not begun with Bismillāhir-Raḥmānir-Raḥīm is deformed (ajtar)” (al-Khaṭīb) is weak (ḍaʿīf; Irwāʾ al-Ghalīl 1/29–30).',
          'Authentic Proofs (Midterm Q12): Specific authentic ḥadīths establish mentioning Allah’s name before Wuḍūʾ (Abū Dāwūd, Tirmidhī; Ṣaḥīḥ Abī Dāwūd 92), before eating (“Bismillāhi fī awwalihi wa ākhirih” if forgotten — Abū Dāwūd, Tirmidhī), and before marital relations (Ṣaḥīḥ Muslim).',
          'Bathroom Exception: Adding the Basmalah before entering the restroom is not authentic (Tamām al-Munnah); the authentic duʿāʾ is Allāhumma innī aʿūdhu bika min al-khubuthi wal-khabāʾith (Bukhārī & Muslim).'
        ],
        more: { src: ['RoF p. 14', 'Irwāʾ al-Ghalīl 1/29–30', 'Midterm Q12'] }
      },
      {
        h: 'Allah’s Knowledge Everywhere & Denying “Busyness”',
        short: 'His Essence is above the Throne; His knowledge encompasses every atom; managing all affairs never tires Him.',
        p: [
          'Why Knowledge Is Everywhere (Midterm Q13): Ibn Qudāmah affirms Allah’s absolute omniscience and encompassment of every secret, thought, and atom—while His Essence (Dhāt) is transcendent above His Throne (Istiwāʾ).',
          'Denying “Busyness” (Midterm Q14): Denying that Allah can become distracted or too busy (cf. Qāf 50:38; al-Ḥadīd 57:4) affirms His infinite Power (Qudrah) and perfect Knowledge (ʿIlm): sustaining billions of creations simultaneously never burdens or wearies Him.'
        ],
        more: { src: ['RoF pp. 15–16', 'Qurʾān 50:38; 57:4', 'Midterm Q13–14'] }
      },
      {
        h: 'ar-Raḥmān vs. ar-Raḥīm',
        short: 'ar-Raḥmān = exclusive to Allah, universal mercy; ar-Raḥīm = specific mercy for believers (can apply metaphorically).',
        p: [
          'Shared Root: Both Names derive from raḥmah (mercy), yet each carries a distinct scope (Midterm Q15).',
          'ar-Raḥmān (The Most Merciful): Exclusively Allah’s Name (never given to creation even in indefinite form). It signifies His all-encompassing, universal mercy over all creatures—believers and disbelievers alike.',
          'ar-Raḥīm (The Ever Merciful): Signifies the special, enduring mercy reserved for believers, especially in the Hereafter (al-Aḥzāb 33:43). In indefinite form it may describe human compassion metaphorically (e.g., the Prophet ﷺ in at-Tawbah 9:128).'
        ],
        more: { src: ['RoF p. 15', 'Qurʾān 33:43; 9:128', 'Midterm Q15'] }
      },
      {
        h: 'Divine Wisdom & Why Minds Cannot Imagine Allah',
        short: 'Creation has supreme purpose (21:16); finite imagination only remixes sensory memories of created things.',
        p: [
          'Manifest Divine Wisdom (Midterm Q16): Allah did not create the heavens and earth in sport (al-Anbiyāʾ 21:16). Precise order, purpose, and sending prophets refute deist and atheist claims of a pointless universe.',
          'Limits of Imagination (Midterm Q17): Human imagination never creates from nothing—it only stitches together sensory pieces of created things (e.g., a unicorn = horse + stag + narwhal). Since the Uncreated Creator has no likeness (42:11), the finite mind cannot picture His Essence.'
        ],
        more: { src: ['RoF pp. 16–17', 'Qurʾān 21:16; 42:11', 'Midterm Q16–17'] }
      },
      {
        h: 'Biting onto the Sunnah with Molars',
        short: 'Unflinching grip on the Prophet’s ﷺ Sunnah and the Rightly Guided Caliphs when sects divide.',
        p: [
          'The Ḥadīth Metaphor (Midterm Q24): In the farewell admonition of al-ʿIrbāḍ ibn Sāriyah, the Prophet ﷺ commanded believers facing future divisions to hold fast to his Sunnah and the Sunnah of the Rightly Guided Caliphs (al-Khulafāʾ ar-Rāshidūn), saying: “Bite onto it with your molar teeth.”',
          'Exam Meaning: Molar teeth give the strongest, most unyielding grip—symbolizing total steadfastness in revelation and refusing to loosen one’s hold under pressure from innovation (bidʿah).'
        ],
        more: { src: ['RoF p. 23', 'Abū Dāwūd 4607', 'Midterm Q24'] }
      },
      {
        h: 'Warnings Against Bidʿah & Speculative Kalām',
        short: 'Stop where the Ṣaḥābah stopped; distrust beautified human opinions; what sufficed them suffices us.',
        p: [
          'ʿUmar ibn ʿAbd al-ʿAzīz (Midterm Q26): “Stop where the people stopped” means halting at the creed and terminology of the Companions, whose restraint sprang from knowledge and direct Prophetic insight.',
          'Imām al-Awzāʿī (Midterm Q28): “Beware of peoples’ opinions even if they beautify them with speech”—eloquent philosophical rhetoric (kalām) cannot override clear Qurʾān and Sunnah.',
          'al-Athramī’s Silencing Question (Midterm Q29): Since the Prophet ﷺ and the four Caliphs knew revelation completely yet avoided speculative innovations, their way is fully sufficient for every generation after them.'
        ],
        more: { src: ['RoF pp. 24–26', 'Midterm Q26, Q28–29'] }
      }
    ],
    sum: 'Submit to clear texts without asking “how”; distinguish kufr/sin/ḥaqīqah in taʾwīl; hold onto the Sunnah with molars and stop where the Ṣaḥābah stopped.',
    credit: 'IOU IAQD 102 · Lumʿat al-Iʿtiqād (RoF pp. 14–27) · Lectures 3–6'
  });
})();
