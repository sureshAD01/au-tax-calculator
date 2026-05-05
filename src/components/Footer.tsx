export default function Footer() {
  return (
    <footer className="w-full py-12 px-8 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded bg-accent text-white flex items-center justify-center font-bold text-xs">
            T
          </div>
          <span className="font-medium text-text-primary">TechHealth AI</span>
        </div>
        <p className="text-text-secondary text-[14px]">© 2026 TechHealth AI Inc. All rights reserved.</p>
        <div className="flex gap-6 text-[14px] text-text-secondary">
          <a href="#" className="hover:text-text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
