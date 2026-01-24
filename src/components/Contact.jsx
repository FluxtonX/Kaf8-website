import React, { useState } from "react";
import { Phone, Mail, Facebook, Instagram } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("https://api.kaf8.org/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error("Erreur lors de l'envoi");
    }

    alert("Message envoyé avec succès ✅");

    // reset form
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  } catch (error) {
    alert("Erreur ❌, veuillez réessayer");
    console.error(error);
  }
};


  return (
    <>
      {/* ================= DOWNLOAD APP ================= */}
      <section className="relative bg-gradient-to-br from-[#432279] to-[#6b3cc9] py-20 px-6">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">
            Téléchargez l’application <br />
            <span className="text-cyan-300">Kaf8 dès maintenant</span>
          </h2>

          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
            Accédez rapidement à des prestataires fiables partout en Europe.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-xl hover:scale-105 transition">
              <img src="/Vector.png" className="w-6" />
              <div className="text-left">
                <p className="text-xs">Disponible sur</p>
                <p className="font-semibold">App Store</p>
              </div>
            </button>

            <button className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-xl hover:scale-105 transition">
              <a href="https://play.google.com/store/apps/details?id=com.kaf8.deliveryapp" target="_blank">
              <img src="/GooglePlay.png" className="w-6" />
              <div className="text-left">
                <p className="text-xs">Disponible sur</p>
                <p className="font-semibold">Google Play</p>
              </div>
              </a>
            </button>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="bg-gray-50 py-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* FORM */}
          <div className="bg-white p-8 lg:p-10 rounded-3xl shadow-xl">
            <h3 className="text-3xl font-bold mb-6 text-gray-900">
              Nous contacter
            </h3>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-600 outline-none"
              />

              <input
                type="email"
                name="email"
                placeholder="Adresse e-mail"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-600 outline-none"
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Votre message..."
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-600 outline-none resize-none"
              />

              <button
                type="submit"
                className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
              >
                Envoyer le message
              </button>
            </form>
          </div>

          {/* INFO CARD */}
          <div className="relative bg-gradient-to-br from-purple-600 to-indigo-700 text-white p-10 rounded-3xl shadow-xl">
            <h3 className="text-4xl font-bold mb-6">Kaf8</h3>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <Phone />
                <span>+32 484 02 02 82</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail />
                <span>contact@kaf8.org</span>
              </div>
            </div>

            <p className="text-white/80 mb-10">
              Notre équipe vous répond rapidement pour toute demande
              d’information ou de partenariat.
            </p>

            <div className="flex gap-4">
              <a href="https://web.facebook.com/Yourdeliverydatabank/" 
              target="_blank"
              className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition">
                <Facebook />
              </a>
              <a className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition">
                <Instagram />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
           <footer className="relative overflow-hidden text-base">
        {/* Dégradé de fond */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 opacity-90" />

        {/* Effet glass */}
        <div className="relative backdrop-blur-xl bg-white/10 border-t border-white/20">
          <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6 text-white">

            {/* Liens */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center">
              <button className="hover:text-yellow-300 transition duration-300">
                Mentions légales & CGU
              </button>
              <button className="hover:text-yellow-300 transition duration-300">
                Politique de confidentialité
              </button>
            </div>

            {/* Séparateur mobile */}
            <div className="block md:hidden w-24 h-px bg-white/30" />

            {/* Copyright */}
            <p className="opacity-80 text-center">
              © 2026 <span className="font-semibold text-white">kaf8.org</span> — Tous droits réservés
            </p>
          </div>
        </div>
      </footer>

    </>
  );
};

export default Contact;
