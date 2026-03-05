import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function OrderConfirmation() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-16">
      <Card className="mx-auto max-w-md">
        <CardContent className="pt-12 text-center">
          <CheckCircle className="mx-auto mb-6 h-16 w-16 text-green-500" />
          <h1 className="mb-2 text-2xl font-bold">Order Confirmed!</h1>
          <p className="mb-8 text-muted-foreground">
            Thank you for your order. This was a demo transaction - no actual payment was processed.
          </p>
          <div className="flex flex-col gap-3">
            <Button onClick={() => navigate({ to: '/shop' })}>Continue Shopping</Button>
            <Button variant="outline" onClick={() => navigate({ to: '/' })}>
              Back to Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
