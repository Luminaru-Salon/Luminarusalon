export function ApplicationSection() {
  return (
    <section className="py-32 px-6 bg-[#f5f1e8]">
      <div className="max-w-4xl mx-auto">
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
            お申込みについて
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto"></div>
        </div>

        <div className="bg-white/40 backdrop-blur-sm rounded-lg p-12 shadow-sm border border-[#d4c5a9]/20">
          <div className="space-y-8">
            <div className="text-center">
              <p className="text-[#8b7355] leading-relaxed mb-4" style={{ lineHeight: 2 }}>
                本サービスは完全紹介制です。
              </p>
              <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
                既存のクライアント様からのご紹介がある方のみ
              </p>
              <p className="text-[#8b7355] leading-relaxed mb-8" style={{ lineHeight: 2 }}>
                お申込みいただけます。
              </p>
            </div>

            <div className="w-16 h-px bg-[#c9a961]/30 mx-auto"></div>

            <div className="text-center">
              <h3 className="text-[#8b7355] mb-6 tracking-wider" style={{ fontSize: '1.1rem' }}>
                お申込みの流れ
              </h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-[#c9a961] mb-2" style={{ fontSize: '1.1rem' }}>1</p>
                  <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
                    ご紹介者様を通じてご連絡ください
                  </p>
                </div>

                <div className="w-8 h-px bg-[#c9a961]/30 mx-auto"></div>

                <div>
                  <p className="text-[#c9a961] mb-2" style={{ fontSize: '1.1rem' }}>2</p>
                  <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
                    初回無料相談のお日にちを調整いたします
                  </p>
                </div>

                <div className="w-8 h-px bg-[#c9a961]/30 mx-auto"></div>

                <div>
                  <p className="text-[#c9a961] mb-2" style={{ fontSize: '1.1rem' }}>3</p>
                  <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
                    お互いの相性を確認し、サービス内容をご説明
                  </p>
                </div>

                <div className="w-8 h-px bg-[#c9a961]/30 mx-auto"></div>

                <div>
                  <p className="text-[#c9a961] mb-2" style={{ fontSize: '1.1rem' }}>4</p>
                  <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
                    ご納得いただけましたら、正式にお申込み
                  </p>
                </div>

                <div className="w-8 h-px bg-[#c9a961]/30 mx-auto"></div>

                <div>
                  <p className="text-[#c9a961] mb-2" style={{ fontSize: '1.1rem' }}>5</p>
                  <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
                    メンタリング開始
                  </p>
                </div>
              </div>
            </div>

            <div className="w-16 h-px bg-[#c9a961]/30 mx-auto my-10"></div>

            <div className="text-center">
              <p className="text-[#8b7355] leading-relaxed text-sm" style={{ lineHeight: 2.5 }}>
                ご紹介者様がいらっしゃらない場合は、<br />
                下記のLINE公式アカウントより<br />
                お問い合わせください。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
