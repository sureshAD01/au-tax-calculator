import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import TaxCalculator from "@/components/TaxCalculator";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col w-full relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[120px] pointer-events-none"></div>
        <div className="absolute top-[20%] right-[-5%] w-[40%] h-[40%] rounded-full bg-orange-400/5 blur-[100px] pointer-events-none"></div>
        
        <Hero />
        
        <div id="bento-section">
          <BentoGrid />
        </div>
        
        <div id="calculator-section" className="relative">
          <div className="absolute top-[-20%] left-[20%] w-[60%] h-[100%] rounded-full bg-accent/5 blur-[150px] pointer-events-none"></div>
          <TaxCalculator />
        </div>
      </main>
      <Footer />
    </>
  );
}
