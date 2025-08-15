/* ***********************************************************
# Nom ........ : page.tsx
# Description : Composant React pour le tableau de bord médical.
#               Affiche les patients, alertes glycémiques,
#               rendez-vous et l'évolution de l'HbA1c.
# Auteur ..... : Semani Fateh
# Version .... : V0.1 du 15/08/2025
# Licence .... : Réalisé dans le cadre du cours
#                Réalisation de programme
# Langage .... : TypeScript (React / Next.js)
*********************************************************** */

'use client';
// Composant principal du tableau de bord
const Dashboard = () => {
  // Données des patients
  const patients = [
    { id: 1, name: 'Marie Dubois', lastVisit: '2023-10-15', hba1c: 6.2, status: 'stable' },
    { id: 2, name: 'Jean Martin', lastVisit: '2023-10-18', hba1c: 7.1, status: 'attention' },
    { id: 3, name: 'Sophie Lambert', lastVisit: '2023-10-20', hba1c: 5.8, status: 'stable' },
    { id: 4, name: 'Pierre Moreau', lastVisit: '2023-10-22', hba1c: 8.3, status: 'urgent' },
  ];

  // Données des rendez-vous
  const appointments = [
    { id: 1, patient: 'Marie Dubois', date: '2023-11-05', time: '10:30', type: 'Consultation' },
    { id: 2, patient: 'Jean Martin', date: '2023-11-06', time: '14:15', type: 'Suivi' },
    { id: 3, patient: 'Sophie Lambert', date: '2023-11-07', time: '09:00', type: 'Bilan' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord médical</h1>
          <p className="text-gray-600 mt-2">Suivi des patients diabétiques</p>
        </div>

        {/* Cartes principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-semibold text-gray-700">Patients suivis</h3>
              <div className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg font-bold">24</span>
              </div>
            </div>
            <p className="text-4xl font-bold text-gray-900 mt-4">24</p>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <span className="text-green-600 font-medium">+3 cette semaine</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-semibold text-gray-700">Alertes glycémiques</h3>
              <div className="bg-red-100 text-red-800 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg font-bold">3</span>
              </div>
            </div>
            <p className="text-4xl font-bold text-red-600 mt-4">3</p>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <span className="text-gray-500">Dont 2 critiques</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-semibold text-gray-700">Rendez-vous</h3>
              <div className="bg-purple-100 text-purple-800 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg font-bold">5</span>
              </div>
            </div>
            <p className="text-4xl font-bold text-gray-900 mt-4">5</p>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <span className="text-gray-500">Prochain: demain</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col">
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-semibold text-gray-700">HbA1c moyenne</h3>
              <div className="bg-teal-100 text-teal-800 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg font-bold">6.5</span>
              </div>
            </div>
            <p className="text-4xl font-bold text-teal-700 mt-4">6.5%</p>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <span className="text-green-600 font-medium">-0.2% ce mois</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Liste des patients nécessitant attention */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-xl font-bold text-gray-800">Patients nécessitant attention</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {patients.map(patient => (
                <div key={patient.id} className="p-6 flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-4 ${
                    patient.status === 'stable' ? 'bg-green-500' : 
                    patient.status === 'attention' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}></div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{patient.name}</h3>
                    <p className="text-sm text-gray-500">Dernière visite: {patient.lastVisit}</p>
                  </div>
                  <div className="flex items-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      patient.status === 'stable' ? 'bg-green-100 text-green-800' : 
                      patient.status === 'attention' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                    }`}>
                      HbA1c: {patient.hba1c}%
                    </span>
                    <button className="ml-4 bg-blue-100 text-blue-800 rounded-lg px-3 py-1 text-sm font-medium hover:bg-blue-200 transition-colors">
                      Voir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calendrier des rendez-vous */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-xl font-bold text-gray-800">Prochains rendez-vous</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {appointments.map(appointment => (
                <div key={appointment.id} className="p-6 flex items-center">
                  <div className="bg-gray-100 border border-gray-200 rounded-lg w-14 h-14 flex flex-col items-center justify-center mr-4">
                    <span className="font-bold text-gray-900">{appointment.date.split('-')[2]}</span>
                    <span className="text-xs text-gray-500">Nov</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{appointment.patient}</h3>
                    <p className="text-sm text-gray-500">{appointment.type} à {appointment.time}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="bg-gray-100 text-gray-800 rounded-lg px-3 py-1 text-sm font-medium hover:bg-gray-200 transition-colors">
                      Déplacer
                    </button>
                    <button className="bg-blue-100 text-blue-800 rounded-lg px-3 py-1 text-sm font-medium hover:bg-blue-200 transition-colors">
                      Confirmer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Graphique d'évolution (simulé) */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Évolution moyenne de l'HbA1c</h2>
          <div className="flex items-end h-48 space-x-2">
            {[6.8, 6.7, 6.6, 6.5, 6.4, 6.3].map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-gradient-to-t from-teal-500 to-teal-300 rounded-t-lg transition-all hover:opacity-75"
                  style={{ height: `${(value * 10) - 50}%` }}
                ></div>
                <span className="mt-2 text-sm text-gray-500">{['J', 'F', 'M', 'A', 'M', 'J'][index]}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <div className="flex space-x-4">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-teal-500 rounded mr-2"></div>
                <span className="text-sm text-gray-600">2023</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-teal-300 rounded mr-2"></div>
                <span className="text-sm text-gray-600">2024 (prévision)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;    
