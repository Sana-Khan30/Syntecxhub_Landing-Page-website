import React from 'react';

const Stats = () => {
  const stats = [
    { label: "Active Users", value: "2M+", target: 2 },
    { label: "Transactions", value: "$40B+", target: 40 },
    { label: "Countries", value: "120+", target: 120 },
    { label: "Support", value: "24/7", target: 24 }
  ];

  return (
    <section className="py-16 bg-[#1565C0] text-white">
      <div className="container mx-auto px-6 md:px-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="stat-item space-y-2">
              <h3 className="text-4xl md:text-5xl font-extrabold font-['Montserrat'] bg-clip-text text-transparent bg-linear-to-b from-white to-blue-300">
                {stat.value}
              </h3>
              <p className="text-blue-100 text-sm font-medium uppercase tracking-widest opacity-80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;