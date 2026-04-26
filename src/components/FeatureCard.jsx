import React from 'react';

const FeatureCard = ({ title, description, icon }) => {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col gap-4 border border-black/5 h-full">
      <div className="w-14 h-14 bg-[var(--color-background)] rounded-2xl flex items-center justify-center text-[var(--color-primary)] mb-2">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-[var(--color-primary)] tracking-tight">{title}</h3>
      <p className="text-[var(--color-primary)]/70 leading-relaxed font-medium">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
