import React from 'react';
import type { Framework, Currency } from '../../types';
import { FRAMEWORKS } from '../../constants';
import { Section } from '../shared';

interface ProjectConfigProps {
  framework: Framework;
  setFramework: (framework: Framework) => void;
  isDarkMode: boolean;
  hourlyRate: number;
  setHourlyRate: (rate: number) => void;
  currency: Currency;
  setShowCurrencyModal: (show: boolean) => void;
}

export const ProjectConfig: React.FC<ProjectConfigProps> = ({
  framework,
  setFramework,
  isDarkMode,
  hourlyRate,
  setHourlyRate,
  currency,
  setShowCurrencyModal,
}) => {
  const themeClasses = {
    label: isDarkMode
      ? "block text-sm font-medium text-gray-300 mb-1 w-full"
      : "block text-sm font-medium text-gray-700 mb-1 w-full",
    select: isDarkMode
      ? "mt-1 block w-full pl-4 pr-10 py-2 text-base bg-gray-700 border-2 border-gray-600 rounded-lg shadow-sm hover:border-[#FCA311] focus:outline-none focus:ring-2 focus:ring-[#FCA311] focus:border-[#FCA311] transition-all duration-200 cursor-pointer font-medium text-white"
      : "mt-1 block w-full pl-4 pr-10 py-2 text-base bg-white border-2 border-gray-300 rounded-lg shadow-sm hover:border-[#FCA311] focus:outline-none focus:ring-2 focus:ring-[#FCA311] focus:border-[#FCA311] transition-all duration-200 cursor-pointer font-medium text-[#14213D]",
  };

  return (
    <Section title="Project Configuration" isDarkMode={isDarkMode}>
      <div className="mb-4">
        <label htmlFor="framework-select" className={themeClasses.label}>
          Development Framework
        </label>
        <select
          id="framework-select"
          value={framework}
          onChange={(e) => setFramework(e.target.value as Framework)}
          className={themeClasses.select}
        >
          {FRAMEWORKS.map((fw) => (
            <option key={fw.name} value={fw.name}>
              {fw.name}
            </option>
          ))}
        </select>
        <p className={`mt-2 text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
          {FRAMEWORKS.find(fw => fw.name === framework)?.description}
        </p>
      </div>

      <div className="mb-4">
        <label htmlFor="hourly-rate" className={themeClasses.label}>
          Hourly Rate ({currency.name})
          <button
            onClick={() => setShowCurrencyModal(true)}
            className="cursor-pointer float-right text-xs text-gray-500 hover:text-gray-700 transition-colors"
          >
            Change
          </button>
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
            {currency.symbol}
          </span>
          <input
            id="hourly-rate"
            type="number"
            min="1"
            max="1000"
            step="1"
            value={hourlyRate}
            onChange={(e) => setHourlyRate(parseFloat(e.target.value) || 0)}
            className={`pl-8 ${themeClasses.select}`}
            placeholder="75"
          />
        </div>
        <p className={`text-xs mt-1 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
          Range: <span className="font-bold">1 - {currency.symbol}1,000</span> per hour
        </p>
      </div>
    </Section>
  );
};