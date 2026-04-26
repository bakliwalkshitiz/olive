import React from 'react';
import avocadoScan from '../assets/avocado_scan.png';

const Features = () => {
  return (
    <section id="features" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#253612] tracking-tight">
              How the Olive Food Scanner App Works
            </h2>
            <span className="text-5xl">🥑</span>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Scan & Detect */}
          <div className="bg-[#f5f5f3] rounded-3xl p-6 flex flex-col">
            <h3 className="text-lg font-bold text-[#253612] mb-4">Scan &amp; Detect</h3>
            {/* Visual: Avocado with scanner frame */}
            <div className="flex-1 flex items-center justify-center mb-6 relative min-h-[200px]">
              <div className="relative">
                {/* Scanner frame corners */}
                <div className="absolute inset-0 z-10 pointer-events-none">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gray-400 rounded-tl-lg"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gray-400 rounded-tr-lg"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gray-400 rounded-bl-lg"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gray-400 rounded-br-lg"></div>
                  {/* Scan line */}
                  <div className="absolute top-1/2 left-2 right-2 h-0.5 bg-green-500 shadow-[0_0_6px_2px_rgba(34,197,94,0.5)]"></div>
                </div>
                {/* Dots top */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                </div>
                <img src={avocadoScan} alt="Avocado with barcode scanner" className="w-36 h-36 object-contain" />
              </div>
            </div>
            <p className="text-sm text-[#253612]/70 leading-relaxed">
              When you open Olive simply scan the barcode to instantly detect product ingredients. Olive's intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan.
            </p>
          </div>

          {/* Card 2: Data Analysis */}
          <div className="bg-[#f5f5f3] rounded-3xl p-6 flex flex-col">
            <h3 className="text-lg font-bold text-[#253612] mb-4">Data Analysis &amp; Validation</h3>
            {/* Visual: horizontal product cards */}
            <div className="flex-1 flex flex-col gap-3 mb-6 min-h-[200px]">
              {/* Scrolling product row */}
              <div className="flex gap-2 overflow-hidden">
                {['🫙','🥜','🧀','🫐','🥗'].map((emoji, i) => (
                  <div key={i} className="shrink-0 w-16 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center text-2xl border border-black/5">
                    {emoji}
                  </div>
                ))}
              </div>
              {/* Safe to consume pill */}
              <div className="flex justify-center mt-2">
                <div className="flex items-center gap-2 bg-white border border-[#386641]/30 rounded-full px-4 py-2 shadow-sm">
                  <div className="w-4 h-4 rounded-full bg-[#386641] flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-[#253612]">Safe to consume</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-[#253612]/70 leading-relaxed">
              After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess.
            </p>
          </div>

          {/* Card 3: Actionable Insights */}
          <div className="bg-[#f5f5f3] rounded-3xl p-6 flex flex-col">
            <h3 className="text-lg font-bold text-[#253612] mb-4">Actionable Insights &amp; Recommendations</h3>
            {/* Visual: overlapping product images + meal name pills */}
            <div className="flex-1 flex flex-col gap-2 mb-6 min-h-[200px] relative">
              {/* Meal name pills scrolling */}
              {['Mediterranean Quinoa Salad', 'Veggie Spaghetti Squash', 'Chhole (Chickpea Curry)', 'Lentil and Spinach Soup', 'Stuffed Bell Peppers'].map((meal, i) => (
                <div key={i} className="bg-white rounded-full px-3 py-1.5 text-xs font-medium text-[#253612] shadow-sm border border-black/5 truncate max-w-[90%]"
                  style={{ marginLeft: i % 2 === 0 ? '0' : 'auto', marginRight: i % 2 === 0 ? 'auto' : '0' }}>
                  {meal}
                </div>
              ))}
            </div>
            <p className="text-sm text-[#253612]/70 leading-relaxed">
              Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health &amp; nutrition.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a href="#" className="inline-flex items-center gap-3 px-8 py-4 bg-[#253612] text-white text-base font-semibold rounded-full hover:bg-[#386641] transition-all shadow-lg hover:-translate-y-0.5 duration-200">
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

export default Features;
