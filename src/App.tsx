import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import {
  FiDownload,
  FiMoon,
  FiSun,
  FiMaximize,
  FiMinimize,
} from "react-icons/fi";
import { CiCalculator2 } from "react-icons/ci";
import "./App.css";
import {
  COMPLEXITY_LEVELS,
  CURRENCIES,
  FEATURES,
  FRAMEWORKS,
  METHODOLOGIES,
} from "./constants";
import type {
  Currency,
  Framework,
  FullscreenDocument,
  FullscreenDocumentElement,
} from "./types";
import { ProjectConfig } from "./components/calculator";
import { Modal, Section } from "./components/shared";
import { GrGithub } from "react-icons/gr";
// Understanding the building blocks of our estimator
// These types and constants define what languages we support and what features we can estimate

type FeatureKey = (typeof FEATURES)[number]["key"];

const defaultComplexity = FEATURES.reduce(
  (acc, f) => ({ ...acc, [f.key]: 1 }),
  {} as Record<FeatureKey, number>
);

const defaultFeatures = FEATURES.reduce(
  (acc, f) => ({ ...acc, [f.key]: f.defaultChecked ?? false }),
  {} as Record<FeatureKey, boolean>
);

interface Estimates {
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

interface MethodologyEstimate {
  name: string;
  description: string;
  multiplier: number;
  hours: number;
  cost: number;
}

// The main calculator interface where users configure their projects
// Includes the split-pane layout with controls on left, results on right
interface CalculatorPageProps {
  framework: Framework;
  setFramework: (framework: Framework) => void;
  features: Record<FeatureKey, boolean>;
  complexity: Record<FeatureKey, number>;
  estimates: Estimates;
  handleExport: () => void;
  handleFeatureToggle: (featureKey: FeatureKey) => void;
  handleComplexityChange: (featureKey: FeatureKey, value: string) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
  isDragging: boolean;
  paneWidth: number;
  handleMouseDown: (e: React.MouseEvent) => void;
  methodologyEstimates: MethodologyEstimate[];
  baseHours: number;
  isDarkMode: boolean;
  toggleTheme: () => void;
  hourlyRate: number;
  setHourlyRate: (rate: number) => void;

  costRange: {
    min: number;
    max: number;
    average: number;
  };
  currency: Currency;
  setShowCurrencyModal: (visible: boolean) => void;
}

const CalculatorPage: React.FC<CalculatorPageProps> = ({
  framework,
  setFramework,
  features,
  complexity,
  handleExport,
  handleFeatureToggle,
  handleComplexityChange,
  containerRef,
  isDragging,
  paneWidth,
  handleMouseDown,
  methodologyEstimates,
  baseHours,
  isDarkMode,
  toggleTheme,
  hourlyRate,
  setHourlyRate,
  costRange,

  currency,
  setShowCurrencyModal,
}) => {
  // Smart theme styling that adapts to light/dark mode preferences
  // Memoized to avoid regenerating CSS classes on every render
  const themeClasses = useMemo(
    () => ({
      // Main container classes
      container: isDarkMode
        ? "bg-gray-900 text-white min-h-screen font-sans flex flex-col"
        : "bg-white text-black min-h-screen font-sans flex flex-col",
      // Header classes
      header: isDarkMode
        ? "bg-gray-800 text-white p-4 flex justify-between items-center shadow-black shadow-md relative z-10"
        : "bg-[#14213D] text-white p-4 flex justify-between items-center shadow-black shadow-md relative z-10",
      // Left pane classes
      leftPane: isDarkMode
        ? "p-6 overflow-y-auto bg-gray-800 border-r border-gray-700 md:w-1/3 max-h-screen"
        : "p-6 overflow-y-auto bg-gray-50 border-r border-[#E5E5E5] md:w-1/3 max-h-screen",
      // Right pane classes
      rightPane: isDarkMode
        ? "flex-1 p-6 overflow-y-auto bg-gray-900 max-h-screen"
        : "flex-1 p-6 overflow-y-auto max-h-screen",
      // Input classes
      select: isDarkMode
        ? "mt-1 block w-full pl-4 pr-10 py-2 text-base bg-gray-700 border-2 border-gray-600 rounded-lg shadow-sm hover:border-[#FCA311] focus:outline-none focus:ring-2 focus:ring-[#FCA311] focus:border-[#FCA311] transition-all duration-200 cursor-pointer font-medium text-white"
        : "mt-1 block w-full pl-4 pr-10 py-2 text-base bg-white border-2 border-gray-300 rounded-lg shadow-sm hover:border-[#FCA311] focus:outline-none focus:ring-2 focus:ring-[#FCA311] focus:border-[#FCA311] transition-all duration-200 cursor-pointer font-medium text-[#14213D]",
      // Label classes
      label: isDarkMode
        ? "block text-sm font-medium text-gray-300 mb-1 w-full"
        : "block text-sm font-medium text-gray-700 mb-1 w-full",
      // Feature label classes
      featureLabel: isDarkMode ? "text-gray-300" : "text-gray-700",
      // Complexity label classes
      complexityLabel: isDarkMode
        ? "text-base text-white"
        : "text-base text-black",
      // Estimate card classes
      estimateCard: isDarkMode
        ? "bg-gray-800 p-4 rounded-lg border border-gray-700"
        : "bg-gray-50 p-4 rounded-lg border border-[#E5E5E5]",
      // Estimate card title classes
      estimateTitle: isDarkMode
        ? "font-bold text-white mb-2"
        : "font-bold text-[#14213D] mb-2",
      // Estimate card description classes
      estimateDescription: isDarkMode
        ? "text-xs text-gray-400 mb-2"
        : "text-xs text-gray-500 mb-2",
      // Base hours badge classes
      baseHoursBadge: isDarkMode
        ? "text-xs font-mono px-2 py-1 rounded bg-gray-700 text-gray-300"
        : "text-xs font-mono px-2 py-1 rounded bg-[#E5E5E5] text-[#14213D]",
      // Pseudocode container classes
      pseudocodeContainer: isDarkMode
        ? "rounded-lg p-4 overflow-x-auto text-sm font-mono max-h-[400px] overflow-y-scroll bg-gray-800 mb-10"
        : "rounded-lg p-4 overflow-x-auto text-sm font-mono max-h-[400px] overflow-y-scroll bg-[#F8F8F8] border border-[#E5E5E5] mb-10",
      // Divider classes
      divider: isDarkMode
        ? "hidden md:block w-2 bg-gray-700 hover:bg-[#FCA311] cursor-col-resize transition-colors"
        : "hidden md:block w-2 bg-[#E5E5E5] hover:bg-[#FCA311] cursor-col-resize transition-colors",
      // Footer classes
      footer: isDarkMode
        ? "bg-gray-800 text-white text-center py-3 text-sm"
        : "bg-[#14213D] text-white text-center py-3 text-sm",
    }),
    [isDarkMode]
  );

  return (
    <div
      className={themeClasses.container}
      style={{ fontFamily: "Poppins, Outfit" }}
    >
      <header className={themeClasses.header}>
        <div className="flex items-center space-x-3">
          <CiCalculator2
            className="h-8 w-8 text-[#FCA311]"
            aria-label="Project Estimator Logo"
          />
          <h1 className="text-2xl font-bold">Freelancer's Project Estimator</h1>
        </div>
        <div className="flex items-center space-x-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="bg-transparent cursor-pointer border border-white text-white font-bold py-2 px-4 rounded-md hover:bg-white hover:text-[#14213D] transition-colors flex items-center"
            aria-label={
              isDarkMode ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {isDarkMode ? (
              <FiMoon className="h-5 w-5" />
            ) : (
              <FiSun className="h-5 w-5" />
            )}
          </button>
          <button
            onClick={handleExport}
            aria-label="Export project estimate as JSON"
            className="bg-[#FCA311] cursor-pointer text-[#14213D] font-bold py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors flex items-center"
          >
            <FiDownload className="h-5 w-5 mr-2" />
            Export JSON
          </button>
          
          <a
            href="https://github.com/Idrisvohra9/freelancer-project-estimator"
            target="_blank"
            aria-label="Export project estimate as JSON"
            className="border border-[#FCA311] cursor-pointer text-[#FCA311] font-bold py-2 px-4 rounded-md hover:bg-opacity-90 transition-colors flex items-center"
          >
            <GrGithub className="h-5 w-5 mr-2" />
            Contribute
          </a>
          <button
            onClick={async () => {
              try {
                if (!document.fullscreenElement) {
                  if (document.documentElement.requestFullscreen) {
                    await document.documentElement.requestFullscreen();
                  } else if (
                    (document.documentElement as FullscreenDocumentElement)
                      .webkitRequestFullscreen
                  ) {
                    await (
                      document.documentElement as FullscreenDocumentElement
                    ).webkitRequestFullscreen!();
                  } else if (
                    (document.documentElement as FullscreenDocumentElement)
                      .msRequestFullscreen
                  ) {
                    await (
                      document.documentElement as FullscreenDocumentElement
                    ).msRequestFullscreen!();
                  }
                } else {
                  if (document.exitFullscreen) {
                    await document.exitFullscreen();
                  } else if (
                    (document as FullscreenDocument).webkitExitFullscreen
                  ) {
                    await (document as FullscreenDocument)
                      .webkitExitFullscreen!();
                  } else if (
                    (document as FullscreenDocument).msExitFullscreen
                  ) {
                    await (document as FullscreenDocument).msExitFullscreen!();
                  }
                }
              } catch (error) {
                console.error("Error toggling fullscreen:", error);
              }
            }}
            className="bg-transparent cursor-pointer border border-white text-white font-bold py-2 px-4 rounded-md hover:bg-white hover:text-[#14213D] transition-colors flex items-center"
            aria-label={
              document.fullscreenElement
                ? "Exit full screen"
                : "Enter full screen"
            }
          >
            {document.fullscreenElement ? (
              <FiMinimize className="h-5 w-5" />
            ) : (
              <FiMaximize className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main
        ref={containerRef}
        className="flex flex-col md:flex-row flex-1"
        style={{ cursor: isDragging ? "col-resize" : "default" }}
      >
        {/* Left Pane: Controls */}
        <div
          className={themeClasses.leftPane}
          style={{ width: `clamp(300px, ${paneWidth}%, calc(100% - 400px))` }}
        >
          <ProjectConfig
            framework={framework}
            setFramework={setFramework}
            isDarkMode={isDarkMode}
            hourlyRate={hourlyRate}
            setHourlyRate={setHourlyRate}
            currency={currency}
            setShowCurrencyModal={setShowCurrencyModal}
          />

          <Section
            title="Feature Selection"
            isDarkMode={isDarkMode}
            collapsible
          >
            <fieldset className="mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {FEATURES.map((feature) => (
                  <label
                    key={feature.key}
                    className="flex items-center cursor-pointer justify-between w-full py-2"
                  >
                    <span className={themeClasses.featureLabel}>
                      {feature.label}
                    </span>
                    <div className="relative">
                      <input
                        id={feature.key}
                        type="checkbox"
                        className="sr-only"
                        checked={features[feature.key]}
                        onChange={() => handleFeatureToggle(feature.key)}
                      />
                      <div
                        className={`block w-14 h-8 rounded-full transition ${
                          features[feature.key]
                            ? "bg-[#FCA311]"
                            : isDarkMode
                            ? "bg-gray-600"
                            : "bg-[#E5E5E5]"
                        }`}
                      ></div>
                      <div
                        className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${
                          features[feature.key] ? "transform translate-x-6" : ""
                        }`}
                      ></div>
                    </div>
                  </label>
                ))}
              </div>
            </fieldset>
          </Section>

          <Section
            title="Feature Complexity"
            isDarkMode={isDarkMode}
            collapsible
            className="mb-14"
          >
            <div className="flex flex-col gap-3">
              {FEATURES.filter((f) => features[f.key]).map((feature) => (
                <div key={feature.key}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={themeClasses.complexityLabel}>
                      {feature.label}
                    </span>
                    <span
                      className="px-2 text-xs rounded-full font-bold"
                      style={{
                        background: isDarkMode ? "#374151" : "#E5E5E5",
                        color: isDarkMode ? "#F3F4F6" : "#14213D",
                      }}
                    >
                      {COMPLEXITY_LEVELS.find(
                        (lvl) =>
                          Math.abs(lvl.value - complexity[feature.key]) < 0.001
                      )?.label || `x${complexity[feature.key].toFixed(2)}`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.8}
                    max={1.3}
                    step={0.01}
                    value={complexity[feature.key]}
                    onChange={(e) =>
                      handleComplexityChange(feature.key, e.target.value)
                    }
                    className="w-full accent-[#FCA311] slider-thumb"
                  />
                  <div className="flex justify-between text-xs mt-1">
                    <span style={{ color: isDarkMode ? "#9CA3AF" : "#888" }}>
                      Low
                    </span>
                    <span style={{ color: isDarkMode ? "#9CA3AF" : "#888" }}>
                      High
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Draggable Divider - visible on medium screens and up */}
        <div className={themeClasses.divider} onMouseDown={handleMouseDown} />

        {/* Right Pane: Output */}
        <div className={themeClasses.rightPane}>
          <Section title="Time & Cost Estimates" isDarkMode={isDarkMode}>
            {/* Cost Summary Banner */}
            <div
              className={`mb-6 p-4 rounded-lg border-2 ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-gray-50 border-[#E5E5E5]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4
                    className={`font-semibold ${
                      isDarkMode ? "text-white" : "text-[#14213D]"
                    }`}
                  >
                    Project Cost Range
                  </h4>
                  <p
                    className={`text-sm ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Based on {currency.symbol}
                    {hourlyRate}/hour rate
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-2xl font-bold ${
                      isDarkMode ? "text-white" : "text-[#14213D]"
                    }`}
                  >
                    {currency.symbol}
                    {costRange.min.toLocaleString(
                      currency.name === "INR" ? "en-IN" : "en-US"
                    )}{" "}
                    - {currency.symbol}
                    {costRange.max.toLocaleString(
                      currency.name === "INR" ? "en-IN" : "en-US"
                    )}
                  </p>
                  <p
                    className={`text-sm ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Average: {currency.symbol}
                    {costRange.average.toLocaleString(
                      currency.name === "INR" ? "en-IN" : "en-US"
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {methodologyEstimates.map((m) => (
                <div key={m.name} className={themeClasses.estimateCard}>
                  <h3 className={themeClasses.estimateTitle}>{m.name}</h3>
                  <p className={themeClasses.estimateDescription}>
                    {m.description}
                  </p>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-2xl font-light">
                        {m.hours} <span className="text-sm">hours</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#FCA311]">
                        {currency.symbol}
                        {m.cost.toLocaleString(
                          currency.name === "INR" ? "en-IN" : "en-US"
                        )}
                      </p>
                      <p
                        className={`text-xs ${
                          isDarkMode ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        {currency.symbol}
                        {hourlyRate}/hr
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className={themeClasses.baseHoursBadge}>
                Base: {baseHours.toFixed(1)} hrs
              </span>
              <span
                className={`text-xs font-mono px-2 py-1 rounded ${
                  isDarkMode
                    ? "bg-gray-700 text-[#FCA311]"
                    : "bg-[#E5E5E5] text-[#14213D]"
                }`}
              >
                Base Cost: {currency.symbol}
                {(
                  baseHours *
                  hourlyRate *
                  (currency.name === "USD" ? 1 : currency.rate)
                ).toLocaleString(currency.name === "INR" ? "en-IN" : "en-US")}
              </span>
            </div>
          </Section>

          <Section
            title="Framework Resources"
            isDarkMode={isDarkMode}
            collapsible
          >
            {(() => {
              const currentFramework = FRAMEWORKS.find(
                (fw) => fw.name === framework
              );
              if (!currentFramework) return null;

              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                  <a
                    href={currentFramework.resources.documentation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-lg border transition-all ${
                      isDarkMode
                        ? "bg-gray-800 border-gray-700 hover:border-[#FCA311]"
                        : "bg-white border-gray-200 hover:border-[#FCA311]"
                    }`}
                  >
                    <h3 className="font-bold mb-2 text-[#FCA311]">
                      Documentation
                    </h3>
                    <p
                      className={`text-sm ${
                        isDarkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      Official documentation and API references
                    </p>
                  </a>

                  <a
                    href={currentFramework.resources.tutorials}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-lg border transition-all${
                      isDarkMode
                        ? "bg-gray-800 border-gray-700 hover:border-[#FCA311]"
                        : "bg-white border-gray-200 hover:border-[#FCA311]"
                    }`}
                  >
                    <h3 className="font-bold mb-2 text-[#FCA311]">Tutorials</h3>
                    <p
                      className={`text-sm ${
                        isDarkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      Step-by-step guides and learning resources
                    </p>
                  </a>

                  <a
                    href={currentFramework.resources.community}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-lg border transition-all${
                      isDarkMode
                        ? "bg-gray-800 border-gray-700 hover:border-[#FCA311]"
                        : "bg-white border-gray-200 hover:border-[#FCA311]"
                    }`}
                  >
                    <h3 className="font-bold mb-2 text-[#FCA311]">Community</h3>
                    <p
                      className={`text-sm ${
                        isDarkMode ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      Forums, discussions, and community support
                    </p>
                  </a>
                </div>
              );
            })()}
          </Section>
        </div>
      </main>
    </div>
  );
};

// The heart of our application - manages all state and orchestrates the user experience

const ProjectEstimatorApp: React.FC = () => {
  const [framework, setFramework] = useState<Framework>("React");
  const [features, setFeatures] = useState(defaultFeatures);
  const [complexity, setComplexity] = useState(defaultComplexity);
  const [estimates, setEstimates] = useState<Estimates>({
    simple: 0,
    threePoint: { optimistic: 0, mostLikely: 0, pessimistic: 0 },
    pert: { estimate: 0, stdDev: 0 },
  });

  // Theme state management
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Hourly rate state for cost calculations
  const [hourlyRate, setHourlyRate] = useState<number>(75); // Default rate: $75/hour

  // Handling the resizable split between input controls and results display
  const [paneWidth, setPaneWidth] = useState(40); // Initial width of left pane in %
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currency, setCurrency] = useState(CURRENCIES[0]); // Default currency

  const [showCurrencyModal, setShowCurrencyModal] = useState(false);
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging && containerRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const newWidth =
          ((e.clientX - containerRect.left) / containerRect.width) * 100;
        if (newWidth > 32 && newWidth < 80) {
          // Set min/max pane width
          setPaneWidth(newWidth);
        }
      }
    },
    [isDragging]
  );

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    if (localStorage.getItem("isDarkMode") === "true") {
      setIsDarkMode(true);
    }
    if (localStorage.getItem("currency")) {
      setCurrency(JSON.parse(localStorage.getItem("currency") || "USD"));
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  // The math behind the magic - calculating time estimates and generating code samples
  // Memoize expensive calculations to avoid unnecessary re-computations
  const calculationData = useMemo(() => {
    const selectedFramework = FRAMEWORKS.find((f) => f.name === framework)!;
    let totalBaseHours = 0;
    const includedFeatures = FEATURES.filter((f) => features[f.key]);

    includedFeatures.forEach((f) => {
      // Adjust hours based on framework complexity and feature complexity
      const frameworkAdjustedHours = f.baseHours * selectedFramework.complexity;
      totalBaseHours += frameworkAdjustedHours * complexity[f.key];
    });

    const baseHours = totalBaseHours * selectedFramework.baseMultiplier;

    // Convert hourly rate to selected currency
    const convertedHourlyRate =
      currency.name === "USD" ? hourlyRate : hourlyRate * currency.rate;

    // Transform raw hours into methodology-specific estimates with real costs
    // Each methodology has different overhead (meetings, documentation, process)
    const methodologyEstimates: MethodologyEstimate[] = METHODOLOGIES.map(
      (m) => ({
        ...m,
        hours: +(baseHours * m.multiplier).toFixed(1),
        cost: +(baseHours * m.multiplier * convertedHourlyRate).toFixed(2),
      })
    );

    // Figure out the cost range to show clients realistic budget expectations
    const costs = methodologyEstimates.map((m) => m.cost);
    const minCost = Math.min(...costs);
    const maxCost = Math.max(...costs);
    const avgCost = costs.reduce((sum, cost) => sum + cost, 0) / costs.length;

    return {
      selectedFramework,
      totalBaseHours,
      includedFeatures,
      baseHours,
      methodologyEstimates,
      costRange: {
        min: +minCost.toFixed(2),
        max: +maxCost.toFixed(2),
        average: +avgCost.toFixed(2),
      },
    };
  }, [
    framework,
    features,
    complexity,
    hourlyRate,
    currency.name,
    currency.rate,
  ]);

  // Memoize estimates calculation
  const calculatedEstimates = useMemo(() => {
    const { methodologyEstimates } = calculationData;

    // Use the average of methodology estimates as the simple estimate
    const avgHours =
      methodologyEstimates.reduce((sum, m) => sum + m.hours, 0) /
      methodologyEstimates.length;

    // Calculate three-point estimates
    const optimistic = avgHours * 0.75;
    const pessimistic = avgHours * 1.5;
    const mostLikely = avgHours;
    const pertEstimate = (optimistic + 4 * mostLikely + pessimistic) / 6;
    const pertStdDev = (pessimistic - optimistic) / 6;

    return {
      simple: avgHours,
      threePoint: { optimistic, mostLikely, pessimistic },
      pert: { estimate: pertEstimate, stdDev: pertStdDev },
    };
  }, [calculationData]);


  // Update state when calculations change
  useEffect(() => {
    setEstimates(calculatedEstimates);
  }, [calculatedEstimates]);

  // Performance-optimized event handlers that prevent unnecessary component re-renders
  // Theme toggle handler to switch between light and dark modes
  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => !prev);
    localStorage.setItem("isDarkMode", (!isDarkMode).toString());
  }, [isDarkMode]);

  const handleFeatureToggle = useCallback((featureKey: FeatureKey) => {
    setFeatures((prev) => ({ ...prev, [featureKey]: !prev[featureKey] }));
  }, []);

  const handleComplexityChange = useCallback(
    (featureKey: FeatureKey, value: string) => {
      setComplexity((prev) => ({ ...prev, [featureKey]: parseFloat(value) }));
    },
    []
  );

  // Handler for hourly rate changes with validation
  const handleHourlyRateChange = useCallback((rate: number) => {
    // Validate rate is positive and reasonable (between $1 and $1000 per hour)
    if (rate >= 1 && rate <= 1000) {
      setHourlyRate(rate);
    }
  }, []);

  const handleExport = useCallback(() => {
    const { baseHours, includedFeatures, methodologyEstimates, costRange } =
      calculationData;

    const exportData = {
      projectName: "Project Estimate",
      settings: {
        hourlyRate,
        features: includedFeatures.map((f) => ({
          key: f.key,
          label: f.label,
          complexity: complexity[f.key],
          baseHours: f.baseHours,
        })),
        baseHours: +baseHours.toFixed(1),
        baseCost: +(baseHours * hourlyRate).toFixed(2),
      },
      estimates: {
        methodologies: methodologyEstimates.map((m) => ({
          name: m.name,
          description: m.description,
          multiplier: m.multiplier,
          estimateHours: m.hours,
          estimateCost: m.cost,
        })),
        baseHours: +baseHours.toFixed(1),
        costRange,
      },

      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `project-estimate-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [calculationData, complexity, hourlyRate]);

  return (
    <>
      <CalculatorPage
        framework={framework}
        setFramework={setFramework}
        features={features}
        complexity={complexity}
        estimates={estimates}
        handleExport={handleExport}
        handleFeatureToggle={handleFeatureToggle}
        handleComplexityChange={handleComplexityChange}
        containerRef={containerRef}
        isDragging={isDragging}
        paneWidth={paneWidth}
        handleMouseDown={handleMouseDown}
        methodologyEstimates={calculationData.methodologyEstimates}
        baseHours={calculationData.baseHours}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        hourlyRate={hourlyRate}
        setHourlyRate={handleHourlyRateChange}
        costRange={calculationData.costRange}
        currency={currency}
        setShowCurrencyModal={setShowCurrencyModal}
      />
      <Modal
        isOpen={showCurrencyModal}
        onClose={() => setShowCurrencyModal(false)}
      >
        <div>
          <h2 className="text-lg font-bold mb-4">Select Currency</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CURRENCIES.map((curr) => (
              <button
                key={curr.name}
                onClick={() => {
                  setCurrency(curr);
                  localStorage.setItem("currency", JSON.stringify(curr));
                }}
                className={`p-3 rounded-lg border-2 cursor-pointer ${
                  curr === currency
                    ? "border-[#FCA311] bg-[#FCA311]/10"
                    : isDarkMode
                    ? "border-gray-600 bg-gray-700 text-white"
                    : "border-gray-300 bg-gray-50 text-black"
                } hover:bg-opacity-80 transition-colors`}
              >
                {curr.name} ({curr.symbol})
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowCurrencyModal(false)}
            className="p-3 rounded-lg border-2 border-gray-300 bg-gray-50 text-black hover:bg-opacity-80 transition-colors w-full mt-6 cursor-pointer"
          >
            Close
          </button>
        </div>
      </Modal>
    </>
  );
};

export default ProjectEstimatorApp;
