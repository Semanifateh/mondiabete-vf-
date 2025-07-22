"use client";

import RegisterForm from "../RegisterForm";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#e3e4e4] via-white to-[#82ddb0] px-4 pb-24"  >
      <h1 className="text-5xl font-extrabold text-[#064d52] mb-10 mt-25">
        Créez votre compte
      </h1>
      <div className="bg-white rounded-2xl shadow-xl p-12 w-full max-w-xl">
        <RegisterForm />
        <p className="mt-6 text-center text-gray-700 text-lg">
          Vous avez déjà un compte ?{" "}
          <Link href="/">
            <span className="text-blue-600 hover:underline font-bold">
              Connectez-vous
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}

