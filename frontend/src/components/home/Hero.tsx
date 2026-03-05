import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative h-[600px] overflow-hidden bg-black md:h-[700px]">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: 'url(/assets/generated/upolis-hero-banner.dim_1920x800.png)' }}
      />
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-6xl font-black tracking-tighter text-white md:text-8xl">
              UPOLIS
            </h1>
            <p className="text-2xl font-light text-white/90 md:text-3xl">
              Crafted for the Modern Man
            </p>
            <p className="text-lg text-white/70">
              Discover premium menswear that combines timeless style with contemporary design.
            </p>
            <Button
              size="lg"
              onClick={() => navigate({ to: '/shop' })}
              className="group mt-4 bg-white text-black hover:bg-white/90"
            >
              Shop Now
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
