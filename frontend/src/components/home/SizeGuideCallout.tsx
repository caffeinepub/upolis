import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Ruler } from 'lucide-react';
import SizeGuideModal from '../product/SizeGuideModal';

export default function SizeGuideCallout() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl rounded-lg border border-border bg-card p-8 text-center">
            <Ruler className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-2xl font-bold">Find Your Perfect Fit</h3>
            <p className="mb-6 text-muted-foreground">
              Not sure about sizing? Check our comprehensive size guide for accurate measurements.
            </p>
            <Button variant="outline" onClick={() => setOpen(true)}>
              View Size Guide
            </Button>
          </div>
        </div>
      </section>
      <SizeGuideModal open={open} onOpenChange={setOpen} />
    </>
  );
}
