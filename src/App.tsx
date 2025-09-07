import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Github, Heart, Settings } from 'lucide-react';
import CodeEditor from './components/CodeEditor';
import StoryOutput from './components/StoryOutput';
import LanguageSelector from './components/LanguageSelector';
import ExampleSelector from './components/ExampleSelector';
import ApiKeyModal from './components/ApiKeyModal';
import { generateStory } from './utils/storyGenerator';
import { createAIService, AIProvider } from './services/aiService';
import { useClipboard } from './hooks/useClipboard';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [story, setStory] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string>('');
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  
  const [apiKey, setApiKey] = useLocalStorage<string>('ai-api-key', '');
  const [aiProvider, setAiProvider] = useLocalStorage<AIProvider>('ai-provider', 'openai');
  const { copied: codeCopied, copy: copyCode } = useClipboard();
  const { copied: storyCopied, copy: copyStory } = useClipboard();

  // Debounce function to prevent too many API calls
  const debounce = useCallback((func: Function, delay: number) => {
    let timeoutId: NodeJS.Timeout;
    return (...args: any[]) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func.apply(null, args), delay);
    };
  }, []);

  const generateCodeStory = useCallback(async () => {
    if (!code.trim()) {
      setStory('');
      setError('');
      setIsGenerating(false);
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      if (apiKey) {
        // Use AI service for intelligent story generation
        const aiService = createAIService(apiKey, aiProvider);
        const generatedStory = await aiService.generateStory(code, language);
        setStory(generatedStory);
      } else {
        // Fallback to pattern-based story generation
        await new Promise(resolve => setTimeout(resolve, 500)); // Small delay for UX
        const generatedStory = generateStory(code, language);
        setStory(generatedStory);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate story';
      setError(errorMessage);
      setStory('');
    } finally {
      setIsGenerating(false);
    }
  }, [code, language, apiKey, aiProvider]);

  // Debounced version of generateCodeStory
  const debouncedGenerateStory = useCallback(
    debounce(generateCodeStory, 1000), // 1 second delay
    [generateCodeStory]
  );

  useEffect(() => {
    debouncedGenerateStory();
  }, [code, language, debouncedGenerateStory]);

  const handleExampleSelect = (exampleCode: string, exampleLanguage: string) => {
    setLanguage(exampleLanguage);
    setCode(exampleCode);
  };

  const handleApiKeySave = (newApiKey: string, provider: AIProvider) => {
    setApiKey(newApiKey);
    setAiProvider(provider);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles size={20} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Code-to-Story
                </h1>
                <p className="text-sm text-gray-600">Multi-AI powered explanations</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSelector 
                selectedLanguage={language} 
                onLanguageChange={setLanguage} 
              />
              <button
                onClick={() => setShowApiKeyModal(true)}
                className="p-2 text-gray-600 hover:text-gray-800 transition-colors rounded-lg hover:bg-gray-100"
                title="AI Settings"
              >
                <Settings size={20} />
              </button>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-600 hover:text-gray-800 transition-colors rounded-lg hover:bg-gray-100"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Description */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Learn Programming Through <span className="text-blue-600">AI Stories</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Transform any code into engaging stories using multiple AI providers. 
            Choose from OpenAI, Anthropic, Google Gemini, or Groq for the best experience.
          </p>
        </div>

        {/* Examples */}
        <ExampleSelector onSelectExample={handleExampleSelect} />

        {/* Code and Story Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[700px]">
          {/* Code Editor Panel */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                Your Code
              </h3>
              <div className="text-sm text-gray-500">
                {code.split('\n').length} lines
              </div>
            </div>
            <div className="flex-1 min-h-[650px]">
              <CodeEditor
                value={code}
                onChange={setCode}
                language={language}
                onCopy={() => copyCode(code)}
                copied={codeCopied}
              />
            </div>
          </div>

          {/* Story Output Panel */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                AI-Generated Story
              </h3>
              <div className="text-sm text-gray-500">
                {story ? `${story.split(' ').length} words` : apiKey ? `${aiProvider.toUpperCase()} Ready` : 'Setup Required'}
              </div>
            </div>
            <div className="flex-1 min-h-[650px]">
              <StoryOutput
                story={story}
                onCopy={() => copyStory(story)}
                copied={storyCopied}
                isGenerating={isGenerating}
                error={error}
                onSetupApiKey={() => setShowApiKeyModal(true)}
                hasApiKey={!!apiKey}
                aiProvider={aiProvider}
              />
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">🤖 Multi-AI Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
            <div>
              <strong className="text-blue-600">OpenAI:</strong> Most reliable and popular choice
            </div>
            <div>
              <strong className="text-orange-600">Anthropic:</strong> Fast Claude 3 responses
            </div>
            <div>
              <strong className="text-green-600">Gemini:</strong> Google's AI with free tier
            </div>
            <div>
              <strong className="text-purple-600">Groq:</strong> Ultra-fast Llama 3 inference
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white/80 backdrop-blur-sm mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600 flex items-center justify-center gap-2">
              Made with <Heart size={16} className="text-red-500" /> for the programming community
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Powered by multiple AI providers for the best code explanations
            </p>
          </div>
        </div>
      </footer>

      {/* API Key Modal */}
      <ApiKeyModal
        isOpen={showApiKeyModal}
        onClose={() => setShowApiKeyModal(false)}
        onSave={handleApiKeySave}
        currentApiKey={apiKey}
        currentProvider={aiProvider}
      />
    </div>
  );
}

export default App;