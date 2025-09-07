import React from 'react';
import { Copy, Check, BookOpen, AlertCircle, Key } from 'lucide-react';
import { AIProvider } from '../services/aiService';

interface StoryOutputProps {
  story: string;
  onCopy: () => void;
  copied: boolean;
  isGenerating: boolean;
  error?: string;
  onSetupApiKey: () => void;
  hasApiKey: boolean;
  aiProvider?: AIProvider;
}

const providerColors = {
  openai: 'bg-green-100 text-green-700',
  anthropic: 'bg-orange-100 text-orange-700',
  gemini: 'bg-blue-100 text-blue-700',
  groq: 'bg-purple-100 text-purple-700'
};

const providerNames = {
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  gemini: 'Gemini',
  groq: 'Groq'
};

const StoryOutput: React.FC<StoryOutputProps> = ({
  story,
  onCopy,
  copied,
  isGenerating,
  error,
  onSetupApiKey,
  hasApiKey,
  aiProvider = 'openai'
}) => {
  const renderContent = () => {
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-32 text-center p-4">
          <AlertCircle size={32} className="text-red-400 mb-2" />
          <p className="text-red-600 font-medium mb-2">Story Generation Failed</p>
          <p className="text-sm text-red-500 mb-4">{error}</p>
          <button
            onClick={onSetupApiKey}
            className="flex items-center gap-2 px-3 py-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm"
          >
            <Key size={14} />
            Update Settings
          </button>
        </div>
      );
    }

    if (isGenerating) {
      return (
        <div className="flex items-center justify-center h-32">
          <div className="flex items-center gap-2 text-gray-500">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <span>{hasApiKey ? `${providerNames[aiProvider]} is crafting your story...` : 'Generating story...'}</span>
          </div>
        </div>
      );
    }

    if (story) {
      return (
        <div className="prose prose-blue max-w-none">
          {story.split('\n').map((paragraph, index) => (
            paragraph.trim() && (
              <p key={index} className="text-gray-700 leading-relaxed mb-4 last:mb-0">
                {paragraph}
              </p>
            )
          ))}
        </div>
      );
    }

    if (!hasApiKey) {
      return (
        <div className="flex flex-col items-center justify-center h-32 text-center">
          <Key size={32} className="text-blue-400 mb-2" />
          <p className="text-gray-600 font-medium mb-2">Multi-AI Story Generation</p>
          <p className="text-sm text-gray-500 mb-4">Choose from OpenAI, Anthropic, Gemini, or Groq for intelligent code stories</p>
          <button
            onClick={onSetupApiKey}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Key size={16} />
            Setup AI Provider
          </button>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-32 text-center">
        <BookOpen size={32} className="text-gray-300 mb-2" />
        <p className="text-gray-500">Start typing code to generate your AI story</p>
        <p className="text-sm text-gray-400 mt-1">Powered by {providerNames[aiProvider]}</p>
      </div>
    );
  };

  return (
    <div className="h-full bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <BookOpen size={18} className="text-blue-600" />
          <span className="font-medium text-gray-800">AI-Generated Story</span>
          {hasApiKey && (
            <span className={`px-2 py-0.5 text-xs rounded-full ${providerColors[aiProvider]}`}>
              {providerNames[aiProvider]}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasApiKey && (
            <button
              onClick={onSetupApiKey}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors rounded"
              title="Update AI Settings"
            >
              <Key size={14} />
            </button>
          )}
          <button
            onClick={onCopy}
            disabled={!story || isGenerating}
            className="flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-800 transition-colors rounded hover:bg-white/50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
      <div className="p-4 h-full overflow-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default StoryOutput;