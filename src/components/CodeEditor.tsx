import React from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  onCopy: () => void;
  copied: boolean;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  language,
  onCopy,
  copied
}) => {
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const getLineNumbers = () => {
    const lines = value.split('\n').length;
    return Array.from({ length: lines }, (_, i) => i + 1);
  };

  return (
    <div className="h-full bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="ml-2 text-sm text-gray-400">{language}</span>
        </div>
        <button
          onClick={onCopy}
          className="flex items-center gap-1 px-2 py-1 text-xs text-gray-400 hover:text-white transition-colors rounded hover:bg-gray-700"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="flex h-full">
        <div className="flex flex-col bg-gray-800 text-gray-400 text-sm p-2 border-r border-gray-700 min-w-[3rem] text-right select-none">
          {getLineNumbers().map(num => (
            <div key={num} className="leading-6 px-1">
              {num}
            </div>
          ))}
        </div>
        <div className="flex-1 relative">
          <textarea
            value={value}
            onChange={handleTextareaChange}
            className="w-full h-full p-4 bg-transparent text-white font-mono text-sm resize-none outline-none leading-6"
            placeholder="Type your code here..."
            spellCheck={false}
            style={{ 
              fontFamily: "'Fira Code', 'Consolas', 'Monaco', 'Courier New', monospace",
              tabSize: 2
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;