export interface RoiSimulatorParams {
  verticalKitsPerMonth: number;
  languagesPerKit: number;
  precheckAdoptionPct: number;
  traditionalCostPerKitM: number;
  vndPerCreditAssumption: number;
}

export interface ModelCreditBreakdown {
  modelName: string;
  role: string;
  unitCredits: string;
  monthlyCredits: number;
  sharePct: number;
}

export interface RoiSimulationOutput {
  totalDeliverables: number;
  naiveCredits: number;
  optimizedCredits: number;
  optimizedMediaCredits: number;
  optimizedOrchestrationCredits: number;
  orchestrationRatePct: number;
  savedCreditsVsNaive: number;
  savingsPctVsNaive: number;
  naiveCostM: number;
  optimizedDreamCostM: number;
  traditionalCostM: number;
  netSavingsVsTraditionalM: number;
  roiMultiple: number;
  modelBreakdown: ModelCreditBreakdown[];
}

export const DREAM_MODEL_RATES = {
  seedreamImageCredits: 300, // Seedream 5.5
  veoVideoCredits: 1000, // Veo 3.1 Lite (clip 4 giây)
  elevenSpeechCredits: 12.8, // Eleven v4 (sạch chỉ dẫn)
  naiveOrchestrationPct: 27.1, // Day 2 audit baseline
  optimizedOrchestrationPct: 10.0, // Day 4 optimized workflow
  naiveReworkMultiplier: 1.45, // Tái sinh do sai khớp/thông số + thử lại TTS
};

export function runHonestTwoLayerRoi(params: RoiSimulatorParams): RoiSimulationOutput {
  const imagesPerKit = 3;
  const videosPerKit = 1;
  const speechesPerKit = params.languagesPerKit;
  const totalDeliverables = params.verticalKitsPerMonth * (imagesPerKit + videosPerKit + speechesPerKit);

  const baseImageCr = params.verticalKitsPerMonth * imagesPerKit * DREAM_MODEL_RATES.seedreamImageCredits;
  const baseVideoCr = params.verticalKitsPerMonth * videosPerKit * DREAM_MODEL_RATES.veoVideoCredits;
  const baseSpeechCr = params.verticalKitsPerMonth * speechesPerKit * DREAM_MODEL_RATES.elevenSpeechCredits;
  const baseMediaCr = baseImageCr + baseVideoCr + baseSpeechCr;

  const adoption = Math.min(1, Math.max(0, params.precheckAdoptionPct / 100));
  const orchestrationRatePct =
    DREAM_MODEL_RATES.naiveOrchestrationPct -
    adoption * (DREAM_MODEL_RATES.naiveOrchestrationPct - DREAM_MODEL_RATES.optimizedOrchestrationPct);

  const reworkFactor = 1 + (1 - adoption) * (DREAM_MODEL_RATES.naiveReworkMultiplier - 1);
  const optimizedMediaCredits = baseMediaCr * reworkFactor;
  const optimizedOrchestrationCredits = optimizedMediaCredits * (orchestrationRatePct / 100);
  const optimizedCredits = optimizedMediaCredits + optimizedOrchestrationCredits;

  const naiveMediaCr = baseMediaCr * DREAM_MODEL_RATES.naiveReworkMultiplier;
  const naiveCredits = naiveMediaCr * (1 + DREAM_MODEL_RATES.naiveOrchestrationPct / 100);

  const savedCreditsVsNaive = Math.max(0, naiveCredits - optimizedCredits);
  const savingsPctVsNaive = naiveCredits > 0 ? (savedCreditsVsNaive / naiveCredits) * 100 : 0;

  const naiveCostM = (naiveCredits * params.vndPerCreditAssumption) / 1_000_000;
  const optimizedDreamCostM = (optimizedCredits * params.vndPerCreditAssumption) / 1_000_000;
  const traditionalCostM = params.verticalKitsPerMonth * params.traditionalCostPerKitM;
  const netSavingsVsTraditionalM = Math.max(0, traditionalCostM - optimizedDreamCostM);
  const roiMultiple = optimizedDreamCostM > 0 ? traditionalCostM / optimizedDreamCostM : 0;

  const imageFinal = baseImageCr * reworkFactor;
  const videoFinal = baseVideoCr * reworkFactor;
  const speechFinal = baseSpeechCr * reworkFactor;

  const modelBreakdown: ModelCreditBreakdown[] = [
    {
      modelName: "Veo 3.1 Lite",
      role: "Video tác vụ 4 giây (16:9 / 9:16 khóa tỷ lệ)",
      unitCredits: "1.000 cr / clip",
      monthlyCredits: videoFinal,
      sharePct: optimizedCredits > 0 ? (videoFinal / optimizedCredits) * 100 : 0,
    },
    {
      modelName: "Seedream 5.5",
      role: "Ảnh thương mại khóa sản phẩm (3 khung / bộ)",
      unitCredits: "300 cr / ảnh",
      monthlyCredits: imageFinal,
      sharePct: optimizedCredits > 0 ? (imageFinal / optimizedCredits) * 100 : 0,
    },
    {
      modelName: "Claude Sonnet 5.5",
      role: `Điều phối workflow & tiền kiểm (${orchestrationRatePct.toFixed(1).replace(".", ",")}% tổng media)`,
      unitCredits: "Lớp điều phối",
      monthlyCredits: optimizedOrchestrationCredits,
      sharePct: optimizedCredits > 0 ? (optimizedOrchestrationCredits / optimizedCredits) * 100 : 0,
    },
    {
      modelName: "Eleven v4",
      role: `Giọng đọc sạch ${params.languagesPerKit} ngôn ngữ (đã tách chỉ dẫn)`,
      unitCredits: "12,8 cr / bản",
      monthlyCredits: speechFinal,
      sharePct: optimizedCredits > 0 ? (speechFinal / optimizedCredits) * 100 : 0,
    },
  ];

  return {
    totalDeliverables,
    naiveCredits,
    optimizedCredits,
    optimizedMediaCredits,
    optimizedOrchestrationCredits,
    orchestrationRatePct,
    savedCreditsVsNaive,
    savingsPctVsNaive,
    naiveCostM,
    optimizedDreamCostM,
    traditionalCostM,
    netSavingsVsTraditionalM,
    roiMultiple,
    modelBreakdown,
  };
}
