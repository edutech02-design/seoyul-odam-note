'use client';

import { Subject } from '@/types';

const SUBJECTS: { value: Subject; emoji: string }[] = [
  { value: '국어', emoji: '📖' },
  { value: '영어', emoji: '🔤' },
  { value: '수학', emoji: '📐' },
  { value: '과학', emoji: '🔬' },
  { value: '역사', emoji: '🏛️' },
];

interface SubjectSelectorProps {
  selected: Subject | null;
  onChange: (subject: Subject) => void;
}

/**
 * @param selected 현재 선택된 과목
 * @param onChange 과목 변경 핸들러
 */
export default function SubjectSelector({ selected, onChange }: SubjectSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {SUBJECTS.map(({ value, emoji }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={`
            px-6 py-3 rounded-2xl font-bold text-base transition-all duration-200 shadow-sm
            ${selected === value
              ? 'bg-sky-500 text-white scale-105 shadow-md shadow-sky-200'
              : 'bg-white text-sky-600 border-2 border-sky-200 hover:border-sky-400 hover:bg-sky-50'
            }
          `}
        >
          {emoji} {value}
        </button>
      ))}
    </div>
  );
}
