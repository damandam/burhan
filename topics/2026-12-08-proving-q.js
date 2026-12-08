/* Proving Q & Gospel Literary Dependence — Interactive Scrollytelling Explainer
   Combines SeerahPro's "Proving Q" video evidence & annotated HD slides with
   additional Synoptic redaction-criticism & verbatim Bible comparisons. */
topic(["christianity", "bible", "proving-q"], {
  title: "Proving Q & Gospel Copying",
  k: "Interactive Explainer",
  blurb: "Did Matthew, Luke, and Mark copy a lost written text? Scroll through annotated slides, marked Bible passages, Christology edits, and clickable hypotheses.",
  article: {
    type: "explainer",
    mode: "scrolly",
    heroTitleHtml: "Did the Gospel Writers Copy a <i>Lost Text?</i>",
    intro: "Walk step-by-step through the forensic case for <b>Markan Priority</b>, <b>Matthew's Christological edits</b>, <b>Matthew–Luke independence</b>, and the lost written sayings source <b>Q</b>—with annotated slides, marked side-by-side Bible passages, clickable paths, and nested rebuttals.",
    heroPills: [
      { val: "~250", label: "shared double-tradition verses" },
      { val: "71%", label: "verbatim Greek agreement in Q" },
      { val: "40%", label: "identical relative sequence" },
      { val: "16", label: "interactive visual steps" }
    ],
    credit: "SeerahPro (“Proving Q”, YouTube) · Kloppenborg · Fleddermann · Alan Kirk · Synoptic Redaction Criticism",
    link: "https://www.youtube.com/watch?v=SFWmQbe6NyA",
    sum: "Mark was written first; Matthew and Luke copied Mark word-for-word (even copying mid-sentence narrator asides) while Matthew systematically raised Christology and smoothed Mark's embarrassments. Yet Matthew and Luke worked independently—contradicting each other on Jesus's birth, genealogy, resurrection, and edits of Mark—while sharing ~250 non-Markan sayings at 71% verbatim Greek (up to 97% in passages like Matt 3:7–10 // Luke 3:7–9) in 30–40% identical order. Even Mark shows dependence on Q (Mark 1:2 // Q 7:27). Q remains the best-fit explanation in New Testament scholarship.",
    steps: [
      {
        num: "01 · Start Here",
        nav: "01 Mystery",
        badge: "00:00 – 01:54",
        kicker: "Step 01 · The Synoptic Puzzle",
        source: "SeerahPro · 01:32",
        title: "Two gospels share 250 verses that Mark never wrote.",
        p: [
          "Lay Matthew, Mark, and Luke side by side and you immediately hit a puzzle. Huge narrative blocks appear in all three—that's the <span class='sc-hl'>Triple Tradition</span>.",
          "Strip Mark away and something striking remains: roughly <span class='sc-hl'>25% of both Matthew and Luke</span> consists of shared sayings of Jesus that <b>aren't in Mark at all</b>. Scholars call this the <b>Double Tradition</b>. Where did it come from?"
        ],
        visual: {
          kind: "shot",
          src: "shots/proving-q/01_01m32s.webp",
          cap: "Triple Tradition (Mark, Matthew, Luke) vs. Double Tradition (Matthew & Luke, not Mark).",
          svg: `
            <path class="sc-anno-bg" d="M 355,215 C 390,175 430,225 415,310 C 402,385 335,392 315,315 C 300,255 322,205 362,212"/>
            <path class="sc-anno-line" d="M 355,215 C 390,175 430,225 415,310 C 402,385 335,392 315,315 C 300,255 322,205 362,212"/>
            <path class="sc-anno-bg d2" d="M 605,215 C 555,245 495,280 432,295"/>
            <path class="sc-anno-line d2" d="M 605,215 C 555,245 495,280 432,295 M 450,278 L 428,296 L 456,307"/>
            <g class="sc-anno-lbl">
              <rect x="520" y="230" width="238" height="36" rx="18" fill="rgba(11,11,13,.9)" stroke="#f0c96e" stroke-width="1.5"/>
              <text x="639" y="253" text-anchor="middle" fill="#f0c96e" font-family="Inter Tight, sans-serif" font-size="14.5" font-weight="600">~25% of Matt &amp; Luke (not in Mark)</text>
            </g>`,
          caption: "<b>The Mystery:</b> Matthew and Luke share ~250 verses absent from Mark.",
          chips: [{ text: "~250 verses" }, { text: "Double Tradition" }]
        }
      },

      {
        num: "02 · Baseline",
        nav: "02 Mark First",
        badge: "01:55 – 03:20",
        kicker: "Step 02 · Markan Priority",
        source: "Kloppenborg, Excavating Q (2000), p. 58",
        title: "First: Matthew & Luke clearly copied Mark.",
        p: [
          "Before solving the missing source, establish what <i>literary copying</i> looks like. Near-universal scholarship agrees <b>Mark came first</b> (~70 CE, shortly after Peter &amp; Paul's martyrdom, as Irenaeus notes).",
          "Luke uses ~50% of Mark at <span class='sc-hl'>68.3% verbatim agreement</span> on Jesus's words; Matthew uses ~90% (~600 of Mark's 661 verses) at <span class='sc-hl'>63.5% verbatim</span> (Kloppenborg; Raymond Brown)."
        ],
        visual: {
          kind: "shot",
          src: "shots/proving-q/02_02m48s.webp",
          cap: "John S. Kloppenborg, Excavating Q (2000), p. 58 — verbatim agreement with Mark.",
          svg: `
            <ellipse class="sc-anno-bg" cx="780" cy="252" rx="58" ry="30"/>
            <ellipse class="sc-anno-line" cx="780" cy="252" rx="58" ry="30"/>
            <path class="sc-anno-bg d2" d="M 780,290 C 780,340 730,365 655,365"/>
            <path class="sc-anno-line d2" d="M 780,290 C 780,340 730,365 655,365 M 672,354 L 651,365 L 672,377"/>
            <g class="sc-anno-lbl">
              <rect x="360" y="344" width="286" height="42" rx="8" fill="rgba(11,11,13,.92)" stroke="#f0c96e" stroke-width="1.5"/>
              <text x="503" y="370" text-anchor="middle" fill="#f0c96e" font-family="Inter Tight, sans-serif" font-size="14.5" font-weight="600">Matthew uses ~90% of Mark (63.5% verbatim)</text>
            </g>`,
          caption: "<b>Baseline:</b> Both Matthew &amp; Luke copy Mark's Greek word-for-word.",
          chips: [{ text: "Luke: 68.3%" }, { text: "Matt: 63.5%" }]
        }
      },

      {
        num: "03 · Exact-Word Proof",
        nav: "03 Parenthetical",
        badge: "Bible Comparison",
        kicker: "Step 03 · Identical Mid-Sentence Narrator Aside",
        source: "Mark 2:10 // Matthew 9:6 // Luke 5:24 (NIV)",
        title: "All three break Jesus's sentence at the exact same word.",
        p: [
          "How do we know they were literally copying a written Greek scroll—not just remembering the same event orally? Look at the highlighted <span class='sc-hl-red'>narrator interruption</span> in all three gospels.",
          "Right in the middle of Jesus's sentence, Mark inserts a parenthetical stage direction: <b>“he said to the paralyzed man.”</b> Both Matthew and Luke break Jesus's quote at the <span class='sc-hl'>exact same syllable</span> to copy the exact same narrator aside!"
        ],
        rebuttals: [
          {
            q: "“Couldn't three eyewitnesses just remember Jesus pausing and turning to the paralyzed man?”",
            ans: [
              "Jesus didn't speak the words <i>“he said to the paralyzed man”</i> out loud—that's the <b>author's editorial parenthesis</b> breaking grammar mid-sentence in Greek (<i>λέγει τῷ παραλυτικῷ</i>).",
              "Three independent writers remembering an event in their own words would never interrupt direct speech at the identical grammatical hinge with the identical wording. That only happens when two authors are copying a written text in front of them."
            ]
          }
        ],
        visual: {
          kind: "bible-compare",
          banner: "The Smoking-Gun Narrator Interruption",
          badge: "Word-for-Word Copying",
          cards: [
            {
              ref: "Mark 2:10–11",
              tag: "Original Source",
              style: "orig",
              html: "“<mark class='bc-same'>But I want you to know that the Son of Man has authority on earth to forgive sins.</mark>” <mark class='bc-edit'>So he said to the man,</mark> “<mark class='bc-same'>I tell you, get up, take your mat and go home.</mark>”",
              note: "Mark breaks Jesus's direct speech mid-sentence with a narrator aside."
            },
            {
              ref: "Matthew 9:6",
              tag: "Copied Verbatim",
              style: "edited",
              html: "“<mark class='bc-same'>But I want you to know that the Son of Man has authority on earth to forgive sins.</mark>” <mark class='bc-edit'>Then he said to the paralyzed man,</mark> “<mark class='bc-same'>Get up, take your mat and go home.</mark>”",
              note: "Exact same mid-sentence grammatical break copied directly from Mark."
            },
            {
              ref: "Luke 5:24",
              tag: "Copied Verbatim",
              style: "edited",
              html: "“<mark class='bc-same'>But I want you to know that the Son of Man has authority on earth to forgive sins.</mark>” <mark class='bc-edit'>He said to the paralyzed man,</mark> “<mark class='bc-same'>I tell you, get up, take your mat and go home.</mark>”",
              note: "Exact same narrator aside in the exact same position in Greek."
            }
          ],
          caption: "<b>Forensic Proof:</b> Oral memory never copies a narrator's mid-sentence parenthesis verbatim.",
          chips: [{ text: "Mark 2:10 // Matt 9:6 // Luke 5:24", style: "red" }, { text: "Direct Literary Copying" }]
        }
      },

      {
        num: "04 · Reader Aside",
        nav: "04 Reader Note",
        badge: "Bible Comparison",
        kicker: "Step 04 · Copying a Written Note to the Reader",
        source: "Mark 13:14 // Matthew 24:15 // Luke 21:20 (NIV)",
        title: "Matthew even copies Mark's '(let the reader understand)'.",
        p: [
          "In Mark 13:14, Jesus is speaking aloud to his disciples—and Mark slips in a parenthetical wink to whoever is <i>reading his scroll</i>: <span class='sc-hl-red'>“(let the reader understand).”</span>",
          "Matthew 24:15 copies that <span class='sc-hl'>exact same written note to the reader</span> in the exact same spot! Meanwhile, Luke drops the cryptic line and spells out what happened in 70 CE: <i>“Jerusalem being surrounded by armies.”</i>"
        ],
        rebuttals: [
          {
            q: "“Couldn't Jesus himself have said ‘let the reader understand’?”",
            ans: [
              "Jesus is speaking <b>out loud</b> to fishermen on the Mount of Olives—there is no “reader” listening to a spoken conversation! That phrase (<i>ὁ ἀναγινώσκων νοείτω</i>) is an unmistakable <b>written author-to-reader aside</b>.",
              "Matthew copying Mark's private editorial wink to the reader proves Matthew had Mark's written Greek text open in front of him—it is impossible from independent eyewitness memory."
            ]
          }
        ],
        visual: {
          kind: "bible-compare",
          banner: "An Editorial Wink Copied Straight Off the Page",
          badge: "Impossible from Eyewitnesses",
          cards: [
            {
              ref: "Mark 13:14",
              tag: "Original Written Aside",
              style: "orig",
              html: "“<mark class='bc-same'>When you see ‘the abomination that causes desolation’</mark> standing where it does not belong—<mark class='bc-edit'>let the reader understand</mark>—<mark class='bc-same'>then let those who are in Judea flee to the mountains.</mark>”",
              note: "Mark's narrator winks directly at the reader of his scroll."
            },
            {
              ref: "Matthew 24:15–16",
              tag: "Copied Mark's Note",
              style: "edited",
              html: "“<mark class='bc-same'>So when you see standing in the holy place ‘the abomination that causes desolation,’</mark> spoken of through the prophet Daniel—<mark class='bc-edit'>let the reader understand</mark>—<mark class='bc-same'>then let those who are in Judea flee to the mountains.</mark>”",
              note: "Matthew adds Daniel's name, yet copies Mark's exact '(let the reader understand)'!"
            },
            {
              ref: "Luke 21:20–21",
              tag: "Post-70 CE Rewrite",
              style: "edited",
              html: "“When you see <mark class='bc-key'>Jerusalem being surrounded by armies</mark>, you will know that its desolation is near. <mark class='bc-same'>Then let those who are in Judea flee to the mountains.</mark>”",
              note: "Luke drops the cryptic aside and translates it into the Roman siege of 70 CE."
            }
          ],
          caption: "<b>Eyewitness Killer:</b> You only copy “(let the reader understand)” when you are reading a scroll.",
          chips: [{ text: "Mark 13:14 → Matt 24:15", style: "red" }, { text: "Written Editorial Note" }]
        }
      },

      {
        num: "05 · Caught Red-Handed",
        nav: "05 Matt 9:9",
        badge: "03:21 – 05:09",
        kicker: "Step 05 · Copying His Own Calling in 3rd Person",
        source: "Mark 2:14 vs Matthew 9:9 · 03:35",
        title: "Matthew copies his own calling… in the third person.",
        p: [
          "In Mark 2:14, Jesus calls <b>Levi</b> at the tax collector's booth. Matthew 9:9 copies the wording almost verbatim, swaps “Levi” to “Matthew,” and keeps it in the <span class='sc-hl-red'>third person</span>: <i>“he saw a man named Matthew…”</i>",
          "Why would an eyewitness who personally met Jesus copy a secondhand 70 CE gospel word-for-word to describe the day he met him?"
        ],
        rebuttals: [
          {
            q: "“Didn't ancient historians like Xenophon & Julius Caesar write about themselves in the 3rd person?”",
            ans: [
              "<b>1. Wrong era:</b> Xenophon wrote centuries earlier (4th–3rd c. BCE)—no author in Matthew's era writes like that.",
              "<b>2. Wrong motive:</b> Julius Caesar (~100 years prior) used the 3rd person as political PR to make his self-reported military battles look unbiased—and Caesar wasn't copying someone else's text word-for-word about his own life!"
            ],
            sub: {
              btn: "↳ Also check Mark 13:2–4 vs Matthew 24:2–3 (End-Times Edit)",
              html: "Written before 70 CE, <b>Mark 13:2–4</b> links the Temple's destruction and the Son of Man's return into <b>one single prophecy</b>. Writing after 70 CE (when the Temple fell without Jesus returning), <b>Matthew 24:2–3</b> splits the disciples' question into <b>three separate events</b>—proving Matthew is editing Mark after the fact."
            }
          }
        ],
        visual: {
          kind: "shot",
          src: "shots/proving-q/03_03m35s.webp",
          cap: "Mark 2:14 vs Matthew 9:9 — Matthew copies Mark's calling of Levi and keeps it in 3rd person.",
          svg: `
            <path class="sc-anno-bg" d="M 775,200 C 875,195 900,235 840,262 C 740,275 510,272 518,238 C 525,212 720,202 785,200"/>
            <path class="sc-anno-line red" d="M 775,200 C 875,195 900,235 840,262 C 740,275 510,272 518,238 C 525,212 720,202 785,200"/>
            <path class="sc-anno-bg d2" d="M 390,222 C 455,140 580,130 685,222"/>
            <path class="sc-anno-line d2" d="M 390,222 C 455,140 580,130 685,222 M 665,218 L 688,224 L 680,201"/>
            <g class="sc-anno-lbl">
              <rect x="405" y="108" width="238" height="34" rx="17" fill="rgba(11,11,13,.92)" stroke="#f08469" stroke-width="1.5"/>
              <text x="524" y="130" text-anchor="middle" fill="#f6a48e" font-family="Inter Tight, sans-serif" font-size="14" font-weight="600">"Levi" → "Matthew" (still 3rd person!)</text>
            </g>`,
          caption: "<b>Proof of Copying:</b> Matthew edits Levi → Matthew and polishes Mark's Greek.",
          chips: [{ text: "Mark 2:14 → Matt 9:9", style: "red" }]
        }
      },

      {
        num: "06 · Matt's Fatigue",
        nav: "06 Matt Fatigue",
        badge: "05:10 – 06:26",
        kicker: "Step 06 · Matthew's Editorial Fatigue",
        source: "Mark 6:14 vs Matthew 14:1 · 05:30",
        title: "The slip-up that proves Mark's scroll was on Matthew's desk.",
        p: [
          "Mark inaccurately calls Herod Antipas <span class='sc-hl-red'>“King Herod”</span>—historically he was a <b>tetrarch</b>, not a king. Matthew knows this and corrects it at the start of the story to <span class='sc-hl'>“Herod the tetrarch”</span> (Matt 14:1).",
          "Yet just eight verses later (Matt 14:9), Matthew accidentally reverts back to calling him <i>“the king.”</i> Scholars call this <b>editorial fatigue</b>—you only slip back into an error when you are actively copying a source that contains it."
        ],
        visual: {
          kind: "shot",
          src: "shots/proving-q/05_05m30s.webp",
          cap: "Editorial fatigue: Mark 6:14 'King Herod' corrected to 'Herod the tetrarch' in Matt 14:1, then reverted in v. 9.",
          svg: `
            <ellipse class="sc-anno-bg" cx="146" cy="186" rx="68" ry="26"/>
            <ellipse class="sc-anno-line red" cx="146" cy="186" rx="68" ry="26"/>
            <path class="sc-anno-bg d2" d="M 218,185 C 310,165 400,195 478,220"/>
            <path class="sc-anno-line d2" d="M 218,185 C 310,165 400,195 478,220 M 458,205 L 481,221 L 453,228"/>
            <g class="sc-anno-lbl">
              <rect x="650" y="195" width="295" height="58" rx="8" fill="rgba(11,11,13,.92)" stroke="#f0c96e" stroke-width="1.5"/>
              <text x="797" y="219" text-anchor="middle" fill="#f0c96e" font-family="Inter Tight, sans-serif" font-size="14" font-weight="600">Fixes Mark's error in v.1…</text>
              <text x="797" y="241" text-anchor="middle" fill="#ece2c8" font-family="Inter Tight, sans-serif" font-size="13">then slips back to "the king" in v.9!</text>
            </g>`,
          caption: "<b>Editorial Fatigue:</b> Reverting to a source's mistake proves the direction of copying (Mark → Matthew).",
          chips: [{ text: "Mark 6:14 → Matt 14:1,9" }]
        }
      },

      {
        num: "07 · Luke's Fatigue",
        nav: "07 Luke Fatigue",
        badge: "Bible Comparison",
        kicker: "Step 07 · Luke's Own Editorial Fatigue Copying Mark",
        source: "Mark 6:31–35 // Luke 9:10–12 (NIV)",
        title: "Luke moves the story to a city—then forgets and calls it a desert.",
        p: [
          "Editorial fatigue doesn't just catch Matthew—it catches <b>Luke</b> too! In Mark 6:31–35, Jesus feeds the 5,000 in a <span class='sc-hl'>remote, uninhabited place</span>, so the disciples naturally say: <i>“This is a remote place… send them to the surrounding villages.”</i>",
          "In Luke 9:10, Luke edits the location to <span class='sc-hl-red'>“a town called Bethsaida.”</span> Yet two verses later (Luke 9:12), Luke copies Mark's dialogue word-for-word—<b>forgetting he just put them inside a town!</b>"
        ],
        visual: {
          kind: "bible-compare",
          banner: "Luke's Copy-Paste Slip-Up (Mark → Luke)",
          badge: "Editorial Fatigue",
          cards: [
            {
              ref: "Mark 6:31–32, 35–36",
              tag: "Consistent Original",
              style: "orig",
              html: "So they went away by themselves in a boat to a <mark class='bc-same'>solitary place</mark>… “<mark class='bc-same'>This is a remote place,</mark>” they said, “and it's already very late. <mark class='bc-same'>Send the people away so that they can go to the surrounding countryside and villages and buy themselves something to eat.</mark>”",
              note: "Makes complete sense in Mark: they are out in the wilderness."
            },
            {
              ref: "Luke 9:10, 12",
              tag: "Edited Setting → Slipped Back!",
              style: "edited",
              html: "Then he took them with him and they withdrew by themselves to <mark class='bc-edit'>a town called Bethsaida</mark>… “<mark class='bc-same'>Send the crowd away so they can go to the surrounding villages</mark> and countryside and find food and lodging, <mark class='bc-edit'>because we are in a remote place here.</mark>”",
              note: "Luke changed the setting to a town in v. 10, then fatigued and copied Mark's 'remote place' in v. 12!"
            }
          ],
          caption: "<b>Direction of Copying:</b> An eyewitness doesn't forget whether they're in a city or a desert two sentences later.",
          chips: [{ text: "Town of Bethsaida → 'remote place'", style: "red" }, { text: "Mark 6 → Luke 9" }]
        }
      },

      {
        num: "08 · Two Donkeys",
        nav: "08 Two Donkeys",
        badge: "Bible Comparison",
        kicker: "Step 08 · Misreading Hebrew Poetry While Editing Mark",
        source: "Mark 11:2, 7 // Zechariah 9:9 // Matthew 21:2, 7",
        title: "Matthew turns Mark's one donkey into two—and has Jesus ride both.",
        p: [
          "In Mark 11 (and Luke 19), Jesus enters Jerusalem riding <span class='sc-hl'>one colt</span>. Matthew copies Mark's story—but tries to tie it to <b>Zechariah 9:9</b>: <i>“riding on a donkey, and on a colt, the foal of a donkey.”</i>",
          "In Hebrew poetry, that's synonymous parallelism (<b>one animal</b> described twice). Misreading the Greek translation literally, Matthew edits Mark's single colt into <span class='sc-hl-red'>two animals (a donkey AND a colt)</span>—and literally has Jesus sit <b>“on them”</b> (<i>ἐπάνω αὐτῶν</i>)!"
        ],
        rebuttals: [
          {
            q: "“Could 'on them' just mean Jesus sat on the cloaks, not on both animals?”",
            ans: [
              "Even if an apologist tries to redirect <i>“on them”</i> to the cloaks, <b>why did Matthew add a second animal in the first place?</b> Mark 11:2, Luke 19:30, and John 12:14 all have <b>only one colt</b>.",
              "Matthew is the <i>only</i> gospel with two animals—and it happens precisely where he quotes Zechariah 9:9 word-for-word. An eyewitness standing in Jerusalem wouldn't invent a second donkey because he misread a Hebrew poetic couplet while editing Mark!"
            ]
          }
        ],
        visual: {
          kind: "bible-compare",
          banner: "One Donkey → Two Donkeys (Zechariah 9:9 Misreading)",
          badge: "Literary Redaction",
          cards: [
            {
              ref: "Mark 11:2, 7",
              tag: "Original · 1 Animal",
              style: "orig",
              html: "“Go to the village ahead of you, and just as you enter it, you will find <mark class='bc-key'>a colt tied there</mark>… Untie <mark class='bc-key'>it</mark> and bring <mark class='bc-key'>it</mark> here.” … When they brought <mark class='bc-key'>the colt</mark> to Jesus and threw their cloaks over <mark class='bc-key'>it</mark>, he sat on <mark class='bc-key'>it</mark>.",
              note: "Mark (and Luke 19 & John 12): Jesus rides a single colt."
            },
            {
              ref: "Matthew 21:2, 5, 7",
              tag: "Edited · 2 Animals!",
              style: "edited",
              html: "“You will find <mark class='bc-edit'>a donkey tied there, with her colt by her</mark>. Untie <mark class='bc-edit'>them</mark> and bring <mark class='bc-edit'>them</mark> to me.” … <i>[Quotes Zech 9:9]</i> … They brought <mark class='bc-edit'>the donkey and the colt</mark> and placed their cloaks on <mark class='bc-edit'>them</mark> for Jesus to sit on <mark class='bc-edit'>them</mark>.",
              note: "Matthew doubles Mark's animal to match his literal misreading of Zechariah 9:9!"
            }
          ],
          caption: "<b>Eyewitness Killer:</b> A scribe editing Mark + Zechariah 9:9 at a desk—not an eyewitness watching a parade.",
          chips: [{ text: "1 colt → donkey + colt", style: "red" }, { text: "Mark 11 → Matt 21" }]
        }
      },

      {
        num: "09 · Raising Christology",
        nav: "09 Christology",
        badge: "Redaction Proof",
        kicker: "Step 09 · Matthew's Theological Agenda to 'Fix' Mark",
        source: "Mark 10:17–18 // Matt 19:16–17 · Mark 6:5 // Matt 13:58",
        title: "Matthew systematically edits Mark to raise Jesus's Christology.",
        p: [
          "Matthew doesn't just copy Mark mechanically—he has a clear <span class='sc-hl'>theological objective</span>: smoothing out passages where Mark's Jesus looks limited, un-divine, or weak.",
          "Watch how Matthew rewrites two famous Markan verses on the left: (1) when Mark's Jesus says <span class='sc-hl-red'>“Why do you call me good? No one is good—except God alone,”</span> Matthew alters <i>both</i> the man's question and Jesus's reply so Jesus never distances himself from God's goodness; (2) Mark's <span class='sc-hl-red'>“He could not do any miracles”</span> becomes Matthew's <span class='sc-hl'>“He did not do many miracles.”</span>"
        ],
        rebuttals: [
          {
            q: "“Maybe Matthew is just paraphrasing harmlessly—not raising Christology?”",
            ans: [
              "Look at the <b>systematic pattern</b> across the entire Gospel of Matthew:",
              "• <b>Mark 8:22–26 (Two-stage healing):</b> Jesus spits on a blind man's eyes and has to try <i>twice</i> because at first the man only sees <i>“people like trees walking.”</i> <b>Both Matthew and Luke completely delete this story.</b>",
              "• <b>Mark 5:30–32 (Ignorance):</b> Mark's Jesus asks <i>“Who touched my clothes?”</i> and keeps looking around. Matthew deletes the question completely so Jesus immediately knows who she is.",
              "• <b>Mark 1:41 / 3:5 (Raw emotion):</b> Mark portrays Jesus feeling anger/indignation; Matthew strips out the embarrassing emotions. The edits only ever move in <b>one direction</b>: from lower, rawer Christology (Mark) to higher, more reverent Christology (Matthew)."
            ]
          }
        ],
        visual: {
          kind: "bible-compare",
          banner: "Redaction in Action: How Matthew 'Fixes' Mark",
          badge: "Higher Christology",
          cards: [
            {
              ref: "Mark 10:17–18 & 6:5",
              tag: "Earlier · Lower Christology",
              style: "orig",
              html: "<b>1.</b> “<mark class='bc-edit'>Good teacher,</mark> what must I do to inherit eternal life?” “<mark class='bc-edit'>Why do you call me good?</mark>” Jesus answered. “<mark class='bc-edit'>No one is good—except God alone.</mark>”<br><br><b>2.</b> <mark class='bc-edit'>He could not do any miracles there</mark>, except lay his hands on a few sick people and heal them.",
              note: "Mark's Jesus distinguishes himself from God's goodness and is unable to perform miracles."
            },
            {
              ref: "Matthew 19:16–17 & 13:58",
              tag: "Later · Edited by Matthew",
              style: "edited",
              html: "<b>1.</b> “<mark class='bc-key'>Teacher, what good thing</mark> must I do to get eternal life?” “<mark class='bc-key'>Why do you ask me about what is good?</mark>” Jesus replied. “<mark class='bc-key'>There is only One who is good.</mark>”<br><br><b>2.</b> And <mark class='bc-key'>he did not do many miracles there</mark> because of their lack of faith.",
              note: "Matthew shifts 'good' from Jesus to the deed, and turns 'could not' (inability) into 'did not' (choice)!"
            }
          ],
          caption: "<b>Direction of Editing:</b> Nobody would edit Matthew down into Mark—Matthew is clearly fixing Mark.",
          chips: [{ text: "could not → did not", style: "red" }, { text: "Why call me good? → What good thing?", style: "ok" }]
        }
      },

      {
        num: "10 · Independent Authors",
        nav: "10 Independence",
        badge: "07:19 – 10:30",
        kicker: "Step 10 · Matthew Didn't Know Luke (and Vice Versa)",
        source: "Seerah Dawah Diagram · Matt 1–2 vs Luke 2–3",
        title: "Matthew & Luke never saw each other's gospels.",
        p: [
          "Whenever Matthew and Luke alter Mark's sequence or remove Jesus's ignorance (like Mark 5:30), they <b>never</b> make the same edit together. And look at the <span class='sc-hl-red'>Black Web</span> on the left: Luke follows Mark in clean, parallel blocks, whereas his overlap with Matthew's non-Markan material is a chaotic crisscrossing web.",
          "Even more decisive: their <b>birth narratives and genealogies</b> are completely incompatible—proving neither author had the other's gospel on his desk."
        ],
        rebuttals: [
          {
            q: "“How do Matthew & Luke's birth narratives prove they didn't know each other?”",
            ans: [
              "• <b>Genealogy:</b> Matthew traces Joseph through <b>Jacob &amp; Solomon</b> (Matt 1:6–16); Luke traces him through <b>Heli &amp; Nathan</b> (Luke 3:23–31).",
              "• <b>10-Year Date Clash:</b> Matthew places Jesus's birth under <b>Herod the Great</b> (who died in 4 BCE); Luke places it during <b>Quirinius's census</b> (6 CE—ten years later!).",
              "• <b>Where did they go?</b> In Matthew, the family lives in a house in Bethlehem and flees to <b>Egypt</b>; in Luke, they live in Nazareth, visit Bethlehem briefly, present Jesus in Jerusalem, and return straight to <b>Nazareth</b>—leaving zero room for Egypt."
            ],
            sub: {
              btn: "↳ What about their Resurrection accounts? (Tatian's Diatessaron)",
              html: "Their resurrection accounts contradict so sharply (staying in Jerusalem in Luke vs. going to Galilee in Matthew) that 2nd-century harmonizer <b>Tatian</b> in the <i>Diatessaron</i> literally had to transplant the end of Luke's saying into Matthew's account to force a harmonization."
            }
          }
        ],
        visual: {
          kind: "shot",
          src: "shots/proving-q/07_09m58s.webp",
          cap: "The Black Web: Luke copies Mark in clean parallel blocks (right), vs chaotic web with Matthew (left).",
          svg: `
            <ellipse class="sc-anno-bg" cx="445" cy="415" rx="62" ry="118"/>
            <ellipse class="sc-anno-line red" cx="445" cy="415" rx="62" ry="118"/>
            <ellipse class="sc-anno-bg d2" cx="556" cy="340" rx="46" ry="110"/>
            <ellipse class="sc-anno-line d2" cx="556" cy="340" rx="46" ry="110"/>
            <g class="sc-anno-lbl">
              <rect x="65" y="345" width="285" height="54" rx="8" fill="rgba(11,11,13,.92)" stroke="#f08469" stroke-width="1.5"/>
              <text x="207" y="368" text-anchor="middle" fill="#f6a48e" font-family="Inter Tight, sans-serif" font-size="14" font-weight="600">Matt ↔ Luke Double Tradition</text>
              <text x="207" y="388" text-anchor="middle" fill="#ece2c8" font-family="Inter Tight, sans-serif" font-size="12.5">Chaotic crisscrossing web</text>
              <rect x="655" y="290" width="275" height="54" rx="8" fill="rgba(11,11,13,.92)" stroke="#f0c96e" stroke-width="1.5"/>
              <text x="792" y="313" text-anchor="middle" fill="#f0c96e" font-family="Inter Tight, sans-serif" font-size="14" font-weight="600">Luke ← Mark</text>
              <text x="792" y="333" text-anchor="middle" fill="#ece2c8" font-family="Inter Tight, sans-serif" font-size="12.5">Clean, orderly parallel blocks</text>
            </g>`,
          caption: "<b>Independence:</b> Luke copies Mark cleanly—he is NOT pulling randomly out of Matthew.",
          chips: [{ text: "Chaotic Matt–Luke Web", style: "red" }, { text: "Incompatible Births & Genealogies" }]
        }
      },

      {
        num: "11 · Interactive Fork",
        nav: "11 Choose Path",
        badge: "Click a Path",
        kicker: "Step 11 · Choose a Hypothesis",
        source: "Interactive Fork · Test All 3 Explanations",
        title: "So where did the 250 shared verses come from?",
        p: [
          "Pause here and test the three competing explanations yourself. Click any path below (or on the visual stage) to see why rival hypotheses collapse—and why <b>Q</b> wins:"
        ],
        visual: {
          kind: "fork",
          eyebrow: "Interactive Decision Fork · Click a Hypothesis",
          question: "Where did the 250 shared verses come from?",
          defaultBranch: "q",
          branches: [
            {
              id: "oral",
              tag: "Path A · Oral Pool",
              title: "Oral Tradition",
              pill: "Path A: Oral Tradition",
              sub: "Both heard spoken sayings circulating orally.",
              status: "dead",
              detailTitle: "✗ Path A Collapses: Oral Tradition Cannot Explain This",
              detailHtml: "Oral storytelling doesn't produce <b>71% word-for-word Greek agreement</b> across ~250 verses (and up to <b>97% verbatim</b> across 60+ consecutive words in Matt 3:7–10 // Luke 3:7–9)—higher than their agreement with written Mark! Even worse, <b>30%–40% of those sayings appear in the exact same relative order</b>. An oral pool has no fixed sequence."
            },
            {
              id: "farrer",
              tag: "Path B · Farrer",
              title: "Luke Copied Matthew",
              pill: "Path B: Farrer (Luke used Matt)",
              sub: "No Q needed—Luke simply read Matthew.",
              status: "dead",
              detailTitle: "✗ Path B Collapses: “A Phantom Q Lurking About”",
              detailHtml: "If Luke simply read Matthew, why did Luke copy Mark cleanly in parallel blocks yet shatter Matthew's speeches into a chaotic <b>Black Web</b>—and ignore Matthew's birth, genealogy, and resurrection accounts? And where did <i>Matthew</i> get his massive non-Markan sayings block? As <b>Alan Kirk</b> notes against Goodacre, even Farrer-leaning scholars end up smuggling in a pre-Matthean sayings source—<i>“a phantom Q lurking about.”</i>",
              img: "shots/proving-q/13_20m45s.webp",
              imgCap: "Alan Kirk, Jesus Tradition, Early Christian Memory, and Gospel Writing — 'One senses a phantom Q lurking about.'"
            },
            {
              id: "q",
              tag: "Path C · Consensus ✓",
              title: "Written Q Source",
              pill: "Path C: Written Q Source ✓",
              sub: "Both independently copied a lost written text.",
              status: "win",
              detailTitle: "✓ Path C: The Q Document (Best-Fit Explanation)",
              detailHtml: "Explains <b>every clue at once</b>: (1) why Matthew &amp; Luke share 71%–97% verbatim Greek in non-Markan sayings, (2) why they keep 30–40% of them in the exact same relative order, (3) why they contradict each other on birth/resurrection and never agree on edits of Mark, and (4) why even Mark overlaps with Q. Keep scrolling for the smoking guns."
            }
          ]
        }
      },

      {
        num: "12 · Verbatim Q Proof",
        nav: "12 Brood of Vipers",
        badge: "Bible Comparison",
        kicker: "Step 12 · 97% Word-for-Word Identical Greek in Q",
        source: "Matthew 3:7–10 // Luke 3:7–9 (NIV)",
        title: "60+ consecutive words—nearly 100% identical.",
        p: [
          "Look at John the Baptist's speech in Matthew 3 and Luke 3—material <span class='sc-hl-red'>completely absent from Mark</span>. Across 60+ consecutive Greek words, Matthew and Luke match at roughly <span class='sc-hl'>97% verbatim</span>!",
          "Overall, the ~250 Double Tradition verses average <b>71% verbatim Greek</b>—6% <i>higher</i> than Matthew and Luke's verbatim agreement with Mark."
        ],
        rebuttals: [
          {
            q: "“If both copied a written Q scroll, why isn't EVERY Q passage 97%–100% verbatim?”",
            ans: [
              "Because authors deliberately reinterpret and soften hard sayings! Look at the <b>Discipleship Saying</b> (Luke 14:26 vs Matthew 10:37):",
              "• <b>Luke 14:26 (original Q):</b> <i>“If anyone comes to me and does not <b>hate</b> father and mother… cannot be my disciple.”</i>",
              "• <b>Matthew 10:37 (softened):</b> <i>“Anyone who <b>loves</b> their father or mother <b>more than me</b> is not worthy of me.”</i>",
              "Same source, softer theology—which is why Q passages range from ~20% to ~97% verbatim, averaging ~71%."
            ]
          }
        ],
        visual: {
          kind: "bible-compare",
          banner: "John the Baptist's Speech (Not in Mark)",
          badge: "~97% Verbatim Greek",
          cards: [
            {
              ref: "Matthew 3:7–10",
              tag: "Double Tradition (Q)",
              style: "orig",
              html: "“<mark class='bc-same'>You brood of vipers! Who warned you to flee from the coming wrath? Produce fruit in keeping with repentance. And do not</mark> think you can <mark class='bc-same'>say to yourselves, ‘We have Abraham as our father.’ I tell you that out of these stones God can raise up children for Abraham. The ax is already at the root of the trees, and every tree that does not produce good fruit will be cut down and thrown into the fire.</mark>”",
              note: "Virtually identical word-for-word to Luke—even down to rare Greek syntax."
            },
            {
              ref: "Luke 3:7–9",
              tag: "Double Tradition (Q)",
              style: "orig",
              html: "“<mark class='bc-same'>You brood of vipers! Who warned you to flee from the coming wrath? Produce fruit in keeping with repentance. And do not</mark> begin to <mark class='bc-same'>say to yourselves, ‘We have Abraham as our father.’ For I tell you that out of these stones God can raise up children for Abraham. The ax is already at the root of the trees, and every tree that does not produce good fruit will be cut down and thrown into the fire.</mark>”",
              note: "Only 2 minor words differ across the entire speech. Impossible from oral memory."
            }
          ],
          caption: "<b>Exact-Word Copying:</b> 60+ consecutive words matching almost 1-to-1 proves a written Greek Q text.",
          chips: [{ text: "~97% Verbatim Match", style: "ok" }, { text: "Absent from Mark" }]
        }
      },

      {
        num: "13 · Written Sequence",
        nav: "13 Sequence",
        badge: "11:55 – 14:12",
        kicker: "Step 13 · 30%–40% Identical Relative Sequence",
        source: "Kloppenborg (2000), p. 59 · Alan Kirk · 12:42",
        title: "Five separate scenes in Luke—in the exact order of Matthew 10.",
        p: [
          "Even though Matthew and Luke plug Q sayings into totally different places in Mark's framework, they keep the <b>same relative sequence</b> across 30%–40% of Q (Alan Kirk: <span class='sc-hl'>27 of 67 pericopes</span>).",
          "Look at the five arrows on the left: five Q sayings compiled into one speech in <b>Matthew 10</b> appear across five totally separate scenes in <b>Luke 6, 12, 14, and 17</b>—in the <i>exact same order</i>. Both authors were scanning down the same written scroll."
        ],
        visual: {
          kind: "shot",
          src: "shots/proving-q/09_12m32s.webp",
          cap: "Kloppenborg, Excavating Q (2000), p. 59 — Matthew 10 compiled speech vs 5 separate scenes in Luke in identical order.",
          svg: `
            <rect class="sc-anno-bg" x="380" y="128" width="235" height="278" rx="16"/>
            <rect class="sc-anno-line" x="380" y="128" width="235" height="278" rx="16"/>
            <g class="sc-anno-lbl">
              <rect x="278" y="425" width="444" height="44" rx="22" fill="rgba(11,11,13,.92)" stroke="#f0c96e" stroke-width="1.5"/>
              <text x="500" y="452" text-anchor="middle" fill="#f0c96e" font-family="Inter Tight, sans-serif" font-size="14.5" font-weight="600">5 separate scenes in Luke — exact same order as Matt 10!</text>
            </g>`,
          caption: "<b>Written Proof:</b> An unfixed oral pool has no sequence. Both authors scanned a written text.",
          chips: [{ text: "40% Order (27/67)" }, { text: "Kloppenborg p. 59" }]
        }
      },

      {
        num: "14 · Mark–Q Overlaps",
        nav: "14 Doublets",
        badge: "14:13 – 15:40",
        kicker: "Step 14 · The Beelzebul Doublet in Matthew",
        source: "Matt 9:32–34 // Mark 3:22 // Matt 12:22–24 · 15:20",
        title: "Why Matthew tells the exact same story twice.",
        p: [
          "<b>H. T. Fleddermann</b> (<i>Mark and Q</i>, 1995) counts roughly <span class='sc-hl'>1/5 of Q</span> overlapping with Mark. Because both sources contain the Beelzebul exorcism controversy, Matthew ends up recording it <b>twice</b> (a doublet):",
          "First in <b>Matthew 9:32–34</b> directly from <b>Q</b>, and again in <b>Matthew 12:22–24</b> where he blends <b>Mark 3:22</b> together with <b>Q</b> a second time."
        ],
        visual: {
          kind: "shot",
          src: "shots/proving-q/10_15m05s.webp",
          cap: "A doublet in Matthew: Matt 9:32–34 (from Q) + Mark 3:22 blended again into Matt 12:22–24.",
          svg: `
            <path class="sc-anno-bg" d="M 355,395 C 430,455 600,455 690,390"/>
            <path class="sc-anno-line" d="M 355,395 C 430,455 600,455 690,390 M 672,386 L 693,388 L 683,407"/>
            <g class="sc-anno-lbl">
              <rect x="330" y="454" width="340" height="36" rx="18" fill="rgba(11,11,13,.92)" stroke="#f0c96e" stroke-width="1.5"/>
              <text x="500" y="477" text-anchor="middle" fill="#f0c96e" font-family="Inter Tight, sans-serif" font-size="14" font-weight="600">Same Q saying used TWICE in Matthew!</text>
            </g>`,
          caption: "<b>Doublets:</b> Having both Mark and Q on his desk causes Matthew to duplicate overlapping stories.",
          chips: [{ text: "1/5 of Q in Mark" }, { text: "Beelzebul Doublet" }]
        }
      },

      {
        num: "15 · Greek Smoking Gun",
        nav: "15 Mark Used Q",
        badge: "15:41 – 19:40",
        kicker: "Step 15 · Even Mark Copied Q",
        source: "Fleddermann (1995), p. 29 · Mark 1:2 // Q 7:27",
        title: "One rare Greek word proves Q predates Mark.",
        p: [
          "In <b>Mark 1:2</b> and <b>Q 7:27</b> (Matt 11:10), both merge Exodus 23:20 + Malachi 3:1 from the Septuagint—yet both replace the LXX verb with the exact same rare Greek phrase <span class='sc-hl'>κατασκευάσει τὴν ὁδόν σου</span> (<i>“prepare your way”</i>) and alter <i>“my way”</i> to <i>“your way.”</i>",
          "The smoking gun? <span class='sc-hl-red'>Mark erroneously attributes the entire quote to Isaiah</span>—and presupposes Jesus speaking about John before introducing John! If Mark had crafted this Exodus + Malachi conflation himself, he would know it wasn't from Isaiah. <b>Mark inherited it from Q.</b>"
        ],
        rebuttals: [
          {
            q: "“Is there a second proof that Mark depended on Q?”",
            ans: [
              "<b>Yes — Mark splits Q 12:8–9:</b> Q 12:8–9 (Luke 12:8–9) has a balanced <b>positive half</b> (acknowledge me → acknowledged) and <b>negative half</b> (disown me → disowned).",
              "In <b>Mark 8:38</b>, Mark extracts <i>only the negative half</i> (<i>“ashamed of me”</i>) into his passion prediction—then, knowing the original Q saying had a positive counterpart, invents a brand-new positive half right afterward in <b>Mark 9:1</b>."
            ]
          }
        ],
        visual: {
          kind: "shot",
          src: "shots/proving-q/11_16m40s.webp",
          cap: "H. T. Fleddermann, Mark and Q (1995), p. 29 — rare non-LXX Greek phrase shared by Mark 1:2 and Q 7:27.",
          svg: `
            <rect class="sc-anno-bg" x="384" y="228" width="424" height="58" rx="12"/>
            <rect class="sc-anno-line" x="384" y="228" width="424" height="58" rx="12"/>
            <path class="sc-anno-bg d2" d="M 600,295 L 600,374"/>
            <path class="sc-anno-line d2" d="M 600,295 L 600,374 M 588,358 L 600,377 L 612,358"/>
            <g class="sc-anno-lbl">
              <rect x="384" y="384" width="432" height="52" rx="8" fill="rgba(11,11,13,.92)" stroke="#f08469" stroke-width="1.5"/>
              <text x="600" y="406" text-anchor="middle" fill="#f6a48e" font-family="Inter Tight, sans-serif" font-size="14" font-weight="600">Mark misattributes Exod 23:20 + Mal 3:1 to "Isaiah"!</text>
              <text x="600" y="425" text-anchor="middle" fill="#ece2c8" font-family="Inter Tight, sans-serif" font-size="12.5">He didn't craft this Greek conflation—he copied it from Q.</text>
            </g>`,
          caption: "<b>Q Predates Mark:</b> Rare non-LXX Greek + Isaiah misattribution proves Q → Mark.",
          chips: [{ text: "Fleddermann (1995)", style: "red" }, { text: "Mark 1:2 ← Q 7:27" }]
        }
      },

      {
        num: "16 · Verdict",
        nav: "16 Verdict",
        badge: "19:41 – 22:40",
        kicker: "Step 16 · The Complete Source Map",
        source: "Kloppenborg · Fleddermann · Alan Kirk · Francis Watson (2013)",
        title: "Why Q remains the default in New Testament scholarship.",
        p: [
          "Put every forensic clue together: Mark came first (~70 CE); Matthew and Luke copied Mark word-for-word (even mid-sentence narrator asides), with Matthew systematically raising Christology and fixing Mark's embarrassments.",
          "Yet Matthew and Luke never saw each other's gospels—while sharing ~250 non-Markan sayings at 71%–97% verbatim Greek in 30–40% identical order, with even Mark drawing on Q. As Farrer-proponent <b>Francis Watson (2013)</b> concedes, Q remains the <span class='sc-hl-ok'>default scholarly position</span>—giving historians multiple independent attestation to the earliest written layer of Jesus's teachings."
        ],
        visual: {
          kind: "flow",
          nodes: [
            { title: "Q Document (~50s CE)", sub: "Earliest written sayings source (~250 verses · multiple independent attestation)", hi: true },
            { arrow: "↓ ~1/5 of Q overlaps into Mark (e.g., Mark 1:2 // Q 7:27) ↓" },
            { title: "Gospel of Mark (~70 CE)", sub: "Primary narrative framework (~661 verses · lower, rawer Christology)" },
            { arrow: "↙ Copied independently by both (with distinct edits) ↘" },
            {
              row: [
                { title: "Gospel of Matthew", sub: "~90% of Mark + Q + M · raises Christology" },
                { title: "Gospel of Luke", sub: "~50% of Mark + Q + L · separate birth & scenes" }
              ]
            }
          ],
          caption: "<b>Two-Source / Q-Priority Model:</b> Explains every verbatim match, redaction, doublet, and contradiction.",
          chips: [{ text: "Scholarly Default", style: "ok" }, { text: "Multiple Attestation" }]
        }
      }
    ]
  }
});
