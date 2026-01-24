import React from "react";

const About = () => {
  return (
    <section
      id="apropos"
      className="relative py-28 px-6 lg:px-16 overflow-hidden"
      style={{
        backgroundImage: "url(/bg.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2b145a]/90 via-[#432279]/85 to-[#12002b]/90"></div>

      {/* Soft light shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT – IMAGE */}
        <div className="hidden lg:flex justify-center">
          <img
            src="/Frame66.png"
            alt="Kaf8 App"
            className="w-[340px] xl:w-[420px] drop-shadow-2xl animate-float"
          />
        </div>

        {/* RIGHT – CONTENT */}
        <div className="text-white">

          {/* Badge */}
          <span className="inline-block mb-6 px-5 py-2 text-sm font-semibold rounded-full bg-white/10 backdrop-blur border border-white/20">
            🚀 À propos de Kaf8
          </span>

          {/* Title */}
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-10 leading-tight">
            Une histoire née d’un <br />
            <span className="text-cyan-300">besoin réel</span>
          </h2>

          {/* Glass Card */}
          <div className="space-y-6 text-base lg:text-lg leading-relaxed bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-xl">

            <p>
              Tout a commencé lorsque <span className="font-semibold text-cyan-300">
              Marc GONCALVES, CEO de Kaf8</span> a voulu organiser son déménagement.
              Il s’est rapidement rendu compte de la difficulté à trouver un
              prestataire fiable, transparent et accessible.
            </p>

            <p>
              Malgré l’existence de services de transport de qualité, ceux-ci restent
              peu visibles et difficiles d’accès pour le client lambda. C’est ainsi
              qu’est née l’idée de rassembler sur une même plateforme des prestataires
              professionnels et particuliers.
            </p>

            <p>
              Aujourd’hui, des <span className="text-cyan-300 font-semibold">
              conducteurs de vélo, scooter, véhicule, camionnette, dépanneuse ou semi-remorque
              </span> nous font confiance à travers l’Europe et au-delà.
            </p>

            <p>
              La solution Kaf8 permet à chaque prestataire de fixer un tarif juste,
              basé sur sa position, le moyen de transport, la météo et les conditions
              de circulation, tout en respectant la clientèle.
            </p>

            <p className="font-semibold text-cyan-300">
              Kaf8 est une communauté qui grandit grâce à vous.
            </p>

            <p className="font-bold text-lg">
              Kaf8, c’est la force d’un réseau.
            </p>
          </div>
        </div>
      </div>

      {/* MOBILE IMAGE */}
      <div className="relative lg:hidden flex justify-center mt-16">
        <img
          src="/Frame66.png"
          alt="Kaf8 App"
          className="w-72 drop-shadow-2xl animate-float"
        />
      </div>
    </section>
  );
};

export default About;
