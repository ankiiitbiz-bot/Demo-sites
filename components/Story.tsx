import React from 'react';

const Story: React.FC = () => {
  return (
    <section id="story" className="py-20 md:py-32 bg-white overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="w-full md:w-1/2 order-2 md:order-1">
            <h2 className="text-4xl md:text-6xl font-serif text-bear-brown font-bold mb-6">
              Made with Love in the San Juans.
            </h2>
            <div className="space-y-6 text-lg text-bear-slate font-sans leading-relaxed">
              <p>
                Coffee Bear isn't just a coffee shop; it's a gathering place carved into the heart of the mountains. 
                Whether you're a local starting your shift, a thru-hiker on the Colorado Trail, or a family 
                exploring the Alpine Loop, you have a place here.
              </p>
              <p>
                We believe that high altitude deserves high quality. That's why we partner with Kaladi Brothers 
                to bring you rich, consistent roasts that stand up to the thin air, and why our baking team 
                starts before dawn to fill the case with fresh goodness.
              </p>
              <p className="font-serif italic text-bear-brown text-xl">
                "Come for the coffee, stay for the view."
              </p>
            </div>
            <div className="mt-8">
               <img src="https://picsum.photos/id/431/400/100" alt="Latte Art" className="h-24 object-cover rounded-lg opacity-80" />
            </div>
          </div>

          {/* Image Grid */}
          <div className="w-full md:w-1/2 order-1 md:order-2 grid grid-cols-2 gap-4">
            <img 
              src="https://picsum.photos/id/425/600/800" 
              alt="Coffee Bear Interior" 
              className="w-full h-64 md:h-80 object-cover rounded-lg transform translate-y-8"
            />
             <img 
              src="https://picsum.photos/id/30/600/800" 
              alt="Coffee Mugs with View" 
              className="w-full h-64 md:h-80 object-cover rounded-lg transform -translate-y-8"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Story;