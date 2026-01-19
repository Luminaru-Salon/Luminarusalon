import logoImage from 'figma:asset/b11f63796d2dda4c0d9db7046fbc03356cf84a6d.png';

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-[#e8ded0] border-t border-[#d4c5a9]/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-8 mb-12">
          <div className="flex items-center gap-2">
            <img src={logoImage} alt="Luminaru Salon" className="h-32 w-auto" />
          </div>
          <p className="text-[#8b7355] text-sm leading-relaxed text-center" style={{ lineHeight: 1.8 }}>
            完全紹介制のプライベートサロン<br />
            次の時代を創るあなたへ
          </p>
        </div>

        <div className="text-center">
          <p className="text-[#8b7355] text-sm tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            © 2026 Luminaru salon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}