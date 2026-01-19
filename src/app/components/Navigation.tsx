import logoImage from 'figma:asset/b11f63796d2dda4c0d9db7046fbc03356cf84a6d.png';

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f5f1e8]/95 backdrop-blur-sm border-b border-[#d4c5a9]/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={logoImage} alt="Luminaru Salon" className="h-20 w-auto" />
          </div>
          <div className="flex items-center gap-6">
            <ul className="hidden md:flex items-center gap-8 text-[#8b7355] text-sm tracking-wider">
              <li className="hover:text-[#c9a961] transition-colors cursor-pointer">HOME</li>
              <li className="hover:text-[#c9a961] transition-colors cursor-pointer">CONCEPT</li>
              <li className="hover:text-[#c9a961] transition-colors cursor-pointer">MENU</li>
              <li className="hover:text-[#c9a961] transition-colors cursor-pointer">ACCESS</li>
              <li className="hover:text-[#c9a961] transition-colors cursor-pointer">CONTACT</li>
            </ul>
            {/* 会員ログインボタン */}
            <a 
              href="/login" 
              className="hidden md:block px-6 py-2 border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-white transition-all duration-300 text-sm tracking-wider"
              style={{ letterSpacing: '0.2em' }}
            >
              MEMBER LOGIN
            </a>
          </div>
          <button className="md:hidden text-[#8b7355]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}