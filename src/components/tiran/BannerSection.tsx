import React from 'react';

export const BannerSection: React.FC = () => {
  return (
    <section className="relative w-full h-[40vh] min-h-[300px] max-h-[500px] my-16 overflow-hidden">
      <img
        src="/assets/tiran/harbour_dining.jpg"
        alt="TIRAN Panoramic Harbour Dining Room"
        className="w-full h-full object-cover object-center filter brightness-90 saturate-[0.9]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#120303]/60 via-transparent to-[#120303]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120303] via-transparent to-[#120303]" />
    </section>
  );
};
