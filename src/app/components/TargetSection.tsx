export function TargetSection() {
  return (
    <section className="py-32 px-6 bg-white/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            className="text-[#c9a961] mb-8"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
              fontWeight: 300,
              letterSpacing: '0.1em'
            }}
          >
            このような方へ
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto"></div>
        </div>

        <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-12 shadow-sm border border-[#d4c5a9]/20">
          <div className="space-y-6">
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              ✦ すでに多くの成功を収められてきた方
            </p>
            
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              ✦ 次の時代を創りたいと望む方
            </p>
            
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              ✦ 世界中の王族、著名人、経営者、教授
            </p>
            
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              ✦ 伝統芸能継承者、僧侶など、特別な使命を持つ方
            </p>
            
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              ✦ 時代を変える寵児を目指す方
            </p>
            
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              ✦ 現実を変える力だけでなく、精神性を高めたい方
            </p>
            
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              ✦ 愛と調和に満たされた人生を実現したい方
            </p>
            
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              ✦ 神性との繋がりを強めたい方
            </p>

            <div className="w-16 h-px bg-[#c9a961]/30 mx-auto my-10"></div>

            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2.5, fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
              本サービスは完全紹介制です。特別な使命を持ち、次の世界を創造していく選ばれた方のみにご提供しております。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}