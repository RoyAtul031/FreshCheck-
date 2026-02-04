export enum FreshnessLevel {
  FRESH = 'Fresh',
  OKAY = 'Okay',
  AVOID = 'Avoid',
  UNKNOWN = 'Unknown'
}

export interface FoodAnalysis {
  foodName: string;
  freshnessLevel: FreshnessLevel;
  confidenceScore: number; // 0-100
  visualIndicators: string[];
  reasoning: string;
  storageTips: string;
  nutritionalHighlights: string[];
  estimatedShelfLife: string;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  result: FoodAnalysis | null;
  imagePreviewUrl: string | null;
}