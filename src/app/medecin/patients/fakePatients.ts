// fakePatients.ts
export interface Patient {
  code: string;
  nom: string;
  prenom: string;
  naissance: string;
  NSS: string;
}

function creerPatient(code: number, nom: string, prenom: string, naissance: string, NSS: string): Patient {
  return {
    code: `P${code.toString().padStart(3, "0")}`,
    nom,
    prenom,
    naissance,
    NSS,
  };
}

const patientsData: Patient[] = [
  creerPatient(1, "Dupont", "Jean", "1980-04-12", "123584554"),
  creerPatient(2, "Zahir", "Fatima", "1975-09-23", "6464231651"),
  creerPatient(3, "Leclerc", "Marc", "1990-02-05", "516161616"),
  creerPatient(4, "Martin", "Sophie", "1985-07-19", "516161617"),
  creerPatient(5, "Bernard", "Thomas", "1978-11-03", "516161618"),
  creerPatient(6, "Petit", "Camille", "1995-01-28", "516161619"),
  creerPatient(7, "Robert", "Émilie", "1982-06-15", "516161620"),
  creerPatient(8, "Richard", "Antoine", "1970-12-22", "516161621"),
  creerPatient(9, "Durand", "Marie", "1988-03-07", "516161622"),
  creerPatient(10, "Dubois", "Pierre", "1992-09-14", "516161623"),
  creerPatient(11, "Moreau", "Lucie", "1973-04-30", "516161624"),
  creerPatient(12, "Laurent", "Nicolas", "1987-08-11", "516161625"),
 
];

// Simuler une récupération des patients (exemple async avec délai)
export async function fetchPatients(): Promise<Patient[]> {
  return new Promise(resolve => {
    setTimeout(() => resolve(patientsData), 500);
  });
}

