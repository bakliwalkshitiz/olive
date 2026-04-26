import React from 'react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Megan L.",
      text: "Olive has completely changed the way I shop for my family. I feel confident knowing exactly what's in our food before it ever hits our pantry."
    },
    {
      name: "Tina B.",
      text: "Meal planning used to be stressful. Now I scan, get recommendations, and feel great about what my kids are eating. It's that easy."
    },
    {
      name: "Lila M.",
      text: "After just a week of using Olive, I feel more in control of my family's nutrition than ever before. It's empowering to make informed choices so quickly."
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#253612]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
            Real Mothers.{' '}
            <span className="text-[#a8d5a2]">Real Results.</span>
          </h2>
          <p className="text-lg text-white/70 font-medium">
            Join thousands of satisfied parents who trust Olive to help them make healthier choices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white/8 backdrop-blur-sm border border-white/10 rounded-3xl p-8 flex flex-col gap-5 hover:bg-white/12 transition-colors duration-200">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-lg font-medium leading-relaxed text-white/90 flex-1">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
                  {review.name[0]}
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{review.name}</p>
                  <p className="text-white/50 text-xs">Verified Olive user</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a href="#" className="inline-flex items-center gap-2 text-white/70 hover:text-white font-medium underline underline-offset-4 transition-colors text-sm">
            read all 3,147+ reviews →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
