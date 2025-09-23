'use client';

import React from 'react';
import { Source } from '@/types';
import { ExternalLink } from 'lucide-react';

interface SourceLinksProps {
  sources: Source[];
}

const SourceLinks: React.FC<SourceLinksProps> = ({ sources }) => {
  if (!sources || sources.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
        Sources:
      </div>
      <div className="space-y-1">
        {sources.map((source, index) => (
          <a
            key={source.id || index}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition-colors"
          >
            <ExternalLink className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{source.title || source.url}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default SourceLinks;

