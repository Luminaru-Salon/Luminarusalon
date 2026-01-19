export function CTASection() {
  return (
    <section className="py-32 px-6 bg-white/30">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-12">
          <h2 
            className="text-[#c9a961] mb-8"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              fontWeight: 300,
              letterSpacing: '0.05em',
              lineHeight: 1.6
            }}
          >
            あなたの光には<br />世界を変える力があります
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto"></div>
        </div>

        <div className="space-y-8 mb-12">
          <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2.5 }}>
            次の時代を創造する仲間を<br />心よりお待ちしております
          </p>
        </div>

        {/* LINE登録ボタン */}
        <div className="bg-white/40 backdrop-blur-sm rounded-lg p-12 shadow-sm border border-[#d4c5a9]/20 mb-8">
          <p className="text-[#8b7355] mb-8 tracking-wider" style={{ fontSize: '1.1rem' }}>
            まずはLINE公式アカウントへ
          </p>
          
          <a
            href="#"
            className="inline-block bg-[#06C755] hover:bg-[#05b34c] text-white px-12 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            style={{
              fontSize: '1.1rem',
              letterSpacing: '0.1em'
            }}
          >
            LINE で相談する
          </a>

          <p className="text-[#8b7355] text-sm mt-8" style={{ lineHeight: 2 }}>
            ※ご紹介者様がいらっしゃる場合は、<br />
            その旨をお伝えください
          </p>
        </div>

        {/* お問い合わせフォーム */}
        <div className="bg-white/40 backdrop-blur-sm rounded-lg p-12 shadow-sm border border-[#d4c5a9]/20">
          <p className="text-[#8b7355] mb-8 tracking-wider" style={{ fontSize: '1.1rem' }}>
            またはお問い合わせフォームから
          </p>
          
          <button
            className="inline-block bg-[#c9a961] hover:bg-[#b89851] text-white px-12 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            style={{
              fontSize: '1.1rem',
              letterSpacing: '0.1em'
            }}
          >
            お問い合わせ
          </button>

          <p className="text-[#8b7355] text-sm mt-8" style={{ lineHeight: 2 }}>
            2営業日以内にご返信いたします
          </p>
        </div>

        <div className="mt-16">
          <p className="text-[#8b7355] text-xs leading-relaxed" style={{ lineHeight: 2.5 }}>
            ※完全紹介制のため、本サイトの無断転送はお控えください<br />
            ※初回相談は無料です。お気軽にお問い合わせください
          </p>
        </div>
      </div>
    </section>
  );
}