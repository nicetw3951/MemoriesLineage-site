// 副職業系統資料（整理自 SubClass.txt：7 職業 × 21 節點 = 147 節點）
const SUBCLASS_RULES = {
  limits: [
    "覺醒點（各職業起點）學習上限：最多 1 個",
    "單一職業精選學習上限：最多 3 個"
  ],
  structure: [
    "每個職業皆包含「覺醒點」與 5 條分支（每條分支含 I 階、II 階、III 階小點與 1 個精選）。",
    "必須先學習該職業的「覺醒點」，才能點選該職業的 5 條分支；每條分支需依序由 I → II → III → 精選學習。"
  ],
  materials: [
    { tier: "覺醒點", cost: "副職業學習卷軸 ×1、副職業經驗點 ×500" },
    { tier: "I 階小點", cost: "副職業學習卷軸 ×1、副職業經驗點 ×300" },
    { tier: "II 階小點", cost: "副職業學習卷軸 ×2、副職業經驗點 ×600" },
    { tier: "III 階小點", cost: "副職業學習卷軸 ×3、副職業經驗點 ×1200" },
    { tier: "精選（被動）", cost: "副職業學習卷軸 ×4、副職業經驗點 ×2400" },
    { tier: "精選（跨職技能）", cost: "對應技能書 ×3、副職業學習卷軸 ×4、副職業經驗點 ×2400" }
  ],
  materialNote: "累進規則：每已學習一個同階項目，副職業經驗點的需求數量會乘以 3。",
  sharedAndReset: [
    "各職業被動精選與「主職一轉」共用，只要主職達一轉以上或副職點出該精選即生效。",
    "透過副職精選習得的跨職主動／Buff 技能會寫入角色精選技能（可享 100% 完整倍率，不會受到未習得技能減半限制）。",
    "重置副職業時，會保留主職技能與職業自動學習技能。"
  ]
};

const SUBCLASS_CLASSES = [
  {
    id: 1,
    name: "王族",
    range: "5100 ~ 5120",
    awakening: {
      id: 5100,
      name: "王族副職業覺醒",
      effect: "血量+100、魅力+1",
      pre: "無",
      cost: "副職業學習卷軸×1, 副職業經驗點×500"
    },
    branches: [
      {
        label: "分支 A（統御線）",
        nodes: [
          { id: 5101, tier: "I", name: "統御I", effect: "魅力+1", pre: "5100", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5102, tier: "II", name: "統御II", effect: "回魔+3", pre: "5101", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5103, tier: "III", name: "統御III", effect: "魅力+1、回魔+3", pre: "5102", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5104, tier: "精選被動", name: "統御三軍", effect: "組隊經驗+25%（與王族一轉共用）", pre: "5103", cost: "副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "passive" }
        ]
      },
      {
        label: "分支 B（暴君線）",
        nodes: [
          { id: 5105, tier: "I", name: "暴君I", effect: "近戰攻擊+1", pre: "5100", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5106, tier: "II", name: "暴君II", effect: "遠距攻擊+1", pre: "5105", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5107, tier: "III", name: "暴君III", effect: "近戰攻擊+1、遠距攻擊+1", pre: "5106", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5108, tier: "精選技能", name: "衝擊士氣", effect: "學習王族技能：衝擊士氣(117) [可常駐]", pre: "5107", cost: "魔法書 (衝擊士氣)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 C（激勵線）",
        nodes: [
          { id: 5109, tier: "I", name: "激勵I", effect: "血量+50", pre: "5100", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5110, tier: "II", name: "激勵II", effect: "魔防+3", pre: "5109", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5111, tier: "III", name: "激勵III", effect: "血量+50、魔防+3", pre: "5110", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5112, tier: "精選技能", name: "激勵士氣", effect: "學習王族技能：激勵士氣(114) [可常駐]", pre: "5111", cost: "魔法書 (激勵士氣)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 D（榮耀線）",
        nodes: [
          { id: 5113, tier: "I", name: "榮耀I", effect: "魅力+1、魔防+3", pre: "5100", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5114, tier: "II", name: "榮耀II", effect: "近戰命中+1、遠距命中+1", pre: "5113", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5115, tier: "III", name: "榮耀III", effect: "魅力+1、近戰命中+1、遠距命中+1", pre: "5114", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5116, tier: "精選技能", name: "精準目標", effect: "學習王族技能：精準目標(113)", pre: "5115", cost: "魔法書 (精準目標)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 E（威嚴線）",
        nodes: [
          { id: 5117, tier: "I", name: "威嚴I", effect: "物理減免+1", pre: "5100", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5118, tier: "II", name: "威嚴II", effect: "防禦-1", pre: "5117", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5119, tier: "III", name: "威嚴III", effect: "物理減免+1、防禦-1", pre: "5118", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5120, tier: "精選技能", name: "鋼鐵士氣", effect: "學習王族技能：鋼鐵士氣(115) [可常駐]", pre: "5119", cost: "魔法書 (鋼鐵士氣)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "騎士",
    range: "5200 ~ 5220",
    awakening: {
      id: 5200,
      name: "騎士副職業覺醒",
      effect: "物理減免+2、防禦-2",
      pre: "無",
      cost: "副職業學習卷軸×1, 副職業經驗點×500"
    },
    branches: [
      {
        label: "分支 A（戰意線）",
        nodes: [
          { id: 5201, tier: "I", name: "戰意I", effect: "力量+1", pre: "5200", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5202, tier: "II", name: "戰意II", effect: "近戰攻擊+1", pre: "5201", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5203, tier: "III", name: "戰意III", effect: "力量+1、近戰攻擊+1", pre: "5202", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5204, tier: "精選技能", name: "衝擊之暈", effect: "學習騎士技能：衝擊之暈(87)", pre: "5203", cost: "技術書(衝擊之暈)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 B（格擋線）",
        nodes: [
          { id: 5205, tier: "I", name: "格擋I", effect: "防禦-1", pre: "5200", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5206, tier: "II", name: "格擋II", effect: "物理減免+1", pre: "5205", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5207, tier: "III", name: "格擋III", effect: "防禦-1、物理減免+1", pre: "5206", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5208, tier: "精選被動", name: "盾甲專精", effect: "裝備盾牌受傷害-10%、裝備臂甲造傷害+5%（與騎士一轉共用）", pre: "5207", cost: "副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "passive" }
        ]
      },
      {
        label: "分支 C（體魄線）",
        nodes: [
          { id: 5209, tier: "I", name: "體魄I", effect: "血量+50", pre: "5200", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5210, tier: "II", name: "體魄II", effect: "回血+5", pre: "5209", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5211, tier: "III", name: "體魄III", effect: "血量+50、回血+5", pre: "5210", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5212, tier: "精選技能", name: "反擊屏障", effect: "學習騎士技能：反擊屏障(91) [可常駐]", pre: "5211", cost: "技術書(反擊屏障)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 D（剛毅線）",
        nodes: [
          { id: 5213, tier: "I", name: "剛毅I", effect: "耐暈+2", pre: "5200", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5214, tier: "II", name: "剛毅II", effect: "回血+5", pre: "5213", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5215, tier: "III", name: "剛毅III", effect: "耐暈+2、回血+5", pre: "5214", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5216, tier: "精選技能", name: "增幅防禦", effect: "學習騎士技能：增幅防禦(88) [可常駐]", pre: "5215", cost: "技術書(增幅防禦)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 E（強化線）",
        nodes: [
          { id: 5217, tier: "I", name: "強化I", effect: "近戰命中+1", pre: "5200", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5218, tier: "II", name: "強化II", effect: "PVP近傷+1", pre: "5217", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5219, tier: "III", name: "強化III", effect: "近戰命中+1、PVP近傷+1", pre: "5218", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5220, tier: "精選技能", name: "堅固防護", effect: "學習騎士技能：堅固防護(90) [可常駐]", pre: "5219", cost: "技術書(堅固防護)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "妖精",
    range: "5300 ~ 5320",
    awakening: {
      id: 5300,
      name: "妖精副職業覺醒",
      effect: "近戰攻擊+2、遠距攻擊+2",
      pre: "無",
      cost: "副職業學習卷軸×1, 副職業經驗點×500"
    },
    branches: [
      {
        label: "分支 A（迅捷線）",
        nodes: [
          { id: 5301, tier: "I", name: "迅捷I", effect: "敏捷+1", pre: "5300", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5302, tier: "II", name: "迅捷II", effect: "遠距攻擊+1", pre: "5301", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5303, tier: "III", name: "迅捷III", effect: "敏捷+1、遠距攻擊+1", pre: "5302", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5304, tier: "精選技能", name: "三重矢", effect: "學習妖精技能：三重矢(132)", pre: "5303", cost: "精靈水晶(三重矢)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 B（火魂線）",
        nodes: [
          { id: 5305, tier: "I", name: "火魂I", effect: "近戰攻擊+1", pre: "5300", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5306, tier: "II", name: "火魂II", effect: "力量+1", pre: "5305", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5307, tier: "III", name: "火魂III", effect: "近戰攻擊+1、力量+1", pre: "5306", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5308, tier: "精選技能", name: "烈焰之魂", effect: "學習妖精技能：烈焰之魂(175) [可常駐]", pre: "5307", cost: "精靈水晶(烈焰之魂)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 C（自然線）",
        nodes: [
          { id: 5309, tier: "I", name: "自然I", effect: "魔力+50", pre: "5300", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5310, tier: "II", name: "自然II", effect: "體質+1", pre: "5309", cost: "副職業學習卷軸×2, 副職業經驗點×600", note: "SQL 欄位為 Con+1，描述寫智力+1" },
          { id: 5311, tier: "III", name: "自然III", effect: "魔力+50、體質+1", pre: "5310", cost: "副職業學習卷軸×3, 副職業經驗點×1200", note: "SQL 欄位為 Con+1，描述寫智力+1" },
          { id: 5312, tier: "精選被動", name: "大自然的餽贈", effect: "受到治癒技能+10%補血量（與妖精一轉共用）", pre: "5311", cost: "副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "passive" }
        ]
      },
      {
        label: "分支 D（烈火線）",
        nodes: [
          { id: 5313, tier: "I", name: "烈火I", effect: "遠距攻擊+1", pre: "5300", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5314, tier: "II", name: "烈火II", effect: "遠距命中+1", pre: "5313", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5315, tier: "III", name: "烈火III", effect: "遠距攻擊+1、遠距命中+1", pre: "5314", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5316, tier: "精選技能", name: "屬性之火", effect: "學習妖精技能：屬性之火(171) [可常駐]", pre: "5315", cost: "精靈水晶(屬性之火)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 E（水癒線）",
        nodes: [
          { id: 5317, tier: "I", name: "水癒I", effect: "防禦-1", pre: "5300", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5318, tier: "II", name: "水癒II", effect: "魔防+3", pre: "5317", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5319, tier: "III", name: "水癒III", effect: "防禦-1、魔防+3", pre: "5318", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5320, tier: "精選技能", name: "生命的祝福", effect: "學習妖精技能：生命的祝福(164)", pre: "5319", cost: "精靈水晶(生命的祝福)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      }
    ]
  },
  {
    id: 4,
    name: "法師",
    range: "5400 ~ 5420",
    awakening: {
      id: 5400,
      name: "法師副職業覺醒",
      effect: "魔力+100、智力+2",
      pre: "無",
      cost: "副職業學習卷軸×1, 副職業經驗點×500"
    },
    branches: [
      {
        label: "分支 A（睿智線）",
        nodes: [
          { id: 5401, tier: "I", name: "睿智I", effect: "智力+1", pre: "5400", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5402, tier: "II", name: "睿智II", effect: "回魔+3", pre: "5401", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5403, tier: "III", name: "睿智III", effect: "智力+1、回魔+3", pre: "5402", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5404, tier: "精選技能", name: "流星雨", effect: "學習法師技能：流星雨(74)", pre: "5403", cost: "魔法書 (流星雨)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 B（冥想線）",
        nodes: [
          { id: 5405, tier: "I", name: "冥想I", effect: "魔力+50", pre: "5400", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5406, tier: "II", name: "冥想II", effect: "魔防+3", pre: "5405", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5407, tier: "III", name: "冥想III", effect: "魔力+50、魔防+3", pre: "5406", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5408, tier: "精選技能", name: "聖結界", effect: "學習法師技能：聖結界(68) [可常駐]", pre: "5407", cost: "魔法書 (聖結界)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 C（玄學線）",
        nodes: [
          { id: 5409, tier: "I", name: "玄學I", effect: "魔攻+1", pre: "5400", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5410, tier: "II", name: "玄學II", effect: "近戰命中+1", pre: "5409", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5411, tier: "III", name: "玄學III", effect: "魔攻+1、近戰命中+1", pre: "5410", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5412, tier: "精選被動", name: "法術奧義", effect: "魔法爆擊率+10%（提高50%傷害，與法師一轉共用）", pre: "5411", cost: "副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "passive" }
        ]
      },
      {
        label: "分支 D（秘法線）",
        nodes: [
          { id: 5413, tier: "I", name: "秘法I", effect: "回魔+3", pre: "5400", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5414, tier: "II", name: "秘法II", effect: "魔攻+1", pre: "5413", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5415, tier: "III", name: "秘法III", effect: "回魔+3、魔攻+1", pre: "5414", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5416, tier: "精選技能", name: "究極光裂術", effect: "學習法師技能：究極光裂術(77)", pre: "5415", cost: "魔法書 (究極光裂術)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 E（魔泉線）",
        nodes: [
          { id: 5417, tier: "I", name: "魔泉I", effect: "血量+50", pre: "5400", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5418, tier: "II", name: "魔泉II", effect: "魔力+50", pre: "5417", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5419, tier: "III", name: "魔泉III", effect: "血量+50、魔力+50", pre: "5418", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5420, tier: "精選技能", name: "全部治癒術", effect: "學習法師技能：全部治癒術(57)", pre: "5419", cost: "魔法書 (全部治癒術)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      }
    ]
  },
  {
    id: 5,
    name: "黑暗妖精",
    range: "5500 ~ 5520",
    awakening: {
      id: 5500,
      name: "黑妖副職業覺醒",
      effect: "力量+2、敏捷+2",
      pre: "無",
      cost: "副職業學習卷軸×1, 副職業經驗點×500"
    },
    branches: [
      {
        label: "分支 A（暗襲線）",
        nodes: [
          { id: 5501, tier: "I", name: "暗襲I", effect: "力量+1", pre: "5500", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5502, tier: "II", name: "暗襲II", effect: "近戰命中+1", pre: "5501", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5503, tier: "III", name: "暗襲III", effect: "近戰命中+1", pre: "5502", cost: "副職業學習卷軸×3, 副職業經驗點×1200", note: "描述寫力量、近戰命中+1，SQL 數值欄位僅 Hit+1" },
          { id: 5504, tier: "精選技能", name: "燃燒鬥志", effect: "學習黑妖技能：燃燒鬥志(102) [可常駐]", pre: "5503", cost: "黑暗精靈水晶(燃燒鬥志)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 B（破甲線）",
        nodes: [
          { id: 5505, tier: "I", name: "破甲I", effect: "敏捷+1", pre: "5500", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5506, tier: "II", name: "破甲II", effect: "近戰攻擊+1", pre: "5505", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5507, tier: "III", name: "破甲III", effect: "敏捷+1、近戰攻擊+1", pre: "5506", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5508, tier: "精選技能", name: "破壞盔甲", effect: "學習黑妖技能：破壞盔甲(112)", pre: "5507", cost: "黑暗精靈水晶(破壞盔甲)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 C（影匿線）",
        nodes: [
          { id: 5509, tier: "I", name: "影匿I", effect: "防禦-1", pre: "5500", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5510, tier: "II", name: "影匿II", effect: "藥水恢復+1%", pre: "5509", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5511, tier: "III", name: "影匿III", effect: "防禦-1、藥水恢復+1%", pre: "5510", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5512, tier: "精選被動", name: "移行幻影", effect: "物理攻擊迴避率+10%（與黑妖一轉共用）", pre: "5511", cost: "副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "passive" }
        ]
      },
      {
        label: "分支 D（破壞線）",
        nodes: [
          { id: 5513, tier: "I", name: "破壞I", effect: "近戰攻擊+1", pre: "5500", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5514, tier: "II", name: "破壞II", effect: "近戰命中+1", pre: "5513", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5515, tier: "III", name: "破壞III", effect: "近戰攻擊+1、近戰命中+1", pre: "5514", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5516, tier: "精選技能", name: "雙重破壞", effect: "學習黑妖技能：雙重破壞(105) [可常駐]", pre: "5515", cost: "黑暗精靈水晶(雙重破壞)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 E（影步線）",
        nodes: [
          { id: 5517, tier: "I", name: "影步I", effect: "敏捷+1", pre: "5500", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5518, tier: "II", name: "影步II", effect: "防禦-1", pre: "5517", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5519, tier: "III", name: "影步III", effect: "敏捷+1、防禦-1", pre: "5518", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5520, tier: "精選技能", name: "暗影閃避", effect: "學習黑妖技能：暗影閃避(106) [可常駐]", pre: "5519", cost: "黑暗精靈水晶(暗影閃避)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      }
    ]
  },
  {
    id: 6,
    name: "龍騎士",
    range: "5600 ~ 5620",
    awakening: {
      id: 5600,
      name: "龍騎副職業覺醒",
      effect: "血量+100、近戰攻擊+2",
      pre: "無",
      cost: "副職業學習卷軸×1, 副職業經驗點×500"
    },
    branches: [
      {
        label: "分支 A（龍血線）",
        nodes: [
          { id: 5601, tier: "I", name: "龍血I", effect: "血量+50", pre: "5600", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5602, tier: "II", name: "龍血II", effect: "力量+1", pre: "5601", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5603, tier: "III", name: "龍血III", effect: "血量+50、力量+1", pre: "5602", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5604, tier: "精選被動", name: "龍族血脈", effect: "血量+500（與龍騎一轉共用）", pre: "5603", cost: "副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "passive" }
        ]
      },
      {
        label: "分支 B（龍鱗線）",
        nodes: [
          { id: 5605, tier: "I", name: "龍鱗I", effect: "物理減免+1", pre: "5600", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5606, tier: "II", name: "龍鱗II", effect: "魔防+3", pre: "5605", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5607, tier: "III", name: "龍鱗III", effect: "物理減免+1、魔防+3", pre: "5606", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5608, tier: "精選技能", name: "龍之護鎧", effect: "學習龍騎士技能：龍之護鎧(181) [可常駐]", pre: "5607", cost: "龍騎士書板(龍之護鎧)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 C（龍魂線）",
        nodes: [
          { id: 5609, tier: "I", name: "龍魂I", effect: "近戰攻擊+1", pre: "5600", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5610, tier: "II", name: "龍魂II", effect: "近戰命中+1", pre: "5609", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5611, tier: "III", name: "龍魂III", effect: "近戰攻擊+1、近戰命中+1", pre: "5610", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5612, tier: "精選技能", name: "屠宰者", effect: "學習龍騎士技能：屠宰者(187)", pre: "5611", cost: "龍騎士書板(屠宰者)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 D（龍威線）",
        nodes: [
          { id: 5613, tier: "I", name: "龍威I", effect: "近戰攻擊+1", pre: "5600", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5614, tier: "II", name: "龍威II", effect: "力量+1", pre: "5613", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5615, tier: "III", name: "龍威III", effect: "近戰攻擊+1、力量+1", pre: "5614", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5616, tier: "精選技能", name: "奪命之雷", effect: "學習龍騎士技能：奪命之雷(192)", pre: "5615", cost: "龍騎士書板(奪命之雷)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 E（龍怒線）",
        nodes: [
          { id: 5617, tier: "I", name: "龍怒I", effect: "血量+50", pre: "5600", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5618, tier: "II", name: "龍怒II", effect: "物理減免+1", pre: "5617", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5619, tier: "III", name: "龍怒III", effect: "血量+50、物理減免+1", pre: "5618", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5620, tier: "精選技能", name: "覺醒：安塔瑞斯", effect: "學習龍騎士技能：覺醒：安塔瑞斯(185) [可常駐]", pre: "5619", cost: "龍騎士書板(覺醒：安塔瑞斯)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      }
    ]
  },
  {
    id: 7,
    name: "幻術師",
    range: "5700 ~ 5720",
    awakening: {
      id: 5700,
      name: "幻術副職業覺醒",
      effect: "智力+2、魔攻+2",
      pre: "無",
      cost: "副職業學習卷軸×1, 副職業經驗點×500"
    },
    branches: [
      {
        label: "分支 A（意志線）",
        nodes: [
          { id: 5701, tier: "I", name: "意志I", effect: "魔力+50", pre: "5700", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5702, tier: "II", name: "意志II", effect: "魔攻+1", pre: "5701", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5703, tier: "III", name: "意志III", effect: "魔力+50、魔攻+1", pre: "5702", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5704, tier: "精選技能", name: "骷髏破壞", effect: "學習幻術師技能：骷髏破壞(208)", pre: "5703", cost: "記憶水晶(骷髏毀壞)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 B（心念線）",
        nodes: [
          { id: 5705, tier: "I", name: "心念I", effect: "智力+1", pre: "5700", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5706, tier: "II", name: "心念II", effect: "回魔+3", pre: "5705", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5707, tier: "III", name: "心念III", effect: "智力+1、回魔+3", pre: "5706", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5708, tier: "精選被動", name: "幻術的意念", effect: "10%機率魔防穿透（與幻術師一轉共用）", pre: "5707", cost: "副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "passive" }
        ]
      },
      {
        label: "分支 C（奇蹟線）",
        nodes: [
          { id: 5709, tier: "I", name: "奇蹟I", effect: "血量+50", pre: "5700", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5710, tier: "II", name: "奇蹟II", effect: "物理減免+1", pre: "5709", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5711, tier: "III", name: "奇蹟III", effect: "血量+50、物理減免+1", pre: "5710", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5712, tier: "精選技能", name: "幻覺：化身", effect: "學習幻術師技能：化身(219)", pre: "5711", cost: "記憶水晶(幻覺：化身)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 D（幻境線）",
        nodes: [
          { id: 5713, tier: "I", name: "幻境I", effect: "智力+1", pre: "5700", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5714, tier: "II", name: "幻境II", effect: "魔力+50", pre: "5713", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5715, tier: "III", name: "幻境III", effect: "智力+1、魔力+50", pre: "5714", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5716, tier: "精選技能", name: "鏡像", effect: "學習幻術師技能：鏡像(201) [可常駐]", pre: "5715", cost: "記憶水晶(鏡像)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      },
      {
        label: "分支 E（靈動線）",
        nodes: [
          { id: 5717, tier: "I", name: "靈動I", effect: "精神+1", pre: "5700", cost: "副職業學習卷軸×1, 副職業經驗點×300" },
          { id: 5718, tier: "II", name: "靈動II", effect: "魔防+3", pre: "5717", cost: "副職業學習卷軸×2, 副職業經驗點×600" },
          { id: 5719, tier: "III", name: "靈動III", effect: "精神+1、魔防+3", pre: "5718", cost: "副職業學習卷軸×3, 副職業經驗點×1200" },
          { id: 5720, tier: "精選技能", name: "耐力", effect: "學習幻術師技能：耐力(211) [可常駐]", pre: "5719", cost: "記憶水晶(耐力)×3, 副職業學習卷軸×4, 副職業經驗點×2400", isMajor: true, majorType: "skill" }
        ]
      }
    ]
  }
];
