export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Decorative line at top */}
      <div className="absolute top-44 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent"></div>
      
      <div className="text-center px-6 relative z-10">
        <p className="text-[#8b7355] tracking-[0.3em] mb-8 text-sm">
          完全紹介制
        </p>
        
        <h1 
          className="mb-16 text-[#c9a961]" 
          style={{ 
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 300,
            letterSpacing: '0.05em',
            lineHeight: 1.3
          }}
        >
          Luminaru salon
        </h1>

        {/* Vertical text */}
        <div className="flex justify-center items-center min-h-[300px] mt-20">
          <p 
            className="text-[#6b6b6b] tracking-[0.3em]"
            style={{
              writingMode: 'vertical-rl',
              textOrientation: 'upright',
              fontSize: '0.95rem',
              lineHeight: 2,
              letterSpacing: '0.5em'
            }}
          >
            次の時代を創るあなたへ
          </p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-[#c9a961] to-transparent"></div>
    </section>
  );
}