
# README

## Démarrage du projet

Ce projet est développé sous Linux. Avant de commencer, il faut installer certains outils nécessaires. Voici les étapes à suivre :

---

### Étape 1 : Installer Node.js et npm

Ouvre un terminal et tape les commandes suivantes :

```bash
sudo apt update
sudo apt install nodejs npm
```

---

### Remarque importante

Le dossier du projet contient déjà **Next.js** et **Tailwind CSS**, donc il n’est **pas nécessaire de les installer manuellement**.

---

### Étape 2 : Architecture du projet

Le projet contient principalement 3 dossiers :

- **node_modules**  
  Ce dossier est automatiquement créé par `npm install`. Il contient toutes les dépendances du projet (React, Next.js, Tailwind CSS, etc.).  
  **Ne jamais modifier ou toucher ce dossier manuellement.**

- **public**  
  Ce dossier contient toutes les images et ressources statiques utilisées dans le projet.

- **src**  
  Ce dossier contient un sous-dossier `App` qui regroupe les pages du projet.

---

### Organisation des pages avec Next.js

- Dans le dossier `App`, chaque page correspond à un dossier.  
- Dans chaque dossier de page, il faut obligatoirement un fichier `page.tsx` qui contient le code React de cette page.

Par exemple :

```
src/
 └─ App/
     ├─ page.tsx               (page principale, la page de connexion)
     ├─ medecine/
     │    └─ page.tsx         (page "medecine")
     │    └─ listePatients/
     │         └─ page.tsx    (page liste des patients)
```

**Important :**  
Pour chaque nouvelle page, crée un dossier dédié avec un fichier `page.tsx` à l’intérieur.

---

### Étape 3 : Utilisation

Pour lancer le projet, tape dans le terminal :

```bash
npm run dev
```

Ensuite, ouvre ton navigateur et connecte-toi à l’adresse suivante pour accéder aux pages :

- Page de connexion (page principale) :  
  [http://localhost:3000](http://localhost:3000)

- Page médecine :  
  [http://localhost:3000/medecine](http://localhost:3000/medecine)

- Page liste des patients :  
  [http://localhost:3000/medecine/listePatients](http://localhost:3000/medecine/listePatients)

---

Si tu as des questions ou besoin d’aide, n’hésite pas à me contacter !
