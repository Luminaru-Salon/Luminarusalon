import logoImage from 'figma:asset/b11f63796d2dda4c0d9db7046fbc03356cf84a6d.png';

export function ContentDetailPage() {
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
                <a href="/members/contents" className="text-[#c9a961] text-sm">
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

      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto px-6 py-6">
        <div className="flex items-center gap-2 text-sm text-[#8b7355]">
          <a href="/members/dashboard" className="hover:text-[#c9a961] transition-colors">
            ダッシュボード
          </a>
          <span>/</span>
          <a href="/members/contents" className="hover:text-[#c9a961] transition-colors">
            コンテンツ一覧
          </a>
          <span>/</span>
          <span className="text-[#c9a961]">自己の本質を見つめる瞑想法</span>
        </div>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white/40 backdrop-blur-sm rounded-lg p-8 md:p-12 shadow-sm border border-[#d4c5a9]/20">
          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <span className="text-[#c9a961] text-sm border border-[#c9a961] px-3 py-1">
              今の観察
            </span>
            <span className="text-[#8b7355] text-sm">2026.01.15</span>
          </div>

          {/* Title */}
          <h1 
            className="text-[#c9a961] mb-8"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              fontWeight: 300,
              letterSpacing: '0.05em',
              lineHeight: 1.5
            }}
          >
            自己の本質を見つめる瞑想法
          </h1>

          <div className="w-24 h-px bg-[#c9a961]/30 mb-8"></div>

          {/* Featured Image */}
          <div className="aspect-video bg-gradient-to-br from-[#f5f1e8] to-[#e8dcc8] rounded-lg flex items-center justify-center mb-12">
            <span className="text-[#c9a961]/30 text-8xl">📖</span>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div className="space-y-8">
              <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                今この瞬間に意識を向け、本来の自分と対話するための実践的な瞑想テクニックをご紹介します。
              </p>

              <div className="w-16 h-px bg-[#c9a961]/30 my-8"></div>

              <h2 className="text-[#c9a961] text-xl mb-4" style={{ letterSpacing: '0.1em' }}>
                はじめに
              </h2>
              <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                私たちは日々、外部からの情報や期待に翻弄され、本来の自分を見失いがちです。しかし、あなたの内側には、すでにすべての答えが存在しています。この瞑想法は、その内なる声に耳を傾けるための扉を開く鍵となるでしょう。
              </p>

              <div className="w-16 h-px bg-[#c9a961]/30 my-8"></div>

              <h2 className="text-[#c9a961] text-xl mb-4" style={{ letterSpacing: '0.1em' }}>
                瞑想の準備
              </h2>
              <p className="text-[#8b7355] leading-relaxed mb-4" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                瞑想を始める前に、以下の環境を整えましょう：
              </p>
              <ul className="list-none space-y-3 ml-6">
                <li className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                  ✦ 静かで落ち着ける空間を選ぶ
                </li>
                <li className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                  ✦ 快適な姿勢で座る（椅子でも床でも構いません）
                </li>
                <li className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                  ✦ 背筋を軽く伸ばし、肩の力を抜く
                </li>
                <li className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                  ✦ 柔らかな照明やキャンドルを灯す（お好みで）
                </li>
              </ul>

              <div className="w-16 h-px bg-[#c9a961]/30 my-8"></div>

              <h2 className="text-[#c9a961] text-xl mb-4" style={{ letterSpacing: '0.1em' }}>
                実践：5つのステップ
              </h2>

              <div className="space-y-6">
                <div className="bg-white/40 rounded-lg p-6 border border-[#d4c5a9]/20">
                  <h3 className="text-[#c9a961] mb-3" style={{ fontSize: '1.1rem' }}>
                    ステップ1：呼吸を整える
                  </h3>
                  <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                    ゆっくりと深い呼吸を繰り返します。吸う息で新鮮なエネルギーを取り込み、吐く息で心の緊張を手放していきましょう。自然なリズムを見つけてください。
                  </p>
                </div>

                <div className="bg-white/40 rounded-lg p-6 border border-[#d4c5a9]/20">
                  <h3 className="text-[#c9a961] mb-3" style={{ fontSize: '1.1rem' }}>
                    ステップ2：身体の感覚に意識を向ける
                  </h3>
                  <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                    頭頂から足先まで、身体の各部位に意識を巡らせます。緊張している箇所があれば、そこに呼吸を送り込むイメージで、優しく緩めていきます。
                  </p>
                </div>

                <div className="bg-white/40 rounded-lg p-6 border border-[#d4c5a9]/20">
                  <h3 className="text-[#c9a961] mb-3" style={{ fontSize: '1.1rem' }}>
                    ステップ3：思考を観察する
                  </h3>
                  <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                    心に浮かぶ思考を、評価せずにただ観察します。思考は雲のように流れていくもの。執着せず、手放していく練習をしましょう。
                  </p>
                </div>

                <div className="bg-white/40 rounded-lg p-6 border border-[#d4c5a9]/20">
                  <h3 className="text-[#c9a961] mb-3" style={{ fontSize: '1.1rem' }}>
                    ステップ4：内なる静寂と対話する
                  </h3>
                  <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                    思考の向こう側にある静寂に意識を向けます。そこには、あなたの本質、神性との繋がりがあります。問いかけがあれば、静かに尋ねてみましょう。
                  </p>
                </div>

                <div className="bg-white/40 rounded-lg p-6 border border-[#d4c5a9]/20">
                  <h3 className="text-[#c9a961] mb-3" style={{ fontSize: '1.1rem' }}>
                    ステップ5：ゆっくりと意識を戻す
                  </h3>
                  <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                    深い呼吸を数回行い、徐々に周囲の音や感覚に意識を戻します。目を開ける前に、この時間への感謝の気持ちを込めて、静かに微笑みましょう。
                  </p>
                </div>
              </div>

              <div className="w-16 h-px bg-[#c9a961]/30 my-8"></div>

              <h2 className="text-[#c9a961] text-xl mb-4" style={{ letterSpacing: '0.1em' }}>
                日常への統合
              </h2>
              <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                この瞑想は、毎日5分から始めることができます。朝の目覚めの時、または就寝前など、あなたのライフスタイルに合わせて習慣化してください。継続することで、日常の中でも自己の本質と繋がる感覚が育まれていきます。
              </p>

              <div className="w-16 h-px bg-[#c9a961]/30 my-8"></div>

              <div className="bg-[#f5f1e8] rounded-lg p-6 border border-[#c9a961]/20">
                <p className="text-[#8b7355] leading-relaxed text-center" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
                  あなたの内なる光が、<br />
                  この世界を照らし続けますように
                </p>
              </div>
            </div>
          </div>

          {/* Related Contents */}
          <div className="mt-16 pt-12 border-t border-[#d4c5a9]/30">
            <h3 className="text-[#c9a961] mb-6 text-center tracking-wider" style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)' }}>
              関連コンテンツ
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a 
                href="/members/contents/4"
                className="bg-white/40 rounded-lg p-6 border border-[#d4c5a9]/20 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[#c9a961] text-xs border border-[#c9a961] px-2 py-1">今の観察</span>
                </div>
                <h4 className="text-[#8b7355] hover:text-[#c9a961] transition-colors" style={{ fontSize: '1rem', lineHeight: 1.6 }}>
                  直感力を高める日常の実践
                </h4>
              </a>
              <a 
                href="/members/contents/2"
                className="bg-white/40 rounded-lg p-6 border border-[#d4c5a9]/20 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[#c9a961] text-xs border border-[#c9a961] px-2 py-1">過去の昇華</span>
                </div>
                <h4 className="text-[#8b7355] hover:text-[#c9a961] transition-colors" style={{ fontSize: '1rem', lineHeight: 1.6 }}>
                  過去の傷を癒すワークショップ
                </h4>
              </a>
            </div>
          </div>

          {/* Back to List */}
          <div className="text-center mt-12">
            <a 
              href="/members/contents"
              className="inline-block px-10 py-4 border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-white transition-all duration-300 text-sm tracking-wider"
              style={{ letterSpacing: '0.2em' }}
            >
              コンテンツ一覧に戻る
            </a>
          </div>
        </div>
      </article>

      {/* Spacer */}
      <div className="h-20"></div>
    </div>
  );
}
