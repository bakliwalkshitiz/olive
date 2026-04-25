import React from 'react';

const stats = [
  { value: '200,000+', label: 'Active families' },
  { value: '1M+',      label: 'Products in database' },
  { value: '10,000+',  label: 'Healthy restaurants' },
  { value: '4.9 ★',    label: 'App Store rating' },
  { value: '3,147+',   label: 'Five-star reviews' },
];

const StatsBar = () => (
  <section className="bg-[#253612] py-10 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <span className="text-3xl font-black text-white tracking-tight">{value}</span>
            <span className="text-sm text-white/60 font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsBar;
