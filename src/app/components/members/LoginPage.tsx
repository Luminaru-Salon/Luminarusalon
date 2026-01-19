import logoImage from 'figma:asset/b11f63796d2dda4c0d9db7046fbc03356cf84a6d.png';

export function LoginPage() {
  return (
    <div className="min-h-screen bg-[#f5f1e8] flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full">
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
            Member Login
          </h1>
          <p className="text-[#8b7355] text-sm tracking-wider" style={{ lineHeight: 2 }}>
            会員ログイン
          </p>
        </div>

        {/* Login Form */}
        <div 
          className="bg-white/40 backdrop-blur-sm rounded-lg p-10 shadow-lg border border-[#d4c5a9]/20"
        >
          <form className="space-y-6">
            {/* メールアドレス */}
            <div>
              <label className="block text-[#8b7355] text-sm mb-2 tracking-wider">
                メールアドレス（Email）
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
                パスワード（Password）
              </label>
              <input 
                type="password"
                required
                className="w-full px-4 py-3 bg-white/60 border border-[#d4c5a9]/40 text-[#8b7355] focus:outline-none focus:border-[#c9a961] transition-colors"
                placeholder="パスワードを入力"
              />
            </div>

            {/* パスワードを忘れた場合 */}
            <div className="text-right">
              <a href="/forgot-password" className="text-[#8b7355] text-sm hover:text-[#c9a961] transition-colors">
                パスワードをお忘れの方
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 bg-[#c9a961] text-white hover:bg-[#b08850] transition-all duration-300 text-sm tracking-wider mt-8"
              style={{ letterSpacing: '0.2em' }}
            >
              ログイン（LOGIN）
            </button>

            {/* Register Link */}
            <div className="text-center mt-6 pt-6 border-t border-[#d4c5a9]/30">
              <p className="text-[#8b7355] text-sm mb-4">
                まだ会員登録がお済みでない方
              </p>
              <a 
                href="/register"
                className="inline-block px-8 py-3 border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-white transition-all duration-300 text-sm tracking-wider"
                style={{ letterSpacing: '0.2em' }}
              >
                新規会員登録
              </a>
            </div>
          </form>
        </div>

        {/* Note */}
        <div className="mt-8 text-center">
          <p className="text-[#8b7355] text-xs opacity-70" style={{ lineHeight: 2 }}>
            ※完全紹介制のため、会員登録には招待コードが必要です<br />
            公式LINEより説明会へお申し込みください
          </p>
        </div>
      </div>
    </div>
  );
}
