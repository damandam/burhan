/* Flagship Tactical Debate Playbook: “Fully God and Fully Man?” (The Logical Problem of the Incarnation)
   Upgrades `christianity/trinity/qua` with:
   1. The 5-Premise "Yes-Ladder" (premises every orthodox Christian agrees to BEFORE they can shout "Hypostatic Union!"),
   2. 4-Move Debate Chess Strip shutting down the "Nuh-uh, Hypostatic Union!" reflex,
   3. Complete refutations of ALL 6 classical & modern analytic defenses:
      - Classic Qua-Move (Subject vs. Predicate / Leibniz's Law / Relative Identity)
      - Body-Soul / Part-Whole Analogy (Aquinas / Cross / Stump)
      - Tim Pawl's Conciliar Truth-Conditions (Oxford UP 2016)
      - Thomas Morris's Two-Minds & William Lane Craig's Subconscious Logos
      - Kenoticism (Phil 2:7 — giving up divine attributes)
      - The "Mystery" Escape Hatch */
(() => {
  'use strict';

  const CR = 'Burhān · Christology & Analytic Philosophy of Religion (Chalcedon 451 · Pawl · Morris · Craig · Tuggy)';

  /* Branch A: Classic Qua-Move */
  const branchQua = {
    optWho: 'Escape Route 1 · Classic Qua-Move',
    optLabel: '“No contradiction: he is ignorant/mutable QUA man and omniscient/immutable QUA God!”',
    they: 'You’re ignoring the classical qua-distinction! Christ is mutable and ignorant qua man (according to his human nature), and immutable and omniscient qua God (according to his divine nature)—just like a person can be poor as a student and rich as a son.',
    we: 'The “qua” qualifier has to attach either to the SUBJECT or to the PREDICATE—and BOTH options collapse! If it splits the subject (“Christ-qua-man” vs. “Christ-qua-God”), you either get two different subjects (Nestorianism, breaking P2!) or the same one subject with opposite properties (breaking P1!). If it attaches to the predicate (“ignorant-qua-man”), then it no longer contradicts “omniscient” only by changing the subject—because “poor as a student” is just about TWO DIFFERENT ROLES/ACCOUNTS, whereas knowing vs. not knowing the Hour is about ONE mind’s knowledge of ONE fact!',
    more: {
      h: 'Why the Classic “Qua” Move Collapses (Subject vs. Predicate Dilemma)',
      visual: {
        kind: 'compare',
        left: {
          title: 'Attach “Qua” to the Subject',
          items: [
            '“Christ-qua-man does not know the Hour; Christ-qua-God knows the Hour.”',
            'Ask: Is Christ-qua-man IDENTICAL to Christ-qua-God?',
            'If YES → by Leibniz’s Law (identical things share all properties), the exact same one subject both knows and does not know (P1 broken!).',
            'If NO → you have TWO different subjects = Nestorianism (P2 broken!).'
          ]
        },
        right: {
          title: 'Attach “Qua” to the Predicate',
          items: [
            '“Christ has the property [not-knowing-qua-man] and [knowing-qua-God].”',
            'Why “poor as a student / rich as a son” fails: those refer to two separate external accounts (his bank balance vs. his father’s wealth).',
            'Does the ONE person Jesus know the Hour—yes or no? Calling it “not-knowing-qua-man” either means he really DOESN’T know it (breaking P4) or he secretly DOES know it (making Mark 13:32 false, breaking P5!).'
          ]
        }
      },
      p: [
        '1. The Fork That Kills “Qua”: In formal logic, inserting the Latin word “qua” (“insofar as”) is not a magic wand—it must modify either the subject term or the predicate term. If it modifies the subject, Leibniz’s Law of the Indiscernibility of Identicals (if x = y, then every property of x is a property of y) forces an immediate choice between contradiction (x = y) and Nestorianism (x ≠ y).',
        '2. Why Dropping Leibniz’s Law (Relative Identity) Fails: A few Christian philosophers try to escape by denying Leibniz’s Law (“x and y are the same person, but not the same nature”). But without Leibniz’s Law, logic itself collapses—you can no longer even prove that the person who died on the cross is the same person who rose, or refute any contradiction in any religion!',
        '3. Expose the Student/Son Analogy: Saying “Noel is poor as a student (his own wallet has €5) and rich as a son (his family owns a house)” is just shorthand for two DIFFERENT facts—no single wallet has both €5 and €500,000! In Mark 13:32, there is ONE proposition (“the Hour is date T”) and ONE person Jesus. Does he know T or not?'
      ],
      src: ['Chalcedon (451)', 'Leibniz’s Law (Indiscernibility of Identicals)', 'R. Cross, The Metaphysics of the Incarnation'],
      credit: CR
    },
    next: []
  };

  /* Branch B: Body-Soul / Part-Whole Analogy */
  const branchBodySoul = {
    optWho: 'Escape Route 2 · Aquinas / Body-Soul Analogy',
    optLabel: '“You’re both material (body) & immaterial (soul), mortal & immortal—one person! Why can’t Jesus be both?”',
    they: 'You yourself are a counterexample! You are ONE person, yet you are simultaneously material (your body weighs 75 kg) and immaterial (your soul weighs 0 kg), mortal (your body dies) and immortal (your soul lives on). So one person CAN have opposite properties via two components!',
    we: 'Two fatal blows crush the Body-Soul analogy: (1) Body and soul are PARTS of you—you are NOT “100% body and 100% soul”! If deity and humanity were parts of Christ, then God would be composite (made of parts, violating Divine Simplicity and Chalcedon’s “100% God AND 100% man”!); (2) Your body doesn’t have its own mind that contradicts your soul—knowledge and saying “I” belong to ONE rational subject, never a body-part!',
    more: {
      h: 'Why the Body-Soul Analogy Violates Both Logic and Chalcedon',
      visual: {
        kind: 'intuition',
        picture: {
          k: 'The Part-Whole Trap',
          h: 'You Are NOT “100% Body and 100% Soul”',
          p: 'Your body is only PART of you; your soul is another PART of you. When you say “I weigh 75 kg,” you mean “my physical part weighs 75 kg.” You are a composite whole made of two incomplete parts.'
        },
        logic: {
          k: 'Why Chalcedon Forbids This',
          h: 'God Cannot Be a “Part” of a Composite Whole',
          p: 'Chalcedon insists Christ is NOT “part God, part man”—he is 100% FULLY God and 100% FULLY man. Worse: a God who becomes one part of a larger composite person is dependent on parts (contingent!) and changes when the human part is added.'
        },
        aha: {
          k: 'The Aha! Takeaway',
          h: 'Your Body Doesn’t “Not Know” While Your Soul “Knows”',
          p: 'Weighing 75 kg is a physical property of a body-part. Knowing vs. not knowing the Hour is a MENTAL property of a rational subject! Your body never holds a belief that contradicts your soul—there is only ONE knowing “I.”'
        }
      },
      p: [
        '1. Ask the Christian This Killer Question: “Are you 100% purely immaterial? No—you’re partly material and partly immaterial! So if Jesus is like body + soul, then Jesus is ONLY PARTLY God and PARTLY man—which Chalcedon condemns as heresy!”',
        '2. The Category Error (Physical Parts vs. Knowing Subjects): Even in a human being, contradictory MENTAL predicates never apply to the same person simultaneously. Your arm doesn’t think “2+2=5” while your soul thinks “2+2=4.” Knowledge, ignorance, will, and worship belong strictly to the PERSON (P3), not to mindless parts.'
      ],
      src: ['Thomas Aquinas, Summa Theologiae III, q. 2', 'Council of Chalcedon (451)', 'E. Stump, Aquinas (2003)'],
      credit: CR
    },
    next: []
  };

  /* Branch C: Tim Pawl's Conciliar Christology */
  const branchPawl = {
    optWho: 'Escape Route 3 · Tim Pawl (Oxford UP 2016)',
    optLabel: '“‘Immutable’ just means ‘has a concrete nature that can’t change’—so having two natures removes any contradiction!”',
    they: 'In modern analytic philosophy (Tim Pawl, In Defense of Conciliar Christology), “mutable” and “immutable” aren’t P and ¬P! “x is mutable” means “x has a concrete nature that can change,” and “x is immutable” means “x has a concrete nature that cannot change.” Since Christ has TWO concrete natures, both are true with zero formal contradiction!',
    we: 'Two devastating refutations dismantle Pawl’s trick: (1) Semantic Redefinition Cheat—on Pawl’s definition, a statue made half of eternal diamond and half of melting ice counts as “immutable” even while half of it melts into a puddle! In Scripture (Mal 3:6) and ordinary language, “immutable” means CANNOT change in any respect, not “has at least one unchanging piece”; (2) It completely collapses on KNOWLEDGE (P3): a “nature” cannot know or not know anything—only a PERSON knows! Making two natures into two knowing subjects is straight Nestorianism (breaking P2)!',
    more: {
      h: 'Refuting Tim Pawl’s Revised Truth-Conditions (The Melting-Ice Test & P3 Collapse)',
      visual: {
        kind: 'taxonomy',
        items: [
          {
            tag: 'Flaw 1 · Semantic Cheat',
            tone: 't-warn',
            h: 'The Diamond-and-Ice Statue Absurdity',
            p: 'If “immutable” merely meant “has at least one concrete nature that cannot change,” then a being composed of eternal diamond + melting ice would be “immutable” while literally melting away! Real immutability (Mal 3:6) means NOT having any changeable nature.',
            ex: 'Ask: “Does ‘I the LORD do not change’ (Mal 3:6) mean ‘at least part of Me doesn’t change while another part gets hungry, bleeds, and dies’?”'
          },
          {
            tag: 'Flaw 2 · Breaks P3 (Subject Rule)',
            tone: 't-warn',
            h: 'Natures Do Not Know Things—Persons Do!',
            p: 'Try Pawl’s formula on Mark 13:32: “Christ has a concrete nature that knows the Hour, and a concrete nature that does NOT know the Hour.” Wait—how can a “nature” know or not know a fact unless that nature IS a conscious, thinking subject?!',
            ex: 'Two concrete natures that each independently know/don’t know = TWO conscious subjects = Nestorianism (breaks P2)!'
          },
          {
            tag: 'Flaw 3 · Unfalsifiable Word Games',
            tone: 't-gold',
            h: 'You Can “Save” Any Contradiction This Way',
            p: 'By redefining “non-P” to mean “has some component that is non-P,” you could prove a “fully married bachelor” exists (he has a married aspect and an unmarried aspect). Redefining contradictory words doesn’t remove the contradiction—it hides it.',
            ex: 'Keep them pinned to P1–P5: “Does the ONE person Jesus know the Hour—yes or no?”'
          }
        ]
      },
      p: [
        '1. Press the Negation Test: In logic, “immutable” is the negation of “mutable” (im-mutable = NOT mutable). Pawl avoids P ∧ ¬P ONLY by quietly stripping the negation out of “immutable” so that it no longer denies mutability! By that trick, nothing is ever contradictory.',
        '2. Pin Them on Mark 13:32: Even if a Christian bites the bullet on “diamond-and-ice immutability,” ask: “When Jesus spoke in Mark 13:32 and said ‘nor the Son,’ WHO was speaking—a concrete nature or the ONE person? If the ONE person spoke truly, then that ONE person did not know the Hour!”'
      ],
      src: ['Tim Pawl, In Defense of Conciliar Christology (Oxford UP, 2016)', 'Dale Tuggy, critique of Conciliar Christology', 'Malachi 3:6; Mark 13:32'],
      credit: CR
    },
    next: []
  };

  /* Branch D: Thomas Morris (Two Minds) & William Lane Craig (Subconscious Logos) */
  const branchTwoMinds = {
    optWho: 'Escape Route 4 · Morris (Two Minds) & WLC (Subconscious)',
    optLabel: '“One person, TWO minds (like a conscious & subconscious mind)—the human mind didn’t have access to the Hour!”',
    they: 'Just like a human being can know an old password in their subconscious mind while honestly saying “I don’t know it” in their conscious mind without becoming two people, Christ is ONE person with two ranges of consciousness (Thomas Morris / William Lane Craig): his divine mind knew the Hour, while his earthly human consciousness had no access to it!',
    we: 'This collapses into a lethal two-horned dilemma: (1) If the divine mind is like a PASSIVE subconscious that the one “I” cannot access (Craig), then having NO ACCESS to knowledge IS IGNORANCE—the divine essence is suppressed/overwhelmed by a human brain, destroying omniscience (P4) and falling into condemned Apollinarianism (381)! (2) If the divine mind is ACTIVELY thinking, governing the universe, and consciously knowing the Hour at the exact same moment the human mind is ignorant and praying to God (Morris), then two simultaneous active “I”-centers with conflicting beliefs are literally TWO PERSONS—Nestorianism (breaking P2)!',
    more: {
      h: 'Demolishing Both Morris’s “Two Minds” and Craig’s “Subconscious Logos”',
      visual: {
        kind: 'matrix',
        cols: ['Model', 'How It Explains Ignorance', 'Fatal Logical & Theological Collapse'],
        rows: [
          ['William Lane Craig (Subconscious Logos)', 'ONE mind (the Logos); divine omniscience is pushed into a “subconscious” inaccessible to earthly Jesus.', '1. No access = actual ignorance (forgetting is not omniscience!). 2. Created human brain suppresses/overwhelms the divine essence (breaks P4!). 3. Condemned as Apollinarianism (Constantinople 381) because Jesus lacks a distinct human soul!'],
          ['Thomas Morris (Two Minds, 1986)', 'TWO distinct ranges of consciousness: an all-knowing divine mind + a limited human mind.', 'Unlike a human subconscious (passive memory), the divine mind is ACTIVELY thinking, willing, and sustaining the cosmos while the human mind is ignorant and praying! Two simultaneous active conscious agents = TWO PERSONS (Nestorianism, breaks P2!).'],
          ['Mark 13:32 (The Text Itself)', '“Not even the angels in heaven, nor the Son, but ONLY the Father.”', 'If you have a password in your subconscious, you never say “ONLY my father knows it!” Jesus excludes “the Son” as a whole and restricts knowledge to “the Father ALONE” (Matt 24:36 monos).']
        ]
      },
      p: [
        '1. The “No Access = Ignorance” Knockout (against Craig): When a human forgets a password stored somewhere in their subconscious, we do NOT call them “all-knowing”—we say they DO NOT KNOW it right now! True divine omniscience is occurrent (immediately, fully present to God’s awareness at all times). If becoming human blocks God’s access to His own knowledge, then the human nature overpowered the divine essence—proving Jesus was not functioning as the omniscient God.',
        '2. The “Active vs. Passive” Knockout (against Morris): Why isn’t a human with a subconscious two people? Because the subconscious is NOT a second active thinker having its own simultaneous first-person thoughts! Morris’s divine mind, however, IS actively conscious, holding the universe together, and knowing the Hour right while the human mind asks “Who touched my garments?” and cries “Why have You forsaken me?” Two active conscious “I”s with opposing beliefs = two persons.'
      ],
      src: ['Thomas V. Morris, The Logic of God Incarnate (1986)', 'William Lane Craig, Philosophical Foundations for a Christian Worldview', 'First Council of Constantinople (381) condemning Apollinarianism', 'Mark 13:32; Matthew 24:36'],
      credit: CR
    },
    next: []
  };

  /* Branch E: Kenoticism (Phil 2:7) */
  const branchKenosis = {
    optWho: 'Escape Route 5 · Kenoticism (Phil 2:7)',
    optLabel: '“Jesus voluntarily emptied himself (kenosis) of omniscience and omnipotence while on earth!”',
    they: 'Philippians 2:7 says Christ “emptied himself.” During the Incarnation, the Son voluntarily laid aside (or restricted) attributes like omniscience and omnipotence—so there is no contradiction because he did NOT claim to be omniscient while on earth!',
    we: 'Kenoticism solves the contradiction ONLY by surrendering P4 (“fully God”) and shattering classical theism! If God can cease to be omniscient and omnipotent for 33 years and still remain “God,” then omniscience and omnipotence are NOT essential attributes of God—meaning God is mutable (contradicting Malachi 3:6 & Hebrews 13:8) and Jesus was NOT “fully God” on earth! Even worse: a Being who gives up omnipotence has no power to take it back on his own!',
    more: {
      h: 'Why Kenoticism Destroys “Fully God” (P4) and Classical Theism',
      visual: {
        kind: 'steps',
        items: [
          ['1 · Breaks P4 (“Fully God”)', 'If Jesus lacked omniscience, omnipotence, and omnipresence for 33 years, then during his entire earthly ministry he was NOT fully God—he was a downgraded, finite deity!'],
          ['2 · Destroys Divine Immutability', 'Losing omniscience and later regaining it is a massive real change in God’s own essence—directly contradicting Malachi 3:6 (“I the LORD do not change”) and James 1:17 (“no variation or shadow due to change”).'],
          ['3 · Who Ran the Universe?', 'Colossians 1:17 and Hebrews 1:3 claim the Son continuously upholds the entire universe by his power. How does an emptied, sleeping infant in Bethlehem lacking omnipotence uphold every galaxy?'],
          ['4 · Condemned by Classical Orthodoxy', 'Both Catholic, Eastern Orthodox, and classical Reformed theology reject ontological Kenoticism as heretical precisely because essential divine attributes cannot be switched off!']
        ]
      },
      p: [
        '1. Pin Them Back on P4: Ask: “Was Jesus omniscient while walking in Galilee—yes or no? If NO, you just retracted Premise 4! A God who isn’t all-knowing, all-powerful, and unchanging isn’t the Necessary Being of monotheism.”',
        '2. The “Fully Human ≠ Merely Human” Side-Dodge (Morris): Sometimes they say “Being ignorant is only part of being MERELY human, not FULLY human.” Flip it right back: “Great—then why did Jesus in the Gospels actually NOT know the Hour (Mark 13:32), grow in wisdom (Luke 2:52), and die? We aren’t guessing what humans are like from a dictionary—we are reading the Gospels’ own facts about Jesus (P5)!”'
      ],
      src: ['Philippians 2:6–7', 'Malachi 3:6; James 1:17; Hebrews 13:8', 'S. T. Davis, Logic and the Nature of God', 'O. Crisp, Divinity and Humanity (Cambridge UP, 2007)'],
      credit: CR
    },
    next: []
  };

  /* Branch F: "It's Just a Mystery!" */
  const branchMystery = {
    optWho: 'Escape Route 6 · The Mystery Card',
    optLabel: '“It’s a divine mystery beyond human logic—God is bigger than our brains!”',
    they: 'You’re trying to put an infinite God into a tiny human logic box! The Hypostatic Union is a sacred mystery that transcends human reason.',
    we: 'There is a night-and-day difference between a MYSTERY (something true whose “how” we don’t fully understand, like how Allah hears every prayer at once) and a CONTRADICTION (P ∧ ¬P, like a square circle or a person who both knows and does not know the same fact at the same time). Remember Premise 1 that YOU agreed to! If you can wave the “mystery” wand to defend P ∧ ¬P, then you have ZERO logical grounds to reject Hinduism’s 330 million gods, a married bachelor, or “Jesus is a rock and not a rock”!',
    more: {
      h: 'Mystery vs. Logical Contradiction — Why P1 Blocks the Mystery Escape',
      visual: {
        kind: 'compare',
        left: {
          title: 'True Mystery (Above Reason, Never Against It)',
          items: [
            '“How does Allah create from nothing?” — No logical contradiction; we just don’t know the mechanism (kayfiyyah).',
            'Does NOT violate the Law of Non-Contradiction (P1).',
            'Still allows you to distinguish truth from falsehood.'
          ]
        },
        right: {
          title: 'Contradiction Disguised as “Mystery” (Against Reason)',
          items: [
            '“One single subject both knows X and does not know X at the same time in the same respect.”',
            'Directly violates P1 (the Law of Non-Contradiction).',
            'Principle of Explosion: once you allow ONE true contradiction (P ∧ ¬P), logic proves literally ANYTHING is true—making Christianity indistinguishable from nonsense!'
          ]
        }
      },
      p: [
        '1. Use Their Own Standard Against Them: Ask: “Would you accept ‘it’s a divine mystery’ if a Hindu told you Krishna is simultaneously one god and 330 million gods, or if an atheist told you the universe created itself before it existed? Of course not! You only invoke ‘mystery’ when your own doctrine hits P ∧ ¬P.”',
        '2. The Qurʾān’s Clean Alternative: Islam has true awe and mystery (we don’t know the kayfiyyah of Allah’s Essence), with ZERO logical contradictions: Allah is One, Eternal, Unchanging, All-Knowing (Q. 112:1–4; 42:11), and Jesus son of Mary is His honored human Messenger (Q. 4:171; 5:75)—never a contradictory “God-man.”'
      ],
      quotes: [
        {
          by: 'Qurʾān 4:171 & 112:1–4 (Pure Monotheism Without Contradiction)',
          ar: 'إِنَّمَا الْمَسِيحُ عِيسَى ابْنُ مَرْيَمَ رَسُولُ اللَّهِ ... قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
          en: 'The Messiah, Jesus son of Mary, was only a messenger of Allah… Say: He is Allah, the One; Allah, the Eternal Refuge; He neither begets nor is born, nor is there to Him any equivalent.',
          ref: 'Qurʾān 4:171; 112:1–4'
        }
      ],
      src: ['Qurʾān 4:171; 5:75; 42:11; 112:1–4', 'Law of Non-Contradiction & Principle of Explosion'],
      credit: CR
    },
    next: []
  };

  /* Master Upgraded Card replacing `christianity/trinity/qua` */
  const MASTER_QUA = {
    title: 'Fully God and fully man?',
    k: 'Christology · 5-Premise Yes-Ladder',
    blurb: 'Lock in 5 premises every Christian agrees to BEFORE they can shout “Hypostatic Union!”—then dismantle all 6 classical & modern defenses.',
    article: {
      claim: 'Jesus Christ is one person who is simultaneously 100% fully God and 100% fully man (the Hypostatic Union).',
      tree: {
        they: 'Nuh-uh, there’s no contradiction! Jesus is fully God and fully man—it’s called the Hypostatic Union: one person in two natures (Chalcedon 451)!',
        we: 'Don’t jump straight to “contradiction”—FIRST lock in 5 simple premises that EVERY orthodox Christian must agree to (P1: No contradictions; P2: Jesus is ONE person, not two; P3: Persons know/speak, not abstract natures; P4: “Fully God” = omniscient & immutable; P5: In the Gospels, Jesus didn’t know the Hour & grew in wisdom). Once they say YES to all 5, “Hypostatic Union!” is dead on arrival—because it’s just a label that forces them to retract one of their own 5 premises!',
        more: {
          h: 'Step 0 · The 5-Premise “Yes-Ladder” (Lock Every Escape Hatch BEFORE You Mention Contradiction!)',
          facts: [
            ['Tactical Rule', 'Never open with “contradiction!”—get 5 YESes first so “Hypostatic Union” can’t dodge'],
            ['Core Contradiction', 'One knowing subject (P2+P3) both knows the Hour (P4) and doesn’t know it (P5)'],
            ['The Heresy Vise', 'Split into 2 minds → Nestorianism · Block 1 mind → Apollinarianism / Not fully God'],
            ['6 Defenses Covered', 'Qua-Move · Body-Soul · Tim Pawl · Two-Minds/WLC · Kenoticism · Mystery']
          ],
          visuals: [
            {
              kind: 'syllogism',
              premises: [
                {
                  tag: 'P1',
                  h: 'Law of Non-Contradiction: Nothing (not even God) can be P and ¬P at the same time in the same respect.',
                  sub: 'Ask first: “Do you agree God cannot be a square circle or simultaneously know X and not know X?”',
                  denyLabel: 'If they deny P1',
                  deny: 'Logic explodes—they can’t refute ANY false religion or absurdity!'
                },
                {
                  tag: 'P2',
                  h: 'One Person (Chalcedon 451): Jesus Christ is ONE single person (one “I”), NOT two persons glued together.',
                  sub: 'Ask: “Do you agree Jesus is ONE single subject, not two separate persons?”',
                  denyLabel: 'If they deny P2',
                  deny: 'Condemned as Nestorian heresy (Council of Ephesus 431)!'
                },
                {
                  tag: 'P3',
                  h: 'The Subject Rule: Abstract natures don’t think or know things—PERSONS (rational subjects) know and speak.',
                  sub: 'Ask: “Does ‘humanity’ walk around thinking on its own, or is it always a PERSON who knows and says ‘I’?”',
                  denyLabel: 'If they deny P3',
                  deny: 'Turning two natures into two independent thinkers = Nestorianism (breaks P2)!'
                },
                {
                  tag: 'P4',
                  h: 'What “Fully God” Means: Being fully God entails actually possessing all essential divine attributes (omniscience, immutability, eternality).',
                  sub: 'Ask: “Can someone be 100% fully God while lacking omniscience or changing in essence?”',
                  denyLabel: 'If they deny P4',
                  deny: 'He wasn’t fully God on earth (Arianism / radical Kenoticism)!'
                },
                {
                  tag: 'P5',
                  h: 'Gospel Facts (“Fully Man”): In the Gospels, the one person Jesus did not know the Hour (Mark 13:32), grew in wisdom (Luke 2:52), and died.',
                  sub: 'Ask: “Did Jesus speak truthfully when he said ‘nor the Son, but only the Father’?”',
                  denyLabel: 'If they deny P5',
                  deny: 'Calls Jesus a liar (Theodoret) or falls into Docetism!'
                },
                {
                  tag: '∴',
                  con: true,
                  h: 'CHECKMATE: By P2+P3 there is ONE knowing subject; by P4 he knows the Hour; by P5 he does NOT know the Hour—violating P1!',
                  sub: 'Now ask calmly: “Which of the 5 premises YOU just agreed to are you retracting?”'
                }
              ]
            },
            {
              kind: 'chess',
              moves: [
                {
                  tone: 'm-us',
                  k: '1 · Your Opening',
                  h: 'Run the 5-Premise Yes-Ladder',
                  p: 'Don’t mention “Hypostatic Union” yet. Calmly ask P1 through P5 one by one and get 5 clear “Yes” answers.'
                },
                {
                  tone: 'm-them',
                  k: '2 · Their Reflex',
                  h: '“Nuh-uh! Hypostatic Union—two natures!”',
                  p: 'As soon as they see the trap closing, they blurt out the label “Hypostatic Union” as if naming the paradox solves it.'
                },
                {
                  tone: 'm-trap',
                  k: '3 · Expose the Label',
                  h: '“That’s the Name of the Problem, Not a Solution!”',
                  p: 'Remind them of P2 & P3: “Saying ‘two natures’ doesn’t answer which premise fails. Natures don’t know things—PERSONS do!”'
                },
                {
                  tone: 'm-mate',
                  k: '4 · Force the Choice',
                  h: 'Pick Your Heresy or Retract a Premise',
                  p: 'Every escape below (Qua, Body-Soul, Tim Pawl, Two-Minds, Kenosis, Mystery) breaks one of the 5 premises they just affirmed!'
                }
              ]
            }
          ],
          p: [
            '01 · Why You MUST Lock In P1–P5 First: In live debates, saying “Fully God and fully man is contradictory” lets the Christian immediately hide behind the buzzword “Hypostatic Union.” Instead, ask P1–P5 calmly before mentioning Jesus’s two natures. Every orthodox Christian agrees to all five—and once they do, they have mathematically boxed themselves in!',
            '02 · Why “Hypostatic Union” Solves Nothing: “Hypostatic Union” literally just means “the union of divine and human natures in one hypostasis (person).” It is a NAME for the claim, NOT an explanation of how one knowing subject can simultaneously possess and lack omniscience (or immutability).',
            '03 · Pick Their Next Move Below: Once you ask “Which of P1–P5 are you taking back?”, every Christian apologist—from street debaters to Oxford analytic philosophers—will run to one of the 6 escape routes below. Tap whichever one they try!'
          ],
          quotes: [
            {
              by: 'Mark 13:32 (ESV) — The One-Sentence Test of P2, P3, P4 & P5',
              en: 'But concerning that day or that hour, no one knows, not even the angels in heaven, nor the Son, but only the Father.',
              ref: 'Mark 13:32 (cf. Matthew 24:36 “the Father alone”)'
            },
            {
              by: 'Malachi 3:6 & Luke 2:52 (Immutability vs. Human Growth)',
              en: '“For I the LORD do not change” (Mal 3:6) — “And Jesus increased in wisdom and in stature and in favor with God and man” (Luke 2:52).',
              ref: 'Malachi 3:6; Luke 2:52'
            }
          ],
          src: [
            'Council of Chalcedon (451)',
            'Mark 13:32; Matthew 24:36; Luke 2:52; Malachi 3:6; Philippians 2:7',
            'Tim Pawl, In Defense of Conciliar Christology (2016)',
            'Thomas V. Morris, The Logic of God Incarnate (1986)',
            'Richard Cross, The Metaphysics of the Incarnation (2002)'
          ],
          credit: CR
        },
        forkTitle: 'Now watch where they run · all 6 classical & modern escape routes',
        forkSub: 'After you lock in P1–P5, every Christian apologist tries one of these 6 moves. Tap the one they use to shut it down.',
        next: [
          branchQua,
          branchBodySoul,
          branchPawl,
          branchTwoMinds,
          branchKenosis,
          branchMystery
        ]
      },
      sum: 'Lock in 5 premises every orthodox Christian accepts (P1: No contradictions; P2: One person; P3: Persons know, not natures; P4: Fully God = omniscient & immutable; P5: Jesus didn’t know the Hour & grew in wisdom). “Hypostatic Union” is just a label—and every escape (Qua-move, Body-Soul, Tim Pawl, Two-Minds/Subconscious, Kenoticism, Mystery) forces them to retract one of their own 5 premises.'
    }
  };

  window.AFTER = window.AFTER || [];
  window.AFTER.push(function (DATA) {
    const target = DATA.christianity && DATA.christianity.children && DATA.christianity.children.trinity && DATA.christianity.children.trinity.children && DATA.christianity.children.trinity.children.qua;
    if (target) {
      Object.assign(target, JSON.parse(JSON.stringify(MASTER_QUA)));
    }
  });
})();
