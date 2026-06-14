import { AdSlot } from '@/components/AdSlot';

export function AdSlotBlock() {
  return (
    <div className="my-8 flex justify-center" data-testid="ad-slot-block">
      <AdSlot size="leaderboard" />
    </div>
  );
}
