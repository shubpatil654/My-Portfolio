import React from 'react';
import serviceUiux from '../assets/projects/service-uiux.png';
import serviceProduct from '../assets/projects/service-product.png';
import serviceGraphic from '../assets/projects/service-graphic.png';
import serviceBranding from '../assets/projects/service-branding.png';
import serviceVideo from '../assets/projects/service-video.png';
import servicePhotography from '../assets/projects/service-photography.png';

export default function Services() {
  const services = [
    { title: 'UI/UX Design', image: serviceUiux },
    { title: 'Product Design', image: serviceProduct },
    { title: 'Graphic Design', image: serviceGraphic },
    { title: 'Logo & Branding', image: serviceBranding },
    { title: 'Video Editing', image: serviceVideo },
    { title: 'Photography', image: servicePhotography },
  ];

  return (
    <section className="pt-8 pb-20 md:pb-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col xl:flex-row items-start xl:items-center gap-8 xl:gap-14">
          
          {/* Left Title Column */}
          <div className="shrink-0 text-left xl:w-80">
            <div className="text-[11px] font-bold text-slate-400 tracking-[0.2em] uppercase mb-2">
              WHAT I DO
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0B1020] tracking-tight leading-[1.08]">
              Design across <br />
              multiple mediums
            </h2>
          </div>

          {/* Right 6 Service Cards Grid */}
          <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="group relative rounded-[22px] overflow-hidden shadow-2xs hover:shadow-md transform hover:-translate-y-1 transition-all duration-300 bg-transparent flex items-center justify-center cursor-pointer"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-auto object-contain block transform group-hover:scale-[1.03] transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
