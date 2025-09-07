interface AIResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

interface AnthropicResponse {
  content: {
    text: string;
  }[];
}

interface GeminiResponse {
  candidates: {
    content: {
      parts: {
        text: string;
      }[];
    };
  }[];
}

interface GroqResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

export type AIProvider = 'openai' | 'anthropic' | 'gemini' | 'groq';

export class AIService {
  private apiKey: string;
  private provider: AIProvider;

  constructor(apiKey: string, provider: AIProvider = 'openai') {
    this.apiKey = apiKey;
    this.provider = provider;
  }

  async generateStory(code: string, language: string): Promise<string> {
    if (!code.trim()) {
      return '';
    }

    const prompt = this.createPrompt(code, language);

    try {
      switch (this.provider) {
        case 'openai':
          return await this.generateWithOpenAI(prompt);
        case 'anthropic':
          return await this.generateWithAnthropic(prompt);
        case 'gemini':
          return await this.generateWithGemini(prompt);
        case 'groq':
          return await this.generateWithGroq(prompt);
        default:
          throw new Error('Unsupported AI provider');
      }
    } catch (error) {
      console.error(`${this.provider} API Error:`, error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error(`Failed to generate story with ${this.provider}. Please try again.`);
    }
  }

  private async generateWithOpenAI(prompt: string): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a creative programming educator who explains code through engaging stories. Keep responses under 400 words and make them beginner-friendly with emojis.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 600,
          temperature: 0.7,
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 401) {
          throw new Error('Invalid OpenAI API key. Please check your credentials.');
        } else if (response.status === 429) {
          throw new Error('OpenAI rate limit exceeded. Please try again in a moment or switch to another provider.');
        } else if (response.status === 402) {
          throw new Error('OpenAI quota exceeded. Please check your billing or try another provider.');
        } else {
          throw new Error(`OpenAI API error (${response.status}): ${errorData.error?.message || response.statusText}`);
        }
      }

      const data: AIResponse = await response.json();
      return data.choices[0]?.message?.content || 'Unable to generate story with OpenAI.';
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('OpenAI request timed out. Please try again.');
      }
      throw error;
    }
  }

  private async generateWithAnthropic(prompt: string): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': this.apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-haiku-20240307',
          max_tokens: 600,
          messages: [
            {
              role: 'user',
              content: `You are a creative programming educator who explains code through engaging stories. Keep responses under 400 words with emojis. ${prompt}`
            }
          ]
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 401) {
          throw new Error('Invalid Anthropic API key. Please check your credentials.');
        } else if (response.status === 429) {
          throw new Error('Anthropic rate limit exceeded. Please try again in a moment.');
        } else {
          throw new Error(`Anthropic API error (${response.status}): ${errorData.error?.message || response.statusText}`);
        }
      }

      const data: AnthropicResponse = await response.json();
      return data.content[0]?.text || 'Unable to generate story with Anthropic.';
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Anthropic request timed out. Please try again.');
      }
      throw error;
    }
  }

  private async generateWithGemini(prompt: string): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are a creative programming educator who explains code through engaging stories. Keep responses under 400 words with emojis and make them beginner-friendly.\n\n${prompt}`
            }]
          }],
          generationConfig: {
            maxOutputTokens: 600,
            temperature: 0.7,
            topP: 0.8,
            topK: 40
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            }
          ]
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 400) {
          if (errorData.error?.message?.includes('API_KEY_INVALID')) {
            throw new Error('Invalid Gemini API key. Please check your credentials.');
          } else {
            throw new Error(`Gemini API error: ${errorData.error?.message || 'Invalid request format'}`);
          }
        } else if (response.status === 429) {
          throw new Error('Gemini rate limit exceeded. Please try again in a moment.');
        } else if (response.status === 403) {
          throw new Error('Gemini API access denied. Please check your API key permissions.');
        } else {
          throw new Error(`Gemini API error (${response.status}): ${errorData.error?.message || response.statusText}`);
        }
      }

      const data: GeminiResponse = await response.json();
      
      if (!data.candidates || data.candidates.length === 0) {
        throw new Error('Gemini returned no response. The content may have been filtered.');
      }

      const content = data.candidates[0]?.content?.parts[0]?.text;
      if (!content) {
        throw new Error('Gemini response was empty or filtered.');
      }

      return content;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Gemini request timed out. Please try again.');
      }
      throw error;
    }
  }

  private async generateWithGroq(prompt: string): Promise<string> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'llama3-8b-8192',
          messages: [
            {
              role: 'system',
              content: 'You are a creative programming educator who explains code through engaging stories. Keep responses under 400 words and make them beginner-friendly with emojis.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 600,
          temperature: 0.7,
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 401) {
          throw new Error('Invalid Groq API key. Please check your credentials.');
        } else if (response.status === 429) {
          throw new Error('Groq rate limit exceeded. Please try again in a moment.');
        } else {
          throw new Error(`Groq API error (${response.status}): ${errorData.error?.message || response.statusText}`);
        }
      }

      const data: GroqResponse = await response.json();
      return data.choices[0]?.message?.content || 'Unable to generate story with Groq.';
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Groq request timed out. Please try again.');
      }
      throw error;
    }
  }

  private createPrompt(code: string, language: string): string {
    return `Please explain this ${language} code by turning it into a brief, engaging story (under 350 words) that helps beginners understand programming concepts.

Code to explain:
\`\`\`${language}
${code}
\`\`\`

Requirements:
- Use simple storytelling with analogies and metaphors
- Explain what each part does in plain English
- Use emojis for visual appeal and engagement
- Structure with clear sections or paragraphs
- Focus on the logic and flow of the code
- Make it educational but fun to read
- Help beginners understand programming concepts

Create a concise, engaging narrative that makes this code easy to understand for someone learning programming.`;
  }
}

export const createAIService = (apiKey: string, provider: AIProvider = 'openai') => 
  new AIService(apiKey, provider);