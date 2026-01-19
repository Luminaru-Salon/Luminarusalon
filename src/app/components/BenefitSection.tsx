export function BenefitSection() {
  return (
    <section className="py-32 px-6 bg-white/30">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-16">
          <h2 
            className="text-[#c9a961] mb-8"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.5rem, 4vw, 3rem)',
              fontWeight: 300,
              letterSpacing: '0.1em',
              lineHeight: 1.5
            }}
          >
            あなたの使命を全うするための特別なメンタリング
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto"></div>
        </div>

        <div className="space-y-12">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-10 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#8b7355] mb-6 tracking-wider" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)' }}>
              自己実現と精神性の向上
            </h3>
            <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              真の成功とは、外的な成果だけではなく、内面の充実と精神性の向上にあります。あなたの人間力を高め、愛と調和に満ちた人生を実現します。
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-10 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#8b7355] mb-6 tracking-wider" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)' }}>
              天命への確信と迷いの払拭
            </h3>
            <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              暗中模索の中で感じる不安や孤独を乗り越え、ご自身の天命を明確に見出し、確信を持って進むことができます。
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-10 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#8b7355] mb-6 tracking-wider" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)' }}>
              神性との繋がりの強化
            </h3>
            <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              日々己と向き合い、高めていく中で、ご自身の内なる神性との繋がりを強め、本来の答えを自ら見出す力を養います。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}