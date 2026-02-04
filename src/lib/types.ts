export type ItemType = "theme" | "initiative" | "epic" | "story";

export type Priority = "must-have" | "should-have" | "could-have" | "wont-have";

export type TimeHorizon = "now" | "next" | "later";

export type KanoCategory = "basic" | "performance" | "delighter";

export interface RoadmapItem {
  id: string;
  type: ItemType;
  title: string;
  description: string;
  priority: Priority;
  timeHorizon: TimeHorizon;
  kanoCategory?: KanoCategory;
  riceScore?: {
    reach: number;
    impact: number;
    confidence: number;
    effort: number;
    score: number;
  };
  children: RoadmapItem[];
}

export interface Roadmap {
  vision: string;
  northStarMetric: string;
  summary: string;
  themes: RoadmapItem[];
}

export interface GenerateRoadmapRequest {
  transcript: string;
}

export interface GenerateRoadmapResponse {
  roadmap: Roadmap;
}

export interface ApiError {
  error: string;
  details?: string;
}
