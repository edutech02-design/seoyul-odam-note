'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import ResultDisplay from '@/components/ResultDisplay';
import CloudBackground from '@/components/CloudBackground';
import { Subject, AnalysisResult } from '@/types';

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = useCallback((file: File) => {
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  }, []);

  const handleGenerate = async () => {
    if (!subject) { setError('과목을 선택해주세요.'); return; }
    if (!imageFile) { setError('문제 사진을 업로드해주세요.'); return; }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('subject', subject);
      formData.append('count', String(count));

      const res = await fetch('/api/analyze', { method: 'POST', body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? '오류가 발생했습니다.');
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubject(null);
    setImageFile(null);
    setImagePreview(null);
    setResult(null);
    setError(null);
    setCount(5);
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #bae6fd 0%, #e0f2fe 40%, #f0f9ff 100%)' }}>
      <CloudBackground />

      <div className="max-w-2xl mx-auto px-4 py-8 relative z-10">
        {/* 헤더 */}
        <header className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative w-64 h-80 drop-shadow-xl cloud-float">
              <Image
                src="/character.png"
                alt="서율이 캐릭터"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          <h1 className="text-3xl font-black text-sky-700 mb-1 drop-shadow-sm">
            서율이의 오답노트
          </h1>
          <p className="text-sky-500 text-sm font-medium">
            문제 사진을 올리면 AI가 유사 문제를 만들어줘요! ✨
          </p>
        </header>

        {/* 입력 카드 */}
        {!result && (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-md border border-sky-100 space-y-6">
            {/* 과목 선택 */}
            <div>
              <h2 className="text-base font-bold text-sky-700 mb-3 flex items-center gap-1">
                <span>1️⃣</span> 과목 선택
              </h2>
              <SubjectSelector selected={subject} onChange={setSubject} />
            </div>

            {/* 이미지 업로드 */}
            <div>
              <h2 className="text-base font-bold text-sky-700 mb-3 flex items-center gap-1">
                <span>2️⃣</span> 문제 사진 업로드
              </h2>
              <ImageUploader onImageSelect={handleImageSelect} preview={imagePreview} />
            </div>

            {/* 문제 개수 선택 */}
            <div>
              <h2 className="text-base font-bold text-sky-700 mb-3 flex items-center gap-1">
                <span>3️⃣</span> 유사 문제 개수
              </h2>
              <ProblemCountSelector count={count} onChange={setCount} />
            </div>

            {/* 에러 메시지 */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3 text-red-600 text-sm text-center">
                ⚠️ {error}
              </div>
            )}

            {/* 생성 버튼 */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`
                w-full py-4 rounded-2xl font-black text-lg transition-all duration-200 shadow-md
                ${loading
                  ? 'bg-sky-200 text-sky-400 cursor-not-allowed'
                  : 'bg-sky-500 text-white hover:bg-sky-600 active:scale-95 shadow-sky-200'
                }
              `}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  AI가 문제를 생성하는 중...
                </span>
              ) : (
                '✨ 문제 생성하기'
              )}
            </button>
          </div>
        )}

        {/* 결과 */}
        {result && (
          <div className="space-y-4">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-sky-600 font-bold hover:text-sky-800 transition-colors"
            >
              ← 다시 문제 올리기
            </button>
            <ResultDisplay result={result} />
          </div>
        )}

        {/* 푸터 */}
        <footer className="text-center mt-10">
          <div className="flex justify-center gap-2 mb-2 text-2xl">
            <span>☁️</span>
            <span>⭐</span>
            <span>☁️</span>
          </div>
          <p className="text-sky-400 text-xs">서율이의 오답노트 · Powered by GPT-4o</p>
        </footer>
      </div>
    </div>
  );
}
