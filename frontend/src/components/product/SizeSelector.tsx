import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import SizeGuideModal from './SizeGuideModal';

interface SizeSelectorProps {
  sizes: string[];
  selectedSize: string;
  onSizeSelect: (size: string) => void;
}

export default function SizeSelector({ sizes, selectedSize, onSizeSelect }: SizeSelectorProps) {
  const [guideOpen, setGuideOpen] = useState(false);

  return (
    <>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-base font-semibold">Select Size</Label>
          <Button variant="link" size="sm" className="h-auto p-0" onClick={() => setGuideOpen(true)}>
            Size Guide
          </Button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {sizes.map((size) => (
            <Button
              key={size}
              variant={selectedSize === size ? 'default' : 'outline'}
              onClick={() => onSizeSelect(size)}
              className="h-12"
            >
              {size}
            </Button>
          ))}
        </div>
        {!selectedSize && (
          <p className="text-sm text-muted-foreground">Please select a size before adding to cart</p>
        )}
      </div>
      <SizeGuideModal open={guideOpen} onOpenChange={setGuideOpen} />
    </>
  );
}
