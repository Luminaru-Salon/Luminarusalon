export function ProblemSection() {
  return (
    <section className="py-32 px-6 bg-[#f5f1e8]">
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
            このサービスが解決する課題
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto"></div>
        </div>

        <div className="space-y-8">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-10 shadow-sm border border-[#d4c5a9]/20">
            <p className="text-[#8b7355] leading-relaxed text-center mb-4" style={{ lineHeight: 2, fontSize: 'clamp(1rem, 2.5vw, 1.1rem)' }}>
              「なぜか満たされない」
            </p>
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
              成功を収めているにも関わらず、心の奥底で感じる満たされなさ。外的な成果だけでは埋められない内面の空虚感に向き合います。
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-10 shadow-sm border border-[#d4c5a9]/20">
            <p className="text-[#8b7355] leading-relaxed text-center mb-4" style={{ lineHeight: 2, fontSize: 'clamp(1rem, 2.5vw, 1.1rem)' }}>
              「どう生きれば幸せになるだろう」
            </p>
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
              モデルケースのない新たな道を歩む中で、真の幸せとは何かを見失いがちです。本質的な幸福への道筋を共に見出します。
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-10 shadow-sm border border-[#d4c5a9]/20">
            <p className="text-[#8b7355] leading-relaxed text-center mb-4" style={{ lineHeight: 2, fontSize: 'clamp(1rem, 2.5vw, 1.1rem)' }}>
              「現実と理想のギャップをどう埋めればよいか」
            </p>
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
              理想を描きながらも、現実との間に横たわる深い溝。その溝を埋めるための具体的な道筋と精神的な支えを提供します。
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-10 shadow-sm border border-[#d4c5a9]/20">
            <p className="text-[#8b7355] leading-relaxed text-center mb-4" style={{ lineHeight: 2, fontSize: 'clamp(1rem, 2.5vw, 1.1rem)' }}>
              「孤独な戦いの中での不安」
            </p>
            <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>
              新しい時代を創造する使命を持つ方の道のりは、時として孤独です。暗中模索の中で感じる不安を共に乗り越えるパートナーとなります。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}