/* Qurʾān 30:2–5 "The Romans will win again": the existing short explainer card is rebuilt in place as a full debate card,
   one branch per objection (Badr dating, the ʿAṭiyya chain, the "ghalabat" reading, biḍʿ, adnā, vagueness, vaticinium ex eventu).
   Sources: @reasoned_islam X thread (20 Apr 2026); OpenIslam, "Surah al-Rum Prophecy Refuted? Answering the Badr Hadith and 'Ghalabat'
   Reading Doubt" (28 Apr 2026); Islamic Apologetics #prophecies › "Roman prophecy"; Deenresponds search "ghulibat"; and the two Averroes
   additions that already sat on this card (islam-av5.js, quran-av8.js), folded in so nothing is lost. Gathered 2026-12-03.
   Left out on purpose (weak, see research/rum-prophecy/README.md §7): "622 battle at the Dead Sea" (the "lowest land" point is kept, with limits, in branch 4a), the Saladin/abjad reading,
   "Christians faked the dates", the Isrāʾ dating anchor. */
(()=>{
const {cr,N,card}=window.B;
const RI={name:'Reasoned Islam (@reasoned_islam), reply to r/AcademicQuran on Sūrat al-Rūm (X, 20 Apr 2026)',url:'https://x.com/reasoned_islam/status/2046088675910709589'};
const OI={name:'OpenIslam, “Surah al-Rum Prophecy Refuted? Answering the Badr Hadith and ‘Ghalabat’ Reading Doubt”',url:'https://www.openislam.wiki/posts/surah-al-rum-prophecy-refuted-answering-the-badr-hadith-and-ghalabat-reading-doubt/'};
const IA={name:'Islamic Apologetics · #prophecies › Roman prophecy',url:'https://discord.com/channels/1514269918978248796/1520830222008582215'};
const ALL=cr(RI,OI,IA,{server:'DR',channel:'muslim-questions'});
const AVR=cr({server:'AV',channel:'römer-falsche-prophezeiung',id:'1288849583828500594'},RI,OI);
const AVM=cr({server:'AV',channel:'römer-mehrheit',id:'1349384105598521385'});
const S=f=>'shots/rum-'+f+'.webp';

card('islam/proofs/d-ia-prophecies-1/t-roman-prophecy',{
  title:"The Romans will win again",
  k:"Qurʾān 30:2–5 · Ghulibat al-Rūm",
  blurb:"Rome was crushed in 614. The Qurʾān said it would win within 3–9 years, and it did.",
  claim:"Sūrat al-Rūm's “prophecy” is no prophecy: the verses were revealed at Badr after the Roman victory, can be read “the Romans defeated”, miss the 3–9-year window, and are too vague to fail.",
  tree:N(ALL,
    "Muslims call 30:2–5 a miracle, but look closer. A hadith in Tirmidhi says the verses came down on the day of Badr (624), after Rome had already won, so they report the past. A variant reading, ghalabat, turns “the Romans were defeated” into “the Romans defeated”. The decisive Roman victories came in 627–628, too late for “a few years”. And “defeated in the nearest land” is vague enough to fit anything.",
    "Each pillar of the objection fails on the Islamic sources' own terms. The Badr report rests on one narrator, ʿAṭiyya al-ʿAwfī, whom the critics weaken by consensus. Al-Tirmidhī himself grades it only ḥasan gharīb, and the surah is Makkan by consensus. No canonical reading has ghalabat, and al-Ṭabarī rejects it by the reciters' consensus. Counting from revelation (c. 615) to Heraclius' first victories (622) gives about seven years, inside biḍʿ = 3–9, a meaning the Prophet ﷺ fixed himself in the Abu Bakr wager. And the text names two specific powers, a specific reversal and a hard time limit, at the moment Rome looked finished.",
    "The prophecy and the history",
    [
      "The text: ﴿الم ۝ غُلِبَتِ الرُّومُ ۝ فِي أَدْنَى الْأَرْضِ وَهُم مِّن بَعْدِ غَلَبِهِمْ سَيَغْلِبُونَ ۝ فِي بِضْعِ سِنِينَ ۗ لِلَّهِ الْأَمْرُ مِن قَبْلُ وَمِن بَعْدُ ۚ وَيَوْمَئِذٍ يَفْرَحُ الْمُؤْمِنُونَ ۝ بِنَصْرِ اللَّهِ﴾ “The Romans have been defeated in the nearest land, and after their defeat they will prevail within a few (biḍʿ) years… and on that day the believers will rejoice in Allah's help.”",
      "The war: the Byzantine–Sasanian war of 602–628. Persia took Damascus (613), Jerusalem (614, the True Cross carried off) and Egypt (619).",
      "How bad 614 looked: Anthony & Shoemaker, citing the Paschal Chronicle, stress how fast Jerusalem fell: “not even a whole month, but a few days.” Nobody expected a Roman comeback.",
      "The reversal: Heraclius left Constantinople in spring 622 and won his first victories over the Persians that year in Asia Minor and Armenia. He crushed them at Nineveh (627), Khosrow II fell (628), and the Cross was returned to Jerusalem (630).",
      "The Makkan setting (Ibn ʿAbbās, Tirmidhī 3193): the mushrikūn wanted Persia to win because, like them, the Persians had no scripture. The Muslims wanted Rome to win because the Romans were People of the Book. The verses answered the Quraysh's gloating.",
      "Risk: a man under pressure in Makkah would gain nothing by naming a deadline on the outcome of a superpower war he could not influence. If Rome had not recovered within 3–9 years, the claim would have failed publicly."
    ],
    ["Qurʾān 30:2–5","Tirmidhī 3193","Anthony & Shoemaker, The Capture of Jerusalem by the Persians in 614 CE (citing the Paschal Chronicle)","Encyclopaedia Britannica, “Heraclius”"],
    [
      /* 1. Badr dating */
      N(AVR,
        "Tirmidhī 3192 (Abu Saʿīd al-Khudrī): “On the day of Badr the Romans prevailed over Persia… then ‘Alif Lām Mīm, ghulibat al-Rūm’ was revealed.” Sunnah.com even marks it ṣaḥīḥ. So by the Islamic tradition's own account the verses came after the event. An academic poster on r/AcademicQuran concluded there is “no concrete dating” of the surah.",
        "Al-Tirmidhī himself does not call it ṣaḥīḥ. His own verdict is ḥasan gharīb, and the “ṣaḥīḥ” on the website is the Darussalam editors' grading. Every route of the Badr wording runs through ʿAṭiyya al-ʿAwfī (next branch), and the surah is Makkan by consensus. Al-Mubārakfūrī adds that in this report “it was revealed” means “it was recited”, because these verses had already been revealed in Makkah.",
        "Tirmidhī 3192 and the Badr wording",
        [
          "Steelman · it is a real report in a canonical collection, and a popular site labels it ṣaḥīḥ. That is the strongest form of the objection.",
          "Answer · al-Tirmidhī's own grade is ḥasan gharīb. The Darussalam English edition's own note says Sūrat al-Rūm “was revealed in Makkah before Hijrah.”",
          "Answer · Ibn al-Jawzī, Zād al-Masīr 7/286: “By their consensus it is entirely Makkan.” That rules out a Madinan revelation at Badr.",
          "Answer · al-Mubārakfūrī, Tuḥfat al-Aḥwadhī 8/205: «فنزلت… أي فقرئت لأن نزول هذه الآية كان بمكة» (“‘so it was revealed’ means it was recited, because the revelation of this verse was in Makkah”).",
          "Answer · al-Muzaynī, al-Muḥarrar fī Asbāb al-Nuzūl, gives five reasons to reject Badr as the occasion: a weak and disturbed (muḍṭarib) chain; a Makkan surah (Ibn ʿAṭiyya: Makkan without disagreement); the Qurʾānic context; the major mufassirūn did not rely on it; and other athar contradict it.",
          "Turn the tables · al-Tirmidhī himself narrates stronger reports that set the verses in Makkah: Ibn ʿAbbās (3193) and Niyār ibn Mukram (3194), where Abu Bakr makes his wager with the Quraysh before the Hijra.",
          "Dating · the tradition converges on about 615 CE. Reasoned Islam would put it in 617–618 at the latest, “I would not date it in the 20s.” Even 618 leaves Rome four years from its first victories."
        ],
        ["Tirmidhī 3192 (ḥasan gharīb), 3193, 3194","Ibn al-Jawzī, Zād al-Masīr 7/286","al-Mubārakfūrī, Tuḥfat al-Aḥwadhī 8/205","al-Muzaynī, al-Muḥarrar fī Asbāb al-Nuzūl"],
        [
          /* 1a. Atiyya */
          N(AVR,
            "Al-Albānī graded it ṣaḥīḥ because other reports support it. You are just dismissing a narrator you don't like.",
            "ʿAṭiyya al-ʿAwfī is not a borderline narrator. The critics weaken him almost to a man, and he is known for a deliberate trick: after Abu Saʿīd al-Khudrī died, he took tafsīr from al-Kalbī, the notorious liar, called al-Kalbī “Abu Saʿīd”, and narrated “Abu Saʿīd said…”, so that people would think he meant the Companion. The “support” al-Albānī relied on is a mursal from Sufyān al-Thawrī, a student of al-Aʿmash, and al-Aʿmash is the very man who narrates this report from ʿAṭiyya. The support may well be the same weak source.",
            "ʿAṭiyya al-ʿAwfī: weak by consensus",
            [
              "al-Mubārakfūrī (Tuḥfa 8/206–207) names three problems: (1) a very strong mudallis; (2) weak according to most of the early critics; (3) he took tafsīr from al-Kalbī and called him “Abu Saʿīd”, so people assumed al-Khudrī.",
              "Ibn Ḥibbān, al-Majrūḥīn 2/176: after Abu Saʿīd died, ʿAṭiyya sat with al-Kalbī and narrated from him as “Abu Saʿīd”. His hadith may not be used as proof, nor even written, except to marvel at.",
              "Ibn al-Jawzī: “As for ʿAṭiyya, everyone has weakened him.”",
              "Ibn Ḥajar, Taʿrīf Ahl al-Taqdīs: “notorious for ugly tadlīs”, placed in the fourth tier of mudallisūn. Also see Tahdhīb al-Tahdhīb.",
              "al-Dhahabī (al-Mīzān): “a well-known tābiʿī, weak.” Also Abū Ḥātim, Aḥmad, al-Nasāʾī and al-Jawzajānī. In al-Bayhaqī's Sunan he is “not used as proof” (2/126), “not relied on” (7/66), “weak” (7/369).",
              "The scan wall (Reasoned Islam): about twenty books of rijāl and ʿilal, from al-Jawzajānī and Ibn Abī Ḥātim to al-Dhahabī, al-Dāraquṭnī and Ibn Ḥajar, all weakening him.",
              "al-Hilālī & Naṣr, al-Istīʿāb fī Bayān al-Asbāb: the Abu Saʿīd report is ḍaʿīf jiddan (very weak).",
              "Why al-Albānī's corroboration fails: the only support is Sufyān al-Thawrī's mursal. Sufyān studied with al-Aʿmash, and al-Aʿmash narrates the report from ʿAṭiyya, so both may go back to the same mudallis."
            ],
            ["al-Mubārakfūrī, Tuḥfat al-Aḥwadhī 8/206–207","Ibn Ḥibbān, al-Majrūḥīn 2/176","Ibn al-Jawzī, al-Mawḍūʿāt","Ibn Ḥajar, Taʿrīf Ahl al-Taqdīs; Tahdhīb al-Tahdhīb","al-Dhahabī, Mīzān al-Iʿtidāl","al-Bayhaqī, al-Sunan al-Kubrā 2/126; 7/66; 7/369","al-Hilālī & Naṣr, al-Istīʿāb fī Bayān al-Asbāb"],
            [],
            {shots:[
              {src:S('tuhfa-atiyya-three-problems'),cap:'al-Mubārakfūrī, Tuḥfat al-Aḥwadhī: marked, the three problems with ʿAṭiyya (weak, mudallis, Shīʿī)'},
              {src:S('albani-atiyya-ugly-tadlis'),cap:'al-Albānī, Muʿjam Asāmī al-Ruwāt: marked, ʿAṭiyya’s “ugly tadlīs”, calling al-Kalbī “Abu Saʿīd”'},
              {src:S('ibn-hibban-majruhin-abu-said-kalbi'),cap:'Ibn Ḥibbān, al-Majrūḥīn 2/176 (via al-ʿAdawī): marked, he sat with al-Kalbī and narrated from him as “Abu Saʿīd”'},
              {src:S('tahdhib-atiyya-kalbi-abu-said'),cap:'Ibn Ḥajar, Tahdhīb al-Tahdhīb: marked, Aḥmad and Ibn Ḥibbān on the al-Kalbī / “Abu Saʿīd” trick'},
              {src:S('ahmad-ilal-atiyya-kalbi'),cap:'al-Jāmiʿ li-ʿUlūm al-Imām Aḥmad: marked, Aḥmad: “weak in ḥadīth”, he took tafsīr from al-Kalbī as “Abu Saʿīd”; al-Kalbī: “ʿAṭiyya gave me the kunya Abu Saʿīd”'},
              {src:S('ibn-adi-kamil-atiyya'),cap:'Ibn ʿAdī, al-Kāmil fī Ḍuʿafāʾ al-Rijāl: marked, the entry on ʿAṭiyya al-ʿAwfī'},
              {src:S('mawsua-mahdi-atiyya-entry'),cap:'Mawsūʿat Aḥādīth al-Mahdī: marked, the critics’ verdicts on ʿAṭiyya collected'},
              {src:S('dhahabi-mughni-mujma-ala-daifih'),cap:'al-Dhahabī, al-Mughnī fī al-Ḍuʿafāʾ: marked, “there is agreement on his weakness”'},
              {src:S('daraqutni-laysa-bi-qawi'),cap:'al-Dāraquṭnī (Man takallama fīhi): marked, “not strong”, “confused in ḥadīth”'},
              {src:S('busiri-ithaf-atiyya-daif'),cap:'al-Būṣīrī, Itḥāf al-Khiyara: marked, “this chain contains ʿAṭiyya, who is weak”'},
              {src:S('muharrar-atiyya-daif'),cap:'al-Muḥarrar (Ibn ʿAbd al-Hādī): marked, ʿAṭiyya graded weak'},
              {src:S('ibn-hajar-tarif-tadlis-qabih'),cap:'Ibn Ḥajar, Taʿrīf Ahl al-Taqdīs no. 122: marked, “weak, notorious for ugly tadlīs”'},
              {src:S('ibn-jawzi-daafahu-al-kull'),cap:'Ibn al-Jawzī, al-Mawḍūʿāt: marked, “as for ʿAṭiyya, everyone has weakened him”'},
              {src:S('istiab-abu-said-daif-jiddan'),cap:'al-Istīʿāb fī Bayān al-Asbāb: the Abu Saʿīd report graded ḍaʿīf jiddan (highlight in the original)'}
            ],
            visual:{kind:'steps',items:[
              ["Abu Saʿīd al-Khudrī dies","the Companion ʿAṭiyya really had heard from"],
              ["ʿAṭiyya sits with al-Kalbī","the most notorious liar in tafsīr"],
              ["He calls al-Kalbī “Abu Saʿīd”","a kunya chosen to sound like the Companion"],
              ["“Abu Saʿīd said…”","listeners assume al-Khudrī: tadlīs al-shuyūkh"],
              ["The Badr wording","comes only through this channel"]]}}),
          /* 1b. Badr news / Hudaybiyya */
          N(cr(OI),
            "Fine, but then when did the victory actually reach the Muslims? Other reports say Hudaybiyya (628), which is far too late.",
            "Both are reports about when the good news was celebrated, not about when the verses were revealed. The prophecy is measured from revelation to the reversal. The Hudaybiyya reports come mursal from Qatāda and from al-Zuhrī via ʿUbaydullāh ibn ʿAbdillāh ibn ʿUtba. They fit the final victory of 627–628, while Rome's turn began in 622. Either way the verses were already being recited in Makkah years earlier.",
            "Badr or Hudaybiyya: the rejoicing",
            [
              "Qatāda (al-Ṭabarī 20/71; al-Bayhaqī, Dalāʾil): sound to Qatāda but mursal. Abu Bakr bet over five years, the term passed, and the Prophet ﷺ said “a few” means three to ten. Rome won at the time of the return from al-Ḥudaybiyya.",
              "al-Zuhrī ← ʿUbaydullāh ibn ʿAbdillāh ibn ʿUtba: the mursal form is the more correct one (al-Dāraquṭnī, al-ʿIlal 1/212).",
              "Rejected routes: Yaḥyā ibn Yaʿmar via Abū Bakr al-Hudhalī (matrūk); al-Kalbī ← Abū Ṣāliḥ ← Ibn ʿAbbās (al-Kalbī is accused of lying).",
              "30:4 “on that day the believers will rejoice” suits either occasion. It is a second promise, not the date of revelation."
            ],
            ["al-Ṭabarī, Jāmiʿ al-Bayān 20/71","al-Bayhaqī, Dalāʾil al-Nubuwwa","al-Dāraquṭnī, al-ʿIlal 1/212"])
        ],
        {shots:[
          {src:S('tirmidhi-darussalam-hasan-gharib'),cap:'Darussalam Jāmiʿ al-Tirmidhī: 3192 graded ḥasan gharīb; the note says the surah was revealed in Makkah before Hijra'},
          {src:S('tabari-zad-masir-makkan'),cap:'al-Ṭabarī 18/459 and Ibn al-Jawzī, Zād al-Masīr 7/286: marked, the ghalabat reading does not fit, and the surah is Makkan by consensus'},
          {src:S('tirmidhi-3194-niyar-wager'),cap:'Tirmidhī 3194 (Niyār b. Mukram): marked, the wager in Makkah, “biḍʿ” = three to nine years'},
          {src:S('muharrar-five-reasons-reject-badr'),cap:'al-Muḥarrar fī Asbāb al-Nuzūl: the reasons the Badr report cannot be the sabab al-nuzūl (highlight in the original)'},
              {src:S('muharrar-badr-report'),cap:'al-Muḥarrar fī Asbāb al-Nuzūl: marked, al-Tirmidhī’s Badr report, and “this chain is weak for two reasons”'},
          {src:S('istiab-ibn-abbas-sahih'),cap:'al-Istīʿāb: the Ibn ʿAbbās report graded ṣaḥīḥ'}
        ]}),
      /* 2. ghalabat */
      N(cr(OI,RI,{server:'DR',channel:'muslim-general'}),
        "Ibn ʿUmar, Abu Saʿīd and others are reported to have read ghalabat al-Rūm … sa-yughlabūn: “the Romans have defeated [Persia] … and they will be defeated.” Al-Ṭabarī and al-Qurṭubī both record it. On that reading the verse describes a Roman win at Badr and predicts nothing about a Roman comeback.",
        "No canonical reading, whether of the seven, the ten or the fourteen, has ghalabat. All read ghulibat. The Ibn ʿUmar chain runs through al-Ḥasan al-Jufrī, of whom al-Bukhārī said “his hadith is rejected”, and the Abu Saʿīd version leads back to ʿAṭiyya again. Al-Ṭabarī quotes the variant only to reject it: the only permissible reading is ghulibat, “because of the consensus of the reciters on it.” Critics usually quote his first two lines and leave out his verdict.",
        "The “ghalabat” reading",
        [
          "Steelman · it is genuinely reported and recorded in the major tafāsīr, so the objection has a real basis.",
          "Answer · al-Ṭabarī: «والصواب من القراءة في ذلك عندنا الذي لا يجوز غيره ﴿الم غُلِبَتِ الرُّومُ﴾ بضم الغين، لإجماع الحجة من القراء عليه» (“the correct reading, and the only permissible one, is ghulibat… by the consensus of the reciters”).",
          "Answer · al-Ṭabarī's grammar point: whoever reads ghalabat must also read sa-yughlabūn, otherwise the verse would announce as future news what had already happened, which makes no sense (al-Ṭabarī 18/459).",
          "Answer · the chain: Ibn Wakīʿ ← his father ← al-Ḥasan al-Jufrī ← Sulayṭ ← Ibn ʿUmar. Al-Bukhārī on al-Jufrī: munkar al-ḥadīth (Tahdhīb al-Kamāl 6/73). Al-Naḥḥās/al-Qurṭubī: the “Syrian reading” report goes through ʿIṣma, whom Aḥmad called weak.",
          "Turn the tables · Abū al-Dardāʾ warned about exactly this: «سيجيء أقوام يقرؤون: الم غَلَبَت الروم، وإنما هي غُلِبَت» (“people will come who recite ghalabat al-Rūm, but it is ghulibat”), al-Ḥākim 2/410, who graded the chain sound.",
          "Farid (shared on Deenresponds): all canonical reciters read ghulibat, and the first to recite otherwise was al-Kalbī.",
          "Even granting it (arguably) · ghalabat … sa-yughlabūn would still be a prophecy: Rome held at Muʾta (629), and the Muslims broke it at Yarmūk (636), within “a few years”. Either reading predicts something."
        ],
        ["al-Ṭabarī, Jāmiʿ al-Bayān on 30:2 (and 18/459)","Tahdhīb al-Kamāl 6/73","al-Qurṭubī, al-Jāmiʿ li-Aḥkām al-Qurʾān on 30:2","al-Ḥākim, al-Mustadrak 2/410","Mawsūʿat al-Tafsīr al-Maʾthūr on 30:2"],
        [],
        {shots:[
          {src:S('tabari-ghulibat-ijma'),cap:'al-Ṭabarī: “the correct reading, and no other is permitted, is ghulibat… by consensus of the reciters” (highlight in the original)'},
          {src:S('mawsua-tafsir-abu-darda-ghalabat-shadhdha'),cap:'Mawsūʿat al-Tafsīr al-Maʾthūr: marked, Abū al-Dardāʾ, “people will come who recite ghalabat”'},
          {src:S('ibn-abbas-ghulibat-ghalabat'),cap:'Ibn ʿAbbās: “ghulibat wa-ghalabat”, Persia beat them first, then Rome beat Persia'}
        ],
        quotes:[{by:"Abū al-Dardāʾ",ar:"سيجيء أقوام يقرؤون: الم غَلَبَت الروم، وإنما هي غُلِبَت",en:"People will come who recite “Alif Lām Mīm, the Romans have defeated”, but it is “the Romans have been defeated”.",ref:"al-Ḥākim, al-Mustadrak 2/410"}]}),
      /* 3. bid' */
      N(cr(OI,RI),
        "Biḍʿ means three to nine years. Persia beat Rome in 613–614, and Rome's decisive victory was in 627–628. That is 13–14 years, so the prophecy missed its own deadline.",
        "The clock does not start at the defeat. It starts at the revelation, about 615 CE, and the promised event is Rome prevailing again, which began with Heraclius' victories in 622 and the liberation of Asia Minor: about seven years. The window was not set by Muslims after the fact either. In the Abu Bakr wager the Prophet ﷺ himself told him, “Why didn't you take precautions? Biḍʿ is between three and nine.”",
        "Biḍʿ sinīn: the 3–9 year window",
        [
          "Steelman · if you count from Jerusalem 614 to Nineveh 627, you get 13 years, outside the window.",
          "Answer · the verse speaks of what happens after it is revealed. From c. 615 to 622 is about 7 years, and even from 614 it is 8.",
          "Answer · Britannica on Heraclius: he “liberated Asia Minor (622)”, then destroyed the main Persian force at Nineveh (627) and occupied Dastagird (628). 622 is the turn.",
          "Answer · Tirmidhī 3191 (Ibn ʿAbbās): «ألا احتطت يا أبا بكر؟ فإن البضع ما بين الثلاث والتسع» (“Why didn't you take precautions, Abu Bakr? Biḍʿ is between three and nine”). Qatāda's mursal has “three to ten”. Either way the term was fixed in Makkah, before the result.",
          "Ibn Kathīr and the majority of the ʿulamāʾ: biḍʿ = 3 to 9 years.",
          "Badr check · Jerusalem fell in May 614 and Badr was in March 624: 9 years 8 months. Even the latest reckoning of the believers' rejoicing stays under ten."
        ],
        ["Tirmidhī 3191","al-Ṭabarī 20/71 (Qatāda)","Ibn Kathīr on 30:2–5","Encyclopaedia Britannica, “Heraclius”"],
        [
          N(cr(OI,RI),
            "But the Qurʾān never says “three to nine years”. It only says biḍʿ sinīn, “a few years”. The 3–9 was added by commentators later, so you can stretch the window to whatever fits.",
            "The 3–9 was not added later. The Prophet ﷺ defined it himself, in Makkah, while the bet with the Quraysh was still running and before anyone knew the result: “Biḍʿ is between three and nine.” al-Māwardī calls it a naṣṣ, an explicit text, from the Messenger ﷺ. The definition makes the prophecy easier to falsify, not harder: anything outside 3–9 (or at most 10) would have been a failure. And Rome's turn in 622 came about seven years after the revelation, inside either count.",
            "“It doesn't say 3 to 9 years”",
            [
              "Steelman · biḍʿ by itself is an indefinite word (“some, a few”), and on its own it gives no exact number.",
              "Answer · the Prophet ﷺ fixed it in the wager reports: «هلّا احتطتَ، فإنّ البِضع ما بين الثلاث إلى التسع» (“Why didn't you take precautions? Biḍʿ is between three and nine”, al-Ṭabarī on 30:3, from Ibn ʿAbbās; Tirmidhī 3191).",
              "Answer · Ibn ʿĀshūr's version: Abu Bakr had named six years, the six passed before Rome prevailed, and the Prophet ﷺ said «ألا أخفضتَ… ألا جعلته إلى دون العشر، فإن البضع ما بين الثلاث إلى التسع» (“Why didn't you make it under ten? Biḍʿ is between three and nine”). The window was public before the outcome.",
              "Answer · al-Māwardī (al-Nukat wa-l-ʿUyūn) on «في بضع سنين»: “it is between three and ten, and this is a text (naṣṣ) from the Messenger ﷺ.” Some linguists said 1–10 or 2–9. No one makes it longer than ten.",
              "Answer · so the critic's “you can stretch it” fails. A word fixed by the Prophet ﷺ to under ten, at the time of the bet, is a tighter deadline than most prophecies give.",
              "Turn the tables · the critics who say the prophecy “failed” use this same 3–9 window to make their case (branch above). They cannot say the window exists when they need a deadline and doesn't exist when the deadline is met."
            ],
            ["al-Ṭabarī on 30:3 (Ibn ʿAbbās)","Tirmidhī 3191","Ibn ʿĀshūr, al-Taḥrīr wa-l-Tanwīr on 30:3","al-Māwardī, al-Nukat wa-l-ʿUyūn on 30:3"],
            [],
            {shots:[
              {src:S('tabari-bid-three-to-nine'),cap:'al-Ṭabarī on 30:3 (tafsir.app): marked, the Prophet ﷺ to Abu Bakr, “biḍʿ is between three and nine”'},
              {src:S('ibn-ashur-bid-prophet'),cap:'Ibn ʿĀshūr, al-Taḥrīr wa-l-Tanwīr on 30:3 (tafsir.app): marked, “Why didn’t you make it under ten? Biḍʿ is between three and nine”'},
              {src:S('mawardi-four-opinions-suddi'),cap:'al-Māwardī, al-Nukat wa-l-ʿUyūn on 30:3 (tafsir.app): marked, biḍʿ “is between three and ten, and this is a text from the Messenger ﷺ”'}]})
        ],
        {visual:{kind:'steps',items:[
          ["613–614","Persia takes Damascus and Jerusalem"],
          ["c. 615","30:2–5 revealed in Makkah; Abu Bakr's wager"],
          ["622","Heraclius' first victories: Asia Minor freed (≈ 7 years)"],
          ["624","Badr: the believers rejoice (30:4)"],
          ["627–628","Nineveh; Khosrow II falls"],
          ["630","The True Cross is returned to Jerusalem"]]},
         shots:[
          {src:S('anthony-shoemaker-jerusalem-614'),cap:'Anthony & Shoemaker: Jerusalem fell in “not even a whole month, but a few days” (614)'},
          {src:S('ibn-kathir-bid-wager'),cap:'Tafsīr Ibn Kathīr on 30:2–5: marked, the wager, “biḍʿ is less than ten”, and al-Tirmidhī’s “ḥasan gharīb”'}]}),
      /* 4. adna */
      N(cr(OI),
        "“Fī adnā al-arḍ” is vague. Apologists even say it means “the lowest land” and point to the Dead Sea, which no classical commentator said.",
        "We don't need the “lowest point” reading. The classical meaning is “the nearest land”: the part of Rome's territory nearest the Arabs, or nearest Persia. Ibn ʿAbbās says the edge of al-Shām, al-Suddī and Muqātil say Jordan and Palestine, Mujāhid says al-Jazīra, and many reports name the area between Adhriʿāt and Buṣrā. Jerusalem and Syria fell in exactly that region in 613–614. A concrete place that fits the history is the opposite of vague.",
        "Adnā al-arḍ: the nearest land",
        [
          "al-Ṭabarī: «ومعنى قوله أدنى: أقرب» (“adnā means nearest”), from dunuww, nearness. Ubayy ibn Kaʿb read «في أداني الأرض», “in the nearest parts of the land” (Zād al-Masīr).",
          "Ibn ʿAbbās: the edge of al-Shām (al-Ṭabarī). al-Suddī: Jordan and Palestine (al-Māwardī; Zād al-Masīr; al-Baḥr al-Muḥīṭ). Muqātil: Jordan and Palestine (al-Qurṭubī). Mujāhid: al-Jazīra (Upper Mesopotamia), Rome's land nearest Persia. ʿIkrima and others: between Adhriʿāt and Buṣrā (al-Ṭabarī; al-Ālūsī, Rūḥ al-Maʿānī).",
          "Ibn Khaldūn: “the nearest land in the verse is Adhriʿāt and Buṣrā, where these wars took place.” Yāqūt (Muʿjam al-Buldān 1/130): Adhriʿāt is on the edge of al-Shām, bordering al-Balqāʾ.",
          "Reasoned Islam: “a land close by”, referring to the destruction of nearby places like Syria and Jerusalem.",
          "Honest note · adnā can also mean “lower”, and al-Suddī and Muqātil place the defeat in Jordan and Palestine, the region of the Dead Sea. What that does and doesn't prove is in the next branch: keep “nearest land” as the main case."
        ],
        ["al-Ṭabarī on 30:3","al-Māwardī, al-Nukat wa-l-ʿUyūn on 30:3","al-Qurṭubī on 30:3","Ibn al-Jawzī, Zād al-Masīr on 30:3","al-Ālūsī, Rūḥ al-Maʿānī on 30:3","Ibn Khaldūn, Tārīkh","Yāqūt, Muʿjam al-Buldān 1/130"],
        [
          N(cr(OI),
            "Muslims now claim adnā al-arḍ means “the lowest land on Earth”, the Dead Sea, and that the defeat happened there. That is a modern invention: every classical scholar says adnā means “nearest”.",
            "Half right. As the meaning of the word, the classical reading is “nearest”, and the case for the prophecy does not rest on “lowest”. But as a fact about the place, it holds: al-Suddī and Muqātil, two early exegetes, put the defeat in “Jordan and Palestine”, the Jordan Rift, whose Dead Sea shore is the lowest land on Earth (about 440 m below sea level). In the 614 campaign the Byzantine troops meant to relieve Jerusalem were garrisoned at Jericho, the lowest city in the world, and fled before the Persian army. So one classical opinion places the defeat in the lowest land on Earth, and adnā can carry that sense too. Present it as a fitting second layer, not as the proof.",
            "“The lowest land”: what you can and can't claim",
            [
              "Steelman · al-Ṭabarī and al-Qurṭubī both gloss adnā as aqrab (“nearest”). No classical commentator says “lowest in elevation”. Ubayy's reading adānī al-arḍ also means “nearest parts”.",
              "Answer · the word: adnā is the elative of d-n-w and can also mean “lower, lesser”, as in 2:61, «أتستبدلون الذي هو أدنى بالذي هو خير» (“Would you exchange what is lower for what is better?”). One word carrying two true senses is a known feature of Qurʾānic Arabic. That is a reading on top of the classical one, not against it.",
              "Answer · the place: al-Suddī and Muqātil say the defeat was in Jordan and Palestine (al-Māwardī, Zād al-Masīr, al-Baḥr al-Muḥīṭ, al-Qurṭubī). That region is the Jordan Rift Valley, and the Dead Sea's shores are “the lowest land-based elevation on Earth”.",
              "Answer · the history: Antiochus Strategos records that Modestos raised the Byzantine troops garrisoned at Jericho to relieve Jerusalem in 614, and they fled at the sight of the Persian army. Jericho, 258 m below sea level in the Jordan Valley, is the lowest city in the world.",
              "Don't claim · that a battle was fought “at the Dead Sea”, or a 622 battle there. Heraclius' 622 campaign was in Asia Minor. The defeats the sources name are Antioch (613), Jerusalem (614), and Adhriʿāt–Buṣrā on the Ḥawrān plateau (ʿIkrima, Ibn ʿĀshūr), which are not low.",
              "Don't claim · that this is a scientific miracle no one could have known. Then the opponent only has to show al-Ṭabarī's “adnā means nearest” and you lose the exchange. Lead with “nearest land” (fully classical); add “and one early opinion puts it in the lowest land on Earth” as a bonus.",
              "How to say it · “The verse says adnā al-arḍ: the nearest land, by the classical tafsīr. Al-Suddī and Muqātil place it in Jordan and Palestine, and that region also holds the lowest land on Earth, where the Byzantine garrison at Jericho fled in 614. The word fits both.”"
            ],
            ["Qurʾān 2:61, 30:3","al-Māwardī, al-Nukat wa-l-ʿUyūn on 30:3","al-Qurṭubī on 30:3","Antiochus Strategos (via Wikipedia, “Sasanian conquest of Jerusalem”)","Wikipedia, “Dead Sea”; “Jericho”"],
            [],
            {facts:[["Dead Sea shore","≈ 440 m below sea level: lowest land on Earth"],["Jericho","258 m below sea level: lowest city"],["al-Suddī · Muqātil","defeat in Jordan and Palestine"],["al-Ṭabarī","adnā = aqrab (nearest)"]],
             shots:[
              {src:S('mawardi-four-opinions-suddi'),cap:'al-Māwardī on 30:3 (tafsir.app): marked, Ibn ʿAbbās “the edges of al-Shām”, al-Suddī “Jordan and Palestine”'},
              {src:S('qurtubi-muqatil-adna-aqrab'),cap:'al-Qurṭubī on 30:3 (tafsir.app): marked, Muqātil “in Jordan and Palestine”, and “adnā means nearest”'},
              {src:S('wiki-dead-sea-lowest'),cap:'Wikipedia, “Dead Sea”: marked, its shores are “the lowest land-based elevation on Earth”'},
              {src:S('wiki-jericho-lowest-city'),cap:'Wikipedia, “Jericho”: 258 m below sea level in the Jordan Valley, marked, “the lowest city in the world”'},
              {src:S('wiki-614-jericho-garrison'),cap:'Wikipedia, “Sasanian conquest of Jerusalem” (after Antiochus Strategos): marked, Modestos raises the Byzantine garrison at Jericho, and “they fled, fearing a suicidal battle”'}]})
        ],
        {shots:[
          {src:S('tabari-adna-aqrab'),cap:'al-Ṭabarī on 30:3 (tafsir.app): marked, Ibn ʿAbbās “the edge of al-Shām”, and “adnā means nearest, from dunuww and nearness”'},
          {src:S('tabari-ikrima-adhriat'),cap:'al-Ṭabarī on 30:3 (tafsir.app): marked, ʿIkrima, “the nearest land at that time was Adhriʿāt; they met there and Rome was defeated”'},
          {src:S('mawardi-four-opinions-suddi'),cap:'al-Māwardī on 30:3 (tafsir.app): the four opinions on where the defeat was'}]}),
      /* 5. vagueness */
      N(cr(OI),
        "Even so, the verse doesn't say who beat Rome or whom Rome will beat, and the commentators give different explanations. A text that can be read several ways can't fail, so it can't count as a prophecy.",
        "In 615 there were exactly two great powers at war. “The Romans were defeated” can only mean by Persia, and “they will prevail” can only mean over Persia. Every commentator reads it that way. The prediction is specific and could have failed: the loser of the moment (Rome) recovers, against the winner (Persia), within a stated window (3–9 years), with a second promise attached (the believers will rejoice). The different tafsīr opinions concern details such as the place and the exact date, not the claim itself.",
        "Too vague to fail?",
        [
          "Steelman · prophecies that never name names can be fitted to anything after the fact.",
          "Answer · there was no third party in the war, so naming Persia would add nothing.",
          "Answer · the Muslims understood it as testable at the time: Abu Bakr bet on it publicly with the Quraysh (Ubayy ibn Khalaf), with a deadline (Tirmidhī 3191, 3194).",
          "Why not give the exact year? Arab, Roman and Persian calendars differed, and biḍʿ covers them all. Had a year been named, the objection would move on to the month, then the day.",
          "Contrast · a “prophecy” that cannot fail would not need a bet, a deadline, or a superpower at its lowest point."
        ],
        ["Tirmidhī 3191, 3194","al-Ṭabarī on 30:2–5"]),
      /* 6. vaticinium ex eventu */
      N(cr(RI,{server:'DR',channel:'muslim-questions'}),
        "Academic scholars say it was written after the events. Tommaso Tesei (“The Romans Will Win!”, Der Islam 2018) reads Q 30:2–7 in the light of 7th-century political eschatology, as a vaticinium ex eventu.",
        "Tesei is one voice, not a consensus. The very r/AcademicQuran post that cited him also cited Zishan Ghaffar, Juan Cole and Nicolai Sinai as undermining his conclusions. The manuscript evidence also cuts against “added later”: the Tübingen fragment (MA VI 165, c. 650–700) already contains Sūrat al-Rūm with ghulibat. And the Islamic transmission ties the verses to a Makkan wager years before Rome's recovery.",
        "“Written after the fact”",
        [
          "Steelman · Tesei places the passage among late-antique apocalyptic texts about the Roman–Persian war, which is a serious academic argument.",
          "Answer · the same thread's author admitted Ghaffar, Cole and Sinai cut against Tesei.",
          "Answer · Bosworth (Ṭabarī translation, footnote): the text is usually read with the passive ghulibat al-Rūm, then the active sa-yaghlibūn, and taken to refer to a battle of the Persian invasion of the Levant in 613–14. Western scholarship reads it as a passive defeat followed by a prediction of recovery.",
          "Answer · the Tübingen Qurʾān fragment (Universitätsbibliothek Tübingen, MA VI 165), radiocarbon-dated to the later 7th century, contains this surah as we have it.",
          "Answer · an after-the-fact author would have dated it after Rome's recovery. The tradition does the opposite, consistently placing it before Rome's recovery in Makkah, with a bet and a deadline."
        ],
        ["Tommaso Tesei, “‘The Romans Will Win!’ Q 30:2–7 in Light of 7th c. Political Eschatology,” Der Islam 95/1 (2018)","C.E. Bosworth (tr.), The History of al-Ṭabarī, vol. V, footnote","Tübingen MA VI 165"],
        [],
        {shots:[{src:S('tesei-abstract'),cap:'Tesei, “The Romans Will Win!” (Der Islam 2018): marked, title and abstract'}]}),
      /* 7. related: Romans majority at the Hour (Averroes, carried over) */
      N(AVM,
        "Another “Roman” prophecy failed: “the Romans will be the most numerous people when the Hour comes” (Muslim 2898). But the Roman Empire fell long ago.",
        "In the hadith, al-Rūm means the Christian/Western peoples who inherited Rome, not an empire that would never fall. The Prophet ﷺ himself foretold the conquest of Byzantine lands. Al-Qāḍī ʿIyāḍ (d. 544 AH) already saw the hadith coming true: “today they are the most numerous nation in the world.”",
        "“The Romans will be the majority at the Hour”",
        [
          "Meaning of al-Rūm · the historian Hugh N. Kennedy (The Great Arab Conquests): in Arabic of that period al-Rūm covered Greeks and other Christian peoples, and later their successors.",
          "Qurʾān 9:29 was revealed about the Byzantine army, and it speaks of “those given the Scripture”: Rome and the Christians are used almost interchangeably.",
          "Al-Qāḍī ʿIyāḍ: “The truth of this hadith has already become visible: today they are the most numerous nation in the world, excluding Yaʾjūj and Maʾjūj.”",
          "ʿAmr ibn al-ʿĀṣ, in the hadith itself: the reason is their qualities: patience in trials, swift recovery after calamity, and charity to the weak."
        ],
        ["Ṣaḥīḥ Muslim 2898","Qurʾān 9:29","al-Qāḍī ʿIyāḍ, Ikmāl al-Muʿlim","Hugh N. Kennedy, The Great Arab Conquests"],
        [],
        {quotes:[{by:"al-Qāḍī ʿIyāḍ (d. 544 AH)",en:"The truth of this hadith has already become visible: today they are the most numerous nation in the world, excluding the tribes of Yaʾjūj and Maʾjūj.",ref:"On Ṣaḥīḥ Muslim 2898"}]})
    ],
    {visual:{kind:'compare',
      left:{title:"Foretold (c. 615, Makkah)",items:["The Romans have been defeated in the nearest land","They will prevail again within biḍʿ (3–9) years","The believers will rejoice that day"]},
      right:{title:"Fulfilled",items:["613–614: Persia takes Damascus and Jerusalem","622: Heraclius' first victories (≈ 7 years later)","624 Badr · 627 Nineveh · 630 the Cross returned"]}},
     facts:[["Revealed","Makkah, c. 615 CE (consensus: a Makkan surah)"],["Window","biḍʿ = 3–9 years (Tirmidhī 3191)"],["Turn","622 CE, Heraclius' counter-offensive"],["Badr report","ḥasan gharīb (al-Tirmidhī), ʿAṭiyya al-ʿAwfī: weak"],["Reading","ghulibat, by consensus of the reciters"]]}
  ),
  sum:"Revealed in Makkah c. 615, at Rome's lowest point, the Qurʾān gave a 3–9-year window. Heraclius turned the war in 622. The Badr report (ʿAṭiyya) and the ghalabat reading (al-Jufrī) are weak, and al-Ṭabarī rejects the latter by the reciters' consensus."
});
})();
