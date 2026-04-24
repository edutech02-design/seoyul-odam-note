'use client';

const COUNTS = [1, 3, 5, 10];

interface ProblemCountSelectorProps {
  count: number;
  onChange: (count: number) => void;
}

/**
 * @param count 현재 선택된 문제 개수
 * @param onChange 개수 변경 핸들러
 */
export default function ProblemCountSelector({ count, onChange }: ProblemCountSelectorProps) {
  return (
    <div className="flex items-center gap-3 justify-center flex-wrap">
      <span className="text-sky-700 font-bold">유사 문제 개수:</span>
      {COUNTS.map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={`
            w-12 h-12 rounded-full font-bold text-base transition-all duration-200 shadow-sm
            ${count === n
              ? 'bg-sky-500 text-white scale-110 shadow-md shadow-sky-200'
              : 'bg-white text-sky-600 border-2 border-sky-200 hover:border-sky-400'
            }
          `}
        >
          {n}
        </button>
      ))}
      <span className="text-sky-400 text-sm">문제</span>
    </div>
  );
}
