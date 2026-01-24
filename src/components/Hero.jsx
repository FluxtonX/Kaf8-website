import React from "react";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[url('/Rectangle160.png')] bg-no-repeat bg-bottom">
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/70 to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-16 py-24 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT – TEXT */}
        <div className="text-center lg:text-left">
          <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold text-red-600 bg-red-100 rounded-full">
            🚀 Nouvelle génération de livraison
          </span>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            La meilleure solution <br />
            de livraison en <span className="text-red-600">2026</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 mb-10">
            Essayez <span className="font-semibold text-gray-800">Kaf8</span>, 
            gérez vos livraisons plus vite, plus simplement et en toute confiance.
          </p>

          {/* STORE BUTTONS – DESKTOP */}
          <div className="hidden lg:flex gap-4">
            <a className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition">
              <img src="/Vector.png" alt="App Store" className="w-8 h-8" />
              <div className="text-left">
                <div className="text-xs opacity-80">Télécharger sur</div>
                <div className="text-sm font-semibold">App Store</div>
              </div>
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=com.kaf8.deliveryapp"
              className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
            >
              <img src="/GooglePlay.png" alt="Google Play" className="w-8 h-8" />
              <div className="text-left">
                <div className="text-xs opacity-80">Disponible sur</div>
                <div className="text-sm font-semibold">Google Play</div>
              </div>
            </a>
          </div>
        </div>

        {/* RIGHT – PHONE IMAGE */}
        <div className="flex justify-center lg:justify-end">
          <img
            src="/phoneframe.png"
            alt="Kaf8 App"
            className="
              w-[260px]
              sm:w-[300px]
              lg:w-[360px]
              xl:w-[420px]
              drop-shadow-2xl
              animate-float
            "
          />
        </div>
      </div>

      {/* STORE BUTTONS – MOBILE */}
      <div className="relative lg:hidden max-w-sm mx-auto px-6 pb-16 flex flex-col gap-4">
        <a className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-xl shadow-lg">
          <img src="/Vector.png" alt="App Store" className="w-8 h-8" />
          <div className="text-left">
            <div className="text-xs opacity-80">Télécharger sur</div>
            <div className="text-sm font-semibold">App Store</div>
          </div>
        </a>

        <a className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-xl shadow-lg">
          <img src="/GooglePlay.png" alt="Google Play" className="w-8 h-8" />
          <div className="text-left">
            <div className="text-xs opacity-80">Disponible sur</div>
            <div className="text-sm font-semibold">Google Play</div>
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
