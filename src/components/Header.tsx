export default function Header() {
  return (
    <header className="w-full py-6 px-8 flex items-center justify-between z-50 relative">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center font-bold text-xl">
          T
        </div>
        <span className="font-semibold text-text-primary text-lg tracking-wide">TechHealth AI</span>
      </div>
      <nav className="hidden md:flex gap-8 text-[15px] text-text-secondary font-medium">
        <a href="#" className="hover:text-text-primary transition-colors">Products</a>
        <a href="#" className="hover:text-text-primary transition-colors">Solutions</a>
        <a href="#" className="hover:text-text-primary transition-colors">Pricing</a>
        <a href="#" className="hover:text-text-primary transition-colors">Resources</a>
      </nav>
      <div className="flex gap-4">
        <button className="text-text-primary font-medium text-[15px] px-4 py-2 hover:bg-white/5 rounded-lg transition-colors">Sign In</button>
        <button className="bg-text-primary text-app-bg font-medium text-[15px] px-5 py-2 rounded-lg hover:bg-white/90 transition-colors">Get Started</button>
      </div>
    </header>
  );
}
