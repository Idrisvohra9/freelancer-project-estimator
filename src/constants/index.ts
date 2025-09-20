import type { FrameworkDetails, Feature } from '../types';

export const FRAMEWORKS: FrameworkDetails[] = [
  {
    name: "Next.js",
    complexity: 1.1,
    baseMultiplier: 1.1,
    description: "React framework for production-grade applications with server-side rendering and static site generation.",
    resources: {
      documentation: "https://nextjs.org/docs",
      tutorials: "https://nextjs.org/learn",
      community: "https://github.com/vercel/next.js/discussions"
    }
  },
  {
    name: "React",
    complexity: 1,
    baseMultiplier: 1,
    description: "A JavaScript library for building user interfaces with component-based architecture.",
    resources: {
      documentation: "https://react.dev",
      tutorials: "https://react.dev/learn",
      community: "https://react.dev/community"
    }
  },
  {
    name: "Vanilla",
    complexity: 0.6,
    baseMultiplier: 0.8,
    description: "Traditional web development using HTML, CSS, and JavaScript without frameworks.",
    resources: {
      documentation: "https://developer.mozilla.org/en-US/docs/Web",
      tutorials: "https://www.w3schools.com/html/",
      community: "https://stackoverflow.com/questions/tagged/javascript"
    }
  },
  {
    name: "Laravel",
    complexity: 1.3,
    baseMultiplier: 1.2,
    description: "PHP framework for web artisans with elegant syntax and robust features.",
    resources: {
      documentation: "https://laravel.com/docs",
      tutorials: "https://laracasts.com",
      community: "https://laravel.io"
    }
  },
  {
    name: "WordPress/Elementor",
    complexity: 0.7,
    baseMultiplier: 0.9,
    description: "CMS with Elementor page builder for rapid website development without coding.",
    resources: {
      documentation: "https://elementor.com/help/",
      tutorials: "https://elementor.com/academy/",
      community: "https://wordpress.org/support/forum/elementor"
    }
  }
];

export const FEATURES: Feature[] = [
  { key: "apiIntegration", label: "API Integration", baseHours: 12 },
  { key: "uiDesign", label: "UI Design", baseHours: 6, defaultChecked: true },
  { key: "auth", label: "Authentication", baseHours: 8 },
  { key: "deploymentPipeline", label: "Deployment Pipeline", baseHours: 6 },
  { key: "testing", label: "Automated Testing", baseHours: 6 },
  { key: "realtime", label: "Realtime Features", baseHours: 10 },
  { key: "3dModels", label: "3D Models & Interactions", baseHours: 12, defaultChecked: true },
  { key: "smoothAnimations", label: "Smooth Animations", baseHours: 7, defaultChecked: true },
  { key: "customAnimations", label: "Custom Animations", baseHours: 10, defaultChecked: false },
  { key: "databaseIntegrations", label: "Database Integration", baseHours: 18 },
  { key: "paymentGateway", label: "Payment Gateway", baseHours: 4 },
  { key: "adminPanel", label: "Admin Panel", baseHours: 14 },
  { key: "analytics", label: "Analytics & Reporting", baseHours: 8 },
  { key: "offlineSupport", label: "Offline Support", baseHours: 10 },
  { key: "brandIdentity", label: "Brand Identity", baseHours: 12 },
  { key: "customAssets", label: "Custom Assets", baseHours: 10 },
  { key: "seo", label: "SEO Optimization", baseHours: 6, defaultChecked: true },
  { key: "performance", label: "Performance Optimization", baseHours: 7, defaultChecked: true },
  { key: "deployment", label: "Deployment", baseHours: 6, defaultChecked: true },
  { key: "afterDeploymentAssist", label: "After Deployment", baseHours: 10, defaultChecked: true },
];

export const COMPLEXITY_LEVELS = [
  { label: "Low", value: 0.8 },
  { label: "Medium", value: 1 },
  { label: "High", value: 1.3 },
];

export const METHODOLOGIES = [
  {
    name: "Waterfall",
    description: "Traditional sequential development.",
    multiplier: 1,
  },
  {
    name: "Agile (Scrum)",
    description: "Iterative, with time for planning/retros.",
    multiplier: 1.15,
  },
  {
    name: "Kanban",
    description: "Continuous flow, less meetings.",
    multiplier: 0.95,
  },
  {
    name: "XP (Extreme Programming)",
    description: "Frequent releases, pair programming.",
    multiplier: 1.2,
  },
];

export const EXCHANGE_RATES = {
  USD: 1,
  INR: 85,
  JPY: 147.12,
};

export const CURRENCIES = [
  { name: "USD", symbol: "$", rate: EXCHANGE_RATES.USD },
  { name: "INR", symbol: "₹", rate: EXCHANGE_RATES.INR },
  { name: "JPY", symbol: "¥", rate: EXCHANGE_RATES.JPY },
];