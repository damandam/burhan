/* Hijab PhD Masterclass — Part 3a: Objections Answered (Sessions 8, 14–19)
   Upgrades the first 3 cards under atheism/proving-god/5-objections:
   1. 5-objections/objection-map (Explainer: stage + compare + beginner quick-response cards)
   2. 5-objections/russell-composition-brute-fact (Debate Playbook: intuition + chess + stage + 3 deep branches)
   3. 5-objections/hume-causation (Debate Playbook: intuition + chess + 3 deep branches)
   Source: Mohammed Hijab, “Inside My PhD Thesis” (Sapience Institute), sessions 8, 14–19. */
(function () {
  'use strict';

  const PL = 'https://www.youtube.com/playlist?list=PLE4jCjpXgtqDYwFf4J0ms_YXlFqNpd6iG';
  const VID = {
    2: 'Ap6pmWkszyE',
    8: 'YGlTj8Zws3s',
    10: 'Esb5yprsaJ4',
    14: 'O6e2iJcL-us',
    15: 'OiooC6RCE98',
    16: 'k_UXLiIHq9s',
    17: 'AmPgnYKhccQ',
    18: 'NGy_19H7cGE',
    19: 'sRZNdE8OQjY'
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
       CARD 1: objection-map (Explainer: stage + compare + quick-response cards)
       ===================================================================== */
    const mapNode = get('atheism/proving-god/5-objections/objection-map');
    if (mapNode) {
      mapNode.title = 'The objections at a glance';
      mapNode.k = 'Overview · Two Families · sessions 8, 14–19';
      mapNode.blurb = 'Every major atheist objection mapped into two families—attacks on the argument and “your proof backfires on God”—with beginner-ready counter-moves.';
      mapNode.article = {
        type: 'explainer',
        intro: 'Hijab remarks after years of academic and street-level debates: “These are the objections; I’ve checked for years.” Almost every challenge raised against proving God falls cleanly into two families: (1) attacks claiming the dependency argument fails on its own logic, and (2) “backfire” objections claiming the same logic traps Allah too. Master the exact target of our argument—external neediness (iftiqār)—and almost every objection bounces off before it lands.',
        visual: {
          kind: 'compare',
          left: {
            title: 'Family 1 · Attacks on the Argument',
            items: [
              {
                h: 'Hume & Positivism',
                sub: '“We only see sequence, never causation or necessity”',
                p: [
                  'The Objection: David Hume (Enquiry §7; Dialogues Part IX) claimed we never observe a hidden causal “power,” only one event following another—and whatever we can conceive as existing, we can conceive as not existing. Later, A. J. Ayer’s Logical Positivism declared God-talk “meaningless.”',
                  'Quick Reply: Our argument uses simultaneous ontological dependence (a cup held up by a table right now), not Humean billiard-ball sequence in time. And “conceivable non-existence” literally describes contingency—which proves the material universe (rearrangeable parts) is contingent, while Ayer’s verification rule famously refuted itself.'
                ],
                more: {
                  facts: [
                    ['Key figures', 'David Hume (1711–1776), A. J. Ayer (1910–1989)'],
                    ['Our pivot', 'Simultaneous dependence (iftiqār), not temporal sequence'],
                    ['Positivism fate', 'Self-refuting; Ayer admitted it was “mostly false”']
                  ],
                  src: ['D. Hume, Enquiry §7 & Dialogues Part IX', 'Mohammed Hijab, Sessions 15–17'],
                  link: S_URL(16)
                }
              },
              {
                h: 'Russell: Composition & Brute Fact',
                sub: '“Every human has a mother, the human race doesn’t; the universe just is”',
                p: [
                  'The Objection: In his 1948 BBC debate with Frederick Copleston (and Why I Am Not a Christian), Bertrand Russell accused cosmological arguments of the fallacy of composition and declared “the universe is just there, and that’s all.”',
                  'Quick Reply: Composition fails when you add positive shapes or sizes (small bricks don’t make a small wall). It NEVER fails when you add lacks: infinitely many zeros still equal zero; infinitely many people without £5 never produce £5. And calling the universe a “brute fact” is arbitrary discrimination (Richard Swinburne): why demand explanations inside the universe, then exempt the whole?'
                ],
                more: {
                  facts: [
                    ['Key figures', 'Bertrand Russell (1927, 1948), Paul Edwards, Richard Swinburne'],
                    ['Our pivot', 'Adding lacks (0 + 0 + …) never yields self-sufficiency'],
                    ['Brute fact check', 'Composite, rearrangeable parts cannot be brute necessity']
                  ],
                  src: ['Russell–Copleston BBC Debate (1948)', 'Mohammed Hijab, Sessions 14, 16, 18'],
                  link: S_URL(18)
                }
              },
              {
                h: 'Infinite Regress',
                sub: '“Maybe the chain goes back forever with no first cause”',
                p: [
                  'The Objection: Why stop at God? What if every contingent thing is caused by a prior contingent thing going backward infinitely?',
                  'Quick Reply: Adding more carriages to a train never gives the train an engine. Even an infinite chain of borrowers still owns zero pounds unless there is a Lender who possesses wealth intrinsically. Because every member is a receiver of existence, infinitely many receivers still require an outside Giver.'
                ],
                more: {
                  facts: [
                    ['Analogies', 'Engine-less train; £5 borrowers & lender'],
                    ['Core principle', 'Receivers of existence cannot bootstrap existence'],
                    ['Advantage', 'Works even if the past were temporally infinite']
                  ],
                  src: ['Ibn Sīnā, Burhān al-Ṣiddīqīn', 'Mohammed Hijab, Sessions 1–2, 14–15, 17'],
                  link: S_URL(15)
                }
              },
              {
                h: 'Co-Dependence (Self-Causing)',
                sub: '“Parts of the universe hold each other up”',
                p: [
                  'The Objection: Maybe nothing external is needed because A causes B, B causes C, and C causes A—or parts depend on each other like husband and wife.',
                  'Quick Reply: Husband and wife depend on each other for the relation of marriage—neither gives the other existence! Two drowning people grabbing each other both sink. In classical kalām and falsafa, mutual existential causation (dawr) is vicious circularity: A would have to exist before A exists to give itself existence via B (Qurʾān 52:35).'
                ],
                more: {
                  facts: [
                    ['Arabic term', 'Dawr (vicious circular causation)'],
                    ['Everyday picture', 'Two drowning swimmers; husband & wife; sea & seafloor'],
                    ['Key verse', 'Qurʾān 52:35 (“Were they created from nothing, or are they the creators?”)']
                  ],
                  quotes: [
                    Q('52:35', 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ', 'Or were they created by nothing, or were they the creators [of themselves]?')
                  ],
                  src: ['Mohammed Hijab, Session 19', 'Qurʾān 52:35'],
                  link: S_URL(19)
                }
              },
              {
                h: 'BCCF & Modal Collapse',
                sub: '“If a Necessary God explains all contingent facts, nothing stays contingent”',
                p: [
                  'The Objection: Peter van Inwagen’s Big Conjunctive Contingent Fact (BCCF) objection argues that if a Necessary Being explains the whole contingent totality, then everything becomes logically necessary (modal collapse).',
                  'Quick Reply: That trap only catches an impersonal God who acts by blind necessity. Allah creates by libertarian free will (irādah): His free choice explains why this universe exists without making it necessary in itself (mumkin li-dhātihi, wājib li-ghayrihi).'
                ],
                more: {
                  facts: [
                    ['Key figure', 'Peter van Inwagen (An Essay on Free Will)'],
                    ['Islamic solution', 'Free Divine Will (Q. 11:107) + mumkin li-dhātihi'],
                    ['Deep dive', 'Covered in full under 4 · Modern Metaphysics (Leibniz & PSR)']
                  ],
                  src: ['Peter van Inwagen, An Essay on Free Will', 'Mohammed Hijab, Sessions 10, 14'],
                  link: S_URL(10)
                }
              },
              {
                h: 'Kant & Ontological Gap',
                sub: '“You can’t jump from concepts in your head to real existence outside”',
                p: [
                  'The Objection: Immanuel Kant argued that existence is not a real predicate, pure reason is trapped behind sensory phenomena, and cosmological proofs smuggle in the flawed ontological argument.',
                  'Quick Reply: Both Hijab and Ibn Taymiyya agree that pure armchair “definition-to-God” proofs struggle! That is why Ibn Sīnā’s existential proof starts from real dependent things actually existing in front of us—not from an abstract definition—and Kant’s own claim about the limits of reason already claims knowledge about reality.'
                ],
                more: {
                  facts: [
                    ['Key figure', 'Immanuel Kant (Critique of Pure Reason)'],
                    ['Islamic precedent', 'Ibn Taymiyya also critiqued pure mental ontological leaps'],
                    ['Deep dive', 'Covered in full on the Kant & Ontological Arguments card']
                  ],
                  src: ['I. Kant, Critique of Pure Reason', 'Mohammed Hijab, Sessions 18, 20'],
                  link: S_URL(18)
                }
              }
            ]
          },
          right: {
            title: 'Family 2 · “It Backfires on Your God!”',
            items: [
              {
                h: 'Special Pleading',
                sub: '“If everything needs a cause or ground, who made God?”',
                p: [
                  'The Objection: Richard Dawkins and online skeptics regularly ask: “If everything needs a creator, then God needs a creator too—otherwise you’re special pleading!”',
                  'Quick Reply: Only beginners say “everything needs a cause.” Our premise is “whatever is externally needy (faqīr / contingent) needs a ground.” Asking “who made the Unmade Self-Sufficient Being?” is like asking “who is the bachelor’s wife?”—it contradicts the very category you just proved.'
                ],
                more: {
                  facts: [
                    ['Why it fails', 'Strawmans “dependent things need a ground” into “everything needs a cause”'],
                    ['Exact rule', 'Only external neediness (iftiqār) requires an outside Giver'],
                    ['Deep dive', 'Covered in full on the “Your argument backfires on God” card']
                  ],
                  src: ['Mohammed Hijab, Sessions 8, 18'],
                  link: S_URL(8)
                }
              },
              {
                h: 'Attributes = Parts',
                sub: '“Knowledge, power, and will make God composite and dependent”',
                p: [
                  'The Objection: If Allah has distinct real attributes (knowledge, power, hearing, will), isn’t He composed of parts—and therefore dependent on His parts just like the universe?',
                  'Quick Reply: Parts that make a thing needy are separable, assemblable pieces (bricks in a wall, battery in a phone, sharpness that a knife can lose). Allah’s eternal attributes belong to one indivisible Self (Qurʾān 42:11); none can be removed, added, or propped up by an outside agent.'
                ],
                more: {
                  facts: [
                    ['Crucial distinction', 'Separable physical parts vs. inseparable essential attributes'],
                    ['Key verse', 'Qurʾān 42:11 (“There is nothing like unto Him”)'],
                    ['Creedal note', 'Atharīs, Ashʿarīs, and Māturīdīs all affirm real attributes']
                  ],
                  src: ['Mohammed Hijab, Sessions 8, 18, 21'],
                  link: S_URL(21)
                }
              },
              {
                h: 'Changing Will',
                sub: '“If God acts and speaks in time, doesn’t He change and become contingent?”',
                p: [
                  'The Objection: Classical Aristotelians (and Edward Feser’s change argument) claim any being that acts at a new time undergoes “change from potentiality to actuality,” requiring an outside actualizer.',
                  'Quick Reply: That is why Hijab warns Muslims away from the Aristotelian “argument from change” (which Ibn Taymiyya also deemed weak). Allah acting by His own sovereign will—creating, hearing, speaking when He wills (Qurʾān 58:1; 7:143)—is perfection, not external neediness.'
                ],
                more: {
                  facts: [
                    ['Avoid this trap', 'Don’t use “all change needs an outside actualizer”'],
                    ['Why?', 'Ibn Rushd used it against al-Ghazālī’s willing God'],
                    ['Atharī stance', 'Voluntary acts are perfection, never external dependency']
                  ],
                  src: ['Mohammed Hijab, Sessions 8, 21'],
                  link: S_URL(21)
                }
              },
              {
                h: 'Infinite Knowledge',
                sub: '“God knows infinitely many truths, so you accept an actual infinite!”',
                p: [
                  'The Objection: You argued against an infinite past or infinite universe, yet you believe Allah knows infinitely many things—contradiction!',
                  'Quick Reply: First, the dependency proof doesn’t even require disproving an infinite past. Second, Ibn Sīnā’s Mapping Argument targets an actual infinite of coexisting, ordered created items (like an infinite ladder of physical causes or multiverse objects), not Allah’s single, all-encompassing eternal knowledge.'
                ],
                more: {
                  facts: [
                    ['What fails', 'Coexisting, ordered sets of created finite parts (Ibn Sīnā)'],
                    ['What stands', 'Allah’s eternal, unified omniscience (al-ʿAlīm)'],
                    ['Fallback', 'Dependency works even if an infinite series were possible']
                  ],
                  src: ['Mohammed Hijab, Session 2'],
                  link: S_URL(2)
                }
              }
            ]
          }
        },
        visuals: [
          {
            kind: 'stage',
            title: 'Every Major Atheist Objection & Counter-Move',
            src: 'shots/pg-objection-tree.svg',
            cap: 'Nine major objections at a glance (red) paired with the exact one-line dependency counter-move (green): Hume, infinite chains, Russell’s composition, “the universe just is,” co-dependence, modal collapse, “who made God?”, divine attributes, and infinite knowledge.'
          }
        ],
        cards: [
          {
            h: '1. The Golden Rule: Why 80% of Objections Miss the Target',
            short: 'Most atheist replies attack time, physical causation, or mathematical infinity—none of which our dependency proof relies on.',
            p: [
              'Notice the Pattern: Almost every popular atheist rebuttal was designed to knock down either the Kalām Cosmological Argument (“everything that begins to exist has a cause”) or Aquinas’s Motion Argument (“everything changing needs an outside mover”).',
              'The Dependency Shield: Because Hijab’s PhD proof rests on simultaneous ontological neediness (iftiqār)—things composed of separable, contingent parts that lack self-existence—attacks on Big Bang cosmology, B-theory static time, or Humean billiard-ball causation simply miss the target.',
              'Two Questions to Check Any Objection: Whenever an atheist raises a clever objection, ask yourself: (1) Are they attacking “beginnings in time” instead of “simultaneous dependence”? (2) Are they confusing “conceptual distinction” with “external neediness”?'
            ],
            more: {
              facts: [
                ['Target of most attacks', 'Temporal beginning (Kalām) or physical motion (Aquinas)'],
                ['Our actual foundation', 'Simultaneous ontological neediness (iftiqār)'],
                ['Diagnostic question', 'Does this remove the thing’s need for a Giver right now?']
              ],
              src: ['Mohammed Hijab, Inside My PhD Thesis, Sessions 1, 14–15'],
              credit: CR('sessions 1, 14–15'),
              link: S_URL(14)
            }
          },
          {
            h: '2. Quick Response · “Causation Isn’t Real” (David Hume & A. J. Ayer)',
            short: 'One-liner: “We argue from simultaneous dependence—like a cup resting on a table—not from watching billiard balls in time.”',
            p: [
              'What They Say: Hume argued in An Enquiry Concerning Human Understanding (§7) that when a match strikes and lights, we only see sequence (“constant conjunction”), never a mysterious causal glue. Later, A. J. Ayer’s Logical Positivism claimed statements about God are literally meaningless.',
              'Beginner Quick Reply: You don’t need to watch a historical push to know a coffee cup needs the table holding it up right now, or that a smartphone needs its battery and components. Even Hume never denied that things depend on other things—and Ayer himself later admitted Logical Positivism was “mostly false” because its verification test refuted itself!'
            ],
            more: {
              facts: [
                ['3-second reply', 'Dependence is simultaneous (cup/table), not Humean sequence'],
                ['Bonus turn', 'Hume’s skepticism destroys science & courts; Ayer recanted positivism'],
                ['Full playbook', 'See card: “Hume: we never see causation”']
              ],
              src: ['D. Hume, Enquiry §7', 'Mohammed Hijab, Sessions 15–17'],
              credit: CR('sessions 15–17'),
              link: S_URL(16)
            }
          },
          {
            h: '3. Quick Response · “Fallacy of Composition & Brute Fact” (Russell)',
            short: 'One-liner: “Adding zeros forever still gives zero; calling the universe a brute fact is arbitrary discrimination.”',
            p: [
              'What They Say: Bertrand Russell mocked the cosmological argument: “Every man who exists has a mother, and it seems to me your argument is that therefore the human race must have a mother.” And if pushed, he declared: “The universe is just there, and that’s all.”',
              'Beginner Quick Reply: Composition only fails for positive properties like size or motherhood (small bricks can make a huge wall). It NEVER fails for lacks: if every brick is weightless, the wall is weightless; if everyone in a room has £0, putting infinitely many people in the room still yields £0. And as Richard Swinburne pointed out, demanding explanations for everything inside the universe and declaring the whole universe a “brute fact” is pure special pleading.'
            ],
            more: {
              facts: [
                ['3-second reply', 'Composition fails for positive traits, never for lacks (0 + 0 = 0)'],
                ['Brute fact reply', 'Swinburne: exempting the universe is arbitrary discrimination'],
                ['Full playbook', 'See card: “Russell: fallacy of composition & the universe just is”']
              ],
              src: ['Russell–Copleston Debate (1948)', 'Mohammed Hijab, Sessions 14, 16, 18'],
              credit: CR('sessions 14, 16, 18'),
              link: S_URL(18)
            }
          },
          {
            h: '4. Quick Response · “Infinite Regress & Co-Dependence (Self-Causing)”',
            short: 'One-liner: “Endless train carriages with no engine never move—and two drowning swimmers can’t pull each other out of the sea.”',
            p: [
              'What They Say: Maybe the chain of contingent things goes back infinitely with no first giver (Paul Edwards; Hume’s 20 particles)—or maybe the parts of the universe hold each other up in a self-sustaining circle.',
              'Beginner Quick Reply (Infinite Chain): Imagine an infinite train with zero engines—just carriage pulling carriage forever. Does it move? Never! Imagine an infinite line of borrowers where nobody owns £5. Does anyone ever get £5? Never! Infinitely many receivers still only receive.',
              'Beginner Quick Reply (Co-Dependence): Mutual dependence like husband and wife only explains a social label, not existence. For existence, two mutually dependent things are like two drowning men grabbing each other—both sink unless there is solid ground (al-Ghanī). Classic Islamic logic calls this dawr (vicious circularity), captured in Qurʾān 52:35.'
            ],
            more: {
              facts: [
                ['Train analogy', 'Infinite carriages without an engine never move'],
                ['Borrowers analogy', 'Infinite borrowers with £0 never create £5'],
                ['Drowning analogy', 'Mutual dependence (dawr) sinks without external solid ground']
              ],
              quotes: [
                Q('52:35', 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ', 'Or were they created by nothing, or were they the creators [of themselves]?')
              ],
              src: ['Mohammed Hijab, Sessions 14–15, 17, 19'],
              credit: CR('sessions 14–15, 17, 19'),
              link: S_URL(19)
            }
          },
          {
            h: '5. Quick Response · “BCCF, Modal Collapse & Kant”',
            short: 'One-liner: “Free will explains without forcing (no modal collapse), and we start from real needy things—not mental definitions.”',
            p: [
              'What They Say: Two heavyweight academic objections: (1) Peter van Inwagen’s BCCF / Modal Collapse—if a Necessary God explains the set of all contingent facts, everything becomes necessary; (2) Immanuel Kant—you cannot reason from pure concepts in your mind to real existence outside.',
              'Beginner Quick Reply (Modal Collapse): Only a robotic God forces necessity! A Necessary Creator with free will (Qurʾān 11:107) explains why this universe exists without making it necessary in itself (mumkin li-dhātihi, wājib li-ghayrihi)—just as your free choice to raise your right hand explains why it went up without making it logically impossible for you to raise your left.',
              'Beginner Quick Reply (Kant): Hijab and Ibn Taymiyya actually agree that pure armchair “concept-to-God” proofs (like Anselm’s) are weak! Our proof starts from real dependent things right in front of us (empirical reality) and concludes they need a real ground.'
            ],
            more: {
              facts: [
                ['Modal Collapse reply', 'Free divine will explains without necessitating'],
                ['Kant reply', 'Starts from real needy beings, not pure definitions'],
                ['Full playbooks', 'See Leibniz & PSR (Folder 4) and Kant & Ontological Arguments (Folder 5)']
              ],
              src: ['Mohammed Hijab, Sessions 10, 14, 18, 20'],
              credit: CR('sessions 10, 14, 18, 20'),
              link: S_URL(18)
            }
          },
          {
            h: '6. Quick Response · “Your Argument Backfires on God!”',
            short: 'One-liner: “Only the needy need a giver; Allah’s attributes are eternal perfections, never removable Lego bricks.”',
            p: [
              'What They Say: “Who made God? Doesn’t having knowledge, will, and power make God made of parts? And if He acts in time, doesn’t He change and become contingent?”',
              'Beginner Quick Reply (“Who made God?”): Our premise was NEVER “everything has a maker.” It was “everything externally needy (contingent) has a Giver.” Asking who made the Self-Sufficient Being makes no more sense than asking who cooked an uncooked apple.',
              'Beginner Quick Reply (“Attributes = Parts”): Neediness comes from separable, assemblable parts (a phone needs a battery; a wall needs bricks). Allah’s real attributes—knowledge, power, mercy, speech—are inseparable perfections of one indivisible Self (Qurʾān 42:11). And His voluntary acts in time are a perfection of power, never an external deficiency.'
            ],
            more: {
              facts: [
                ['Who made God?', 'Category error: self-sufficient ≠ needy'],
                ['Attributes', 'Inseparable essential perfections ≠ removable parts'],
                ['Full playbook', 'See card: “Your argument backfires on God”']
              ],
              src: ['Mohammed Hijab, Sessions 8, 18, 21'],
              credit: CR('sessions 8, 18, 21'),
              link: S_URL(21)
            }
          }
        ],
        evidence: [
          {
            ar: 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ',
            en: 'O mankind, you are those in need of Allah, while Allah is the Free of need, the Praiseworthy.',
            ref: 'Qurʾān 35:15'
          },
          {
            ar: 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ',
            en: 'Or were they created by nothing, or were they the creators [of themselves]?',
            ref: 'Qurʾān 52:35'
          }
        ],
        sum: 'Almost every objection belongs to two families: attacks on the argument (Hume, Russell, infinite regress, co-dependence, BCCF, Kant) and “backfire” claims against Allah (“who made God?”, attributes, change, infinite knowledge). Defining dependence strictly as external neediness (iftiqār) neutralizes both families cleanly.',
        credit: 'Mohammed Hijab, “Inside My PhD Thesis” (sessions 8, 14–19)',
        link: PL
      };
    }

    /* =====================================================================
       CARD 2: russell-composition-brute-fact (Debate Playbook)
       ===================================================================== */
    const russellNode = get('atheism/proving-god/5-objections/russell-composition-brute-fact');
    if (russellNode) {
      russellNode.title = 'Russell: “fallacy of composition” and “the universe just is”';
      russellNode.k = 'Composition · Brute Facts · Dawr · sessions 14, 16, 18–19';
      russellNode.blurb = '“Every human has a mother, the human race doesn’t; the universe is just there.” Why adding lacks never creates self-existence, and why brute facts and co-dependence collapse.';
      russellNode.article = {
        claim: 'Inferring that the universe as a whole needs an explanation because every part inside it needs one commits the fallacy of composition—and the universe itself can simply be an unexplained “brute fact.”',
        tree: {
          who: 'Opening move · 01',
          theyWho: 'They say',
          they: 'Bertrand Russell dismantled this back in his 1948 BBC debate with Father Copleston: “Every man who exists has a mother, and it seems to me your argument is that therefore the human race must have a mother.” Inferring the whole universe needs an explanation because its parts do is the fallacy of composition—the universe is just there, and that’s all!',
          we: 'Composition is only a fallacy when you extrapolate positive, shape- or scale-dependent properties (a brick is small, so the brick wall is small). Our argument does the opposite: it adds up LACKS of self-existence. Put infinitely many zeros together and you still get zero; gather infinitely many people who each lack £5 and you still have £0! Even worse, declaring the universe a “brute fact” is—as Oxford philosopher Richard Swinburne put it—pure discrimination: demanding explanations for every dependent part inside the cosmos, then arbitrarily exempting the entire cosmos made of those exact rearrangeable parts.',
          forkTitle: 'Three ways atheists press Russell’s line · pick their follow-up',
          forkSub: 'Tap any counter-move—brute facts, mutual co-dependence (dawr), or an infinite train of dependent parts.',
          more: {
            h: 'Refuting Russell’s Composition Fallacy, Brute Facts & Self-Sustaining Loops',
            facts: [
              ['Russell’s 1948 quote', '“Every man has a mother… the universe is just there, and that’s all”'],
              ['Positive vs. Lack', 'Small bricks ≠ small wall; zero money + zero money = zero money'],
              ['Swinburne’s verdict', 'Calling the universe a “brute fact” is arbitrary discrimination'],
              ['Co-dependence (Dawr)', 'Mutual receivers still have no giver (Qurʾān 52:35)']
            ],
            visuals: [
              {
                kind: 'intuition',
                picture: {
                  k: 'Zeros & The £5 Analogy',
                  h: 'Infinitely Many Empty Pockets Still Hold £0',
                  p: 'Imagine ten people—or ten trillion people—standing in a room, and not a single one of them owns £5. Can the group as a whole lend you £5 just because it is big? Of course not! And if you add 0 + 0 + 0 forever, the total never ticks up to 1. Lacking independent existence behaves identically.'
                },
                logic: {
                  k: 'Positive Properties vs. Lacks',
                  h: 'When Composition Fails vs. When It Holds',
                  p: 'The fallacy of composition occurs when you transfer a non-additive structural trait from parts to whole (“each tile is square, so the floor is square”; “each human has a mother, so the species has a mother”). By contrast, existential dependency (lack of self-sufficiency) and composition-out-of-parts transfer strictly upward: a wall made exclusively of fragile, Lego-like parts is itself composite and contingent.'
                },
                aha: {
                  k: 'The Aha! Takeaway',
                  h: 'Grouping Needy Things Doesn’t Cure Neediness',
                  p: 'Putting a boundary around every contingent, composite thing in reality—and labeling the whole bundle “the universe”—does not magically endow the bundle with self-sufficiency (ghinā). A set of borrowers is just a bigger borrower; it still needs an Owner outside the set.'
                }
              },
              {
                kind: 'chess',
                moves: [
                  {
                    tone: 'm-them',
                    k: '1 · Russell (1948)',
                    h: '“Every Man Has a Mother”',
                    p: 'Russell mocks Copleston: each individual human has a mother, yet the human race as a whole does not. So why think the universe as a whole has an explanation just because everything inside it does?'
                  },
                  {
                    tone: 'm-trap',
                    k: '2 · The Hidden Flaw',
                    h: 'Adding Lacks ≠ Adding Sizes',
                    p: '“Having a mother” is a biological relation between organisms; “being contingent” is an ontological lack of self-existence. Adding lacks never cancels the lack (0 + 0 = 0), AND a whole composed of rearrangeable parts is itself composite and needy.'
                  },
                  {
                    tone: 'm-us',
                    k: '3 · Swinburne’s Counter',
                    h: 'Brute Fact = Discrimination',
                    p: 'When Russell retreats to “the universe is just there, and that’s all,” Richard Swinburne nails the double standard: you insist on explanations for every particle inside the room, then shut off inquiry the moment the explanation points outside the room.'
                  },
                  {
                    tone: 'm-mate',
                    k: '4 · Checkmate',
                    h: 'Even Co-Dependence Fails (Dawr)',
                    p: 'Try saving the set by making its parts prop each other up? Mutual existential causation (dawr) is vicious circularity—two drowning people dragging each other down. Every dependent set needs al-Ghanī (Qurʾān 35:15; 52:35).'
                  }
                ]
              },
              {
                kind: 'stage',
                title: 'A Collection of Needy Parts Needs a Giver',
                src: 'shots/pg-set-of-dependents.svg',
                cap: 'Whether finite or infinite, every member inside the dashed boundary only “needs” and receives existence; the entire collection therefore needs a Self-Sufficient Giver (al-Ghanī) outside it (Qurʾān 35:15).'
              }
            ],
            p: [
              '1. Russell’s famous 1948 BBC debate move: Speaking with Jesuit philosopher Frederick Copleston on BBC radio in 1948 (echoing his 1927 lecture Why I Am Not a Christian), Bertrand Russell dismissed the contingency argument with two lines that atheists still repeat word-for-word: (a) comparing the universe needing a cause to “the human race having a mother” (fallacy of composition), and (b) declaring “I should say that the universe is just there, and that’s all” (the brute-fact escape).',
              '2. Why Hijab’s distinction destroys the composition objection: Composition fails when a property belongs to individual arrangement rather than existential wealth—for instance, every thread is thin, yet the rope is thick; every player is fast, yet the team is uncoordinated. But existential neediness (iftiqār) is a LACK of inherent existence. Just as a billion people each holding £0 still have £0 combined, and an infinite column of zeros never adds up to 1, a collection whose every member lacks self-existence cannot possess self-existence as a whole.',
              '3. Even stronger—the universe isn’t an abstract “set,” it is a composite whole: Notice a second fatal flaw in Russell’s analogy. “The human race” is an abstract category/classification, whereas the physical universe is a concrete, composite reality built out of physical parts (atoms, fields, spacetime regions) that can be rearranged, divided, and altered. Anything made of separable, rearrangeable parts depends on those parts AND on whatever specifies their existence and arrangement—so the whole itself directly exhibits iftiqār!',
              '4. Why “brute fact” is intellectual surrender, not an argument: If a detective walked into a locked room, found a freshly baked cake, and said “maybe the cake is just a brute fact—stop asking who baked it,” everyone would laugh. Yet Russell demands explanations for every contingent phenomenon inside science, then arbitrarily turns off rationality at the boundary of the universe.'
            ],
            quotes: [
              Q('35:15', 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ', 'O mankind, you are those in need of Allah, while Allah is the Free of need, the Praiseworthy.'),
              Q('52:35–36', 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ ۚ بَل لَّا يُوقِنُونَ', 'Or were they created by nothing, or were they the creators [of themselves]? Or did they create the heavens and the earth? Rather, they are not certain.')
            ],
            src: [
              'Bertrand Russell & Frederick Copleston, BBC Third Programme Debate (1948)',
              'Bertrand Russell, Why I Am Not a Christian (1927)',
              'Richard Swinburne, The Existence of God (2004)',
              'Mohammed Hijab, Inside My PhD Thesis, Sessions 14, 16, 18 & 19'
            ],
            credit: CR('sessions 14, 16, 18, 19'),
            link: S_URL(18)
          },
          next: [
            {
              optWho: 'Watch out · if they say',
              optLabel: '1. Brute Facts: “Why can’t the universe simply be a brute fact with no explanation?”',
              theyWho: 'If they press Brute Facts',
              they: 'Nothing forces the universe to have an explanation! Maybe individual things inside the universe have causes, while the universe as a whole is simply an unexplained brute fact—“it’s just there, and that’s all.”',
              who: 'Expose the arbitrary discrimination & composite flaw',
              we: 'Richard Swinburne nailed why this fails: calling the universe a “brute fact” is sheer discrimination—it arbitrarily bans the Principle of Intelligibility the instant the evidence points beyond matter. Worse, a brute fact would have to be uncaused and ungrounded in every respect, yet the universe is visibly composite, changeable, and rearrangeable—the textbook marks of something that lacks self-existence (iftiqār), NOT an ungrounded bedrock!',
              more: {
                h: '1. Brute Facts & Richard Swinburne’s Charge of Discrimination',
                facts: [
                  ['Russell’s 1948 phrase', '“The universe is just there, and that’s all”'],
                  ['Swinburne’s counter', 'Arbitrary discrimination: explanation for parts, silence for the whole'],
                  ['Why it contradicts science', 'Science assumes reality is intelligible until proven otherwise'],
                  ['Ontological test', 'Composite, rearrangeable parts cannot be self-sufficient (al-Ghanī)']
                ],
                p: [
                  '1. Swinburne’s discrimination test: Suppose you walk through a forest and find a glowing crystal sphere three meters wide. When you ask how it got there, someone says: “Maybe a small glowing sphere needs an explanation—but if the sphere were the size of the whole universe, it would just be a brute fact!” Richard Swinburne points out that changing the size of a contingent, composite object does nothing to remove its need for an explanation. Exempting the universe because it is big is arbitrary discrimination.',
                  '2. The test of rearrangeability and parts: Ask the atheist: what would an ungrounded, self-sufficient reality (Wājib al-Wujūd) look like? It could not be assembled from separable parts that could have been arranged differently, nor could its properties be contingent accidents. Yet every cubic millimeter of the physical universe consists of particles, fields, and configurations that could be rearranged or absent. Saying “this specific rearrangeable bundle just exists for no reason” violates both rationality and the clear ontological evidence of dependency.',
                  '3. Turning the tables on rationality: If brute contingent existence is allowed—things popping into existence or sitting in existence with zero ground or reason—why wouldn’t elephants, stars, or contradictions appear right beside you with no explanation? As Hijab emphasizes, rejecting brute contingent facts isn’t an extra religious dogma; it is the baseline sanity upon which all human reasoning and science operate.'
                ],
                src: [
                  'Richard Swinburne, The Existence of God (2004)',
                  'Bertrand Russell & Frederick Copleston, BBC Debate (1948)',
                  'Mohammed Hijab, Inside My PhD Thesis, Sessions 14, 16 & 18'
                ],
                credit: CR('sessions 14, 16, 18'),
                link: S_URL(14)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '2. Co-Dependence / Self-Causing: “Parts of the universe support each other like husband and wife!”',
              theyWho: 'If they press Co-Dependence',
              they: 'Maybe the universe doesn’t need an external God because its parts depend on one another mutually—just like a husband and wife depend on each other, or the sea depends on the seafloor!',
              who: 'Refute mutual causation (Dawr) with drowning swimmers & Q. 52:35',
              we: 'That mixes up relational labels with giving existence! Husband and wife depend on each other only to hold the legal title “married”—neither brings the other into existence out of nothing. When it comes to EXISTENCE, two mutually dependent things are like two drowning swimmers grabbing onto each other’s shoulders: neither can keep himself afloat, so both sink unless rescued from outside! Classical Islamic theology proved long ago that mutual existential causation (dawr) collapses into an empty contradiction: A would have to already exist in order to bring B into existence so B could bring A into existence (Qurʾān 52:35).',
              more: {
                h: '2. Co-Dependence, Self-Causation & Classical Dawr Refuted',
                facts: [
                  ['Hijab’s analogies', 'Two drowning swimmers; husband & wife; sea & seafloor'],
                  ['Classical term', 'Dawr (vicious circular existential causation)'],
                  ['Logical impossibility', 'To cause B so B causes A, A must exist PRIOR to itself'],
                  ['Qurʾānic parallel', 'Qurʾān 52:35 (neither from nothing nor self-created)']
                ],
                p: [
                  '1. Husband & wife (relational dependence ≠ existential dependence): Why does Hijab dissect the “husband and wife” example in Session 19? Because skeptics love citing reciprocal relations. Yes, you cannot be a “husband” without a “wife,” and you cannot have a “bay” without a “shoreline.” But those are conceptual or relational labels—NOT one entity donating existence to another! Neither the husband nor the wife creates the other’s body or sustains the other’s atoms in reality.',
                  '2. Two drowning swimmers & the sea/seafloor: Imagine two non-swimmers tossed into the middle of the ocean. Swimmer A grabs Swimmer B to stay up, and Swimmer B grabs Swimmer A. Do they float? Both sink immediately—because neither possesses buoyancy! Likewise, even if you think of the sea resting on the seafloor, the sea and seafloor don’t give each other existence; both are contingent physical formations sustained together by something greater.',
                  '3. The classical refutation of Dawr (vicious circularity): Suppose A is the existential cause of B, and B is the existential cause of A. By grounding asymmetry and irreflexivity, to give existence to B, A must already be ontologically prior to B; and for B to give existence to A, B must already be prior to A. Thus A would be prior to itself—meaning A must exist BEFORE A exists! That is a flat logical contradiction (as the classical kalām text cited in Session 19 demonstrates, mutual causation collapses into a tautology “A causes A”).',
                  '4. The Qurʾānic triad (52:35): Centuries before modern analytic philosophy, the Qurʾān compressed the entire exhaustiveness of existence into one devastating question: “Were they created from nothing, or were they the creators [of themselves]?” (52:35). Since nothing cannot produce something, and self-creation/dawr is impossible, a Creator outside the dependent set is inescapable.'
                ],
                quotes: [
                  Q('52:35', 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ', 'Or were they created by nothing, or were they the creators [of themselves]?')
                ],
                src: [
                  'Mohammed Hijab, Inside My PhD Thesis, Session 19',
                  'Qurʾān 52:35–36',
                  'Classical kalām refutation of dawr (circular causation)'
                ],
                credit: CR('session 19'),
                link: S_URL(19)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '3. Infinite Train: “What if there’s an infinite series of parts—each explained by the previous one?”',
              theyWho: 'If they press Infinite Regress',
              they: 'Even if adding 0 + 0 gives 0 in a finite list, Paul Edwards and others argue that in an INFINITE series, every single member already has an explanation (the one before it), so there is nothing left over to explain!',
              who: 'Drop the Engine-less Train & Infinite Borrowers counter',
              we: 'Picture an infinite freight train with carriages stretching back forever—and NO engine anywhere on the track. Every carriage is pulled by the carriage ahead of it, yet does the train move? Not an inch! Explaining each carriage by another carriage only tells us how motion would pass IF there were a mover; it explains zero motion when every single link is merely passive. Likewise, an infinite line of dependent things only passes along borrowed existence—without an unborrowed Engine (al-Ghanī), nothing exists at all.',
              more: {
                h: '3. The Infinite Train With No Engine (Why Infinite Regress Fails)',
                facts: [
                  ['Objector', 'Paul Edwards (“The Cosmological Argument,” 1959) & Humean regressers'],
                  ['Hijab’s core picture', 'Infinite train carriages with ZERO locomotive engine'],
                  ['Key insight', 'Passive receivers × ∞ still = zero active power'],
                  ['Why it beats Kalām traps', 'Works regardless of whether the past has a first moment']
                ],
                p: [
                  '1. Paul Edwards’s trick: Scottish philosopher Paul Edwards famously argued that if five Eskimos stand on a corner, explaining each Eskimo individually explains the whole group—so if an infinite chain of causes has each link explained by a prior link, the whole chain needs no external God.',
                  '2. Why the Eskimo analogy cheats: Explaining where five Eskimos came from invokes their parents and biology (independent external causes). But in a chain of contingent beings, EVERY member in the chain is like an unpowered train carriage—it has zero capacity to originate existence on its own. Saying “Carriage 1 is pulled by Carriage 2, which is pulled by Carriage 3, ad infinitum” never explains why ANY carriage is moving at all!',
                  '3. The infinite mirror & infinite £5 borrowers check: Place an infinite row of mirrors facing each other in a pitch-black room with no light bulb. Does the room light up? No—mirrors only reflect light; they never generate it. Put an infinite queue of people with £0 trying to borrow £5 from the person in front of them. Does anyone ever walk away with £5? Never! Multiplying receivers by infinity still leaves you with zero givers.'
                ],
                shots: [
                  {
                    src: 'shots/pg-train.svg',
                    cap: 'An endless train of passive carriages with no locomotive engine never moves—even if the line of carriages is infinite. Only an external source (Engine / al-Ghanī) puts the whole train in motion.'
                  }
                ],
                src: [
                  'Paul Edwards, “The Cosmological Argument” (1959)',
                  'Mohammed Hijab, Inside My PhD Thesis, Sessions 14, 15 & 18'
                ],
                credit: CR('sessions 14, 15, 18'),
                link: S_URL(14)
              },
              next: []
            }
          ]
        },
        sum: 'Composition is only a fallacy for positive structural properties, never for adding lacks of self-existence (zeros added forever never make 1); Swinburne shows a brute-fact universe is arbitrary discrimination; mutual co-dependence (dawr) collapses into two drowning swimmers; and an infinite train without an engine never moves.'
      };
    }

    /* =====================================================================
       CARD 3: hume-causation (Debate Playbook)
       ===================================================================== */
    const humeNode = get('atheism/proving-god/5-objections/hume-causation');
    if (humeNode) {
      humeNode.title = 'Hume: “we never see causation”';
      humeNode.k = 'Empiricism · Positivism · Dialogues IX · sessions 15–17';
      humeNode.blurb = 'Why Hume’s match-and-flame skepticism, A. J. Ayer’s Logical Positivism, “conceivable non-existence,” and the Twenty Particles regress all collapse against simultaneous dependence.';
      humeNode.article = {
        claim: 'We only ever observe one event following another in sequence, never a hidden causal power; “necessary existence” is incoherent because anything conceivable as existing can be conceived as non-existing; and explaining each member of an eternal succession explains the whole.',
        tree: {
          who: 'Opening move · 01',
          theyWho: 'They say',
          they: 'David Hume broke the cosmological argument centuries ago: in his Enquiry (§7), when a match strikes and catches fire, we only ever see sequence (“constant conjunction”), never a real causal force. And in his Dialogues Concerning Natural Religion (Part IX), whatever we can conceive as existing we can conceive as non-existing—so no “necessary being” makes sense, or if one does, why couldn’t the material universe itself be it?',
          we: 'Two decisive answers. First, our proof does NOT depend on Hume’s billiard-ball causation in time! It rests on simultaneous ontological dependence (iftiqār): like a coffee cup held up by a table right now, or a hand holding a stone in mid-air, or a ring moving simultaneously with the finger wearing it—you don’t need to watch a historical chain to see that composite parts depend right now. Second, Hume’s own criterion in Dialogues Part IX backfires on materialism: “conceivable non-existence” is the literal definition of contingency—which applies directly to the physical universe, because as Hume himself concedes, its matter and form can be taken apart and rearranged!',
          forkTitle: 'Three Humean & Positivist challenges · pick their follow-up',
          forkSub: 'Explore Enquiry §7 & Ayer’s Logical Positivism, Dialogues Part IX, or Hume’s Twenty Particles regress.',
          more: {
            h: 'Answering David Hume (Enquiry §7, Dialogues Part IX) & A. J. Ayer',
            facts: [
              ['Hume’s Enquiry §7', 'Constant conjunction (match → flame), never observed “power”'],
              ['Our pivot', 'Simultaneous dependence (cup on table, hand & stone, ring & finger)'],
              ['Dialogues Part IX', '“Conceivable non-existence” defines contingency; world has rearrangeable parts'],
              ['Twenty Particles', 'Explaining each borrower by another borrower ≠ explaining why money exists']
            ],
            visuals: [
              {
                kind: 'intuition',
                picture: {
                  k: 'Match & Flame vs. Cup on Table',
                  h: 'Sequence in Time vs. Support Right Now',
                  p: 'Hume watched Event A (striking a match) followed by Event B (a flame) and said, “I never saw the invisible push between them!” Fine—now freeze time completely and look at a coffee cup resting on a table, or a hand holding a stone in mid-air. Even with zero time passing, remove the table and the cup drops; remove the hand and the stone falls.'
                },
                logic: {
                  k: 'Simultaneous Dependence',
                  h: 'Grounding Bypasses Humean Causation',
                  p: 'Temporal efficient causation asks what event happened one second ago; ontological dependence (iftiqār / grounding) asks what sustains a composite entity in existence right now. Even Hume never denied that composite wholes depend on their parts or that non-necessary things lack self-sufficiency.'
                },
                aha: {
                  k: 'The Aha! Takeaway',
                  h: 'Hume’s Knife Cuts Science—Not Dependency',
                  p: 'If you deny inferring unseen realities from visible dependence, you cannot do forensic science, courtroom evidence, or physics (where nobody sees gravity or quarks directly). Worse, Hume’s own test—“whatever can be conceived as non-existent is contingent”—proves the rearrangeable material world is NOT necessary!'
                }
              },
              {
                kind: 'chess',
                moves: [
                  {
                    tone: 'm-them',
                    k: '1 · Hume (Enquiry §7)',
                    h: '“We Only See Sequence”',
                    p: 'Hume claims causation is just mental habit from seeing A followed by B (match then flame)—so inferring an unseen First Cause beyond experience is invalid.'
                  },
                  {
                    tone: 'm-trap',
                    k: '2 · The Positivist Escalation',
                    h: 'A. J. Ayer’s Verification Guillotine',
                    p: 'A. J. Ayer radicalized Hume: any claim that isn’t empirically testable or a tautology (like God-talk) is literally meaningless nonsense.'
                  },
                  {
                    tone: 'm-us',
                    k: '3 · Counter-Move',
                    h: 'Simultaneous Dependence & Self-Refutation',
                    p: 'Ayer’s verification rule isn’t empirically testable or a tautology—so it chops off its own head! Meanwhile, our proof uses simultaneous dependence (cup/table), not Humean sequence.'
                  },
                  {
                    tone: 'm-mate',
                    k: '4 · Checkmate',
                    h: 'Why Not the Material World?',
                    p: 'In Dialogues Part IX, Hume asks why the material world can’t be the Necessary Being—yet admits its matter and form are changeable and rearrangeable. What can be rearranged is contingent; only al-Ghanī is necessary.'
                  }
                ]
              }
            ],
            p: [
              '1. What Hume actually argued in Enquiry §7: David Hume observed that when one billiard ball strikes another—or a match strikes a box and bursts into flame—our eyes only record one frame after another (“constant conjunction”). We never observe a physical glue called “necessary connection.” Skeptics use this to block causal arguments for God.',
              '2. Why Hijab’s dependency argument sidesteps Hume completely: Notice that Hume’s critique targets temporal event-causation (Event A at t₁ followed by Event B at t₂). Simultaneous ontological dependence (a cup held up by a table, a smile on a face, a composite object made of separable parts) does not rely on watching two events follow each other in time—and even Hume himself relied on real-world dependency whenever he inferred hidden causes in everyday life, history, or science.',
              '3. Hume’s Dialogues Part IX turns on him: In Part IX of Dialogues Concerning Natural Religion, Hume’s character Cleanthes advances two famous attacks: (a) “Nothing is demonstrable unless the contrary implies a contradiction—whatever we can conceive as existent, we can also conceive as non-existent,” and (b) “Why may not the material universe be the necessarily existent Being?” Both backfire: conceiving something’s non-existence only shows it is contingent (not logically necessary to our imagination), and the material world’s parts are visibly decomposable and rearrangeable—meaning it fails the test of necessity that Hume himself identifies!'
            ],
            quotes: [
              Q('35:15', 'يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ', 'O mankind, you are those in need of Allah, while Allah is the Free of need, the Praiseworthy.')
            ],
            shots: [
              {
                src: 'shots/pg-dependence-kinds.svg',
                cap: 'External neediness (iftiqār)—a phone needing a charger, a house its builder, or the universe its parts—proves an outside Giver without relying on Humean temporal sequence.'
              }
            ],
            src: [
              'David Hume, An Enquiry Concerning Human Understanding (1748), §7',
              'David Hume, Dialogues Concerning Natural Religion (1779), Part IX',
              'A. J. Ayer, Language, Truth and Logic (1936)',
              'Mohammed Hijab, Inside My PhD Thesis, Sessions 15, 16 & 17'
            ],
            credit: CR('sessions 15, 16, 17'),
            link: S_URL(16)
          },
          next: [
            {
              optWho: 'Watch out · if they say',
              optLabel: '1. Enquiry §7 & Logical Positivism: “A. J. Ayer proved God-talk is empirically unverifiable and meaningless!”',
              theyWho: 'If they press Hume & Ayer',
              they: 'Hume showed we have no sensory impression of causal power or necessity, and A. J. Ayer’s Logical Positivism (Language, Truth and Logic) showed that statements about an unseen Necessary Being are neither empirically verifiable nor analytic tautologies—they are literally meaningless!',
              who: 'Trigger the Self-Defeating Guillotine & Ayer’s retraction',
              we: 'Ayer’s verification principle was a self-defeating guillotine! Ask the positivist: “Is your rule—‘only empirically verifiable or tautological statements are meaningful’—itself empirically verifiable, or is it a tautology?” Neither! By its own test, Logical Positivism is meaningless. That is why even A. J. Ayer famously admitted in a 1978 BBC interview that the biggest defect of Logical Positivism was that “nearly all of it was false.” Meanwhile, abandoning causal inference altogether would shut down every courtroom and laboratory on earth.',
              more: {
                h: '1. Hume’s Enquiry §7 & The Collapse of A. J. Ayer’s Logical Positivism',
                facts: [
                  ['Hume’s empiricism', 'Ideas must trace back to sensory impressions (Enquiry §7)'],
                  ['Ayer’s verification rule', 'Meaningful = empirically verifiable OR analytic tautology'],
                  ['The Guillotine flaw', 'The verification principle itself passes NEITHER test'],
                  ['Ayer’s confession (1978)', 'Admitted Logical Positivism’s chief defect was “nearly all of it was false”']
                ],
                p: [
                  '1. Why radical Humean skepticism destroys science and justice: If you refuse to infer anything beyond immediate sensory frames, you cannot convict a murderer from DNA and footprints (nobody observed the unseen act), nor can a physicist infer electrons, black holes, or laws of nature from meter readings. Real-world reason constantly infers unseen grounds from visible, dependent effects.',
                  '2. The Rise and Self-Destruction of Logical Positivism (Session 17): Inspired by Hume, A. J. Ayer’s Language, Truth and Logic (1936) tried to sweep away all metaphysics and theology with one customs-gate rule: “Only statements that are true by definition (2 + 2 = 4) or testable by sense-experience have literal meaning.”',
                  '3. Why the blade cut off Ayer’s own head: The moment critics turned the verification rule back onto itself, Positivism collapsed. Is the Verification Principle itself true by definition? No! Can you weigh or measure the Verification Principle in a test tube? No! It also wiped out ethics, historical claims, and general scientific laws (“all ravens are black” cannot be exhaustively verified). By the late 20th century, analytic philosophy abandoned verificationism entirely—opening the door wide for modern grounding metaphysics and natural theology.'
                ],
                src: [
                  'David Hume, An Enquiry Concerning Human Understanding, §7',
                  'A. J. Ayer, Language, Truth and Logic (1936) & 1978 Bryan Magee BBC interview',
                  'Mohammed Hijab, Inside My PhD Thesis, Sessions 16 & 17'
                ],
                credit: CR('sessions 16, 17'),
                link: S_URL(17)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '2. Dialogues Part IX: “No being’s non-existence is contradictory—and why not the material world?”',
              theyWho: 'If they press Dialogues Part IX',
              they: 'In Dialogues Concerning Natural Religion (Part IX), Hume lays out two knockouts: first, whatever we can conceive as existent we can conceive as non-existent, so no “logically necessary being” exists; second, why couldn’t the material universe itself be that necessary being?',
              who: 'Separate conceivability from reality & use Hume’s own concession',
              we: 'Hume confuses what your imagination can picture with what reality requires! Yes, you can imagine a coffee mug vanishing—because a mug IS contingent! Saying “whatever we can conceive as non-existent isn’t necessary” only proves that everyday physical things are contingent, NOT that nothing is necessary. And as for “why not the material world?”—Hume himself points to the answer right in Part IX: the material world’s matter and form could have been arranged differently! Anything made of separable, rearrangeable parts lacks self-sufficiency (iftiqār) and cannot be the Necessary Being.',
              more: {
                h: '2. Answering Hume’s Dialogues Part IX (“Conceivable Non-Existence” & Materialism)',
                facts: [
                  ['Claim A (Conceivability)', '“Whatever we can conceive as existent, we can conceive as non-existent”'],
                  ['Modal confusion', 'Mental imagining (epistemic conceivability) ≠ metaphysical possibility'],
                  ['Claim B (Materialism)', '“Why couldn’t the material universe itself be the Necessary Being?”'],
                  ['Hume’s own concession', 'Matter & form can be rearranged—which proves contingency!']
                ],
                p: [
                  '1. Epistemic conceivability vs. metaphysical necessity: Before 1950, someone could “imagine” water without H₂O, or imagine Goldbach’s Conjecture being false—yet in reality water is necessarily H₂O and mathematical truths are either necessarily true or necessarily false regardless of our imagination! Our limited human inability to picture God’s necessity directly does not make a Necessary Ground impossible; what we DO know with certainty is that contingent, dependent realities cannot exist without one.',
                  '2. “Conceivable non-existence” actually helps our first premise: Notice that when Hume says we can effortlessly conceive of any physical particle, star, or material arrangement not existing (or existing in a completely different shape), he is confirming Premise 1 of Ibn Sīnā’s proof: material things are contingent (mumkin al-wujūd)!',
                  '3. Why the material world fails its own test: In Dialogues Part IX, Hume asks why the material universe couldn’t possess some unknown quality that makes it necessary—and then immediately notes the obvious reply: we see the contingency of matter and form. You can split atoms, move galaxies, and rearrange every physical configuration. A Necessary Being (al-Ghanī) cannot depend on parts, external arrangement, or a blueprint that could have been otherwise.'
                ],
                src: [
                  'David Hume, Dialogues Concerning Natural Religion, Part IX',
                  'Mohammed Hijab, Inside My PhD Thesis, Sessions 16 & 18'
                ],
                credit: CR('sessions 16, 18'),
                link: S_URL(16)
              },
              next: []
            },
            {
              optWho: 'Watch out · if they say',
              optLabel: '3. Twenty Particles: “Explain each member of an eternal succession, and you’ve explained the whole!”',
              theyWho: 'If they press Twenty Particles',
              they: 'In Dialogues Part IX, Hume gives his famous Twenty Particles example: if you explain the cause of each of twenty particles in a chain by the particle before it, asking for a cause of the WHOLE twenty is absurd! Likewise, an eternal succession of causes needs no outside Creator.',
              who: 'Use the Borrowers & Lender analogy (Explaining each ≠ explaining all)',
              we: 'Explaining each particle by another dependent particle only explains why Particle 2 is here GIVEN Particle 1—it NEVER explains why there are dependent particles receiving existence at all! Think of twenty borrowers in a room—or an infinite chain of borrowers: Borrower 20 got £5 from Borrower 19, who borrowed it from 18, all the way down. Have you explained where the £5 came from? Not until someone actually OWNS £5 without borrowing it! Without an independent Lender (al-Ghanī), an eternal succession of borrowers owns zero pounds forever.',
              more: {
                h: '3. Hume’s Twenty Particles vs. The Borrowers & Lender Analogy',
                facts: [
                  ['Hume’s example', 'Explain each of 20 particles → allegedly nothing left to explain'],
                  ['Hijab’s counter-analogy', '20 (or ∞) borrowers passing along £5 with no Lender'],
                  ['Logical flaw', 'Conditional explanation (given X) ≠ ultimate grounding (why X at all)'],
                  ['Verdict', 'Internal shuffling never explains why receivers of existence exist']
                ],
                p: [
                  '1. Where Hume’s Twenty Particles trick hides: Hume imagines twenty particles linked in a chain, each explained by its neighbor, and asks: once I’ve accounted for #1 through #20 individually, why ask for an extra cause of the “collection”? Wait—did you actually account for #1 through #20 individually? Only if #1 was already explained! If #1 is ALSO dependent and borrowed its existence, you haven’t explained ANY of them—you only passed the IOU note down the line.',
                  '2. The Borrowers & Lender analogy (Session 15 & 17): Imagine a village where nobody prints or earns money; every villager is purely a borrower. Villager 20 has £5 only because he borrowed it from Villager 19, who borrowed it from 18, who borrowed it from 17… Even if the chain stretches back forever, an eternal succession of borrowers CANNOT explain why a single £5 note exists in the village! There must be an independent Owner/Lender who possesses wealth intrinsically.',
                  '3. The Dependency Upgrade: Even in an eternal universe, every physical state is a receiver of existence (faqīr). Pointing to an earlier receiver only changes which link holds the debt; it never pays the debt. Only a Self-Sufficient Giver outside the dependent chain (al-Ghanī, Qurʾān 35:15) explains why the chain of receivers exists rather than nothing.'
                ],
                shots: [
                  {
                    src: 'shots/pg-set-of-dependents.svg',
                    cap: 'Hume’s twenty particles—or an eternal succession of borrowers—stay entirely inside the dashed set of receivers; explaining each link by another link still leaves the entire set in need of al-Ghanī outside it.'
                  }
                ],
                src: [
                  'David Hume, Dialogues Concerning Natural Religion, Part IX (Twenty Particles)',
                  'Mohammed Hijab, Inside My PhD Thesis, Sessions 15, 16 & 17'
                ],
                credit: CR('sessions 15, 16, 17'),
                link: S_URL(17)
              },
              next: []
            }
          ]
        },
        sum: 'Our proof bypasses Hume’s Enquiry §7 temporal causation by using simultaneous dependence (cup on table, hand & stone); A. J. Ayer’s Logical Positivism refuted itself and was retracted; Hume’s Dialogues Part IX “conceivable non-existence” actually proves the rearrangeable material world is contingent; and Hume’s Twenty Particles / eternal succession cannot explain why a chain of borrowers exists without an independent Lender.'
      };
    }
  });
})();
