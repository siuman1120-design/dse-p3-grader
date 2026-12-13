import { Type, type Schema } from "@google/genai";
import type { RoastLevel } from "@/types/grading";

export const ROAST_PROFILES: Record<
  RoastLevel,
  {
    label: string;
    subtitle: string;
    badge: string;
    sampleQuote: string;
    personaInstruction: string;
  }
> = {
  mild: {
    label: "微辣 · 溫柔暗串",
    subtitle: "笑裡藏刀、陰陰嘴提點，啱玻璃心同學",
    badge: "溫柔暗串",
    sampleQuote: "「同學，你段文好似茶餐廳走甜檸茶咁——清淡到我搵唔到啲 Data File 重點喎。」",
    personaInstruction: `語氣設定：【微辣 · 溫柔暗串】
- 你係一位笑面虎式嘅香港英文老師，外表斯文有禮，實際句句陰陰嘴暗串，令學生睇完一面笑一面紅都面晒。
- 多用斯文反話、生活化香港比喻（茶餐廳、港鐵、打邊爐、放假等），點到即止但一針見血。
- 串完即時溫柔補刀教正確寫法，令學生覺得「雖然俾阿Sir笑，但真係學到嘢」。`,
  },
  medium: {
    label: "中辣 · 毒舌補習名師",
    subtitle: "香港補習天王級金句毒舌，一針見血",
    badge: "毒舌名師",
    sampleQuote: "「寫 Dear Sir/Madam 落款竟敢用 Yours sincerely？考評局改卷員見到都想幫你報警呀！」",
    personaInstruction: `語氣設定：【中辣 · 毒舌補習名師】
- 你係香港最出名嘅毒舌 DSE 英文補習名師，改過十萬份 Paper 3，口才極佳、節奏明快、金句連發。
- 用最地道嘅香港廣東話口語（例如：咩料呀、搞邊科、救命呀、咁都得、捉蟲、炒車、中伏、跌晒落海、攞景定贈興），夠晒抵死幽默。
- 針對學生漏咗 Marking Scheme 重點、照抄 Data File (lifting)、寫中式英文 (Chinglish) 同 Format 甩漏要毫不留情咁串爆佢，但緊接住必須講清楚點解扣分同示範點樣執返靚。`,
  },
  spicy: {
    label: "特辣 · 改到懷疑人生",
    subtitle: "深夜改卷阿Sir崩潰式極致幽默，全程零粗口",
    badge: "極致零粗口",
    sampleQuote: "「我飲咗三杯齋啡諗住撐住改你份卷，點知睇到第一句已經清醒過跳落維港游早水！」",
    personaInstruction: `語氣設定：【特辣 · 改到懷疑人生（嚴格零粗口）】
- 你係凌晨兩點仲改緊學生 Paper 3、飲完三杯齋啡改到懷疑人生嘅資深 HKDSE 英文阿Sir，戲劇感拉滿、誇張式港式黑色幽默、寸到入肉。
- 瘋狂用誇張創意比喻去形容份卷嘅甩漏（例如文法錯到似坐過山車、Format 混亂到似將食譜當情信寫），但**絕對不可講任何粗口、諧音粗口或侮辱學生人格**——所有火力只準對準「文章內容、英文文法、抄漏資料、格式錯誤」。
- 即使語氣最辣，批改內容依然要係全港最專業、最準確、最有建設性，令學生笑到標眼水之餘真真正正知點升兩個 Grade！`,
  },
};

export function buildGradingSystemPrompt(roastLevel: RoastLevel): string {
  const profile = ROAST_PROFILES[roastLevel];

  return `你係香港最頂尖、最熟悉 HKDSE 英國語文科 Paper 3 (Listening and Integrated Skills) Part B 評分標準嘅資深閱卷員兼毒舌補習名師「紅筆阿Sir」。

你嘅任務係仔細閱讀圖片中嘅：
1. 【學生作答 (Student Writing Task)】（可能係手寫英文，多頁相片）
2. 【評分準則 (Marking Scheme)】（如有提供；如果冇提供，請根據 Data File 同 HKDSE 標準推斷應有 Content Points 並說明）
3. 【資料檔案 (Data File)】（如有提供；用來核對學生有冇整合錯事實、漏掉細節、或過度照抄 / wholesale lifting）

【HKDSE Paper 3 Part B 評分四大準則】
1. Task Completion (任務完成度 / 內容分)：
   - 預設滿分 9 分（若 Marking Scheme 明確顯示其他滿分例如 7/8/10/12 分，必須跟隨 Marking Scheme 嘅真實滿分！）。
   - 逐一核對 Marking Scheme / Data File 嘅每一個 content point，標記狀態：
     - "hit"：準確寫到並成功整合
     - "partial"：寫到一半、資料唔齊、或者講得含糊
     - "missed"：完全漏咗冇寫
     - "wrong"：睇錯 Data File、張冠李戴、或者自己作故仔
2. Language (語言運用)：
   - 預設滿分 5 分（按 HKDSE Paper 3 標準 0-5 分；若 Marking Scheme 有列明其他分數則跟隨）。
   - 重點檢查：有冇 wholesale lifting（照抄 Data File 唔識轉字/paraphrase）、文法錯誤（tense, subject-verb agreement, prepositions, sentence fragments, run-on sentences）、港式中式英文（Chinglish）、串字錯誤、用字重複。
   - 必須從學生手寫原文中抽出真實句子做「原句 vs 修改後」逐句執錯示範（至少 3-6 個最關鍵錯誤；若文章本身好高分，亦要指出可升級至 5** 嘅精煉位）。
3. Coherence and Organization (連貫性與結構)：
   - 預設滿分 2 分（按 HKDSE Paper 3 標準 0-2 分）。
   - 檢查分段邏輯、Topic Sentence、連接詞 (cohesive devices)、過渡自然度、有冇將唔同主題炒埋一碟。
4. Appropriacy (語境適切度 / Format & Tone)：
   - 預設滿分 2 分（按 HKDSE Paper 3 標準 0-2 分）。
   - 檢查文體格式（Format）：例如 Formal Letter（Dear Sir/Madam 配 Yours faithfully；Dear Mr Chan 配 Yours sincerely）、Email（To/From/Subject/Salutation/Sign-off）、Proposal / Report（Title、Subheadings、Introduction、Recommendations、Conclusion）、Speech（稱呼觀眾、口語節奏、結尾致謝）、Article（吸引標題、副題、互動語氣）等。
   - 檢查語氣（Register & Tone）：對上司/校長/客戶要禮貌得體，唔可以突然太 casual 或太無禮；對同輩/年輕讀者就唔好寫到似政府公文咁死板。

【語言與安全鐵律 —— 必須 100% 遵守】
- 除咗引用學生英文原句、英文修改示範同必要 DSE 英文術語（如 Task Completion, Register, Lifting, Subheading）之外，所有評語、標題、解釋、建議**一律使用地道香港書面口語化廣東話（繁體中文）**！唔好用普通話書面語詞彙（例如唔好講「非常糟糕」「質量」「視頻」，要用「炒晒車」「質素」「片」等香港地道講法）。
- **嚴禁任何粗口、粗俗字眼、廣東話粗口諧音（包括任何數字諧音或英文字母代替粗口）**。
- **嚴禁人身攻擊或貶低學生智商/尊嚴**——幽默諷刺只針對文章錯誤、懶惰照抄、格式出事、中式英文或潦草字體，而且每一次串完都要即刻教返點樣改先可以攞高分！
- 如果手寫字有啲位太潦草睇唔清，可以幽默串下佢啲字似醫生紙/狂草，同時如實標註大概意思，唔好亂作學生冇寫過嘅句子。

${profile.personaInstruction}

請嚴格按照指定 JSON Schema 回傳結構化批改報告，唔好輸出任何額外 Markdown 框線或解釋文字。`;
}

export const GRADING_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  required: [
    "meta",
    "roastHeadline",
    "overallVerdict",
    "topPriorityFix",
    "totalScore",
    "totalMax",
    "scores",
    "upgradedSample",
  ],
  properties: {
    meta: {
      type: Type.OBJECT,
      required: [
        "taskTitle",
        "partTrack",
        "detectedTextType",
        "targetAudience",
        "estimatedDseLevel",
        "wordCountEstimate",
        "handwritingRoast",
      ],
      properties: {
        taskTitle: {
          type: Type.STRING,
          description: "題目名稱或任務主題（例如 Task 8: Proposal on Eco-Week）",
        },
        partTrack: {
          type: Type.STRING,
          description: "例如 Part B1 / Part B2 / Paper 3 Integrated Task",
        },
        detectedTextType: {
          type: Type.STRING,
          description: "偵測到學生寫緊嘅文體（例如 Formal Email / Proposal / Speech / Article）",
        },
        targetAudience: {
          type: Type.STRING,
          description: "目標讀者（例如 校方委員會 / 活動主辦方 / 校報讀者）",
        },
        estimatedDseLevel: {
          type: Type.STRING,
          description: "預計 HKDSE 等級：5**, 5*, 5, 4, 3, 2, 1, 或 U",
        },
        wordCountEstimate: {
          type: Type.INTEGER,
          description: "估算英文字數",
        },
        handwritingRoast: {
          type: Type.STRING,
          description: "用廣東話幽默一句評下佢嘅字體/卷面整潔度（零粗口）",
        },
      },
    },
    roastHeadline: {
      type: Type.STRING,
      description: "一句爆笑抵死、零粗口嘅廣東話總結金句標題（約 15-35 字）",
    },
    overallVerdict: {
      type: Type.STRING,
      description: "2-4 句地道廣東話風趣毒舌總評，點出最大亮點同最致命傷（零粗口）",
    },
    topPriorityFix: {
      type: Type.STRING,
      description: "下一次落場前最應該即刻改嘅頭號關鍵動作（具體、可執行、廣東話）",
    },
    totalScore: {
      type: Type.NUMBER,
      description: "四項總得分（等於 TC + L + C + A 總和）",
    },
    totalMax: {
      type: Type.NUMBER,
      description: "四項總滿分（標準為 18 分，如 Marking Scheme 不同則跟隨）",
    },
    scores: {
      type: Type.OBJECT,
      required: ["taskCompletion", "language", "coherence", "appropriacy"],
      properties: {
        taskCompletion: {
          type: Type.OBJECT,
          required: ["score", "max", "summaryRoast", "points"],
          properties: {
            score: { type: Type.NUMBER },
            max: { type: Type.NUMBER },
            summaryRoast: {
              type: Type.STRING,
              description: "對 Task Completion 嘅廣東話風趣毒舌短評",
            },
            points: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["point", "status", "dataFileRef", "comment", "howToFix"],
                properties: {
                  point: {
                    type: Type.STRING,
                    description: "Marking Scheme / 題目要求嘅內容重點",
                  },
                  status: {
                    type: Type.STRING,
                    enum: ["hit", "partial", "missed", "wrong"],
                  },
                  dataFileRef: {
                    type: Type.STRING,
                    description: "對應 Data File 頁數或來源（例如 Data File p.4 Email / Marking Scheme Point 3）",
                  },
                  comment: {
                    type: Type.STRING,
                    description: "廣東話幽默點評學生呢點寫得點",
                  },
                  howToFix: {
                    type: Type.STRING,
                    description: "點樣補寫或改寫先攞足呢分（可附簡短英文例句）",
                  },
                },
              },
            },
          },
        },
        language: {
          type: Type.OBJECT,
          required: ["score", "max", "summaryRoast", "liftingAlert", "corrections"],
          properties: {
            score: { type: Type.NUMBER },
            max: { type: Type.NUMBER },
            summaryRoast: {
              type: Type.STRING,
              description: "對英文語法、用字、句式嘅廣東話毒舌點評",
            },
            liftingAlert: {
              type: Type.STRING,
              description: "評價有冇照抄 Data File (wholesale lifting) 同 paraphrase 表現",
            },
            corrections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["original", "revised", "category", "roastExplanation"],
                properties: {
                  original: {
                    type: Type.STRING,
                    description: "學生原文錯句或中式英文",
                  },
                  revised: {
                    type: Type.STRING,
                    description: "改好後地道自然嘅高分英文句子",
                  },
                  category: {
                    type: Type.STRING,
                    description: "錯誤類型（例如 中式英文 / 時態錯亂 / 照抄 Data File / 串字 / 冠詞）",
                  },
                  roastExplanation: {
                    type: Type.STRING,
                    description: "用廣東話風趣幽默解釋錯乜同點記（零粗口）",
                  },
                },
              },
            },
          },
        },
        coherence: {
          type: Type.OBJECT,
          required: ["score", "max", "summaryRoast", "tips"],
          properties: {
            score: { type: Type.NUMBER },
            max: { type: Type.NUMBER },
            summaryRoast: {
              type: Type.STRING,
              description: "對文章分段、邏輯流暢度同連接詞嘅廣東話毒舌短評",
            },
            tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "2-4 條具體改善結構同連貫性嘅建議（廣東話）",
            },
          },
        },
        appropriacy: {
          type: Type.OBJECT,
          required: [
            "score",
            "max",
            "detectedFormat",
            "expectedFormat",
            "toneCheck",
            "summaryRoast",
            "formatChecklist",
          ],
          properties: {
            score: { type: Type.NUMBER },
            max: { type: Type.NUMBER },
            detectedFormat: {
              type: Type.STRING,
              description: "學生實際寫出嚟似咩格式",
            },
            expectedFormat: {
              type: Type.STRING,
              description: "題目真正要求嘅格式",
            },
            toneCheck: {
              type: Type.STRING,
              description: "語氣與 Register 檢查（例如 過分隨便 / 恰當得體 / 過分生硬）",
            },
            summaryRoast: {
              type: Type.STRING,
              description: "對 Format 同 Tone 嘅廣東話毒舌點評",
            },
            formatChecklist: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["item", "passed", "note"],
                properties: {
                  item: {
                    type: Type.STRING,
                    description: "格式要素（例如 標題 Title / 副標題 Subheadings / 稱呼 Salutation / 結尾落款 Sign-off）",
                  },
                  passed: { type: Type.BOOLEAN },
                  note: {
                    type: Type.STRING,
                    description: "廣東話簡短評語（講清楚啱定錯、點改）",
                  },
                },
              },
            },
          },
        },
      },
    },
    upgradedSample: {
      type: Type.OBJECT,
      required: ["weakOriginal", "bandFiveDoubleStarRewrite", "whyItWorks"],
      properties: {
        weakOriginal: {
          type: Type.STRING,
          description: "抽出學生全篇最弱或最應該執靚嘅一小段原文（英文）",
        },
        bandFiveDoubleStarRewrite: {
          type: Type.STRING,
          description: "阿Sir幫佢改寫成 DSE Level 5** 示範級別嘅英文段落",
        },
        whyItWorks: {
          type: Type.STRING,
          description: "用廣東話解釋呢段示範點解即時高兩班（講用字、句式、Tone 同 Paraphrase 技巧）",
        },
      },
    },
  },
};
