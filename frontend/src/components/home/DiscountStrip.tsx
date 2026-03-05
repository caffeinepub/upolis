import { Tag } from 'lucide-react';

export default function DiscountStrip() {
  return (
    <div className="border-b border-border/40 bg-accent py-3">
      <div className="container mx-auto px-4">
        <p className="flex items-center justify-center gap-2 text-center text-sm font-medium text-accent-foreground">
          <Tag className="h-4 w-4" />
          New Season Sale: Up to 20% off selected items
        </p>
      </div>
    </div>
  );
}
