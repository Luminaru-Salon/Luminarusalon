import wasiTexture from "figma:asset/a96de8ad0a02471caf131220bde15465038bcd23.png";

export function IntroSection() {
  return (
    <section 
      className="py-20 px-6 relative"
      style={{
        backgroundImage: `url(${wasiTexture})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Single unified content box */}
        <div 
          className="rounded-lg p-8 md:p-12 shadow-lg relative overflow-hidden"
          style={{
            background: 'linear-gradient(to bottom, rgba(255, 253, 248, 0.75), rgba(252, 248, 243, 0.8))',
            border: '1px solid rgba(212, 197, 169, 0.3)',
            boxShadow: '0 4px 20px rgba(139, 115, 85, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
            backdropFilter: 'blur(8px)'
          }}
        >
          <div className="relative z-10">
            <p className="text-black leading-relaxed text-center mb-8" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              すでに多くの成功を収められてきた皆様。
            </p>
            
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              そんな方でもこぞって口にされる
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              「なぜか満たされない」
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              「どう生きれば幸せになるだろう」
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              「現実と理想のギャップはどう埋めれば良いのだろう」
            </p>
            <p className="text-black leading-relaxed text-center mb-12" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              という言葉。
            </p>

            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              そんな問いに答えるべく
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              これまで多くの哲学者が生まれ
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              政治
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              経済
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              芸能
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              など幅広い分野を
            </p>
            <p className="text-black leading-relaxed text-center mb-12" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              影の実力者として支えてきました。
            </p>

            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              現在も、メンターと呼ばれる哲学者たちは
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              「人間力を育て、人生を導く」指導者として
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              成功者の中で求められ続けているのは
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              ご周知の通りです。
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              中でも、「時代を変える寵児」のもとには
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              必ず特別な能力を持った
            </p>
            <p className="text-black leading-relaxed text-center mb-12" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              メンターが存在しています。
            </p>

            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              かの有名な
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              スティーブ・ジョブズ
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              徳川家康
            </p>
            <p className="text-black leading-relaxed text-center mb-12" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              にもその特別な能力を持ったメンターがいたことはご存知でしょうか？
            </p>

            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              しかしながら彼らは
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              その特殊性から秘匿され
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              限られた方のみしか
            </p>
            <p className="text-black leading-relaxed text-center mb-12" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              知り得ない現状となっております。
            </p>

            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              Luminaru salonはこれまで
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              世界中の王族
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              著名人
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              経営者
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              教授
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              伝統芸能継承者
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              僧侶
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              など多くの方から
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              ご愛好いただき
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              特別なメンタリングを
            </p>
            <p className="text-black leading-relaxed text-center mb-12" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              おこなってきました。
            </p>

            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              このページは
            </p>
            <p className="text-black leading-relaxed text-center mb-3" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              「次の時代を作りたいと望む方」
            </p>
            <p className="text-black leading-relaxed text-center mb-12" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              のみへのご招待状です
            </p>

            <p className="text-black leading-relaxed text-center mb-12" style={{ lineHeight: 2, fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>
              私たちと一緒に新たな世界を作ってみませんか？
            </p>

            <p className="text-black leading-relaxed text-center text-sm" style={{ lineHeight: 2 }}>
              ※完全紹介制のため、本サイトの無断転送はお控えください
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}