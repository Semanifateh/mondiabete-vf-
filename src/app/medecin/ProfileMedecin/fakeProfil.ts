// src/api/fakeProfil.ts

export const fakeGetProfil = async () => {
  return {
    name: "Dr. fateh semani",
    title: "Cardiologue",
    email: "jean.dupont@example.com",
    phone: "+33 6 14 14 14 14",
    location: "Paris, France",
    bio: "Spécialiste en diabétologie-endocrinologie avec plus de 10 ans d'expérience. Passionné par les innovations médicales et les soins personnalisés pour chaque patient.",
    specialties: ['Diabétologie', 'Endocrinologie', 'Éducation thérapeutique', 'Nutrition'],
    degrees: [
      { year: "2012", title: "Spécialisation en Diabétologie", institution: "Hôpital Bichat" },
      { year: "2015", title: "Doctorat en Médecine", institution: "Université de Paris" },
      { year: "2018", title: "Certification en Éducation Thérapeutique du Diabète", institution: "Société Francophone du Diabète" }
    ]
  };
};

