'use client';

import { useState } from 'react';
import { AnalysisResult } from '@/types';

interface ResultDisplayProps {
  result: AnalysisResult;
}

/**
 * @param result AI 분석 결과 데이터
 */
export default function ResultDisplay({ result }: ResultDisplayProps) {
  const [showAnswers, setShowAnswers] = useState<boolean[]>(
    new Array(result.similarProblems.length).fill(false)
  );
  const [showBlankAnswers, setShowBlankAnswers] = useState<boolean[]>(
    new Array(result.fillInBlanks.length).fill(false)
  );

  const toggleAnswer = (idx: number) => {
    setShowAnswers((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const toggleBlankAnswer = (idx: number) => {
    setShowBlankAnswers((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="space-y-8 fade-in">
      {/* 주제 및 개념 요약 */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-sky-100">
        <h2 className="text-xl font-bold text-sky-600 mb-4 flex items-center gap-2">
          🎯 분석 결과: {result.topic}
        </h2>
        <div className="bg-sky-50 rounded-2xl p-4 mb-4">
          <h3 className="font-bold text-sky-700 mb-2">📚 관련 개념</h3>
          <div className="flex flex-wrap gap-2">
            {result.concepts.map((concept, i) => (
              <span
                key={i}
                className="bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-sm font-medium border border-sky-200"
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-sky-100">
          <h3 className="font-bold text-sky-700 mb-2">💡 단원 핵심 개념 요약</h3>
          <p className="text-gray-700 leading-relaxed text-sm whitespace-pre-line">
            {result.conceptSummary}
          </p>
        </div>
      </section>

      {/* 유사 문제 */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-sky-100">
        <h2 className="text-xl font-bold text-sky-600 mb-5 flex items-center gap-2">
          ✏️ 유사 문제 ({result.similarProblems.length}문제)
        </h2>
        <div className="space-y-5">
          {result.similarProblems.map((problem, idx) => (
            <div key={idx} className="border border-sky-100 rounded-2xl p-5 bg-sky-50">
              <p className="font-bold text-gray-800 mb-3">
                <span className="text-sky-500 mr-2">Q{idx + 1}.</span>
                {problem.question}
              </p>
              {problem.options && (
                <ul className="space-y-1 mb-4">
                  {problem.options.map((opt, oi) => (
                    <li key={oi} className="text-gray-700 text-sm pl-2">
                      {opt}
                    </li>
                  ))}
                </ul>
              )}
              <button
                onClick={() => toggleAnswer(idx)}
                className="text-sm bg-sky-100 hover:bg-sky-200 text-sky-700 px-4 py-2 rounded-xl font-medium transition-colors"
              >
                {showAnswers[idx] ? '정답 숨기기 🙈' : '정답 보기 👀'}
              </button>
              {showAnswers[idx] && (
                <div className="mt-3 bg-white rounded-xl p-3 border border-sky-200 text-sm">
                  <p className="font-bold text-sky-600 mb-1">정답: {problem.answer}</p>
                  <p className="text-gray-600">{problem.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 빈칸 채우기 */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-sky-100">
        <h2 className="text-xl font-bold text-sky-600 mb-5 flex items-center gap-2">
          🧩 핵심 개념 빈칸 채우기 (10문제)
        </h2>
        <div className="space-y-4">
          {result.fillInBlanks.map((item, idx) => (
            <div key={idx} className="border border-sky-100 rounded-2xl p-4 bg-sky-50">
              <p className="font-medium text-gray-800 mb-2">
                <span className="text-sky-500 font-bold mr-2">{idx + 1}.</span>
                {item.sentence}
              </p>
              <p className="text-sky-400 text-xs mb-2">💭 힌트: {item.hint}</p>
              <button
                onClick={() => toggleBlankAnswer(idx)}
                className="text-sm bg-sky-100 hover:bg-sky-200 text-sky-700 px-4 py-2 rounded-xl font-medium transition-colors"
              >
                {showBlankAnswers[idx] ? '정답 숨기기 🙈' : '정답 확인 ✅'}
              </button>
              {showBlankAnswers[idx] && (
                <div className="mt-2 bg-white rounded-xl px-4 py-2 border border-sky-200">
                  <span className="text-sky-600 font-bold text-sm">정답: {item.answer}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
