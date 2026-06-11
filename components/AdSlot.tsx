'use client';

interface AdSlotProps {
  size?: 'leaderboard' | 'rectangle';
  className?: string;
}

export function AdSlot({ size = 'rectangle', className = '' }: AdSlotProps) {
  const isLeaderboard = size === 'leaderboard';

  return (
    <div
      className={`flex items-center justify-center bg-gray-50 dark:bg-gray-900 border border-dashed border-gray-200 dark:border-gray-700 rounded-lg text-center select-none ${
        isLeaderboard ? 'w-full h-[90px]' : 'w-[300px] h-[250px]'
      } ${className}`}
    >
      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] font-medium uppercase tracking-widest text-gray-300 dark:text-gray-600">
          Advertisement
        </span>
        {/* Replace with actual AdSense script tag */}
        {/* <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" data-ad-slot="XXXXXXXXXX" data-ad-format="auto" data-full-width-responsive="true" /> */}
        <span className="text-xs text-gray-300 dark:text-gray-600">
          {isLeaderboard ? '728 × 90' : '300 × 250'}
        </span>
      </div>
    </div>
  );
}
