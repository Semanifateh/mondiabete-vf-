# README

## 🚀 Démarrage du projet

Ce projet est développé sous **Linux**. Avant de commencer, assure-toi que certains outils sont installés. Voici les étapes à suivre :

---

### 🧰 Étape 1 : Installer Node.js et npm

Ouvre un terminal et exécute les commandes suivantes :

```bash
sudo apt update
sudo apt install nodejs npm
```

---

### ⚠️ Remarque importante

Le dossier du projet contient déjà **Next.js** et **Tailwind CSS**, il n’est donc **pas nécessaire de les installer manuellement**.

---

### 🗂️ Étape 2 : Architecture du projet

Le projet est organisé autour de trois dossiers principaux :

- **`node_modules/`**  
  Créé automatiquement après l'exécution de `npm install`, ce dossier contient toutes les dépendances du projet (React, Next.js, Tailwind CSS, etc.).  
  ⚠️ **Ne modifie jamais ce dossier manuellement.**

- **`public/`**  
  Contient les images et ressources statiques utilisées dans l’application.

- **`src/`**  
  Contient le code source du projet. Le sous-dossier `App/` regroupe les pages de l’application.

---

### 🧭 Organisation des pages (Next.js)

Dans le dossier `App`, chaque page est représentée par un **dossier** contenant au minimum un fichier `page.tsx` (le composant React de la page).

#### Exemple :

```
src/
 └─ App/
     ├  RegisterForm.tsx (Formulaire d'inscription)
     ├─ register
     │   └─ page.tsx     (Formulaire de connexion)
     ├─ page.tsx                   (page principale : page de connexion)
     └─ medecine/
         ├─ page.tsx              (page "Médecine")
         ├─ layout.tsx            (menu commun à toutes les sous-pages de Médecine)
         ├─ Patients/
         │   └─ page.tsx          (liste des patients)
         ├─ ProfileMedecin/       
         │   └─ page.tsx          (profil du médecin )
         ├─ Parametres/           
         │   └─ page.tsx          (paramètres de configuration)
         ├─ Messages/             
         │    └─ page.tsx         (système de messagerie ) 
         └─ Documents/             
              └─ page.tsx         (accès aux documents)
```

✅ **Important :**  
Pour chaque nouvelle page, crée un dossier avec un fichier `page.tsx` à l’intérieur.

---

### ▶️ Étape 3 : Lancer le projet

Dans un terminal, exécute la commande suivante :

```bash
npm run dev
```

Ensuite, ouvre ton navigateur et accède à l’adresse suivante :

- **Page de connexion (principale)** :  
  [http://localhost:3000](http://localhost:3000)

- **Page Médecine** :  
  [http://localhost:3000/medecine](http://localhost:3000/medecine)

>Sur la page Médecine, vous pouvez naviguer vers les autres pages à l’aide de la barre de menu.

---

### 📩 Besoin d’aide ?

Si tu as des questions ou des difficultés, n’hésite pas à me contacter !
