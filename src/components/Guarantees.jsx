import React from "react";
import { ShieldCheck, Clock, BadgeCheck } from "lucide-react";

const guarantees = [
  {
    title: "Sécurité",
    description:
      "La sécurité est notre priorité. Nous privilégions l’honnêteté, la fiabilité et le respect dans chaque prestation.",
    icon: ShieldCheck,
  },
  {
    title: "Ponctualité",
    description:
      "La ponctualité est une règle d’or. Chaque service est organisé avec rigueur et flexibilité si nécessaire.",
    icon: Clock,
  },
  {
    title: "Assurance",
    description:
      "Un service disponible 24h/24 avec des prestataires notés après chaque mission pour garantir la qualité.",
    icon: BadgeCheck,
  },
];

const Guarantees = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
          Nos <span className="text-red-600">garanties</span>
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-14">
          Des engagements forts pour vous offrir une expérience fiable, rapide
          et sécurisée.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {guarantees.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group bg-gray-50 rounded-3xl p-8 text-center
                           transition-all duration-300 hover:bg-white
                           hover:shadow-xl hover:-translate-y-2"
              >
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-red-100
                                flex items-center justify-center
                                group-hover:bg-red-600 transition">
                  <Icon className="w-8 h-8 text-red-600 group-hover:text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Guarantees;
