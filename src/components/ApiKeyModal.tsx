import React, { useState } from 'react';
import { X, Key, AlertCircle, ExternalLink } from 'lucide-react';
import { AIProvider } from '../services/aiService';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (apiKey: string, provider: AIProvider) => void;
  currentApiKey?: string;
  currentProvider?: AIProvider;
}

const providers = [
  {
    id: 'openai' as AIProvider,
    name: 'OpenAI',
    description: 'GPT-3.5 Turbo - Most popular and reliable',
    keyFormat: 'sk-...',
    getKeyUrl: 'https://platform.openai.com/api-keys',
    color: 'bg-green-100 text-green-800'
  },
  {
    id: 'anthropic' as AIProvider,
    name: 'Anthropic',
    description: 'Claude 3 Haiku - Fast and efficient',
    keyFormat: 'sk-ant-...',
    getKeyUrl: 'https://console.anthropic.com/account/keys',
    color: 'bg-orange-100 text-orange-800'
  },
  {
    id: 'gemini' as AIProvider,
    name: 'Google Gemini',
    description: 'Gemini Pro - Free tier available',
    keyFormat: 'AI...',
    getKeyUrl: 'https://makersuite.google.com/app/apikey',
    color: 'bg-blue-100 text-blue-800'
  },
  {
    id: 'groq' as AIProvider,
    name: 'Groq',
    description: 'Llama 3 - Ultra-fast inference',
    keyFormat: 'gsk_...',
    getKeyUrl: 'https://console.groq.com/keys',
    color: 'bg-purple-100 text-purple-800'
  }
];

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  onClose,
  onSave,
  currentApiKey,
  currentProvider = 'openai'
}) => {
  const [apiKey, setApiKey] = useState(currentApiKey || '');
  const [provider, setProvider] = useState<AIProvider>(currentProvider);
  const [showKey, setShowKey] = useState(false);

  if (!isOpen) return null;

  const selectedProvider = providers.find(p => p.id === provider);

  const handleSave = () => {
    if (apiKey.trim()) {
      onSave(apiKey.trim(), provider);
      onClose();
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Key className="text-blue-600" size={20} />
            <h2 className="text-xl font-bold text-gray-800">AI Provider Setup</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg mb-4">
            <AlertCircle className="text-blue-600 mt-0.5" size={16} />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Choose Your AI Provider</p>
              <p>Select from multiple AI providers for code story generation. Your API key stays secure in your browser.</p>
            </div>
          </div>

          <label className="block text-sm font-medium text-gray-700 mb-3">
            Select AI Provider
          </label>
          <div className="grid grid-cols-1 gap-2 mb-4">
            {providers.map((prov) => (
              <button
                key={prov.id}
                onClick={() => setProvider(prov.id)}
                className={`p-3 border rounded-lg text-left transition-all ${
                  provider === prov.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-800">{prov.name}</div>
                    <div className="text-sm text-gray-600">{prov.description}</div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${prov.color}`}>
                    {prov.keyFormat}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700 mb-2">
            Enter your {selectedProvider?.name} API Key
          </label>
          <div className="relative mb-4">
            <input
              id="apiKey"
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={selectedProvider?.keyFormat}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-20"
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 hover:text-gray-700"
            >
              {showKey ? 'Hide' : 'Show'}
            </button>
          </div>

          {selectedProvider && (
            <a
              href={selectedProvider.getKeyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 transition-colors"
            >
              <ExternalLink size={14} />
              Get your {selectedProvider.name} API key
            </a>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!apiKey.trim()}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;