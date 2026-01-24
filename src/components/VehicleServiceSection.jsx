import React from "react";

const VehicleServiceSection = () => {
  return (
    <section
      id="telecharger"
      className="relative w-full py-20 px-4 bg-gradient-to-b from-gray-100 to-white overflow-hidden"
    >
      <div className="relative w-full max-w-7xl mx-auto">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">

          {/* LEFT CONTENT */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Enregistrez le <br />
              <span className="text-red-600">service de véhicule</span> <br />
              parfait pour votre <br />
              entreprise
            </h2>

            <p className="text-gray-600 text-lg max-w-xl mx-auto md:mx-0 mb-10">
              Gérez vos services, suivez les véhicules et améliorez la performance
              de votre entreprise avec une application simple et puissante.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <a className="flex items-center justify-center bg-black text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition">
                <img src="/Vector.png" alt="App Store" className="w-8 h-8" />
                <div className="ml-3 text-left">
                  <div className="text-xs opacity-80">Télécharger sur</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </a>

              <a href="https://play.google.com/store/apps/details?id=com.kaf8.deliveryapp" target="_blank"  
                 className="flex items-center justify-center bg-black text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition">
                <img src="/GooglePlay.png" alt="Google Play" className="w-8 h-8" />
                <div className="ml-3 text-left">
                  <div className="text-xs opacity-80">Disponible sur</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </a>
            </div>
          </div>

         {/* RIGHT IMAGE */}
          <div className="flex-1 relative flex justify-center md:justify-end">
            <img
              src="/cars.png"
              alt="cars"
              className="
                w-full
                max-w-none
                scale-110
                md:scale-125
                lg:scale-[1.4]
                translate-x-0
                md:-translate-x-10
                lg:-translate-x-16
                drop-shadow-2xl
                animate-float
              "
            />
          </div>




        </div>
      </div>
    </section>
  );
};

export default VehicleServiceSection;
