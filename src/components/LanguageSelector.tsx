import React from 'react';
import { ChevronDown } from 'lucide-react';

interface LanguageSelectorProps {
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
}

const languages = [
  { value: 'javascript', label: 'JavaScript', color: 'bg-yellow-500' },
  { value: 'python', label: 'Python', color: 'bg-blue-500' },
  { value: 'java', label: 'Java', color: 'bg-red-500' },
  { value: 'cpp', label: 'C++', color: 'bg-purple-500' },
  { value: 'typescript', label: 'TypeScript', color: 'bg-blue-600' },
  { value: 'go', label: 'Go', color: 'bg-cyan-500' }
];

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  selectedLanguage,
  onLanguageChange
}) => {
  const selectedLang = languages.find(lang => lang.value === selectedLanguage);

  return (
    <div className="relative">
      <select
        value={selectedLanguage}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
      >
        {languages.map(lang => (
          <option key={lang.value} value={lang.value}>
            {lang.label}
          </option>
        ))}
      </select>
      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
        <ChevronDown size={16} className="text-gray-500" />
      </div>
      {selectedLang && (
        <div className={`absolute -left-1 top-1/2 transform -translate-y-1/2 w-1 h-6 ${selectedLang.color} rounded-full`}></div>
      )}
    </div>
  );
};

export default LanguageSelector;