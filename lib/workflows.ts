export type Mode = "imitate" | "innovate" | "mix" | "edit" | "model" | "element";

export type ImageTaskInput = {
  mode?: Mode;
  platform?: "京东" | "淘宝" | "天猫" | "抖音";
  productType?: string;
  outputRatio?: string;
  count?: number;
  riskLevel?: "L1" | "L2" | "L3" | "L4" | "L5";
  preserve?: string[];
  change?: string[];
  modelRequirement?: string;
  copyRequirement?: string;
  requirement?: string;
};

export const DEFAULT_TASK: Required<ImageTaskInput> = {
  mode: "imitate",
  platform: "京东",
  productType: "液体类",
  outputRatio: "保持原图尺寸",
  count: 8,
  riskLevel: "L3",
  preserve: ["主构图", "产品主体", "产品位置", "点击逻辑"],
  change: ["模特样貌", "文案颜色", "字体", "光影", "背景质感"],
  modelRequirement: "姿势有吸引力，身材好，真实商业摄影感，性感妩媚但不低俗。",
  copyRequirement: "强点击、手机端一眼看懂、成人感但平台可控。",
  requirement: "保留竞品主构图和产品位置，模特更漂亮、更妩媚、更真实，文案颜色改暖金色，字体更粗，产品更清晰。"
};

export function normalizeTask(input: ImageTaskInput = {}) {
  return {
    ...DEFAULT_TASK,
    ...input,
    preserve: input.preserve?.length ? input.preserve : DEFAULT_TASK.preserve,
    change: input.change?.length ? input.change : DEFAULT_TASK.change
  };
}

export function modeName(mode: Mode) {
  return mode === "imitate" ? "竞品一比一模仿" :
    mode === "innovate" ? "竞品元素创新" :
    mode === "mix" ? "混合模式" :
    mode === "edit" ? "单图精修" :
    mode === "model" ? "模特生成" : "元素生成";
}

export function analyzeTask(input: ImageTaskInput = {}) {
  const task = normalizeTask(input);
  const analysis = {
    modeName: modeName(task.mode),
    attractionPoints: [
      "竞品的第一眼吸引力通常来自模特姿态、标题层级、产品焦点、强对比色和成人氛围。",
      "主图需要 3 秒内让用户看懂卖点，标题要短，产品要清楚，视觉焦点不能散。"
    ],
    imitatePoints: task.preserve.map((x) => `保留${x}`),
    changePoints: task.change.map((x) => `优化/替换${x}`),
    riskPoints: [riskAdvice(task.riskLevel), "避免直接复制竞品人物脸、品牌包装、完整文案和露骨动作。"],
    surpassAdvice: [
      "保留竞品有效点击逻辑，但把模特、光影、背景和字体做得更高级。",
      "产品必须更清晰，不变形，不被遮挡，包装信息和产品形态不能错。",
      "文案改为平台可控表达：更撩人、更卖货，但不直接低俗。"
    ]
  };
  return { task, analysis, promptBrief: buildPromptBrief(task, analysis) };
}

function riskAdvice(level: string) {
  const map: Record<string, string> = {
    L1: "稳妥安全，适合抖音和保守投放，成人氛围轻，产品和卖点为主。",
    L2: "轻微暧昧，有成人感但不明显刺激。",
    L3: "性感转化，适合常规电商主图，性感但不低俗。",
    L4: "强点击边缘，适合淘宝/京东测试，但必须避免露骨、低俗和直接违规表达。",
    L5: "只分析竞品，不直接生成高风险画面。"
  };
  return map[level] ?? map.L3;
}

export function buildPromptBrief(task: Required<ImageTaskInput>, analysis: any) {
  return [
    `作图模式：${analysis.modeName}`,
    `平台：${task.platform}`,
    `产品类型：${task.productType}`,
    `输出比例：${task.outputRatio}`,
    `生成数量：${task.count}`,
    `风险等级：${task.riskLevel}`,
    `保留：${task.preserve.join("、")}`,
    `改变：${task.change.join("、")}`,
    `模特要求：${task.modelRequirement}`,
    `文案要求：${task.copyRequirement}`,
    `补充需求：${task.requirement}`,
    "作图原则：模仿竞品已验证的点击逻辑，但生成新的商业主图；模特更真实、更妩媚、更有商业摄影质感；产品更清晰；文案更适合平台；整体性感但不低俗。"
  ].join("\n");
}

export function mockCandidates(count = 8) {
  return Array.from({ length: Math.max(1, Math.min(count, 30)) }, (_, i) => ({
    id: `方案${i + 1}`,
    title: i % 3 === 0 ? "强点击模仿" : i % 3 === 1 ? "高级转化版" : "元素创新版",
    clickScore: 88 + ((i * 3) % 10),
    conversionScore: 82 + ((i * 4) % 12),
    risk: i % 4 === 0 ? "中高" : i % 4 === 1 ? "中" : "偏低",
    notes: i % 2 === 0 ? "保留竞品构图，强化模特和文案色。" : "重新组织元素，增强高级感和差异化。"
  }));
}
