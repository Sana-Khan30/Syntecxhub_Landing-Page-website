import React from 'react';

const CTA = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6 md:px-20">
        <div className="cta-container relative overflow-hidden bg-linear-to-br from-[#1565C0] to-[#42A5F5] rounded-[60px] p-12 md:p-24 text-center text-white">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-10">
            <h2 className="font-montserrat text-4xl md:text-6xl font-extrabold leading-tight">
              Ready to take the <br /> next step?
            </h2>
            <p className="text-blue-100 text-lg opacity-90">
              Join 2M+ users who are already building their financial future.
              Get your card in 3-5 business days.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter email address"
                className="flex-1 px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 outline-none text-white placeholder:text-blue-100 focus:bg-white/20 transition-all"
              />
              <button className="px-8 py-4 bg-white text-[#1565C0] font-extrabold rounded-2xl hover:bg-blue-50 transition-colors duration-300 shadow-xl shadow-blue-900/20 focus:outline-2 focus:outline-blue-500" aria-label="Join our banking services now">
                Join Now
              </button>
            </form>
            <p className="text-xs text-blue-200">No credit card required to start. SSL Secured.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;