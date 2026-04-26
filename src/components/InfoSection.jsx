import React from 'react';
import avocadoFamily from '../assets/avocado_family.png';

const CheckIcon = () => (
  <div className="mt-0.5 w-6 h-6 rounded-full bg-[#253612] flex items-center justify-center shrink-0">
    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  </div>
);

const InfoSection = () => {
  return (
    <section className="bg-white">

      {/* ── Block 1: Achieve Nutritional Clarity ── */}
      <div className="py-20 px-6 bg-[#253612]">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Text */}
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Achieve Nutritional Clarity
            </h2>
            <ul className="space-y-4">
              {[
                'Olive breaks down every ingredient into clear, actionable information.',
                'Olive scores products out of 100 based on additives, seedoils, processing level, and detected toxins.',
                'Our ranking system is designed by registered holistic health experts, ensuring you and your family make informed decisions and improve health outcomes.',
              ].map((text) => (
                <li key={text} className="flex gap-3 items-start">
                  <CheckIcon />
                  <p className="text-white/80 leading-relaxed font-medium">{text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Product score card visual */}
          <div className="flex-1 w-full max-w-md">
            <div className="bg-white rounded-3xl p-6 flex flex-col gap-4 shadow-2xl">
              {/* Overlapping product emojis */}
              <div className="flex justify-center -space-x-5 mb-1">
                {['🫙','🍦','🥜','🫐'].map((emoji, i) => (
                  <div key={i} className="w-20 h-24 rounded-2xl shadow-md border-4 border-white bg-[#eef0eb] flex items-center justify-center text-4xl" style={{ zIndex: i }}>
                    {emoji}
                  </div>
                ))}
              </div>

              {/* Score card */}
              <div className="bg-[#eef0eb] rounded-2xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-2xl">🍦</div>
                  <div>
                    <p className="font-bold text-[#253612] text-sm">Straus Ice Cream</p>
                    <p className="text-xs text-[#253612]/50">Straus Family Creamery</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-black text-[#253612]">96/100</span>
                  <span className="bg-green-100 text-green-700 text-xs px-2.5 py-0.5 rounded-full font-bold">Excellent</span>
                </div>
              </div>

              {/* Positives / Negatives */}
              <div className="grid grid-cols-2 gap-3">
                {[{ label: 'Positives', good: true }, { label: 'Negatives', good: false }].map(({ label, good }) => (
                  <div key={label} className="bg-[#eef0eb] rounded-2xl p-3">
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${good ? 'bg-[#253612]' : 'bg-red-500'}`}>
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d={good ? "M5 13l4 4L19 7" : "M6 18L18 6M6 6l12 12"} />
                        </svg>
                      </div>
                      <span className="text-xs font-bold text-[#253612]">{label}</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 bg-white rounded-full w-full"></div>
                      <div className="h-2 bg-white rounded-full w-2/3"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Block 2: Proactive Ingredient Filtering ── */}
      <div className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Floating tags */}
          <div className="flex-1 w-full max-w-md order-2 lg:order-1">
            <div className="relative bg-rose-50 rounded-3xl h-96 overflow-hidden">
              {/* Good tags */}
              {[
                { label: 'High Fibre', pos: 'top-5 right-14' },
                { label: 'Cholesterol-Free', pos: 'top-14 left-4' },
                { label: 'Non-GMO', pos: 'top-24 right-20' },
                { label: 'Gluten-Free', pos: 'top-40 left-16' },
                { label: 'Rich in Antioxidants', pos: 'top-8 right-2' },
              ].map(({ label, pos }) => (
                <div key={label} className={`absolute ${pos} flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 shadow-sm border border-black/5`}>
                  <div className="w-4 h-4 rounded-full bg-[#253612] flex items-center justify-center shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs font-semibold text-[#253612] whitespace-nowrap">{label}</span>
                </div>
              ))}
              {/* Bad tags */}
              {[
                { label: 'Sodium Nitrite', pos: 'top-12 right-3' },
                { label: 'Artificial Colors', pos: 'top-52 left-6' },
                { label: 'Sodium Benzoate', pos: 'top-32 right-2' },
                { label: 'Saccharin', pos: 'bottom-20 left-20' },
                { label: 'Palm Oil', pos: 'bottom-32 right-16' },
                { label: 'Aspartame', pos: 'bottom-14 right-3' },
                { label: 'Potassium Bromate', pos: 'bottom-5 left-6' },
                { label: 'Carrageenan', pos: 'top-64 left-2' },
                { label: 'Xanthan Gum', pos: 'bottom-3 right-12' },
              ].map(({ label, pos }) => (
                <div key={label} className={`absolute ${pos} flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 shadow-sm border border-black/5`}>
                  <div className="w-4 h-4 rounded-full bg-black flex items-center justify-center shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <span className="text-xs font-semibold text-[#253612] whitespace-nowrap">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Text */}
          <div className="flex-1 space-y-6 max-w-lg order-1 lg:order-2">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-[#253612] tracking-tight leading-tight">
              Proactive Ingredient Filtering
            </h2>
            <ul className="space-y-4">
              {[
                'Olive flags harmful additives and controversial ingredients before they become mainstream concerns.',
                'Keeps you ahead of potential food safety concerns.',
                'Gives busy parents the confidence to make safer food choices every time.',
              ].map((text) => (
                <li key={text} className="flex gap-3 items-start">
                  <CheckIcon />
                  <p className="text-[#253612]/80 leading-relaxed font-medium">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Block 3: Real Health Outcomes ── */}
      <div className="py-20 px-6 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Text */}
          <div className="flex-1 space-y-6 max-w-lg">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-[#253612] tracking-tight leading-tight">
              Real Health Outcomes for Your Family
            </h2>
            <ul className="space-y-4">
              {[
                'Empowers parents to feel more in control of their family\'s health.',
                'Delivers personalized suggestions for healthier food choices.',
                'Promotes long-term well-being through informed, balanced decisions.',
              ].map((text) => (
                <li key={text} className="flex gap-3 items-start">
                  <CheckIcon />
                  <p className="text-[#253612]/80 leading-relaxed font-medium">{text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Avocado family */}
          <div className="flex-1 w-full max-w-md">
            <div className="bg-amber-50 rounded-3xl overflow-hidden aspect-square">
              <img src={avocadoFamily} alt="Happy avocado family" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default InfoSection;
