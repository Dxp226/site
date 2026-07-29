import { useState } from 'react';

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  // Projets académiques
  const projects = [
    {
      id: 1,
      title: "Smart School",
      description: "Automatisation des portes par reconnaissance faciale avec Raspberry Pi 4, utilisant des réseaux de neurones CNN, OpenCV et Python.",
      details: "Conception du système de contrôle d’accès et intégration des capteurs et caméras pour assurer une sécurité optimale des accès.",
      tags: ['Python', 'OpenCV', 'Raspberry Pi'],
    },
    {
      id: 2,
      title: "Asservissement d’un Moteur à Courant Continu",
      description: "Modélisation sous MATLAB et régulation PID pour un contrôle précis de la vitesse du moteur.",
      details: "Implémentation des équations électriques et mécaniques du moteur, simulation sous MATLAB/Simulink et réglage des correcteurs PID.",
      tags: ['MATLAB', 'PID', 'Automatique'],
    },
    {
      id: 3,
      title: "Feux Tricolores Automatisés",
      description: "Système de gestion automatique programmé avec Arduino et simulé sous Proteus 8 Professional.",
      details: "Conception d’un système de gestion automatique des feux tricolores pour un carrefour à 4 voies, programmé avec Arduino et simulé sous Proteus.",
      tags: ['Arduino', 'Proteus', 'C++'],
    },
    {
      id: 4,
      title: "PCB - Circuit Déclencheur au Toucher",
      description: "Conception et réalisation d’un circuit déclencheur tactile sous EasyEDA suivi de l’impression PCB.",
      details: "Création d’un circuit fonctionnel avec une détection tactile précise et une intégration matérielle complète.",
      tags: ['EasyEDA', 'PCB', 'Électronique'],
    }
  ];

  // Stages
  const stages = [
    {
      id: 1,
      title: "Stage de Fin d'études",
      company: "Groupe EM Énergie",
      location: "Dakhla – Maroc",
      date: "Avril 2025 - Juin 2025",
      description: "Étude électrique CFO/CFA de la faculté biomédicale de l’UM6P de Dakhla",
      details: "Réalisation des plans d’implantation muraux et prises de courant. Conception des plans d’éclairage, de zonage, contrôle d’accès, vidéosurveillance, détection incendie. Plans de pré-câblage informatique, réseau Wi-Fi, chemins de câbles. Calcul bilan de puissance. Logiciels : AutoCAD Electrical, Caneco BT, DIALux, Excel."
    },
    {
      id: 2,
      title: "Stage d’Initiation",
      company: "ELECNEXT S.a.r.l",
      location: "Laâyoune – Maroc",
      date: "Juin 2024 - Juillet 2024",
      description: "Réaménagement du réseau basse tension d'un quartier",
      details: "Étude technique du réseau BT, schéma de distribution, mise à la terre du neutre, remplacement câbles aériens par pose façade. Assistance à la pose compteurs et TC. Opérations dépannage HTA/BT et éclairage public."
    },
    {
      id: 3,
      title: "Stage d’Observation",
      company: "SONABEL",
      location: "Ouagadougou – Burkina Faso",
      date: "Juillet 2021 - Octobre 2021",
      description: "Maintenance et dépannage des installations électriques",
      details: "Assistance à la pose des compteurs électriques et transformateurs TC. Participation aux opérations de dépannage HTA/BT et interventions sur l'éclairage public."
    }
  ];

  // Compétences techniques
  const skills = [
    { name: "Automatismes Industriels", level: 90 },
    { name: "Automatique", level: 85 },
    { name: "Instrumentation et Capteurs", level: 80 },
    { name: "Réseaux Locaux Industriels", level: 75 },
    { name: "Machines Electriques", level: 85 },
    { name: "Distribution d'Énergie Électrique", level: 80 },
    { name: "Commande des Moteurs", level: 90 },
    { name: "Électrotechnique", level: 95 },
    { name: "Bilan de Puissance", level: 85 },
    { name: "Systèmes Embarqués", level: 75 },
    { name: "DAO (AutoCAD Electrical)", level: 85 },
    { name: "Électronique de Puissance", level: 80 },
  ];

  // Langues
  const languages = [
    { name: "Français", level: "lu, écrit et parlé" },
    { name: "Anglais", level: "lu et écrit" },
    { name: "Mooré", level: "lu, écrit et parlé" }
  ];

  // Certifications
  const certifications = [
    {
      id: 1,
      title: "Formation en Réseaux de Neurones Convolutifs (CNN)",
      institution: "Udemy",
      date: "2023"
    },
    {
      id: 2,
      title: "Initiation à la Conception Électrique avec AutoCAD",
      institution: "Coursera",
      date: "2023"
    },
    {
      id: 3,
      title: "Certification en Programmation Arduino",
      institution: "EdX",
      date: "2022"
    }
  ];

  // Activités Extraprofessionnelles
  const extracurriculars = [
    {
      role: "Responsable des Relations Estudiantines",
      organization: "EST-D",
      duration: "2023-2025"
    },
    {
      role: "Vice-Président de l’Amicale des Étudiants Internationaux de Dakhla (ADEID)",
      organization: "ADEID",
      duration: "2024-2025"
    },
    {
      role: "Secrétaire Général de Association des Étudiants et Stagiaires Burkinabè au Maroc (AEBM) section Dakhla",
      organization: "AEBM",
      duration: "2024-2025"
    },
    {
      role: "Président Fondateur du Study Success Club",
      organization: "Study Success Club",
      duration: "2023-2025"
    },
    {
      role: "Formateur au sein du Club Robot Craft",
      organization: "Club Robot Craft",
      duration: "2023-2025"
    }
  ];

  // Qualités Personnelles
  const personalQualities = [
    "Discipline",
    "Curiosité intellectuelle",
    "Organisation",
    "Persévérance",
    "Esprit critique",
    "Grande autonomie",
    "Polyvalence",
    "Collaboration"
  ];

  // Centres d'intérêt
  const interests = [
    "Innovation technologique et expériences scientifiques",
    "Entrepreneuriat et projets de développement",
    "Natation et gestion de l'énergie",
    "Géopolitique et énergies renouvelables"
  ];

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Header */}
      <header className="sticky top-0 bg-gray-900 bg-opacity-95 z-50 shadow-lg px-6 py-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">Portfolio</h1>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-24 pb-12 px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">SAWADOGO WENDYAM DAMIEN</h2>
            <p className="text-lg md:text-xl text-gray-300 mb-6">
              Étudiant en Génie Électrique | Passionné d’énergie et d’innovation technologique
            </p>
            <p className="text-gray-400 mb-6">
              Diplômé du DUT en Génie Électrique à l’EST-D, Dakhla – Maroc. Expérience professionnelle dans l’étude électrique, l’automatisation, et les systèmes embarqués.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-blue-500/25">
                Me contacter
              </a>
              <a href="#projects" className="px-6 py-3 border border-blue-500 hover:border-blue-400 rounded-full font-semibold transition-all">
                Mes projets
              </a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl shadow-blue-500/20">
              <img 
                src="https://i.imgur.com/your-profile-image-url.jpg"  
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projets */}
      <section id="projects" className="py-16 bg-gray-800 bg-opacity-50 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Projets Académiques</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map(project => (
              <div key={project.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-blue-500/20 transition-shadow duration-300 group cursor-pointer" onClick={() => setSelectedItem({ type: 'project', data: project })}>
                <div className="overflow-hidden">
                  <img 
                    src={`https://picsum.photos/id/${project.id  + 10}/600/400`} 
                    alt={project.title} 
                    className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-blue-900 text-blue-200 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stages */}
      <section id="stages" className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Expériences Professionnelles</h2>
          <div className="space-y-6">
            {stages.map(stage => (
              <div key={stage.id} className="bg-gray-800 p-6 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setSelectedItem({ type: 'stage', data: stage })}>
                <h3 className="text-xl font-semibold">{stage.title}</h3>
                <p className="text-sm text-blue-400">{stage.company}, {stage.location}</p>
                <p className="text-sm text-gray-400">{stage.date}</p>
                <p className="mt-2 text-gray-300">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Éducation */}
      <section id="education" className="py-16 bg-gray-800 bg-opacity-50 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Éducation</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold">Diplôme Universitaire de Technologie (DUT)</h3>
              <p className="text-blue-400">Génie Électrique</p>
              <p className="text-gray-400">2023 - 2025</p>
              <p className="text-gray-300">École Supérieure de Technologie de DAKHLA (EST-D), Maroc</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold">Baccalauréat Série F3 – Spécialité Électrotechnique</h3>
              <p className="text-blue-400">Centre d’Éducation et de Formation Intégrée des Sourds et des Entendants (CEFISE), Burkina Faso</p>
              <p className="text-gray-400">2022 - 2023</p>
            </div>
          </div>
        </div>
      </section>

      {/* Compétences */}
      <section id="skills" className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Compétences Techniques</h2>
          <div className="max-w-3xl mx-auto">
            {skills.map((skill, index) => (
              <div key={index} className="mb-6">
                <div className="flex justify-between mb-2">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2.5">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
            
            <div className="mt-12">
              <h3 className="text-xl font-semibold mb-4">Technologies & Logiciels</h3>
              <div className="flex flex-wrap gap-3">
                {['MATLAB/Simulink', 'Arduino', 'Proteus', 'AutoCAD Electrical', 'Caneco BT', 'DIALux', 'EasyEDA', 'Python', 'C++'].map((tool, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-700 rounded-full text-sm">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Langues */}
      <section id="languages" className="py-16 bg-gray-800 bg-opacity-50 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Langues</h2>
          <div className="max-w-md mx-auto space-y-4">
            {languages.map((lang, index) => (
              <div key={index} className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-lg font-semibold">{lang.name}</h3>
                <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                    style={{ width: lang.name === "Français" ? "95%" : lang.name === "Anglais" ? "70%" : "90%" }}
                  ></div>
                </div>
                <p className="text-sm text-gray-400 mt-1">{lang.level}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map(cert => (
              <div key={cert.id} className="bg-gray-800 p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedItem({ type: 'certification', data: cert })}>
                <h3 className="font-semibold text-lg mb-1">{cert.title}</h3>
                <p className="text-sm text-blue-400 mb-1">{cert.institution}</p>
                <p className="text-xs text-gray-500">{cert.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activités Extraprofessionnelles */}
      <section id="extracurriculars" className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Activités Extraprofessionnelles</h2>
          <div className="space-y-4">
            {extracurriculars.map(extra => (
              <div key={extra.role} className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-xl font-semibold">{extra.role}</h3>
                <p className="text-sm text-blue-400">{extra.organization}</p>
                <p className="text-sm text-gray-400">{extra.duration}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualités Personnelles */}
      <section id="qualities" className="py-16 bg-gray-800 bg-opacity-50 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Qualités Personnelles</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {personalQualities.map((quality, index) => (
              <span key={index} className="px-3 py-1 bg-gray-700 rounded-full text-sm">
                {quality}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Centres d'intérêt */}
      <section id="interests" className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Centres d'Intérêt</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {interests.map((interest, index) => (
              <span key={index} className="px-3 py-1 bg-gray-700 rounded-full text-sm">
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 bg-gray-800 bg-opacity-50 px-6">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Me Contacter</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block mb-2 text-sm font-medium">Nom</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-2 bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-2 text-sm font-medium">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-2 bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="votre@email.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block mb-2 text-sm font-medium">Sujet</label>
              <input 
                type="text" 
                id="subject" 
                className="w-full px-4 py-2 bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Objet du message"
              />
            </div>
            <div>
              <label htmlFor="message" className="block mb-2 text-sm font-medium">Message</label>
              <textarea 
                id="message" 
                rows="5" 
                className="w-full px-4 py-2 bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Votre message..."
              ></textarea>
            </div>
            <div>
              <button 
                type="submit" 
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-md font-medium transition-all transform hover:scale-105"
              >
                Envoyer le message
              </button>
            </div>
          </form>
          
          <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold mb-4">Coordonnées</h3>
            <div className="flex flex-col space-y-3 text-gray-300">
              <p>📧 Dsawadogow816@gmail.com</p>
              <p>📞 +212 691-762096</p>
              <p>📍 Avenue Al Walae, Kassam 2, Dakhla</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modal pour détails */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={() => setSelectedItem(null)}>
          <div className="bg-gray-800 p-6 rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedItem(null)} className="float-right text-gray-400 hover:text-white">&times;</button>
            <h3 className="text-xl font-bold mb-2">{selectedItem.data.title || selectedItem.data.name}</h3>
            {selectedItem.type === 'project' && (
              <>
                <p className="text-gray-300 mb-4">{selectedItem.data.description}</p>
                <p className="text-gray-400">{selectedItem.data.details}</p>
              </>
            )}
            {selectedItem.type === 'stage' && (
              <>
                <p className="text-gray-300 mb-2"><strong>Entreprise :</strong> {selectedItem.data.company}</p>
                <p className="text-gray-300 mb-2"><strong>Lieu :</strong> {selectedItem.data.location}</p>
                <p className="text-gray-300 mb-2"><strong>Date :</strong> {selectedItem.data.date}</p>
                <p className="text-gray-400">{selectedItem.data.details}</p>
              </>
            )}
            {selectedItem.type === 'certification' && (
              <>
                <p className="text-gray-300 mb-2"><strong>Institution :</strong> {selectedItem.data.institution}</p>
                <p className="text-gray-300 mb-2"><strong>Date :</strong> {selectedItem.data.date}</p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 py-8 px-6">
        <div className="container mx-auto text-center text-gray-400">
          <p>© 2025 - Portfolio de SAWADOGO WENDYAM DAMIEN. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}