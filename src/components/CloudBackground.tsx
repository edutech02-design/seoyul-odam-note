'use client';

export default function CloudBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* 큰 구름들 */}
      <div className="absolute top-8 left-10 cloud-float opacity-70">
        <CloudSvg size={120} />
      </div>
      <div className="absolute top-20 right-16 cloud-float-slow opacity-60" style={{ animationDelay: '1s' }}>
        <CloudSvg size={90} />
      </div>
      <div className="absolute top-48 left-1/3 cloud-float opacity-50" style={{ animationDelay: '2s' }}>
        <CloudSvg size={70} />
      </div>
      <div className="absolute bottom-32 right-10 cloud-float-slow opacity-60" style={{ animationDelay: '0.5s' }}>
        <CloudSvg size={100} />
      </div>
      <div className="absolute bottom-16 left-8 cloud-float opacity-50" style={{ animationDelay: '1.5s' }}>
        <CloudSvg size={80} />
      </div>
      <div className="absolute top-1/2 right-4 cloud-float-slow opacity-40" style={{ animationDelay: '3s' }}>
        <CloudSvg size={60} />
      </div>
    </div>
  );
}

function CloudSvg({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="50" rx="55" ry="22" fill="white" fillOpacity="0.9" />
      <ellipse cx="40" cy="40" rx="30" ry="24" fill="white" fillOpacity="0.9" />
      <ellipse cx="75" cy="36" rx="26" ry="22" fill="white" fillOpacity="0.9" />
      <ellipse cx="55" cy="32" rx="22" ry="20" fill="white" fillOpacity="0.9" />
    </svg>
  );
}
