export function TestimonialSection() {
  return (
    <section className="py-32 px-6 bg-[#f5f1e8]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            className="text-[#c9a961] mb-8"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
              fontWeight: 300,
              letterSpacing: '0.1em'
            }}
          >
            クライアント様の声
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto"></div>
        </div>

        <div className="space-y-8">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <p className="text-[#8b7355] leading-relaxed mb-6 italic" style={{ lineHeight: 2 }}>
              「経営者として多くの成功を収めてきましたが、心の奥底で感じていた満たされなさが何なのか、神緒さんとのセッションを通じて初めて理解できました。今は精神性を高めながら、真の意味での成功を追求しています。」
            </p>
            <p className="text-[#8b7355] text-right text-sm">
              — IT企業経営者 / 40代男性
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <p className="text-[#8b7355] leading-relaxed mb-6 italic" style={{ lineHeight: 2 }}>
              「伝統芸能を次世代に継承するという使命を持ちながらも、現代社会との狭間で悩んでいました。神緒さんのメンタリングにより、伝統と革新を両立させる道が見えてきました。」
            </p>
            <p className="text-[#8b7355] text-right text-sm">
              — 伝統芸能継承者 / 50代女性
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <p className="text-[#8b7355] leading-relaxed mb-6 italic" style={{ lineHeight: 2 }}>
              「新しい事業を立ち上げる際、モデルケースがなく暗中模索の日々でした。神緒さんのサポートにより、自分の内なる声に耳を傾け、確信を持って前に進めるようになりました。」
            </p>
            <p className="text-[#8b7355] text-right text-sm">
              — 社会起業家 / 30代女性
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <p className="text-[#8b7355] leading-relaxed mb-6 italic" style={{ lineHeight: 2 }}>
              「学問の世界で成果を出してきましたが、真の知恵とは何かを問い直す時期に来ていました。神緒さんとの対話を通じて、知識を超えた深い洞察を得ることができています。」
            </p>
            <p className="text-[#8b7355] text-right text-sm">
              — 大学教授 / 60代男性
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-[#8b7355] leading-relaxed text-sm" style={{ lineHeight: 2.5 }}>
            ※プライバシー保護のため、詳細は伏せさせていただいております
          </p>
        </div>
      </div>
    </section>
  );
}
