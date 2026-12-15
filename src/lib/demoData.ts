import type { AppLanguage, GradingReport, RoastLevel } from "@/types/grading";

const SHARED_POINTS_EN = [
  {
    point: "Event theme & dates (Green Futures Week, 14–18 April)",
    status: "hit" as const,
    dataFileRef: "Data File p.3 Principal's Memo",
    howToFix: "Solid bankable mark — keep it, and bonus points if you mention it's organized by the Student Eco-Committee.",
  },
  {
    point: "Zero-disposable lunchbox reward scheme + free reusable box criteria",
    status: "partial" as const,
    dataFileRef: "Data File p.5 Canteen Meeting Minutes",
    howToFix: "Add both missing conditions: 'collect 5 eco-stamps for a drink voucher' AND 'free bamboo lunchbox for the first 200 registrants only'.",
  },
  {
    point: "Net available budget HK$7,300 (HK$8,500 cap minus last year's HK$1,200 deficit)",
    status: "wrong" as const,
    dataFileRef: "Data File p.6 Finance Email + Audio Notes",
    howToFix: "Never copy the first dollar sign you see! Write: 'After deducting last year's deficit of HK$1,200, the remaining budget available is HK$7,300.'",
  },
  {
    point: "Relocate opening talk to Covered Playground due to School Hall renovation + wet-weather backup",
    status: "missed" as const,
    dataFileRef: "Data File p.7 Urgent School Office Notice",
    howToFix: "Add: 'Due to ongoing renovation work in the School Hall, the opening talk will be relocated to the Covered Playground, with Classrooms 301–303 reserved as a wet-weather contingency.'",
  },
  {
    point: "Invite community eco-group GreenStep HK to host a clothing upcycling workshop",
    status: "hit" as const,
    dataFileRef: "Data File p.4 Activity Brainstorm Sheet",
    howToFix: "Spot on! Paraphrasing 'upcycling workshop' in your own words will also boost your Language score.",
  },
  {
    point: "Ask class teachers to submit participant headcounts via School Intranet by 28 March",
    status: "missed" as const,
    dataFileRef: "Data File p.3 Principal's Memo Footnote",
    howToFix: "Always read the fine print at the bottom! Add the 28 March deadline and the School Intranet submission channel.",
  },
];

export const DEMO_REPORTS_EN: Record<RoastLevel, GradingReport> = {
  mild: {
    isDemo: true,
    language: "en",
    roastLevel: "mild",
    meta: {
      taskTitle: "Part B2 Task 8: Proposal for School Green Futures Week",
      partTrack: "Part B2",
      detectedTextType: "Formal Proposal",
      targetAudience: "Principal & School Executive Committee",
      estimatedDseLevel: "Level 3 (almost knocking on Level 4's door)",
      wordCountEstimate: 218,
      handwritingRoast: "Mostly neat and readable, though the last two lines tilted upward like the Peak Tram—save a little energy for the finale!",
    },
    roastHeadline: "This proposal is giving plain boiled water—polite, neat, and mysteriously missing the Data File flavor.",
    overallVerdict:
      "Bestie, your tone is super respectful and your layout looks tidy, but it feels like you read the Data File on 1% battery. You walked straight into the finance deficit math trap and ghosted both the Hall renovation notice and the 28 March deadline. Your English foundation is actually solid—just swap out a few Chinglish classics and drop that accidental 'Yours sincerely' at the end, and you're cruising into Level 4–5 territory!",
    topPriorityFix:
      "Before writing next time, star every number, venue change, and footnote in the Data File and tick them off as you write—and remember: Proposals NEVER end with 'Yours sincerely'!",
    totalScore: 11,
    totalMax: 18,
    scores: {
      taskCompletion: {
        score: 5,
        max: 9,
        summaryRoast:
          "5 out of 9 is like ordering dim sum and accidentally leaving out the har gow and siu mai—technically a meal, but you left the best marks on the table.",
        points: [
          {
            ...SHARED_POINTS_EN[0],
            comment: "Nailed the event name and dates right out of the gate. Clean start!",
          },
          {
            ...SHARED_POINTS_EN[1],
            comment: "You mentioned free lunchboxes, but skipped the 5-stamp drink voucher and the 'first 200 students' cap—leaving us on a cliffhanger.",
          },
          {
            ...SHARED_POINTS_EN[2],
            comment: "You spotted HK$8,500 and ran with it, politely ignoring the HK$1,200 deficit underneath. Thank goodness you aren't doing the school's taxes.",
          },
          {
            ...SHARED_POINTS_EN[3],
            comment: "The School Hall is under renovation, friend—inviting the whole school there means everyone's getting free drywall dust with their eco-talk.",
          },
          {
            ...SHARED_POINTS_EN[4],
            comment: "Got GreenStep HK and the workshop theme right—easy mark pocketed.",
          },
          {
            ...SHARED_POINTS_EN[5],
            comment: "You scrolled past the footnote on p.3 like it was Apple Terms & Conditions. HKEAA loves hiding marks right at the bottom!",
          },
        ],
      },
      language: {
        score: 3,
        max: 5,
        summaryRoast:
          "Totally understandable without a decoder ring, which keeps you safe at 3/5—just trim the Data File copy-pasting and a couple of classic HK English slips.",
        liftingAlert:
          "Paragraph 2 lifts two phrases almost word-for-word ('promote environmental awareness among students through interactive workshops'). Switch up the verbs and sentence structure so HKEAA doesn't cap your mark!",
        corrections: [
          {
            original: "I very suggest that our school can hold this meaningful event.",
            revised: "I strongly recommend that our school host this meaningful event.",
            category: "Chinglish + Collocation",
            roastExplanation:
              "'Very suggest' is a direct Cantonese-to-English cameo. Use 'strongly recommend' followed by the bare infinitive ('host') and you instantly sound Band 5.",
          },
          {
            original: "Because the budget is $8,500, so we have enough money to buy gifts.",
            revised: "With an available budget of HK$7,300, we can afford the eco-friendly incentives.",
            category: "Double Conjunction (Because...so)",
            roastExplanation:
              "'Because' and 'so' have a restraining order in English—never put them in the same sentence. Pick one, or open smoothly with 'With an available budget of...'.",
          },
          {
            original: "Students will interest in joining the upcycling clothes activity.",
            revised: "Students will be keen to participate in the clothing upcycling workshop.",
            category: "Part of Speech Slip",
            roastExplanation:
              "'Interest' needs to be the adjective 'interested' (plus 'be'). Want extra polish? Upgrade to 'will be keen to participate in'.",
          },
        ],
      },
      coherence: {
        score: 2,
        max: 2,
        summaryRoast:
          "Crisp paragraphing and clear subheadings—honestly a joy to scan. Full 2/2 marks, no notes!",
        tips: [
          "Keep leading every section with a punchy topic sentence before unpacking Data File details.",
          "Try smooth transitions like 'In terms of logistics,' or 'Regarding budgetary constraints,' to link sections effortlessly.",
        ],
      },
      appropriacy: {
        score: 1,
        max: 2,
        summaryRoast:
          "Lovely formal tone, except you opened like a Proposal and signed off with 'Yours sincerely'—a surprise fusion genre HKEAA didn't order.",
        detectedFormat: "Proposal × Formal Letter Mashup",
        expectedFormat: "Formal Proposal (Title + Subheadings + Conclusion, NO letter sign-off)",
        toneCheck: "Polite and suitably formal, just a tiny letter-writing slip at the end",
        formatChecklist: [
          { item: "Clear Proposal Title", passed: true, note: "Great title ('Proposal on Green Futures Week')—sets the right stage." },
          { item: "Section Subheadings", passed: true, note: "Background, Activities, and Budget headings make it super scannable." },
          { item: "No Letter Salutation / Sign-off", passed: false, note: "Drop 'Yours sincerely'—once your Conclusion finishes, put the pen down!" },
          { item: "Formal Objective Register", passed: true, note: "Zero contractions or slang—very professional." },
        ],
      },
    },
    upgradedSample: {
      weakOriginal:
        "I very suggest that our school can hold the opening talk in the hall. Because the budget is $8,500, so we have enough money to give students free lunch boxes and let them interest in green life.",
      bandFiveDoubleStarRewrite:
        "Given the ongoing renovation of the School Hall, it is proposed that the opening talk be relocated to the Covered Playground, with Classrooms 301–303 designated as a wet-weather backup. After deducting last year's HK$1,200 deficit, the remaining budget of HK$7,300 will fund reusable bamboo lunchboxes for the first 200 registrants and stamp-card incentives to foster sustainable habits.",
      whyItWorks:
        "Three effortless level-ups: (1) 'Given the ongoing renovation...' dodges 'Because...so' while scoring the venue-change point; (2) 'it is proposed that ... be relocated' brings authentic Formal Proposal polish; (3) the math is accurate and every Data File idea is cleanly paraphrased!",
    },
  },
  medium: {
    isDemo: true,
    language: "en",
    roastLevel: "medium",
    meta: {
      taskTitle: "Part B2 Task 8: Proposal for School Green Futures Week",
      partTrack: "Part B2",
      detectedTextType: "Formal Proposal (with a surprise Formal Letter plot twist at the end)",
      targetAudience: "Principal & School Executive Committee",
      estimatedDseLevel: "Level 3 (living dangerously close to the edge)",
      wordCountEstimate: 218,
      handwritingRoast: "Started strong, then the final three lines entered 'ER doctor writing a prescription' mode—we can all tell the invigilator yelled '2 minutes left'.",
    },
    roastHeadline: "You stepped on every single HKEAA trap AND invented a hybrid Proposal-Letter—are you taking the exam or stress-testing the marker?",
    overallVerdict:
      "My friend, this script is a museum exhibit of classic HKDSE Paper 3 traps! The Finance email literally spelled out the HK$1,200 deficit deduction and you still wrote HK$8,500 with full confidence. You also booked the whole school into a School Hall that's actively under renovation—is 'breathing concrete dust' part of Green Week? Throw in the eternal Chinglish duo ('I very suggest' + 'Because...so') and a random 'Yours sincerely' slapped onto a Proposal, and you've donated 7 easy marks to HKEAA. Good news: your structure is actually super clean, so fix the Data File audit + grammar and you'll shoot straight up to Level 4–5!",
    topPriorityFix:
      "Kill three habits today: (1) read EVERY footnote, urgent notice, and subtraction trap in the Data File; (2) ban 'Because...so' and 'very + verb' from your vocabulary forever; (3) memorize Proposal format—Title + Subheadings, ZERO 'Yours sincerely'!",
    totalScore: 11,
    totalMax: 18,
    scores: {
      taskCompletion: {
        score: 5,
        max: 9,
        summaryRoast:
          "5 out of 9—you found every single trap in the Data File and stepped directly onto each one with 100% precision.",
        points: [
          {
            ...SHARED_POINTS_EN[0],
            comment: "At least the event name and dates survived intact—credit where it's due.",
          },
          {
            ...SHARED_POINTS_EN[1],
            comment: "You promised free lunchboxes to everyone and forgot the 'first 200 students' cap and stamp-card drink voucher. Are you paying out of pocket when 1,000 kids line up?",
          },
          {
            ...SHARED_POINTS_EN[2],
            comment: "The email literally said subtract the HK$1,200 deficit, yet you boldly wrote HK$8,500. Did your calculator take the day off? Easy mark gone!",
          },
          {
            ...SHARED_POINTS_EN[3],
            comment: "Urgent notice: the School Hall is CLOSED for renovation. Booking an assembly there turns Green Week into 'Hard-Hat Safety Week'. Completely missed!",
          },
          {
            ...SHARED_POINTS_EN[4],
            comment: "Successfully locked in GreenStep HK and the upcycling workshop—nice save.",
          },
          {
            ...SHARED_POINTS_EN[5],
            comment: "You ghosted the 28 March deadline at the bottom of p.3 like an unread group chat. No deadline = teachers submitting forms next decade.",
          },
        ],
      },
      language: {
        score: 3,
        max: 5,
        summaryRoast:
          "Reads like internal Google Translate mixed with a few copy-pasted Data File sentences. 3/5 is honestly the 'your paragraphs were neat' courtesy rate.",
        liftingAlert:
          "Ctrl+C / Ctrl+V Alert! Paragraph 2 lifts a whole phrase straight out of the Data File ('promote environmental awareness among students through interactive workshops'). HKEAA caps wholesale lifting—paraphrase or stay stuck at 3/5!",
        corrections: [
          {
            original: "I very suggest that our school can hold this meaningful event.",
            revised: "I strongly recommend that our school host this meaningful event.",
            category: "Hall-of-Fame Chinglish",
            roastExplanation:
              "What in the Hong Kong English is 'very suggest'? You can't slap 'very' in front of a verb! Switch to 'strongly recommend' + bare infinitive ('host') and drop the clunky 'can'.",
          },
          {
            original: "Because the budget is $8,500, so we have enough money to buy gifts.",
            revised: "With an available budget of HK$7,300, we can afford the eco-friendly incentives.",
            category: "Because...so Jump Scare",
            roastExplanation:
              "We've been banning 'Because...so' since Form 1 and it STILL made a cameo in S6! Kill one of them, or flex with 'With an available budget of...'.",
          },
          {
            original: "Students will interest in joining the upcycling clothes activity.",
            revised: "Students will be keen to participate in the clothing upcycling workshop.",
            category: "Grammar Wipeout",
            roastExplanation:
              "'Interest' is a verb here—you can't just glue 'in' after it. Say 'will be interested in', or upgrade to 'will be keen to participate in' for instant 5* energy.",
          },
        ],
      },
      coherence: {
        score: 2,
        max: 2,
        summaryRoast:
          "The one section that kept my blood pressure normal: clean subheadings, logical grouping, zero detective work required. Full 2/2 marks!",
        tips: [
          "Keep using clear subheadings + one focused idea per paragraph—it's your Paper 3 cheat code.",
          "Bundle venue relocation + wet-weather contingency in the same Logistics section instead of scattering them.",
        ],
      },
      appropriacy: {
        score: 1,
        max: 2,
        summaryRoast:
          "Started as a crisp Formal Proposal, then randomly dropped 'Yours sincerely' at the bottom like you forgot what text type you were writing halfway through. 1/2—consider that tuition.",
        detectedFormat: "Identity-Crisis Mashup (Proposal + Formal Letter sign-off)",
        expectedFormat: "Formal Proposal",
        toneCheck: "Respectful enough, just tripped into letter-writing mode at the finish line",
        formatChecklist: [
          { item: "Formal Proposal Title", passed: true, note: "Clean, clear, looks the part." },
          { item: "Logical Subheadings", passed: true, note: "Markers can scan your structure in two seconds." },
          { item: "Zero Letter Sign-offs", passed: false, note: "Signing 'Yours sincerely' on a Proposal is an instant mark killer. Stop right after Conclusion!" },
          { item: "Formal Register", passed: true, note: "No 'gonna / wanna / thx' WhatsApp energy—saved your baseline." },
        ],
      },
    },
    upgradedSample: {
      weakOriginal:
        "I very suggest that our school can hold the opening talk in the hall. Because the budget is $8,500, so we have enough money to give students free lunch boxes and let them interest in green life.",
      bandFiveDoubleStarRewrite:
        "Given the ongoing renovation of the School Hall, it is proposed that the opening talk be relocated to the Covered Playground, with Classrooms 301–303 designated as a wet-weather backup. After deducting last year's HK$1,200 deficit, the remaining budget of HK$7,300 will fund reusable bamboo lunchboxes for the first 200 registrants and stamp-card incentives to foster sustainable habits.",
      whyItWorks:
        "Watch how a 5** script operates: (1) 'Given the ongoing renovation...' deletes 'Because...so' AND bags the venue-change mark; (2) 'it is proposed that ... be relocated' is peak Formal Proposal syntax; (3) the net HK$7,300 math is right and every phrase is freshly paraphrased ('reusable bamboo lunchboxes', 'foster sustainable habits')!",
    },
  },
  spicy: {
    isDemo: true,
    language: "en",
    roastLevel: "spicy",
    meta: {
      taskTitle: "Part B2 Task 8: Proposal for School Green Futures Week",
      partTrack: "Part B2",
      detectedTextType: "Transformer Text Type (Proposal on top, Formal Letter from the waist down)",
      targetAudience: "Principal & School Executive Committee (currently calling an emergency meeting)",
      estimatedDseLevel: "Level 3 (held off a cliff solely by your subheadings)",
      wordCountEstimate: 218,
      handwritingRoast: "Paragraphs 1–2 are human English; the final three lines evolved into Morse code meets an EKG monitor—my reading glasses nearly filed for early retirement!",
    },
    roastHeadline: "I drank three iced Americanos to survive 2AM marking, and sentence one woke me up faster than jumping into Victoria Harbour!",
    overallVerdict:
      "At 2:00 AM, I have to applaud your elite, surgical ability to fall for 100% of the traps HKEAA planted. Three sneaky twists sat in the Data File and you ghosted every single one as if you and the Data File exist in separate parallel universes! Then 'I very suggest' and 'Because...so' walked onto the page holding hands like two ancient Hong Kong exam legends, right before you signed a Formal Proposal with 'Yours sincerely'—were you proposing Green Week or resigning from school? Credit where it's due though: your paragraph structure is genuinely sharp. Actually read the Data File fine print and detox the Chinglish, and jumping from Level 3 to Level 5 is 100% within reach!",
    topPriorityFix:
      "Emergency 3-step CPR before your next mock: (1) highlight EVERY number, date, bracket, and urgent notice in the Data File and do the math BEFORE writing; (2) tattoo 'NO Because...so / NO very suggest' on your brain; (3) sticky-note on your desk: Proposals NEVER end with 'Yours sincerely'!",
    totalScore: 11,
    totalMax: 18,
    scores: {
      taskCompletion: {
        score: 5,
        max: 9,
        summaryRoast:
          "5 out of 9 is like paying full price for a hotel buffet, eating two bread rolls, and walking out—a whole table of lobster (Data File marks) sat right in front of you untouched!",
        points: [
          {
            ...SHARED_POINTS_EN[0],
            comment: "Event title and dates are accurate—thank you for confirming you did, in fact, open page 1 of the Data File.",
          },
          {
            ...SHARED_POINTS_EN[1],
            comment: "You wrote 'free lunchboxes' and forgot 'first 200 registrants' AND the stamp-card voucher. When 1,200 students, janitors, and parents queue up for free boxes, what's the exit plan?",
          },
          {
            ...SHARED_POINTS_EN[2],
            comment: "The Finance email screamed 'deduct the HK$1,200 deficit', yet you proudly wrote HK$8,500 available! Did your brain leave mental arithmetic on Mars? That mark evaporated instantly.",
          },
          {
            ...SHARED_POINTS_EN[3],
            comment: "The Urgent Notice literally said the School Hall is sealed for renovation, and you STILL invited the whole school inside—was 'Live Jackhammer Appreciation' a secret eco-activity?",
          },
          {
            ...SHARED_POINTS_EN[4],
            comment: "GreenStep HK + clothing upcycling workshop landed cleanly—one of the rare zero-turbulence moments on this flight.",
          },
          {
            ...SHARED_POINTS_EN[5],
            comment: "You completely ignored the 'submit headcount by 28 March' footnote. Are class teachers supposed to hand in numbers after global warming is solved?",
          },
        ],
      },
      language: {
        score: 3,
        max: 5,
        summaryRoast:
          "Your grammar rode an Ocean Park roller coaster—steep climbs, sudden drops—plus straight-up Data File copy-pasting. 3/5 means the marker was feeling remarkably charitable today.",
        liftingAlert:
          "Siren blaring! Paragraph 2 practically photocopied sentences straight from the Data File (wholesale lifting). HKEAA doesn't award Band 4–5 Language for elite copy-paste skills—rephrase in your own words!",
        corrections: [
          {
            original: "I very suggest that our school can hold this meaningful event.",
            revised: "I strongly recommend that our school host this meaningful event.",
            category: "Nuclear-Grade Chinglish",
            roastExplanation:
              "The moment 'I very suggest' hit the page, Shakespeare sat straight up in London! Modify 'recommend' with 'strongly', follow 'that' with the bare infinitive 'host', and watch it turn 100x cleaner.",
          },
          {
            original: "Because the budget is $8,500, so we have enough money to buy gifts.",
            revised: "With an available budget of HK$7,300, we can afford the eco-friendly incentives.",
            category: "Because...so Eternal Curse",
            roastExplanation:
              "DSE is around the corner and 'Because' and 'so' are STILL holding hands in your sentence—my heart rate just hit 130! Swap in 'With an available budget of...' and watch the upgrade happen.",
          },
          {
            original: "Students will interest in joining the upcycling clothes activity.",
            revised: "Students will be keen to participate in the clothing upcycling workshop.",
            category: "Part-of-Speech Pileup",
            roastExplanation:
              "Treating the verb 'interest' like an adjective while forgetting 'be' caused a multi-car grammar pileup. Use 'will be keen to participate in'—accurate AND Band 5* sleek.",
          },
        ],
      },
      coherence: {
        score: 2,
        max: 2,
        summaryRoast:
          "The single miracle that brought tears of joy to my eyes: you actually used clean subheadings and logical paragraphs! Full 2/2—never lose this superpower.",
        tips: [
          "Keep your golden formula: one crisp subheading + one laser-focused paragraph per theme—it already beats half the territory.",
          "Level up transitions with phrases like 'To address the venue constraints,' and 'In light of the revised budget,' so paragraphs snap together like Swiss watch gears.",
        ],
      },
      appropriacy: {
        score: 1,
        max: 2,
        summaryRoast:
          "Slapping 'Yours sincerely' onto a Formal Proposal is like showing up to a job interview in a tailored tuxedo and beach flip-flops—everything looked executive until the very last second!",
        detectedFormat: "Tuxedo + Flip-Flops (Proposal with an accidental Formal Letter sign-off)",
        expectedFormat: "Formal Proposal",
        toneCheck: "Polite enough not to make the Principal flip a table, just blew the ending format",
        formatChecklist: [
          { item: "Formal Proposal Title", passed: true, note: "So sharp you briefly fooled me into expecting a 5**." },
          { item: "Organized Subheadings", passed: true, note: "Clean, tidy, easy on tired marker eyes." },
          { item: "Strict Proposal Ending (No Sign-off)", passed: false, note: "A Proposal is a document, NOT a letter! Writing 'Yours sincerely' instantly sliced 2/2 down to 1/2." },
          { item: "Formal Academic Register", passed: true, note: "At least you resisted typing 'pls' or 'super awesome'—dignity preserved." },
        ],
      },
    },
    upgradedSample: {
      weakOriginal:
        "I very suggest that our school can hold the opening talk in the hall. Because the budget is $8,500, so we have enough money to give students free lunch boxes and let them interest in green life.",
      bandFiveDoubleStarRewrite:
        "Given the ongoing renovation of the School Hall, it is proposed that the opening talk be relocated to the Covered Playground, with Classrooms 301–303 designated as a wet-weather backup. After deducting last year's HK$1,200 deficit, the remaining budget of HK$7,300 will fund reusable bamboo lunchboxes for the first 200 registrants and stamp-card incentives to foster sustainable habits.",
      whyItWorks:
        "Band 5** isn't black magic—it's three clean moves: (1) open with 'Given...' to handle the venue twist AND vaporize 'Because...so'; (2) deploy 'it is proposed that ... be relocated' for unmistakable Formal Proposal authority; (3) nail the HK$7,300 net math and paraphrase everything ('designated', 'foster sustainable habits'). Practice three papers like this and I'll have nothing left to roast!",
    },
  },
};

const SHARED_POINTS_BASE = [
  {
    point: "活動主題及舉辦日期（Green Futures Week，14–18 April）",
    status: "hit" as const,
    dataFileRef: "Data File p.3 校長備忘錄",
    howToFix: "呢點已經穩袋入袋，保留即可；記得下次可以順手寫埋係由 Student Eco-Committee 主辦。",
  },
  {
    point: "新設「零即棄飯盒獎勵計劃」並交代免費派發可重用餐盒細節",
    status: "partial" as const,
    dataFileRef: "Data File p.5 飯堂合約會議紀錄",
    howToFix: "補返「凡集齊 5 個環保印仔可換領飲品券」同「首 200 位報名同學免費獲贈竹纖維餐盒」，先可以攞足呢點滿分。",
  },
  {
    point: "預算上限 HK$8,500（需扣除舊年剩餘赤字 HK$1,200，實際可用 HK$7,300）",
    status: "wrong" as const,
    dataFileRef: "Data File p.6 財政組電郵 + 錄音筆記",
    howToFix: "唔好見到數字就衝動照抄！正確寫法：'After deducting last year's deficit of HK$1,200, the remaining budget available is HK$7,300.'",
  },
  {
    point: "解釋因禮堂維修，開幕講座必須改於有蓋操場舉行並準備後備雨天方案",
    status: "missed" as const,
    dataFileRef: "Data File p.7 校務處通告（急件）",
    howToFix: "加返一句：'Due to ongoing renovation work in the School Hall, the opening talk will be relocated to the Covered Playground, with Classroom 301–303 reserved as a wet-weather contingency.'",
  },
  {
    point: "邀請社區環保組織 GreenStep HK 主持二手衫升級再造工作坊",
    status: "hit" as const,
    dataFileRef: "Data File p.4 活動構思表",
    howToFix: "寫得唔錯！如果順便用自己字眼 paraphrase 咗 'upcycling workshop' 仲會幫 Language 加印象分。",
  },
  {
    point: "呼籲各班班主任於 3 月 28 日前透過校內系統遞交參加人數",
    status: "missed" as const,
    dataFileRef: "Data File p.3 校長備忘錄底部註腳",
    howToFix: "好多學生都漏咗最底嗰行細字！補返截止日期 28 March 同透過 School Intranet 遞交就圓滿。",
  },
];

export const DEMO_REPORTS: Record<RoastLevel, GradingReport> = {
  mild: {
    isDemo: true,
    language: "zh",
    roastLevel: "mild",
    meta: {
      taskTitle: "Part B2 Task 8: Proposal for School Green Futures Week",
      partTrack: "Part B2",
      detectedTextType: "Formal Proposal（建議書）",
      targetAudience: "校長及校務委員會（Principal & School Executive Committee）",
      estimatedDseLevel: "Level 3（差少少掂到 Level 4）",
      wordCountEstimate: 218,
      handwritingRoast: "字體尚算端正，不過最尾兩行斜到好似準備搭纜車上太平山咁，寫完記得留返少少氣力收尾呀。",
    },
    roastHeadline: "份 Proposal 似茶餐廳走甜檸茶——清淡到我搵唔齊啲 Data File 重點喎！",
    overallVerdict:
      "同學，你份建議書好有禮貌，望落亦算整齊，可惜睇 Data File 嗰陣似乎開咗「省電模式」：財政組電郵入面扣減赤字嘅陷阱你踩到正一正，仲漏咗禮堂維修同報名死線兩大關鍵位。英文底子其實唔差，只係間唔中滲咗幾句港式直譯，加埋落款唔小心用錯咗信件格式。執返齊呢幾個位，下份隨時坐穩 Level 4 望 5！",
    topPriorityFix:
      "下次寫 Proposal 之前，用鉛筆喺 Data File 每個數字同『註腳／急件』旁邊打粒星，寫完逐點剔走；另外記住 Proposal 唔需要寫 Dear Principal 同 Yours sincerely！",
    totalScore: 11,
    totalMax: 18,
    scores: {
      taskCompletion: {
        score: 5,
        max: 9,
        summaryRoast:
          "九分攞五分，剛好過半，好似食點心叫咗六籠結果漏咗最貴嗰兩籠蝦餃燒賣咁——唔算餓親，但真係有啲可惜。",
        points: [
          {
            ...SHARED_POINTS_BASE[0],
            comment: "日期同活動名都寫得準確，開波開得幾穩陣，抵讚。",
          },
          {
            ...SHARED_POINTS_BASE[1],
            comment: "你有提免費派餐盒，不過漏咗印仔換券同首 200 人限制，講咗一半好似講笑話唔講結局咁。",
          },
          {
            ...SHARED_POINTS_BASE[2],
            comment: "你見到 HK$8,500 就開開心心寫落去，完全無視咗下面仲要扣 $1,200 赤字——好彩你唔係幫校方做會計咋。",
          },
          {
            ...SHARED_POINTS_BASE[3],
            comment: "禮堂裝修緊呀同學，你仲叫全校入禮堂聽講座，係咪諗住順便幫裝修師傅批灰？",
          },
          {
            ...SHARED_POINTS_BASE[4],
            comment: "成功搵到合作機構同工作坊主題，呢分袋得乾手淨腳。",
          },
          {
            ...SHARED_POINTS_BASE[5],
            comment: "校長備忘錄最底嗰行細字你完美跳過咗，考評局最鍾意就係將分數收埋喺角落頭㗎啦。",
          },
        ],
      },
      language: {
        score: 3,
        max: 5,
        summaryRoast:
          "整體睇得明你想講乜，唔會令閱卷員要搵翻譯機；不過有幾句明顯照搬 Data File 原句，加少少中式英文，暫時停喺穩陣 3 分。",
        liftingAlert:
          "第 2 段有兩句近乎逐字搬過嚟（例如 'promote environmental awareness among students through interactive workshops'），建議換動詞同句型，唔好直接「Ctrl+C / Ctrl+V」。",
        corrections: [
          {
            original: "I very suggest that our school can hold this meaningful event.",
            revised: "I strongly recommend that our school host this meaningful event.",
            category: "中式英文 + 動詞配搭",
            roastExplanation:
              "英文冇 'very suggest' 㗎同學，唔好直接將「好建議」逐隻字翻譯；用 strongly recommend，後面跟 that + 原形動詞 (host) 即刻專業晒。",
          },
          {
            original: "Because the budget is $8,500, so we have enough money to buy gifts.",
            revised: "With an available budget of HK$7,300, we can afford the eco-friendly incentives.",
            category: "連接詞重複 (Because...so)",
            roastExplanation:
              "Because 同 so 係老死不相往來嘅冤家，放埋同一句係香港學生經典老毛病，以後見到佢兩個拍拖記得拆散佢哋。",
          },
          {
            original: "Students will interest in joining the upcycling clothes activity.",
            revised: "Students will be keen to participate in the clothing upcycling workshop.",
            category: "詞性誤用",
            roastExplanation:
              "interest 喺呢度要做形容詞 interested（仲要加 be 動詞），想再高級少少可以轉用 be keen to participate in。",
          },
        ],
      },
      coherence: {
        score: 2,
        max: 2,
        summaryRoast:
          "分段清晰，每段都識用副標題分門別類，睇落好舒服，呢兩分阿Sir好爽手俾足你！",
        tips: [
          "保持每段開頭先用一句清晰 Topic Sentence 交代該段核心，再用 Data File 細節支撐。",
          "段與段之間可以善用 'In terms of logistics,' 或 'Regarding budgetary constraints,' 令過渡更加流暢。",
        ],
      },
      appropriacy: {
        score: 1,
        max: 2,
        summaryRoast:
          "語氣夠禮貌得體，可惜開頭寫 Proposal 標題，結尾竟然順手簽咗 'Yours sincerely'，變咗「建議書溝正式信件」嘅鴛鴦文體。",
        detectedFormat: "Proposal 混搭 Formal Letter（鴛鴦格式）",
        expectedFormat: "Formal Proposal（正式建議書：標題＋副標題＋結語，無需信件稱呼及落款）",
        toneCheck: "正式得體，對象感準確，唯獨略帶少少書信口吻",
        formatChecklist: [
          { item: "建議書總標題 (Title)", passed: true, note: "有清晰寫到 Proposal on Green Futures Week，做得好。" },
          { item: "分節副標題 (Subheadings)", passed: true, note: "有 Background、Activities 同 Budget 副標題，易睇過好多同學。" },
          { item: "避免信件稱呼 / 落款", passed: false, note: "Proposal 唔使寫 Dear Principal 同 Yours sincerely，下次寫完 Conclusion 就好停筆喇。" },
          { item: "正式客觀語氣 (Register)", passed: true, note: "冇用縮寫 (don't / wanna) 或者口語，態度好端正。" },
        ],
      },
    },
    upgradedSample: {
      weakOriginal:
        "I very suggest that our school can hold the opening talk in the hall. Because the budget is $8,500, so we have enough money to give students free lunch boxes and let them interest in green life.",
      bandFiveDoubleStarRewrite:
        "Given the ongoing renovation of the School Hall, it is proposed that the opening talk be relocated to the Covered Playground, with Classrooms 301–303 designated as a wet-weather backup. After deducting last year's HK$1,200 deficit, the remaining budget of HK$7,300 will fund reusable bamboo lunchboxes for the first 200 registrants and stamp-card incentives to foster sustainable habits.",
      whyItWorks:
        "留意三招升呢位：① 用 'Given the ongoing renovation...' 優雅帶出 Data File 陷阱兼省去 'Because...so'；② 用被動語態 'it is proposed that... be relocated' 即刻充滿正式建議書質感；③ 將預算扣數同獎勵機制自然融埋一段，零照抄又攞足分！",
    },
  },
  medium: {
    isDemo: true,
    language: "zh",
    roastLevel: "medium",
    meta: {
      taskTitle: "Part B2 Task 8: Proposal for School Green Futures Week",
      partTrack: "Part B2",
      detectedTextType: "Formal Proposal（但尾段突然變咗寫情信式書信）",
      targetAudience: "校長及校務委員會（Principal & School Executive Committee）",
      estimatedDseLevel: "Level 3（徘徊緊生死邊緣，急需急救）",
      wordCountEstimate: 218,
      handwritingRoast: "前面字體算見得人，去到最尾三行突然開啟「急症室醫生開藥模式」，睇得出你當時仲剩兩分鐘收卷。",
    },
    roastHeadline: "踩晒考評局啲伏仲寫埋鴛鴦 Format，你係嚟考試定幫出卷員做壓力測試？",
    overallVerdict:
      "同學，你呢份 Paper 3 簡直係「中伏大全」教科書示範！Data File 入面擺明車馬叫你扣減 $1,200 赤字，你連睇都唔睇就直接寫 $8,500；禮堂裝修緊仲照約人入去開講座，係咪諗住一邊聽環保一邊食塵？文法方面仲出現香港學生傳家之寶 'I very suggest' 同 'Because...so'，加上份 Proposal 寫寫下無啦啦簽句 Yours sincerely，改卷員睇到真係唔知俾分好定叫你重讀中四好。好消息係你結構幾清，執返齊資料同文法即刻彈上 Level 4+！",
    topPriorityFix:
      "馬上戒甩三大死穴：① 睇勻 Data File 每一隻細字同備註（尤其係價錢加減同場地改動）；② 戒絕 Because...so 同 very + 動詞；③ 記熟 Proposal 格式——有 Title 有 Subheading，千祈咪寫 Dear 同 Yours sincerely！",
    totalScore: 11,
    totalMax: 18,
    scores: {
      taskCompletion: {
        score: 5,
        max: 9,
        summaryRoast:
          "九分攞得五分，幾乎每一個 Data File 陷阱你都準確無誤咁一腳踩落去，避伏能力等同盲公摸象。",
        points: [
          {
            ...SHARED_POINTS_BASE[0],
            comment: "好彩日期同活動名冇抄錯，總算幫自己留返少少薄面。",
          },
          {
            ...SHARED_POINTS_BASE[1],
            comment: "寫咗派免費餐盒但漏咗「頭 200 人先有」同「集印仔換飲品券」——全校一千人排隊搵你攞盒嗰陣，係咪你自掏腰包補數？",
          },
          {
            ...SHARED_POINTS_BASE[2],
            comment: "Data File 白紙黑字寫明要扣 $1,200 赤字，你照搬 $8,500 落去，算術交返晒俾小學老師？呢分直接蒸發！",
          },
          {
            ...SHARED_POINTS_BASE[3],
            comment: "校務處急件講到明禮堂裝修，你仲叫全校入去聽講座，係咪想舉辦「工地安全體驗周」？完全漏晒呢點！",
          },
          {
            ...SHARED_POINTS_BASE[4],
            comment: "總算記得拉埋 GreenStep HK 搞工作坊，呢分你執返身彩。",
          },
          {
            ...SHARED_POINTS_BASE[5],
            comment: "校長備忘錄最底嗰行 3 月 28 日死線你直接無視，做嘢冇 deadline，啲班主任係咪等你明年先交表？",
          },
        ],
      },
      language: {
        score: 3,
        max: 5,
        summaryRoast:
          "啲英文似用腦內 Google Translate 直出，間唔中仲成句由 Data File 搬過嚟充撐場面，3 分已經係阿Sir睇在你結構整齊嘅友情價。",
        liftingAlert:
          "嚴重照抄警報！第 2 段成句照搬 Data File 嘅 'promote environmental awareness among students through interactive workshops'，考評局見到 wholesale lifting 係會直接封頂唔俾上 4–5 分㗎！",
        corrections: [
          {
            original: "I very suggest that our school can hold this meaningful event.",
            revised: "I strongly recommend that our school host this meaningful event.",
            category: "經典中式英文",
            roastExplanation:
              "'very suggest' 係咩新時代潮語？英文副詞修飾動詞唔會用 very 㗎！轉用 strongly recommend，仲要記住後面用原形動詞 host，唔好亂加 can。",
          },
          {
            original: "Because the budget is $8,500, so we have enough money to buy gifts.",
            revised: "With an available budget of HK$7,300, we can afford the eco-friendly incentives.",
            category: "Because...so 雙煞",
            roastExplanation:
              "由中一講到中六都仲寫 Because...so，佢兩個一出現就即刻扣印象分！揀一個用，或者用 'With an available budget of...' 一步到位靚仔得多。",
          },
          {
            original: "Students will interest in joining the upcycling clothes activity.",
            revised: "Students will be keen to participate in the clothing upcycling workshop.",
            category: "詞性炒車",
            roastExplanation:
              "interest 喺呢度係動詞，唔可以就咁接 in！要寫 will be interested in，想攞 5* 就直接升級做 will be keen to participate in。",
          },
        ],
      },
      coherence: {
        score: 2,
        max: 2,
        summaryRoast:
          "全卷唯一令我鬆一口氣嘅地方：你識得用副標題分段，脈絡清晰，唔使我玩偵探遊戲估你寫緊邊part，呢 2 分送俾你！",
        tips: [
          "每段開頭保留清晰副標題同 Topic Sentence，呢招係 Paper 3 保底神器。",
          "將同一個活動嘅場地改動＋雨天後備方案放埋同一段，唔好散落喺唔同角落。",
        ],
      },
      appropriacy: {
        score: 1,
        max: 2,
        summaryRoast:
          "開頭明明係堂堂正正 Proposal，去到最後兩行竟然無啦啦嚟句 'Yours sincerely'，係咪寫到一半唔記得自己寫緊咩文體？1 分當交學費！",
        detectedFormat: "半建議書半書信（四不像 Format）",
        expectedFormat: "Formal Proposal（正式建議書）",
        toneCheck: "禮貌程度過關，但偶爾夾雜第一人稱書信語氣",
        formatChecklist: [
          { item: "建議書總標題 (Title)", passed: true, note: "寫得清清楚楚，有專業樣。" },
          { item: "分節副標題 (Subheadings)", passed: true, note: "善用副標題，閱卷員一眼睇晒重點。" },
          { item: "零書信稱呼 / 落款", passed: false, note: "Proposal 寫 Yours sincerely 係大忌！下次最後一段寫完 Conclusion 就收刀。" },
          { item: "專業客觀語氣 (Register)", passed: true, note: "冇寫 gonna / wanna / thx 呢啲 WhatsApp 英文，保住基本盤。" },
        ],
      },
    },
    upgradedSample: {
      weakOriginal:
        "I very suggest that our school can hold the opening talk in the hall. Because the budget is $8,500, so we have enough money to give students free lunch boxes and let them interest in green life.",
      bandFiveDoubleStarRewrite:
        "Given the ongoing renovation of the School Hall, it is proposed that the opening talk be relocated to the Covered Playground, with Classrooms 301–303 designated as a wet-weather backup. After deducting last year's HK$1,200 deficit, the remaining budget of HK$7,300 will fund reusable bamboo lunchboxes for the first 200 registrants and stamp-card incentives to foster sustainable habits.",
      whyItWorks:
        "睇清楚高手點玩：① 一句 'Given the ongoing renovation...' 已經幫你避開 Because...so 兼攞埋場地改動分；② 'it is proposed that ... be relocated' 係 Proposal 專用高級被動句式，即時壓場；③ 數字計啱、用字全部 paraphrase 過（free gifts -> reusable bamboo lunchboxes / incentives），呢段放落 DSE 穩攞 5**！",
    },
  },
  spicy: {
    isDemo: true,
    language: "zh",
    roastLevel: "spicy",
    meta: {
      taskTitle: "Part B2 Task 8: Proposal for School Green Futures Week",
      partTrack: "Part B2",
      detectedTextType: "上半身係 Proposal、下半身突然變咗書信嘅變形金剛文體",
      targetAudience: "校長及校務委員會（睇完應該會即刻召開緊急會議）",
      estimatedDseLevel: "Level 3（靠結構頂住先冇跌落懸崖）",
      wordCountEstimate: 218,
      handwritingRoast: "頭兩段啲字叫人間文字，最尾三行已經進化成摩斯密碼加心電圖，睇到我副老花眼鏡差啲自動爆裂！",
    },
    roastHeadline: "我飲咗三杯齋啡諗住撐住改你份卷，點知睇到第一句已經清醒過跳落維港游早水！",
    overallVerdict:
      "深夜兩點改到你呢份卷，我真係由心底佩服你嘅「精準踩雷能力」——Data File 總共設咗三個陷阱，你竟然百分百全中，連校長最底行死線同禮堂裝修急件都可以當透明，彷彿你同份 Data File 身處兩個平行時空！再加埋 'I very suggest' 同 'Because...so' 兩大遠古神獸齊齊登場，寫份 Proposal 仲喺尾段順手簽名 'Yours sincerely'，你係諗住寫建議書定寫辭職信呀？不過講句公道話，你分段真係幾靚，只要肯打開對眼睇晒份 Data File 再洗走啲中式英文，由 Level 3 飛上 Level 5 絕對唔係夢！",
    topPriorityFix:
      "即時執行三步急救手術：① 動筆前用螢光筆掃晒 Data File 每個數字、日期、括號同急件備忘，計清楚加減數先准寫；② 喺手背寫住「唔准寫 Because...so、唔准寫 very suggest」；③ 貼張 Memo 喺額頭：Proposal 永遠唔使寫 Yours sincerely！",
    totalScore: 11,
    totalMax: 18,
    scores: {
      taskCompletion: {
        score: 5,
        max: 9,
        summaryRoast:
          "九分攞五分，好似入去自助餐俾晒全費，結果淨係食咗兩塊麵包就拍拍屁股走人——成桌龍蝦（Data File 重點）放喺眼前你一隻都唔夾！",
        points: [
          {
            ...SHARED_POINTS_BASE[0],
            comment: "活動名稱同日期總算抄啱，多謝你至少證明咗自己真係打開過份 Data File 第一頁。",
          },
          {
            ...SHARED_POINTS_BASE[1],
            comment: "淨係寫「派免費餐盒」，漏咗「首 200 位」同「集印仔換飲品券」——陣間全校連校工加家長千幾人排隊問你拎飯盒，你想用咩填數？",
          },
          {
            ...SHARED_POINTS_BASE[2],
            comment: "財政組電郵清清楚楚寫明要扣舊年赤字 $1,200，你仲大大隻字寫有 $8,500 可用！計數機係咪留咗喺火星？呢分飛走得好徹底。",
          },
          {
            ...SHARED_POINTS_BASE[3],
            comment: "校務處張急件寫到明禮堂裝修封咗場，你仲堅持叫全校入去聽環保講座——係咪諗住順便幫同學安排「近距離觀賞鑽地機」項目？",
          },
          {
            ...SHARED_POINTS_BASE[4],
            comment: "搵到 GreenStep HK 搞升級再造工作坊，係你全篇為數唔多冇炒車嘅地方，俾返個掌聲你。",
          },
          {
            ...SHARED_POINTS_BASE[5],
            comment: "備忘錄最底嗰行「3 月 28 日前交人數」你完全視而不見，係咪打算等地球暖化完先至統計人數？",
          },
        ],
      },
      language: {
        score: 3,
        max: 5,
        summaryRoast:
          "文法錯得似坐海洋公園過山車，一時衝高一時俯衝，再加埋原汁原味抄 Data File 句子，拎到 3 分已經要多謝閱卷員今日心情好。",
        liftingAlert:
          "警鐘長鳴！第 2 段成段幾乎係由 Data File 搬字過紙（wholesale lifting），考評局見到照抄係唔會當你識英文㗎，想破 3 分關口必須自己轉字換句式！",
        corrections: [
          {
            original: "I very suggest that our school can hold this meaningful event.",
            revised: "I strongly recommend that our school host this meaningful event.",
            category: "核彈級中式英文",
            roastExplanation:
              "'I very suggest' 一出現，莎士比亞喺倫敦都要坐返起身！英文修飾 suggest / recommend 要用 strongly，後面 that 子句直接用原形動詞 host，乾淨俐落一百倍。",
          },
          {
            original: "Because the budget is $8,500, so we have enough money to buy gifts.",
            revised: "With an available budget of HK$7,300, we can afford the eco-friendly incentives.",
            category: "Because...so 世紀絕症",
            roastExplanation:
              "都就快考 DSE 喇仲見到 Because 同 so 手拖手出場，我個心跳即刻飆上 130！記住英文世界「一山不能藏二虎」，轉用介詞短語 'With an available budget of...' 即刻脫胎換骨。",
          },
          {
            original: "Students will interest in joining the upcycling clothes activity.",
            revised: "Students will be keen to participate in the clothing upcycling workshop.",
            category: "詞性大炒車",
            roastExplanation:
              "將動詞 interest 當形容詞用，仲漏埋 be 動詞，成句即刻散晒！轉用 'will be keen to participate in'，又準又似 5* 學生手筆。",
          },
        ],
      },
      coherence: {
        score: 2,
        max: 2,
        summaryRoast:
          "全篇最令我熱淚盈眶嘅奇蹟：你竟然識用副標題整齊分段！睇得出你係有腦有條理嘅人，2 分滿分頒俾你，千祈唔好浪費咗呢個優點。",
        tips: [
          "繼續保持「一個副標題＋一段聚焦一個範疇」嘅黃金法則，已經贏咗一半考生。",
          "多用進階過渡句（例如 'To address the venue constraints,' / 'In light of the revised budget,'），令段落之間扣得似名牌手錶齒輪咁精密。",
        ],
      },
      appropriacy: {
        score: 1,
        max: 2,
        summaryRoast:
          "寫 Proposal 竟然喺尾段寫句 'Yours sincerely'，好似著住成套高級西裝但腳踏一對人字拖去見工咁——前面裝到幾專業都一秒破功！",
        detectedFormat: "西裝配人字拖（Proposal 誤加 Formal Letter 落款）",
        expectedFormat: "Formal Proposal（正式建議書）",
        toneCheck: "禮貌算合格，唔會激到校長拍枱，只係結尾格式出晒事",
        formatChecklist: [
          { item: "建議書總標題 (Title)", passed: true, note: "標題夠專業，開頭呃到我以為你要攞 5**。" },
          { item: "分節副標題 (Subheadings)", passed: true, note: "排得整齊清楚，抵讚。" },
          { item: "嚴格遵守 Proposal 結構（唔寫落款）", passed: false, note: "Proposal 係文件唔係信！寫 Yours sincerely 即刻由 2 分變 1 分，切記戒甩。" },
          { item: "正式書面語氣 (Register)", passed: true, note: "至少你忍住冇寫 'pls' 或者 'super awesome'，保住最後尊嚴。" },
        ],
      },
    },
    upgradedSample: {
      weakOriginal:
        "I very suggest that our school can hold the opening talk in the hall. Because the budget is $8,500, so we have enough money to give students free lunch boxes and let them interest in green life.",
      bandFiveDoubleStarRewrite:
        "Given the ongoing renovation of the School Hall, it is proposed that the opening talk be relocated to the Covered Playground, with Classrooms 301–303 designated as a wet-weather backup. After deducting last year's HK$1,200 deficit, the remaining budget of HK$7,300 will fund reusable bamboo lunchboxes for the first 200 registrants and stamp-card incentives to foster sustainable habits.",
      whyItWorks:
        "唔好以為 5** 好神秘，拆開睇其實就係三道板斧：① 用 'Given...' 開句，優雅處理場地突發改動兼徹底消滅 Because...so；② 用 'it is proposed that ... be relocated' 呢種官方建議書必殺句式；③ 準確計啱淨預算 HK$7,300 再用高階字詞（designated, foster sustainable habits）取代照抄！照住呢個標準練三篇，阿Sir以後就冇位再串你喇！",
    },
  },
};

export function getDemoReport(language: AppLanguage, roastLevel: RoastLevel): GradingReport {
  return language === "en" ? DEMO_REPORTS_EN[roastLevel] : DEMO_REPORTS[roastLevel];
}

function buildTask9Demo(language: AppLanguage, roastLevel: RoastLevel): GradingReport {
  if (language === "en") {
    const headlines: Record<RoastLevel, string> = {
      mild: "Way stronger than Task 8—like you finally plugged your brain into fast-charge!",
      medium: "Okay, THIS is more like it—you actually read the email chain this time (mostly)!",
      spicy: "Who swapped your pen between Task 8 and Task 9?! Still tripped over the sign-off, though!",
    };
    const verdicts: Record<RoastLevel, string> = {
      mild: "Big bounce-back on Task 9! You caught the sponsor's dietary request and the updated bus pickup time cleanly. Only tiny blemish: you forgot to apologize for the delayed reply and wrote 'Dear Ms. Wong' with 'Yours faithfully'—swap that to 'Yours sincerely' and this is a clean Band 5!",
      medium: "Plot twist: you actually woke up for Task 9! Nailed the sponsor logistics and vegetarian menu requirement with solid paraphrasing. Docked a mark because you forgot the apology for replying late (classic Data File trap) and paired 'Dear Ms. Wong' with 'Yours faithfully'—she literally gave you her name!",
      spicy: "Hold on—did your twin brother write Task 9 while you took a nap?! You actually read the Data File properly and wrote real English! My only meltdown: you addressed Ms. Wong by name and STILL signed off 'Yours faithfully' like she's an anonymous mystery stranger. Fix that plus the late-reply apology and you're cruising into 5*!",
    };

    return {
      isDemo: true,
      language: "en",
      roastLevel,
      meta: {
        taskTitle: "Part B2 Task 9: Formal Email to Event Sponsor (Ms. Wong)",
        partTrack: "Part B2",
        detectedTextType: "Formal Email",
        targetAudience: "Ms. Wong (GreenStep HK Partnership Manager)",
        estimatedDseLevel: "Level 4+ (one sign-off away from Level 5!)",
        wordCountEstimate: 174,
        handwritingRoast: "Much tidier than Task 8—looks like you took a deep breath and stopped racing the clock.",
      },
      roastHeadline: headlines[roastLevel],
      overallVerdict: verdicts[roastLevel],
      topPriorityFix:
        "Memorize the golden rule: Know the name (Dear Ms. Wong) → 'Yours sincerely'. Don't know the name (Dear Sir/Madam) → 'Yours faithfully'!",
      totalScore: 14,
      totalMax: 18,
      scores: {
        taskCompletion: {
          score: 7,
          max: 9,
          summaryRoast:
            "7/9 is a serious comeback—caught the tricky bus time update and dietary notes, just missed the polite apology for replying 3 days late.",
          points: [
            {
              point: "Confirm GreenStep HK's workshop slot (16 April, 2:30–4:00 pm, Room 204)",
              status: "hit",
              dataFileRef: "Data File p.8 Schedule Table",
              comment: "Exact date, time, and room number—zero slips.",
              howToFix: "Banked full mark—keep doing this!",
            },
            {
              point: "Apologize sincerely for the 3-day delayed response due to exam week",
              status: "missed",
              dataFileRef: "Data File p.8 Principal's Sticky Note",
              comment: "Left Ms. Wong on read for 3 days and didn't even say sorry—bold move for asking for sponsorship!",
              howToFix: "Open with: 'Please accept our sincere apologies for the delayed response owing to our mid-term examination period.'",
            },
            {
              point: "Confirm 12 vegetarian lunch packs & updated 1:45 pm shuttle pickup at Gate B",
              status: "hit",
              dataFileRef: "Data File p.9 Logistics Email + Audio Note",
              comment: "Caught BOTH the dietary request and the updated Gate B pickup—elite Data File listening!",
              howToFix: "Already full marks; nicely integrated.",
            },
            {
              point: "Attach campus map & request sponsor logo in PNG format by 4 April",
              status: "partial",
              dataFileRef: "Data File p.9 Publicity Checklist",
              comment: "Asked for the logo by 4 April, but forgot to mention the PNG format and the attached campus map.",
              howToFix: "Add: 'Please find the campus map attached, and kindly send us your high-resolution PNG logo by 4 April.'",
            },
          ],
        },
        language: {
          score: 4,
          max: 5,
          summaryRoast:
            "Crisp, natural English with genuine paraphrasing—way fewer Chinglish jump scares than Task 8!",
          liftingAlert: "Minimal lifting! You successfully rewrote the schedule and dietary requirements in your own words.",
          corrections: [
            {
              original: "We look forward to see you at our school.",
              revised: "We look forward to welcoming you to our school.",
              category: "Gerund After 'look forward to'",
              roastExplanation:
                "'Look forward to' ALWAYS takes -ing ('seeing' / 'welcoming'). Never 'to see'—that's the #1 sign-off trap in HKDSE!",
            },
            {
              original: "Please kindly reply me as soon as possible.",
              revised: "I would appreciate it if you could reply at your earliest convenience.",
              category: "Transitive Verb + Register",
              roastExplanation:
                "'Reply' needs 'to' ('reply to me'), and 'please kindly' is redundant. 'At your earliest convenience' sounds genuinely executive.",
            },
          ],
        },
        coherence: {
          score: 2,
          max: 2,
          summaryRoast:
            "Logical email flow from confirmation → logistics → action items. Smooth and effortless to read—2/2!",
          tips: [
            "Keep grouping action items cleanly into the final paragraph so busy recipients know exactly what to send back.",
          ],
        },
        appropriacy: {
          score: 1,
          max: 2,
          summaryRoast:
            "Great Subject line and polite register, then tripped at the finish line by pairing 'Dear Ms. Wong' with 'Yours faithfully'!",
          detectedFormat: "Formal Email (mismatched complimentary close)",
          expectedFormat: "Formal Email (Subject + Dear Ms. Wong + Yours sincerely)",
          toneCheck: "Warm, courteous, and professional throughout",
          formatChecklist: [
            { item: "Clear Email Subject Line", passed: true, note: "Specific and informative subject line—spot on." },
            { item: "Named Salutation (Dear Ms. Wong)", passed: true, note: "Addressed the sponsor properly by surname." },
            { item: "Matching Sign-Off (Yours sincerely)", passed: false, note: "You wrote 'Yours faithfully' after using her name! Name known = 'Yours sincerely'." },
          ],
        },
      },
      upgradedSample: {
        weakOriginal:
          "Please kindly reply me as soon as possible and send your logo before 4 April. We look forward to see you at our school. Yours faithfully, Chris Chan",
        bandFiveDoubleStarRewrite:
          "For your convenience, a campus map is attached. I would be grateful if you could forward your organization's logo in PNG format by 4 April. Please accept our apologies once again for the delayed reply, and we look forward to welcoming you to our campus. Yours sincerely, Chris Chan",
        whyItWorks:
          "Fixes every single slip in 3 sentences: adds the missing campus map & PNG detail, replaces 'look forward to see' with 'look forward to welcoming', removes redundant 'please kindly', and nails 'Yours sincerely'!",
      },
    };
  }

  const headlinesZh: Record<RoastLevel, string> = {
    mild: "Task 9 明顯醒神過 Task 8 好多——好似終於幫個腦叉返滿電咁！",
    medium: "嘩，呢份先似返個中六生呀嘛！可惜最尾個落款又臨門撻 Q！",
    spicy: "老實講，Task 8 同 Task 9 中間你係咪搵咗孖生細佬代筆？點知最尾簽名又炒車！",
  };
  const verdictsZh: Record<RoastLevel, string> = {
    mild: "Task 9 進步好大！贊助商素食飯盒同改咗時間嘅接駁巴細節你都捉得準，英文轉字亦自然好多。唯一美中不足係漏咗為遲覆電郵致歉，同埋稱呼咗 Ms. Wong 卻落款寫 Yours faithfully——改返 Yours sincerely 就穩坐 Level 5 喇！",
    medium: "有驚喜喎同學！呢份終於肯打開對眼睇晒 Data File，接駁巴改去 B 閘同素食安排一滴不漏，仲識自己 paraphrase！扣分位得兩個：已讀不回人哋三日竟然冇講對唔住，加上明明寫咗 Dear Ms. Wong 卻簽 Yours faithfully，當咗人家係無名氏呀？",
    spicy: "你係咪做完 Task 8 突然開竅？呢份電郵無論內容定英文流暢度都高兩班！係偏偏最後兩秒臨門一腳踢飛——寫明 Dear Ms. Wong 仲簽 Yours faithfully，考評局見到真係會替 Ms. Wong 覺得委屈；再補返句遲覆致歉，呢份隨時掂到 5*！",
  };

  return {
    isDemo: true,
    language: "zh",
    roastLevel,
    meta: {
      taskTitle: "Part B2 Task 9: Formal Email to Event Sponsor (Ms. Wong)",
      partTrack: "Part B2",
      detectedTextType: "Formal Email（正式電郵）",
      targetAudience: "GreenStep HK 贊助商代表 Ms. Wong",
      estimatedDseLevel: "Level 4+（差個落款就掂到 Level 5！）",
      wordCountEstimate: 174,
      handwritingRoast: "字體比 Task 8 工整好多，睇得出寫到呢份心定返落嚟。",
    },
    roastHeadline: headlinesZh[roastLevel],
    overallVerdict: verdictsZh[roastLevel],
    topPriorityFix:
      "記死呢條鐵律：知對方姓氏（Dear Ms. Wong）必配 Yours sincerely；唔知姓氏（Dear Sir/Madam）先配 Yours faithfully！",
    totalScore: 14,
    totalMax: 18,
    scores: {
      taskCompletion: {
        score: 7,
        max: 9,
        summaryRoast:
          "九分攞七分，比 Task 8 大翻身！連最伏嘅 B 閘接駁巴同素食要求都捉到，係漏咗為遲覆三日講句唔好意思。",
        points: [
          {
            point: "確認工作坊時段（4 月 16 日下午 2:30–4:00，204 室）",
            status: "hit",
            dataFileRef: "Data File p.8 活動時間表",
            comment: "日期、時間、房號完全準確，穩穩陣陣。",
            howToFix: "滿分點，保持水準！",
          },
          {
            point: "就因考試周遲覆三日向贊助商致歉",
            status: "missed",
            dataFileRef: "Data File p.8 校長便利貼",
            comment: "拖咗贊助商三日先覆，開頭一句 sorry 都冇，問人贊助唔可以咁高冷㗎！",
            howToFix: "開頭補一句：'Please accept our sincere apologies for the delayed response owing to our mid-term examination period.'",
          },
          {
            point: "確認準備 12 份素食餐盒及改於下午 1:45 B 閘接駁車接送",
            status: "hit",
            dataFileRef: "Data File p.9 物流電郵 + 錄音筆記",
            comment: "兩個隱藏更新都俾你捉齊晒，抵讚！",
            howToFix: "已經攞足滿分，整合得非常自然。",
          },
          {
            point: "附上校園地圖並請對方於 4 月 4 日前提供 PNG 格式標誌",
            status: "partial",
            dataFileRef: "Data File p.9 宣傳清單",
            comment: "記得問佢攞 Logo 同寫 4 月 4 日，但漏咗講明要 PNG 檔同附上校園地圖。",
            howToFix: "補返：'Please find the campus map attached, and kindly send us your high-resolution PNG logo by 4 April.'",
          },
        ],
      },
      language: {
        score: 4,
        max: 5,
        summaryRoast:
          "英文自然流暢好多，仲識用自己字眼轉寫資料，四分實至名歸！執走最後兩個經典文法位就掂到 5 分。",
        liftingAlert: "幾乎零照抄！你有將時間表同餐飲要求轉成自己句子，非常抵讚。",
        corrections: [
          {
            original: "We look forward to see you at our school.",
            revised: "We look forward to welcoming you to our school.",
            category: "look forward to + ing 鐵律",
            roastExplanation:
              "'look forward to' 後面一定要跟 -ing（seeing / welcoming），寫 'to see' 係 DSE 最常見嘅臨門扣分位！",
          },
          {
            original: "Please kindly reply me as soon as possible.",
            revised: "I would appreciate it if you could reply at your earliest convenience.",
            category: "及物動詞 + 禮貌語氣",
            roastExplanation:
              "'reply' 要加 'to'（reply to me），而且 'please kindly' 意思重複；轉用 'at your earliest convenience' 即刻專業十倍。",
          },
        ],
      },
      coherence: {
        score: 2,
        max: 2,
        summaryRoast:
          "由確認活動 → 物流安排 → 跟進事項，段落推進順暢清晰，兩分滿分！",
        tips: [
          "繼續將需要對方跟進嘅行動放喺最後一段，令收信人一眼睇明要交乜。",
        ],
      },
      appropriacy: {
        score: 1,
        max: 2,
        summaryRoast:
          "Subject Line 同禮貌語氣都做得靚，偏偏稱呼 Dear Ms. Wong 卻簽 Yours faithfully，俾自己絆倒喺終點線前！",
        detectedFormat: "正式電郵（稱呼與落款唔配對）",
        expectedFormat: "Formal Email（Subject + Dear Ms. Wong + Yours sincerely）",
        toneCheck: "禮貌得體、專業誠懇",
        formatChecklist: [
          { item: "清晰電郵主旨 (Subject Line)", passed: true, note: "一針見血交代活動名稱，做得好。" },
          { item: "準確稱呼收件人 (Dear Ms. Wong)", passed: true, note: "有禮貌用對方姓氏稱呼。" },
          { item: "正確配對落款 (Yours sincerely)", passed: false, note: "知對方姓氏要寫 Yours sincerely，寫 Yours faithfully 即扣 1 分！" },
        ],
      },
    },
    upgradedSample: {
      weakOriginal:
        "Please kindly reply me as soon as possible and send your logo before 4 April. We look forward to see you at our school. Yours faithfully, Chris Chan",
      bandFiveDoubleStarRewrite:
        "For your convenience, a campus map is attached. I would be grateful if you could forward your organization's logo in PNG format by 4 April. Please accept our apologies once again for the delayed reply, and we look forward to welcoming you to our campus. Yours sincerely, Chris Chan",
      whyItWorks:
        "三句一次過執齊四個位：① 補返校園地圖同 PNG 格式分；② 修正 'look forward to welcoming'；③ 走咗重複嘅 'please kindly'；④ 落款改啱 'Yours sincerely'，穩奪 5**！",
    },
  };
}

export function getMultiTaskDemoReports(
  language: AppLanguage,
  roastLevel: RoastLevel
): Array<{ taskId: string; taskLabel: string; report: GradingReport }> {
  return [
    {
      taskId: "demo-task-8",
      taskLabel: "Task 8 · Proposal",
      report: getDemoReport(language, roastLevel),
    },
    {
      taskId: "demo-task-9",
      taskLabel: "Task 9 · Formal Email",
      report: buildTask9Demo(language, roastLevel),
    },
  ];
}
