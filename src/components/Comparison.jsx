import React from 'react';

const Comparison = () => {
  const features = [
    'Barcode Scanning',
    'Over 1M Products Database',
    'Expert Health Scoring (0–100)',
    'Harmful Additive Detection',
    'Seed Oil & Toxin Flagging',
    'Independently Lab-Tested Data',
    'Personalized Recommendations',
    'Holistic Expert-Backed System',
    'No Affiliate Links or Ads',
    '10,000+ Healthy Restaurants',
  ];

  const support = [
    [true, true, true],
    [true, true, true],
    [true, 'partial', false],
    [true, 'partial', false],
    [true, false, false],
    [true, false, false],
    [true, 'partial', false],
    [true, false, false],
    [true, false, false],
    [true, false, false],
  ];

  const renderCell = (val, highlight) => {
    const base = "flex justify-center items-center";
    if (val === true) return (
      <div className={base}>
        <div className={`w-7 h-7 rounded-full flex items-center justify-center ${highlight ? 'bg-white' : 'bg-[#253612]'}`}>
          <svg className={`w-4 h-4 ${highlight ? 'text-[#253612]' : 'text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>
    );
    if (val === 'partial') return (
      <div className={base}>
        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
          <div className="w-3 h-0.5 bg-white/60 rounded-full"></div>
        </div>
      </div>
    );
    return (
      <div className={base}>
        <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
          <svg className="w-4 h-4 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
      </div>
    );
  };

  return (
    <section id="comparison" className="py-24 px-6 bg-[#253612]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Olive Food Scanner App vs. The Rest
          </h2>
          <p className="text-lg text-white/60 font-medium max-w-2xl mx-auto">
            See why thousands of parents choose Olive over other food scanner apps.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden border border-white/10">
          {/* Column headers */}
          <div className="grid grid-cols-4 bg-white/5">
            <div className="p-5">
              <p className="text-sm font-semibold text-white/40">Feature</p>
            </div>
            {[
              { name: 'Olive', highlight: true },
              { name: 'Yuka', highlight: false },
              { name: 'Open Food Facts', highlight: false },
            ].map((c) => (
              <div key={c.name} className={`p-5 text-center ${c.highlight ? 'bg-white/10' : ''}`}>
                <p className="font-bold text-white text-sm">{c.name}</p>
                {c.highlight && <p className="text-[10px] text-white/50 mt-0.5 uppercase tracking-wider">Recommended</p>}
              </div>
            ))}
          </div>

          {/* Rows */}
          {features.map((feature, rowIndex) => (
            <div
              key={feature}
              className={`grid grid-cols-4 items-center border-t border-white/5 ${rowIndex % 2 === 0 ? 'bg-transparent' : 'bg-white/3'}`}
            >
              <div className="p-4">
                <p className="text-sm font-medium text-white/80">{feature}</p>
              </div>
              {support[rowIndex].map((val, colIndex) => (
                <div key={colIndex} className={`p-4 ${colIndex === 0 ? 'bg-white/5' : ''}`}>
                  {renderCell(val, colIndex === 0)}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#253612] text-base font-bold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:-translate-y-0.5 duration-200">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Download for iOS
          </a>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
