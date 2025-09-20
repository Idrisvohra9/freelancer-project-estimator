export interface Feature {
  key: string;
  label: string;
  baseHours: number;
  defaultChecked?: boolean;
}

// Fullscreen API types
export interface FullscreenDocument extends Document {
  webkitExitFullscreen?: () => Promise<void>;
  msExitFullscreen?: () => Promise<void>;
  mozCancelFullScreen?: () => Promise<void>;
}

export interface FullscreenDocumentElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void>;
  msRequestFullscreen?: () => Promise<void>;
  mozRequestFullScreen?: () => Promise<void>;
}

export type Framework = 
  | "Next.js" 
  | "React" 
  | "Vanilla" 
  | "Laravel" 
  | "WordPress/Elementor";

export type Currency = {
  name: string;
  symbol: string;
  rate: number;
};

export interface FrameworkDetails {
  name: Framework;
  complexity: number;
  baseMultiplier: number;
  description: string;
  resources: {
    documentation: string;
    tutorials: string;
    community: string;
  };
}

export type FeatureKey = string;

export interface Estimates {
  simple: number;
  threePoint: {
    optimistic: number;
    mostLikely: number;
    pessimistic: number;
  };
  pert: {
    estimate: number;
    stdDev: number;
  };
}

export interface MethodologyEstimate {
  name: string;
  description: string;
  multiplier: number;
  hours: number;
  cost: number;
}