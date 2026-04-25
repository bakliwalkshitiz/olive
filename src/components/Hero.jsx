import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-[#eef0eb] pt-16 pb-0 px-6 overflow-hidden">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Social proof badge */}
        <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-8 shadow-sm border border-black/5">
          {/* Avatar stack */}
          <div className="flex -space-x-2">
            {['🧑‍🦰','👩','🧑','👩‍🦱'].map((e, i) => (
              <div key={i} className="w-7 h-7 rounded-full bg-green-100 border-2 border-white flex items-center justify-center text-sm">
                {e}
              </div>
            ))}
          </div>
          <span className="text-xs font-bold text-[#253612]">3k+ trusted by healthy families</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-[68px] font-extrabold tracking-tight leading-[1.07] mb-6 text-[#253612]">
          Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients
        </h1>
        <p className="text-lg md:text-xl font-medium text-[#253612]/65 mb-10 max-w-xl mx-auto leading-relaxed">
          Get Expert-Backed Food Insights and give your family the confidence of knowing exactly what's in their food.
        </p>

        <a href="#"
          className="inline-flex items-center gap-3 px-8 py-4 bg-[#253612] text-white text-base font-bold rounded-full hover:bg-[#386641] transition-all shadow-2xl hover:-translate-y-0.5 duration-200 mb-16">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
          Download for iOS
        </a>
      </div>

      {/* Phone Mockup — anchored at bottom, cropped halfway */}
      <div className="relative flex justify-center">
        {/* Floating side cards */}
        <div className="absolute left-0 top-0 hidden lg:flex flex-col gap-4 pl-4 pt-4" style={{transform:'translateX(calc(50vw - 520px))'}}>
          {['🫙','🥜'].map((emoji, i) => (
            <div key={i} className="w-24 h-32 bg-white rounded-3xl shadow-xl border border-black/5 flex items-center justify-center text-4xl"
              style={{ transform: `rotate(${i % 2 === 0 ? '-8deg' : '5deg'})`, opacity: 0.8 }}>
              {emoji}
            </div>
          ))}
        </div>
        <div className="absolute right-0 top-0 hidden lg:flex flex-col gap-4 pr-4 pt-4" style={{transform:'translateX(calc(-50vw + 520px))'}}>
          {['🍦','🥗'].map((emoji, i) => (
            <div key={i} className="w-24 h-32 bg-white rounded-3xl shadow-xl border border-black/5 flex items-center justify-center text-4xl"
              style={{ transform: `rotate(${i % 2 === 0 ? '8deg' : '-5deg'})`, opacity: 0.8 }}>
              {emoji}
            </div>
          ))}
        </div>

        {/* Phone frame */}
        <div className="relative z-20 w-72 bg-white rounded-[3.5rem] border-[10px] border-white shadow-[0_40px_100px_rgba(0,0,0,0.18)] overflow-hidden">
          {/* Notch */}
          <div className="absolute top-0 inset-x-0 h-6 bg-white z-30 flex justify-center">
            <div className="w-24 h-5 bg-black rounded-b-2xl"></div>
          </div>

          {/* Screen */}
          <div className="bg-gray-50 pt-9 pb-4 min-h-[520px]">
            {/* Product image row */}
            <div className="px-3 mb-4 flex items-center gap-2 justify-center">
              <div className="w-16 h-20 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center text-3xl opacity-60 transform -rotate-6">🍫</div>
              <div className="w-20 h-24 rounded-2xl bg-white shadow-md flex flex-col items-center justify-center z-10 border border-black/8">
                <div className="text-4xl mb-1">🍫</div>
                <div className="text-[9px] font-bold text-[#253612] text-center px-1">Honey Mama's</div>
              </div>
              <div className="w-16 h-20 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center text-3xl opacity-60 transform rotate-6">🫐</div>
            </div>

            {/* Product card */}
            <div className="mx-3 bg-white rounded-2xl shadow-sm p-4 border border-black/5">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-11 h-11 rounded-xl bg-amber-100 flex items-center justify-center text-2xl shrink-0">🍫</div>
                <div className="flex-1">
                  <p className="text-[11px] font-bold text-[#253612] leading-tight">Cacao-nectar Bar, Oregon Peppermint</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Honey Mama's</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-full border-[3px] border-green-500 bg-white flex items-center justify-center">
                  <span className="text-[11px] font-black text-green-700">85</span>
                </div>
                <div>
                  <p className="text-[11px] font-black text-[#253612]">85/100</p>
                  <p className="text-[10px] text-green-600 font-semibold">Excellent</p>
                </div>
              </div>

              {/* Oliver Says */}
              <div className="bg-[#eef0eb] rounded-xl p-3 mb-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-5 h-5 rounded-full bg-[#386641] flex items-center justify-center text-[9px]">🥑</div>
                  <p className="text-[10px] font-bold text-[#253612]">Oliver Says:</p>
                </div>
                <p className="text-[9px] text-[#253612]/70 leading-relaxed">
                  "This treat scored well mainly because it uses wholesome ingredients like raw local honey and organic coconut, but it still has processed sugars..."
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100">
                <p className="text-[10px] font-bold text-[#253612] mb-1.5">Breakdown</p>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[8px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">Natural</span>
                  <span className="text-[8px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-semibold">Sugar</span>
                  <span className="text-[8px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">Organic</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Soft glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-[#386641]/10 rounded-full blur-3xl -z-10"></div>
      </div>
    </section>
  );
};

export default Hero;
