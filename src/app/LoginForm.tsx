export default function LoginForm() {
  return (
    <form className="flex flex-col gap-6 w-full">
      <select
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
        required
      >
        <option value="">-- Choisir un profil --</option>
        <option value=" patient">Patient</option>
        <option value="medecin">Médecin</option>
      </select>

      <input
        type="email"
        placeholder="Adresse email"
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
        required
      />

      <input
        type="password"
        placeholder="Mot de passe"
        className="border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-400 text-2xl"
        required
      />

      <button
        type="submit"
        className="bg-[#0d6b88] text-white font-bold py-4 rounded-lg hover:bg-[#65a2b4] transition text-2xl"
      >
        Se connecter
      </button>
    </form>
  );
}
