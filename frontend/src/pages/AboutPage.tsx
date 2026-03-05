import { useSEO } from '../lib/seo';

export default function AboutPage() {
  useSEO('About Us | Upolis', 'Learn about Upolis - premium menswear crafted for the modern man.');

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold tracking-tight">About Upolis</h1>

        <div className="space-y-6 text-muted-foreground">
          <p className="text-lg leading-relaxed">
            Upolis was born from a simple belief: modern men deserve clothing that combines timeless style with
            contemporary design. We create premium menswear that speaks to the confident, style-conscious individual who
            values quality and authenticity.
          </p>

          <h2 className="mt-12 text-2xl font-bold text-foreground">Our Mission</h2>
          <p className="leading-relaxed">
            We're committed to crafting exceptional pieces that elevate your everyday wardrobe. Each item is carefully
            designed with attention to detail, using premium materials and modern fits that work for your lifestyle.
          </p>

          <h2 className="mt-12 text-2xl font-bold text-foreground">Our Values</h2>
          <ul className="list-inside list-disc space-y-2 leading-relaxed">
            <li>
              <strong className="text-foreground">Quality First:</strong> We never compromise on materials or
              craftsmanship
            </li>
            <li>
              <strong className="text-foreground">Timeless Design:</strong> Classic styles with contemporary updates
            </li>
            <li>
              <strong className="text-foreground">Authentic Style:</strong> Real clothing for real life
            </li>
            <li>
              <strong className="text-foreground">Customer Focus:</strong> Your satisfaction is our priority
            </li>
          </ul>

          <h2 className="mt-12 text-2xl font-bold text-foreground">The Upolis Difference</h2>
          <p className="leading-relaxed">
            From our carefully curated collections to our commitment to customer service, everything we do is designed
            to make your shopping experience exceptional. We believe that great style shouldn't be complicated - it
            should be effortless, confident, and uniquely yours.
          </p>
        </div>
      </div>
    </div>
  );
}
