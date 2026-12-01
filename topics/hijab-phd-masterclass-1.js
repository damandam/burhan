/* Proving God — Part 1 Masterclass Upgrade (Sessions 1–8 + Course Map)
   Deeply upgrades all native cards under:
     - atheism/proving-god/1-start
     - atheism/proving-god/2-argument
     - atheism/proving-god/3-thinkers
   Source: Mohammed Hijab, “Inside My PhD Thesis” (Sapience Institute, 21 sessions),
   paired with first-principles beginner analogies and Atharī creedal verification. */
(function () {
  'use strict';

  var PL = 'https://www.youtube.com/playlist?list=PLE4jCjpXgtqDYwFf4J0ms_YXlFqNpd6iG';
  var VID = {
    1: 'p8jNEplGItQ', 2: 'Ap6pmWkszyE', 3: 'z5S5HMpOkO8', 4: 'WmId0nHbUnM',
    5: '5J2lBr_W1wE', 6: 'qm8mg2Fj0sM', 7: 'PQdLm-R5Wbg', 8: 'YGlTj8Zws3s',
    9: 'rftVpKcOgaI', 10: 'Esb5yprsaJ4', 11: 'mQGZ1Wf9Ceo', 12: 'jlMziAOI_58',
    13: 'j6bQ9HNgYwM', 14: 'O6e2iJcL-us', 15: 'OiooC6RCE98', 16: 'k_UXLiIHq9s',
    17: 'AmPgnYKhccQ', 18: 'NGy_19H7cGE', 19: 'sRZNdE8OQjY', 20: 'cIm7UsVQM04',
    21: 'DcqjMzMTNCI'
  };

  function S(n) {
    return {
      credit: 'Mohammed Hijab, “Inside My PhD Thesis”, session ' + n + ' (Sapience Institute, YouTube)',
      link: 'https://www.youtube.com/watch?v=' + VID[n]
    };
  }

  function Q(ref, ar, en) {
    return { by: 'Qurʾān ' + ref, ar: ar, en: en, ref: 'Qurʾān ' + ref };
  }

  function N(c, they, we, h, p, src, next, extra) {
    return Object.assign(
      {
        they: they,
        we: we,
        more: Object.assign({ h: h, p: p, src: src || [] }, c || {}, extra || {}),
        next: next || []
      },
      extra && extra.optWho ? { optWho: extra.optWho } : {},
      extra && extra.optLabel ? { optLabel: extra.optLabel } : {}
    );
  }

  window.AFTER = window.AFTER || [];
  window.AFTER.push(function (DATA) {
    function get(p) {
      var n = { children: DATA };
      var parts = p.split('/');
      for (var i = 0; i < parts.length; i++) {
        var k = parts[i];
        if (!n.children || !n.children[k]) return null;
        n = n.children[k];
      }
      return n;
    }

    function setCard(path, obj) {
      var target = get(path);
      if (!target) return;
      Object.assign(target, obj);
    }

    /* =====================================================================
       1 · START HERE
       ===================================================================== */

    setCard('atheism/proving-god/1-start/course-map', {
      title: 'The whole course on one page',
      k: 'Map · 21 sessions',
      blurb: 'How a 28-hour PhD series proves God exists, is One, and has real attributes—built for total beginners.',
      article: {
        type: 'explainer',
        intro: 'Mohammed Hijab’s PhD thesis (University of Birmingham, building on earlier research at Oxford and SOAS) sets out to prove three claims in philosophy of religion: (1) God exists, (2) there can only be one God, and (3) a God with many real, distinct attributes is logically coherent. Instead of starting in the middle of technical jargon, this course teaches from everyday pictures first—cups, pens, borrowed cash, train carriages—before translating them into ironclad logic. Note: on YouTube, the 21-video playlist is ordered backwards, so the very last video in the playlist is Session 1.',
        visuals: [
          {
            kind: 'stage',
            title: 'The Entire Proof on One Map',
            src: 'shots/pg-proof-flow.svg',
            cap: 'The backbone of the course: starting from the undeniable fact of existence, splitting reality into contingent vs. necessary, grouping all dependent things together, and arriving at a single Self-Sufficient Being outside the dependent set.'
          }
        ],
        visual: {
          kind: 'steps',
          items: [
            {
              h: '1 · The Core Proof (Sessions 1–2)',
              sub: 'From “existence exists” to a Necessary Being—skipping Hume, time, and infinite regress',
              p: [
                'Everyday Picture: Imagine a coffee cup resting on a table. Remove the table and it falls; trace the clay, kiln, and potter and you see it cannot keep itself in existence. Every ordinary thing is a borrower of existence. If everyone in a room tries to borrow £5 from the next person and nobody actually owns £5, nobody ever gets paid.',
                'The Argument: Rebuild Ibn Sīnā’s “Proof of the Truthful” (Burhān al-Ṣiddīqīn). Start from “there is existence” (undeniable even if you doubt). Split all reality into contingent (dependent) or necessary (self-sufficient). Group every contingent thing—finite or infinite—into one set. Because a collection of borrowers has no self-generated wealth, the whole set depends on a Necessary Being outside it.'
              ],
              more: S(1)
            },
            {
              h: '2 · Infinity & Classical Muslim Debates (Sessions 2–4)',
              sub: 'Al-Ghazālī, Ibn Sīnā, Ibn Rushd, and Fakhr al-Dīn al-Rāzī on actual infinities and matter',
              p: [
                'Why It Matters: Many atheists concede “something caused the Big Bang” and then try to escape God with an infinite past or an infinite multiverse. Sessions 2–4 examine how Muslim giants debated infinity, atoms, and hylomorphism (matter and form).',
                'Key Takeaway: Al-Ghazālī argued you cannot add to an infinity (Hilbert’s Hotel; odd/even planetary orbits). Ibn Rushd replied that past events no longer exist together. Ibn Sīnā’s sharper Mapping Argument targets coexisting ordered infinities (like an infinite multiverse existing right now). Even better: the Dependency Argument works whether the past is finite or infinite.'
              ],
              more: S(3)
            },
            {
              h: '3 · Ibn Taymiyyah & Atharī Methodology (Sessions 5–8)',
              sub: 'Fiṭra first, the Qurʾān’s own rational proofs, and why extreme “divine simplicity” fails',
              p: [
                'The Atharī Check: Philosophy can prove a Necessary Existent, but Ibn Sīnā’s own God had no will, no real attributes, and an eternal world radiating out of Him automatically. Session 5 brings in Ibn Taymiyyah (d. 1328) to show why revelation, innate human nature (fiṭra), and Qurʾānic signs protect us from ending up with an empty philosophical abstraction.',
                'Sessions 6–8: Historical clarification comparing Ibn Taymiyyah and Muḥammad ibn ʿAbd al-Wahhāb (S6), a deep dive into divine names and attributes with Sheikh ʿAbdullāh al-Judayʿī (S7), and a synthesis linking medieval Islamic thought with modern analytic philosophy (S8).'
              ],
              more: S(5)
            },
            {
              h: '4 · Modern Metaphysics, Grounding & Oneness (Sessions 8–13)',
              sub: 'Leibniz’s PSR, contemporary grounding theory, and proving there cannot be two Gods',
              p: [
                'Grounding & PSR: Modern analytic philosophers (Leibniz, Samuel Clarke, Alexander Pruss, Jonathan Schaffer) rediscovered non-causal dependence (“grounding”). Sessions 8–10 translate Ibn Sīnā’s dependency into modern grounding language.',
                'Proving Oneness (Tawḥīd): Sessions 11–13 show why two Necessary Beings are impossible (whatever distinguishes A from B would have to be contingent, making both dependent) and apply Fakhr al-Dīn al-Rāzī’s unity logic against the Christian Trinity.'
              ],
              more: S(11)
            },
            {
              h: '5 · Every Major Atheist Objection (Sessions 14–19)',
              sub: 'Russell, Hume, Kant, Graham Oppy, brute facts, modal collapse, and self-causing universes',
              p: [
                'Stress-Testing the Proof: A proof is only as strong as the toughest counter-argument it survives. Sessions 14–19 put the argument in the ring against Bertrand Russell (fallacy of composition & “brute fact”), David Hume (empiricism & causation), Immanuel Kant (limits of reason & ontological gap), and Graham Oppy.',
                'Why Dependency Survives: Objections that wound the standard Kalām argument—like “maybe time is static (B-theory)” or “maybe the universe is a quantum loop”—bounce right off simultaneous ontological dependency.'
              ],
              more: S(15)
            },
            {
              h: '6 · Ontological Arguments (Session 20)',
              sub: 'Anselm, Kurt Gödel, and Alvin Plantinga: can God be proved from pure logic alone?',
              p: [
                'Session 20 compares Ibn Sīnā’s existential proof (which starts from actual existence in front of us) with Western ontological arguments (Anselm, Gödel’s modal logic, Plantinga’s “maximally great being”) that try to deduce God from the concept of perfection alone.'
              ],
              more: S(20)
            },
            {
              h: '7 · Attributes, Change & Limits of Reason (Session 21)',
              sub: 'Refuting divine simplicity so the Necessary Being is the living God of the Qurʾān',
              p: [
                'The Finale: Hijab defends a God with real, distinct attributes (knowledge, will, speech, mercy) against Neoplatonic and Thomistic “absolute divine simplicity.” Having distinct perfections does not turn Allah into a needy composite machine made of separable parts.'
              ],
              more: S(21)
            }
          ]
        },
        cards: [
          {
            h: 'Aim 1 · Prove God Exists Without Walking Into Traps',
            short: 'Start from the undeniable fact of existence, split things into dependent vs. self-sufficient, and show dependent borrowers always need an Owner.',
            p: [
              'The Debate Strategy: Most apologists use the Kalām cosmological argument (“whatever begins to exist has a cause”). The problem is that a well-read atheist immediately drags you into three side-wars: Does causation really exist (David Hume)? Does time actually flow (A-theory vs. Einstein’s B-theory)? Is an infinite past impossible (Hilbert’s Hotel)?',
              'The Dependency Pivot: Hijab rebuilds Ibn Sīnā’s Proof of the Truthful (Burhān al-Ṣiddīqīn) so that NONE of those three fights are required. Even if the universe were infinitely old, an infinite chain of borrowers still has zero wealth of its own.'
            ],
            more: S(1)
          },
          {
            h: 'Aim 2 · Prove There Is Only One Necessary Being',
            short: 'Two self-sufficient beings would have to differ by some feature—and any distinguishing feature would be contingent, making both dependent.',
            p: [
              'The “Moustache” Intuition: Imagine two identical Necessary Beings, God A and God B. For them to be two instead of one, A must have something B lacks (say, a feature X). Why does A have X while B does not? Either X could have been otherwise (so it is contingent, meaning A depends on an outside reason for having X), or both collapse into the exact same being.',
              'Beyond Mere Deism: Once you prove there is a unique Necessary Being, polytheism and the Trinity fail the exact same test of self-sufficiency.'
            ],
            more: S(11)
          },
          {
            h: 'Aim 3 · Prove a Living God With Real Attributes',
            short: 'Unlike Ibn Sīnā and Aquinas’s bare “pure existence”, having distinct attributes does not make Allah dependent or composite.',
            p: [
              'The Trap of Extreme Simplicity: Many classical philosophers said God cannot have distinct attributes like knowledge, will, and speech because “parts imply dependence.” Ibn Taymiyyah exposed the result: a God stripped of real attributes is an inert, unknowable abstraction.',
              'Hijab’s Defense: Composition that causes dependency is physical assembly—things built out of bricks that could fall apart. Essential divine attributes that belong eternally to one indivisible Essence cannot be detached or reassembled, so they imply zero dependency.'
            ],
            more: S(21)
          },
          {
            h: 'How Beginners Should Study This Course',
            short: 'Pictures first, vocabulary second, argument third, thinkers fourth—always checked against the Atharī creed.',
            p: [
              'Step-by-Step Path: First learn the 14 core terms in the Glossary (each explained with everyday examples). Next read “How Atharīs use rational proofs” so you know the creedal guardrails before diving into philosophy. Then walk through Part 2 (the Argument) and Part 3 (the Thinkers).',
              'Watch Out for the Playlist Order: On YouTube, Sapience Institute uploaded Session 21 at the top and Session 1 at the bottom. Every citation in Burhān uses the real Session number (1 to 21), and each card links directly to the right video.'
            ],
            more: { credit: 'Mohammed Hijab, “Inside My PhD Thesis” (playlist guide)', link: PL }
          }
        ],
        sum: 'Existence exists → everything is contingent or necessary → a set of dependents (even infinite) needs a Necessary Being outside it → only one Necessary Being can exist → with real attributes, guarded by Atharī creed.',
        credit: 'Mohammed Hijab, “Inside My PhD Thesis” (Sapience Institute, 21 sessions)',
        link: PL
      }
    });

    setCard('atheism/proving-god/1-start/glossary', {
      title: 'Glossary: the 14 words you need',
      k: '14 terms · beginner friendly',
      blurb: 'Every key term in plain English, with an everyday picture and why it matters when debating atheists.',
      article: {
        type: 'explainer',
        intro: 'Philosophy sounds intimidating only when technical words are left untranslated. Every debate about God’s existence turns on 14 simple concepts. Before you read any formal argument, master the three realms of existence below—and tap any card for its everyday analogy and debate payoff.',
        visual: {
          kind: 'taxonomy',
          items: [
            {
              tag: 'Realm 1 · Self-Sufficient',
              tone: 't-ok',
              h: 'Necessary (Wājib al-Wujūd)',
              p: 'Cannot fail to exist. Its existence comes from within its own nature, never borrowed from outside.',
              ex: 'Analogy: The sole billionaire who actually owns the £5 instead of borrowing it. In reality: Allah alone (al-Ghanī, the Self-Sufficient).'
            },
            {
              tag: 'Realm 2 · Dependent',
              tone: 't-gold',
              h: 'Contingent (Mumkin)',
              p: 'Could exist or not exist; could have been different; relies on something else to hold it in reality.',
              ex: 'Analogy: A cup on a table, a human needing parents and oxygen, or a borrowed £5 note. Everything in our universe sits here.'
            },
            {
              tag: 'Realm 3 · Contradictory',
              tone: 't-warn',
              h: 'Impossible (Mumtaniʿ)',
              p: 'Cannot exist under any circumstances because its very definition contradicts itself.',
              ex: 'Analogy: A square circle, a married bachelor, or a stone so heavy an all-powerful Being cannot lift it. Not a real “thing” at all.'
            }
          ]
        },
        cards: [
          {
            h: '1 · Contingent (Mumkin / ممكن)',
            short: 'Something that does not carry its own reason to exist—it borrows existence from outside.',
            p: [
              'Plain English: A thing is contingent if it could either exist or not exist, or could have been different from how it is.',
              'Everyday Analogy: Think of a wooden chair. Wood does not automatically turn into a chair; a carpenter shaped it, screws hold it together, and a fire could destroy it. You can easily imagine that chair never being built.',
              'Why It Matters in Debates: Ibn Sīnā lists several telltale marks of contingency: having a beginning, being destructible, having separable parts, or being changeable. You do not need all of them—even ONE mark proves a thing is contingent and needs an outside explanation.'
            ],
            more: S(2)
          },
          {
            h: '2 · Necessary Existent (Wājib al-Wujūd / واجب الوجود)',
            short: 'A being whose non-existence is impossible—it exists purely by its own nature without borrowing from anything.',
            p: [
              'Plain English: The exact opposite of impossible. An impossible thing must NOT exist; a necessary thing MUST exist and cannot depend on anything else.',
              'Everyday Analogy: Imagine a chain of people passing buckets of water to put out a fire. Every person only passes water because the person behind them handed them a bucket. For any water to arrive at all, there must be a natural spring at the start that produces water without being handed a bucket.',
              'Why It Matters in Debates: The entire Proof of the Truthful aims to establish that at least one Necessary Existent must exist—and then later sessions prove this Necessary Existent is one, eternal, and matches the attributes of Allah.'
            ],
            more: S(1)
          },
          {
            h: '3 · Impossible (Mumtaniʿ / ممتنع)',
            short: 'Something logically contradictory that can never enter reality under any condition.',
            p: [
              'Plain English: Something whose description cancels itself out, so nothing—not even infinite time—can bring it into existence.',
              'Everyday Analogy: Draw a triangle with four straight sides, or look for a married bachelor. Words can be strung together, but they describe nothing possible.',
              'Why It Matters in Debates: Atheists often ask “Can God create a rock too heavy for Him to lift?” That is a mumtaniʿ (a self-contradiction: an omnipotent being who lacks power). Not being able to create nonsense is not a limit on power—nonsense is simply nothing.'
            ],
            more: S(2)
          },
          {
            h: '4 · Contingent in Itself, Necessary Through Another',
            short: 'Mumkin li-dhātihi, wājib li-ghayrihi: fixed by an outside cause, yet still totally dependent.',
            p: [
              'Plain English: Something that cannot exist on its own (contingent in itself), yet MUST exist once its external cause acts (necessary through another).',
              'Everyday Analogy: Flip a light switch in a wired room. On its own, the bulb has zero power to glow (contingent in itself). Once electricity hits the filament, the bulb necessarily lights up (necessary through another)—but it is still 100% dependent on the power grid.',
              'Why It Matters in Debates: Determinist atheists (like Sam Harris or Alex O’Connor in certain moods) say: “Physical laws force everything to happen, so nothing could have been otherwise—nothing is contingent!” This distinction destroys that objection: being forced by an outside chain IS what dependency means.'
            ],
            more: S(2)
          },
          {
            h: '5 · Dependency / Ontological Neediness (Iftiqār / افتقار)',
            short: 'Being an existential beggar that cannot pay its own rent in reality.',
            p: [
              'Plain English: Lacking self-sufficiency. Anything that relies on conditions, parts, causes, or space to remain real is in a state of iftiqār.',
              'Everyday Analogy: If you live in a rented apartment, you might pay rent today, but you still depend on the landlord, the building, and the city water supply. Even if you somehow rented forever, you would still be a renter, never the owner.',
              'Why It Matters in Debates: This is the exact Qurʾānic vocabulary in Sūrah Fāṭir (35:15): people are al-fuqarāʾ (the utterly needy), while Allah alone is al-Ghanī (the Free of All Need).'
            ],
            more: { src: ['Qurʾān 35:15'], credit: S(1).credit, link: S(1).link }
          },
          {
            h: '6 · Grounding',
            short: 'A non-causal “in-virtue-of” dependence where one reality holds up another right now.',
            p: [
              'Plain English: Not everything depends on a cause that happened earlier in time. Grounding is vertical dependence happening right now: X exists or has a property “in virtue of” Y.',
              'Everyday Analogy: A smile exists in virtue of a face curving; a chess game exists in virtue of pieces moving under rules; a cup stays off the floor in virtue of the table underneath it right now.',
              'Why It Matters in Debates: Analytic philosophers identify four rules of grounding: asymmetry (the cup rests on the table, not vice versa), irreflexivity (nothing grounds itself), transitivity (if A grounds B and B grounds C, A grounds C), and well-foundedness (no bottomless pit of grounding). This turns Ibn Sīnā’s proof into cutting-edge 21st-century metaphysics.'
            ],
            more: S(8)
          },
          {
            h: '7 · Cause vs. Simultaneous Dependence',
            short: 'A cause can precede its effect in time, whereas dependence can operate at the exact same instant.',
            p: [
              'Plain English: “All caused things are contingent, but not every contingent thing needs a prior-in-time cause.” Dependence works horizontally across time OR vertically in the present moment.',
              'Everyday Analogy: Ibn Sīnā’s famous ring-and-finger example (al-Ishārāt): put a ring on your finger and move your hand. The ring moves at the exact same instant your finger moves—yet the finger’s motion explains the ring’s motion, never the other way around.',
              'Why It Matters in Debates: David Hume’s famous attack on causation (“we only see billiard ball A followed by B, never a hidden force”) only targets events following one another in time. Simultaneous dependence does not rely on Humean time-sequences at all.'
            ],
            more: S(1)
          },
          {
            h: '8 · Principle of Sufficient Reason (PSR)',
            short: 'Every contingent fact has an explanation or reason why it is so rather than otherwise.',
            p: [
              'Plain English: Associated with Gottfried Leibniz and modern philosopher Alexander Pruss: things do not just pop into existence or stay suspended in reality for literally zero reason.',
              'Everyday Analogy: If you walk into your kitchen and find a bowling ball sitting in the middle of the table, “there is no reason it’s there—not even an unknown one” is not an explanation; it is giving up on thinking. Science itself runs on searching for explanations.',
              'Why It Matters in Debates: Notice the smart distinction between strong PSR (“everything has an explanation”) and modest PSR (“every contingent fact has an explanation”). God is necessary, so His explanation is His own self-sufficient nature; only contingent things need an outside explanation.'
            ],
            more: S(12)
          },
          {
            h: '9 · Brute Fact',
            short: 'Claiming something just exists with zero explanation whatsoever—not even in principle.',
            p: [
              'Plain English: In the famous 1948 BBC debate with Frederick Copleston, Bertrand Russell famously said: “I should say that the universe is just there, and that’s all.” That is calling the universe a “brute fact.”',
              'Everyday Analogy: Explaining every single link in a chain, then shrugging when asked what holds the whole chain up in mid-air: “Nothing! The chain as a whole just floats for no reason.”',
              'Why It Matters in Debates: Calling the universe a brute fact is special pleading and intellectual surrender. If every part inside the room needs an explanation, declaring the whole room “unexplained by magic” breaks the very rational inquiry science depends on.'
            ],
            more: S(2)
          },
          {
            h: '10 · Infinite Regress',
            short: 'An endless backward chain where A relies on B, B relies on C, forever with no starting owner.',
            p: [
              'Plain English: Punting the explanation back one step after another to infinity so you never reach an ultimate foundation.',
              'Everyday Analogy: Suppose you ask to borrow £5 from your friend. He says, “Wait, I’ll borrow it from my brother,” who says, “I’ll borrow it from my cousin,” forever in an infinite line of empty pockets. Do you EVER receive £5? No—because zero multiplied by infinity is still zero.',
              'Why It Matters in Debates: Even if an atheist insists the past goes back infinitely, an infinite train of unpowered carriages without an engine never starts moving.'
            ],
            more: S(1)
          },
          {
            h: '11 · Fallacy of Composition',
            short: 'Wrongly assuming a whole must share a property of its parts—and why Ibn Sīnā does NOT commit it.',
            p: [
              'Plain English: Every brick is light, so the brick wall is light—false! That is the fallacy of composition. Russell accused Copleston’s contingency argument of this error.',
              'Everyday Analogy: Every sheep in a flock has a mother, so the flock as a whole has a mother—false! Wait: now ask, every brick in a wall is made of plastic; is the wall made of plastic? YES. Some properties DO transfer from parts to the whole—especially dependency!',
              'Why It Matters in Debates: A set only exists in virtue of its members. If every member of a set is dependent (“needs another”), the set cannot suddenly become self-sufficient. A bag of 100 needy puppies—or infinitely many—still needs someone outside the bag to feed them.'
            ],
            more: S(15)
          },
          {
            h: '12 · Essence (Dhāt / Māhiyya) vs. Existence (Wujūd)',
            short: 'What a thing is vs. the fact that it actually exists—and why knowing “what” never guarantees “that”.',
            p: [
              'Plain English: Essence answers “What is it?” (e.g., a horse with a horn). Existence answers “Is there actually one in the real world?”',
              'Everyday Analogy: You can describe a golden mountain or a unicorn in crystal-clear detail (its essence), yet still find zero unicorns in the world (no existence). Because “being a unicorn” does not automatically switch on “existing,” something outside it would have to give it existence.',
              'Why It Matters in Debates: Only in a Necessary Being are essence and existence inseparable: existing belongs to what He is, not as a gift borrowed from elsewhere.'
            ],
            more: S(1)
          },
          {
            h: '13 · Kalām (كلام)',
            short: 'A single word with two very different historical meanings—do not confuse them!',
            p: [
              'Plain English: (1) In broad Islamic philosophy and modern apologetics (used by al-Fārābī, Ibn Khaldūn, and Hijab), kalām means rational defense of creed—especially the “Kalām Cosmological Argument” popularized by William Lane Craig from al-Ghazālī. (2) For the Salaf (early righteous generations), al-kalām specifically meant the innovated speculative theology of the Jahmiyya and Muʿtazila.',
              'Why It Matters: When early Imams like al-Shāfiʿī and Aḥmad ibn Ḥanbal condemned kalām (Dhamm al-Kalām), they condemned building creed on speculative Greek atomism (“bodies and accidents”) that led theologians to deny Allah’s attributes—NOT using clear Qurʾānic reason to answer atheists.'
            ],
            more: S(2)
          },
          {
            h: '14 · Fiṭra (فطرة)',
            short: 'The innate spiritual compass built into human nature that recognizes the Creator before formal logic.',
            p: [
              'Plain English: Just as newborns naturally seek nourishment and humans naturally trust their basic senses, Allah created human beings with an innate orientation toward recognizing Him.',
              'Everyday Analogy: You do not need a university degree in optics to recognize your mother’s face, though an optician can explain how light hits your retina. Rational proofs are like glasses: they clear away fog and answer philosophical doubts, while fiṭra is the healthy eye underneath.',
              'Why It Matters in Debates: In Atharī theology (Qurʾān 30:30; 14:10; Bukhārī 1385), arguments do not invent faith out of thin air—they awaken the fiṭra and dismantle the intellectual excuses people build against it.'
            ],
            more: { src: ['Qurʾān 30:30; 14:10', 'Ṣaḥīḥ al-Bukhārī 1385'], credit: S(5).credit, link: S(5).link }
          }
        ],
        sum: 'Every being is either Impossible (contradictory), Contingent (a borrower of existence), or Necessary (Self-Sufficient Owner). Everything around us is a borrower—and an infinite room of borrowers still needs an Owner.',
        credit: 'Mohammed Hijab, “Inside My PhD Thesis” (Sessions 1, 2, 5, 8, 12, 13)',
        link: PL
      }
    });

    setCard('atheism/proving-god/1-start/athari-method', {
      title: 'How Atharīs use rational proofs for God',
      k: 'Atharī method · Sessions 5–8',
      blurb: 'Why fiṭra and Qurʾānic signs come first, what the Salaf rejected, and why proving God must never strip away His attributes.',
      article: {
        type: 'explainer',
        intro: 'Mohammed Hijab’s course uses philosophical tools—especially Ibn Sīnā’s contingency framework—to debate modern atheists on their own turf. Yet the creed defended across the series is Atharī (the creed of the early Salaf and Ibn Taymiyyah). These five pillars show exactly how an Atharī uses rational proofs without falling into the traps of Greek philosophy or speculative kalām.',
        visual: {
          kind: 'pillars',
          roof: 'The Atharī Foundation for Rational Proofs',
          items: [
            {
              h: 'Fiṭra First',
              ar: 'فطرة الله',
              sub: 'Innate recognition comes before philosophy (Q 30:30)',
              p: [
                'Scriptural Root: “So direct your face toward the religion, inclining to truth—[adhere to] the fiṭrah of Allah upon which He has created all people” (Qurʾān 30:30), and the Prophetic ḥadīth: “Every child is born upon the fiṭrah” (Bukhārī 1385).',
                'Role of Logic: The messengers asked, “Can there be doubt about Allah, Creator of the heavens and the earth?” (Qurʾān 14:10). Rational proofs do not create knowledge of Allah from zero; they remind the heart and clear away philosophical fog.'
              ],
              more: {
                quotes: [
                  Q('30:30', 'فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا ۚ لَا تَبْدِيلَ لِخَلْقِ اللَّهِ', 'The natural disposition (fiṭrah) of Allah upon which He has created all people. There is no change in the creation of Allah.'),
                  Q('14:10', 'قَالَتْ رُسُلُهُمْ أَفِي اللَّهِ شَكٌّ فَاطِرِ السَّمَاوَاتِ وَالْأَرْضِ', 'Their messengers said: Can there be doubt about Allah, Creator of the heavens and the earth?')
                ],
                src: ['Qurʾān 30:30; 14:10', 'Ṣaḥīḥ al-Bukhārī 1385', 'Ibn Taymiyyah, Darʾ Taʿāruḍ al-ʿAql wa al-Naql']
              }
            },
            {
              h: 'Qurʾānic Signs',
              ar: 'الآيات الكونية',
              sub: 'Clear, intuitive reasoning (Q 52:35; 35:15)',
              p: [
                'Built-In Rationality: The Qurʾān never tells people to turn off their brains. Instead, it presents crisp, inescapable logical trilemmas: “Or were they created from nothing, or were they the creators [of themselves]? Or did they create the heavens and the earth?” (52:35–36).',
                'Dependency in the Qurʾān: Sūrah Fāṭir (35:15) states the essence of contingency in seven Arabic words: mankind are al-fuqarāʾ (needy/dependent), and Allah is al-Ghanī (the Self-Sufficient).'
              ],
              more: {
                quotes: [
                  Q('52:35–36', 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ ۚ بَل لَّا يُوقِنُونَ', 'Or were they created from nothing, or were they the creators [of themselves]? Or did they create the heavens and the earth? Rather, they are not certain.'),
                  Q('35:15', 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ', 'O mankind, you are those in need of Allah, while Allah is the Free of Need, the Praiseworthy.')
                ],
                src: ['Qurʾān 52:35–36; 35:15; 19:9']
              }
            },
            {
              h: 'Harmony of ʿAql & Naql',
              ar: 'درء تعارض العقل والنقل',
              sub: 'Sound reason never clashes with authentic text',
              p: [
                'Ibn Taymiyyah’s Masterwork: In his monumental Darʾ Taʿāruḍ al-ʿAql wa al-Naql (Refuting the Alleged Conflict Between Reason and Revelation), Ibn Taymiyyah dismantled Fakhr al-Dīn al-Rāzī’s rule that “reason takes priority over scripture whenever they collide.”',
                'Why Collision Is Impossible: Both sound reason and authentic revelation come from the same Creator. Whenever someone thinks they clash, either the narration is inauthentic, its meaning was misunderstood, or the “rational proof” is actually speculative guesswork masquerading as logic.'
              ],
              more: { src: ['Ibn Taymiyyah, Darʾ Taʿāruḍ al-ʿAql wa al-Naql', 'Session 5 & Session 8'] }
            },
            {
              h: 'No Bodies-and-Accidents Kalām',
              ar: 'ذم الكلام المبتدع',
              sub: 'Rejecting the speculative method that backfired on creed',
              p: [
                'What the Salaf Condemned: Imams al-Shāfiʿī, Aḥmad ibn Ḥanbal, and al-Harawī (in Dhamm al-Kalām) did NOT condemn answering doubts with clear reasoning. They condemned the Jahmī and Muʿtazilī method of proving God through “indivisible atoms and changing accidents” (ḥudūth al-ajsām).',
                'Why It Backfired: That premise said “whatever has changing acts or qualities is a body, and bodies are created”—which forced its followers to deny Allah’s real attributes, speech, and actions.'
              ],
              more: { src: ['al-Harawī, Dhamm al-Kalām', 'Ibn Taymiyyah, Majmūʿ al-Fatāwā'] }
            },
            {
              h: 'Attributes Without Kayfiyyah',
              ar: 'إثبات الصفات بلا تكييف',
              sub: 'Affirming real names & attributes without likeness',
              p: [
                'The Living God vs. Bare Abstraction: A proof of God that ends with a silent, lifeless “Necessary Existent” (like Ibn Sīnā’s) proves the wrong god. Ibn Taymiyyah warned that stripping Allah of attributes in the name of “absolute simplicity” leaves an empty concept closer to non-existence.',
                'The Qurʾānic Balance: “There is nothing like unto Him, and He is the Hearing, the Seeing” (42:11). Real attributes, real perfection, zero resemblance to creation, and no asking “how” (bi-lā kayf).'
              ],
              more: {
                quotes: [Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.')],
                src: ['Qurʾān 42:11', 'Ibn Taymiyyah, al-Tadmuriyya', 'Sessions 5, 7, 21']
              }
            }
          ]
        },
        cards: [
          {
            h: '1 · Proving God Must Never Undo God',
            short: 'Hijab’s golden rule matches Ibn Taymiyyah: an argument that gives you a Creator by stripping Him of will and attributes fails its purpose.',
            p: [
              'The Philosophical Trap: Throughout history, Muslim philosophers (like Ibn Sīnā) and strict mutakallimūn tried to safeguard God’s transcendence (tanzīh) by adopting Greek “absolute divine simplicity”—claiming God has no distinct attributes, no voluntary actions in time, and no real speech.',
              'Ibn Taymiyyah’s Diagnosis (Session 5 & 7): A God with no knowledge of particulars, no will, no hearing, and no love is functionally indistinguishable from an inert mathematical law or pantheistic nature. Reason must serve as a doorway to the living Lord of revelation, never a bulldozer over His Names.'
            ],
            more: S(5)
          },
          {
            h: '2 · Names (Asmāʾ) vs. Attributes (Ṣifāt): “The Healer” Analogy',
            short: 'Session 7 (with Sheikh ʿAbdullāh al-Judayʿī): divine names are not empty labels—they point to real ontological attributes.',
            p: [
              'The Classical Question (Hal al-ism huwa al-musammā?): Is a Name of God identical to God Himself, or distinct from Him? Analytic philosophers of language ask the same question about naming and reference.',
              'Beginner Picture (Session 7): Imagine calling someone “The Healer.” Does that title point to real medical knowledge and healing skill inside that person, or is it just an empty sticker? In Islamic theology, Allah’s Names (al-ʿAlīm, al-Samīʿ, al-Raḥmān) refer to His single Essence while truthfully describing His real, eternal attributes (Knowledge, Hearing, Mercy).'
            ],
            more: S(7)
          },
          {
            h: '3 · Handling Innovated Terms (al-Tadmuriyya Rule)',
            short: 'With words absent from revelation (jism, ḥayyiz, ḥulūl al-ḥawādith), never accept or reject blindly—ask what is meant.',
            p: [
              'Why Traps Happen in Debates: Speculative theologians love ambiguous words not found in the Qurʾān or Sunnah—like “body” (jism), “direction” (jihah), or “occurrence of events” (ḥulūl al-ḥawādith)—then force you into a yes-or-no trap.',
              'Ibn Taymiyyah’s Rule (al-Tadmuriyya): Ask for clarification (istifṣāl). Whatever true meaning they point to that matches revelation (like Allah’s perfection, life, and acting when He wills), affirm it in Qurʾānic terms. Whatever false meaning implies deficiency or created likeness, reject it.'
            ],
            more: { src: ['Ibn Taymiyyah, al-Risālah al-Tadmuriyya', 'Session 5'] }
          },
          {
            h: '4 · Threefold Tawḥīd & Why Philosophy Only Reaches Part of It',
            short: 'Rational proofs establish Rubūbiyyah (Lordship); revelation commands Ulūhiyyah (Worship) and teaches Asmāʾ wa Ṣifāt.',
            p: [
              'What Reason Proves: Contingency arguments brilliantly establish Tawḥīd al-Rubūbiyyah—that there is one self-sufficient Creator and Sustainer of every dependent thing.',
              'What Revelation Completes: Even Pharaoh and pagan Quraysh often conceded an ultimate Creator; the battle of the Prophets was Tawḥīd al-Ulūhiyyah (worshipping Allah alone) and knowing Him through His Names and Attributes (al-Asmāʾ wa al-Ṣifāt).'
            ],
            more: S(5)
          },
          {
            h: '5 · Where Hijab and Classical Atharīs Nuance Each Other',
            short: 'Hijab uses Ibn Sīnā’s logical engine as a tactical bridge for modern skeptics while endorsing Ibn Taymiyyah’s theology.',
            p: [
              'Nuance on Dhamm al-Kalām: Hijab reads some early Salaf censures of kalām as directed primarily at specific deviated sects (Jahmiyya, Muʿtazila), while classical Atharīs emphasize that the speculative atoms-and-accidents method itself is flawed in creed.',
              'Shared Conclusion: Both agree completely on the bottom line—sound reasoning from creation’s neediness (iftiqār) and origination (ḥudūth) is Qurʾānic and valid, whereas Ibn Sīnā’s emanationism and denial of divine attributes must be rejected.'
            ],
            more: S(8)
          }
        ],
        sum: 'Fiṭra first, then the Qurʾān’s own rational signs; sound reason never contradicts authentic text; reject speculative atoms-and-accidents kalām; affirm all Names and Attributes without likeness or asking how.',
        credit: 'Burhān · Atharī synthesis of Mohammed Hijab, “Inside My PhD Thesis” (Sessions 5–8)',
        link: PL
      }
    });

    /* =====================================================================
       2 · THE ARGUMENT
       ===================================================================== */

    setCard('atheism/proving-god/2-argument/proof-of-the-truthful', {
      title: 'Ibn Sīnā’s “Proof of the Truthful”, step by step',
      k: 'Flagship playbook · Burhān al-Ṣiddīqīn · Sessions 1–2',
      blurb: 'From “something exists” to a Necessary Being—skipping Hume, time theories, and infinite regress traps.',
      article: {
        claim: 'There is no proof that God exists; at best there is an endless chain of physical causes or an unexplained universe.',
        tree: N(
          S(1),
          'There is no way to prove God exists. Everything in reality just has natural causes, or the chain goes back forever.',
          'You don’t need a beginning in time, a theory of causation, or a ban on infinite pasts to prove God. Start from one undeniable fact—something exists. Whatever exists is either dependent (a borrower of existence) or self-sufficient (necessary). Put every dependent thing—even infinitely many—into one group: an infinite room of empty-pocketed borrowers never creates a single £5 note. Therefore a Self-Sufficient Necessary Being must exist outside the dependent set.',
          'The Proof of the Truthful — From Everyday Picture to Ironclad Logic',
          [
            '1 · The Beginner Picture (Borrowed £5 & Cup on a Table): Look at a cup sitting on a table. Remove the table and it crashes; trace the clay, factory, and atoms and none of them exist by their own power. Every thing around you is a borrower of existence. If Person A tries to borrow £5 from B, B from C, forever—and nobody in the chain actually owns £5—nobody ever gets paid. Reality needs an Owner, not just borrowers.',
            '2 · Indubitable Starting Point (Stronger Than Descartes): Ibn Sīnā begins with “There is no doubt that existence exists” (al-mawjūd). Even if you doubt everything, your doubt itself exists. Notice it doesn’t even assume a stable “I” the way Descartes’ “I think, therefore I am” did.',
            '3 · Exhaustive Dichotomy (Zero Third Option): Everything that exists either depends on something outside itself to exist (contingent / mumkin) OR exists purely by its own nature with zero dependence (necessary / wājib al-wujūd). There is no middle category.',
            '4 · Simultaneous Dependence (Avicenna’s Ring & Finger): In al-Ishārāt wa al-Tanbīhāt, Ibn Sīnā asks you to picture a ring on your moving finger. The ring moves at the exact same instant as the finger—not after it—yet the finger explains the ring’s movement. Dependence does not require time or beginnings.',
            '5 · The Set of All Contingents Needs an Outside Giver: Gather every dependent thing (past, present, finite, or infinite) into one set. Because a set depends on its members (“if the part is gone, the whole is gone”), a set composed exclusively of borrowers cannot suddenly become self-funding. What explains the set cannot be inside the set (or it would already be one of the borrowers) and cannot be another contingent thing outside (the set already holds them all). So it is Necessary.',
            '6 · Qurʾānic Yardstick of Certainty: “By the Lord of the heaven and the earth, it is surely the truth, just as you speak” (Qurʾān 51:23)—grounding proof in an undeniable fact you cannot escape even while denying it.'
          ],
          ['Ibn Sīnā, al-Ishārāt wa al-Tanbīhāt (Namat 4)', 'Qurʾān 51:23; 52:35; 35:15'],
          [
            /* Branch 1: Infinite Regress */
            N(
              S(1),
              'What if the chain of causes goes back infinitely? Then you never need a first cause!',
              'Even an infinite chain of borrowers still has zero wealth. Put an infinite train of unpowered carriages on an endless track—without a locomotive engine, the carriages never move. Even the leading atheist philosopher of religion, Graham Oppy, conceded this point to Joshua Rasmussen: an infinite series of dependent things still needs a self-sufficient foundation, or nothing would exist at all.',
              'Infinite Regress Doesn’t Cure Dependency',
              [
                'The Train Analogy: Adding more unpowered boxcars—ten, a billion, or an infinite line—never produces motion. Only an engine with its own power can move the train. Quantity does not turn poverty into wealth.',
                'Rasmussen vs. Oppy: Analytic philosopher Joshua Rasmussen pressed atheist philosopher Graham Oppy on whether an infinite past could explain why anything exists rather than nothing. Oppy acknowledged: “I accept that’s right”—an infinite regress of dependent things cannot explain its own existence.',
                'Hijab’s Strategic Advantage: Traditional Kalām arguments must spend hours proving an actual infinite past is impossible. Ibn Sīnā’s dependency argument “circumnavigates” the whole debate: grant the atheist an infinite timeline for free, and every moment on that timeline is still an existential beggar.'
              ],
              ['Joshua Rasmussen, How Reason Can Lead to God', 'Rasmussen–Oppy dialogue (cited in Session 1)'],
              [],
              {
                optWho: 'Atheist counter 1',
                optLabel: 'The chain is infinite, so it never needs a first member.',
                shots: [{ src: 'shots/pg-train.svg', cap: 'Endless carriages without an engine never move: quantity does not cure dependency.' }],
                facts: [
                  ['Core Fallacy', 'Confusing “infinite length” with “self-sufficiency”'],
                  ['Analogy', 'Infinite line of borrowers with £0 each'],
                  ['Academic Concession', 'Graham Oppy to Joshua Rasmussen: infinite dependents still need a foundation']
                ]
              }
            ),
            /* Branch 2: Determinism */
            N(
              S(2),
              'I’m a determinist: given the laws of physics, nothing could have been otherwise—so the pen isn’t contingent!',
              'Being forced to exist by outside laws is the exact definition of dependency! Classical Islamic philosophy distinguished two ways a thing can be “necessary”: necessary in itself (wājib bi-dhātihi) vs. necessary through another (wājib bi-ghayrihi). A deterministic pen is still contingent in itself (mumkin li-dhātihi) because its necessity is borrowed from the outside chain.',
              'Determinism Concedes External Dependency',
              [
                'Light-Switch Picture: Once you flip a wired switch, the bulb MUST light up—it could not do otherwise given the circuit. Does that make the bulb self-sufficient like God? Obviously not! Its “must” comes from the power plant.',
                'The Classical Distinction: Ibn Sīnā, al-Ghazālī, Ibn Rushd, and Ibn Taymiyyah all used this razor-sharp distinction (mumkin li-dhātihi vs. wājib li-ghayrihi). Many modern atheist debaters—like Sam Harris or Alex O’Connor when invoking determinism—completely miss it.',
                'Flip the Move: If the determinist says the pen is fixed by prior physics, and prior physics by the Big Bang, they have just traced the dependency chain for you. Ask them what fixes the whole deterministic chain itself!'
              ],
              ['Ibn Sīnā, al-Ishārāt wa al-Tanbīhāt', 'Mohammed Hijab, Session 2'],
              [],
              {
                optWho: 'Atheist counter 2',
                optLabel: 'I’m a determinist: nothing could be otherwise, so nothing is contingent.',
                facts: [
                  ['Arabic Distinction', 'Mumkin li-dhātihi (contingent in itself) vs. wājib li-ghayrihi (fixed by another)'],
                  ['Who Used It', 'Ibn Sīnā, al-Ghazālī, Ibn Rushd, Ibn Taymiyyah'],
                  ['Debate Payoff', 'Determinism proves external control—the exact opposite of self-sufficiency']
                ]
              }
            ),
            /* Branch 3: Universe is Necessary */
            N(
              S(1),
              'Fine, I accept a Necessary Existent—but it’s just the physical universe (or quantum field) itself!',
              'Even Alex O’Connor conceded in his Oxford debate with Hijab that “necessary existence” is real, before trying to identify it with the universe. Why does that fail? Because the universe is composed of separable, changeable parts—quarks, atoms, galaxies, shifting energy states. Whatever is assembled from parts depends on its parts, so it cannot be the Necessary Being.',
              'Why the Physical Universe Cannot Be the Necessary Being',
              [
                'The Oxford Debate Moment: Hijab asked Alex O’Connor directly: “Do you believe in necessary existence?” O’Connor replied: “Yes.” Once an atheist admits a Necessary Existent exists, the debate shifts from “Does a Necessary Being exist?” to “What can it be?”',
                'Ibn Sīnā’s Second Step (Part-Dependence): Any physical universe has parts that can be rearranged, divided, or removed—and anything made of parts depends on those parts (“if the part is gone, the whole is gone”). Moreover, why does the universe have this specific size, set of constants, and configuration rather than another? Arbitrary limits scream contingency.',
                'Ibn Taymiyyah’s Confirmation: Anything composite and decomposable—capable of being broken down or assembled from pieces—is needy (muftaqir) and cannot be the Self-Sufficient Lord.'
              ],
              ['Oxford debate (Hijab vs. Alex O’Connor, cited in Session 1)', 'Ibn Sīnā, al-Shifāʾ / al-Ishārāt'],
              [],
              {
                optWho: 'Atheist counter 3',
                optLabel: 'Fine: the Necessary Being is the universe itself.',
                shots: [{ src: 'shots/pg-set-of-dependents.svg', cap: 'Every part of the universe is dependent; a collection of dependent parts cannot be the Self-Sufficient Being.' }],
                facts: [
                  ['Oxford Debate', 'Alex O’Connor conceded necessary existence'],
                  ['Why Universe Fails', 'Made of parts, changeable, arbitrary constants'],
                  ['Next Step', 'Proving the Necessary Being is One & Non-Physical (Sessions 11–13)']
                ]
              }
            ),
            /* Branch 4: Descartes vs Ibn Sina */
            N(
              S(1),
              'Isn’t “there is existence” just Descartes’ “I think, therefore I am”, which Nietzsche refuted?',
              'Ibn Sīnā beat Descartes by 600 years—and avoided Descartes’ fatal flaw. Friedrich Nietzsche pointed out that “I think” already sneaks in an unproven “I” (maybe there is just a thought happening, not a permanent ego). Ibn Sīnā doesn’t assume an “I” at all: he simply starts from “there is existence” (al-mawjūd al-muṭlaq). Even doubting requires that doubting exists!',
              'Why Ibn Sīnā Survives Nietzsche’s Critique of Descartes',
              [
                'Descartes’ Weak Spot (Cogito Ergo Sum): In Beyond Good and Evil, Nietzsche criticized René Descartes (d. 1650) for jumping from “thinking is occurring” to “therefore an I/ego exists.” That jump assumes a grammatical subject.',
                'Ibn Sīnā’s Bulletproof Floor: Ibn Sīnā (d. 1037) started even lower—pure existence without presupposing an ego, an external world, or even a physical body. You cannot deny that something exists without using an existing denial.',
                'Qurʾānic Parallel: “It is the truth, just as you speak” (51:23)—even the act of speaking or questioning proves existence is already undeniable.'
              ],
              ['Friedrich Nietzsche, Beyond Good and Evil §16–17', 'Ibn Sīnā, al-Ishārāt wa al-Tanbīhāt', 'Mohammed Hijab, Session 1'],
              [],
              {
                optWho: 'Philosophy objection 4',
                optLabel: 'Nietzsche refuted Descartes’ “I think”; doesn’t that sink this too?',
                visual: {
                  kind: 'compare',
                  left: {
                    title: 'Descartes (1650) — Vulnerable',
                    items: [
                      ['Starts with “I think”', 'Assumes an unproven ego (“I”)'],
                      ['Nietzsche’s attack', '“Thinking happens” ≠ “an I exists”']
                    ]
                  },
                  right: {
                    title: 'Ibn Sīnā (1037) — Bulletproof',
                    items: [
                      ['Starts with “there is existence”', 'Zero assumption of an “I” or body'],
                      ['Survives radical doubt', 'Even a thought or doubt already exists']
                    ]
                  }
                }
              }
            ),
            /* Branch 5: Athari Critique of Ibn Sina's Creed */
            N(
              { credit: 'Burhān · Atharī creedal audit (Sessions 1, 3, 5)' },
              'Wait—if we use Ibn Sīnā’s proof, does that mean Ibn Sīnā’s theology was orthodox Islam?',
              'No! Take Ibn Sīnā’s logical skeleton and completely reject his theology. After proving a Necessary Existent, Ibn Sīnā stripped it of will, real attributes, and knowledge of individual events, and claimed the world radiates eternally alongside God like sunlight from the sun. Al-Ghazālī declared takfīr on three of those claims, and Ibn Taymiyyah warned that even Pharaoh and materialists can admit “something necessary exists”—without worshipping Allah.',
              'Use the Logical Skeleton, Reject Ibn Sīnā’s Creed',
              [
                'Where Ibn Sīnā Went Wrong: In Tahāfut al-Falāsifa, al-Ghazālī identified 20 philosophical errors in Ibn Sīnā and declared disbelief (takfīr) on three: (1) claiming the world is pre-eternal alongside God, (2) denying God’s knowledge of particulars, and (3) denying bodily resurrection. Sunnī orthodoxy (Atharī, Ashʿarī, Māturīdī) unanimously rejects his emanationist theology.',
                'Ibn Taymiyyah’s Crucial Warning (Session 5): Mere “necessary existence” is far too vague. Even Pharaoh or materialists (dahriyya) who think matter is eternal agree “something exists necessarily.” That is why the Qurʾān argues from concrete things coming into existence (ḥudūth) to a Living Creator who acts by His will.',
                'Hadith Anchor: “Allah was, and there was nothing other than Him” (Ṣaḥīḥ al-Bukhārī 3191)—refuting any eternal universe sitting beside Allah. Use Ibn Sīnā’s contingency logic to bring an atheist to the door of Necessary Existence, then bring them inside with the Qurʾān’s attributes and signs.'
              ],
              ['al-Ghazālī, Tahāfut al-Falāsifa (Conclusion)', 'Ibn Taymiyyah, Darʾ Taʿāruḍ al-ʿAql wa al-Naql', 'Ṣaḥīḥ al-Bukhārī 3191'],
              [],
              {
                optWho: 'Atharī creed check 5',
                optLabel: 'Wait—did Ibn Sīnā prove the God of Islam or a flawed philosophical god?',
                quotes: [Q('35:15', 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ', 'O mankind, you are those in need of Allah, while Allah is the Free of Need, the Praiseworthy.')],
                facts: [
                  ['Logical Skeleton', 'Sound & lethal against atheism (contingency + set of dependents)'],
                  ['Ibn Sīnā’s Errors', 'Eternal world, no divine will, no knowledge of particulars, no bodily resurrection'],
                  ['Atharī Verdict', 'Adopt the contingency logic; reject emanationism; affirm all Qurʾānic attributes']
                ]
              }
            )
          ],
          {
            visuals: [
              {
                kind: 'intuition',
                picture: {
                  k: 'Everyday Picture',
                  h: 'Borrowers vs. the Owner',
                  p: 'Imagine ten people in a circle—or an infinite line—all trying to borrow £5 from the person next to them. If nobody in the line actually owns £5, nobody ever gets paid. Every table, atom, and person in our universe is a borrower of existence; reality requires a self-sufficient Owner.'
                },
                logic: {
                  k: 'Formal Logic',
                  h: 'Exhaustive Split + Set Principle',
                  p: 'Existence undeniably exists. Anything that exists is either contingent (dependent) or necessary (independent). Gather all contingent things—finite or infinite—into one set. Because a set depends on its members, the entire set remains contingent and needs a Necessary Being outside it.'
                },
                aha: {
                  k: 'The Aha! Takeaway',
                  h: 'It Skips All 3 Atheist Traps',
                  p: 'Unlike the Kalām argument, this proof never relies on Humean causation-in-time, flowing A-theory time, or disproving an infinite past. Even an eternal universe of dependent things would still need a Sustainer holding it in existence right now—like a finger moving a ring.'
                }
              },
              {
                kind: 'syllogism',
                premises: [
                  {
                    tag: 'P1',
                    h: 'There is no doubt that existence exists.',
                    sub: 'Even doubting or denying reality requires that your doubt exists (stronger than Descartes’ cogito).',
                    deny: 'Self-refuting: you have to exist in order to deny existence.'
                  },
                  {
                    tag: 'P2',
                    h: 'Whatever exists is either contingent (dependent) or necessary (self-sufficient).',
                    sub: 'Either a thing relies on something outside itself to exist, or it does not—exhaustive dichotomy.',
                    deny: 'Logically impossible: there is no third option between “needs another” and “does not need another.”'
                  },
                  {
                    tag: 'P3',
                    h: 'If what exists is necessary, we have reached a Necessary Being; if contingent, group all contingents into one set.',
                    sub: 'A whole depends on its parts; a collection of dependent borrowers (finite or infinite) is itself dependent.',
                    deny: 'Even if the set has infinite members, infinity adds quantity, not self-sufficiency (infinite zeros = zero).'
                  },
                  {
                    tag: 'P4',
                    h: 'What explains the whole set of contingents cannot be inside the set or another contingent thing outside it.',
                    sub: 'Anything inside needs explaining too, and the set already includes every contingent thing.',
                    deny: 'Calling the whole set a “brute fact” is special pleading and abandons explanation altogether.'
                  },
                  {
                    tag: '∴',
                    con: true,
                    h: 'Therefore, a Self-Sufficient Necessary Being (Wājib al-Wujūd) exists outside all contingent reality.'
                  }
                ]
              },
              {
                kind: 'stage',
                title: 'Visual Proof Flow',
                src: 'shots/pg-proof-flow.svg',
                cap: 'Ibn Sīnā’s Proof of the Truthful mapped end to end, showing how every fork leads to a Necessary Being.'
              }
            ],
            facts: [
              ['Core Arabic Term', 'Burhān al-Ṣiddīqīn (Proof of the Truthful)'],
              ['Primary Source', 'Ibn Sīnā, al-Ishārāt wa al-Tanbīhāt'],
              ['Key Metaphor', 'Finger & ring (simultaneous dependence); £5 borrowers'],
              ['3 Traps Bypassed', 'Humean causation, A/B-theory of time, infinite past']
            ],
            quotes: [
              Q('51:23', 'فَوَرَبِّ السَّمَاءِ وَالْأَرْضِ إِنَّهُ لَحَقٌّ مِّثْلَ مَا أَنَّكُمْ تَنطِقُونَ', 'By the Lord of the heaven and the earth, it is surely the truth, just as you speak.'),
              Q('52:35', 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ', 'Or were they created from nothing, or were they the creators [of themselves]?')
            ]
          }
        ),
        sum: 'Something exists; every dependent thing—even an infinite chain—remains a borrower; therefore a Self-Sufficient Necessary Being exists outside the contingent set. Use Ibn Sīnā’s logic, not his theology.'
      }
    });

    setCard('atheism/proving-god/2-argument/dependency-vs-kalam', {
      title: 'Why argue from dependency, not from a beginning?',
      k: 'Strategy · Sessions 1–2',
      blurb: 'Standard Kalām invites three hour-long atheist detours (time, Hume, infinity). Dependency skips all three.',
      article: {
        claim: 'The strongest cosmological argument is the Kalām argument: whatever begins to exist has a cause; the universe began; so it has a cause.',
        tree: N(
          S(2),
          'Why not just stick to al-Ghazālī and William Lane Craig’s Kalām Cosmological Argument? Everyone already knows it: whatever begins to exist has a cause, the universe began to exist, therefore the universe has a cause.',
          'The Kalām argument can work, but it exposes three wide-open flanks that any informed atheist will attack for an hour each: (1) Humean skepticism about causation in time, (2) A-theory vs. B-theory of time under Einsteinian relativity, and (3) whether an actual infinite past is impossible. Hijab’s PhD pivot follows a simple rule: “Don’t fire a missile when a drone will do.” Dependency works right now, regardless of how time behaves or how old the universe is.',
          'Three Fights You Can Skip Completely',
          [
            'Beginner Picture — How Old Is the Building vs. What Holds It Up Now: Suppose you ask why a house is standing. You can argue about who laid the bricks 100 years ago (time-based Kalām), OR you can point out that right now—even if the house were infinitely old—its roof still needs the walls, and the walls need the foundation. Simultaneous dependence (like a cup held up by a table, or Ibn Sīnā’s ring moving with the finger) does not care when the building started.',
            'Exposed Flank 1 · David Hume & Causation-in-Time: Hume argued that we never actually observe a hidden “causal glue” between one event and the next—we only see constant conjunction (billiard ball A hits B, then B moves). Dependency bypasses Hume because it points to vertical, simultaneous reliance right here and now.',
            'Exposed Flank 2 · A-Theory vs. B-Theory of Time: The Kalām argument needs dynamic “flowing time” (A-theory) so the universe genuinely “comes into being.” Under Einstein’s general relativity, many physicists and philosophers hold B-theory (the “block universe,” where past, present, and future all sit equally on a 4D spacetime block). William Lane Craig had to write a 265-page book (Time and Eternity) just to defend A-theory! Dependency is completely indifferent to A-theory vs. B-theory: even a static 4D spacetime block is composed of parts and depends on something outside it.',
            'Exposed Flank 3 · Actual Infinity (Hilbert’s Hotel): Kalām must prove an actual infinite past is impossible—dragging you into Georg Cantor’s set theory and Hilbert’s Hotel. Dependency says: even if time stretched backward infinitely, every single moment in that infinite series is still contingent and needy.',
            'Note on “The” Kalām Argument: Hijab observes that Western philosophers (like Quentin Smith and Graham Oppy) often treat “the Kalām argument” as one rigid formula, whereas in Islamic history there were dozens of Kalām-style formulations.'
          ],
          ['al-Ghazālī, al-Iqtiṣād fī al-Iʿtiqād', 'William Lane Craig, The Kalām Cosmological Argument (1979); Time and Eternity', 'David Hume, An Enquiry Concerning Human Understanding'],
          [
            N(
              { credit: 'Burhān · Atharī clarification (Sessions 2, 4, 5)' },
              'Wait—isn’t the Kalām argument the authentic Islamic one?',
              'Two completely different things get lumped under the word “kalām.” Arguing from things visibly coming into existence after not existing (Qurʾān 19:9; 52:35) is completely sound—and Ibn Taymiyyah preferred it! What the Salaf condemned was the Muʿtazilī and Jahmī method of “bodies and accidents” (ḥudūth al-ajsām), whose logic forced its users to deny Allah’s attributes.',
              'Qurʾānic Origination: Yes · Speculative Atomism: No',
              [
                'The Qurʾānic Argument (Ḥudūth): Look at a newborn child, a tree, or your own life: “I had certainly created you before, while you were nothing” (Qurʾān 19:9). Things we observe clearly transition from non-existence to existence, and nothing produces itself from zero (52:35).',
                'The Speculative Kalām Proof: Early Muʿtazilīs like ʿAbd al-Jabbār built a rigid proof from indivisible atoms (jawhar fard) and changing properties (aʿrāḍ), then claimed anything with changing acts must be a created body—accidentally forcing themselves to deny Allah’s speech, mercy, and rising over the Throne.',
                'Synthesis: An Atharī can gladly pair the Qurʾān’s intuitive origination sign (52:35) with Ibn Sīnā’s airtight contingency shield (35:15) whenever an atheist hides behind B-theory physics or infinite pasts.'
              ],
              ['Qurʾān 19:9; 52:35; 35:15', 'Ibn Taymiyyah, Darʾ Taʿāruḍ al-ʿAql wa al-Naql'],
              [],
              {
                optWho: 'Atharī listener asks',
                optLabel: 'Isn’t the Kalām argument the classical Islamic proof?',
                quotes: [Q('19:9', 'وَقَدْ خَلَقْتُكَ مِن قَبْلُ وَلَمْ تَكُ شَيْئًا', 'And I had certainly created you before, while you were nothing.')]
              }
            ),
            N(
              S(2),
              'What if the atheist just copies Bertrand Russell and calls the universe a “brute fact”?',
              'Calling the universe a “brute fact” (with zero explanation) is not a philosophical insight—it is intellectual surrender and special pleading. If every single brick, star, and atom inside the universe requires an explanation for why it exists and behaves as it does, declaring the entire totality “magically unexplained” violates the Principle of Sufficient Reason (PSR) that science itself relies upon.',
              'Why “Brute Fact” Is Special Pleading, Not Science',
              [
                'The 1948 Russell–Copleston Debate: Father Frederick Copleston pressed Bertrand Russell on what explains the whole chain of contingent things. Russell famously replied: “I should say that the universe is just there, and that’s all.”',
                'Why It Collapses: Imagine a detective examining a locked room with a freshly baked cake inside. Every ingredient—flour, eggs, oven heat—demands an explanation. If the detective says, “Well, I explain each crumb, and the cake as a whole is just a brute fact!” you would fire the detective. Calling the universe a brute fact uses the Principle of Sufficient Reason inside the universe and mysteriously turns it off at the universe’s border.',
                'Modest PSR (Leibniz–Clarke): We don’t even need “everything has an external cause” (which would wrongly ask who caused God). We only need “every contingent fact has an explanation.” A Necessary Being explains itself by its own self-sufficient nature; a contingent universe cannot.'
              ],
              ['Bertrand Russell & Frederick Copleston, 1948 BBC Debate', 'Leibniz–Clarke Correspondence', 'Session 2 & Session 12'],
              [],
              {
                optWho: 'Atheist counter',
                optLabel: 'Maybe the universe has no explanation—it’s just a “brute fact.”',
                facts: [
                  ['Origin of Move', 'Bertrand Russell (1948 BBC debate with Copleston)'],
                  ['Logical Flaw', 'Special pleading: turning off explanation right at the boundary of the universe'],
                  ['Modest PSR', 'Every contingent fact has an explanation; Necessary Being explains itself']
                ]
              }
            )
          ],
          {
            visual: {
              kind: 'matrix',
              cols: ['Dimension', 'Kalām (al-Ghazālī / Craig)', 'Dependency (Hijab / Ibn Sīnā)', 'Qurʾānic Origination (Ibn Taymiyyah)'],
              rows: [
                ['Starting Observation', 'The universe began to exist in time', 'Existence exists; things around us depend on others', 'Fiṭra + things visibly coming to be after non-being (19:9; 52:35)'],
                ['Causation Model', 'Sequential cause-and-effect across time', 'Simultaneous ontological reliance (cup/table; ring/finger)', 'Direct Creator bringing created things into existence by His will'],
                ['Theory of Time Required?', 'Must defend dynamic A-theory (265 pages in Craig)', 'Completely indifferent (works on A-theory or B-theory block)', 'Affirms real divine actions in reality; rejects static emanation'],
                ['Actual Infinite Past?', 'Must prove infinite past is impossible (Hilbert’s Hotel)', 'Bypassed: infinite borrowers still have £0 of their own', 'World is created after not being (Bukhārī 3191); no eternal cosmos'],
                ['Vulnerable to Hume?', 'Yes—Hume attacks causal “glue” between sequential events', 'No—vertical dependence needs no sequential billiard balls', 'Grounded in innate certainty (fiṭra) and unmistakable signs'],
                ['Creedal Risk?', 'Low in Craig’s version; high in classical atoms/accidents kalām', 'High if adopting Ibn Sīnā’s theology; safe if using logic only', 'Zero—directly anchored in Qurʾān, Sunnah, and attributes']
              ]
            },
            facts: [
              ['Hijab’s Rule', '“Don’t fire a missile when a drone will do”'],
              ['Time Trap', 'Craig’s Time and Eternity (265 pp.) needed to rescue A-theory'],
              ['Simultaneous Analogy', 'Ring & finger (al-Ishārāt); cup & table']
            ]
          }
        ),
        sum: 'Standard Kalām forces you to fight over Humean causation, flowing time, and infinite pasts; Ibn Sīnā’s dependency framework skips all three, while Qurʾānic origination keeps your theology anchored.'
      }
    });

    /* =====================================================================
       3 · THE MUSLIM THINKERS
       ===================================================================== */

    setCard('atheism/proving-god/3-thinkers/timeline', {
      title: 'Timeline: who answered whom (1037 → 1328)',
      k: '6 thinkers · Sessions 3–5',
      blurb: 'Three centuries of Muslim giants—from Ibn Sīnā’s Proof of the Truthful to Ibn Taymiyyah’s Atharī synthesis.',
      article: {
        type: 'explainer',
        intro: 'Every major debate in Islamic philosophy of religion for three hundred years was a chain reaction set off by Ibn Sīnā. To read the sessions without getting lost in names, follow who was answering whom—and see both what each thinker got right and where the Atharī creed draws the line.',
        visuals: [
          {
            kind: 'stage',
            title: 'Who Answered Whom (1037 → 1328)',
            src: 'shots/pg-timeline.svg',
            cap: 'Three centuries of debate: Ibn Sīnā (1037) → al-Ghazālī (1111) → Ibn Rushd (1198) → al-Rāzī (1210) → al-Ṭūsī (1274) → Ibn Taymiyyah (1328).'
          },
          {
            kind: 'matrix',
            cols: ['Thinker', 'Core Move', 'View of Infinity', 'Attributes & Creed', 'Atharī Verdict'],
            rows: [
              ['Ibn Sīnā (d. 1037)', 'Proof of the Truthful (Burhān al-Ṣiddīqīn) from contingency', 'Ordered, coexisting actual infinite is impossible (Mapping Argument)', 'Emanated eternal world; no will, no particulars, no bodily resurrection', 'Adopt the dependency logic; reject his creed (unanimous takfīr by 3 Sunni schools)'],
              ['al-Ghazālī (d. 1111)', 'Refuted falāsifa in Tahāfut; championed Kalām & divine will (particularization)', 'No actual infinite can be added to (odd/even planets, Hilbert’s Hotel)', 'Ashʿarī; affirmed 7 primary attributes, figurative taʾwīl on others', 'Praised for shattering Ibn Sīnā’s heresy; critique his Kalām & taʾwīl'],
              ['Ibn Rushd (d. 1198)', 'Tahāfut al-Tahāfut: defended Aristotle & exposed flaws in al-Ghazālī’s infinity proofs', 'Past events don’t coexist, so adding to the past isn’t paradoxical', 'Aristotelian philosopher-jurist; eternal cosmos; influenced later thinkers', 'Sharper on physics/infinity than al-Ghazālī; wrong on world’s eternity'],
              ['Fakhr al-Dīn al-Rāzī (d. 1210)', 'Hylomorphism, unity proof against polytheism, loosened strict occasionalism', 'Engaged infinity deeply; combined Ashʿarī kalām with Avicennan logic', 'Ashʿarī; placed speculative reason over text when seemingly opposed', 'His unity logic is useful; his “reason-over-text” rule refuted in Darʾ Taʿāruḍ'],
              ['Naṣīr al-Dīn al-Ṭūsī (d. 1274)', 'Master commentator defending Ibn Sīnā’s al-Ishārāt against al-Rāzī', 'Defended Avicennan mapping & infinite analysis', 'Twelver Shīʿī philosopher-astronomer; Avicennan metaphysics', 'Brilliant philosophical expositor; shares Ibn Sīnā’s creedal errors'],
              ['Ibn Taymiyyah (d. 1328)', 'Refuted both falāsifa & mutakallimūn; anchored proofs in fiṭra & Qurʾān', 'Created things come to be after non-being; Allah is ever-active (ḥawādith lā fī awwal)', 'Ḥanbalī-Atharī; affirmed all Names & Attributes without likeness or taʾwīl', 'The gold standard: preserves both sound reason and prophetic creed']
            ]
          }
        ],
        cards: [
          {
            h: '1 · Ibn Sīnā (Avicenna, d. 1037 · Persia)',
            short: 'Architect of the Proof of the Truthful and medical giant—brilliant in contingency logic, heterodox in creed.',
            p: [
              'Intellectual Impact: Author of al-Ishārāt wa al-Tanbīhāt and al-Shifāʾ (alongside the Canon of Medicine). His Third Way—the contingency argument—passed straight into Latin philosophy and became Thomas Aquinas’s famous Third Way.',
              'Where He Went Astray: Influenced by Neoplatonic emanation, Ibn Sīnā taught that the universe flows eternally from God without free choice, denied God’s knowledge of individual earthly events, denied bodily resurrection, and stripped God of distinct attributes. Al-Ghazālī and the three Sunni theological schools declared those views outside Islam.'
            ],
            more: S(1)
          },
          {
            h: '2 · Abū Ḥāmid al-Ghazālī (d. 1111 · Persia)',
            short: 'Ashʿarī theologian who shattered Avicennan emanationism in Tahāfut al-Falāsifa and pioneered the Kalām argument.',
            p: [
              'Core Contribution: In The Incoherence of the Philosophers (Tahāfut al-Falāsifa), al-Ghazālī beat the philosophers on their own logical turf—using “particularization” (takhṣīṣ) to prove God has free will (why did the universe take this shape rather than an equally symmetric alternative?) and attacking eternal past time.',
              'Legacy Today: Modern analytic apologist William Lane Craig built his 1979 Kalām Cosmological Argument directly upon al-Ghazālī’s work in al-Iqtiṣād fī al-Iʿtiqād.'
            ],
            more: S(2)
          },
          {
            h: '3 · Ibn Rushd (Averroes, d. 1198 · al-Andalus)',
            short: 'Andalusian judge and Aristotelian philosopher who answered al-Ghazālī point by point in Tahāfut al-Tahāfut.',
            p: [
              'Core Move: Writing from Córdoba and Marrakesh, Ibn Rushd argued that al-Ghazālī misunderstood key parts of philosophical physics—especially by applying math paradoxes for coexisting objects to past events that no longer exist.',
              'Surprising Bridge to Ibn Taymiyyah: Modern scholarship (e.g., Jon Hoover) notes that Ibn Taymiyyah carefully read Ibn Rushd and appreciated some of his critiques of Ashʿarī kalām, even while rejecting Ibn Rushd’s belief in an eternal world.'
            ],
            more: S(3)
          },
          {
            h: '4 · Fakhr al-Dīn al-Rāzī (d. 1209/10 · Rayy)',
            short: 'Monumental Ashʿarī exegete and philosopher (Mafātīḥ al-Ghayb, Nihāyat al-ʿUqūl) who pushed rationalism to its edge.',
            p: [
              'Why Hijab Uses Him: Al-Rāzī’s hylomorphism (matter and form) and his sharp logical proofs against multiple deities are deployed later in Hijab’s PhD thesis against the Trinity.',
              'The Clash With Ibn Taymiyyah: Al-Rāzī formulated the “Universal Rule” (al-Qānūn al-Kullī): if speculative reason clashes with scripture, re-interpret scripture. Ibn Taymiyyah wrote his multi-volume Darʾ Taʿāruḍ al-ʿAql wa al-Naql directly to overturn that rule.'
            ],
            more: S(4)
          },
          {
            h: '5 · Naṣīr al-Dīn al-Ṭūsī (d. 1274 · Persia)',
            short: 'Polymath astronomer and Shīʿī defender of Ibn Sīnā who answered al-Rāzī’s commentary line by line.',
            p: [
              'His Role in the Chain: Where Fakhr al-Dīn al-Rāzī dissected and criticized Ibn Sīnā’s al-Ishārāt, Naṣīr al-Dīn al-Ṭūsī wrote the famous counter-commentary defending Ibn Sīnā’s system—keeping Avicennan metaphysics alive in the East for centuries.'
            ],
            more: S(3)
          },
          {
            h: '6 · Taqī al-Dīn Ibn Taymiyyah (d. 1328 · Damascus)',
            short: 'Ḥanbalī-Atharī hadith master and warrior-scholar who dismantled both Greek falsafa and speculative kalām.',
            p: [
              'Life vs. Ivory Tower: Unlike court philosophers or quiet professors, Ibn Taymiyyah fought the Mongols on the battlefield and wrote massive philosophical refutations from memory inside prison cells.',
              'Why Hijab Calls Him Transformative: In al-Radd ʿalā al-Manṭiqiyyīn and Darʾ Taʿāruḍ, Ibn Taymiyyah exposed the hidden flaws in Aristotelian logic and kalām atomism, championed fiṭra and Qurʾānic signs, and proved that affirming Allah’s real attributes is more rational—not less—than stripping Him down into an empty abstraction.'
            ],
            more: S(5)
          }
        ],
        sum: 'Ibn Sīnā built the dependency proof (with flawed theology); al-Ghazālī refuted his heresies; Ibn Rushd corrected al-Ghazālī on infinity; al-Rāzī and al-Ṭūsī sparred over Avicenna; and Ibn Taymiyyah restored both sound reason and Qurʾānic creed.',
        credit: 'Mohammed Hijab, “Inside My PhD Thesis” (Sessions 1–5)',
        link: PL
      }
    });

    setCard('atheism/proving-god/3-thinkers/can-infinity-exist', {
      title: 'Can an actual infinite exist? al-Ghazālī vs. Ibn Sīnā vs. Ibn Rushd',
      k: 'Infinity debate · Session 3',
      blurb: 'Hilbert’s Hotel, odd-and-even planets, Zarepour’s Mapping Argument, and why an infinite multiverse fails.',
      article: {
        claim: 'Modern math uses infinity all the time—so an infinite past or an infinite multiverse is totally possible without God.',
        tree: N(
          S(3),
          'Mathematicians work with infinite sets every day. Why couldn’t there be infinitely many past events, or an infinite multiverse of universes existing right now?',
          'Because math on a chalkboard (potential or abstract infinity) is very different from an infinite pile of real physical objects! Al-Ghazālī argued you cannot keep adding to an infinite past; Ibn Sīnā proved an even sharper rule using his Mapping Argument—you cannot have an ordered, coexisting actual infinity (like an infinite multiverse existing right now); and Ibn Rushd pointed out why past events differ from coexisting objects. Even better: the Dependency Argument beats atheism under ALL three views.',
          'Three Ways Muslim Thinkers Tackled Infinity',
          [
            'Beginner Picture — Dead Ancestors vs. Standing Houses: Imagine an endless line of ancestors where every person died before their child was born. None of them are sitting in a room together right now. Contrast that with an infinite row of real brick houses standing side by side right now! Ibn Rushd argued past events are gone like dead ancestors—so al-Ghazālī’s math paradoxes about adding to a pile only trap things that actually coexist right now.',
            'Actual vs. Potential Infinity: Potential infinity (lā mutanāhī bi-l-quwwah) means you can always add one more number (1, 2, 3…) without hitting a ceiling—no actual infinite pile exists. Actual infinity (bi-l-fiʿl) claims a completed infinite number of real things already exists all at once.',
            '1 · Al-Ghazālī’s “Adding” Proof (Hilbert’s Hotel & Planets): In Tahāfut al-Falāsifa, al-Ghazālī imagined planets turning at different speeds for an infinite past: Saturn rotates once every 30 years, Jupiter every 12. Would the total number of infinite rotations be odd or even? And if time keeps moving forward, you are adding to an already inexhaustible infinity—just like Hilbert’s Hotel, where an “infinitely full” hotel somehow still fits infinitely many new guests!',
            '2 · Ibn Sīnā’s “Removing” Proof (Mohammad Zarepour’s Mapping Argument): Instead of adding, Ibn Sīnā’s Mapping Argument (taṭbīq) takes a real, ordered, coexisting infinite chain A, and lines it up one-to-one with a shortened chain B (after removing the first 10 links). If both chains still stretch to infinity, the part equals the whole—a contradiction in real physical things! Ibn Sīnā’s two strict conditions: (a) ordered (1st, 2nd, 3rd…) and (b) coexisting simultaneously.',
            '3 · Ibn Rushd’s Rejoinder (Tahāfut al-Tahāfut): Ibn Rushd argued al-Ghazālī’s odd/even paradox misses sequential past events because past rotations no longer exist to be lined up or counted together. Hijab’s verdict: al-Ghazālī isn’t simply wrong, but relying on him alone leaves flanks open—whereas Ibn Sīnā’s Mapping Argument crushes coexisting infinities, and the Dependency Argument doesn’t even need infinity to be impossible.'
          ],
          ['al-Ghazālī, Tahāfut al-Falāsifa', 'Ibn Rushd, Tahāfut al-Tahāfut', 'Mohammad Zarepour, “Avicenna on Mathematical Infinity” / Mapping Argument'],
          [
            N(
              S(3),
              'What about an infinite multiverse—infinitely many parallel universes existing right now?',
              'An infinite multiverse walks straight into the teeth of Ibn Sīnā’s Mapping Argument! Unlike past events that vanish as time passes, an infinite multiverse claims infinitely many real universes coexist right now—satisfying BOTH of Ibn Sīnā’s conditions (ordered/countable and coexisting simultaneously). Remove ten universes and map the remaining ones one-to-one with the original set: the part equals the whole.',
              'Infinite Multiverse Fails Ibn Sīnā’s Mapping Argument',
              [
                'Coexistence Triggers the Paradox: Ibn Rushd’s escape hatch (“past events don’t exist anymore”) cannot save a multiverse whose universes all exist simultaneously right now.',
                'Dependency Still Wins Anyway: Even if someone somehow insisted on an infinite multiverse, every single universe inside it would still be contingent and dependent—just an infinite collection of £0 borrowers!'
              ],
              ['Ibn Sīnā, al-Shifāʾ / al-Najāt', 'Mohammad Zarepour on Avicenna’s Mapping Argument'],
              [],
              {
                optWho: 'Multiverse objection',
                optLabel: 'What if there is an infinite multiverse existing right now?'
              }
            ),
            N(
              S(3),
              'You say God’s knowledge is infinite, and Paradise lasts forever—aren’t those actual infinities?!',
              'Hijab faced this exact objection in his South Africa debate—and noted that al-Ghazālī’s own reply to it was weak. Ibn Sīnā’s answer is much cleaner: his prohibition applies strictly to created, countable things that are both ordered and coexisting. God’s knowledge is a single, uncreated attribute—not a pile of countable beads sitting in space—and eternal future Paradise is a potential infinity (always continuing forward, never a finished collection).',
              'Divine Knowledge & Paradise Are Not Countable Physical Piles',
              [
                'The South Africa Debate Lesson: Skeptics love asking, “If actual infinities are impossible, how can Allah know infinitely many things?” If you only repeat al-Ghazālī’s blunt ban on all infinities, you walk into a trap.',
                'Why Ibn Sīnā’s Conditions Solve It: (1) Allah’s attribute of knowledge is uncreated and indivisible—it is not made of finite numbered parts stacked side by side. (2) Eternal life in the Hereafter unfolds sequentially into the future; there is never a completed “last day” of an infinite pile.',
                'Why Dependency Remains Superior: Even better, because the Dependency Argument does not depend on banning all infinities, you never get dragged onto defensive turf over divine knowledge.'
              ],
              ['Mohammed Hijab, Session 3 (South Africa debate discussion)'],
              [],
              {
                optWho: 'Tu quoque objection',
                optLabel: 'Wait—God’s knowledge and Paradise are infinite, aren’t they?'
              }
            ),
            N(
              { credit: 'Burhān · Atharī scriptural check (Session 3 & 5)' },
              'Wait—if Ibn Rushd and Ibn Sīnā allowed an infinite past, could the universe be eternal alongside God?',
              'Absolutely not! Both Ibn Sīnā and Ibn Rushd held an eternal universe alongside God, and the Atharī creed—along with al-Ghazālī and the unanimous consensus of Sunni Islam—flatly rejects it. “Allah was, and there was nothing other than Him” (Ṣaḥīḥ al-Bukhārī 3191). Every created thing came to be after not existing.',
              'No Eternal Cosmos Beside Allah (Bukhārī 3191)',
              [
                'The Hadith Standard: When students in the lecture raised Ṣaḥīḥ al-Bukhārī 3191 (“kāna Allāhu wa lam yakun shayʾun ghayruh”—Allah was, and there was nothing other than Him), Hijab agreed wholeheartedly that scriptural proofs settle the universe’s temporal beginning decisively.',
                'Ibn Taymiyyah’s Subtle Distinction (Session 5): Ibn Taymiyyah distinguished between (a) an eternal physical universe sitting beside Allah (impossible heresy!) and (b) Allah’s eternal perfection and capacity to act/create (ḥawādith lā fī awwal—meaning Allah was never “disabled” before creating, while every individual created world/thing is preceded by its own non-existence).',
                'Takeaway for Debates: Believe with certainty by revelation that the universe began; use the Dependency Argument in debates because it wins even if an atheist refuses to grant a beginning.'
              ],
              ['Ṣaḥīḥ al-Bukhārī 3191', 'Ibn Taymiyyah, Darʾ Taʿāruḍ & Minhāj al-Sunnah (Session 5)'],
              [],
              {
                optWho: 'Atharī creed check',
                optLabel: 'Could the created universe be eternal as Ibn Sīnā & Ibn Rushd claimed?',
                facts: [
                  ['Hadith Anchor', 'Bukhārī 3191: “Allah was, and there was nothing other than Him”'],
                  ['Ibn Sīnā / Ibn Rushd', 'Wrongly held an eternal created universe'],
                  ['Ibn Taymiyyah', 'Every created thing is preceded by non-being; Allah has always been able to act']
                ]
              }
            )
          ],
          {
            visuals: [
              {
                kind: 'intuition',
                picture: {
                  k: 'Everyday Picture',
                  h: 'Dead Ancestors vs. Brick Houses',
                  p: 'Imagine a billion ancestors where each died before the next was born—they never stand in one room together. Now imagine infinite brick houses standing side by side right now. Past events disappear; coexisting objects pile up.'
                },
                logic: {
                  k: 'Two Philosophical Tests',
                  h: 'Adding (Ghazālī) vs. Removing (Ibn Sīnā)',
                  p: 'Al-Ghazālī attacked adding to an infinite past (Hilbert’s Hotel; odd/even orbits). Ibn Sīnā’s Mapping Argument attacked removing from an ordered, coexisting infinite—lining up a shortened set one-to-one with the whole makes part equal whole.'
                },
                aha: {
                  k: 'The Aha! Takeaway',
                  h: 'Why Dependency Wins Either Way',
                  p: 'Ibn Rushd showed al-Ghazālī’s paradoxes miss non-coexisting past events—while Ibn Sīnā’s rule crushes an infinite multiverse. Best of all, Hijab’s Dependency Argument doesn’t need to refute an infinite past at all!'
                }
              },
              {
                kind: 'stage',
                title: 'Adding vs. Removing Infinity',
                src: 'shots/pg-infinity.svg',
                cap: 'Al-Ghazālī’s adding test, Ibn Sīnā’s Mapping Argument (removing), and Ibn Rushd’s sequential reply.'
              }
            ],
            facts: [
              ['al-Mutanāhī / Lā Mutanāhī', 'Finite / Infinite'],
              ['Zarepour’s Mapping Argument', 'Ibn Sīnā’s taṭbīq: ordered + coexisting actual infinite is impossible'],
              ['Scriptural Anchor', 'Bukhārī 3191: nothing eternal alongside Allah']
            ]
          }
        ),
        sum: 'Al-Ghazālī attacked adding to an infinite past; Ibn Rushd replied past events don’t coexist; Ibn Sīnā’s Mapping Argument refutes coexisting ordered infinities (like an infinite multiverse)—and the Dependency Argument wins regardless.'
      }
    });

    setCard('atheism/proving-god/3-thinkers/bodies-and-accidents', {
      title: 'The proof from “bodies and accidents”, and why the Salaf rejected it',
      k: 'Kalām atomism · al-Rāzī · Session 4',
      blurb: 'Inside the classic Muʿtazilī/Ashʿarī proof (jawhar fard + aʿrāḍ), why modern physics and logic break it, and why it backfired on Allah’s attributes.',
      article: {
        claim: 'The Muʿtazilī and Ashʿarī proof from indivisible atoms, bodies, and changing accidents (ḥudūth al-ajsām) is the classical Islamic proof for God.',
        tree: N(
          S(4),
          'Everything in the world is made of indivisible atoms (jawhar fard) carrying temporary qualities called “accidents” (aʿrāḍ) like motion and rest. Accidents keep changing, so they began; atoms are never free of accidents, so atoms began; therefore the whole world began and needs a Creator!',
          'This was the most famous medieval kalām argument (championed by Muʿtazilī chief ʿAbd al-Jabbār and later Ashʿarīs), and it fails on two fronts. Philosophically, Hijab notes it relies on disputed indivisible-atom physics and commits the fallacy of composition—which is why nobody uses it against modern atheists. Theologically, the Atharī verdict is devastating: its own logic (“whatever has changing qualities or acts is a body, and bodies are created”) forced its users to strip Allah of His attributes, speech, and actions!',
          'Anatomy of the “Bodies and Accidents” Proof—and Why It Breaks',
          [
            'Beginner Picture — Glass, Matter & Form vs. Lego-Atom Paint: Break a glass on the floor. Same sand-atoms, totally different identity and behavior—because its organizing “form” was shattered! Aristotelian-Rāzian hylomorphism says things are compounds of matter (hyle) and form (morphe). By contrast, early Muʿtazilī kalām imagined reality as tiny indivisible Lego-dots (jawhar fard) wearing changing coats of paint called “accidents” (aʿrāḍ: motion, color, rest).',
            'Where ʿAbd al-Jabbār’s Proof Crumbles Today: First, quantum field theory and modern physics do not treat matter as classical Democritean billiard-ball atoms carrying medieval Aristotelian “accidents.” Second, jumping from “each accident has a beginning” to “the entire chain of accidents has a beginning” commits a fallacy of composition unless supported by a stronger principle.',
            'Fakhr al-Dīn al-Rāzī’s Refinement (Session 4): Al-Rāzī (Nihāyat al-ʿUqūl; Mafātīḥ al-Ghayb) mastered both worlds. He defended matter-and-form (hylomorphism) against materialist reductionism (particles alone don’t explain unified form and teleology) and loosened strict Ashʿarī occasionalism to allow real secondary causes.',
            'Ibn Taymiyya & Ibn al-Qayyim on Causes (Majmūʿ al-Fatāwā vol. 8; Shifāʾ al-ʿAlīl): Against strict Ashʿarī occasionalism (which claimed fire doesn’t actually burn—God just happens to create burning alongside fire), Ibn Taymiyya affirmed real secondary causes created by Allah: Allah makes fire genuinely burn through the causal power He placed in it.',
            'Why the Salaf Condemned This Method: The mutakallimūn defined any subject of changing acts or distinct attributes as a “body” (jism), then declared all bodies originated. Once locked into that premise, they had to figuratively erase Allah’s speech, hearing, love, anger, and actions so He wouldn’t look like a “body.” Hijab agrees: outdated kalām atomism is exactly what his PhD contingency framework leaves behind.'
          ],
          ['ʿAbd al-Jabbār, al-Mughnī', 'Fakhr al-Dīn al-Rāzī, Nihāyat al-ʿUqūl & Mafātīḥ al-Ghayb', 'Ibn Taymiyya, Darʾ Taʿāruḍ & Majmūʿ al-Fatāwā vol. 8', 'Ibn al-Qayyim, Shifāʾ al-ʿAlīl'],
          [
            N(
              { credit: 'Burhān · Atharī alternative (Sessions 4–5)' },
              'If the Salaf rejected bodies-and-accidents kalām, did they have no rational proof—and how do you answer materialism today?',
              'They didn’t reject reason; they used the Qurʾān’s clean, invincible argument from visible origination and neediness (52:35; 35:15)—like the Bedouin pointing to camel tracks in the sand! And against modern materialist reductionism (“living organisms are just random particles obeying laws”), hylomorphism and contingency ask: why do particles have unified form, lawlike order, and existence at all instead of chaotic nothingness?',
              'The Qurʾānic Alternative Beats Both Atomism and Materialism',
              [
                'The Bedouin’s Common Sense: Asked how he knew Allah existed, the famous desert Bedouin replied: “Camel droppings point to a camel, and footsteps point to a traveler; then what of a sky with constellations and an earth with mountain passes?” No Greek atomism needed.',
                'Answering Materialist Reductionism (Session 4): Materialists say a cat or a smashed glass is “nothing but particles.” Yet particles alone cannot explain why laws of nature hold, why living forms exhibit purpose (teleology), or why contingent particles exist at all. Assembling needy particles never produces self-sufficient existence.'
              ],
              ['Qurʾān 52:35; 35:15', 'Ibn Taymiyyah, Darʾ Taʿāruḍ'],
              [],
              {
                optWho: 'Follow-up question',
                optLabel: 'Then what rational proof did the Salaf use—and how do you answer materialists?',
                quotes: [Q('52:35', 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ', 'Or were they created from nothing, or were they the creators [of themselves]?')]
              }
            )
          ],
          {
            visual: {
              kind: 'syllogism',
              premises: [
                {
                  tag: 'P1',
                  h: 'Physical bodies (ajsām) are built from indivisible atoms (jawhar fard) carrying accidents (aʿrāḍ).',
                  sub: 'Motion, rest, and colors are temporary “accidents” attached to tiny indivisible points of matter.',
                  denyLabel: 'Modern Flaw',
                  deny: 'Quantum field theory and modern physics reject classical indivisible billiard-ball atoms and medieval “accidents.”'
                },
                {
                  tag: 'P2',
                  h: 'Every accident comes into being and disappears, so accidents are originated.',
                  sub: 'Motion turns into rest; nothing temporary can be eternal.',
                  denyLabel: 'Logical Gap',
                  deny: 'Even if each individual accident began, jumping to “the whole series began” risks the fallacy of composition.'
                },
                {
                  tag: 'P3',
                  h: 'No body is ever free of accidents; what is never free of originated things is itself originated.',
                  sub: 'If you cannot separate bodies from temporary qualities, bodies cannot precede them.',
                  denyLabel: 'Theological Backfire',
                  deny: 'Using this rule forced kalām theologians to deny Allah’s voluntary acts and attributes lest He be called “originated.”'
                },
                {
                  tag: '∴',
                  con: true,
                  h: 'Classic Kalām Conclusion: All bodies began and need a Creator—but at the fatal cost of stripping God’s attributes.'
                }
              ]
            },
            facts: [
              ['Jism / ʿAraḍ / Jawhar Fard', 'Body / Accident (changing quality) / Indivisible atom'],
              ['Hylomorphism', 'Matter (hyle) + Form (morphe) — defended by al-Rāzī (breaking-glass analogy)'],
              ['Occasionalism vs. Causes', 'Ibn Taymiyya & Ibn al-Qayyim affirmed real secondary causes created by Allah'],
              ['Atharī Verdict', 'Drop speculative atomism; use Qurʾānic origination & dependency']
            ]
          }
        ),
        sum: 'The medieval bodies-and-accidents proof rests on disputed atomism, risks the composition fallacy, and forced theologians to deny Allah’s attributes. Drop it in favor of Qurʾānic origination and contingency.'
      }
    });

    setCard('atheism/proving-god/3-thinkers/ibn-taymiyya-on-proving-god', {
      title: 'Ibn Taymiyyah on proving God',
      k: 'Atharī synthesis · Session 5',
      blurb: 'Why Hijab calls him the thinker who made Salafism intellectually satisfying—and why Ibn Sīnā’s proof proves too little.',
      article: {
        claim: 'Ibn Taymiyyah was anti-rational and just quoted verses—Salafīs can’t debate philosophy or atheism.',
        tree: N(
          S(5),
          'Ibn Taymiyyah was just a literalist who quoted texts and hated logic. You can’t use Atharī theology to debate real philosophers or atheists.',
          'The exact opposite is true: Hijab calls Ibn Taymiyyah (d. 1328) the giant who made Salafism intellectually devastating. Unlike ivory-tower philosophers, he fought the Mongols on the battlefield and wrote brilliant philosophical critiques from memory in prison. In al-Radd ʿalā al-Manṭiqiyyīn and Darʾ Taʿāruḍ, he showed that Greek syllogisms and kalām abstractions are flawed scaffolding—and that the Qurʾān’s proofs from fiṭra, visible origination, and perfection (qiyās al-awlā) reach the true, living God without stripping His attributes.',
          'Ibn Taymiyyah’s Four-Part Method & Critique of Ibn Sīnā',
          [
            'Beginner Picture — Fragile Scaffolding vs. Built-In Foundation: Hijab compares Hellenized theology (kalām) and Neoplatonic philosophy to towering, rigid scaffolding that looks impressive until its own logical contradictions bring it crashing down. The Qurʾān’s proof of God matches human nature (fiṭra) directly—majestic, intuitive, and impossible to break.',
            'Why Ibn Sīnā’s Proof Proves Too Little: Ibn Taymiyyah pointed out a crucial gap in Burhān al-Ṣiddīqīn: proving “some necessary existent exists” does NOT yet prove Allah! Even Pharaoh and eternal-matter materialists (dahriyya) could shrug and say, “Sure, matter or the cosmos exists necessarily.” That is why the Qurʾān starts from concrete things we see come into being after not existing (ḥudūth) and argues to the Creator who brought them into being by His will.',
            'Critique of Aristotelian Logic (al-Radd ʿalā al-Manṭiqiyyīn): Ibn Taymiyyah did not blindly attack “thinking”—he dissected Aristotelian definitions and syllogisms point by point, anticipating modern nominalist/empiricist critiques by centuries! Universal categories exist in the mind, not as mystical floating essences, and we know particular realities (including our own existence and Allah’s signs) directly, not by hiding behind dusty syllogisms.',
            'The Perfection Principle (Qiyās al-Awlā — Qurʾān 16:60): How do we reason about Allah’s attributes? Whatever real perfection exists in creation—knowledge, life, power, mercy, speech, wisdom—that contains no flaw belongs even MORE deservingly to the Creator (“and to Allah belongs the highest description”). You do not prove God’s greatness by emptying Him of attributes!',
            'Composition That Implies Neediness vs. Real Attributes: Philosophers claimed multiple attributes turn God into a dependent “composite.” Ibn Taymiyyah drew a razor-sharp distinction: dependency comes only from separable parts assembled by someone else (like bricks in a wall). Real, eternal attributes subsisting in Allah’s indivisible Essence cannot be pulled apart, so they entail zero neediness.',
            'Speech, Voluntary Acts & Independent Ijtihād: Allah speaks when He wills with real speech (against both the Muʿtazilī “created Qurʾān” and those who reduced divine speech to silent inner meaning), and performs voluntary actions (afʿāl ikhtiyāriyya). Session 5 also highlights Ibn Taymiyyah’s intellectual independence—even debating positions like fanāʾ al-nār (finitude of Hellfire) with his own devoted student Ibn al-Qayyim.'
          ],
          ['Ibn Taymiyyah, Darʾ Taʿāruḍ al-ʿAql wa al-Naql', 'al-Radd ʿalā al-Manṭiqiyyīn', 'Sharḥ al-ʿAqīda al-Iṣfahāniyya (Sapience Institute translation)', 'Majmūʿ al-Fatāwā vol. 8', 'Qurʾān 16:60'],
          [
            N(
              S(5),
              'Doesn’t affirming real attributes and voluntary acts in God make Him like a physical body (tashbīh / tajsīm)?',
              'Only if you assume created likeness! Ashʿarī and philosophical critics accused Ibn Taymiyyah of anthropomorphism (tashbīh) simply for affirming real speech, mercy, anger, and rising above the Throne. Ibn Taymiyyah flipped the charge: uncreated divine perfection is unique to Allah (“There is nothing like unto Him, and He is the Hearing, the Seeing”—42:11). Pushing “transcendence” (tanzīh) to absolute simplicity strips God of knowledge, will, and life—leaving an empty abstraction closer to atheism!',
              'Real Attributes Without Likeness vs. Empty Abstraction',
              [
                'The Extreme Tanzīh Trap: When Neoplatonists and strict mutakallimūn strip away every distinct attribute so God won’t resemble creation, the “god” left over cannot hear prayers, cannot love, cannot speak, and cannot act. As Hijab emphasizes (Sessions 5 & 7), that empty abstraction is functionally indistinguishable from atheism or Spinozistic pantheism.',
                'The Atharī Middle Way: Affirm every attribute Allah affirmed for Himself in a manner befitting His majesty (bi-lā kayf—without asking how), while categorically denying any resemblance to created bodies (tashbīh/tamthīl).'
              ],
              ['Qurʾān 42:11', 'Ibn Taymiyyah, al-Tadmuriyya & Sharḥ al-ʿAqīda al-Iṣfahāniyya', 'Sessions 5 & 7'],
              [],
              {
                optWho: 'Kalām objection',
                optLabel: 'Doesn’t affirming real attributes & acts turn God into a body (tajsīm)?',
                quotes: [Q('42:11', 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ', 'There is nothing like unto Him, and He is the Hearing, the Seeing.')]
              }
            ),
            N(
              S(5),
              'So did Ibn Taymiyyah reject rational proofs for God altogether?',
              'Not at all—he rejected BAD rational proofs and championed BETTER ones! In Darʾ Taʿāruḍ he explicitly states that adding dependent things to dependent things never produces something self-sufficient (the exact core insight of contingency!), while insisting that the Qurʾān’s own arguments from visible origination, fiṭra, and divine perfection reach the true Lord far more cleanly than Ibn Sīnā’s system.',
              'Better Reason, Not Anti-Reason',
              [
                'Agreeing on Contingency’s Core: Ibn Taymiyyah affirmed that dependent, needy things—no matter how many you stack together—can never sustain themselves without a Self-Sufficient Creator.',
                'Sharpening Logic Itself: Far from being anti-intellectual, Ibn Taymiyyah engaged al-Ghazālī, al-Rāzī, Ibn Sīnā, and Ibn Rushd at the highest philosophical level, showing that sound reason and authentic revelation always walk hand in hand.'
              ],
              ['Ibn Taymiyyah, Darʾ Taʿāruḍ al-ʿAql wa al-Naql', 'al-Radd ʿalā al-Manṭiqiyyīn'],
              [],
              {
                optWho: 'Clarification',
                optLabel: 'Did Ibn Taymiyyah reject rational arguments for God?'
              }
            )
          ],
          {
            visual: {
              kind: 'taxonomy',
              items: [
                {
                  tag: 'Pillar 1 · Innate Ground',
                  tone: 't-ok',
                  h: 'Fiṭra (Natural Disposition)',
                  p: 'Human beings naturally recognize a Creator before studying syllogisms. Logic removes skeptical fog; it does not invent God from scratch.',
                  ex: 'Qurʾān 30:30; 14:10 · Bukhārī 1385'
                },
                {
                  tag: 'Pillar 2 · Concrete Signs',
                  tone: 't-gold',
                  h: 'Origination & Neediness (Ḥudūth & Iftiqār)',
                  p: 'Unlike Ibn Sīnā’s vague “necessary existent” (which even Pharaoh could claim is matter), the Qurʾān points to things coming into being after non-existence.',
                  ex: 'Qurʾān 52:35; 19:9; 35:15'
                },
                {
                  tag: 'Pillar 3 · Divine Attributes',
                  tone: 't-ok',
                  h: 'Qiyās al-Awlā (Highest Perfection)',
                  p: 'Every flaw-free perfection found in creation (life, knowledge, will, mercy, speech) belongs even more fittingly to the Creator without likeness.',
                  ex: 'Qurʾān 16:60 · “And to Allah belongs the highest description”'
                },
                {
                  tag: 'Pillar 4 · Epistemology',
                  tone: 't-warn',
                  h: 'Darʾ Taʿāruḍ & Critique of Greek Logic',
                  p: 'Sound reason never clashes with authentic text; Aristotelian universals and kalām atomism are flawed tools when elevated above revelation.',
                  ex: 'Darʾ Taʿāruḍ · al-Radd ʿalā al-Manṭiqiyyīn'
                }
              ]
            },
            facts: [
              ['Key Works', 'Darʾ Taʿāruḍ; al-Radd ʿalā al-Manṭiqiyyīn; Sharḥ al-ʿAqīda al-Iṣfahāniyya'],
              ['Tawḥīd Framework', 'Rubūbiyyah (Lordship), Ulūhiyyah (Worship), Asmāʾ wa Ṣifāt (Names & Attributes)'],
              ['Philosophical Nuance', 'Distinguished physical separable parts from eternal uncreated attributes']
            ],
            quotes: [
              Q('16:60', 'وَلِلَّهِ الْمَثَلُ الْأَعْلَىٰ ۚ وَهُوَ الْعَزِيزُ الْحَكِيمُ', 'And to Allah belongs the highest description, and He is the Exalted in Might, the Wise.')
            ]
          }
        ),
        sum: 'Ibn Taymiyyah dismantled Aristotelian logic and kalām abstractions not to abandon reason, but to replace fragile philosophical scaffolding with fiṭra, Qurʾānic origination, qiyās al-awlā, and a living God with real attributes.'
      }
    });

    setCard('atheism/proving-god/3-thinkers/ibn-taymiyya-and-ibn-abd-al-wahhab', {
      title: 'Sessions 6–7: Ibn Taymiyyah, Ibn ʿAbd al-Wahhāb & the Attributes Revision',
      k: 'Historical context & S7 revision',
      blurb: 'Why 14th-century Syria and 18th-century Najd were different worlds—plus Session 7’s deep dive on Divine Names vs. Attributes.',
      article: {
        type: 'explainer',
        intro: 'Sessions 6 and 7 step slightly sideways from the cosmological proof—first to examine the common claim that Ibn Taymiyyah (d. 1328) and Muḥammad ibn ʿAbd al-Wahhāb (d. 1792) were identical figures, and second (in Session 7, shaped by discussions with Sheikh ʿAbdullāh al-Judayʿī) to clarify how Islamic theology links Allah’s Names to His real Attributes.',
        visual: {
          kind: 'matrix',
          cols: ['Dimension', 'Ibn Taymiyyah (d. 1328)', 'Muḥammad ibn ʿAbd al-Wahhāb (d. 1792)'],
          rows: [
            ['Historical Context', '14th-century Mamluk Syria & Egypt; Mongol invasions, Sufi excesses, sophisticated Greek-Islamic philosophy', '18th-century Central Arabia (Najd); tribal fragmentation, shrine/grave veneration, widespread religious illiteracy'],
            ['Primary Intellectual Role', 'Universal polymath & philosopher-jurist dismantling falsafa, kalām, and Aristotelian logic (like a theoretical physicist)', 'Grassroots creedal reformer focused on purifying worship and eradicating shirk (like a practical civil engineer)'],
            ['Key Polemical Opponents', 'Avicennan philosophers, Ashʿarī mutakallimūn (al-Rāzī), Ibn ʿArabī’s monism, Mongols, al-Bakrī', 'Local Najdī practices of grave-seeking/intercession (tawassul), tribal shirk, regional Ottoman-era critics'],
            ['Takfīr & Excusing Ignorance', ' famously cautious on personal takfīr (ʿadam takfīr al-muʿayyan), readily excusing due to ignorance or misinterpretation', 'Hijab argues he and later Najdī followers applied takfīr more strictly; defenders cite his own letters excusing ignorance']
          ]
        },
        cards: [
          {
            h: '1 · Architect vs. Civil Engineer (Session 6 Analogy)',
            short: 'Conflating Ibn Taymiyyah and Ibn ʿAbd al-Wahhāb overlooks centuries of difference in opponents, method, and scope.',
            p: [
              'Beginner Analogy (Session 6): Hijab compares putting Ibn Taymiyyah and Muḥammad ibn ʿAbd al-Wahhāb into a single flat box to claiming a theoretical physicist and a practical civil engineer are doing the exact same job. Both share the same core physics (Atharī Tawḥīd), yet operate in completely different centuries with different audiences and tools.',
              'The Historical Difference: Ibn Taymiyyah wrote multi-volume refutations of Greek logic and Avicennan metaphysics; Ibn ʿAbd al-Wahhāb wrote concise primers (like Kitāb al-Tawḥīd) aimed at restoring pure worship among desert communities.'
            ],
            more: S(6)
          },
          {
            h: '2 · Hijab’s Claim vs. The Main Salafī Counter-View on Takfīr',
            short: 'Hijab argued Ibn ʿAbd al-Wahhāb was stricter on takfīr; defenders cite his explicit letters excusing the ignorant.',
            p: [
              'Hijab’s Historical Argument (Session 6): Hijab contends that Ibn ʿAbd al-Wahhāb (and especially later Najdī epigones) applied takfīr around grave-side intercession (tawassul) more strictly than Ibn Taymiyyah, and invited counter-evidence in Session 7 after controversy.',
              'The Main Counter-Evidence (al-Durar al-Saniyya): Many Salafī scholars point directly to Ibn ʿAbd al-Wahhāb’s own letters proving he followed Ibn Taymiyyah on excusing ignorance: “We do not make takfīr of whoever worships the idol at the grave of ʿAbd al-Qādir… because of their ignorance and the absence of anyone to warn them.”'
            ],
            more: { src: ['al-Durar al-Saniyya fī al-Ajwiba al-Najdiyya', 'Mohammed Hijab, Sessions 6–7'] }
          },
          {
            h: '3 · Session 7 Bonus: Are God’s Names Real Descriptions or Empty Labels?',
            short: 'Informed by Sheikh ʿAbdullāh al-Judayʿī: why “Hal al-ism huwa al-musammā?” anticipates analytic philosophy of language.',
            p: [
              'Why Revision Matters: Hijab opens Session 7 noting that metaphysics is like mathematics—you cannot master it in one glance; it takes repetition.',
              '“The Healer” Analogy: Think of calling a physician “The Healer.” Is that word merely an arbitrary tag stuck onto a person, or does it refer to the person while signifying their actual medical knowledge and healing power? In classical Sunnī theology (versus Muʿtazilī nominalism and extreme divine simplicity), Allah’s Names both refer to His Essence and truthfully express His real, ontological Attributes.'
            ],
            more: S(7)
          },
          {
            h: '4 · Why the Proof of God Doesn’t Hang on This Side Debate',
            short: 'Sessions 6–7 explain intra-Salafī history and theology, while the cosmological proof stands independently.',
            p: [
              'Keep the Main Track Clear: Whether a student sides with Hijab’s historical reading of 18th-century Najd or the standard Salafī reading of al-Durar al-Saniyya has zero effect on the validity of the Dependency Argument or the Atharī principles in Part 1.'
            ],
            more: S(7)
          }
        ],
        sum: 'Ibn Taymiyyah (14th-c. universal philosopher-jurist) and Ibn ʿAbd al-Wahhāb (18th-c. grassroots reformer) worked in vastly different contexts; Session 7 reinforces that Allah’s Names point to real attributes, not empty abstractions—and the proof of God stands independent of intra-Salafī historical debates.',
        credit: 'Mohammed Hijab, “Inside My PhD Thesis” (Sessions 6–7)',
        link: PL
      }
    });
  });
})();
