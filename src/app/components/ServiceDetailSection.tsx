export function ServiceDetailSection() {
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
            サービス内容と成果
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto"></div>
        </div>

        <div className="space-y-8">
          {/* プライベートセッション */}
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-12 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#c9a961] mb-6 text-center tracking-wider" style={{ fontSize: '1.3rem', fontFamily: "'Cormorant Garamond', serif" }}>
              プライベートセッション
            </h3>
            <p className="text-black leading-relaxed mb-6" style={{ lineHeight: 2 }}>
              お一人お一人の状況、課題、使命に合わせた完全オーダーメイドのメンタリングを提供します。
              一般的なコーチングやカウンセリングとは異なり、あなたの神性との繋がりを強め、
              天命を全うするための深い洞察と実践的な指導を行います。
            </p>
          </div>

          {/* 今の観察・過去の昇華・未来の創造を1つの枠にまとめる */}
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-12 shadow-sm border-4 border-[#c9a961]">
            <div className="text-center space-y-8 mb-12">
              <p className="text-black leading-relaxed" style={{ lineHeight: 2 }}>
                本サービスでは
              </p>
              <p className="text-black leading-relaxed" style={{ lineHeight: 2 }}>
                今、過去、未来
              </p>
              <p className="text-black leading-relaxed" style={{ lineHeight: 2 }}>
                に深く向き合うことで
              </p>
              <p className="text-black leading-relaxed" style={{ lineHeight: 2 }}>
                時空を越え
              </p>
              <p className="text-black leading-relaxed" style={{ lineHeight: 2 }}>
                己の全てと
              </p>
              <p className="text-black leading-relaxed" style={{ lineHeight: 2 }}>
                調和する力を育てます
              </p>
            </div>

            {/* 今の観察 */}
            <div className="mb-12">
              <div className="text-center mb-8">
                <p className="text-black leading-relaxed mb-4" style={{ lineHeight: 2 }}>
                  天命と自身の能力の現在地を知る
                </p>
                <h3 className="text-[#c9a961] tracking-wider" style={{ fontSize: '1.3rem', fontFamily: "'Cormorant Garamond', serif" }}>
                  「今の観察」
                </h3>
              </div>
            </div>

            <div className="w-16 h-px bg-[#c9a961]/30 mx-auto my-12"></div>

            {/* 過去の昇華 */}
            <div className="mb-12">
              <div className="text-center mb-8">
                <p className="text-black leading-relaxed mb-4" style={{ lineHeight: 2 }}>
                  過去世や今世で抱えた感情の浄化である
                </p>
                <h3 className="text-[#c9a961] tracking-wider" style={{ fontSize: '1.3rem', fontFamily: "'Cormorant Garamond', serif" }}>
                  「過去の昇華」
                </h3>
              </div>
            </div>

            <div className="w-16 h-px bg-[#c9a961]/30 mx-auto my-12"></div>

            {/* 未来の創造 */}
            <div>
              <div className="text-center">
                <p className="text-black leading-relaxed mb-4" style={{ lineHeight: 2 }}>
                  未来への直感をおろし人生を思うように描く
                </p>
                <h3 className="text-[#c9a961] tracking-wider" style={{ fontSize: '1.3rem', fontFamily: "'Cormorant Garamond', serif" }}>
                  「未来の創造」
                </h3>
              </div>
            </div>
          </div>

          {/* サイクルの説明 */}
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-12 shadow-sm border border-[#d4c5a9]/20">
            <div className="text-center space-y-6">
              <p className="text-black leading-relaxed" style={{ lineHeight: 2.5 }}>
                今を観察すると、過去の未消化な問題が浮き上がってきます。
              </p>
              <p className="text-black leading-relaxed" style={{ lineHeight: 2.5 }}>
                その問題を昇華すると、未来が視え創造してゆくことができるのです。
              </p>
              
              <div className="w-16 h-px bg-[#c9a961]/30 mx-auto my-8"></div>
              
              <p className="text-black leading-relaxed" style={{ lineHeight: 2.5 }}>
                弊サロンでは、ご自身で人生を創造する力を育てることで、<br />
                Luminary Advisiorの力を借りる必要を無くし、<br />
                こちらのサロンを卒業していただくことを最終的な目標としております
              </p>
            </div>
          </div>

          {/* 継続的サポート */}
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-12 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#c9a961] mb-6 text-center tracking-wider" style={{ fontSize: '1.3rem', fontFamily: "'Cormorant Garamond', serif" }}>
              継続的サポート
            </h3>
            <p className="text-black leading-relaxed mb-6" style={{ lineHeight: 2 }}>
              セッション後も、日々の実践をサポートします。
              困難に直面した時、重要な決断を迫られた時、
              いつでも相談できる存在として寄り添います。
            </p>
          </div>

          {/* 期待できる成果 */}
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-12 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#c9a961] mb-6 text-center tracking-wider" style={{ fontSize: '1.3rem', fontFamily: "'Cormorant Garamond', serif" }}>
              期待できる成果
            </h3>
            <div className="space-y-4">
              <p className="text-black leading-relaxed text-center" style={{ lineHeight: 2 }}>
                ✧ 自己実現と精神性の向上
              </p>
              <p className="text-black leading-relaxed text-center" style={{ lineHeight: 2 }}>
                ✧ 天命への確信と迷いの払拭
              </p>
              <p className="text-black leading-relaxed text-center" style={{ lineHeight: 2 }}>
                ✧ 神性との繋がりの強化
              </p>
              <p className="text-black leading-relaxed text-center" style={{ lineHeight: 2 }}>
                ✧ 愛と調和に満ちた人生の実現
              </p>
              <p className="text-black leading-relaxed text-center" style={{ lineHeight: 2 }}>
                ✧ 次の時代を創造する力の獲得
              </p>
              <p className="text-black leading-relaxed text-center" style={{ lineHeight: 2 }}>
                ✧ 真のリーダーシップと人間力の向上
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}