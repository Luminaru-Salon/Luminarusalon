export function PricingSection() {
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
            価格・価値について
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto"></div>
        </div>

        <div className="space-y-8">
          {/* 初回セッション */}
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-12 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#c9a961] mb-8 text-center tracking-wider" style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', fontFamily: "'Cormorant Garamond', serif" }}>
              初回セッション
            </h3>
            
            <div className="text-center mb-8">
              <p className="text-[#8b7355] mb-2" style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)', fontWeight: 300, letterSpacing: '0.05em' }}>
                ¥165,000
              </p>
              <p className="text-[#8b7355]" style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>（税込）</p>
            </div>

            <div className="space-y-2 mt-8">
              <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
                ※教材費、鑑定書作成込み
              </p>
              <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
                ※オンラインでのセッションです。
              </p>
            </div>
          </div>

          {/* 顧問料 */}
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-12 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#c9a961] mb-8 text-center tracking-wider" style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', fontFamily: "'Cormorant Garamond', serif" }}>
              顧問料（月額）
            </h3>
            
            <div className="text-center mb-8">
              <p className="text-[#8b7355] mb-2" style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)', fontWeight: 300, letterSpacing: '0.05em' }}>
                ¥330,000
              </p>
              <p className="text-[#8b7355]" style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>（税込）</p>
            </div>

            <div className="space-y-2 mt-8">
              <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
                ※教材、ご縁ご紹介、オリジナルアロマセット込みとなっております。
              </p>
            </div>
          </div>

          {/* 価値の説明 */}
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-12 shadow-sm border border-[#d4c5a9]/20 mt-12">
            <div className="space-y-6 text-center">
              <p className="text-[#8b7355] leading-relaxed mb-6" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                かの有名なスティーブ・ジョブズ、徳川家康にも"特別な"能力を持ったメンターがいました。
              </p>

              <div className="w-16 h-px bg-[#c9a961]/30 mx-auto my-10"></div>

              <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                時代を変える寵児のもとには、必ず特別なメンターが存在しています。
              </p>

              <div className="w-16 h-px bg-[#c9a961]/30 mx-auto my-10"></div>

              <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2.5, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                このメンタリングは、単なるサービスの提供ではありません。あなたの人生における最も重要な局面で、精神的な支柱として寄り添い、天命を全うするための道を照らす特別な関係性です。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}