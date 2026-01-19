import logoImage from 'figma:asset/b11f63796d2dda4c0d9db7046fbc03356cf84a6d.png';

export function ContentsListPage() {
  // サンプルコンテンツデータ
  const contents = [
    {
      id: 1,
      category: '今の観察',
      title: '自己の本質を見つめる瞑想法',
      description: '今この瞬間に意識を向け、本来の自分と対話するための実践的な瞑想テクニックをご紹介します。',
      date: '2026.01.15',
      icon: '📖'
    },
    {
      id: 2,
      category: '過去の昇華',
      title: '過去の傷を癒すワークショップ',
      description: '過去のトラウマや未解決の感情を手放し、新たな自分へと生まれ変わるためのワークです。',
      date: '2026.01.10',
      icon: '✨'
    },
    {
      id: 3,
      category: '未来の創造',
      title: '理想の未来を描くビジョンボード',
      description: 'あなたの天命を視覚化し、現実を創造するためのビジョンボード作成法をお伝えします。',
      date: '2026.01.05',
      icon: '🌟'
    },
    {
      id: 4,
      category: '今の観察',
      title: '直感力を高める日常の実践',
      description: '日々の生活の中で直感力を研ぎ澄まし、神性との繋がりを強化する方法をご紹介します。',
      date: '2026.01.01',
      icon: '🧘'
    },
    {
      id: 5,
      category: '過去の昇華',
      title: '許しと手放しの儀式',
      description: '過去への執着を手放し、新しい自分へと進むための儀式的ワークをご案内します。',
      date: '2025.12.28',
      icon: '🕊️'
    },
    {
      id: 6,
      category: '未来の創造',
      title: '使命を全うするための行動計画',
      description: 'あなたの天命を実現するための具体的な行動計画の立て方をステップバイステップで解説します。',
      date: '2025.12.25',
      icon: '🎯'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f5f1e8]">
      {/* Member Navigation */}
      <nav className="bg-white/40 backdrop-blur-sm border-b border-[#d4c5a9]/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <a href="/members/dashboard">
                <img src={logoImage} alt="Luminaru Salon" className="h-16 w-auto" />
              </a>
              <nav className="hidden md:flex items-center gap-6">
                <a href="/members/dashboard" className="text-[#8b7355] text-sm hover:text-[#c9a961] transition-colors">
                  ダッシュボード
                </a>
                <a href="/members/contents" className="text-[#c9a961] text-sm border-b-2 border-[#c9a961] pb-1">
                  コンテンツ
                </a>
                <a href="/members/booking" className="text-[#8b7355] text-sm hover:text-[#c9a961] transition-colors">
                  セッション予約
                </a>
              </nav>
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

      {/* Page Header */}
      <section className="py-16 px-6 text-center bg-white/30">
        <div className="max-w-4xl mx-auto">
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto mb-6"></div>
          <h1 
            className="text-[#c9a961] mb-4"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 300,
              letterSpacing: '0.1em'
            }}
          >
            Contents Library
          </h1>
          <p className="text-[#8b7355] tracking-wider" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
            会員限定コンテンツ
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-6 py-2 bg-[#c9a961] text-white text-sm tracking-wider transition-all">
              すべて
            </button>
            <button className="px-6 py-2 border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-white text-sm tracking-wider transition-all">
              今の観察
            </button>
            <button className="px-6 py-2 border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-white text-sm tracking-wider transition-all">
              過去の昇華
            </button>
            <button className="px-6 py-2 border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-white text-sm tracking-wider transition-all">
              未来の創造
            </button>
          </div>
        </div>
      </section>

      {/* Contents Grid */}
      <section className="py-8 px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contents.map((content) => (
              <a 
                key={content.id}
                href={`/members/contents/${content.id}`}
                className="bg-white/40 backdrop-blur-sm rounded-lg overflow-hidden border border-[#d4c5a9]/20 hover:shadow-md transition-all duration-300 group"
              >
                <div className="aspect-video bg-gradient-to-br from-[#f5f1e8] to-[#e8dcc8] flex items-center justify-center group-hover:from-[#e8dcc8] group-hover:to-[#d4c5a9] transition-all">
                  <span className="text-[#c9a961]/30 text-6xl">{content.icon}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[#c9a961] text-xs border border-[#c9a961] px-2 py-1">
                      {content.category}
                    </span>
                    <span className="text-[#8b7355] text-xs">{content.date}</span>
                  </div>
                  <h3 className="text-[#8b7355] mb-3 group-hover:text-[#c9a961] transition-colors" style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
                    {content.title}
                  </h3>
                  <p className="text-[#8b7355] text-sm opacity-70" style={{ lineHeight: 1.8 }}>
                    {content.description}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 mt-12">
            <button className="px-4 py-2 border border-[#d4c5a9] text-[#8b7355] hover:border-[#c9a961] hover:text-[#c9a961] transition-colors">
              ←
            </button>
            <button className="px-4 py-2 bg-[#c9a961] text-white">
              1
            </button>
            <button className="px-4 py-2 border border-[#d4c5a9] text-[#8b7355] hover:border-[#c9a961] hover:text-[#c9a961] transition-colors">
              2
            </button>
            <button className="px-4 py-2 border border-[#d4c5a9] text-[#8b7355] hover:border-[#c9a961] hover:text-[#c9a961] transition-colors">
              3
            </button>
            <button className="px-4 py-2 border border-[#d4c5a9] text-[#8b7355] hover:border-[#c9a961] hover:text-[#c9a961] transition-colors">
              →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
