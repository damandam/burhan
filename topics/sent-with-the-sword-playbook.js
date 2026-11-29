/* Flagship Tactical Debate Playbook: “I was sent with the sword” (Musnad Aḥmad 5114–5115 · Isnad Atlas #2585)
   Fact-checked against Isnad Atlas Tradition #2585, Musnad Aḥmad ed. Shuʿayb al-Arnaʾūṭ (9/123–127, 9/478),
   Bashshār ʿAwwād Maʿrūf's al-Musnad al-Muṣannaf al-Muʿallal (15/274–275 #7692), Ibn Abī Ḥātim's al-ʿIlal (3/388),
   al-Dāraquṭnī's al-ʿIlal (9/272), al-Haythamī's Majmaʿ al-Zawāʾid (10/271), Ibn Ḥajar's Fatḥ al-Bārī (6/98),
   Ibn Rajab's al-Ḥikam al-Jadīrah bil-Idhāʿah, Ibn Taymiyyah's Majmūʿ al-Fatāwā (28/263), and al-Albānī's Irwāʾ (5/109). */
(function () {
  'use strict';

  const CR_MAIN = 'Isnad Atlas · Tradition #2585 · Musnad Aḥmad 9/123–126 · Fatḥ al-Bārī 6/98 · Averroes · #schwert-und-sperr-kriegsbeute';
  const LINK_SHAMELA = 'https://shamela.ws/book/25794/4005';
  const LINK_AV1 = 'https://discord.com/channels/1275832106949283962/1275853561691111495';

  const SHOT_ARNAUT_5115 = {
    src: 'shots/sword-2585-arnaut-5115.webp',
    cap: 'Musnad Aḥmad ed. Shuʿayb al-Arnaʾūṭ 9/126 (#5115): grades Ibn Thawbān’s chain ḍaʿīf (fn. 1) and dismantles the Anas route (ḍaʿīf jiddan, lacks “sword”) and al-Ḥasan al-Baṣrī’s mursal (“like the wind—weak”).'
  };
  const SHOT_ARNAUT_5114 = {
    src: 'shots/sword-2585-arnaut-5114.webp',
    cap: 'Musnad Aḥmad ed. al-Arnaʾūṭ 9/124 (#5114): notes Imām Aḥmad flagged munkar reports from Ibn Thawbān (“and this is one of them”), al-Bukhārī’s passive tamrīḍ citation without “sword,” and the 3 hidden defects (ʿilal) in al-Ṭaḥāwī’s al-Walīd → al-Awzāʿī chain.'
  };
  const SHOT_BASHSHAR = {
    src: 'shots/sword-2585-bashshar-7692.webp',
    cap: 'Bashshār ʿAwwād Maʿrūf et al., al-Musnad al-Muṣannaf al-Muʿallal 15/274–275 (#7692): “We say: its isnād is weak (ḍaʿīf) due to the weakness of ʿAbd al-Raḥmān ibn Thābit ibn Thawbān al-ʿAnsī al-Dimashqī.”'
  };
  const SHOT_ROUTES = {
    src: 'shots/sword-2585-wording-routes.webp',
    cap: 'Isnad Atlas Tradition #2585: structural failure of the mursal routes and word-level isolation of “with the sword so that Allah might be worshipped alone with no partner” in Ibn Thawbān’s lone strand.'
  };

  /* Sub-branch 1A: Deep-dive on the 5 alleged corroborating routes (shawāhid / mutābaʿāt) */
  const subBranchShawahid = {
    optWho: 'Watch out · if they press on corroboration',
    optLabel: '“Don’t the supporting routes (al-Awzāʿī, Ṭāwūs, al-Ḥasan, Anas, Ḥudhayfah) raise ‘sent with the sword’ to ṣaḥīḥ?”',
    they: 'Even if Ibn Thawbān had memory flaws, multiple corroborating chains—from al-Awzāʿī, Ṭāwūs, al-Ḥasan al-Baṣrī, Anas ibn Mālik, and Ḥudhayfah—confirm the hadith and raise it to authentic (ṣaḥīḥ li-ghayrihi).',
    we: 'Check every single one of those five witnesses in the ʿilal books: none of them independently establishes “sent with the sword until Allah alone is worshipped.” Two don’t even contain the word “sword,” two are broken mursals with obscure narrators that omit the “until Allah alone is worshipped” clause, and al-Ṭaḥāwī’s al-Awzāʿī chain suffers from al-Walīd ibn Muslim’s tadlīs al-taswiyah!',
    more: {
      h: 'Route-by-Route Audit of All Five Alleged Witnesses',
      facts: [
        ['1. al-Walīd → al-Awzāʿī (al-Ṭaḥāwī 231)', '3 defects (ʿilal): al-Walīd’s tadlīs al-taswiyah dropping Ibn Thawbān (Arnaʾūṭ 9/124–125; al-ʿAdawī)'],
        ['2. Ṭāwūs mursal (Ibn Abī Shaybah 18869)', 'Broken (missing Companion) + obscure Saʿīd ibn Jābir/Jabalah + omits “until Allah is worshipped”'],
        ['3. al-Ḥasan mursal (Saʿīd b. Manṣūr 2210)', 'Broken (“like the wind—weak”) + mudallis Ismāʿīl b. ʿAyyāsh + omits “until Allah is worshipped”'],
        ['4. Anas route (Ibn ʿAdī / Akhbār Iṣbahān)', 'Very weak (ḍaʿīf jiddan, accused forger Bishr b. al-Ḥusayn) AND lacks the word “sword” altogether'],
        ['5. Ḥudhayfah route (al-Bazzār 144)', 'Covers ONLY the final 4 words (“whoever imitates a people is one of them”)']
      ],
      visual: {
        kind: 'compare',
        left: {
          title: 'What Polemicists Assume',
          items: [
            'Five independent Companion chains all repeat “sent with the sword until Allah alone is worshipped”',
            'al-Bukhārī authenticated the full sword hadith in his Ṣaḥīḥ'
          ]
        },
        right: {
          title: 'What the Primary Texts Actually Contain',
          items: [
            '“Until Allah alone is worshipped with no partner” appears ONLY in Ibn Thawbān’s single strand',
            'Anas route: very weak + NO word “sword”; Ḥudhayfah route: ONLY “whoever imitates a people”',
            'al-Bukhārī (Jihād, bāb 88) OMITTED “sent with the sword” and used the weak passive wa-yudhkaru!'
          ]
        }
      },
      shots: [SHOT_ARNAUT_5114, SHOT_ROUTES],
      p: [
        '1. al-Ṭaḥāwī’s al-Walīd ibn Muslim → al-Awzāʿī route (Sharḥ Mushkil al-Āthār 231): Although al-Dāraquṭnī (al-ʿIlal 9/272 #1754) called al-Walīd’s chain “correct” relative to Ṣadaqah ibn ʿAbd Allāh’s bogus Abū Hurayrah version (which Duḥaym in ʿIlal Ibn Abī Ḥātim 3/388 dismissed as “nothing,” affirming al-Awzāʿī’s real narration was the mursal of Ṭāwūs), Shuʿayb al-Arnaʾūṭ (Musnad 9/124–125; Abū Dāwūd 6/144) and Muṣṭafā al-ʿAdawī (Silsilat al-Fawāʾid 11/388) expose its glaring defect: al-Walīd ibn Muslim was notorious for tadlīs al-taswiyah—dropping weak teachers like Ibn Thawbān above al-Awzāʿī without stating explicit audition—alongside errors of Abū Umayyah al-Ṭarsūsī.',
        '2. The Mursal of Ṭāwūs ibn Kaysān (Muṣannaf Ibn Abī Shaybah 18869, 32314): Lacks a Companion (mursal) and runs through Saʿīd ibn Jābir al-Ruʿaynī (or Saʿīd ibn Jabalah, status unknown/obscure). Crucially, compare its Arabic matn: «اللَّهَ بَعَثَنِي بِالسَّيْفِ بَيْنَ يَدَيِ السَّاعَةِ، وَجُعِلَ رِزْقِي تَحْتَ ظِلِّ رُمْحِي...»—it completely LACKS the clause «حَتَّى يُعْبَدَ اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ» (“so that Allah might be worshipped alone with no partner”)!',
        '3. The Mursal of al-Ḥasan al-Baṣrī (Sunan Saʿīd ibn Manṣūr 2210 / 2370): Fails continuity (as Arnaʾūṭ 9/126 notes, “the mursal reports of al-Ḥasan are like the wind—weak”), contains ʿanʿanah from the mudallis Ismāʿīl ibn ʿAyyāsh plus Abān ibn Sulaymān / unidentified Abū ʿUmayr al-Ṣūrī, and LIKEWISE omits «حَتَّى يُعْبَدَ اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ»!',
        '4. The Anas & Ḥudhayfah routes & Ibn Abī Shaybah 32319: Ibn ʿAdī’s report from Anas is very weak (ḍaʿīf jiddan) due to Bishr ibn al-Ḥusayn al-Aṣbahānī (accused of fabrication; Mīzān al-Iʿtidāl 1/315–316) AND lacks the word “sword” («وليس فيه لفظ السيف»). Al-Bazzār’s (#144) and al-Ṭabarānī’s report from Ḥudhayfah contains ONLY “Whoever imitates a people is one of them.” Even Ibn Thawbān’s own parallel transmission in Ibn Abī Shaybah 32319 omits the opening sword clause—just as Imām al-Bukhārī omitted it in Ṣaḥīḥ al-Bukhārī (Kitāb al-Jihād, bāb 88)!'
      ],
      quotes: [
        {
          by: 'Shuʿayb al-Arnaʾūṭ (Musnad Aḥmad 9/124–125) on al-Walīd’s tadlīs al-taswiyah',
          ar: 'ثُمَّ إِنَّ الوَلِيدَ يُدَلِّسُ تَدْلِيسَ التَّسْوِيَةِ ... فَلَعَلَّهُ سَمِعَهُ مِنْهُ فَدَلَّسَهُ الوَلِيدُ وَأَسْقَطَ ابْنَ ثَوْبَانَ ... فَهَذِهِ العِلَلُ الثَّلَاثَةُ مُجْتَمِعَةً لَا يُمْكِنُ مَعَهَا تَقْوِيَةُ الحَدِيثِ المَرْفُوعِ بِمُتَابَعَةِ الأَوْزَاعِيِّ لِعَبْدِ الرَّحْمَنِ بْنِ ثَابِتِ بْنِ ثَوْبَانَ',
          en: 'Moreover, al-Walīd practices tadlīs al-taswiyah… perhaps [al-Awzāʿī] heard it from [Ibn Thawbān], and al-Walīd concealed it and dropped Ibn Thawbān… With these three defects combined, the raised hadith cannot be strengthened by al-Awzāʿī’s follow-up to ʿAbd al-Raḥmān ibn Thābit ibn Thawbān.',
          ref: 'Musnad Aḥmad, ed. al-Arnaʾūṭ 9/124–125'
        },
        {
          by: 'Duḥaym al-Dimashqī (d. 245 AH), quoted in Ibn Abī Ḥātim’s al-ʿIlal 3/388',
          ar: 'هَذَا الحديثُ ليسَ بشيء؛ الحديثُ حديثُ الأوزاعيِّ، عَنْ سَعِيدِ بْنِ جَبَلَة، عَنْ طَاوُسٍ، عَنِ النبيِّ ﷺ، يعني مرسلاً',
          en: 'This [connected Abū Hurayrah] hadith is nothing; the preserved hadith is that of al-Awzāʿī, from Saʿīd ibn Jabalah, from Ṭāwūs, from the Prophet ﷺ—meaning mursal.',
          ref: 'Ibn Abī Ḥātim, al-ʿIlal 3/388'
        },
        {
          by: 'Shuʿayb al-Arnaʾūṭ (Musnad Aḥmad 9/126) on the Anas & al-Ḥasan routes',
          ar: 'عَنْ أَنَسٍ رَفَعَهُ. وَلَيْسَ فِيهِ لَفْظُ السَّيْفِ، وَإِسْنَادُهُ ضَعِيفٌ جِدًّا، فِيهِ بِشْرُ بْنُ الحُسَيْنِ الأَصْبَهَانِيُّ مُجْمَعٌ عَلَى ضَعْفِهِ ... وَعَنِ الحَسَنِ البَصْرِيِّ مُرْسَلًا عِنْدَ سَعِيدِ بْنِ مَنْصُورٍ فِي "سُنَنِهِ" (٢٣٧٠)، وَمَرَاسِيلُ الحَسَنِ شِبْهُ الرِّيحِ، ضِعَافٌ',
          en: 'From Anas as marfūʿ: it does NOT contain the word “sword,” and its isnād is very weak; in it is Bishr ibn al-Ḥusayn al-Aṣbahānī, whose weakness is unanimously agreed upon… And from al-Ḥasan al-Baṣrī as a mursal in Saʿīd ibn Manṣūr’s Sunan (2370)—and the mursals of al-Ḥasan are like the wind: weak.',
          ref: 'Musnad Aḥmad, ed. al-Arnaʾūṭ 9/126'
        }
      ],
      src: [
        'Musnad Aḥmad, ed. Shuʿayb al-Arnaʾūṭ 9/124–126',
        'Ibn Abī Ḥātim, al-ʿIlal 3/388 (verdict of Duḥaym)',
        'al-Dāraquṭnī, al-ʿIlal 9/272 (#1754)',
        'Muṣannaf Ibn Abī Shaybah 18869, 32314, 32319; Sunan Saʿīd ibn Manṣūr 2210',
        'al-Kurdī / Muṣṭafā al-ʿAdawī, Silsilat al-Fawāʾid 11/388'
      ],
      credit: CR_MAIN,
      link: LINK_SHAMELA
    },
    next: []
  };

  /* Branch 1: Scholarly split (al-Albānī / Ibn Taymiyyah / Ibn Ḥajar vs. Aḥmad / al-Nasāʾī / Arnaʾūṭ / Bashshār) */
  const branchGradingSplit = {
    optWho: 'Watch out · if they say',
    optLabel: '“al-Albānī, Aḥmad Shākir, Ibn Taymiyyah & Ibn Ḥajar graded it ṣaḥīḥ or ḥasan—you can’t dismiss it!”',
    they: 'Major Sunni authorities—including Ibn Taymiyyah, al-Dhahabī, Ibn Ḥajar, Aḥmad Shākir, and al-Albānī (Irwāʾ al-Ghalīl 1269)—graded this hadith ḥasan or ṣaḥīḥ!',
    we: 'Yes—Sunni hadith specialists are genuinely divided over it, and we state both sides transparently! Those who graded it ḥasan treated Ibn Thawbān as “truthful though erring” reinforced by mursals; those who graded it ḍaʿīf—led by Imām Aḥmad’s own jarḥ of Ibn Thawbān, Shuʿayb al-Arnaʾūṭ, and Bashshār ʿAwwād Maʿrūf—showed that Ibn Thawbān cannot carry uncorroborated munkar phrasing alone. Either way, you lose: if ḍaʿīf, the wording fails; if ḥasan, the very scholars you just invoked (Ibn Taymiyyah, Ibn Ḥajar, Ibn Rajab) prove it forbids forced conversion!',
    more: {
      h: 'Why Classical & Modern Hadith Critics Split Over Ibn Thawbān (#4327)',
      facts: [
        ['Pivot Narrator', 'ʿAbd al-Raḥmān b. Thābit b. Thawbān al-Dimashqī (d. 165 AH)'],
        ['Critics Who Weakened Him', 'Imām Aḥmad (“munkar hadiths”), al-Nasāʾī (“ḍaʿīf / not thiqah”), Ibn Maʿīn, al-ʿUqaylī'],
        ['Critics Who Accepted Him', 'Ibn al-Madīnī, Abū Ḥātim, Duḥaym (with caveat: memory changed late in life)'],
        ['al-Haythamī (Majmaʿ 9379, 9897)', 'Explicitly mixed/neutral: records both the tawthīq and Imām Aḥmad’s taḍʿīf'],
        ['Modern Critical Editors', 'Arnaʾūṭ & Bashshār Maʿrūf: ḍaʿīf · al-Albānī & al-ʿAdawī: ḥasan / ṣaḥīḥ li-shawāhidihi']
      ],
      visual: {
        kind: 'compare',
        left: {
          title: 'Why Arnaʾūṭ & Bashshār Grade It Ḍaʿīf',
          items: [
            'Imām Aḥmad himself said of Ibn Thawbān: “His hadiths are munkar” and “he was not strong”',
            'al-Nasāʾī graded him “ḍaʿīf / not thiqah,” and Ibn Ḥajar noted he erred and deteriorated late in life (taghayyara bi-ākhirihi)',
            'In uṣūl, a sadūq narrator who errs cannot establish sweeping polemical wording where he stands alone'
          ]
        },
        right: {
          title: 'Why Ibn Taymiyyah, Ibn Ḥajar & al-Albānī Grade It Ḥasan',
          items: [
            'Ibn al-Madīnī, Abū Dāwūd, and Abū Ḥātim considered Ibn Thawbān upright (lā baʾsa bihi / mustaqīm)',
            'Ibn Ḥajar (Fatḥ 6/98), al-Albānī (Irwāʾ 5/109), and al-ʿAdawī bolstered his chain via the mursal witnesses',
            'Crucially: EVERY scholar on this side explains the matn in harmony with Q. 2:256 & jizyah law!'
          ]
        }
      },
      shots: [SHOT_BASHSHAR, SHOT_ARNAUT_5115],
      p: [
        '1. Imām Aḥmad weakened the key narrator in his own Musnad: Every connected chain of this tradition in Musnad Aḥmad (5114, 5115, 5667), Muṣannaf Ibn Abī Shaybah (18833, 32319), and Sunan Abī Dāwūd (4031, imitation clause only) funnels through ʿAbd al-Raḥmān ibn Thābit ibn Thawbān (d. 165 AH). Imām Aḥmad ibn Ḥanbal himself stated: «أَحَادِيثُهُ مَنَاكِيرُ» (“His hadiths are objectionable/munkar”) and «لَمْ يَكُنْ بِالقَوِيِّ فِي الحَدِيثِ» (“He was not strong in hadith”). Al-Nasāʾī likewise judged him «ضَعِيفٌ» (“weak”) and «لَيْسَ بِثِقَةٍ» (“not trustworthy”), while Ibn Ḥajar summarized him in Taqrīb al-Tahdhīb as «صَدُوقٌ زَاهِدٌ يُخْطِئُ وَرُمِيَ بِالقَدَرِ وَتَغَيَّرَ بِأَخَرَةٍ» (“a truthful ascetic who errs, was accused of Qadarism, and whose memory deteriorated late in life”).',
        '2. Accurate report of al-Haythamī (Majmaʿ al-Zawāʾid #9379 & #9897): Rather than issuing a one-sided verdict, Nūr al-Dīn al-Haythamī (d. 807 AH) recorded the exact split: “In it is ʿAbd al-Raḥmān ibn Thābit ibn Thawbān, whom Ibn al-Madīnī, Abū Ḥātim, and others declared trustworthy, while Aḥmad and others declared him weak; the rest of its narrators are trustworthy.”',
        '3. Methodological Catch-22 for the Critic: Even Muṣṭafā al-ʿAdawī initially weakened Ibn Thawbān’s chain in his critical edition of ʿAbd ibn Ḥumayd’s al-Muntakhab (#846) before later judging the overall report ḥasan through witnesses (Silsilat al-Fawāʾid 11/388). If a polemicist appeals to Ibn Taymiyyah, Ibn Ḥajar, Ibn Rajab, or al-Albānī to authenticate the hadith, they cannot cherry-pick those scholars’ grading while throwing out their explanation of its Arabic grammar and legal meaning!'
      ],
      quotes: [
        {
          by: 'al-Haythamī (d. 807 AH), Majmaʿ al-Zawāʾid 10/271 (#9379 & #9897)',
          ar: 'رَوَاهُ أَحْمَدُ، وَفِيهِ عَبْدُ الرَّحْمَنِ بْنُ ثَابِتِ بْنِ ثَوْبَانَ، وَثَّقَهُ ابْنُ المَدِينِيِّ وَأَبُو حَاتِمٍ وَغَيْرُهُمَا وَضَعَّفَهُ أَحْمَدُ وَغَيْرُهُ، وَبَقِيَّةُ رِجَالِهِ ثِقَاتٌ',
          en: 'Aḥmad narrated it. In its chain is ʿAbd al-Raḥmān ibn Thābit ibn Thawbān, whom Ibn al-Madīnī, Abū Ḥātim, and others declared trustworthy, while Aḥmad and others declared him weak; the rest of its narrators are trustworthy.',
          ref: 'Majmaʿ al-Zawāʾid #9379, #9897'
        },
        {
          by: 'al-Albānī (d. 1420 AH), Irwāʾ al-Ghalīl 5/109 (#1269)',
          ar: 'وَهَذَا إِسْنَادٌ حَسَنٌ رِجَالُهُ كُلُّهُمْ ثِقَاتٌ غَيْرَ ابْنِ ثَوْبَانَ هَذَا، فَفِيهِ خِلَافٌ، وَقَالَ الحَافِظُ فِي "التَّقْرِيبِ": "صَدُوقٌ، يُخْطِئُ، وَتَغَيَّرَ بِآخِرِهِ"',
          en: 'This is a good (ḥasan) chain; all its men are trustworthy except this Ibn Thawbān, concerning whom there is disagreement. Al-Ḥāfiẓ [Ibn Ḥajar] said in al-Taqrīb: “Truthful, errs, and his memory deteriorated at the end of his life.”',
          ref: 'Irwāʾ al-Ghalīl 5/109, no. 1269'
        }
      ],
      src: [
        'Ibn Ḥajar, Tahdhīb al-Tahdhīb & Taqrīb al-Tahdhīb (biography of ʿAbd al-Raḥmān b. Thābit b. Thawbān)',
        'al-Haythamī, Majmaʿ al-Zawāʾid #9379 & #9897 (10/271)',
        'Bashshār ʿAwwād Maʿrūf, al-Musnad al-Muṣannaf al-Muʿallal 15/274–275 (#7692)',
        'al-Albānī, Irwāʾ al-Ghalīl 5/109 (#1269)'
      ],
      credit: CR_MAIN,
      link: LINK_SHAMELA
    },
    next: [subBranchShawahid]
  };

  /* Branch 2: Exegetical refutation — Even if ḥasan, does it teach forced conversion? */
  const branchForcedConversion = {
    optWho: 'Watch out · if they say',
    optLabel: '“Assume it IS authentic—doesn’t ‘until Allah alone is worshipped’ command forced conversion?”',
    they: 'Take the scholars who accept the hadith: it literally says “I was sent with the sword… until Allah alone is worshipped with no partner.” That is an open mandate to convert all non-Muslims by force!',
    we: 'Read literally ten words further in the VERY SAME sentence: “and humiliation and lowliness were placed upon whoever opposes my command” (echoing Q. 9:29 on the jizyah covenant). As Ibn Rajab al-Ḥanbalī and Ibn Taymiyyah point out, that third clause proves out of the hadith’s own mouth that non-Muslims who refuse Islam are NOT killed or forcibly converted—they retain their religion under legal covenant!',
    more: {
      h: 'How the Hadith’s Own Third Clause Refutes “Forced Conversion” (Ibn Rajab & Ibn Taymiyyah)',
      facts: [
        ['Internal Proof in Clause 3', 'Non-Muslims who do not accept Islam remain alive in their own faith under treaty/jizyah'],
        ['Qurʾānic Foundation', 'Q. 2:256 (“No compulsion in religion”); Q. 10:99; Q. 60:8; Q. 22:39–40'],
        ['Monograph on This Hadith', 'Ibn Rajab al-Ḥanbalī (d. 795 AH), al-Ḥikam al-Jadīrah bil-Idhāʿah'],
        ['Historical Reality', '13 Makkan years without a sword; Jewish, Christian & Zoroastrian communities protected for 14 centuries']
      ],
      visual: {
        kind: 'compare',
        left: {
          title: 'If the Hadith Meant “Convert Everyone by Force”',
          items: [
            'Violates Qurʾān 2:256 (“There is no compulsion in religion”) and Q. 10:99 (“Would you compel people until they become believers?”)',
            'No non-Muslim could ever legally pay jizyah or hold a peace treaty while worshipping in churches or synagogues',
            'Contradicts clause 3 of the very same hadith!'
          ]
        },
        right: {
          title: 'Classical Sharḥ (Ibn Rajab & Ibn Taymiyyah)',
          items: [
            'Contrasts the Medinan dispensation (permitted defensive/just state force after 13 years of persecution) with earlier unarmed prophets',
            '“Until Allah is worshipped” = breaking tyrannical regimes that violently persecute believers (fitnah, Q. 2:193; 22:40)',
            'Clause 3 proves non-combatant People of the Book & treaty partners keep their faith without coercion'
          ]
        }
      },
      p: [
        '1. Self-Refutation Inside the Same Sentence (Ibn Rajab, al-Ḥikam al-Jadīrah bil-Idhāʿah): Ibn Rajab al-Ḥanbalī wrote an entire treatise explaining this exact hadith. He points out that its third clause—«وَجُعِلَ الذِّلَّةُ وَالصَّغَارُ عَلَى مَنْ خَالَفَ أَمْرِي»—alludes directly to political submission under the jizyah pact (Q. 9:29). If “sent with the sword until Allah alone is worshipped” meant executing or forcibly converting every non-Muslim on earth, there could never be non-Muslim subjects living under Muslim governance in their own religions! Rather, public sovereignty belongs to Allah’s law so that idolatrous persecution can no longer stamp out monotheistic worship, while non-Muslims are never coerced in belief (Q. 2:256).',
        '2. Thirteen Years in Makkah Without a Sword + Q. 22:39–40: For the first thirteen years of his mission in Makkah, the Prophet ﷺ and his Companions endured torture, boycott, murder (like Sumayyah and Yāsir), and expulsion without lifting a single blade. Only in Madinah did Allah reveal Q. 22:39–40: “Permission [to fight] has been given to those who are being fought, because they were wronged… Had Allah not repelled some people by means of others, monasteries, churches, synagogues, and mosques in which the name of Allah is much mentioned would surely have been demolished!” Notice that the Qurʾān justifies defensive arms to protect monasteries, churches, and synagogues as well as mosques!',
        '3. Ibn Taymiyyah on Fighting Only Combatants, Never Coercing Faith: Ibn Taymiyyah—one of the chief scholars who cited this hadith—explicitly wrote in Majmūʿ al-Fatāwā (28/263–264) and Qāʿidah Mukhtaṣarah fī Qitāl al-Kuffār that according to the majority of jurists (Abū Ḥanīfah, Mālik, Aḥmad), disbelief (kufr) by itself is NOT a cause for killing; fighting is permitted only against armed aggression (ḥirābah), which is why killing women, children, monks, the elderly, farmers, and non-combatants is strictly forbidden, and forced conversion is invalid by consensus (ijmāʿ).'
      ],
      quotes: [
        {
          by: 'Qurʾān 2:256 & 22:39–40 (Mutawātir Qurʾānic Framework Governing All Jihād Texts)',
          ar: 'لَا إِكْرَاهَ فِي الدِّينِ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ ... أُذِنَ لِلَّذِينَ يُقَاتَلُونَ بِأَنَّهُمْ ظُلِمُوا ... وَلَوْلَا دَفْعُ اللَّهِ النَّاسَ بَعْضَهُم بِبَعْضٍ لَّهُدِّمَتْ صَوَامِعُ وَبِيَعٌ وَصَلَوَاتٌ وَمَسَاجِدُ يُذْكَرُ فِيهَا اسْمُ اللَّهِ كَثِيرًا',
          en: 'There is no compulsion in religion; truth has stood out clear from error… Permission [to fight] has been given to those who are being fought, because they were wronged… And were it not that Allah checks some people by means of others, monasteries, churches, synagogues, and mosques in which the name of Allah is much mentioned would surely have been pulled down.',
          ref: 'Qurʾān 2:256; 22:39–40'
        },
        {
          by: 'Ibn Taymiyyah (d. 728 AH), Qāʿidah Mukhtaṣarah fī Qitāl al-Kuffār & Majmūʿ al-Fatāwā 28/263',
          ar: 'وَإِذَا كَانَ أَصْلُ القِتَالِ المَشْرُوعِ هُوَ الجِهَادَ، وَمَقْصُودُهُ أَنْ يَكُونَ الدِّينُ كُلُّهُ لِلَّهِ ... فَمَنْ لَمْ يَمْنَعِ المُسْلِمِينَ مِنْ إِقَامَةِ دِينِ اللَّهِ لَمْ تَكُنْ مَضَرَّةُ كُفْرِهِ إِلَّا عَلَى نَفْسِهِ؛ وَلِهَذَا قَالَ الفُقَهَاءُ: إِنَّ الدَّاعِيَةَ إِلَى البِدْعَةِ المُخَالِفَةِ لِلْكِتَابِ وَالسُّنَّةِ يُعَاقَبُ بِمَا لَا يُعَاقَبُ بِهِ السَّاكِتُ ... وَلَا يُكْرَهُ أَحَدٌ عَلَى الإِسْلَامِ',
          en: 'When the foundation of lawful fighting is jihād so that religion may be wholly for Allah… whoever does not forcibly obstruct Muslims from establishing Allah’s religion, the harm of his disbelief falls only upon himself… and no one is ever compelled to enter Islam.',
          ref: 'Ibn Taymiyyah, Qāʿidah Mukhtaṣarah; cf. Majmūʿ al-Fatāwā 28/263–264'
        }
      ],
      src: [
        'Qurʾān 2:256; 2:190–193; 9:4–6; 9:29; 10:99; 22:39–40; 60:8',
        'Ibn Rajab al-Ḥanbalī, al-Ḥikam al-Jadīrah bil-Idhāʿah min Qawlihi ﷺ: Buʿithtu bil-Sayf',
        'Ibn Taymiyyah, Majmūʿ al-Fatāwā 28/263–264 & Qāʿidah Mukhtaṣarah fī Qitāl al-Kuffār',
        'al-Sindī, Ḥāshiyah ʿalā Musnad Aḥmad (quoted at Musnad 9/126)'
      ],
      credit: CR_MAIN,
      link: LINK_AV1
    },
    next: []
  };

  /* Branch 3: “My provision beneath the shade of my spear” — Plunder slander refuted */
  const branchSpearProvision = {
    optWho: 'Watch out · if they say',
    optLabel: '“‘My provision was placed beneath the shade of my spear’ proves he lived off plunder!”',
    they: 'Even in the shorter clause cited by al-Bukhārī, he says “my provision was placed beneath the shade of my spear”—admitting he financed himself by raiding and war booty!',
    we: 'Two canonical facts crush that caricature: (1) As Ṣaḥīḥ al-Bukhārī 335 and Ibn Ḥajar (Fatḥ al-Bārī 6/98) explain, war spoils were forbidden to earlier Israelite prophets (burned by fire) and made lawful for this ummah in wars forced upon Madinah by hostile armies; (2) Personally, the Prophet ﷺ gave away whole valleys of livestock, went months without a cooking fire in his house, left zero dinars behind, and DIED with his iron armor mortgaged to a Jewish neighbor in Madinah for thirty measures of barley (Bukhārī 2916)!',
    more: {
      h: 'Fatḥ al-Bārī 6/98, Bukhārī 335 & How the Prophet ﷺ Actually Lived and Died (Bukhārī 2916)',
      facts: [
        ['Intertextual Key', 'Ṣaḥīḥ al-Bukhārī 335 / Muslim 521: spoils uniquely made lawful unlike prior prophets'],
        ['Prophetic Meaning (Fatḥ 6/98)', 'Enemies would relentlessly attack him, and Allah would grant him victory over them'],
        ['Personal Wealth at Death', 'Zero dinars, zero dirhams (Ṣaḥīḥ al-Bukhārī 2739)'],
        ['Ultimate Historical Proof', 'Died with his armor pawned to a Jewish neighbor for barley (Ṣaḥīḥ al-Bukhārī 2916)']
      ],
      visual: {
        kind: 'compare',
        left: {
          title: 'How a Mercenary Raider Lives',
          items: [
            'Hoards gold, palaces, and conquered estates for himself and his dynasty',
            'Plunders weak civilian neighbors rather than trading fairly with them'
          ]
        },
        right: {
          title: 'How Prophet Muḥammad ﷺ Lived & Died',
          items: [
            'Slept on a reed mat, went two months on dates and water without a cooking fire (Bukhārī 2567, 4913)',
            'Forbade his entire family (Banū Hāshim) from taking zakāt and left zero inheritance (Bukhārī 2739, 3093)',
            'Died in sovereign Madinah with his armor mortgaged to a protected Jewish citizen for 30 ṣāʿ of barley (Bukhārī 2916)!'
          ]
        }
      },
      p: [
        '1. Lawful Spoils vs. Earlier Dispensations (Ṣaḥīḥ al-Bukhārī 335 & Fatḥ al-Bārī 6/98): In Ṣaḥīḥ al-Bukhārī (335) and Ṣaḥīḥ Muslim (521), the Prophet ﷺ named five legal dispensations granted uniquely to him—among them: «وَأُحِلَّتْ لِيَ الغَنَائِمُ وَلَمْ تَحِلَّ لِأَحَدٍ قَبْلِي» (“and war spoils were made lawful for me, whereas they were not lawful for anyone before me”). Commenting on the chapter heading in Kitāb al-Jihād (bāb 88, Fatḥ al-Bārī 6/98), Ibn Ḥajar explains that “provision beneath the shade of my spear” announces both this legal distinction and a historical prophecy: hostile coalitions would keep marching against him, and by Allah’s permission he would defeat their armies so their battlefield equipment and spoils fell to the defenders.',
        '2. Ibn Rajab on Why “Rizq” Is Mentioned Here: Ibn Rajab (al-Ḥikam al-Jadīrah) adds that Allah called lawfulghanīmah/fayʾ the purest worldly provision because the Prophet ﷺ never worked as an employee under any mortal master after prophethood—his sustenance came directly through defending Allah’s cause, and he immediately distributed it to the poor, orphans, wayfarers, and new believers (Q. 8:41; 59:7).',
        '3. The Armor Mortgaged to a Jewish Neighbor (Ṣaḥīḥ al-Bukhārī 2916): At the peak of Islamic sovereignty over all Arabia, ʿĀʾishah (raḍiya Allāhu ʿanhā) reported: “The Messenger of Allah ﷺ passed away while his iron coat of mail was mortgaged to a Jew for thirty ṣāʿ of barley” (Ṣaḥīḥ al-Bukhārī 2916). Notice BOTH truths proven by that single authentic report: (a) the Prophet ﷺ did not enrich himself through war booty, and (b) Jewish citizens lived safely in Madinah practicing their religion, owning property, and conducting enforceable commercial contracts with the head of state himself!'
      ],
      quotes: [
        {
          by: 'Ṣaḥīḥ al-Bukhārī 335 (Jābir ibn ʿAbd Allāh — The Canonical Key to Lawful Spoils)',
          ar: 'أُعْطِيتُ خَمْسًا لَمْ يُعْطَهُنَّ أَحَدٌ قَبْلِي: نُصِرْتُ بِالرُّعْبِ مَسِيرَةَ شَهْرٍ، وَجُعِلَتْ لِيَ الأَرْضُ مَسْجِدًا وَطَهُورًا ... وَأُحِلَّتْ لِيَ المَغَانِمُ وَلَمْ تَحِلَّ لِأَحَدٍ قَبْلِي',
          en: 'I have been given five things that were not given to anyone before me: I was aided with awe across the distance of a month’s journey; the earth was made for me a place of prayer and a means of purification… and spoils of war were made lawful for me, whereas they were not lawful for anyone before me.',
          ref: 'Ṣaḥīḥ al-Bukhārī 335; Ṣaḥīḥ Muslim 521'
        },
        {
          by: 'Ṣaḥīḥ al-Bukhārī 2916 (ʿĀʾishah — Refuting Both “Plunder” & “Forced Conversion” in One Hadith)',
          ar: 'تُوُفِّيَ رَسُولُ اللَّهِ ﷺ وَدِرْعُهُ مَرْهُونَةٌ عِنْدَ يَهُودِيٍّ بِثَلَاثِينَ صَاعًا مِنْ شَعِيرٍ',
          en: 'The Messenger of Allah ﷺ died while his coat of mail was mortgaged to a Jewish man for thirty ṣāʿ of barley.',
          ref: 'Ṣaḥīḥ al-Bukhārī 2916'
        }
      ],
      src: [
        'Ṣaḥīḥ al-Bukhārī, Kitāb al-Jihād, bāb 88; nos. 335, 2567, 2739, 2916, 4913',
        'Ibn Ḥajar al-ʿAsqalānī, Fatḥ al-Bārī 6/98',
        'Ibn Rajab al-Ḥanbalī, al-Ḥikam al-Jadīrah bil-Idhāʿah',
        'Averroes Discord · #schwert-und-sperr-kriegsbeute'
      ],
      credit: CR_MAIN,
      link: LINK_AV1
    },
    next: []
  };

  /* Branch 4: Turn the Tables — Biblical Sword & War-Spoils Tu Quoque */
  const branchBiblicalTuQuoque = {
    optWho: 'Turn the tables · if a Christian quotes this',
    optLabel: '“Jesus came with peace, never a sword or war booty—unlike Muhammad!”',
    they: 'Contrast Muhammad saying “I was sent with the sword” and taking war spoils with Jesus, the Prince of Peace, who never spoke of coming with a sword or living off spoils!',
    we: 'Have you read Matthew 10:34, Luke 22:36, Deuteronomy 20:13–14, and Numbers 31? Jesus explicitly says in Matthew 10:34: “Do not think that I have come to bring peace to the earth; I have not come to bring peace, but a sword!” And if you believe Jesus IS the God of the Old Testament, He explicitly commanded Israel to enjoy the plunder of conquered cities (Deut 20:14), levied war booty in Numbers 31, and ordered the slaughter of infants in 1 Samuel 15:3—something Muhammad ﷺ strictly forbade!',
    more: {
      h: 'The Double Standard Collapsed: “Not Peace, But a Sword” (Matt 10:34) & Biblical Plunder Laws',
      facts: [
        ['Matthew 10:34', '“I have not come to bring peace, but a sword (μάχαιραν)”'],
        ['Luke 22:36 & 19:27', '“Sell his cloak and buy a sword” · “Slaughter them before me”'],
        ['Deuteronomy 20:14', '“You shall enjoy the spoil of your enemies, which the LORD your God has given you”'],
        ['1 Sam 15:3 vs. Muslim 1731', 'OT commands killing infants & nursing babies; Prophet Muḥammad ﷺ strictly forbade killing women & children']
      ],
      visual: {
        kind: 'compare',
        left: {
          title: 'Biblical Texts Christians Contextualize',
          items: [
            'Matt 10:34: “I have not come to bring peace, but a sword”',
            'Deut 20:13–14 & Num 31: kill all males, take women, children & livestock as lawful spoil from God',
            '1 Sam 15:3 & Deut 20:16: spare nothing that breathes—kill men, women, children & nursing infants'
          ]
        },
        right: {
          title: 'Islamic Law & Prophetic Record',
          items: [
            'Disputed single-strand phrasing in Aḥmad 5115; governed by Q. 2:256 (“No compulsion in religion”)',
            'Strict battlefield code (Bukhārī 3015; Muslim 1731): never kill women, children, monks, or non-combatants',
            'Non-Muslims guaranteed religious freedom and safety of churches & synagogues under covenant'
          ]
        }
      },
      p: [
        '1. Jesus’s Exact Words in Matthew 10:34 & Revelation 19:15: When Christian apologists recoil at the words “sent with the sword,” read them Matthew 10:34 verbatim: “Do not think that I have come to bring peace to the earth. I have not come to bring peace, but a sword (οὐκ ἦλθον βαλεῖν εἰρήνην ἀλλὰ μάχαιραν).” In Luke 22:36 Jesus tells his disciples: “Let the one who has no sword sell his cloak and buy one,” and in Revelation 19:11–15 the returning Christ wears a robe dipped in blood and strikes down the nations with a sharp sword!',
        '2. Biblical War Spoils (“Provision Under the Spear”) in Deuteronomy 20:13–14 & Numbers 31: If a Trinitarian insists Jesus is YHWH, then according to their own theology Jesus commanded Moses in Deuteronomy 20:13–14 to put every adult male of distant cities to the sword and take “the women and the little ones, the livestock, and everything else in the city—all its spoil—you shall take as plunder for yourselves. And you shall enjoy the spoil of your enemies, which the LORD your God has given you!” And in Numbers 31:25–47, after killing every Midianite man, woman, and male child, Moses distributes 675,000 sheep, 72,000 cattle, 61,000 donkeys, and 32,000 virgin girls as war booty!',
        '3. The Moral Contrast on Non-Combatants (1 Samuel 15:3 vs. Ṣaḥīḥ al-Bukhārī 3015): In 1 Samuel 15:3, the Biblical text commands: “Now go and strike Amalek… do not spare them, but kill both man and woman, child and infant!” By contrast, whenever Prophet Muḥammad ﷺ dispatched an army, he commanded: “Do not betray, do not mutilate, and do not kill a child, a woman, or an aged person” (Ṣaḥīḥ Muslim 1731; Ṣaḥīḥ al-Bukhārī 3015). The moment the Christian replies “You have to read Matthew 10:34 in context!”, ask them why they refuse to read Islamic texts in context.'
      ],
      quotes: [
        {
          by: 'Matthew 10:34 (Greek New Testament — NA28 / ESV)',
          ar: 'Μὴ νομίσατε ὅτι ἦλθον βαλεῖν εἰρήνην ἐπὶ τὴν γῆν· οὐκ ἦλθον βαλεῖν εἰρήνην ἀλλὰ μάχαιραν.',
          en: 'Do not think that I have come to bring peace to the earth. I have not come to bring peace, but a sword.',
          ref: 'Matthew 10:34'
        },
        {
          by: 'Deuteronomy 20:13–14 (ESV — Explicit Divine Mandate to Live Off War Spoils)',
          en: 'You shall put all its males to the sword, but the women and the little ones, the livestock, and everything else in the city, all its spoil, you shall take as plunder for yourselves. And you shall enjoy the spoil of your enemies, which the LORD your God has given you.',
          ref: 'Deuteronomy 20:13–14'
        },
        {
          by: 'Ṣaḥīḥ Muslim 1731 & Ṣaḥīḥ al-Bukhārī 3015 (Prophetic Rules of Engagement)',
          ar: 'اغْزُوا بِاسْمِ اللَّهِ فِي سَبِيلِ اللَّهِ ... لَا تَغُلُّوا وَلَا تَغْدِرُوا وَلَا تُمَثِّلُوا وَلَا تَقْتُلُوا وَلِيدًا',
          en: 'Campaign in the name of Allah in the way of Allah… Do not embezzle spoils, do not break treaties, do not mutilate, and do not kill a child [or woman — Bukhārī 3015].',
          ref: 'Ṣaḥīḥ Muslim 1731; Ṣaḥīḥ al-Bukhārī 3015'
        }
      ],
      src: [
        'Matthew 10:34; Luke 19:27; Luke 22:36; Revelation 19:11–15',
        'Deuteronomy 20:10–18; Numbers 31:17–47; 1 Samuel 15:3',
        'Ṣaḥīḥ al-Bukhārī 3015; Ṣaḥīḥ Muslim 1731; Sunan Abī Dāwūd 2669'
      ],
      credit: CR_MAIN,
      link: LINK_AV1
    },
    next: []
  };

  /* Master Flagship Card Definition */
  const MASTER_SWORD_CARD = {
    title: '“I was sent with the sword just before the Hour” (Aḥmad 5115)',
    k: 'Musnad Aḥmad 5115 · Isnad Atlas #2585',
    blurb: 'Absent from the Six Books, hanging on a disputed Shāmī narrator (Ibn Thawbān), and refuting “forced conversion” inside its own text.',
    claim: 'In Musnad Aḥmad (5114–5115), Muhammad says: “I was sent with the sword just before the Hour so that Allah might be worshipped alone with no partner, and my provision was placed beneath the shade of my spear”—proving Islam commands forced conversion and plunder.',
    article: {
      claim: 'In Musnad Aḥmad (5114–5115), Muhammad says: “I was sent with the sword just before the Hour so that Allah might be worshipped alone with no partner, and my provision was placed beneath the shade of my spear”—proving Islam commands forced conversion and plunder.',
      tree: {
        they: 'Muhammad himself declared in Musnad Aḥmad (5115): “I was sent with the sword just before the Hour so that Allah might be worshipped alone with no partner, and my provision was placed beneath the shade of my spear.” That proves from his own mouth that Islam was spread by forced conversion and war booty!',
        we: 'This polemic collapses on BOTH isnād criticism and Arabic text: (1) The “sent with the sword” report is absent from all Six Canonical Books—al-Bukhārī omitted the sword clause altogether and cited the spear line only with a passive formula of weakness (wa-yudhkaru), while every connected chain funnels through ʿAbd al-Raḥmān ibn Thābit ibn Thawbān, whom Imām Aḥmad himself, al-Nasāʾī, Shuʿayb al-Arnaʾūṭ, and Bashshār ʿAwwād Maʿrūf weakened; (2) Even on the scholars’ view that grades it ḥasan, its very next clause proves non-Muslims were NOT forcibly converted, and its “spear” clause refers to lawful spoils in wars forced upon Madinah.',
        more: {
          h: 'Two-Pronged Refutation: Isnād Criticism (Tradition #2585) & Classical Meaning',
          facts: [
            ['Six Canonical Books', 'Absent in full; al-Bukhārī (bāb 88) omits “sword” & uses weak passive wa-yudhkaru'],
            ['Connected Chain Bottleneck', 'ʿAbd al-Raḥmān b. Thābit b. Thawbān (d. 165 AH) — weakened by Aḥmad & al-Nasāʾī'],
            ['Critical Musnad Editions', 'Graded ḍaʿīf by Shuʿayb al-Arnaʾūṭ (9/123, 126) & Bashshār Maʿrūf (15/274 #7692)'],
            ['Lone-Strand Clause', '“Until Allah alone is worshipped” is unique to Ibn Thawbān (missing from both mursals)'],
            ['Internal Proof Against Coercion', 'Clause 3 confirms non-Muslims keep their faith under covenant (Q. 2:256; 9:29)']
          ],
          visual: {
            kind: 'compare',
            left: {
              title: 'Polemical Claim on Aḥmad 5115',
              items: [
                'Treats the full sword wording as unquestioned canonical mutawātir text',
                'Reads “until Allah alone is worshipped” as “convert every non-Muslim at sword-point”',
                'Reads “provision beneath my spear” as personal enrichment by raiding'
              ]
            },
            right: {
              title: 'Text-Critical & Legal Reality',
              items: [
                'Absent from Kutub al-Sittah; weakened by Aḥmad’s jarḥ of Ibn Thawbān, Arnaʾūṭ & Bashshār Maʿrūf',
                '“Until Allah alone is worshipped” is a lone Shāmī addition missing from the Ṭāwūs & al-Ḥasan mursals',
                'Even if graded ḥasan (Ibn Taymiyyah, Ibn Ḥajar, al-Albānī): clause 3 + Q. 2:256 forbid forced conversion, and the Prophet ﷺ died with his armor pawned for barley (Bukhārī 2916)'
              ]
            }
          },
          shots: [SHOT_ARNAUT_5115, SHOT_BASHSHAR, SHOT_ARNAUT_5114, SHOT_ROUTES],
          p: [
            '01 · Absent from the Six Books & Omitted by al-Bukhārī: Despite being quoted constantly by anti-Islam polemicists, “I was sent with the sword” does NOT appear as a connected hadith in Ṣaḥīḥ al-Bukhārī, Ṣaḥīḥ Muslim, or any of the four Sunan (Abū Dāwūd 4031 narrates ONLY the final four words, “Whoever imitates a people is one of them,” via the same Ibn Thawbān chain). When Imām al-Bukhārī referenced it in a chapter heading (Kitāb al-Jihād, bāb 88 before #2914), he pointedly OMITTED “I was sent with the sword until Allah alone is worshipped” and introduced the remaining line with the non-definitive passive formula of weakness (ṣīghat al-tamrīḍ): «وَيُذْكَرُ عَنِ ابْنِ عُمَرَ» (“And it is mentioned from Ibn ʿUmar…”).',
            '02 · Every Connected Chain Hangs on Ibn Thawbān (Musnad Aḥmad 9/123–126; Bashshār Maʿrūf 15/274): Across all 8 narrations indexed in Isnad Atlas Tradition #2585 (Aḥmad 5114, 5115, 5667; Ibn Abī Shaybah 18833, 18869, 32314, 32319; Saʿīd ibn Manṣūr 2210), every connected chain runs through ʿAbd al-Raḥmān ibn Thābit ibn Thawbān al-Dimashqī (d. 165 AH). Imām Aḥmad himself said of him: «أَحَادِيثُهُ مَنَاكِيرُ» (“His hadiths are objectionable/munkar”) and «لَمْ يَكُنْ بِالقَوِيِّ» (“He was not strong”), while al-Nasāʾī called him «ضَعِيفٌ / لَيْسَ بِثِقَةٍ». Consequently, the two foremost modern critical editions of the Musnad—Shuʿayb al-Arnaʾūṭ (9/123, 9/126) and Bashshār ʿAwwād Maʿrūf (al-Musnad al-Muṣannaf al-Muʿallal 15/274–275 #7692)—explicitly grade its chain ḍaʿīf (weak), with Arnaʾūṭ adding: «إِسْنَادُهُ ضَعِيفٌ عَلَى نَكَارَةٍ فِي بَعْضِ أَلْفَاظِهِ» (“Its chain is weak, with munkar elements in some of its wording—Imām Aḥmad pointed out that Ibn Thawbān has munkar hadiths, and this is one of them”).',
            '03 · Word-Level Isolation of the Polemical Clause: Comparing all extant texts reveals that the exact purpose clause polemicists exploit—«حَتَّى يُعْبَدَ اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ» (“so that Allah might be worshipped alone with no partner”)—is a lone addition carried ONLY by Ibn Thawbān’s strand; it is absent from both broken mursal routes (Ṭāwūs in Ibn Abī Shaybah 18869/32314 and al-Ḥasan al-Baṣrī in Saʿīd ibn Manṣūr 2210) and even from Ibn Thawbān’s own shorter transmission in Ibn Abī Shaybah 32319!',
            '04 · Even on the Ḥasan View, It Refutes Forced Conversion: Scholars who graded the hadith ḥasan or ṣaḥīḥ through supporting witnesses—such as Ibn Taymiyyah, Ibn Ḥajar (Fatḥ 6/98), Ibn Rajab, and al-Albānī (Irwāʾ 5/109)—universally show that it describes the Medinan authorization of lawful state defense after 13 years of Makkan persecution (Q. 22:39–40), NOT forced conversion (forbidden by Q. 2:256), as proven by the hadith’s own third clause preserving non-Muslims under covenant!'
          ],
          quotes: [
            {
              by: 'Musnad Aḥmad 5115 (ed. al-Arnaʾūṭ 9/126; Atlas #4970 — Full Text Under Examination)',
              ar: 'بُعِثْتُ بَيْنَ يَدَيِ السَّاعَةِ بِالسَّيْفِ حَتَّى يُعْبَدَ اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَجُعِلَ رِزْقِي تَحْتَ ظِلِّ رُمْحِي، وَجُعِلَ الذِّلَّةُ وَالصَّغَارُ عَلَى مَنْ خَالَفَ أَمْرِي، وَمَنْ تَشَبَّهَ بِقَوْمٍ فَهُوَ مِنْهُمْ',
              en: 'I was sent with the sword just before the Hour so that Allah might be worshipped alone with no partner, my provision was placed beneath the shade of my spear, humiliation and lowliness were placed upon those who disobey my command, and whoever imitates a people is one of them.',
              ref: 'Musnad Aḥmad #5115 (ed. al-Arnaʾūṭ 9/126)'
            },
            {
              by: 'Shuʿayb al-Arnaʾūṭ et al., Critical Edition of Musnad Aḥmad 9/123–124 (#5114) & 9/126 (#5115)',
              ar: 'إِسْنَادُهُ ضَعِيفٌ عَلَى نَكَارَةٍ فِي بَعْضِ أَلْفَاظِهِ ... وَخُلَاصَةُ القَوْلِ فِيهِ [ابْنِ ثَوْبَانَ] أَنَّهُ حَسَنُ الحَدِيثِ إِذَا لَمْ يَتَفَرَّدْ بِمَا يُنْكَرُ، فَقَدْ أَشَارَ الإِمَامُ أَحْمَدُ إِلَى أَنَّ لَهُ أَحَادِيثَ مُنْكَرَةً، وَهَذَا مِنْهَا',
              en: 'Its isnād is weak (ḍaʿīf), with objectionable (munkar) elements in some of its wording… The summary judgment on [Ibn Thawbān] is that his hadith is ḥasan only when he does not stand alone with what is objectionable—for Imām Aḥmad pointed out that he has munkar hadiths, and this is one of them.',
              ref: 'Musnad Aḥmad, ed. al-Arnaʾūṭ 9/123–124, 9/126; Sunan Abī Dāwūd ed. al-Arnaʾūṭ 6/144'
            },
            {
              by: 'Bashshār ʿAwwād Maʿrūf & Team, al-Musnad al-Muṣannaf al-Muʿallal 15/274–275 (#7692)',
              ar: 'قُلْنَا: إِسْنَادُهُ ضَعِيفٌ؛ لِضَعْفِ عَبْدِ الرَّحْمَنِ بْنِ ثَابِتِ بْنِ ثَوْبَانَ العَنْسِيِّ، الدِّمَشْقِيِّ.',
              en: 'We say: Its chain of transmission is weak (ḍaʿīf) due to the weakness of ʿAbd al-Raḥmān ibn Thābit ibn Thawbān al-ʿAnsī al-Dimashqī.',
              ref: 'al-Musnad al-Muṣannaf al-Muʿallal 15/274–275, no. 7692'
            }
          ],
          src: [
            'Musnad Aḥmad #5114, #5115, #5667 (ed. Shuʿayb al-Arnaʾūṭ 9/123–127, 9/478)',
            'Bashshār ʿAwwād Maʿrūf et al., al-Musnad al-Muṣannaf al-Muʿallal 15/274–275 (#7692)',
            'Ṣaḥīḥ al-Bukhārī, Kitāb al-Jihād, bāb 88; nos. 335, 2916, 3015',
            'Ibn Ḥajar al-ʿAsqalānī, Fatḥ al-Bārī 6/98',
            'Ibn Rajab al-Ḥanbalī, al-Ḥikam al-Jadīrah bil-Idhāʿah',
            'Qurʾān 2:256; 9:29; 22:39–40'
          ],
          credit: CR_MAIN,
          link: LINK_SHAMELA
        },
        forkTitle: 'Anticipate every counter-move · 4 debate branches',
        forkSub: 'Tap any objection below—whether they cite al-Albānī’s grading, claim it teaches forced conversion, attack war spoils, or contrast Muhammad ﷺ with Jesus.',
        next: [
          branchGradingSplit,
          branchForcedConversion,
          branchSpearProvision,
          branchBiblicalTuQuoque
        ]
      },
      sum: '“I was sent with the sword” (Aḥmad 5115) is absent from the Six Canonical Books, omitted by al-Bukhārī (who cited only the spear line with weak passive tamrīḍ), and graded ḍaʿīf by Shuʿayb al-Arnaʾūṭ and Bashshār ʿAwwād Maʿrūf because every connected chain funnels through Ibn Thawbān (whose munkar reports Imām Aḥmad himself criticized). Moreover, even on the ḥasan view (Ibn Taymiyyah, Ibn Ḥajar, al-Albānī), its own third clause proves non-Muslims retain their faith under covenant (Q. 2:256), and the Prophet ﷺ died with his armor pawned for barley to a Jewish neighbor (Bukhārī 2916).'
    }
  };

  window.AFTER = window.AFTER || [];
  window.AFTER.push(function (DATA) {
    function get(path) {
      const parts = path.split('/');
      let cur = { children: DATA };
      for (const p of parts) {
        if (!cur || !cur.children) return null;
        cur = cur.children[p];
      }
      return cur || null;
    }
    function clone(o) {
      return JSON.parse(JSON.stringify(o));
    }
    function insertTop(folder, key, val) {
      if (!folder || !folder.children) return;
      const reordered = {};
      if (folder.children.map) reordered.map = folder.children.map;
      reordered[key] = val;
      for (const [k, v] of Object.entries(folder.children)) {
        if (k !== 'map' && k !== key) reordered[k] = v;
      }
      folder.children = reordered;
    }

    // 1. Mount Flagship Playbook prominently inside Law & morality → War AND Hadith shubuhāt → Jews, Christians & non-Muslims
    const warFolder = get('islam/morality/war');
    if (warFolder) {
      insertTop(warFolder, 'sent-with-the-sword', clone(MASTER_SWORD_CARD));
    }
    const hadithOthers = get('islam/hadith/others');
    if (hadithOthers) {
      insertTop(hadithOthers, 'sent-with-the-sword', clone(MASTER_SWORD_CARD));
    }

    // 2. Upgrade the moved sibling card islam/morality/war/c-schwert-und-sperr-kriegsbeute (fixing post-remap enrichment + adding scan & branches)
    const spearCard = get('islam/morality/war/c-schwert-und-sperr-kriegsbeute') || get('islam/general/d-av-sonstiges-islam-1/c-schwert-und-sperr-kriegsbeute');
    if (spearCard && spearCard.article && spearCard.article.tree) {
      const t = spearCard.article.tree;
      t.more = t.more || {};
      t.more.facts = [
        ['al-Bukhārī Citation', 'Muʿallaq with tamrīḍ (wa-yudhkaru) in Jihād, bāb 88 (omits “sword”)'],
        ['Connected Chain', 'Via Ibn Thawbān: ḥasan li-ghayrihi (Ibn Ḥajar) vs. ḍaʿīf (Arnaʾūṭ 9/126)'],
        ['Canonical Parallel', 'Ṣaḥīḥ al-Bukhārī 335: spoils lawful unlike earlier prophets'],
        ['Personal Poverty', 'Died with his armor pawned to a Jewish neighbor for barley (Bukhārī 2916)']
      ];
      t.more.visual = {
        kind: 'compare',
        left: {
          title: 'Polemical Caricature',
          items: [
            'Claims the Prophet ﷺ raided peaceful people for personal wealth',
            'Ignores al-Bukhārī 335 & 2916 and classical commentary in Fatḥ al-Bārī 6/98'
          ]
        },
        right: {
          title: 'Historical & Textual Reality',
          items: [
            'Spoils in defensive wars were made lawful unlike earlier prophets (Bukhārī 335)',
            'Prophesied victory in wars enemies repeatedly forced upon Madinah (Fatḥ al-Bārī 6/98)',
            'Died leaving zero dinars, with his armor mortgaged for barley (Bukhārī 2739, 2916)'
          ]
        }
      };
      t.more.shots = [SHOT_ARNAUT_5114];
      t.more.quotes = [
        {
          by: 'Ṣaḥīḥ al-Bukhārī, Kitāb al-Jihād, bāb 88 (Chapter Heading Cited by Ibn Ḥajar, Fatḥ 6/98)',
          ar: 'وَيُذْكَرُ عَنِ ابْنِ عُمَرَ عَنِ النَّبِيِّ ﷺ: جُعِلَ رِزْقِي تَحْتَ ظِلِّ رُمْحِي، وَجُعِلَ الذِّلَّةُ وَالصَّغَارُ عَلَى مَنْ خَالَفَ أَمْرِي',
          en: 'And it is mentioned from Ibn ʿUmar from the Prophet ﷺ: “My provision has been placed beneath the shade of my spear, and humiliation and lowliness upon whoever opposes my command.”',
          ref: 'Ṣaḥīḥ al-Bukhārī, Kitāb al-Jihād, bāb 88; Fatḥ al-Bārī 6/98'
        },
        {
          by: 'Ṣaḥīḥ al-Bukhārī 2916 (ʿĀʾishah)',
          ar: 'تُوُفِّيَ رَسُولُ اللَّهِ ﷺ وَدِرْعُهُ مَرْهُونَةٌ عِنْدَ يَهُودِيٍّ بِثَلَاثِينَ صَاعًا مِنْ شَعِيرٍ',
          en: 'The Messenger of Allah ﷺ died while his coat of mail was mortgaged to a Jewish man for thirty ṣāʿ of barley.',
          ref: 'Ṣaḥīḥ al-Bukhārī 2916'
        }
      ];
      t.next = [clone(branchGradingSplit), clone(branchBiblicalTuQuoque)];
    }

    // 3. Cross-mount Q. 5:73 (“Does 5:73 make Allah the ‘third person’ of the Trinity?”) into christianity/trinity as well for instant discovery
    const q573 = get('islam/quran/d-ia-quran-surahs/q-5-73-third-of-three');
    const trinFolder = get('christianity/trinity');
    if (q573 && trinFolder && trinFolder.children && !trinFolder.children['q-5-73-third-of-three']) {
      trinFolder.children['q-5-73-third-of-three'] = clone(q573);
    }
  });
})();
