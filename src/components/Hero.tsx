export default function Hero() {
  return (
    <section className="w-full pt-20 pb-16 px-4 flex flex-col items-center text-center relative z-10">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[13px] text-text-primary mb-8 font-medium">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
        Next-gen AI diagnostics now available
      </div>
      <h1 className="text-[56px] leading-[1.1] font-bold text-text-primary mb-6 max-w-4xl tracking-tight">
        Accelerating Medical Workflows <br className="hidden md:block"/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">with Precision AI</span>
      </h1>
      <p className="text-[18px] text-text-secondary max-w-2xl mb-10 leading-relaxed">
        Empower your radiology team with advanced AI tools that analyze scans faster, reduce wait times, and improve patient outcomes without compromising accuracy.
      </p>
      <div className="flex gap-4">
        <button className="bg-accent hover:bg-orange-600 text-white font-medium text-[16px] px-8 py-3 rounded-xl shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5">
          Start Free Trial
        </button>
        <button className="bg-card-main hover:bg-card-secondary border border-white/10 text-text-primary font-medium text-[16px] px-8 py-3 rounded-xl transition-all">
          Book a Demo
        </button>
      </div>
    </section>
  );
}
