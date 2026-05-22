import { useState } from 'react';
import type { FAQ } from '../types';
import { cn } from '../utils/cn';

interface Props {
  items: FAQ[];
}

export default function FAQAccordion({ items }: Props) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={item.id} className="bg-white rounded-xl border border-gray-border/50 overflow-hidden transition-all duration-300 hover:border-gray-border/80">
          <button
            onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors hover:bg-light-bg/50"
          >
            <span className="font-medium text-dark text-sm pr-4">{item.question}</span>
            <div className={cn(
              'w-8 h-8 rounded-full bg-light-bg flex items-center justify-center shrink-0 transition-all duration-300',
              openIndex === i && 'bg-primary/10'
            )}>
              <svg
                className={cn(
                  'w-4 h-4 text-primary transition-transform duration-300',
                  openIndex === i && 'rotate-45'
                )}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </button>
          <div
            className={cn(
              'overflow-hidden transition-all duration-300 ease-in-out',
              openIndex === i ? 'max-h-96' : 'max-h-0'
            )}
          >
            <div className="px-6 pb-5 text-gray-text text-sm leading-relaxed border-t border-gray-border/30 pt-4">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
