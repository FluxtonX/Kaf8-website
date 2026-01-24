import React from "react";

const Features = () => {
  return (
    <section className="relative bg-white py-20 px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Ce que <span className="text-red-600">Kaf8</span> vous permet de faire
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Avec sa vocation européenne, Kaf8 simplifie la recherche de prestataires
            de transport et de livraison partout en Europe.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">

          {/* LEFT FEATURES */}
          <div className="space-y-10">
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                🚚 Trouver des prestataires
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Accédez à une large bibliothèque de prestataires dans votre région
                partout en Europe, contactez-les directement ou publiez une annonce
                correspondant à votre besoin.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                💼 Devenir prestataire
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Particulier ou entreprise, transformez votre moyen de transport
                en source de revenus et gagnez en visibilité sur la plateforme.
              </p>
            </div>
          </div>

          {/* PHONE IMAGE */}
          <div className="flex justify-center relative">
            <img
              src="/phone2.png"
              alt="Kaf8 App Interface"
              className="
                w-[260px]
                sm:w-[320px]
                lg:w-[360px]
                xl:w-[420px]
                drop-shadow-2xl
                animate-float
              "
            />
          </div>

          {/* RIGHT FEATURE */}
          <div className="space-y-10">
            <div className="p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                🌍 Suivi des livraisons internationales
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Enregistrez vos clients et offrez-leur un suivi en temps réel de leurs
                colis à l’international, jusqu’à destination, grâce à notre système
                de tracking avancé.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
