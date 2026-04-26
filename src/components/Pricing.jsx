import React from 'react';

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#253612] tracking-tight mb-4">
            Healthy Choices. Honest Pricing.
          </h2>
        </div>

        {/* Two side-by-side cards (no toggle) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Monthly */}
          <div className="rounded-3xl border-2 border-gray-200 bg-[#eef0eb] p-8 flex flex-col gap-6">
            <div>
              <p className="text-xs font-bold text-[#253612]/50 uppercase tracking-widest mb-3">Monthly</p>
              <div className="flex items-end gap-1">
                <span className="text-5xl font-black text-[#253612]">$9</span>
                <span className="text-lg text-[#253612]/50 mb-1.5">/month</span>
              </div>
            </div>
            <ul className="space-y-3 flex-1">
              {['Unlimited Scans', 'Unlimited Database Searches', 'Comprehensive Lab-Testing Data'].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#253612] flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-[#253612]">{f}</span>
                </li>
              ))}
            </ul>
            <a href="#"
              className="block text-center py-3.5 rounded-full font-bold text-sm bg-white border-2 border-[#253612] text-[#253612] hover:bg-[#253612] hover:text-white transition-all duration-200">
              Subscribe
            </a>
          </div>

          {/* Yearly — dark, highlighted */}
          <div className="rounded-3xl bg-[#253612] p-8 flex flex-col gap-6 relative overflow-hidden">
            <div className="absolute top-5 right-5">
              <span className="bg-[#a8d5a2] text-[#253612] text-xs font-black px-3 py-1 rounded-full">SAVE 60%</span>
            </div>
            <div>
              <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-3">Yearly</p>
              <div className="flex items-end gap-1">
                <span className="text-5xl font-black text-white">$4</span>
                <span className="text-lg text-white/50 mb-1.5">/month</span>
              </div>
              <p className="text-green-300 text-sm mt-1 font-semibold">Get 7 months free</p>
            </div>
            <ul className="space-y-3 flex-1">
              {['Everything in monthly plan', 'Get 7 months free', '60% Savings'].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-white">{f}</span>
                </li>
              ))}
            </ul>
            <a href="#"
              className="block text-center py-3.5 rounded-full font-bold text-sm bg-white text-[#253612] hover:bg-gray-100 transition-all duration-200">
              Subscribe
            </a>
          </div>
        </div>

        {/* Independent callout */}
        <div className="mt-10 text-center py-8 border-t border-gray-100">
          <p className="text-sm font-semibold text-[#253612]/50 uppercase tracking-widest mb-2">100% Independent. Always.</p>
          <p className="text-[#253612]/70 font-medium max-w-lg mx-auto">
            We never monetize through brand deals, affiliate links, or ads — so you can trust our recommendations are always aligned with our users.
          </p>
        </div>

        <div className="text-center mt-6">
          <a href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#253612] text-white font-bold rounded-full hover:bg-[#386641] transition-all shadow-lg hover:-translate-y-0.5 duration-200">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Sign up for Olive today
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
