import React from 'react';

const meals = [
  'Veggie Spaghetti Squash',
  'Chhole (Chickpea Curry)',
  'Lentil and Spinach Soup',
  'Stuffed Bell Peppers with Rice',
  'Mediterranean Quinoa Salad',
  'Avocado Toast with Eggs',
  'Sweet Potato Buddha Bowl',
  'Turmeric Cauliflower Rice',
  'Black Bean Tacos',
  'Zucchini Noodles with Pesto',
];

const MealTag = ({ name }) => (
  <div className="flex items-center gap-2 bg-white rounded-full px-5 py-2.5 shadow-sm border border-black/5 shrink-0">
    <span className="text-sm font-semibold text-[#253612] whitespace-nowrap">{name}</span>
  </div>
);

const Marquee = () => {
  // Duplicate the list so the animation loops seamlessly
  const doubled = [...meals, ...meals];

  return (
    <section className="py-10 bg-[#eef0eb] overflow-hidden border-y border-black/5">
      <div className="relative">
        {/* Top row — scrolls left */}
        <div className="flex gap-4 mb-4">
          <div className="marquee-track gap-4 flex">
            {doubled.map((meal, i) => (
              <MealTag key={`top-${i}`} name={meal} />
            ))}
          </div>
        </div>
        {/* Bottom row — scrolls right (reverse) */}
        <div className="flex gap-4">
          <div className="marquee-track-reverse gap-4 flex">
            {[...doubled].reverse().map((meal, i) => (
              <MealTag key={`bot-${i}`} name={meal} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Marquee;
