
import React, { useState } from 'react';
import type { ChatMessage } from '../types';
import { CopyIcon, CheckIcon } from './icons/Icons';

const CodeBlock: React.FC<{ language: string; content: string }> = ({ language, content }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 rounded-lg my-4 overflow-hidden border border-gray-700">
      <div className="flex justify-between items-center px-4 py-2 bg-gray-700 text-gray-300 text-sm">
        <span>{language}</span>
        <button onClick={handleCopy} className="flex items-center gap-1 text-xs hover:text-white transition">
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? 'تم النسخ!' : 'نسخ'}
        </button>
      </div>
      <pre className="p-4 text-white whitespace-pre-wrap text-sm leading-relaxed">
        <code>{content.trim()}</code>
      </pre>
    </div>
  );
};

const parseContent = (content: string) => {
  const parts = content.split(/(```[\w_]+\n[\s\S]*?\n```)/g);
  return parts.map((part, index) => {
    const match = part.match(/```([\w_]+)\n([\s\S]*?)\n```/);
    if (match) {
      const language = match[1];
      const code = match[2];
      return <CodeBlock key={index} language={language} content={code} />;
    }
    // Render text parts with line breaks
    return part.split('\n').map((line, i) => <p key={`${index}-${i}`}>{line}</p>);
  });
};

export const Message: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`p-4 rounded-lg max-w-2xl w-full ${isUser ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-200'}`}>
        <div className="prose prose-invert prose-p:my-1 prose-headings:my-2 prose-ul:my-2 prose-li:my-1 text-white">
          {parseContent(message.content)}
        </div>
      </div>
    </div>
  );
};
