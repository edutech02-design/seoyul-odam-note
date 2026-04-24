'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Image from 'next/image';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  preview: string | null;
}

/**
 * @param onImageSelect 이미지 선택 시 호출되는 콜백
 * @param preview 미리보기 URL
 */
export default function ImageUploader({ onImageSelect, preview }: ImageUploaderProps) {
  const [isDragActive, setIsDragActive] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onImageSelect(acceptedFiles[0]);
      }
    },
    [onImageSelect]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    multiple: false,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    onDropAccepted: () => setIsDragActive(false),
  });

  return (
    <div
      {...getRootProps()}
      className={`
        relative border-3 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-200
        ${isDragActive
          ? 'border-sky-500 bg-sky-100'
          : preview
          ? 'border-sky-300 bg-sky-50'
          : 'border-sky-300 bg-white hover:bg-sky-50 hover:border-sky-400'
        }
      `}
    >
      <input {...getInputProps()} />
      {preview ? (
        <div className="flex flex-col items-center gap-3">
          <div className="relative w-full max-w-md h-64 rounded-2xl overflow-hidden shadow-md">
            <Image src={preview} alt="업로드된 문제" fill className="object-contain" />
          </div>
          <p className="text-sky-500 text-sm font-medium">클릭하거나 드래그해서 이미지 교체</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="text-6xl">📷</div>
          <p className="text-sky-700 font-bold text-lg">문제 사진을 올려주세요</p>
          <p className="text-sky-400 text-sm">클릭하거나 드래그&드롭 (PNG, JPG, JPEG)</p>
        </div>
      )}
    </div>
  );
}
