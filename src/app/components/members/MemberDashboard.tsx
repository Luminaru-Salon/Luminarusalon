import logoImage from 'figma:asset/b11f63796d2dda4c0d9db7046fbc03356cf84a6d.png';

export function MemberDashboard() {
  return (
    <div className="min-h-screen bg-[#f5f1e8]">
      {/* Member Navigation */}
      <nav className="bg-white/40 backdrop-blur-sm border-b border-[#d4c5a9]/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src={logoImage} alt="Luminaru Salon" className="h-16 w-auto" />
            </div>
            <div className="flex items-center gap-6">
              <span className="text-[#8b7355] text-sm">山田 太郎 様</span>
              <button className="text-[#8b7355] text-sm hover:text-[#c9a961] transition-colors">
                ログアウト
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto mb-8"></div>
          <h1 
            className="text-[#c9a961] mb-6"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 300,
              letterSpacing: '0.1em'
            }}
          >
            Welcome to Members Area
          </h1>
          <p className="text-[#8b7355] tracking-wider mb-4" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
            会員専用ページへようこそ
          </p>
          <p className="text-[#8b7355] text-sm opacity-70" style={{ lineHeight: 2 }}>
            あなたの天命を全うするための特別なコンテンツをご用意しております
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* セッション予約 */}
            <a 
              href="/members/booking"
              className="bg-white/40 backdrop-blur-sm rounded-lg p-8 shadow-sm border border-[#d4c5a9]/20 hover:shadow-md transition-all duration-300 group"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#c9a961]/10 flex items-center justify-center group-hover:bg-[#c9a961]/20 transition-colors">
                  <svg className="w-8 h-8 text-[#c9a961]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-[#c9a961] mb-3 tracking-wider" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)' }}>
                  セッション予約
                </h3>
                <p className="text-[#8b7355] text-sm" style={{ lineHeight: 1.8 }}>
                  個別セッションのご予約
                </p>
              </div>
            </a>

            {/* コンテンツライブラリ */}
            <a 
              href="/members/contents"
              className="bg-white/40 backdrop-blur-sm rounded-lg p-8 shadow-sm border border-[#d4c5a9]/20 hover:shadow-md transition-all duration-300 group"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#c9a961]/10 flex items-center justify-center group-hover:bg-[#c9a961]/20 transition-colors">
                  <svg className="w-8 h-8 text-[#c9a961]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-[#c9a961] mb-3 tracking-wider" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)' }}>
                  コンテンツライブラリ
                </h3>
                <p className="text-[#8b7355] text-sm" style={{ lineHeight: 1.8 }}>
                  限定コンテンツの閲覧
                </p>
              </div>
            </a>

            {/* マイページ */}
            <a 
              href="/members/mypage"
              className="bg-white/40 backdrop-blur-sm rounded-lg p-8 shadow-sm border border-[#d4c5a9]/20 hover:shadow-md transition-all duration-300 group"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#c9a961]/10 flex items-center justify-center group-hover:bg-[#c9a961]/20 transition-colors">
                  <svg className="w-8 h-8 text-[#c9a961]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-[#c9a961] mb-3 tracking-wider" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)' }}>
                  マイページ
                </h3>
                <p className="text-[#8b7355] text-sm" style={{ lineHeight: 1.8 }}>
                  プロフィール・設定
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Latest Contents */}
      <section className="py-16 px-6 bg-white/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 
              className="text-[#c9a961] mb-4"
              style={{ 
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1.5rem, 3.5vw, 2rem)',
                fontWeight: 300,
                letterSpacing: '0.1em'
              }}
            >
              Latest Contents
            </h2>
            <p className="text-[#8b7355] text-sm tracking-wider">最新コンテンツ</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Content Card 1 */}
            <a 
              href="/members/contents/1"
              className="bg-white/40 backdrop-blur-sm rounded-lg overflow-hidden border border-[#d4c5a9]/20 hover:shadow-md transition-all duration-300"
            >
              <div className="aspect-video bg-gradient-to-br from-[#f5f1e8] to-[#e8dcc8] flex items-center justify-center">
                <span className="text-[#c9a961]/30 text-6xl">📖</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[#c9a961] text-xs border border-[#c9a961] px-2 py-1">今の観察</span>
                  <span className="text-[#8b7355] text-xs">2026.01.15</span>
                </div>
                <h3 className="text-[#8b7355] mb-2" style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
                  自己の本質を見つめる瞑想法
                </h3>
                <p className="text-[#8b7355] text-sm opacity-70" style={{ lineHeight: 1.8 }}>
                  今この瞬間に意識を向け、本来の自分と対話するための実践的な瞑想テクニックをご紹介します。
                </p>
              </div>
            </a>

            {/* Content Card 2 */}
            <a 
              href="/members/contents/2"
              className="bg-white/40 backdrop-blur-sm rounded-lg overflow-hidden border border-[#d4c5a9]/20 hover:shadow-md transition-all duration-300"
            >
              <div className="aspect-video bg-gradient-to-br from-[#f5f1e8] to-[#e8dcc8] flex items-center justify-center">
                <span className="text-[#c9a961]/30 text-6xl">✨</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[#c9a961] text-xs border border-[#c9a961] px-2 py-1">過去の昇華</span>
                  <span className="text-[#8b7355] text-xs">2026.01.10</span>
                </div>
                <h3 className="text-[#8b7355] mb-2" style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
                  過去の傷を癒すワークショップ
                </h3>
                <p className="text-[#8b7355] text-sm opacity-70" style={{ lineHeight: 1.8 }}>
                  過去のトラウマや未解決の感情を手放し、新たな自分へと生まれ変わるためのワークです。
                </p>
              </div>
            </a>
          </div>

          <div className="text-center mt-12">
            <a 
              href="/members/contents"
              className="inline-block px-10 py-4 border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-white transition-all duration-300 text-sm tracking-wider"
              style={{ letterSpacing: '0.2em' }}
            >
              すべて見る
            </a>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#c9a961] mb-6 tracking-wider" style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)' }}>
              サポート
            </h3>
            <p className="text-[#8b7355] mb-6" style={{ lineHeight: 2 }}>
              ご質問やご相談がございましたら、<br className="md:hidden" />
              お気軽にお問い合わせください
            </p>
            <a 
              href="/members/contact"
              className="inline-block px-8 py-3 bg-[#c9a961] text-white hover:bg-[#b08850] transition-all duration-300 text-sm tracking-wider"
              style={{ letterSpacing: '0.2em' }}
            >
              お問い合わせ
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
