// fakeAuth.ts

// Simule une connexion
export function fakeLogin(email: string, password: string): Promise<{ token: string; role: 'patient' | 'medecin' }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const fakeToken = 'fake-jwt-token-' + Date.now();
      const role = email.includes('medecin') ? 'medecin' : 'patient';
      resolve({ token: fakeToken, role });
    }, 1000);
  });
}

// Simule une inscription
export function fakeRegister(data: {
  email: string;
  password: string;
  nom?: string;
  prenom?: string;
  adresse?: string;
  mobile?: string;
}): Promise<{ success: boolean; message: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulation d'une "base" dans localStorage
      const raw = localStorage.getItem('fake-users');
      const users = raw ? JSON.parse(raw) : [];

      const alreadyExists = users.some((user: any) => user.email === data.email);

      if (alreadyExists) {
        resolve({ success: false, message: "Cet email est déjà utilisé." });
      } else {
        users.push(data);
        localStorage.setItem('fake-users', JSON.stringify(users));
        resolve({ success: true, message: "Inscription réussie." });
      }
    }, 1000);
  });
}

