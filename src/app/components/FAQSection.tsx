export function FAQSection() {
  return (
    <section className="py-32 px-6 bg-white/30">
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
            よくあるご質問
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto"></div>
        </div>

        <div className="space-y-6">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#8b7355] mb-4 tracking-wider" style={{ fontSize: '1.1rem' }}>
              Q. 完全紹介制とはどういう意味ですか？
            </h3>
            <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
              A. 既存のクライアント様からのご紹介のみで新規の方をお迎えしております。これは、本サービスの特殊性と、お一人お一人に深く寄り添うという性質上、信頼関係を大切にしているためです。
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#8b7355] mb-4 tracking-wider" style={{ fontSize: '1.1rem' }}>
              Q. セッションはどのように行われますか？
            </h3>
            <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
              A. 対面、またはオンラインでのセッションが可能です。お一人お一人の状況やご要望に応じて、最適な方法をご提案いたします。
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#8b7355] mb-4 tracking-wider" style={{ fontSize: '1.1rem' }}>
              Q. どのくらいの期間のサポートになりますか？
            </h3>
            <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
              A. お客様の目標や状況により異なります。短期集中型から長期継続型まで、柔軟に対応しております。初回のご相談時に詳しくお話を伺い、最適なプランをご提案いたします。
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#8b7355] mb-4 tracking-wider" style={{ fontSize: '1.1rem' }}>
              Q. 守秘義務について教えてください
            </h3>
            <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
              A. クライアント様の情報は厳重に管理し、一切の情報を外部に漏らすことはございません。安心してご相談ください。
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#8b7355] mb-4 tracking-wider" style={{ fontSize: '1.1rem' }}>
              Q. 他のコーチングやカウンセリングとの違いは？
            </h3>
            <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
              A. 一般的なコーチングは目標達成に焦点を当てますが、本サービスは精神性の向上と人間力の育成を重視しています。あなたの神性との繋がりを強め、天命を全うするための深い洞察を提供します。
            </p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-sm border border-[#d4c5a9]/20">
            <h3 className="text-[#8b7355] mb-4 tracking-wider" style={{ fontSize: '1.1rem' }}>
              Q. 初回相談は無料ですか？
            </h3>
            <p className="text-[#8b7355] leading-relaxed" style={{ lineHeight: 2 }}>
              A. ご紹介者様を通じた初回のご相談は無料です。お互いの相性や、サービス内容についてじっくりとお話しさせていただきます。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
