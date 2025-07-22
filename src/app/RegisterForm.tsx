import { useState } from "react";

export default function RegisterForm() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [confirmer, setConfirmer] = useState("");
  const [adresse, setAdresse] = useState("");
  const [mobile, setMobile] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (motDePasse !== confirmer) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }

    // Simulation d'envoi des données (à remplacer plus tard par une API)
    console.log({
      nom,
      prenom,
      email,
      motDePasse,
      adresse,
      mobile,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
      <input
        type="text"
        placeholder="Nom *"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        required
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="text"
        placeholder="Prénom *"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
        required
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="email"
        placeholder="Adresse email *"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="password"
        placeholder="Mot de passe *"
        value={motDePasse}
        onChange={(e) => setMotDePasse(e.target.value)}
        required
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="password"
        placeholder="Confirmer le mot de passe *"
        value={confirmer}
        onChange={(e) => setConfirmer(e.target.value)}
        required
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="text"
        placeholder="Adresse"
        value={adresse}
        onChange={(e) => setAdresse(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <input
        type="tel"
        placeholder="Numéro de mobile"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
      />

      <button
        type="submit"
        className="bg-green-600 text-white font-bold py-4 rounded-lg hover:bg-green-700 transition"
      >
        S'inscrire
      </button>
    </form>
  );
}

