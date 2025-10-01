import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import StatsCounter from '@/components/StatsCounter';
import GoogleMap from '@/components/GoogleMap';
import Testimonials from '@/components/Testimonials';

export default function Home() {
  return (
    <div className="min-h-screen bg-dark-gradient">
      <Header />
      <main>
        <Hero />
        <Services />
        <StatsCounter />
        <Testimonials />
        <GoogleMap />
      </main>
      <Footer />
    </div>
  );
}