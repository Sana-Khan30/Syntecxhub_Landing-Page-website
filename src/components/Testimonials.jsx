import React from 'react';

const Testimonials = () => {
  const reviews = [
    { name: "John D.", text: "This bank made managing my finances effortless! The UI is incredible.", role: "CEO @ Tech" },
    { name: "Sarah K.", text: "The security features give me peace of mind. Best banking app out there.", role: "Lead Designer" },
    { name: "Mike R.", text: "Instant transfers and zero hidden fees. Exactly what I was looking for.", role: "Freelancer" },
    { name: "Anna L.", text: "Support is top-notch. They helped me set up my IRA in minutes.", role: "Investor" }
  ];

  return (
    <section className="py-32 bg-[#1565C0] dark:bg-gray-800 overflow-hidden relative">
      <div className="container mx-auto px-6 md:px-20 mb-16 text-white text-center">
        <h2 className="text-4xl font-bold font-montserrat">Trusted by Millions</h2>
      </div>

      <div className="testimonial-stage relative w-full flex">
        <div className="testimonial-track flex gap-8 px-6">
          {[...reviews, ...reviews].map((rev, i) => (
            <div key={i} className="min-w-[320px] md:min-w-112.5 bg-white/10 dark:bg-gray-700/50 backdrop-blur-md p-10 rounded-[40px] border border-white/20 dark:border-gray-600">
              <div className="text-[#FFC107] mb-4 flex gap-1">★★★★★</div>
              <p className="text-white text-lg italic mb-8">"{rev.text}"</p>
              <div>
                <p className="font-bold text-white">{rev.name}</p>
                <p className="text-xs text-[#B3E5FC] uppercase tracking-widest">{rev.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;