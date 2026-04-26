import React from 'react';

const FinalCTA = () => {
  return (
    <section className="py-24 px-6 bg-[#253612]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left text */}
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-8">
              Keep your family safe with Olive
            </h2>
            <ul className="space-y-4 mb-10">
              {[
                'Effortless food scanning',
                'Peace of mind for parents',
                'Healthy product recommendations',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white/85 font-medium text-lg">{item}</span>
                </li>
              ))}
            </ul>
            <a href="#"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#253612] text-base font-bold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:-translate-y-0.5 duration-200">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Download for iOS
            </a>
          </div>

          {/* Right: decorative phone/stats card */}
          <div className="flex-1 flex justify-center">
            <div className="relative">
              {/* Stats cards floating */}
              <div className="absolute -top-6 -right-8 bg-white rounded-2xl px-5 py-3 shadow-xl z-20">
                <p className="text-2xl font-black text-[#253612]">200k+</p>
                <p className="text-xs text-[#253612]/60 font-semibold">Active families</p>
              </div>
              <div className="absolute -bottom-4 -left-8 bg-white rounded-2xl px-5 py-3 shadow-xl z-20">
                <p className="text-2xl font-black text-[#253612]">1M+</p>
                <p className="text-xs text-[#253612]/60 font-semibold">Products scanned</p>
              </div>

              {/* Center circle */}
              <div className="w-56 h-56 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center">
                <div className="w-44 h-44 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center">
                  <div className="text-7xl">🥑</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
