/* Hijab PhD Masterclass — Part 3b: Kant, Ontological Arguments, Backfire Objections, & The Atharī Lens
   Deeply upgrades 4 cards under atheism/proving-god/5-objections and 6-athari-lens:
   1. 5-objections/kant-and-ontological-arguments (Debate Playbook: matrix + intuition + 2 branches)
   2. 5-objections/backfire-special-pleading (Debate Playbook: taxonomy + stage + 4 deep branches)
   3. 6-athari-lens/hijab-vs-ibn-taymiyya (Debate Playbook: matrix + fair nuanced synthesis + 4 branches)
   4. 6-athari-lens/what-to-take-what-to-leave (Explainer: compare + 4-step mastery cards + creed check)
   Source: Mohammed Hijab, “Inside My PhD Thesis” (Sapience Institute), sessions 8, 18, 20, 21. */
(function () {
  'use strict';

  const PL = 'https://www.youtube.com/playlist?list=PLE4jCjpXgtqDYwFf4J0ms_YXlFqNpd6iG';
  const VID = {
    1: 'p8jNEplGItQ',
    2: 'Ap6pmWkszyE',
    8: 'YGlTj8Zws3s',
    9: 'rftVpKcOgaI',
    10: 'Esb5yprsaJ4',
    11: 'mQGZ1Wf9Ceo',
    18: 'NGy_19H7cGE',
    19: 'sRZNdE8OQjY',
    20: 'cIm7UsVQM04',
    21: 'DcqjMzMTNCI'
  };
  const S_URL = n => 'https://www.youtube.com/watch?v=' + VID[n];
  const CR = sessions => 'Mohammed Hijab, “Inside My PhD Thesis” (' + sessions + ') · Burhān Masterclass';
  const AT_CR = 'Burhān · Atharī notes on Mohammed Hijab, “Inside My PhD Thesis”';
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
       CARD 1: kant-and-ontological-arguments (Debate Playbook)
       ===================================================================== */
    const kantNode = get('atheism/proving-god/5-objections/kant-and-ontological-arguments');
    if (kantNode) {
      kantNode.title = 'Kant, Anselm, Gödel & Plantinga: Arguing from the Mind';
      kantNode.k = 'Kant · Ontological Arguments · S5 Modal Logic · sessions 18, 20';
      kantNode.blurb = 'Existence is not a predicate, phenomena vs. noumena, S5 modal logic (“possibly necessary → necessary”), and why our dependency proof starts in the real world.';
      kantNode.article = {
        claim: 'Every cosmological argument secretly depends on the ontological argument, and the ontological argument fails because “existence is not a predicate”—plus Kant proved human reason cannot reach beyond sensory phenomena to a Necessary Being.',
        tree: {
          who: 'Opening move · 01',
          theyWho: 'They say',
          they: 'Immanuel Kant already buried your argument! First, “existence is not a real predicate”—you can’t define God into existence from a concept, and calling the First Cause a “Necessary Being” sneaks that broken ontological trick back in. Second, our concepts only apply to sensory appearances (phenomena), never to reality-in-itself (noumena)!',
          we: 'Both Hijab and Ibn Taymiyya actually agree that pure armchair ontological arguments struggle against Kant and Gaunilo—which is why our Dependency Argument does NOT start with a definition in your head! We start from undeniable dependent things in the real world (phones, bodies, composite parts) and trace their external neediness (iftiqār) to a self-sufficient Ground. Moreover, Kant’s phenomenal/noumenal wall collapses on itself: claiming “human reason cannot know things-in-themselves” is itself a bold claim about reality-in-itself!',
          forkTitle: 'Two Kantian & methodological challenges · pick their follow-up',
          forkSub: 'Tap a branch to dismantle Kant’s phenomena/noumena wall or compare dependency against probabilistic design arguments.',
          more: {
            h: 'Kant, Ontological Proofs (Anselm → Plantinga), & Why Real-World Dependency Wins',
            facts: [
              ['Kant’s 100 Thalers', 'Existence adds zero new descriptive features to a mental concept'],
              ['Phenomena vs. Noumena', 'World as experienced vs. unknowable “thing-in-itself”'],
              ['S5 Modal Axiom', '◇□P → □P (“If necessary existence is even possible, it is actual”)'],
              ['Course Strategy', 'Start from real-world neediness (Q. 35:15), not mental definitions']
            ],
            visuals: [
              {
                kind: 'intuition',
                picture: {
                  k: 'Beginner Picture · Kant’s Coins',
                  h: '100 Imaginary Dollars vs. 100 Real Dollars',
                  p: 'Imagine 100 silver dollars in your mind: round, shiny, stamped, worth $100. Now imagine 100 real silver dollars sitting on the table. Did the real dollars gain a magical extra property called “existingness” that wasn’t in your mental picture? Kant says no: both lists of features are identical—one set just actually sits on the table! So you can’t conjure real coins (or God) merely by packing “must exist” into a definition.'
                },
                logic: {
                  k: 'Modal S5 Logic · Plantinga’s Upgrade',
                  h: '“Possibly Necessary → Necessary” (◇□P → □P)',
                  p: 'Why can’t you use Kant’s coin trick against Alvin Plantinga? Because raw existence isn’t a perfection, yet NECESSARY existence (existing in every possible reality, never failing or depending on luck) IS a coherent modal status. In S5 modal logic, what is necessary does not change from world to world: if it is genuinely possible that a Maximally Great Being exists in all worlds (◇□G), then such a being exists in at least one world—and by definition of “all worlds,” must exist in our actual world too (□G).'
                },
                aha: {
                  k: 'Hijab & Ibn Taymiyya’s Verdict',
                  h: 'Start in the World, Not in the Dictionary',
                  p: 'Even with Plantinga’s brilliant S5 upgrade, an atheist can just shrug and deny Premise 1 (“Maybe a Maximally Great Being is impossible!”). That is why Hijab and Ibn Taymiyya never hang faith on pure mental definitions. Our Dependency Proof begins with concrete, undeniable reality right in front of you—things that need outside support—and shows that reality itself collapses without a Self-Sufficient Giver.'
                }
              }
            ],
            visual: {
              kind: 'matrix',
              cols: [
                'Argument / Thinker',
                'Core Premise',
                'Weak Spot / Parody',
                'Hijab & Ibn Taymiyyah’s Verdict'
              ],
              rows: [
                [
                  'Anselm (1078)',
                  'God is “that than which nothing greater can be conceived.” Existing in reality is greater than existing only in the mind.',
                  'Gaunilo’s Lost Island parody + Kant’s rule that existence isn’t an extra property you add to a concept.',
                  'Historically brilliant, but too vulnerable in live debate; cannot bridge from mind to reality alone.'
                ],
                [
                  'Gaunilo’s Island',
                  'By Anselm’s logic, the “greatest conceivable island” must exist in reality too—which is absurd.',
                  'Only works on contingent, bounded physical objects (islands have no absolute maximum size or perfection).',
                  'Fair hit against naive ontological wording, neutralized once we distinguish contingent objects from necessary existence.'
                ],
                [
                  'Descartes',
                  'Just as a triangle’s essence inseparably includes 180°, God’s supremely perfect essence inseparably includes existence.',
                  'Assumes the conditional works unconditionally: IF a triangle exists it has 3 sides; IF God exists He exists necessarily—still needs real existence.',
                  'Stuck inside rationalist definitions unless grounded in actual dependent reality (as Ibn Sīnā and Ibn Taymiyya both insisted).'
                ],
                [
                  'Kant’s Critique',
                  '“Existence is not a predicate” (100 thalers), and causality applies only to sensory phenomena, never to transcendent noumena.',
                  'Self-refuting: claiming reason cannot know noumenal reality is itself a metaphysical claim about reality-in-itself.',
                  'Respect his critique of pure concept-to-reality jumps, but reject his anti-realist wall; contingency is real, not a mental filter.'
                ],
                [
                  'Gödel (Modal)',
                  'Mathematical formalization using modal logic: a “God-like” being possesses all positive properties, including necessary existence.',
                  'Depends on disputable definitions of “positive properties” and risks modal collapse if every truth becomes necessary.',
                  'Impressive formal logic, yet far too technical for everyday persuasion and still hinges on accepting possibility upfront.'
                ],
                [
                  'Plantinga (S5)',
                  'Maximal greatness = maximal excellence in every possible world. If it is possibly instantiated (◇□G), by S5 it is actual (□G).',
                  'Reverse parody: an atheist says “it’s possibly impossible” (◇¬□G), shifting to a stalemate of modal intuitions.',
                  'Strongest ontological version; Hijab praises it for showing theism is rational, though Plantinga himself admits it isn’t a knock-down proof.'
                ],
                [
                  'Dependency Proof',
                  'Something undeniably exists in reality; externally needy things (even infinitely many) cannot ground themselves → Wājib al-Wujūd.',
                  'No Gaunilo parody works (islands are composite & needy); doesn’t deduce existence from a word—traces actual neediness.',
                  'Winner for both Hijab and Ibn Taymiyya: matches the Qurʾān’s real-world signs (35:15; 52:35) and proves a real Creator.'
                ]
              ]
            },
            p: [
              '1. First Principles — What “Existence Is Not a Real Predicate” Means (Session 18): When you describe a tiger, you list predicates (properties): striped, four-legged, carnivorous, fierce. Adding “and it exists” does not paint a new stripe on the tiger; it simply asserts that the concept matches something outside your head. Kant’s 100 thalers example showed that defining something as “perfect” does not magically put coins in your pocket. Hijab explains how Islamic philosophy handles this: for contingent beings, existence is received externally from another—so existence in created things is derivative and relational, never built into their essence.',
              '2. Phenomena vs. Noumena — And Hijab’s “Seeing vs. Encompassing” Analogy (Session 18): Kant divided reality into phenomena (things as filtered through human senses and mental categories like space, time, and cause) and noumena (things-in-themselves, including God and the soul). He warned that extending causality beyond sensory phenomena is illegitimate. Hijab replies with a simple distinction: knowing THAT something exists (through its undeniable signs) is not the same as encompassing (iḥāṭa) its inner essence! You can see a friend standing in front of you clearly without mentally encapsulating every cell in their body. Likewise, we apprehend Allah’s existence through the undeniable dependency of created things without claiming to encompass His essence.',
              '3. S5 Modal Logic Explained Plainly (Session 20): Modal logic uses two symbols: ◇ (“possibly”—true in at least one possible way reality could be) and □ (“necessarily”—true in every possible way reality could be). Most things are contingent: maybe you drank tea today, maybe you didn’t. Necessary truths don’t vary across possible worlds. S5’s key rule says: “If something is possibly necessary, then it is actually necessary” (◇□P → □P). Why? Think about it: if “existing in EVERY possible world” is true in at least ONE possible world, then it applies to ALL worlds—including ours! Alvin Plantinga defines Maximal Greatness as having omnipotence, omniscience, and moral perfection in every world. If a Maximally Great Being is even logically possible, He must exist here and now.',
              '4. Why Both Hijab & Ibn Taymiyya Still Prefer Real-World Dependency: Why did Kant say every cosmological argument secretly relies on the ontological argument? Because Kant thought calling the First Cause a “Necessary Being” sneaks in “existence from mere concept.” Not at all! In the Dependency Proof, we don’t start with a concept and guess it exists; we start with real dependent existence (step 1) and show that without a self-sufficient ground, nothing could exist right now. As for “great-making properties,” Ibn Taymiyya uses them where they belong—not to conjure God out of thin air, but to show what a real Creator must be like: seeing is more complete than blindness, living is more complete than deadness (al-akmal aḥaqq).'
            ],
            quotes: [
              Q('51:23', 'فَوَرَبِّ السَّمَاءِ وَالْأَرْضِ إِنَّهُ لَحَقٌّ مِّثْلَ مَا أَنَّكُمْ تَنطِقُونَ', 'By the Lord of the heaven and the earth, it is the truth, just as you speak.')
            ],
            src: [
              'Immanuel Kant, Critique of Pure Reason (Transcendental Dialectic)',
              'St. Anselm, Proslogion 2–3 & Gaunilo, On Behalf of the Fool',
              'René Descartes, Meditations on First Philosophy V',
              'Kurt Gödel, Ontological Proof (1970)',
              'Alvin Plantinga, The Nature of Necessity (1974)',
              'Ibn Taymiyya, Darʾ Taʿāruḍ al-ʿAql wa al-Naql',
              'Mohammed Hijab, Inside My PhD Thesis, Session 18 & Session 20'
            ],
            credit: CR('sessions 18, 20'),
            link: S_URL(20)
          },
          next: [
            {
              optWho: 'Watch out · if they press Kant',
              optLabel: '1. Phenomena vs. Noumena: “Your categories only apply to appearances, not to reality-in-itself!”',
              theyWho: 'If they press Kant’s boundary',
              they: 'You missed Kant’s deepest point! Even “contingency” and “dependence” are just human mental categories wired into how our brains organize sensory appearances (phenomena). You have zero right to apply them to reality-in-itself (noumena) or to God!',
              who: 'Spring the self-refutation trap',
              we: 'Watch Kant’s wall collapse on itself: the statement “human reason and categories can never reach things-in-themselves” IS itself a sweeping truth claim about reality-in-itself and how mind relates to noumena! If Kant is right, he cannot even know his own Critique is true of reality. Better yet, our dependency step is ultra-modest: whatever lacks self-existence receives existence—that holds for anything that exists at all, and seeing real dependence doesn’t require encompassing Allah’s essence.',
              more: {
                h: '1. Why Kant’s Phenomena / Noumena Wall Self-Refutes',
                facts: [
                  ['Kant’s dilemma', 'Either Kant’s limits apply to reality-in-itself (breaking his own rule) or only to appearances'],
                  ['Causal Realism', 'In Kant’s own system, noumena “affect” our senses—already using causation across the wall!'],
                  ['Hijab’s reply', 'Contingency is ontological (what things are), not merely an optical filter'],
                  ['Iḥāṭa distinction', 'Apprehending God’s existence via signs ≠ mentally encompassing His essence']
                ],
                p: [
                  '1. The internal contradiction inside Kant’s wall: Ask the Kantian a single question: “Is the claim ‘categories never apply to noumena’ true of reality-in-itself?” If yes, then Kant just made a true rational judgment about noumena—proving reason CAN reach beyond phenomena! Moreover, Kant famously said noumenal things-in-themselves “cause” sensory impressions in us—which already applies the category of causation across the very boundary he claimed was uncrossable.',
                  '2. Contingency is not a human pair of glasses: Take away every human observer on Earth—would a composite planet made of atoms suddenly become self-sufficient? Obviously not. External neediness (iftiqār) belongs to dependent beings themselves, not to how our eyeballs organize colors.',
                  '3. Knowing existence vs. encompassing essence (Session 18): Kant is right about one crucial point that Atharīs affirm even more strictly: finite human minds cannot wrap around or comprehend the infinite modality (kayfiyya) of God’s essence. As Hijab illustrates, seeing a mountain or a person clearly does not mean encompassing every particle inside them. We know Allah exists and possesses perfection without claiming to encapsulate His essence.'
                ],
                src: [
                  'Immanuel Kant, Critique of Pure Reason',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 18'
                ],
                credit: CR('session 18'),
                link: S_URL(18)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they ask',
              optLabel: '2. Probabilistic Design: “Why not skip heavy metaphysics and just use probabilistic fine-tuning arguments?”',
              theyWho: 'If they prefer probability / design',
              they: 'All this talk of necessary existence and modal logic is exhausting! Why not just argue from fine-tuning or biological complexity that God is overwhelmingly probable (say 99.9%)?',
              who: 'Explain why probability can never establish a Necessary Being',
              we: 'Hijab explicitly warns against framing the core proof of God as a probability calculation! Why? Because “probably existing” and “necessarily existing” contradict each other: a Necessary Being (Wājib al-Wujūd) cannot exist by a 99% chance—if He could fail to exist even 0.1% of the time, He would be contingent, not God! Probabilistic design works wonderfully as a secondary Qurʾānic sign (āyah) of Allah’s wisdom once existence is grounded, not as a substitute for ontological necessity.',
              more: {
                h: '2. Why Probabilistic Design Arguments Aren’t Enough for a Necessary Being',
                facts: [
                  ['Category mismatch', 'Probability measures contingent likelihood; God’s existence is necessary (all-or-nothing)'],
                  ['Subjective priors', 'Bayes’ theorem invites endless atheist fights over “prior probability of God”'],
                  ['Multiverse dodge', 'Atheists invoke infinite universes to absorb improbable odds'],
                  ['Proper order', 'First ground existence via dependency (necessary), then show Wisdom & Design']
                ],
                p: [
                  '1. Necessity cannot be probabilistic (Session 20): Probability only makes sense for events that might or might not happen (flipping a coin, rolling dice, or tuning physical constants). If you argue “theism has a 95% probability given cosmic fine-tuning,” you’ve treated God like a hypothesis that could be false, and at best reached a very clever cosmic architect—not the Absolute Necessary Being upon whom every possible world depends.',
                  '2. Why atheists love probabilistic debates: In Bayesian design debates, an atheist can simply assign a tiny prior probability to God, appeal to an infinite multiverse, or say “unlikely things happen all the time—someone wins the lottery!” By contrast, our Dependency Argument doesn’t care whether the odds were 1 in 10 or 1 in 10^500, and even an infinite multiverse of dependent universes still needs an outside Necessary Giver!',
                  '3. Where design signs DO shine in Islam: Once dependency proves there is One Self-Sufficient Creator, the Qurʾān’s rich signs of design, precision, and mercy (such as 67:3–4 and 88:17–20) powerfully demonstrate His Knowledge, Wisdom, and Care—turning dry philosophical necessity into living recognition of the Lord of the Worlds.'
                ],
                quotes: [
                  Q('67:3-4', 'مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ', 'You do not see in the creation of the Most Merciful any inconsistency. So return your vision to the sky, do you see any breaks?')
                ],
                src: [
                  'Mohammed Hijab, Inside My PhD Thesis, Session 20',
                  'Qurʾān 67:3–4'
                ],
                credit: CR('session 20'),
                link: S_URL(20)
              },
              next: []
            }
          ]
        },
        sum: 'Pure ontological arguments from concepts alone (Anselm, Descartes) falter against Kant and Gaunilo, and even Plantinga’s S5 upgrade only reaches a modal stalemate; our Dependency Proof starts in real-world neediness, refutes Kant’s self-contradictory noumenal wall, and proves a Necessary Being that probabilistic design alone cannot reach.'
      };
    }

    /* =====================================================================
       CARD 2: backfire-special-pleading (Debate Playbook)
       ===================================================================== */
    const backfireNode = get('atheism/proving-god/5-objections/backfire-special-pleading');
    if (backfireNode) {
      backfireNode.title = '“Your Argument Backfires on God”: Special Pleading, Parts & Change';
      backfireNode.k = 'Special Pleading · Attributes · Change · sessions 8, 18, 21';
      backfireNode.blurb = 'Who made God? Don’t attributes make God composite parts? Doesn’t Feser’s change argument or Allah’s acts in time ruin His perfection?';
      backfireNode.article = {
        claim: 'Whatever causal or dependency rule you use to prove God applies right back to God Himself—so either Allah also needs a maker, is composed of needy parts, or changes when He acts and knows infinitely many things.',
        tree: {
          who: 'Opening move · 01',
          theyWho: 'They say',
          they: 'Classic self-own! Either you commit special pleading (“everything needs a ground—except God!”), or your own rules destroy your theology: Allah has distinct attributes (parts!), acts in time (change!), and knows infinitely many things (actual infinite!).',
          we: 'Not a single premise of our proof ever touches Allah! We NEVER said “everything needs a ground”—our premise from Step 1 was “whatever is externally needy (iftiqār) needs a ground.” A Self-Sufficient Being (al-Ghanī) is by definition free of external neediness. As for attributes, acts in time, and infinite knowledge: Hijab’s golden rule is “prove God without compromising the God you prove”—which is why we reject Feser/Aquinas’s motion argument (it traps God!) and distinguish real inseparable attributes from removable spare parts (Qurʾān 42:11).',
          forkTitle: 'Four backfire traps · pick any objection to neutralize',
          forkSub: 'Tap any of the four traps below for the exact philosophical and Atharī response.',
          more: {
            h: 'Why Dependency Never Backfires on Allah (4 Traps Neutralized)',
            facts: [
              ['Golden Rule (Hijab)', 'Never use an argument for God that compromises the God you prove'],
              ['Trap 1 Fix', 'Premise is “externally needy things need a ground,” NOT “everything”'],
              ['Trap 2 Fix', 'Real inseparable attributes ≠ removable, assemblable parts (Q. 42:11)'],
              ['Trap 3 & 4 Fix', 'Avoid Aquinas’s “change” trap; active willing ≠ passive neediness']
            ],
            visuals: [
              {
                kind: 'taxonomy',
                items: [
                  {
                    tag: 'Trap 1',
                    tone: 't-warn',
                    h: 'Special Pleading (“Who made God?”)',
                    p: 'Atheists swap “every contingent/needy thing needs a ground” for “everything needs a cause”—then yell “special pleading!” when God doesn’t have a maker.',
                    ex: 'Saying “all dependent things need a giver, therefore the Self-Sufficient Giver needs no giver” is not special pleading; it’s the definition of the two categories! Asking “who made the unmade?” is like asking “who is the bachelor’s wife?”'
                  },
                  {
                    tag: 'Trap 2',
                    tone: 't-gold',
                    h: 'Attributes = Parts (Divine Simplicity)',
                    p: 'Both atheists and strict Divine Simplicity theorists claim that having distinct Knowledge, Power, and Will makes Allah “composed of parts” and therefore dependent.',
                    ex: 'A phone needs a charger and a knife can lose its sharpness—those are separable parts. Allah’s attributes are eternal, inseparable perfections of One Living Self (Q. 42:11), never spare parts bolted together.'
                  },
                  {
                    tag: 'Trap 3',
                    tone: 't-warn',
                    h: 'Feser / Aquinas Argument from Change',
                    p: 'Edward Feser’s version of Aquinas’s First Way argues: “Whatever changes (goes from potential to actual) is actualized by another”—leaving God frozen and unable to act freely.',
                    ex: 'Ibn Rushd used this exact premise against al-Ghazālī: if every transition requires an outside mover, God couldn’t freely speak or create at a chosen time! Ibn Taymiyya warned Muslims to avoid this weak argument.'
                  },
                  {
                    tag: 'Trap 4',
                    tone: 't-ok',
                    h: 'Allah’s Acts in Time & Infinite Knowledge',
                    p: 'Critics charge: “God knows infinitely many facts (actual infinite!) and acts/speaks when He wills (change!).” Both miss the difference between created limits and divine perfection.',
                    ex: 'Allah’s Knowledge is one eternal perfection, not a physical stack of ordered finite blocks. And acting by free will (“Allah has heard”, Q. 58:1; “spoke to Mūsā”, Q. 7:143) shows living sovereignty, never external compulsion.'
                  }
                ]
              },
              {
                kind: 'stage',
                title: 'Why Real Attributes Are NOT Needy Parts',
                src: 'shots/pg-dependence-kinds.svg',
                cap: 'Only external neediness (iftiqār)—separable props like a phone and charger—requires an outside Creator. Conceptual distinction among inseparable aspects (smile/face) never makes a thing needy; Allah’s eternal attributes subsist in One Self with nothing like Him (Qurʾān 42:11).'
              }
            ],
            p: [
              '1. Hijab’s Golden Rule of Apologetics (Sessions 8, 18, 21): An argument must prove God WITHOUT destroying the attributes of the God it proves. What good is winning a debate with a Thomistic “Unmoved Mover” or Avicennan “Bare Necessary Existent” if your own premise strips Allah of His free will, speech, mercy, and real attributes? As Ibn Taymiyya observed, a deity stripped of real attributes collapses toward nothingness.',
              '2. Refuting “Who made God?” in Ten Seconds: Every valid cosmological proof splits existence into two exhaustive categories: dependent/needy (mumkin / muftaqir) and self-sufficient/necessary (wājib / ghanī). The rule “needs an explanation outside itself” applies ONLY to the dependent category—by definition! Demanding a cause for the Self-Sufficient Ground is like demanding to see the square edges of a circle.',
              '3. Why Real Attributes Are Not Needy Parts: Only separable, assemblable parts (like car tires, silicon chips, or a removable phone battery) make an object dependent on an assembler. Allah’s Knowledge, Power, Will, Hearing, and Seeing are eternal, non-separable attributes of One Living Essence. Neither can they be peeled away from Him, nor do they prop Him up from the outside.',
              '4. Why Acts in Time & Infinite Knowledge Never Trap the Atharī Creed: Active power—acting freely when one wills—is a perfection of a living Creator, whereas passive potency (being forced or improved by an outside mover) is a defect of creatures. And Allah’s all-encompassing Knowledge is not an endless row of physical dominoes.'
            ],
            quotes: [
              Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.'),
              Q('35:15', 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ', 'O mankind, you are those in need of Allah, while Allah is the Free of need, the Praiseworthy.')
            ],
            shots: [
              {
                src: 'shots/pg-dependence-kinds.svg',
                cap: 'External neediness (proves God) vs. mere conceptual distinction (never makes Allah dependent).'
              },
              {
                src: 'shots/pg-objection-tree.svg',
                cap: 'The full map of atheist objections and the exact replies at a glance.'
              }
            ],
            src: [
              'Mohammed Hijab, Inside My PhD Thesis, Sessions 8, 18, 21',
              'Ibn Taymiyya, Darʾ Taʿāruḍ al-ʿAql wa al-Naql & al-Tadmuriyya',
              'Fakhr al-Dīn al-Rāzī, al-Maṭālib al-ʿĀliya',
              'Qurʾān 35:15; 42:11; 58:1; 7:143'
            ],
            credit: CR('sessions 8, 18, 21'),
            link: S_URL(18)
          },
          next: [
            {
              optWho: 'Watch out · if they say',
              optLabel: '1. Special Pleading: “If everything needs a ground or cause, then God needs one too!”',
              theyWho: 'If they cry “Special Pleading!”',
              they: 'You just made up a rule—“everything needs a cause”—and then conveniently exempted your own God at the finish line! If God doesn’t need a ground, why can’t the universe just be that ground?',
              who: 'Restate the exact premise cleanly',
              we: 'Check what we actually said: NEVER “everything needs a cause”—that’s a strawman! Our premise is “whatever is externally needy and composite (iftiqār) needs a ground.” By definition, what is self-sufficient (al-Ghanī) is NOT externally needy, so asking what grounds it is asking what grounds the ungrounded. And why can’t the universe be the self-sufficient ground? Because the universe is made of separable, changeable parts that depend on each other and could be rearranged!',
              more: {
                h: '1. Dismantling the “Who Made God?” / Special Pleading Strawman',
                facts: [
                  ['Strawman premise', '“Everything has a cause” (nobody in Islamic or analytic philosophy claims this!)'],
                  ['Actual premise', '“Whatever is contingent / externally needy (muftaqir) requires a ground”'],
                  ['Self-contradiction', '“What caused the Uncaused Necessary Being?” = “Where is the married bachelor?”'],
                  ['Why not the universe?', 'The cosmos is composite, decomposable, and changeable—pure iftiqār']
                ],
                p: [
                  '1. Spot the bait-and-switch immediately: Atheist pop-books love repeating “If everything needs a cause, what caused God?” No serious philosopher—neither Ibn Sīnā, al-Ghazālī, Leibniz, nor Hijab—ever premised “everything has a cause.” Only dependent, contingent, composite things need an external explanation.',
                  '2. Why exempting a Necessary Being is logic, not special pleading: Special pleading means making an arbitrary exception to your own rule without a principled difference (like saying “every mammal needs oxygen—except my pet dog”). Here, the categories themselves are defined by the distinction: Category A = receivers of existence; Category B = the non-receiving Source. Saying Category B doesn’t receive existence from outside is not an arbitrary exception—it is literally what Category B means!',
                  '3. Why the universe fails the Category B test: Even if someone begs “maybe the universe itself is the Necessary Being,” apply the test from Session 1: anything made of parts (galaxies, atoms, quantum fields) depends on its parts and could be arranged otherwise. Parts never equal absolute self-sufficiency.'
                ],
                src: [
                  'Mohammed Hijab, Inside My PhD Thesis, Session 1 & Session 8',
                  'Qurʾān 35:15'
                ],
                credit: CR('sessions 1, 8'),
                link: S_URL(8)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '2. Attributes = Parts: “Allah has Knowledge, Power, Will… so He is composite and dependent!”',
              theyWho: 'If they press Divine Simplicity',
              they: 'Your own rule says anything made of parts depends on its parts! Yet Sunni Islam says Allah has distinct real attributes—Knowledge, Power, Will, Mercy, Hearing. That makes Allah a composite of essence + attributes, so He depends on His parts!',
              who: 'Separate removable spare parts from inseparable eternal attributes',
              we: 'The parts that create external neediness (iftiqār) are parts that can be assembled, separated, lost, or rearranged—a phone can lose its battery, a knife can lose its sharpness. Allah’s attributes can NEVER be added, removed, or propped up from outside! Atharīs, Ashʿarīs, and Māturīdīs all affirm real attributes; only the philosophers (Ibn Sīnā) and Muʿtazila denied them under extreme Divine Simplicity—and Fakhr al-Dīn al-Rāzī turned that very objection back on Ibn Sīnā!',
              more: {
                h: '2. Why Real Attributes Are NOT Composite Parts (And How Simplicity Backfires)',
                facts: [
                  ['Needy composition', 'Separable parts assembled from outside (atoms, bricks, phone + charger)'],
                  ['Divine attributes', 'Eternal, non-separable perfections of One Self (Q. 42:11)'],
                  ['Al-Rāzī’s counterstrike', 'Even Ibn Sīnā distinguishes “necessary” + “existence” mentally!'],
                  ['Ibn Taymiyya’s rule', 'Distinction happens in our minds; in reality He is One Living Self']
                ],
                p: [
                  '1. Two totally different meanings of “composition”: Take a car engine—a mechanic bolts pistons, spark plugs, and belts together, and any part can fall off or break. Now compare that with Allah’s Knowledge, Power, and Will: there was never a factory assembling them, Knowledge cannot exist floating apart from Allah’s Essence, and none of His attributes supports another like crutches holding up a weak wall.',
                  '2. Al-Rāzī turns the tables on Ibn Sīnā & strict Divine Simplicity: Philosophers like Ibn Sīnā (and Aquinas) claimed God has zero distinct attributes—His Knowledge, Power, Will, and Essence are literally identical—to avoid “composition.” Fakhr al-Dīn al-Rāzī exposed the flaw: even Ibn Sīnā has to distinguish “being necessary” from “existing” or “knowing” in thought! If any mental distinction equals physical composition, Ibn Sīnā’s own god collapses too.',
                  '3. Ibn Taymiyya’s clean synthesis (and Session 9): Separating Allah’s Knowledge from His Mercy is a conceptual distinction in our finite intellects when we reflect on His perfection; in external reality there is One Unified, Living Self who knows, wills, hears, and sees “with nothing like unto Him” (Qurʾān 42:11). Stripping God of all real attributes leaves a sterile abstraction indistinguishable from nothingness.'
                ],
                quotes: [
                  Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.')
                ],
                src: [
                  'Mohammed Hijab, Inside My PhD Thesis, Sessions 9, 18, 21',
                  'Ibn Taymiyya, al-Tadmuriyya & Darʾ Taʿāruḍ',
                  'Fakhr al-Dīn al-Rāzī, al-Maṭālib al-ʿĀliya'
                ],
                credit: CR('sessions 9, 18, 21'),
                link: S_URL(18)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they suggest',
              optLabel: '3. Feser / Aquinas on Change: “Why not use the Argument from Change—everything changing needs an actualizer?”',
              theyWho: 'If they push Feser / Aquinas’s First Way',
              they: 'Wait—why bother with dependency instead of Edward Feser’s famous Aristotelian-Thomistic Argument from Change: “Change is the actualization of a potential; nothing can actualize itself; so there must be an Unchanging Pure Act”?',
              who: 'Warn against the Aristotelian trap (Ibn Rushd & Ibn Taymiyya)',
              we: 'Because that premise backfires straight onto Allah’s will and revelation! If you declare as a universal law that “every transition from not-doing to doing requires an outside actualizer,” then Ibn Rushd’s famous reply to al-Ghazālī strikes you down: when Allah freely chooses to create, forgive, or speak to Mūsā, your own premise would either require another god outside Allah to actualize His will, or force you to freeze Allah into Aristotle’s motionless deity who never acts freely in time. Ibn Taymiyya explicitly warned Muslims away from this weak argument!',
              more: {
                h: '3. Why Hijab & Ibn Taymiyya Reject the Argument from Change (Feser / Aquinas)',
                facts: [
                  ['Feser’s premise', 'Every potency reduced to act requires an external actualizer (→ Pure Act)'],
                  ['The hidden cost', 'Forces God to be frozen (“unchanging” = unable to will or act at a time)'],
                  ['Ibn Rushd’s strike', 'If God’s will moves from not-creating to creating, it would need an outside mover!'],
                  ['Key distinction', 'Passive potency (being changed from outside) ≠ Active power (acting freely)']
                ],
                p: [
                  '1. Hijab’s rule in action (Sessions 8, 18, 21): Never pick up a weapon that blows up in your own hand. Feser’s Thomistic Argument from Change demands that God be “Pure Act” (actus purus) with zero unrealized potential—which in strict Aristotelianism means God cannot choose at time T1 to speak to Mūsā (Q. 7:143) or hear the woman’s plea at time T2 (Q. 58:1), because that would mean transitioning from “able to speak” to “speaking.”',
                  '2. Passive Potency vs. Active Power: Even Aquinas (Summa Theologiae I q.25 a.1) had to distinguish passive potency (like wood waiting for a carpenter to carve it into a chair—which implies neediness) from active power (the agent’s own supreme capacity to produce effects at will). Change is only a defect when a being is pushed from outside or gains a missing perfection. When Allah decrees and acts by His own will, nothing outside moves Him and nothing missing is added to Him.',
                  '3. Ibn Taymiyya’s verdict: Ibn Taymiyya critiqued the Aristotelian proof from motion/change as both philosophically weaker than dependency/origination and theologically toxic, because it imports Aristotle’s frozen Prime Mover and measures the Living Creator by Greek metaphysics instead of Qurʾānic revelation (Q. 11:107; 55:29).'
                ],
                quotes: [
                  Q('11:107', 'إِنَّ رَبَّكَ فَعَّالٌ لِّمَا يُرِيدُ', 'Indeed, your Lord is an effecter of what He wills.')
                ],
                src: [
                  'Mohammed Hijab, Inside My PhD Thesis, Sessions 8, 18, 21',
                  'Edward Feser, Five Proofs of the Existence of God',
                  'Ibn Taymiyya, Darʾ Taʿāruḍ al-ʿAql wa al-Naql',
                  'Aquinas, Summa Theologiae I q.25 a.1'
                ],
                credit: CR('sessions 8, 18, 21'),
                link: S_URL(21)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '4. Acts in Time & Infinite Knowledge: “Your God knows infinitely many things AND acts in time!”',
              theyWho: 'If they attack Infinite Knowledge or Acts in Time',
              they: 'Two more backfires! First, you say an actual infinite leads to contradictions—yet Allah knows infinitely many numbers and facts, so you accept an actual infinite! Second, when Allah “hears” (58:1) or “speaks” (7:143) at a moment in time, He changes—which makes Him contingent!',
              who: 'Distinguish unified Knowledge from ordered sets, and free will from neediness',
              we: 'Two clean distinctions solve both. First, the actual infinite that generates paradoxes (like Hilbert’s Hotel) is a coexisting, ordered collection of finite, discrete parts in space or time; Allah’s Knowledge is a single, unified, eternal perfection of His Essence, not an endless warehouse of separate mental sticky-notes! Second, Allah acting and speaking when He wills (al-ṣifāt al-ikhtiyāriyya) is a perfection of living sovereignty, not external neediness—nothing outside compels Him, and He gains no missing attribute when He creates or responds.',
              more: {
                h: '4. Solving Both Infinite Knowledge & Allah’s Voluntary Acts in Time',
                facts: [
                  ['Infinite Knowledge', 'Unified eternal attribute ≠ coexisting ordered set of discrete parts'],
                  ['Voluntary Acts', 'Level 1 (eternal essence) · Level 2 (eternal kind of acting) · Level 3 (individual acts)'],
                  ['Qurʾānic texts', '“Allah has heard” (58:1) · “His Lord spoke to him” (7:143) · “Every day in a matter” (55:29)'],
                  ['True defect test', 'Defect = forced from outside or gaining a missing power; neither applies to Allah']
                ],
                p: [
                  '1. Why Allah’s Infinite Knowledge never violates the Infinity Rule: Remember our dependency proof doesn’t even need a ban on actual infinities (Session 1)—it bypasses infinity completely! And even when al-Ghazālī or Craig argue against an actual infinite, their target is an ordered, quantifiable collection of discrete parts (like infinite stars or Hilbert’s Hotel rooms) where removing half leaves the same count. Allah’s Knowledge is not a countable collection of separate finite objects stacked inside His mind; His Knowledge is one eternal, all-encompassing attribute.',
                  '2. Why Acting in Time Is Perfection, Not Contingency (Ibn Taymiyya’s Three Levels): Separate (a) Allah’s eternal Essence and Attributes (Life, Knowledge, Power, Will—never changing), (b) the eternal kind of acting and speaking (as Imām Aḥmad said: Allah “has never ceased to speak when He wills”), and (c) individual acts decreed at their appointed times (speaking to Mūsā at Ṭūr, hearing the woman in Q. 58:1).',
                  '3. Who is more perfect—a living God who hears, responds, and decrees, or a deaf idol frozen in stone? As Ibn Taymiyya asks: a being who can act by its own will when it wills is infinitely more complete than a dead or mute cause unable to do anything new. The creature is the occasion of the act, never a cause compelling Allah, and Allah’s eternal perfection neither rises nor falls.'
                ],
                quotes: [
                  Q('58:1', 'قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا', 'Certainly has Allah heard the speech of the one who argues with you concerning her husband.'),
                  Q('55:29', 'كُلَّ يَوْمٍ هُوَ فِي شَأْنٍ', 'Every day He is bringing about a matter.')
                ],
                src: [
                  'Mohammed Hijab, Inside My PhD Thesis, Sessions 2, 18, 21',
                  'Ibn Taymiyya, Darʾ Taʿāruḍ & Minhāj al-Sunna',
                  'al-ʿAqīda al-Ṭaḥāwiyya (Sharḥ Ibn Abī l-ʿIzz)',
                  'Qurʾān 58:1; 7:143; 55:29'
                ],
                credit: CR('sessions 2, 18, 21'),
                link: S_URL(21)
              },
              next: []
            }
          ]
        },
        sum: 'Our premise targets external neediness (iftiqār), never the Self-Sufficient Giver; real inseparable attributes are not removable spare parts (Q. 42:11); avoid Feser’s “change” trap; and neither Allah’s unified Knowledge nor His free acts in time introduce dependency or imperfection.'
      };
    }

    /* =====================================================================
       CARD 3: hijab-vs-ibn-taymiyya (Debate Playbook)
       ===================================================================== */
    const ibnNode = get('atheism/proving-god/6-athari-lens/hijab-vs-ibn-taymiyya');
    if (ibnNode) {
      ibnNode.title = 'Where Hijab Criticises Ibn Taymiyya—and the Atharī Answer';
      ibnNode.k = 'Session 21 · Acts in Time · Jism · Mālik’s Rule · Atharī Creed';
      ibnNode.blurb = 'A fair, nuanced look at Hijab’s Session 21 worries (Qurʾānic tenses, Einsteinian relativity, jism, ḥulūl al-ḥawādith) alongside Imām Aḥmad, Mālik’s rule, and Ibn Taymiyya’s own words.';
      ibnNode.article = {
        claim: 'In Session 21, Mohammed Hijab praises Ibn Taymiyya’s defense of attributes yet criticises him for pushing too far into the “how” (kayfiyya) of Allah’s acts in time, ignoring Einsteinian relativity, and engaging terms like jism where the Salaf stopped earlier.',
        tree: {
          who: 'Session 21 · Fair Comparison',
          theyWho: 'Hijab’s concern (Session 21)',
          they: 'Ibn Taymiyya brilliantly defended real attributes against Ashʿarī and Avicennan stripping—and reading him as an anthropomorphist is totally unfair, since he negates that dramatically. Still, didn’t his long arguments from Qurʾānic tenses (“Allah has heard”, 58:1) and ongoing acts in time project our local clock onto God (ignoring Einstein’s relativity) and enter into kayfiyya—while touching innovated terms like jism where the Salaf simply stopped at the Qurʾān?',
          we: 'Let’s give both sides full fairness. First, Hijab is completely right that the Qurʾān and Sunna’s exact wording comes first, scholars are not infallible, and public TikTok polemics over subtle terms harm Muslims. Second, on the substance, Ibn Taymiyya did NOT explain “how” Allah acts or affirm a body (jism)! He affirmed what the texts state—that Allah hears, speaks, and does what He wills when He wills—while explicitly leaving the kayfiyya unknown (Mālik’s rule). And on innovated terms like jism and ḥulūl al-ḥawādith, Ibn Taymiyya followed a strict rule: never blindly adopt or deny an opponent’s ambiguous word—ask what they mean, affirm the Qurʾānic truth, and reject every trace of created likeness (Q. 42:11).',
          forkTitle: 'Explore every point fairly · 4 detailed branches',
          forkSub: 'Tap any issue below—Imām Aḥmad on acts in time, Einsteinian relativity, the term jism / ḥulūl al-ḥawādith, or Mālik’s rule & shared ground.',
          more: {
            h: 'Hijab vs. Ibn Taymiyya (Session 21): Full Matrix & Fair Atharī Resolution',
            facts: [
              ['Where they agree', 'Real eternal attributes, anti-anthropomorphism, Q. 42:11, anti-TikTok polemics'],
              ['Salaf precedent', 'Imām Aḥmad: Allah “has never ceased to speak when He wills”'],
              ['Innovated-term rule', 'Ask what is meant; affirm Qurʾānic meaning; reject created likeness (Tadmuriyya)'],
              ['Mālik’s Rule', 'Meaning is known, the how (kayfiyya) is unknown, asking how is bidʿa']
            ],
            visual: {
              kind: 'matrix',
              cols: [
                'Issue',
                'Hijab’s Concern (Session 21)',
                'Ibn Taymiyya & Atharī Answer',
                'Shared Ground'
              ],
              rows: [
                [
                  'Acts in Time (Q. 58:1)',
                  'Long arguments from Arabic tenses (“qad samiʿa”) and beginningless acts (ḥawādith lā awwala lahā) push too far beyond where the Salaf stopped.',
                  'Imām Aḥmad (al-Radd ʿalā al-Jahmiyya) already affirmed Allah “has never ceased to speak when He wills” when Jahmīs denied it; Ibn Taymiyya affirmed the textual fact, not a mechanism.',
                  'Both affirm Allah is living, hears, speaks, and acts freely by His will—and both warn against forcing deep kalām debates onto laypeople.'
                ],
                [
                  'Einsteinian Relativity',
                  'Relativity shows “before” and “after” depend on the observer’s reference frame; reading temporal sequence into Q. 58:1 projects our human frame onto God.',
                  'Relativity governs created clocks and light cones inside creation, not the Creator. Q. 58:1 states when Allah’s hearing/response occurred relative to the woman in Madīnah, without subjecting Allah to created spacetime.',
                  'Both reject confining Allah inside physical space or human clocks, and agree finite minds cannot map God’s relation to time.'
                ],
                [
                  'The Term Jism',
                  'Why even touch or hesitate over the word jism (“body”), which never appears in the Qurʾān or Sunna and invites philosophical attacks?',
                  'Ibn Taymiyya NEVER called Allah a physical body; he refused blind yes/no to an ambiguous opponent-term until the speaker defined it (rejecting parts/needs, affirming real existence & attributes in Qurʾānic words).',
                  'Hijab himself explicitly notes Ibn Taymiyya “negates [anthropomorphism] quite dramatically,” and both agree Muslims should stick to prophetic wording first.'
                ],
                [
                  'Ḥulūl al-Ḥawādith',
                  'Debating “subsistence of temporal events in the Divine Essence” sounds like importing physical change into God’s transcendent nature.',
                  '“Ḥulūl al-ḥawādith” is the mutakallimūn’s label, not Ibn Taymiyya’s coinage. His rule: reject the false sense (creatures indwelling God or causing Him need) and affirm Q. 58:1 & 7:143 in Qurʾānic language.',
                  'Both categorically reject any notion that Allah becomes needy, passive, or penetrated by created things.'
                ],
                [
                  'Kayfiyyah (Mālik’s Rule)',
                  'Like the “swimming pool” analogy with Sh. Hatem al-Haj: human analogies break down, and probing how eternal will meets time violates Mālik’s bilā kayf.',
                  'Affirming “Allah spoke to Mūsā at the appointed time” affirms the meaning (maʿlūm) while leaving the how (kayf) to Allah—which IS Mālik’s rule applied, not broken!',
                  'Complete agreement on Mālik’s rule and tashbīh al-maʿnā vs. tashbīh al-kayf: we know what “hearing” means linguistically, while denying any likeness in modality (Q. 42:11).'
                ]
              ]
            },
            p: [
              '1. Setting the Tone Fairly (Session 21): Mohammed Hijab approaches Ibn Taymiyya with genuine scholarly respect—defending him against cheap accusations of tashbīh (anthropomorphism) and praising his devastating critique of Avicennan and Ashʿarī over-abstraction. At the same time, Hijab voices an honest methodological worry: did Ibn Taymiyya sometimes step onto his opponents’ philosophical chessboard (discussing jism, temporal sequences in Q. 58:1, and beginningless acts) rather than simply stopping at Qurʾānic phrasing?',
              '2. Why Ibn Taymiyya Wrote What He Wrote: Ibn Taymiyya himself answered that exact concern inside Darʾ Taʿāruḍ and his fatāwā: he did not invent those debates for ordinary believers in the mosque! When the Jahmiyya, Muʿtazila, and later mutakallimūn claimed “if Allah speaks at a moment or acts by His will, He becomes a body (jism) subject to ḥulūl al-ḥawādith,” staying silent let them hijack the texts and reinterpret away Allah’s real attributes. Following Imām Aḥmad in al-Radd ʿalā al-Jahmiyya, Ibn Taymiyya dismantled their premises on their own terms.',
              '3. The Atharī Rule for Innovated Terms (al-Tadmuriyya): Whenever an opponent throws an ambiguous, non-scriptural term at you (like jism, ḥayyiz, or ḥulūl al-ḥawādith), never answer with a blind “yes” or blind “no.” Why? Because the opponent packs two meanings into one word—a false physicalist meaning (having removable parts, occupying space like a box) and a true meaning (actually existing, acting, or having attributes). Unpack the ambiguity: reject every trace of created limitation, and state the truth solely in the pure wording of revelation (Qurʾān 42:11).',
              '4. Shared Ground That Unites Sound Scholarship: Both Hijab and the Atharī tradition agree on four bedrock principles: (a) Allah’s attributes of Knowledge, Power, Will, Hearing, Seeing, and Speech are real, not metaphors; (b) knowing the linguistic meaning of those words (tashbīh al-maʿnā—otherwise revelation means nothing!) must never cross into picturing or asking “how” (tashbīh al-kayf); (c) no scholar after the Prophet ﷺ is infallible; and (d) turning subtle classical disputes into toxic social-media takfīr (“Jahmī!” vs. “Mujassim!”) betrays the adab of Ahl al-Sunnah.'
            ],
            quotes: [
              Q('58:1', 'قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا وَتَشْتَكِي إِلَى اللَّهِ', 'Certainly has Allah heard the speech of the one who argues with you concerning her husband and directs her complaint to Allah.'),
              Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.')
            ],
            src: [
              'Mohammed Hijab, Inside My PhD Thesis, Session 21 (including discussion with Sh. Hatem al-Haj)',
              'Imām Aḥmad ibn Ḥanbal, al-Radd ʿalā al-Jahmiyya wa al-Zanādiqa',
              'Imām Mālik on istiwāʾ (al-Lālakāʾī, Sharḥ Uṣūl Iʿtiqād Ahl al-Sunna)',
              'Ibn Taymiyya, al-Tadmuriyya & Darʾ Taʿāruḍ al-ʿAql wa al-Naql',
              'Qurʾān 58:1; 7:143; 42:11'
            ],
            credit: AT_CR,
            link: S_URL(21)
          },
          next: [
            {
              optWho: 'Watch out · if someone asks',
              optLabel: '1. Imām Aḥmad & Acts in Time: “Didn’t the Salaf stop earlier and refuse to talk about Allah acting in time?”',
              theyWho: 'If they say the Salaf stayed silent',
              they: 'Hijab asks why Ibn Taymiyya builds a whole theory of ongoing divine acts (ḥawādith lā awwala lahā) from Qurʾānic tenses like qad samiʿa (58:1), when the early Salaf kept things simple and didn’t go there.',
              who: 'Cite Imām Aḥmad’s al-Radd ʿalā al-Jahmiyya & Ibn Taymiyya’s own caveat',
              we: 'Check the historical record: when the Jahmiyya denied that Allah actually spoke to Mūsā or speaks when He wills, Imām Aḥmad didn’t stay silent—in al-Radd ʿalā al-Jahmiyya he explicitly affirmed that Allah “has never ceased to speak when He wills” (lam yazal mutakalliman idhā shāʾa)! Ibn Taymiyya wasn’t inventing a new claim or probing the “how”; he was defending the Salaf’s exact position against later philosophical Ashʿarīs who claimed eternal speech cannot involve will or sequence. And Ibn Taymiyya openly agreed these refutations are for specialists answering doubts, not for laypeople.',
              more: {
                h: '1. Imām Aḥmad, Acts in Time, and Why Specialists Answer Doubts',
                facts: [
                  ['Imām Aḥmad’s text', 'al-Radd ʿalā al-Jahmiyya: Allah “has never ceased to speak when He wills”'],
                  ['What was affirmed', 'Allah acts/speaks by His will (what), NOT the hidden mechanism (how)'],
                  ['Target audience', 'Scholarly refutations (Darʾ Taʿāruḍ), never layperson preaching'],
                  ['Qurʾānic anchor', '“When Mūsā came at Our appointed time and his Lord spoke to him” (7:143)']
                ],
                p: [
                  '1. Why the Salaf spoke up when forced: In peaceful times, no Companion sat around analyzing “beginningless series of voluntary acts.” When the Jahmiyya came along claiming the Qurʾān is created because “speaking at a time would mean change in God,” Imām Aḥmad and the Imāms of Ahl al-Sunnah answered directly: Allah has always been a Speaker when He wills, and He spoke to Mūsā (7:143) and heard the woman (58:1) in reality.',
                  '2. What “no first act” (tasalsul al-afʿāl) actually guards: Ibn Taymiyya’s point was simply that Allah was never impotent or locked in idle silence before suddenly acquiring the power to act—His active power and creative majesty have no starting line where He became capable! That guards Allah’s eternal perfection without probing how He acts.',
                  '3. Agreement with Hijab on pedagogy: Both Ibn Taymiyya and Hijab insist that ordinary Muslims should learn Tawḥīd straight from the Qurʾān and Sunna, without getting dragged into dense philosophical terminology unless defending against specific objections.'
                ],
                quotes: [
                  Q('7:143', 'وَلَمَّا جَاءَ مُوسَىٰ لِمِيقَاتِنَا وَكَلَّمَهُ رَبُّهُ', 'And when Moses arrived at Our appointed time and his Lord spoke to him...')
                ],
                src: [
                  'Imām Aḥmad ibn Ḥanbal, al-Radd ʿalā al-Jahmiyya',
                  'Ibn Taymiyya, Darʾ Taʿāruḍ al-ʿAql wa al-Naql',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 21'
                ],
                credit: AT_CR,
                link: S_URL(21)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they cite physics',
              optLabel: '2. Einsteinian Relativity: “Doesn’t special relativity ruin ‘before’ and ‘after’ in Qurʾān 58:1?”',
              theyWho: 'If they press Einstein’s relativity',
              they: 'Hijab points out in Session 21: under Einstein’s relativity, two observers in different frames can disagree on which event happened “before” or “after” another! Doesn’t that blow up Ibn Taymiyya’s claim that Allah heard the woman AFTER she spoke (Q. 58:1)?',
              who: 'Separate created spacetime clocks from the Creator’s acts',
              we: 'Einstein’s relativity describes physical light signals, moving clocks, and observers INSIDE created spacetime—it does NOT put Allah inside a Lorentz inertial frame! Saying “Allah heard the woman when she argued with the Prophet in Madīnah” (Q. 58:1) tells us a real relational fact about Allah’s act toward His creatures at that moment in human history. Affirming that Allah acts in relation to created events without putting Him inside created spacetime or explaining the “how” is precisely the Atharī balance.',
              more: {
                h: '2. Created Time (Relativity) vs. the Creator’s Acts',
                facts: [
                  ['What relativity governs', 'Light cones, gravity, & physical clocks inside the created universe'],
                  ['What Q. 58:1 affirms', 'Allah heard Khawlah’s plea when she argued—a real act toward creation'],
                  ['What it does NOT mean', 'Allah riding inside a 4D spacetime manifold or bound by created clocks'],
                  ['Atharī balance', 'Affirm the revealed relation; suspend judgment on the transcendent how']
                ],
                p: [
                  '1. Relativity stays inside creation: Special and General Relativity measure how physical light rays travel between physical observers inside our created universe. Allah is the Creator of space, time, and light—He is not a physical observer bouncing photons off a wristwatch! So relativity can never dictate what the Creator can or cannot do.',
                  '2. Why Qurʾānic tenses remain 100% truthful: When revelation says “Allah has heard the speech of the one who argues with you” (58:1) or “when Mūsā came at Our appointed time and his Lord spoke to him” (7:143), those words communicate accurately to human beings in history that Allah responded to a real creaturely event when it occurred—not centuries before Khawlah was born and not by an impersonal timeless accident.',
                  '3. Where Hijab’s point is genuinely helpful: Hijab is warning against naively projecting human clock-time onto the Creator’s inner life (the swimming-pool problem he discussed with Sheikh Hatem al-Haj). Atharīs wholeheartedly agree: we never picture Allah waiting on a ticking clock—we simply affirm His revealed acts as stated, bilā kayf.'
                ],
                quotes: [
                  Q('58:1', 'قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا', 'Certainly has Allah heard the speech of the one who argues with you concerning her husband.')
                ],
                src: [
                  'Mohammed Hijab, Inside My PhD Thesis, Session 21',
                  'Qurʾān 58:1; 7:143'
                ],
                credit: AT_CR,
                link: S_URL(21)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they raise',
              optLabel: '3. The Term Jism & Ḥulūl al-Ḥawādith: “Why didn’t Ibn Taymiyya just flatly reject the word jism?”',
              theyWho: 'If they press jism & ḥulūl al-ḥawādith',
              they: 'The Qurʾān never calls Allah a “body” (jism) or mentions “subsistence of temporal events” (ḥulūl al-ḥawādith). Hijab asks: why didn’t Ibn Taymiyya simply reject those non-scriptural terms outright instead of writing pages analyzing them?',
              who: 'Explain Ibn Taymiyya’s Tafṣīl rule (and note Hijab’s own fairness)',
              we: 'First, remember Hijab himself states in Session 21 that Ibn Taymiyya “negates [anthropomorphism] quite dramatically” and that calling him an anthropomorphist is unfair! Second, why didn’t Ibn Taymiyya issue a blanket “no” to the word jism? Because in kalām debates, mutakallimūn defined jism in two completely different ways: (1) a physical, divisible, needy creaturely body (which Ibn Taymiyya utterly rejected!), OR (2) “anything real that exists with attributes and can be pointed to.” Saying a flat “no” without asking let Jahmīs say “Aha—you denied Allah exists or has attributes!” So Ibn Taymiyya’s rule (al-Tadmuriyya) was: ask what they mean, reject every false creaturely sense, and stick to Qurʾānic terms.',
              more: {
                h: '3. Ibn Taymiyya’s Tafṣīl Method on Jism & Ḥulūl al-Ḥawādith',
                facts: [
                  ['Hijab’s fair concession', 'Ibn Taymiyya dramatically negates anthropomorphism; smear labels are unfair'],
                  ['Step 1 (Tawaqquf)', 'Never blindly affirm or deny an innovated word absent from Qurʾān/Sunna'],
                  ['Step 2 (Istifṣāl)', 'Ask the speaker: “What exact meaning do you intend by this word?”'],
                  ['Step 3 (Tafṣīl)', 'Affirm true Qurʾānic meaning in Qurʾānic words; reject every created likeness']
                ],
                p: [
                  '1. Why blanket denials of innovated words can be a trap: Imagine an atheist or Jahmī asks you, “Is God non-spatial?” If you say a flat “No,” they accuse you of putting God in a cardboard box. If you say a flat “Yes,” they may smuggle in “He is nowhere and doesn’t exist or rise above the Throne!” That is why Ibn Taymiyya perfected the Salafī rule of Istifṣāl (seeking clarification) for every non-scriptural buzzword—jism (body), jihah (direction), ḥayyiz (location), and ḥulūl al-ḥawādith (subsistence of temporal events).',
                  '2. How the rule works on jism: Did Ibn Taymiyya ever call Allah a jism? No! He explicitly stated that calling Allah a jism is an innovation we do not adopt, and that anything composed of divisible physical organs or bounded parts is impossible for Allah (Q. 42:11). He only refused to let opponents smuggle a denial of Allah’s real existence and attributes under the cover of denying the ambiguous label jism.',
                  '3. How the rule works on ḥulūl al-ḥawādith: That phrase was coined by opponents to make Allah’s free acts sound like diseases or created objects invading His essence. Ibn Taymiyya rejects any created thing indwelling Allah, while affirming in pure Qurʾānic wording that Allah speaks, hears, creates, and wills whenever He pleases.'
                ],
                quotes: [
                  Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.')
                ],
                src: [
                  'Ibn Taymiyya, al-Tadmuriyya & Bayān Talbīs al-Jahmiyya',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 21'
                ],
                credit: AT_CR,
                link: S_URL(21)
              },
              next: []
            },
            {
              optWho: 'Watch out · for the big picture',
              optLabel: '4. Mālik’s Rule & Shared Ground: “How do Hijab and Atharīs actually agree on Kayfiyyah and Adab?”',
              theyWho: 'If someone turns this into sectarian warfare',
              they: 'See? Hijab criticises Ibn Taymiyya, so either Hijab is an Ashʿarī Jahmī or Ibn Taymiyya went astray—pick a side and fight!',
              who: 'Highlight Mālik’s Rule, Tashbīh al-Maʿnā vs. al-Kayf, and shared adab',
              we: 'Stop that TikTok polemic cold! Both Hijab and the Atharī creed stand together on the core Sunni pillars: (1) affirming Allah’s real attributes without distortion (taḥrīf) or likeness (tashbīh), (2) recognizing shared linguistic meaning without shared modality (tashbīh al-maʿnā vs. tashbīh al-kayf—otherwise words like “Merciful” and “Hearing” mean nothing), (3) applying Imām Mālik’s golden rule on kayfiyya (“istiwāʾ is known, the how is unknown, asking how is bidʿa”), and (4) putting Qurʾān & Sunna first without treating any post-prophetic scholar as infallible or throwing takfīr lightly.',
              more: {
                h: '4. Mālik’s Rule, Shared Ground, & Rejecting TikTok Polemics',
                facts: [
                  ['Imām Mālik’s Rule', 'Meaning is known (maʿlūm); modality is unknown (majhūl); probing how is bidʿa'],
                  ['Meaning vs. Modality', 'We know what “Hearing” means in Arabic; how Allah hears is utterly beyond us'],
                  ['Swimming-Pool Lesson', 'Hijab & Sh. Hatem al-Haj: human spatial analogies break down at the Creator'],
                  ['Adab of Ahl al-Sunnah', 'Text first · Scholars aren’t infallible · Zero hasty takfīr or Jahmī-labeling']
                ],
                p: [
                  '1. The Swimming-Pool Analogy & Limits of Imagination (Session 21): Hijab shares a candid anecdote about dining with Sheikh Hatem al-Haj and trying to sketch a “swimming pool” model for how eternal divine will touches temporal creation—only to realize how fast physical pictures fail. That humility is pure Atharī wisdom: our imaginations are forged inside three-dimensional matter, so we can never picture the Creator’s modality.',
                  '2. Why Zero Similarity of Meaning Would Destroy Revelation: As both Ibn Taymiyya and Hijab stress, if the word “Hearing” or “Mercy” when applied to Allah shared ZERO conceptual meaning with human language, then reading the Qurʾān would be like reading gibberish! We understand the core meaning (maʿnā)—Allah truly perceives sound and shows compassion—while categorically denying any resemblance in reality or mechanism (kayfiyya), obeying Q. 42:11.',
                  '3. Ending Internet Sectarianism: Where Hijab reminds listeners that “the Qurʾān and Sunna come before any scholar” and warns against TikTok clips weaponizing nuanced medieval debates to call sincere Muslims “Jahmī” or “Mujassim,” every grounded Atharī says Āmīn.'
                ],
                quotes: [
                  Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.')
                ],
                src: [
                  'Imām Mālik (reported in al-Lālakāʾī, Sharḥ Uṣūl Iʿtiqād Ahl al-Sunna)',
                  'Mohammed Hijab, Inside My PhD Thesis, Session 21 (with Sh. Hatem al-Haj)',
                  'Ibn Taymiyya, al-Tadmuriyya'
                ],
                credit: AT_CR,
                link: S_URL(21)
              },
              next: []
            }
          ]
        },
        sum: 'Hijab and Ibn Taymiyya share the core ground of real attributes, Qurʾān 42:11, and Mālik’s rule (meaning known, how unknown); Ibn Taymiyya’s replies on acts in time (echoing Imām Aḥmad) and innovated terms (jism, ḥulūl al-ḥawādith) answered opponents’ traps without probing kayfiyya or subjecting Allah to created clocks.'
      };
    }

    /* =====================================================================
       CARD 4: what-to-take-what-to-leave (Explainer)
       ===================================================================== */
    const takeNode = get('atheism/proving-god/6-athari-lens/what-to-take-what-to-leave');
    if (takeNode) {
      takeNode.title = 'What to Take from the Course, and What to Leave';
      takeNode.k = 'Summary · Atharī Creed Check · 4-Step Mastery Roadmap';
      takeNode.blurb = 'A complete one-page creed audit of Hijab’s 21-session PhD course—what to keep in your debate toolkit, what to leave behind, and how a beginner masters it in 4 steps.';
      takeNode.article = {
        type: 'explainer',
        intro: 'Across 21 sessions (~28 hours), Mohammed Hijab’s PhD course gives Muslims an extraordinarily sharp philosophical toolkit for debating atheists, materialists, and Trinitarians. Read through the Atharī creed, here is your exact audit: what holds rock-solid, what to correct or leave at the door, and a clear 4-step roadmap for beginners to master the entire course.',
        visual: {
          kind: 'compare',
          left: {
            title: 'Take & Use (Creed-Safe Toolkit)',
            items: [
              {
                h: 'The Dependency Argument (Iftiqār)',
                sub: 'Matches Qurʾān 35:15 & 52:35—needs no fight over time or Humean causes',
                p: [
                  'Strip away Ibn Sīnā’s false theology and keep the logical spine: something exists; whatever is externally needy (muftaqir) cannot ground itself; an entire collection of dependents—finite or infinite—still needs an outside Self-Sufficient Giver (al-Ghanī).',
                  'Unlike the standard temporal kalām argument, simultaneous dependency bypasses debates over the Big Bang, A-theory vs. B-theory of time, and whether an infinite past is impossible.'
                ],
                more: {
                  facts: [
                    ['Qurʾānic match', 'Q. 35:15 (al-fuqarāʾ / al-Ghanī) & Q. 52:35'],
                    ['Big advantage', 'Bypasses Hume on causation, time-theory fights, & infinity']
                  ],
                  quotes: [
                    Q('35:15', 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ', 'O mankind, you are those in need of Allah, while Allah is the Free of need, the Praiseworthy.')
                  ],
                  src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 1, 2, 9', 'Qurʾān 35:15; 52:35'],
                  link: S_URL(1)
                }
              },
              {
                h: 'Infinity Never Saves the Atheist',
                sub: 'Endless drowning people or train carriages without an engine never float or move',
                p: [
                  'Whether you think an actual infinite past is impossible (al-Ghazālī) or possible, an infinite chain of dependent receivers still has zero self-sufficiency of its own.',
                  'Even leading atheist philosopher Graham Oppy conceded to Joshua Rasmussen that an infinite chain of contingents still requires an ungrounded foundation outside the chain.'
                ],
                more: {
                  facts: [
                    ['Key analogies', 'Drowning people circle · Husband/wife funding loop · Train without an engine'],
                    ['Classical refutation', 'Circular causation (dawr) refuted by al-Rāzī & al-Ghazālī (Session 19)']
                  ],
                  src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 1, 2, 19'],
                  link: S_URL(19)
                }
              },
              {
                h: 'Answers to Russell, Hume, Kant & Oppy',
                sub: 'Fallacy of composition, brute facts, causation, modal collapse, & self-causing loops',
                p: [
                  'Part 5 equips you for every elite academic objection: Russell’s “fallacy of composition” and “brute fact” evasion, Hume’s skepticism of causation, van Inwagen’s BCCF and modal collapse, Kant’s phenomena/noumena wall, and Graham Oppy’s PSR parodies.',
                  'Use these answers to dismantle doubts after presenting the simple Qurʾānic signs and fiṭra appeal.'
                ],
                more: {
                  facts: [
                    ['Russell & Dawr', 'Closed loops of needy things (drowning swimmers) cannot stay afloat'],
                    ['Van Inwagen / Modal Collapse', 'Libertarian divine will explains without forcing (Q. 11:107)']
                  ],
                  src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 10, 13–19'],
                  link: S_URL(18)
                }
              },
              {
                h: 'Refuting Divine Simplicity (Real Attributes)',
                sub: 'Allah’s distinct attributes are eternal & inseparable—never removable spare parts',
                p: [
                  'Hijab’s third major thesis goal aligns directly with Ahl al-Sunnah: distinguishing conceptual aspects within One Living Self is NOT external neediness (iftiqār).',
                  'Only separable, assemblable parts (like a phone and charger) make a thing dependent; Allah’s Knowledge, Power, Will, Hearing, and Mercy are inseparable perfections (Q. 42:11).'
                ],
                more: {
                  facts: [
                    ['Shared Sunni ground', 'Atharīs, Ashʿarīs & Māturīdīs all affirm real attributes'],
                    ['Course rule', 'Never prove a “god” stripped of will, speech, and mercy']
                  ],
                  quotes: [
                    Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.')
                  ],
                  src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 9, 18, 21'],
                  link: S_URL(9)
                }
              },
              {
                h: 'Oneness Proof (No Two Necessary Beings)',
                sub: 'Ibn Sīnā’s Moustache Argument & al-Rāzī’s anti-polytheism proof against the Trinity',
                p: [
                  'Two Necessary Beings would require a distinguishing trait (like Adamson’s “moustache”) that is non-essential to necessity—making that being composite and contingent.',
                  'Combine this with al-Rāzī’s multi-will dilemma and Qurʾān 21:22 to dismantle both Social Trinitarianism (3 minds/wills) and Latin Trinitarianism (broken numerical identity).'
                ],
                more: {
                  facts: [
                    ['Qurʾānic anchor', 'Qurʾān 21:22 & Sūrat al-Ikhlāṣ (112:1–4)'],
                    ['Key distinction', '99 Names/Attributes of ONE Self ≠ 3 praying/obeying Persons']
                  ],
                  src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 8, 11'],
                  link: S_URL(11)
                }
              }
            ]
          },
          right: {
            title: 'Leave or Correct (Atharī Creed Check)',
            items: [
              {
                h: 'Ibn Sīnā’s Theology & Emanationism',
                sub: 'Take his logical skeleton, NOT his frozen god without will or attributes',
                p: [
                  'Ibn Sīnā proved “something necessary exists,” then ruined his conclusion by claiming the world emanates eternally like light from the sun, denying Allah’s free will, bodily resurrection, and knowledge of earthly particulars.',
                  'Al-Ghazālī, Ibn Taymiyya, and all three Sunni schools reject Ibn Sīnā’s theology. Keep the dependency logic; worship the Living Creator of revelation.'
                ],
                more: {
                  facts: [
                    ['Bukhārī 3191', '“Allah was, and there was nothing other than Him”—no eternal world beside Him'],
                    ['Ibn Taymiyya’s verdict', 'Even Pharaoh knew something necessary exists; Islam proves the Willing Creator']
                  ],
                  src: ['al-Ghazālī, Tahāfut al-Falāsifa', 'Ibn Taymiyya, Darʾ Taʿāruḍ', 'Bukhārī 3191'],
                  link: S_URL(1)
                }
              },
              {
                h: 'Bodies-and-Accidents Kalām (Aʿrāḍ)',
                sub: 'The Salaf condemned this innovated proof—use dependency & origination instead',
                p: [
                  'The early Jahmī and Muʿtazilī mutakallimūn tried to prove God solely from “bodies and their changing accidents,” which then forced them to deny Allah’s real attributes, speech, and acts lest they call Him a “body.”',
                  'Stick to the Qurʾān’s own rational proofs (coming into being after non-existence, 19:9; external neediness, 35:15) without importing bodies-and-accidents kalām.'
                ],
                more: {
                  facts: [
                    ['Safer proof', 'Qurʾānic origination (52:35) & external neediness (35:15)'],
                    ['Dangerous baggage', 'Bodies-and-accidents premises forced users to negate attributes']
                  ],
                  src: ['al-Harawī, Dhamm al-Kalām', 'Ibn Taymiyya, Darʾ Taʿāruḍ'],
                  link: S_URL(2)
                }
              },
              {
                h: '“The Salaf’s Censure of Kalām Was Only Contextual”',
                sub: 'Hijab treats dhamm al-kalām as group-specific; Atharīs see the method itself condemned',
                p: [
                  'Hijab reads al-Shāfiʿī, Aḥmad, and al-Harawī’s condemnation of kalām as aimed mainly at specific early heretical factions, while defining “kalām” broadly as rational apologetics (like al-Fārābī and Ibn Khaldūn).',
                  'The Atharī correction: the Salaf never condemned rational argument from the Qurʾān’s signs (Ibn Taymiyya practiced that masterfully), but they DID condemn the innovated method of basing creed on speculative metaphysics above revelation.'
                ],
                more: {
                  facts: [
                    ['Terminology check', 'Qurʾānic rational signs (good) ≠ speculative kalām method in creed (condemned)'],
                    ['Darʾ Taʿāruḍ rule', 'Sound reason never contradicts authentic revelation']
                  ],
                  src: ['al-Harawī, Dhamm al-Kalām', 'Ibn Taymiyya, Darʾ Taʿāruḍ'],
                  link: PL
                }
              },
              {
                h: 'Criticism of Ibn Taymiyya on Acts in Time',
                sub: 'Affirming what the texts state (58:1; 7:143) obeys Mālik’s rule—it does not probe kayf',
                p: [
                  'In Session 21, Hijab worries that Ibn Taymiyya went too far into temporal sequences (Q. 58:1) and terms like jism.',
                  'See the dedicated card above: Imām Aḥmad already affirmed Allah speaks when He wills, Ibn Taymiyya never affirmed a body or probed kayfiyya, and his rule for innovated terms simply protects Qurʾānic truth from opponent word-games.'
                ],
                more: {
                  facts: [
                    ['Cross-reference', 'See card: “Where Hijab Criticises Ibn Taymiyya—and the Atharī Answer”'],
                    ['Key precedent', 'Imām Aḥmad, al-Radd ʿalā al-Jahmiyya']
                  ],
                  src: ['Imām Aḥmad, al-Radd ʿalā al-Jahmiyya', 'Ibn Taymiyya, al-Tadmuriyya'],
                  link: S_URL(21)
                }
              },
              {
                h: 'Pure Armchair Ontological Arguments',
                sub: 'Even the course admits Anselm & Descartes fail—and Feser’s “change” argument backfires',
                p: [
                  'Do not waste public debates trying to define God into existence out of pure concepts (Anselm, Descartes) or deploying Feser/Aquinas’s Argument from Change (which freezes Allah’s will).',
                  'Start from real, undeniable dependent reality around us (Q. 52:35; 35:15)—where both common sense and deep philosophy stand on solid ground.'
                ],
                more: {
                  facts: [
                    ['Why skip Anselm?', 'Vulnerable to Kant’s 100 thalers & Gaunilo’s Lost Island'],
                    ['Why skip Feser/Change?', 'Traps God into Aristotle’s motionless deity unable to act freely']
                  ],
                  src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 18, 20, 21'],
                  link: S_URL(20)
                }
              }
            ]
          }
        },
        cards: [
          {
            h: 'Step 1 · Master the Core Words & Everyday Pictures (Sessions 1, 9, 19)',
            short: 'How to Master This Course in 4 Steps — Begin with 5 plain concepts and 4 visual analogies before touching any jargon.',
            p: [
              'Don’t jump straight into Session 20’s modal logic or medieval debates! Start by owning five plain-English terms from the Glossary: Contingent (mumkin—needs an outside giver), Necessary (wājib—exists by itself), External Neediness (iftiqār—phone & charger), Circular Causation (dawr—five drowning swimmers holding each other up), and Brute Fact (giving up on an explanation).',
              'If you can explain the Phone & Charger, the Sea & the Seafloor, and the Endless Train Without an Engine to a 12-year-old over tea, you already understand 70% of the entire 28-hour course.'
            ],
            more: {
              facts: [
                ['Time to master', '1 evening (Glossary + Course Map + Proof of the Truthful)'],
                ['5 core terms', 'Contingent, Necessary, Iftiqār, Dawr (circularity), Brute Fact'],
                ['3 anchor pictures', 'Phone/Charger · Drowning Swimmers · Engine-less Train'],
                ['Golden checkpoint', 'Explain why an infinite chain of receivers still needs a Giver']
              ],
              src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 1, 9, 19'],
              credit: CR('step 1 · foundations'),
              link: S_URL(1)
            }
          },
          {
            h: 'Step 2 · Lock Down the 5-Step Spine & The Oneness Proof (Sessions 1–2, 8, 11)',
            short: 'How to Master This Course in 4 Steps — Learn the 5-step Proof of the Truthful plus the “Moustache Argument” for Tawḥīd.',
            p: [
              'Memorize the five clean steps of the Dependency Proof: (1) Something undeniably exists; (2) Everything is either dependent or self-sufficient; (3) If self-sufficient, we already have a Necessary Being; (4) If dependent, the entire collection—finite or infinite—is still dependent; (5) Therefore, a Self-Sufficient Necessary Being exists outside the collection.',
              'Immediately pair Step 5 with Session 11’s Oneness Proof (Ibn Sīnā’s Moustache Argument + al-Rāzī’s anti-polytheism proof): two Necessary Beings would need a distinguishing feature, which introduces contingency—proving strict Tawḥīd (Q. 112:1–4) and dismantling the Trinity.'
            ],
            more: {
              facts: [
                ['Aim 1', 'Prove a Necessary Being exists (5-step Dependency Spine)'],
                ['Aim 2', 'Prove only ONE Necessary Being can exist (Moustache Argument)'],
                ['Aim 3', 'Prove real inseparable attributes are coherent (Q. 42:11)'],
                ['Debate payoff', 'Skips Humean causation, time-theory, & Hilbert’s Hotel fights']
              ],
              quotes: [
                Q('112:1-2', 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ', 'Say, “He is Allah, [who is] One, Allah, the Eternal Refuge.”')
              ],
              src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 1, 2, 11'],
              credit: CR('step 2 · core proofs'),
              link: S_URL(11)
            }
          },
          {
            h: 'Step 3 · Drill the Big 5 Atheist Objections Until They’re Reflexes (Sessions 10, 14–20)',
            short: 'How to Master This Course in 4 Steps — Practice the exact one-sentence counter-moves to Russell, Hume, Kant, Modal Collapse & Special Pleading.',
            p: [
              'In real conversations, atheists repeat the same five pushbacks: (1) “Infinite regress!” (train without an engine); (2) “Fallacy of composition / brute fact!” (a wall of glass bricks is still glass; calling dependency a brute fact explains nothing); (3) “Modal collapse / quantum randomness!” (free divine will explains without forcing; quantum fields still depend); (4) “Kant proved existence isn’t a predicate!” (we start from real dependent objects, not mental definitions); (5) “Who made God / special pleading!” (only needy things need a ground).',
              'Use the Debate Playbooks in Sections 4 and 5 like chess drills: read “They say,” pause to formulate your reply out loud, then tap the answer and branch to check your precision.'
            ],
            more: {
              facts: [
                ['Objection 1', 'Infinity → receivers never become a giver (Rasmussen vs. Oppy)'],
                ['Objection 2', 'Composition / Brute Fact → dependent parts yield a dependent whole'],
                ['Objection 3', 'PSR / Modal Collapse → free will (Q. 11:107) ≠ blind necessity'],
                ['Objection 4 & 5', 'Kant & Special Pleading → real world first; needy ≠ Self-Sufficient']
              ],
              src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 10, 14–20'],
              credit: CR('step 3 · objection drills'),
              link: S_URL(18)
            }
          },
          {
            h: 'Step 4 · Anchor Everything in the Atharī Creed & Qurʾānic Method (Session 21)',
            short: 'How to Master This Course in 4 Steps — Keep philosophy as a shield against doubts, while keeping revelation and fiṭra on the throne.',
            p: [
              'Philosophy is a servant, never the master of revelation. Once you can handle atheist objections cleanly, apply the Atharī filter: never adopt Ibn Sīnā’s frozen world-emanating god, never use Aquinas/Feser’s “change” trap, and never lose Allah’s living attributes (Knowledge, Will, Mercy, Speech, Hearing) to please Divine Simplicity.',
              'Remember Hijab’s golden rule: an argument must prove Allah without compromising who Allah is. Keep your heart anchored in Qurʾānic certainty (Q. 14:10; 52:35) and your tongue grounded in Mālik’s bilā kayf.'
            ],
            more: {
              facts: [
                ['Order of priority', '1. Fiṭra → 2. Qurʾān’s signs → 3. Dependency proof to remove doubts'],
                ['Creed guardrail', 'Affirm real attributes without likeness or probing how (Q. 42:11)'],
                ['Scholarly adab', 'Text first · Scholars aren’t infallible · Zero TikTok takfīr'],
                ['Ultimate aim', 'Worship al-Ghanī with certainty, humility, and gratitude']
              ],
              quotes: [
                Q('14:10', 'قَالَتْ رُسُلُهُمْ أَفِي اللَّهِ شَكٌّ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ', 'Their messengers said, “Can there be doubt about Allah, Creator of the heavens and the earth?”')
              ],
              src: ['Mohammed Hijab, Inside My PhD Thesis, Session 21', 'Qurʾān 14:10; 42:11'],
              credit: AT_CR,
              link: S_URL(21)
            }
          },
          {
            h: 'Order of Priority: Fiṭra & the Qurʾān’s Signs First',
            short: 'Every child is born upon the fiṭra (Bukhārī 1385). Rational arguments clear away intellectual fog; they are never the foundation of imān.',
            p: [
              'In Islamic creed, knowing Allah does not sit waiting for a 28-hour PhD seminar. The Prophet ﷺ taught that “every child is born upon the fiṭra” (Ṣaḥīḥ al-Bukhārī 1385), and the Messengers asked humanity: “Is there any doubt about Allah, Creator of the heavens and the earth?” (Qurʾān 14:10).',
              'Use the dependency argument the way the Qurʾān uses rational questioning in 52:35–36: to awaken sleeping hearts, expose self-contradictory excuses, and defend revelation against academic sophistry.'
            ],
            more: {
              facts: [
                ['Prophetic basis', 'Ṣaḥīḥ al-Bukhārī 1385 (al-fiṭra)'],
                ['Qurʾānic method', 'Short, piercing questions (52:35–36; 35:15; 14:10)'],
                ['Role of philosophy', 'Shield against doubts (defensive apologetics), not the root of faith']
              ],
              quotes: [
                Q('52:35-36', 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ ۚ بَل لَّا يُوقِنُونَ', 'Or were they created from nothing, or were they the creators [of themselves]? Or did they create the heavens and the earth? Rather, they are not certain.')
              ],
              src: ['Qurʾān 14:10; 30:30; 52:35–36', 'Ṣaḥīḥ al-Bukhārī 1385'],
              credit: AT_CR,
              link: PL
            }
          },
          {
            h: 'Debate Golden Rule: Prove Allah Without Compromising His Perfection',
            short: 'Hijab’s rule & Ibn Taymiyya’s principle align: never win a debate with a premise that strips Allah of His real names, attributes, or free will.',
            p: [
              'Many Muslim debaters accidentally import Thomistic “Pure Act” or Avicennan “Bare Necessity” just to score a point—only to realize later their own premise denies Allah’s free acts, speech, or distinct attributes.',
              'Stick to the dependency framework (iftiqār vs. ghinā): it establishes a Self-Sufficient, One, Living Creator while leaving every name and attribute of Allah completely intact as revealed in the Book and Sunnah.'
            ],
            more: {
              facts: [
                ['Test any argument', 'Does Premise X force me to deny an authentic name or act of Allah?'],
                ['Pass', 'Dependency (iftiqār), Oneness (Moustache/al-Rāzī), Origination (52:35)'],
                ['Fail', 'Feser/Aquinas Change, Avicennan Simplicity, Bodies-and-Accidents Kalām']
              ],
              src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 8, 18, 21', 'Ibn Taymiyya, Darʾ Taʿāruḍ'],
              credit: AT_CR,
              link: S_URL(21)
            }
          }
        ],
        evidence: [
          Q('35:15', 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ', 'O mankind, you are those in need of Allah, while Allah is the Free of need, the Praiseworthy.'),
          Q('52:35-36', 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ ۚ بَل لَّا يُوقِنُونَ', 'Or were they created from nothing, or were they the creators [of themselves]? Or did they create the heavens and the earth? Rather, they are not certain.'),
          Q('14:10', 'قَالَتْ رُسُلُهُمْ أَفِي اللَّهِ شَكٌّ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ', 'Their messengers said, “Can there be doubt about Allah, Creator of the heavens and the earth?”'),
          Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.')
        ],
        sum: 'Take the dependency argument, the infinity & oneness proofs, the answers to Russell/Hume/Kant/Oppy, and the defense of real attributes; leave Ibn Sīnā’s theology, bodies-and-accidents kalām, Feser’s change trap, and pure ontological proofs—and master the whole course in 4 steps anchored in fiṭra and the Qurʾān.',
        credit: AT_CR,
        link: PL
      };
    }
  });
})();
