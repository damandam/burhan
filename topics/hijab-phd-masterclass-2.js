/* Hijab PhD Masterclass — Part 2: Modern Metaphysics (Sessions 9–13)
   Upgrades all 3 cards under atheism/proving-god/4-metaphysics:
   1. what-dependency-means (Explainer: stage + taxonomy + 6 first-principles cards)
   2. leibniz-psr (Debate Playbook: intuition + chess + 4 deep branches)
   3. oneness-and-the-trinity (Debate Playbook: intuition + stage + matrix + 4 deep branches)
   Source: Mohammed Hijab, “Inside My PhD Thesis” (Sapience Institute), sessions 8–14. */
(function () {
  'use strict';

  const PL = 'https://www.youtube.com/playlist?list=PLE4jCjpXgtqDYwFf4J0ms_YXlFqNpd6iG';
  const VID = {
    8: 'YGlTj8Zws3s',
    9: 'rftVpKcOgaI',
    10: 'Esb5yprsaJ4',
    11: 'mQGZ1Wf9Ceo',
    12: 'jlMziAOI_58',
    13: 'j6bQ9HNgYwM',
    14: 'O6e2iJcL-us'
  };
  const S_URL = n => 'https://www.youtube.com/watch?v=' + VID[n];
  const CR = (sessions) => 'Mohammed Hijab, “Inside My PhD Thesis” (' + sessions + ') · Burhān Masterclass';
  const Q = (ref, ar, en) => ({ by: 'Qurʾān ' + ref, ar, en, ref: 'Qurʾān ' + ref });

  window.AFTER = window.AFTER || [];
  window.AFTER.push(function (DATA) {
    function get(p) {
      let n = { children: DATA };
      for (const k of p.split('/')) {
        if (!n.children || !n.children[k]) return null;
        n = n.children[k];
      }
      return n;
    }

    /* =====================================================================
       CARD 1: what-dependency-means (Explainer: stage + taxonomy + 6 cards)
       ===================================================================== */
    const depNode = get('atheism/proving-god/4-metaphysics/what-dependency-means');
    if (depNode) {
      depNode.title = 'What does “depends on” really mean?';
      depNode.k = 'Grounding · Essence · Iftiqār · sessions 9, 12, 13';
      depNode.blurb = 'Why only external neediness (iftiqār) proves God—and why grounding, essence, and Allah’s real attributes never turn the argument back on Him.';
      depNode.article = {
        type: 'explainer',
        intro: 'Start from square one: if we say “everything dependent needs God,” an atheist will immediately ask, “Don’t God’s attributes depend on God’s essence—so isn’t God dependent too?” Sessions 9, 12, and 13 solve this from first principles by separating two completely different things people lump under the word “dependence”: (1) mere conceptual distinction within one unified reality, and (2) external neediness (iftiqār)—being propped up by something separable outside yourself.',
        visuals: [
          {
            kind: 'stage',
            title: 'Two Kinds of Dependence (Why God Is Never Dependent)',
            src: 'shots/pg-dependence-kinds.svg',
            cap: 'Left: External neediness (iftiqār)—one thing propped up or brought into being by a separable other (phone & charger, house & builder, child & parents, universe & parts). Right: Conceptual distinction—two aspects of one reality (face & smile, knife & sharpness, set & members). Allah’s essence and real attributes are never separable props (Qurʾān 42:11).'
          },
          {
            kind: 'taxonomy',
            items: [
              {
                tag: 'Pillar 1 · Most Important',
                tone: 't-ok',
                h: 'Asymmetry',
                p: 'Grounding runs strictly one way: if Fact A holds “in virtue of” Fact B, then Fact B cannot also hold in virtue of Fact A. Priority cannot be a two-way street.',
                ex: 'A shadow exists because a person blocks the light—the person does not exist because of their shadow. A smile exists in virtue of a face, never the reverse.'
              },
              {
                tag: 'Pillar 2',
                tone: 't-gold',
                h: 'Irreflexivity',
                p: 'Nothing can ground or explain its own existence. A thing cannot be ontologically prior to itself, because to give existence you would already have to exist.',
                ex: 'You cannot be your own father, and a sentence cannot be true solely because it says it is true. Self-grounding is circularity disguised as explanation.'
              },
              {
                tag: 'Pillar 3',
                tone: 't-gold',
                h: 'Transitivity',
                p: 'If A is grounded in B, and B is grounded in C, then A is grounded in C. Dependency passes right down the chain until it hits bedrock.',
                ex: 'If the light on your wall depends on the lamp, and the lamp depends on the power grid, then the light depends on the power grid—even across many intermediate links.'
              },
              {
                tag: 'Pillar 4',
                tone: 't-ok',
                h: 'Well-Foundedness',
                p: 'Chains of grounding cannot drop downward forever without a floor. Everything grounded must ultimately terminate in an ungrounded foundation (Absolute Ground / Wājib al-Wujūd).',
                ex: 'An infinite stack of borrowed money never creates a single real dollar; an endless chain of dependent mirrors reflects nothing unless there is a source of light.'
              }
            ]
          }
        ],
        cards: [
          {
            h: '1. Conceptual dependence vs. External Neediness (iftiqār)',
            short: 'Why a phone needing a charger proves a giver, whereas a face having a smile or a knife having sharpness never makes a thing “needy” of an outside creator.',
            p: [
              'First-principles distinction: When people hear “A depends on B,” they often confuse two utterly different relations. The first is external neediness (Arabic: iftiqār, from faqr—poverty/lack): one entity lacks self-sufficiency and is brought into being, sustained, or composed by something separable from itself. The second is internal or conceptual dependence: noticing two inseparable aspects of one unified thing.',
              'Hijab’s everyday analogies for external neediness (proves God): (1) Phone and charger—a phone’s battery runs flat without an external power source; (2) House and builder / child and parents—each receives its existence from an outside cause; (3) Human survival—food, water, air, and shelter prove visceral existential lack; (4) Universe and its parts—anything assembled from parts can be taken apart and rearranged.',
              'Hijab’s everyday analogies for non-needy dependence (never applies to God as a flaw): (1) A shadow and a person—asymmetric dependence, yet the shadow does not make the person “composite” out of two separate creatures; (2) A face and a smile—you cannot peel the smile off and hand it across the room; (3) A knife and its sharpness—though in created knives sharpness is a separable accident that can dull, in the mind you distinguish “metal” from “sharp” without implying two separate objects propping each other up.',
              'The Qurʾānic categories (Qurʾān 35:15): Revelation already draws this exact line using faqr (existential neediness) and ghinā (absolute self-sufficiency). Every created thing is poor (faqīr) before Allah; Allah alone is al-Ghanī, completely free of external need.'
            ],
            more: {
              facts: [
                ['Arabic term', 'Iftiqār (existential neediness) vs. Ghinā (self-sufficiency)'],
                ['Key verse', 'Qurʾān 35:15 (al-fuqarāʾ ilā Allāh / al-Ghanī)'],
                ['Needy examples', 'Phone/charger, house/builder, child/parents'],
                ['Aspect examples', 'Smile/face, shadow/person, knife/sharpness']
              ],
              quotes: [
                Q('35:15', 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ', 'O mankind, you are those in need of Allah, while Allah is the Free of need, the Praiseworthy.')
              ],
              src: ['Mohammed Hijab, Inside My PhD Thesis, Session 9 & Session 13', 'Qurʾān 35:15'],
              credit: CR('sessions 9, 13'),
              link: S_URL(9)
            }
          },
          {
            h: '2. Grounding in Analytic Metaphysics: Fine, Rosen, Koslicki & Audi',
            short: 'What “grounding” means without jargon: a non-causal “in virtue of” ladder that replaces vague causal talk.',
            p: [
              'Why philosophers invented “grounding”: In the 20th century, empiricists tried to reduce all explanation to physical cause-and-effect in time (billiard ball A hits billiard ball B). Contemporary analytic metaphysicians—led by Kit Fine, Gideon Rosen, Kathrin Koslicki, and Paul Audi—showed that reality also has a non-causal vertical structure: “Fact A obtains in virtue of Fact B.”',
              'Simple beginner example: Why is a stop sign an octagon? Not because a factory worker bumped it with a hammer five minutes ago (that is efficient causation), but because it has eight straight sides! Having eight sides grounds being an octagon. Similarly, a rose is colored in virtue of being red—redness grounds coloredness simultaneously, with zero time gap.',
              'Why this strengthens the proof for God: Because grounding is non-temporal and non-physical, an atheist cannot deflect the argument by saying “maybe time started at the Big Bang” or “maybe David Hume doubted physical causation.” Even at a single frozen instant of time, every composite, contingent fact stands on a vertical ladder of grounding that demands an ungrounded Absolute Ground.'
            ],
            more: {
              facts: [
                ['Key theorists', 'Kit Fine, Gideon Rosen, Kathrin Koslicki, Paul Audi'],
                ['Core connective', '“In virtue of” (non-causal metaphysical priority)'],
                ['Contrast', 'Causes push in time; grounding builds vertically'],
                ['Debate payoff', 'Bypasses Big-Bang time & Humean causation dodges']
              ],
              src: [
                'Kit Fine, “Guide to Ground” (2012)',
                'Gideon Rosen, “Metaphysical Dependence: Grounding and Reduction” (2010)',
                'Kathrin Koslicki, “Varieties of Ontological Dependence” (2012)',
                'Paul Audi, “Grounding: Toward a Theory of the In-Virtue-Of Relation” (2012)'
              ],
              credit: CR('session 9 & session 12'),
              link: S_URL(12)
            }
          },
          {
            h: '3. Schaffer’s Attack on Transitivity & Kit Fine’s Reply',
            short: 'Does grounding break down over multi-step chains? How distinguishing partial vs. full grounding saves transitivity.',
            p: [
              'Jonathan Schaffer’s famous counterexample: Suppose set S = {a, b, c}. Schaffer points out three steps: (1) The fact “c is a member of S” grounds “S has three members.” (2) “S has three members” grounds “S is finite.” (3) Yet does “c is a member of S” alone explain why S is finite? No—a member could belong to an infinite set too! So Schaffer claimed transitivity fails for grounding.',
              'Kit Fine’s surgical reply (and Hijab’s resolution): Schaffer conflated partial grounding with full grounding. “c is a member of S” is only a PARTIAL ground of “S has three members”—the FULL ground is the entire trio of facts: (a ∈ S) AND (b ∈ S) AND (c ∈ S) AND nothing else is in S.',
              'Transitivity restored: Once you track FULL grounds, transitivity holds cleanly: the full ground (all three members and no others) grounds “S has three members,” which grounds “S is finite,” and indeed all three members together (and no others) DO fully ground why S is finite! Likewise, in the cosmological argument, the FULL collection of needy things together is grounded in the Self-Sufficient Creator.'
            ],
            more: {
              facts: [
                ['Objector', 'Jonathan Schaffer (“Grounding, Transitivity, and Contrastivity”)'],
                ['Defender', 'Kit Fine (Partial vs. Full Grounding)'],
                ['Schaffer’s trick', 'Single member c ∈ S treated as full ground of finitude'],
                ['Result', 'Full grounding preserves transitivity cleanly']
              ],
              src: [
                'Jonathan Schaffer, “Grounding, Transitivity, and Contrastivity” (2012)',
                'Kit Fine, “Guide to Ground” (2012)',
                'Mohammed Hijab, Inside My PhD Thesis, Session 9'
              ],
              credit: CR('session 9'),
              link: S_URL(9)
            }
          },
          {
            h: '4. E. J. Lowe on General vs. Individual Essence (Dhāt)',
            short: 'What makes a thing what it is—and why real essence never forces God to depend on external “parts”.',
            p: [
              'What is essence (dhāt / māhiyya)? Imagine asking two different questions about a thing: “That it exists” (wujūd) versus “What it is” (māhiyya / essence). E. J. Lowe clarifies that essence is what defines the identity of a thing—for example, a triangle is a triangle in virtue of being a three-sided closed plane figure, not the other way around.',
              'Lowe’s General vs. Individual Essence: General essence answers “what kind of thing is it?” (what makes any triangle a triangle, or any horse a horse). Individual essence answers “what makes THIS specific individual the exact individual it is rather than an identical twin?” (e.g., Socrates being this very person, not just “a human”).',
              'Why this matters for God: For created things like us, our essence does not guarantee our existence—you can understand perfectly what a unicorn or a human child is without it existing. For Allah (Wājib al-Wujūd), necessary existence belongs to His very essence/reality; He does not borrow existence from an outside blueprint or assemble His individual essence out of spare parts.'
            ],
            more: {
              facts: [
                ['Key philosopher', 'E. J. Lowe (neo-Aristotelian essence theory)'],
                ['General essence', 'What kind of thing X is (e.g., three-sided figure)'],
                ['Individual essence', 'What makes X this exact individual rather than another'],
                ['Theistic link', 'Contingent essences don’t confer existence; Allah’s does']
              ],
              src: [
                'E. J. Lowe, “What is the Source of Our Knowledge of Modal Truths?” / “Two Notions of Being”',
                'Ibn Sīnā, al-Ishārāt wa al-Tanbīhāt',
                'Mohammed Hijab, Inside My PhD Thesis, Session 9 & Session 12'
              ],
              credit: CR('session 9 & session 12'),
              link: S_URL(12)
            }
          },
          {
            h: '5. Nominalism & Deflationary Metaphysics: No Exotic Objects Needed',
            short: 'Do we have to believe in spooky Platonic numbers or abstract “grounding particles” for the proof to work? No.',
            p: [
              'The empiricist complaint (Session 12): Anti-metaphysicians and nominalists object that modern metaphysicians inflate reality with ghostly “abstract objects” (Platonic numbers, uninstantiated properties, sets, and mysterious grounding relations) that nobody can put in a test tube.',
              'Hijab’s deflationary/minimalist defense: The proof of God does NOT require Platonism or an “inflationary” zoo of abstract objects! Even if numbers and properties are just useful ways of describing concrete things (nominalism), concrete physical realities right in front of us undeniably exhibit external neediness: phones need chargers, children depend on parents, molecules depend on atoms, and composite structures depend on their components.',
              'Ordinary dependence is enough: Take just those concrete dependent realities, apply asymmetry (nothing generates itself) and well-foundedness (an endless chain of receivers never produces a giver), and you still arrive at an ungrounded, self-sufficient Creator—no exotic Platonic heaven required.'
            ],
            more: {
              facts: [
                ['Inflationary view', 'Platonism: numbers, sets, universals exist mind-independently'],
                ['Deflationary view', 'Nominalism: only concrete particulars truly exist'],
                ['Hijab’s strategy', 'Argument works on concrete neediness alone'],
                ['Burden check', 'Zero dependence on spooky abstracta']
              ],
              src: [
                'Mohammed Hijab, Inside My PhD Thesis, Session 12 & Session 13',
                'David Hume, An Enquiry Concerning Human Understanding (replied to in S13)'
              ],
              credit: CR('sessions 12, 13'),
              link: S_URL(12)
            }
          },
          {
            h: '6. Why Allah’s Real Attributes Are NOT Needy Parts (Qurʾān 42:11)',
            short: 'Answering both the atheist (“attributes make God composite”) and extreme Divine Simplicity: distinction without separability.',
            p: [
              'The double trap: Atheists (and strict Muʿtazilī / Avicennan Divine Simplicity theorists) argue: “If Allah has real distinct attributes—Knowledge, Power, Will, Mercy—then His essence depends on those attributes or is composed of parts, making Him contingent.”',
              'Why created analogies break at the Creator (Q. 42:11): In a created knife, steel and sharpness are separable—you can dull the blade or melt the steel, so the knife depends on external forging. In Allah, His attributes are eternal, essential, and non-separable. Allah’s Knowledge does not “prop up” His Power like bricks holding up a roof, nor can any attribute be peeled away, added later, or outsourced.',
              'Hijab’s sharp synthesis: Conceptual distinction (you can think about Allah’s Knowledge separately from His Mercy) is NOT ontological neediness (iftiqār). Rejecting all real attributes leaves a bare, featureless abstraction—as Ibn Taymiyyah warned, a deity stripped of all real attributes collapses toward nothingness—whereas affirming Allah’s attributes “with nothing like Him” (42:11) preserves both absolute self-sufficiency (al-Ghanī) and the living God of revelation.'
            ],
            more: {
              facts: [
                ['Key verse', 'Qurʾān 42:11 — “There is nothing like unto Him”'],
                ['What attributes are NOT', 'Separable spare parts or borrowed batteries'],
                ['Atharī / Hijab stance', 'Real distinct attributes without composition or likeness'],
                ['Contrast', 'Ibn Sīnā’s bare simplicity vs. Qurʾānic Living Creator']
              ],
              quotes: [
                Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.')
              ],
              src: [
                'Qurʾān 42:11; 35:15',
                'Ibn Taymiyyah, al-Tadmuriyya & Darʾ Taʿāruḍ',
                'Mohammed Hijab, Inside My PhD Thesis, Session 9 & Session 21'
              ],
              credit: CR('sessions 9, 21'),
              link: S_URL(9)
            }
          }
        ],
        evidence: [
          Q('35:15', 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ', 'O mankind, you are those in need of Allah, while Allah is the Free of need, the Praiseworthy.'),
          Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.')
        ],
        sum: 'Grounding runs asymmetrically, irreflexively, transitively, and terminates in an ungrounded foundation. Only external neediness (iftiqār, Q. 35:15)—not conceptual distinction—needs an outside Giver; so the universe points to Allah, while Allah’s inseparable attributes (Q. 42:11) never make Him needy.',
        credit: CR('sessions 9, 12, 13'),
        link: PL
      };
    }

    /* =====================================================================
       CARD 2: leibniz-psr (Debate Playbook: intuition + chess + 4 branches)
       ===================================================================== */
    const psrNode = get('atheism/proving-god/4-metaphysics/leibniz-psr');
    if (psrNode) {
      psrNode.title = 'Leibniz and the Principle of Sufficient Reason (PSR)';
      psrNode.k = 'PSR · BCCF · Modal Collapse · sessions 10, 14';
      psrNode.blurb = 'Does everything need an explanation? How to beat van Inwagen’s BCCF trap, Modal Collapse, quantum randomness, and Graham Oppy.';
      psrNode.article = {
        claim: 'The Principle of Sufficient Reason is either refuted by quantum randomness or self-destructs: if a Necessary God explains everything, then every event becomes necessary (modal collapse) and contingency vanishes.',
        tree: {
          who: 'Opening move · 01',
          theyWho: 'They say',
          they: 'Leibniz’s Principle of Sufficient Reason fails: either quantum particles pop up with no reason, or—as Peter van Inwagen proved with the Big Conjunctive Contingent Fact (BCCF)—if a necessary God explains all contingent facts, everything becomes logically necessary (modal collapse)!',
          we: 'Two fatal mistakes in one objection. First, our dependency proof does NOT need Leibniz’s unrestricted “Strong PSR”—it only needs the narrower rule that externally needy (contingent) reality requires an outside ground, and quantum indeterminacy cannot refute a metaphysical principle because empirical data always underdetermines competing physical theories. Second, modal collapse only hits a God who acts like a blind machine; a Necessary Being with libertarian free will explains WHY this contingent universe exists without making it necessary in itself (it remains mumkin li-dhātihi, contingent in itself, yet wājib li-ghayrihi, settled through another).',
          forkTitle: 'Four major PSR battlegrounds · pick their follow-up',
          forkSub: 'Tap any objection below to see the exact philosophical breakdown and counter-move.',
          more: {
            h: 'PSR, Van Inwagen’s BCCF, & Defeating Modal Collapse',
            facts: [
              ['Strong PSR (Leibniz)', 'EVERY true fact/proposition has a sufficient explanation'],
              ['Weak PSR (Pruss / Course)', 'Every contingent being/fact has (or possibly has) an explanation'],
              ['BCCF Trap (van Inwagen)', 'The Big Conjunctive Contingent Fact of all contingent truths'],
              ['Islamic Solution', 'Free Divine Will + Contingent in itself, necessary via another']
            ],
            visuals: [
              {
                kind: 'intuition',
                picture: {
                  k: 'Everyday Picture',
                  h: 'The Train & the Free Driver',
                  p: 'An endless string of train carriages still cannot move itself—it needs an engine outside the carriages. Now suppose the engine driver freely chooses to pull the train north instead of south. The driver’s free choice fully explains why the train goes north, yet going north wasn’t forced by logic—the train could have gone south if the driver had chosen differently!'
                },
                logic: {
                  k: 'Formal Logic (Strong vs. Weak PSR)',
                  h: 'Narrow the Target, Avoid the Trap',
                  p: 'Strong PSR says: every truth p has an explanation q that entails p. Applied to the conjunction of all contingent facts (BCCF), if q is necessary and q entails BCCF, then BCCF becomes necessary (Modal Collapse). Weak/Dependency PSR says: every contingent entity or state of affairs has a sufficient ground—which can be a necessary agent’s non-necessitating free decree.'
                },
                aha: {
                  k: 'The Aha! Takeaway',
                  h: 'Choice Explains Without Forcing',
                  p: 'Explanation does NOT equal logical necessity. A free agent choosing Option A over Option B gives a real, sufficient reason why A happened (the agent willed A for reasons of wisdom), while leaving A genuinely contingent in itself—destroying modal collapse at its root.'
                }
              },
              {
                kind: 'chess',
                moves: [
                  {
                    tone: 'm-them',
                    k: '1 · Opening (van Inwagen)',
                    h: 'The BCCF Trap',
                    p: 'Put every contingent fact in the universe into one giant list (the Big Conjunctive Contingent Fact, BCCF). What explains the whole list? Not a contingent fact (that would already be inside the list, making it explain itself). So it must be a Necessary Being.'
                  },
                  {
                    tone: 'm-trap',
                    k: '2 · The Danger',
                    h: 'Modal Collapse',
                    p: 'Wait—if a Necessary Being necessarily exists and necessarily causes BCCF, then BCCF could not have been otherwise! Suddenly every coffee you drank and every galaxy in space is logically necessary, erasing contingency and contradicting premise 1.'
                  },
                  {
                    tone: 'm-us',
                    k: '3 · Counter-Move',
                    h: 'Libertarian Divine Will',
                    p: 'Break the chain between “God exists necessarily” and “God had to create this exact world.” Allah possesses real, libertarian free will (Qurʾān 11:107: Faʿʿālun limā yurīd). He could have created a different world—or none at all.'
                  },
                  {
                    tone: 'm-mate',
                    k: '4 · Checkmate',
                    h: 'Contingent in Itself, Necessary Through Another',
                    p: 'Classical Islamic metaphysics solves the puzzle cleanly: relative to Allah’s settled decree, the world exists certainly (wājib li-ghayrihi); in its own nature, it remains non-necessary and dependent (mumkin li-dhātihi). Contingency survives intact!'
                  }
                ]
              }
            ],
            p: [
              '1. What is the Principle of Sufficient Reason (PSR)?: Formulated sharply by Gottfried Wilhelm Leibniz (d. 1716—who co-invented calculus alongside Newton and corresponded with Samuel Clarke), the PSR states that nothing happens without a reason why it is so rather than otherwise. Why is there something rather than nothing? Why are things arranged this way rather than another? Together with Leibniz’s Predicate-in-Subject theory of truth (PICT), Leibniz’s Strong PSR claimed every truth has an explanation.',
              '2. Why our argument is safer than Leibniz’s Strong PSR: You do NOT need to defend “every mathematical or logical truth has an external cause” or even Strong PSR in its unrestricted form. Dependency arguments only require that externally needy, composite, contingent things cannot ground themselves—a much narrower, common-sense principle.',
              '3. How Free Divine Will defeats Modal Collapse: Van Inwagen’s objection assumes that if A (Necessary God) explains B (the contingent cosmos), A must logically necessitate B. That only happens for impersonal, mechanical causes (or a Leibnizian God forced to pick the “best of all possible worlds”). A personal Creator with real will (irādah) explains B through His free, wise choice—so B is explained without becoming logically necessary.',
              '4. Classical Islamic distinction—Mumkin li-dhātihi vs. Wājib li-ghayrihi: Ibn Sīnā, al-Ghazālī, al-Rāzī, and Ibn Taymiyya all distinguished what a thing is “in itself” from what it is “through another.” Even once Allah wills a universe into existence, the universe never becomes self-sufficient (wājib li-dhātihi); it stays dependent in itself at every moment.'
            ],
            quotes: [
              Q('11:107', 'إِنَّ رَبَّكَ فَعَّالٌ لِّمَا يُرِيدُ', 'Indeed, your Lord is an effecter of what He wills.'),
              Q('36:82', 'إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ', 'His command is only when He intends a thing that He says to it, “Be,” and it is.')
            ],
            shots: [
              {
                src: 'shots/pg-set-of-dependents.svg',
                cap: 'Every member of the contingent collection needs an outside Giver (Qurʾān 35:15); Allah’s free decree explains the whole collection without turning it into a necessary being.'
              }
            ],
            src: [
              'G. W. Leibniz, Monadology §32 & Leibniz–Clarke Correspondence',
              'Peter van Inwagen, An Essay on Free Will (1983), pp. 202–204',
              'Alexander Pruss, The Principle of Sufficient Reason: A Reassessment (2006)',
              'Graham Oppy, Arguments Against Gods (2006)',
              'Mohammed Hijab, Inside My PhD Thesis, Session 10 & Session 14'
            ],
            credit: CR('sessions 10, 14'),
            link: S_URL(10)
          },
          next: [
            {
              optWho: 'Watch out · if they say',
              optLabel: '1. Peter van Inwagen’s BCCF objection in full: “You can’t explain the whole contingent set!”',
              theyWho: 'If they press van Inwagen',
              they: 'Put every contingent fact in the universe into one giant conjunction—the Big Conjunctive Contingent Fact (BCCF). Its explanation can’t be contingent (circular, since it would be inside BCCF), and if it’s necessary, BCCF becomes necessary too!',
              who: 'Dismantle the BCCF dilemma',
              we: 'Van Inwagen’s fork only works if you assume every explanation must entail its effect by blind logical necessity. A free Necessary Being who chooses to create X rather than Y explains X via His volition (irādah)—and “God chose X” is itself a contingent divine act grounded in a Necessary Agent, not a blind deduction!',
              more: {
                h: '1. Unpacking & Answering Peter van Inwagen’s BCCF',
                facts: [
                  ['Who raised it', 'Peter van Inwagen (An Essay on Free Will, 1983)'],
                  ['BCCF defined', 'The conjunction (A ∧ B ∧ C ∧ …) of all contingent facts'],
                  ['His hidden premise', 'If X explains Y, X must logically necessitate Y'],
                  ['The refutation', 'Libertarian free choice explains without necessitating']
                ],
                p: [
                  'Step-by-step walkthrough of van Inwagen’s trap: Let P be the Big Conjunctive Contingent Fact (every contingent truth joined by “and”). Because P is contingent, PSR demands an explanation Q. Can Q be contingent? No—then Q would already be one of the conjuncts inside P, meaning P explains itself (violating irreflexivity!). So Q must be necessary. But van Inwagen argues: if Q is a necessary truth and Q sufficiently explains P, why didn’t Q yield P in every possible world? If Q yields P in every world, then P itself is true in every world—meaning nothing is contingent!',
                  'Why the hidden premise fails (William Lane Craig, Alexander Pruss & Islamic Kalām): Explanation does NOT require logical entailment. Ask yourself: why did you raise your right hand rather than your left hand five seconds ago? Because you freely chose to. Even if nothing forced you to raise the right hand, your free agency explains the action. Likewise, Allah is a Necessary Being whose essence exists necessarily, yet His creative act (“Be!”—Q. 36:82) is a free, non-necessitated choice.',
                  'Contrastive explanation: Even if we ask “Why did Allah create Universe U rather than Universe V (or nothing)?”, the answer is His wise, free preference (tarjīḥ / ikhtiyār)—choosing for real reasons of wisdom without being compelled by them. As Hijab emphasizes, a Necessary Being with will is the ONLY coherent escape from van Inwagen’s fork.'
                ],
                quotes: [
                  Q('28:68', 'وَرَبُّكَ يَخْلُقُ مَا يَشَاءُ وَيَخْتَارُ', 'And your Lord creates what He wills and chooses.')
                ],
                src: [
                  'Peter van Inwagen, An Essay on Free Will (1983)',
                  'Alexander Pruss, The Principle of Sufficient Reason (2006)',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 10'
                ],
                credit: CR('session 10'),
                link: S_URL(10)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '2. Modal Collapse: “If God explains everything, nothing could have been different!”',
              theyWho: 'If they press Modal Collapse',
              they: 'You started by saying “the universe is contingent (could have been otherwise).” But once you hook it up to an unchanging Necessary God, everything becomes fixed—so nothing is contingent after all!',
              who: 'Separate “necessary in itself” from “certain via another”',
              we: 'That confuses two completely different senses of “necessary.” A lamp only shines because it is plugged into the socket—relative to the socket being on, the light is guaranteed; in itself, the lamp has zero power and remains dependent. Everything created is contingent in itself (mumkin li-dhātihi), even when settled by Allah’s free decree (wājib li-ghayrihi).',
              more: {
                h: '2. Modal Collapse Explained Simply (And Refuted)',
                facts: [
                  ['What “modal” means', 'Possibility, contingency, necessity (could-have-been vs. must-be)'],
                  ['The collapse charge', 'Contingent + Necessary Ground → everything collapses to Necessary'],
                  ['Key distinction', 'Necessity of the consequence vs. necessity of the consequent'],
                  ['Islamic formula', 'Mumkin li-dhātihi (contingent in itself), wājib li-ghayrihi (via another)']
                ],
                p: [
                  'Modal logic in plain English: Philosophers talk about “possible worlds”—ways reality could have been. Something is “contingent” if it exists in our world but fails to exist in some other possible world (for example, your coffee mug). Something is “necessary” if it exists in ALL possible worlds (no alternative is even coherent). “Modal collapse” means all possible worlds collapse into just ONE world—nothing could ever have been different.',
                  'The crucial logical fallacy behind Modal Collapse: Consider the statement “Necessarily, if Allah wills X, then X exists.” That is a conditional certainty (necessity of the consequence: IF He wills it, it happens). It does NOT mean “X itself exists necessarily in every possible world” (necessity of the consequent)! Because Allah freely willed X rather than Y, there are other possible worlds where Allah willed Y instead.',
                  'The classical Muslim thinkers’ rule: Ibn Sīnā, al-Ghazālī, and Ibn Rushd all highlighted that something can be contingent in its own essence (mumkin li-dhātihi—needing a giver, never self-sufficient) while being guaranteed to exist once its giver decrees it (wājib li-ghayrihi). Existence was split at step 1 into self-sufficient vs. needy, and receiving existence from Allah never transforms a needy creature into a self-sufficient god!'
                ],
                src: [
                  'Mohammed Hijab, Inside My PhD Thesis, Session 10 & Session 14',
                  'Ibn Sīnā, al-Shifāʾ (Ilāhiyyāt) on mumkin li-dhātihi vs. wājib li-ghayrihi'
                ],
                credit: CR('sessions 10, 14'),
                link: S_URL(14)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '3. Quantum Indeterminacy: “Subatomic particles decay without any cause or reason!”',
              theyWho: 'If they cite quantum physics',
              they: 'Modern physics killed Leibniz’s PSR! In quantum mechanics, a radioactive atom decays at a completely random moment with no hidden reason why it decayed now rather than five seconds later.',
              who: 'Invoke underdetermination & non-causal grounding',
              we: 'Quantum physics cannot refute a metaphysical principle for three reasons: (1) Empirical observations underdetermine quantum interpretations—deterministic models like Bohmian mechanics match the exact same equations as Copenhagen indeterminism; (2) Even if a decay lacks a prior deterministic trigger, the quantum field, laws, and particle still depend ontologically on something right now to exist at all; (3) Indeterminacy is not “nothing producing something.”',
              more: {
                h: '3. Why Quantum Indeterminacy Never Refutes Dependency or PSR',
                facts: [
                  ['Underdetermination', 'Same math supports both Copenhagen (indeterministic) & Bohmian (deterministic)'],
                  ['Causal vs. Grounding', 'Even an “uncaused” decay depends on the quantum field, laws & spacetime'],
                  ['Not ex nihilo', 'Quantum vacuum is a structured physical system, NOT absolute nothingness'],
                  ['Pruss’s check', 'Probabilistic explanation (e.g. half-life law) is still an explanation']
                ],
                p: [
                  '1. Scientific underdetermination of theories (Quine–Duhem): Science gives us mathematical predictions, not an automatic choice between philosophical interpretations. The standard Copenhagen reading says radioactive decay is irreducibly random; De Broglie–Bohm pilot-wave theory reproduces the exact same experimental data deterministically! Because physics itself cannot settle which interpretation is metaphysically true, quantum data cannot falsify PSR.',
                  '2. Probabilistic explanations vs. brute nothingness: Even under an indeterministic interpretation, a uranium atom does not decay out of pure magic—it decays because of its unstable nuclear structure, governed by quantum laws and probability amplitudes. As Alexander Pruss notes, why did it decay? Because of its unstable nucleus and the probabilistic propensity—that is a genuine (non-necessitating) explanation!',
                  '3. Vertical dependence remains 100% intact: Even if you grant totally uncaused quantum jumps in time, ask what grounds the quantum field itself, the constants of nature, and the particles that exist right now. A “quantum vacuum” is a bubbling physical sea of energy and laws—it is composite, changeable, and externally needy (iftiqār), pointing straight to al-Ghanī.'
                ],
                src: [
                  'Alexander Pruss, The Principle of Sufficient Reason (ch. 8 on Quantum Mechanics)',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 10'
                ],
                credit: CR('session 10'),
                link: S_URL(10)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '4. Oppy & Pruss: “Pruss’s Weak→Strong PSR fails, and Oppy shows PSR creates ‘explained unexplained’ facts!”',
              theyWho: 'If they cite Graham Oppy',
              they: 'In Arguments Against Gods, Graham Oppy dismantles Alexander Pruss’s attempt to derive Strong PSR from Weak PSR—and argues that if brute facts are logically possible, Strong PSR entails absurd “explained unexplained” facts.',
              who: 'Expose Oppy’s circular assumption of brute facts',
              we: 'Look closely at Oppy’s trick: his argument ONLY works if you first grant him that “brute unexplained contingent facts” are genuinely possible! But whether brute facts are possible is the very point under dispute—and our dependency proof doesn’t even need Pruss’s leap from Weak PSR to Strong PSR to reach a Necessary Being.',
              more: {
                h: '4. Pruss (Weak → Strong PSR) vs. Graham Oppy’s Counterattack',
                facts: [
                  ['Pruss’s Weak PSR', 'Every contingent fact POSSIBLY has an explanation'],
                  ['Pruss’s move', 'Assume p is contingent & unexplained → consider “p is true and unexplained” → contradiction'],
                  ['Oppy’s reply', 'Argues “explained unexplained” facts follow if brute facts exist'],
                  ['Hijab’s verdict', 'Oppy begs the question by assuming brute facts; dependency needs less']
                ],
                p: [
                  'How Alexander Pruss derives Strong PSR from Weak PSR: Start with Weak PSR (merely: every contingent truth possibly has an explanation). Now imagine, for contradiction, that some contingent fact p actually has NO explanation (it is a brute fact). Form a new contingent fact q: “p is true AND p has no explanation.” By Weak PSR, q must possibly have an explanation E. If E explains q, then E explains both why p is true AND why p has no explanation. Wait—if E explains why p is true, then p DOES have an explanation (E)! Contradiction! Therefore, no brute contingent facts can exist.',
                  'Graham Oppy’s counter in Arguments Against Gods: Oppy tries to turn Pruss’s argument on its head, claiming that if brute facts are possible in the first place, Strong PSR forces absurd “explained unexplained” states—or else Weak PSR must be rejected right alongside Strong PSR.',
                  'Hijab’s two-part surgical answer: First, Oppy’s parody assumes from the outset that brute facts are genuinely coherent/possible—which begs the question against the rationalist who rejects brute contingent existence as incoherent (like a square circle or an uncaused appearance from nothing). Second, and even better: Ibn Sīnā’s dependency proof does NOT hang on Pruss’s Weak→Strong PSR bridge! Even without Weak→Strong PSR, you cannot have an endless or ungrounded collection of externally needy things (iftiqār) floating in existence without an outside Necessary Ground.'
                ],
                src: [
                  'Alexander Pruss, The Principle of Sufficient Reason (2006)',
                  'Graham Oppy, Arguments Against Gods (2006)',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 10 & Session 14'
                ],
                credit: CR('sessions 10, 14'),
                link: S_URL(10)
              },
              next: []
            }
          ]
        },
        sum: 'Our dependency argument avoids Leibniz’s unrestricted Strong PSR; quantum indeterminacy is underdetermined and still ontologically dependent; Oppy assumes brute facts to attack Pruss; and libertarian divine will explains a contingent cosmos (mumkin li-dhātihi, wājib li-ghayrihi) with zero modal collapse.'
      };
    }

    /* =====================================================================
       CARD 3: oneness-and-the-trinity (Debate Playbook: intuition + stage + matrix + 4 branches)
       ===================================================================== */
    const oneNode = get('atheism/proving-god/4-metaphysics/oneness-and-the-trinity');
    if (oneNode) {
      oneNode.title = 'Can there be more than one God? Oneness and the Trinity';
      oneNode.k = 'Tawḥīd · Ibn Sīnā · al-Rāzī · Trinity · sessions 8, 11';
      oneNode.blurb = 'The Moustache Argument, Ibn Sīnā’s proof of One Necessary Being, al-Rāzī vs. William Lane Craig’s Social Trinity, and why Allah’s 99 Names are not 99 persons.';
      oneNode.article = {
        claim: 'Even if a Necessary Being exists, why couldn’t there be two or more necessary gods—or three divine Persons (Father, Son, and Holy Spirit) sharing one divine nature?',
        tree: {
          who: 'Opening move · 01',
          theyWho: 'They say',
          they: 'Fine—suppose a Necessary Being exists. That still doesn’t prove strict Islamic monotheism (Tawḥīd)! Why couldn’t there be two Necessary Beings, or a Trinity of three divine Persons who are each God?',
          we: 'Because two Necessary Beings would have to differ by something—and whatever differentiates them could have been otherwise (contingent), which disqualifies it from belonging to a purely Necessary Being! And if nothing distinguishes them, there aren’t two at all. As for the Trinity: the Latin model collapses into an identity contradiction (three distinct Persons each identical to one numerically identical God), while the Social model (three minds/wills, like William Lane Craig’s) collapses into three separate gods refuted by both Ibn Sīnā and Fakhr al-Dīn al-Rāzī.',
          forkTitle: 'Four follow-ups on Oneness, the Trinity & Allah’s Names',
          forkSub: 'Pick any counter-argument—Latin Trinity, Social Trinity, polytheism/perfection, or Allah’s 99 Attributes.',
          more: {
            h: 'Why Only One Necessary Being Exists (Ibn Sīnā, al-Rāzī & Tawḥīd)',
            facts: [
              ['Ibn Sīnā’s core rule', 'Two Necessary Beings require a distinguishing feature—which must be contingent'],
              ['Peter Adamson’s analogy', 'NB1 vs. NB2 with a moustache → the moustache disqualifies NB2'],
              ['Latin Trinity trap', '1 will & 1 essence, yet 3 Persons = broken numerical identity'],
              ['Social Trinity trap', '3 wills/consciousnesses (WLC) = 3 separate gods (al-Rāzī)']
            ],
            visuals: [
              {
                kind: 'intuition',
                picture: {
                  k: 'The Moustache Argument',
                  h: 'Two Identical Twins—Plus a Moustache',
                  p: 'Imagine two supposed “Necessary Beings”: NB1 and NB2. If they are two, something must tell them apart—say, NB2 has a moustache and NB1 doesn’t (Peter Adamson’s famous example). But having or lacking a moustache could clearly have been otherwise! So NB2 includes a contingent feature, meaning NB2 is composite and NOT purely necessary.'
                },
                logic: {
                  k: 'Ibn Sīnā’s Oneness Proof',
                  h: 'Shared Necessity Cannot Individuate',
                  p: 'Suppose X and Y are both Wājib al-Wujūd (Necessary in Existence). Both share “necessary existence.” To be two distinct entities, X must have feature F that Y lacks. Either F is essential to necessary existence (then Y would have F too, making X = Y), or F is accidental/non-essential to necessary existence (then X depends on F and is composite/contingent). Therefore, at most ONE Necessary Being can exist.'
                },
                aha: {
                  k: 'The Aha! Takeaway',
                  h: 'One Source, Zero Rivals',
                  p: 'You cannot multiply “Absolute Self-Sufficiency” like mass-produced iPhones. Any distinguishing badge—a moustache, a separate location, a distinct ego or will—introduces contingency and composition. Strict Tawḥīd isn’t just revealed in Sūrat al-Ikhlāṣ; it is mathematically forced by necessity itself.'
                }
              },
              {
                kind: 'stage',
                title: 'Why Two Necessary Beings Are Impossible',
                src: 'shots/pg-oneness.svg',
                cap: 'Ibn Sīnā’s oneness proof (visualized via Peter Adamson’s moustache example): either NB2 differs by a contingent feature (so NB2 isn’t purely necessary), or there is zero difference (so there are not two). Qurʾān 21:22 confirms the cosmic consequence of rival deities.'
              },
              {
                kind: 'matrix',
                cols: [
                  'Model',
                  'How Many Wills / Minds?',
                  'Fatal Philosophical Problem',
                  'Qurʾānic / Islamic Answer'
                ],
                rows: [
                  [
                    'Islamic Tawḥīd',
                    'One Living Self (one Divine Will, one Knowledge, one Power)',
                    'None—distinct attributes belong to one Self without separable parts or competing egos',
                    'Qul Huwa Allāhu Aḥad · Allāhu al-Ṣamad (Qurʾān 112:1–2); Laysa ka-mithlihi shayʾ (42:11)'
                  ],
                  [
                    'Latin Trinity',
                    'One Essence & One Will, yet three supposedly distinct “Persons”',
                    'Numerical Identity Collapse: Father = God, Son = God, Spirit = God, yet Father ≠ Son ≠ Spirit breaks Leibniz’s Law',
                    'An attribute or relation cannot become an independent “I” who prays to or sends another “I”'
                  ],
                  [
                    'Social Trinity (WLC)',
                    'Three distinct centres of consciousness & three wills (like Cerberus’s 3 heads)',
                    'Tritheism + Moustache Argument: three wills that could disagree or carry distinct roles are three distinct gods',
                    'Al-Rāzī’s anti-polytheism proof & Qurʾān 21:22: rival wills destroy cosmic order or subordinate one god to another'
                  ],
                  [
                    'Strict Divine Simplicity (Avicenna / Aquinas)',
                    'Zero real distinction between essence, existence, knowledge, or will',
                    'Over-strips God: if Knowledge = Power = Will = Essence, God cannot freely create or act meaningfully without collapsing attributes',
                    'Atharī Tawḥīd affirms real, non-separable attributes of one Self without composition (Q. 42:11)'
                  ]
                ]
              }
            ],
            p: [
              '1. From “A Necessary Being exists” to “Only ONE exists”: Proving a Necessary Being is half the journey; proving that this Being is strictly One (al-Wāḥid, al-Aḥad) is what establishes pure monotheism against polytheism, dualism, and Trinitarianism.',
              '2. Ibn Sīnā’s Proof in al-Ishārāt (explained via Peter Adamson): Ask what would make Necessary Being 1 different from Necessary Being 2. If there is NO difference at all between them, then by the Identity of Indiscernibles you are just naming the same being twice. If there IS a difference—call it “having a moustache,” or “being the Father rather than the Son,” or “occupying region A rather than B”—then that extra feature is either part of what it means to be necessary (in which case BOTH beings would have it, erasing the difference!) or not part of necessity, which means the being is composed of “necessity + an extra contingent feature.” Anything composite depends on its parts and is not purely Wājib al-Wujūd.',
              '3. Why the Trinity cannot hide behind “three Persons, one God”: Every coherent version of the Trinity splits into one of two horns: (a) Latin Trinitarianism (one mind, one will, one essence), which breaks the logic of numerical identity because Father, Son, and Spirit are each identical to God yet not identical to each other; or (b) Social Trinitarianism (defended by William Lane Craig and Richard Swinburne—three centres of consciousness sharing one divine nature like three heads on one Cerberus or three souls in one essence), which gives you three separate agents/wills and therefore tritheism.',
              '4. The Qurʾānic & Classical Synthesis: Qurʾān 21:22 gives the famous “mutual hindrance” (tamānuʿ) insight—if there were gods besides Allah, the heavens and earth would collapse in ruin. Fakhr al-Dīn al-Rāzī sharpens this against multiple wills, while Ibn Taymiyyah highlights absolute perfection: if one supposed god had a perfection the other lacked, the lacking one is not God; and if they are identical in every respect, they collapse into One.'
            ],
            quotes: [
              Q('21:22', 'لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا ۚ فَسُبْحَانَ اللَّهِ رَبِّ الْعَرْشِ عَمَّا يَصِفُونَ', 'Had there been within them [the heavens and earth] gods besides Allah, they both would have been ruined. So exalted is Allah, Lord of the Throne, above what they describe.'),
              Q('112:1-4', 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', 'Say, “He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.”')
            ],
            shots: [
              {
                src: 'shots/pg-oneness.svg',
                cap: 'Why there can’t be two necessary beings: Ibn Sīnā’s oneness argument via Peter Adamson’s moustache example.'
              }
            ],
            src: [
              'Ibn Sīnā, al-Ishārāt wa al-Tanbīhāt',
              'Peter Adamson, History of Philosophy Without Any Gaps (on Avicenna’s Oneness proof)',
              'Fakhr al-Dīn al-Rāzī, al-Maṭālib al-ʿĀliya (anti-polytheism arguments)',
              'Ibn Taymiyyah, Darʾ Taʿāruḍ & al-Jawāb al-Ṣaḥīḥ',
              'Mohammed Hijab, Inside My PhD Thesis, Session 8 & Session 11',
              'Qurʾān 21:22; 112:1–4'
            ],
            credit: CR('sessions 8, 11'),
            link: S_URL(11)
          },
          next: [
            {
              optWho: 'Watch out · if they say',
              optLabel: '1. Latin Trinity: “The three Persons share ONE essence and ONE will—so they aren’t three gods!”',
              theyWho: 'If they take the Latin Trinity route',
              they: 'Classical Western theology (Augustine, Aquinas) denies that there are three wills or three minds! Father, Son, and Holy Spirit share ONE divine essence and ONE divine will, differing only by their internal relations.',
              who: 'Spring the Identity Collapse trap',
              we: 'Then you hit the Logical Problem of the Trinity head-on! Classical Christian creeds affirm: (1) The Father IS God, (2) The Son IS God, (3) The Spirit IS God, (4) There is exactly ONE God, yet (5) The Father is NOT the Son. Under standard identity (“is” = numerical identity), if A = G and B = G, then A MUST equal B! Changing “is” to predication (“is divine”) makes “God” a category like “human,” which gives you three divine beings (tritheism) all over again.',
              more: {
                h: '1. The Latin Trinity Identity Collapse',
                facts: [
                  ['Identity rule', 'Transitivity of identity (Leibniz’s Law): if A = G and B = G → A = B'],
                  ['Horn 1 (Numerical “is”)', 'Father = God = Son contradicts Father ≠ Son'],
                  ['Horn 2 (Predicative “is”)', '“Each is divine” turns “God” into a species with 3 members'],
                  ['Moustache check', 'Relations of origin (unbegotten vs. begotten) make Son dependent on Father']
                ],
                p: [
                  'The exact mathematical contradiction: Write out the Athanasian Creed’s rules: (P1) Father = God; (P2) Son = God; (P3) Holy Spirit = God; (P4) Father ≠ Son ≠ Spirit; (P5) Only one God exists. By basic logic (the transitivity of identity: if x = z and y = z, then x = y), (P1) and (P2) force Father = Son, directly contradicting (P4).',
                  'Why “relations of origin” don’t save the Latin model from the Moustache Argument: Latin Trinitarians say the Father is unbegotten, the Son is eternally begotten, and the Spirit proceeds. Wait—if being “begotten” means receiving your existence or personhood from the Father, then the Son depends asymmetrically on the Father (iftiqār!) and has a feature the Father lacks. Worse, if there is only ONE will and ONE mind, how can the Son pray “Not my will, but Yours be done” (Luke 22:42) or not know the Hour that the Father knows (Mark 13:32)?',
                  'See also Burhān’s dedicated “Logical Problem of the Trinity” cards for the full modal and relative-identity refutations.'
                ],
                src: [
                  'J. C. Beall / Dale Tuggy / Brian Leftow on the Logical Problem of the Trinity',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 11'
                ],
                credit: CR('session 11'),
                link: S_URL(11)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '2. Social Trinity (WLC): “Three centres of consciousness united in one divine nature, like Cerberus!”',
              theyWho: 'If they take William Lane Craig’s Social Trinity route',
              they: 'William Lane Craig avoids the identity puzzle with “Social Trinitarianism”: God is like a three-headed soul (Cerberus) with three distinct centres of self-consciousness and three wills, all sharing one divine substance.',
              who: 'Deploy al-Rāzī’s anti-polytheism proof & the Moustache Argument',
              we: 'Three separate centres of consciousness—three distinct “I”s who can know different things, speak to each other, and exercise three wills—just ARE three rational agents, i.e. three gods! Hijab pressed Fakhr al-Dīn al-Rāzī’s exact anti-polytheism argument directly against Craig’s “three selves” model: if the three wills are distinct, either they can diverge (yielding cosmic conflict or mutual impotence), or one is constrained by the others (destroying omnipotence). And whatever distinguishes Self 1 from Self 2 falls straight to Ibn Sīnā’s Moustache Argument!',
              more: {
                h: '2. Social Trinity (WLC) Refuted by al-Rāzī & Ibn Sīnā',
                facts: [
                  ['Craig’s analogy', 'One canine substance with 3 conscious minds (Cerberus)'],
                  ['What makes a god?', 'A transcendent, all-powerful, all-knowing conscious personal agent'],
                  ['Al-Rāzī’s strike', '3 distinct wills either risk deadlock or curb each other’s omnipotence'],
                  ['Moustache check', '3 distinct “I”s require distinguishing properties → contingency']
                ],
                p: [
                  'Why Social Trinitarianism is polite tritheism: Ask any philosopher what a “person” or “god” is in monotheism: a supremely powerful, all-knowing, conscious personal agent with a mind and a will. If you posit THREE distinct centres of consciousness (“the Father knows what the Son does not,” “the Son submits to the Father’s will”), you have literally posited three conscious divine agents sharing a generic kind (“godhood”)—just as three humans share “humanity.” Calling three conscious minds “one substance” doesn’t make three agents one agent any more than calling three brothers “one family” makes them one person.',
                  'Al-Rāzī’s anti-polytheism dilemma (deployed by Hijab against Craig): Suppose Agent 1 wills event E, and Agent 2 wills not-E. Either (a) both happen (impossible contradiction), (b) neither happens (both are impotent!), or (c) one overrules the other (the overruled one is weak, not Almighty God). Even if you reply “they necessarily agree in goodness,” ask why: if Agent 1 CANNOT will differently from Agent 2, then Agent 1’s will is constrained by Agent 2—meaning neither has independent sovereignty!',
                  'Ibn Sīnā’s Moustache Argument finishes the job: Each of the three centres of consciousness has a unique first-person indexical (“I am the Father, not the Son”). That unique self-identity distinguishes Self 1 from Self 2—which either introduces contingency/composition into each Person or collapses them into one Self.'
                ],
                src: [
                  'Fakhr al-Dīn al-Rāzī, al-Maṭālib al-ʿĀliya',
                  'William Lane Craig & J. P. Moreland, Philosophical Foundations for a Christian Worldview',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 11'
                ],
                credit: CR('session 11'),
                link: S_URL(11)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '3. Polytheism & Perfection: “Why couldn’t two perfectly cooperative gods co-create the universe?”',
              theyWho: 'If they appeal to cooperative polytheism',
              they: 'Okay, forget the Trinity—what if there are two Necessary Gods who agree 100% of the time and divide cosmic chores harmoniously? Why does Qurʾān 21:22 say the heavens and earth would be ruined?',
              who: 'Use Ibn Taymiyyah’s perfection proof & the Q. 21:22 dilemma',
              we: 'Two equally supreme creators cannot even cooperate coherently! For any single atom’s existence: either God A alone causes it (making God B redundant and useless for it), or both A and B are half-causes (making EACH dependent and insufficient on his own—not God!). Worse, as Ibn Taymiyyah argues from absolute perfection: if God A creates/commands and God B does not, or if one has a perfection the other lacks, the fuller one is more complete—and two absolutely supreme beings cannot each surpass the other.',
              more: {
                h: '3. Ibn Taymiyyah’s Perfection Angle & Qurʾān 21:22 (Tamānuʿ)',
                facts: [
                  ['Verse', 'Qurʾān 21:22 — “Had there been gods besides Allah, both would be ruined”'],
                  ['Cooperation dilemma', 'Independent creation = rivalry; shared creation = half-gods needing each other'],
                  ['Ibn Taymiyyah’s angle', 'Supreme perfection belongs to one; any second lacks uniqueness/supremacy'],
                  ['Causal overdetermination', 'One effect cannot require two independent omnipotent total causes']
                ],
                p: [
                  'Why “cooperative gods” break down logically (the Q. 21:22 proof): Suppose God A and God B both try to run the cosmos. What happens when a single tree grows? Case 1: God A’s will alone is sufficient to bring the tree into existence. Then God B’s power is totally unnecessary and locked out—God B cannot stop it or alter it without conflict. Case 2: Neither A nor B is sufficient alone, so they have to “team up” (A supplies 50%, B supplies 50%). Then BOTH are needy (muftaqir) and incomplete without a partner—neither is al-Ghanī!',
                  'Ibn Taymiyyah’s perfection argument: God, by definition, possesses absolute perfection and supremacy (al-Kamāl al-Muṭlaq). If there were a second deity, either he has every perfection the first has—leaving nothing to distinguish them—or one possesses a perfection or dominion the other lacks, which immediately proves the second is deficient and therefore not God.',
                  'The Qurʾān’s double punch (21:22 & 23:91): “Allah has not taken any son, nor has there ever been with Him any deity. [If there had been], then each deity would have taken what it created, and some of them would have sought to overcome others” (23:91).'
                ],
                quotes: [
                  Q('23:91', 'مَا اتَّخَذَ اللَّهُ مِن وَلَدٍ وَمَا كَانَ مَعَهُ مِنْ إِلَٰهٍ ۚ إِذًا لَّذَهَبَ كُلُّ إِلَٰهٍ بِمَا خَلَقَ وَلَعَلَا بَعْضُهُمْ عَلَىٰ بَعْضٍ', 'Allah has not taken any son, nor has there ever been with Him any deity. [If there had been], then each deity would have taken what it created, and some of them would have sought to overcome others.')
                ],
                src: [
                  'Qurʾān 21:22; 23:91',
                  'Ibn Taymiyyah, Darʾ Taʿāruḍ & Minhāj al-Sunna',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 11'
                ],
                credit: CR('session 11'),
                link: S_URL(11)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '4. Tu Quoque: “Muslims believe in 99 Names and multiple Attributes—isn’t that just like 3 Persons?”',
              theyWho: 'If they equate Allah’s Attributes with Trinity Persons',
              they: 'You attack Christians for having three Persons in one God, yet Islam teaches Allah has 99 Names and distinct attributes—Knowledge, Power, Will, Mercy, Speech! Aren’t you multiplying God too?',
              who: 'Draw the bright line: Attributes of ONE Self ≠ Three Selves',
              we: 'An attribute is NOT a person! You have knowledge, will, sight, and strength—that does not make you four different people living inside your skin! Allah’s Knowledge does not say “I,” does not possess its own private consciousness, and does not pray to Allah’s Power. In the Trinity, the Son prays to the Father (“not my will, but Yours”), loves the Father, and is sent by the Father—that is three separate personal subjects, whereas Allah’s Names describe the real, inseparable perfections of ONE Self (Q. 7:180; 42:11).',
              more: {
                h: '4. Why Allah’s 99 Names & Attributes Are Nothing Like Three Persons',
                facts: [
                  ['Person vs. Property', 'A person is an “I” (knowing, willing subject); an attribute is a quality of that “I”'],
                  ['Grammar check', 'Allah’s Mercy never prays to Allah’s Power; Jesus prays to the Father'],
                  ['Zero iftiqār', 'Attributes are eternal, non-separable aspects of one Self (not parts)'],
                  ['Qurʾānic rule', '“To Allah belong the best names, so invoke Him by them” (Q. 7:180)']
                ],
                p: [
                  '1. Simple everyday sanity check: A single human judge possesses wisdom, mercy, justice, and speech. Does anyone count four judges in the courtroom? Of course not! Attributes answer “what is He like?”; persons answer “who is acting?” Naming 99 ways in which one God is perfect (the Most Merciful, the All-Knowing, the All-Powerful) affirms ONE actor, not 99 actors.',
                  '2. Why the Trinity cannot be reduced to attributes: Early Church heresies (like Sabellianism/Modalism) tried to say “Father, Son, and Spirit are just three roles/attributes of one Person”—and the Church condemned that as heresy! Why? Because in the Gospels, the Father loves the Son, sends the Son, speaks to the Son, and knows things the Son says he does not know (Mark 13:32). Attributes cannot love, send, or obey one another—only distinct agents do that.',
                  '3. Back to Session 9 (No internal neediness): Remember the crucial distinction from Card 1. None of Allah’s attributes is a separable spare part bolted onto Him, none props up another like bricks in a wall, and none can ever be stripped away (unlike created traits). Affirming Allah’s real Names and Attributes upholds strict Tawḥīd without turning God into an empty blank slate (Q. 42:11; 7:180).'
                ],
                quotes: [
                  Q('7:180', 'وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا', 'And to Allah belong the best names, so invoke Him by them.')
                ],
                src: [
                  'Qurʾān 7:180; 42:11; 112:1–4',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 8, Session 9 & Session 11'
                ],
                credit: CR('sessions 8, 9, 11'),
                link: S_URL(8)
              },
              next: []
            }
          ]
        },
        sum: 'Two Necessary Beings would require a distinguishing feature, which introduces contingency (Ibn Sīnā’s Moustache Argument); the Latin Trinity breaks numerical identity, Social Trinity breaks on al-Rāzī’s multi-will refutation, and Allah’s 99 Names describe the non-separable attributes of ONE Self, not multiple persons.'
      };
    }
  });
})();
