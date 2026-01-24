import React from "react";

const ServiceProviders = () => {
  return (
    <section className="relative bg-white py-24 px-6 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center max-w-3xl mx-auto mb-16">

  {/* Badge */}
  <span className="inline-block mb-6 px-5 py-2 text-sm font-semibold text-red-600 bg-red-100 rounded-full animate-pulse">
    🌍 Services locaux & rapides
  </span>

  {/* Title */}
  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
    <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
      Des dizaines de prestations
    </span>
    <br />
    disponibles chaque jour
    <br />
    <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-red-700">
      dans votre région
    </span>
  </h2>

  {/* Description */}
  <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
    Livraison, transport, courses et services de proximité.
    Trouvez rapidement un prestataire fiable autour de vous,
    en quelques clics.
  </p>
</div>


        {/* DESKTOP GRID */}
        <div className="hidden lg:grid grid-cols-3 gap-6 max-h-[620px]">

          {/* COLUMN 1 */}
          <div className="grid grid-rows-2 gap-6">
            <ImageCard src="/cutton.png" alt="Livreur colis" />
            <ImageCard src="/delever.png" alt="Livraison utilitaire" />
          </div>

          {/* COLUMN 2 */}
          <ImageCard src="/cycle.png" alt="Livraison à vélo" tall />

          {/* COLUMN 3 */}
          <ImageCard src="/room.png" alt="Livraison à domicile" tall />

        </div>

        {/* MOBILE GRID */}
        <div className="lg:hidden grid grid-cols-2 gap-4 mt-8">
          <ImageCard src="/cutton.png" />
          <ImageCard src="/cycle.png" tall />
          <ImageCard src="/delever.png" />
          <div className="col-span-2">
            <ImageCard src="/room.png" height="h-64" />
          </div>
        </div>

      </div>
    </section>
  );
};

/* Reusable Image Card */
const ImageCard = ({ src, alt = "", tall, height }) => (
  <div
    className={`
      relative rounded-3xl overflow-hidden group
      ${tall ? "row-span-2" : ""}
      ${height ? height : "h-full"}
    `}
  >
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    />

    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition"></div>
  </div>
);

export default ServiceProviders;
