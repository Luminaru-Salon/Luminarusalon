import logoImage from 'figma:asset/b11f63796d2dda4c0d9db7046fbc03356cf84a6d.png';

export function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#f5f1e8] flex items-center justify-center px-6 py-20">
      <div className="max-w-lg w-full">
        {/* Logo */}
        <div className="text-center mb-12">
          <img src={logoImage} alt="Luminaru Salon" className="h-32 w-auto mx-auto mb-8" />
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent mx-auto mb-6"></div>
          <h1 
            className="text-[#c9a961] mb-4"
            style={{ 
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              fontWeight: 300,
              letterSpacing: '0.1em'
            }}
          >
            Member Registration
          </h1>
          <p className="text-[#8b7355] text-sm tracking-wider" style={{ lineHeight: 2 }}>
            会員登録
          </p>
        </div>

        {/* Registration Form */}
        <div 
          className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-lg border border-[#d4c5a9]/20"
        >
          <form className="space-y-6">
            {/* お名前 */}
            <div>
              <label className="block text-[#8b7355] text-sm mb-2 tracking-wider">
                お名前（Full Name） *
              </label>
              <input 
                type="text"
                required
                className="w-full px-4 py-3 bg-white/60 border border-[#d4c5a9]/40 text-[#8b7355] focus:outline-none focus:border-[#c9a961] transition-colors"
                placeholder="山田 太郎"
              />
            </div>

            {/* メールアドレス */}
            <div>
              <label className="block text-[#8b7355] text-sm mb-2 tracking-wider">
                メールアドレス（Email） *
              </label>
              <input 
                type="email"
                required
                className="w-full px-4 py-3 bg-white/60 border border-[#d4c5a9]/40 text-[#8b7355] focus:outline-none focus:border-[#c9a961] transition-colors"
                placeholder="example@email.com"
              />
            </div>

            {/* パスワード */}
            <div>
              <label className="block text-[#8b7355] text-sm mb-2 tracking-wider">
                パスワード（Password） *
              </label>
              <input 
                type="password"
                required
                className="w-full px-4 py-3 bg-white/60 border border-[#d4c5a9]/40 text-[#8b7355] focus:outline-none focus:border-[#c9a961] transition-colors"
                placeholder="8文字以上"
              />
            </div>

            {/* パスワード確認 */}
            <div>
              <label className="block text-[#8b7355] text-sm mb-2 tracking-wider">
                パスワード確認（Confirm Password） *
              </label>
              <input 
                type="password"
                required
                className="w-full px-4 py-3 bg-white/60 border border-[#d4c5a9]/40 text-[#8b7355] focus:outline-none focus:border-[#c9a961] transition-colors"
                placeholder="再度入力してください"
              />
            </div>

            {/* 招待コード */}
            <div>
              <label className="block text-[#8b7355] text-sm mb-2 tracking-wider">
                招待コード（Invitation Code） *
              </label>
              <input 
                type="text"
                required
                className="w-full px-4 py-3 bg-white/60 border border-[#d4c5a9]/40 text-[#8b7355] focus:outline-none focus:border-[#c9a961] transition-colors"
                placeholder="説明会でお伝えしたコードを入力"
              />
              <p className="text-[#8b7355] text-xs mt-2 opacity-70">
                ※説明会にてお伝えした招待コードが必要です
              </p>
            </div>

            {/* 利用規約同意 */}
            <div className="flex items-start gap-3 pt-4">
              <input 
                type="checkbox"
                id="terms"
                required
                className="mt-1"
              />
              <label htmlFor="terms" className="text-[#8b7355] text-sm" style={{ lineHeight: 1.8 }}>
                <a href="/terms" className="underline hover:text-[#c9a961]">利用規約</a>および
                <a href="/privacy" className="underline hover:text-[#c9a961]">プライバシーポリシー</a>に同意します
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 bg-[#c9a961] text-white hover:bg-[#b08850] transition-all duration-300 text-sm tracking-wider mt-8"
              style={{ letterSpacing: '0.2em' }}
            >
              登録する（REGISTER）
            </button>

            {/* Login Link */}
            <div className="text-center mt-6">
              <p className="text-[#8b7355] text-sm">
                既にアカウントをお持ちの方は
                <a href="/login" className="text-[#c9a961] hover:underline ml-2">
                  ログイン
                </a>
              </p>
            </div>
          </form>
        </div>

        {/* Note */}
        <div className="mt-8 text-center">
          <p className="text-[#8b7355] text-xs opacity-70" style={{ lineHeight: 2 }}>
            ご不明な点がございましたら、<br />
            公式LINEよりお問い合わせください
          </p>
        </div>
      </div>
    </div>
  );
}
