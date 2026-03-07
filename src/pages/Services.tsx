import React from 'react';
import { Heart, Scale, Stethoscope, Brain, Settings as Lungs, Microscope, Bed, Waves, Activity } from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

const Services = () => {
  const doctors = [
    {
      name: "Dr. Cismaș Andreea",
      role: "Medic Specialist Cardiologie\nNutriționist și Dietetician",
      services: [
        "Consultație de specialitate: prevenție, diagnostic și tratament în bolile cardiovasculare",
        "Consultație și analiză corporală/metabolică pe analizorul corporal",
        "EKG – electrocardiogramă",
        "Ecocardiografie Doppler",
        "Evaluare circulație periferică",
        "Monitorizare Holter EKG/24h",
        "Monitorizare Holter TA/24h",
        "Prescripție dietetică personalizată"
      ],
      icon: <Heart className="h-12 w-12 text-brown-800" />,
      image: "https://i.imgur.com/bFP0kI6.jpeg"
    },
    {
      name: "Dr. Topan Mădălina",
      role: "Medic Specialist Gastroenterologie",
      services: [
        "Consultație de specialitate: diagnostic și tratament în bolile gastroenterologice",
        "Ecografie abdominală",
        "Servicii de proctologie pentru afecțiuni anorectale (palpare, tușeu rectal și anuscopie)"
      ],
      icon: <Stethoscope className="h-12 w-12 text-brown-800" />,
      image: "https://i.imgur.com/vMv9Dit.jpeg"
    },
    {
      name: "Dr. Paraschiv Ciprian",
      role: "Medic Primar Pneumologie",
      services: [
        "Consultație de specialitate: diagnostic și tratament în bolile bronho-pulmonare",
        "Spirometrie simplă/cu bronhodilatație",
        "Poligrafia somnului"
      ],
      icon: <Lungs className="h-12 w-12 text-brown-800" />,
      image: "https://i.imgur.com/GYSfgLz.jpeg"
    },
    {
      name: "Dr. Laura Toda",
      role: "Medic Specialist Endocrinolog",
      services: [
        "Consultații de specialitate pentru diagnostic, tratament și monitorizare endocrinologică",
        "Afecțiuni tiroidiene (hipotiroidie, hipertiroidie, noduli tiroidieni)",
        "Diabet zaharat și sindrom metabolic",
        "Obezitate și tulburări de metabolism",
        "Hirsutism, acnee hormonală, dezechilibre hormonale feminine și masculine",
        "Osteoporoză, menopauză, pubertate precoce sau întârziată"
      ],
      icon: <Brain className="h-12 w-12 text-brown-800" />,
      image: "https://imgur.com/abqInMj.jpeg"
    },
    {
      name: "Dr. Avram Radu",
      role: "Medic Specialist Chirurgie Vasculară",
      services: [
        "Ecografie Doppler arterială și venoasă (membre inferioare și superioare)",
        "Ecografie Doppler carotidiană și vertebrală",
        "Evaluarea insuficienței venoase și a riscului trombotic",
        "Scleroterapie pentru varice",
        "Tratamentul plăgilor ulceroase, inclusiv în cazul pacienților cu afecțiuni cronice (diabet, insuficiență venoasă, arteriopatie)"
      ],
      icon: <Activity className="h-12 w-12 text-brown-800" />,
      image: "https://imgur.com/5zcFQJ0.jpeg"
    },
    {
      name: "Dr. Avram Adela",
      role: "Medic Specialist Chirurgie Vasculară",
      services: [
        "Ecografie Doppler arterială și venoasă (membre inferioare și superioare)",
        "Ecografie Doppler carotidiană și vertebrală",
        "Evaluarea insuficienței venoase și a riscului trombotic",
        "Scleroterapie pentru varice",
        "Tratamentul plăgilor ulceroase, inclusiv în cazul pacienților cu afecțiuni cronice (diabet, insuficiență venoasă, arteriopatie)"
      ],
      icon: <Activity className="h-12 w-12 text-brown-800" />,
      image: "https://imgur.com/wFMvUER.jpeg"
    },
    {
      name: "Scrob Cătălina",
      role: "Kinetoterapeut și specialist în masaj terapeutic",
      services: [
        "Evaluare și recomandare programe personalizate",
        "Îmbunătățirea funcției cardiace și respiratorii",
        "Îmbunătățirea circulației sangvine și limfatice",
        "Creșterea capacității la efort și obținerea unei posturi corecte",
        "Reducerea durerilor de diferite cauze",
        "Recuperarea postaccidentare",
        "Îmbunătățirea sistemului locomotor, coordonării și echilibrului",
        "Reducerea severității simptomatologiei unor afecțiuni neurologice, reumatologice și metabolice"
      ],
      icon: <Waves className="h-12 w-12 text-brown-800" />,
      image: "https://i.imgur.com/AqwhaQ8.jpeg"
    }
  ];

  const additionalServices = [
    {
      icon: <Scale className="h-12 w-12 text-brown-800" />,
      title: "Nutriție și Dietă",
      description: "Consultanță nutrițională personalizată pentru o viață sănătoasă.",
      procedures: [
        "Analiză corporală",
        "Plan alimentar personalizat",
        "Monitorizare progres",
        "Recomandări lifestyle"
      ]
    },
    {
      icon: <Activity className="h-12 w-12 text-brown-800" />,
      title: "Holter Tensiune Arterială (TA) – Monitorizare ambulatorie 24h",
      description: "Metodă de monitorizare continuă a tensiunii arteriale, pe o perioadă de 24 de ore, în condiții de viață obișnuită. Permite evaluarea variabilității tensionale în timpul activităților zilnice și al somnului, fiind esențială în diagnosticul hipertensiunii arteriale mascate, de halat alb sau nocturne, precum și în optimizarea tratamentului antihipertensiv.",
      procedures: [
        "Monitorizare continuă 24h",
        "Evaluare variabilitate tensională",
        "Diagnostic hipertensiune mascată",
        "Optimizare tratament"
      ]
    },
    {
      icon: <Bed className="h-12 w-12 text-brown-800" />,
      title: "Somnologie",
      description: "Diagnosticarea și tratamentul tulburărilor de somn.",
      procedures: [
        "Poligrafie",
        "Evaluare calitate somn",
        "Recomandări terapeutice",
        "Monitorizare progres"
      ]
    }
  ];

  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
                           url('https://i.imgur.com/TS9pMjM.jpeg')`
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-cream px-4">
            <h1 className="text-5xl font-display mb-4">Serviciile Noastre</h1>
            <p className="text-xl max-w-2xl mx-auto">
              Îngrijire medicală completă și personalizată
            </p>
          </div>
        </div>
      </section>

      {/* Doctors and Their Services */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display text-brown-900 mb-4">
              Specialiștii Noștri și Serviciile Oferite
            </h2>
            <p className="text-lg text-brown-700 max-w-3xl mx-auto">
              Echipa noastră de medici specialiști oferă servicii medicale complete,
              folosind cele mai moderne tehnologii și proceduri medicale.
            </p>
          </div>

          <div className="space-y-12">
            {doctors.map((doctor, index) => (
              <div key={index} className="vintage-card p-8">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/3">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-64 object-cover rounded-sm mb-4"
                      style={{
                        objectPosition: doctor.name === "Scrob Cătălina" ? "top center" :
                                        doctor.name === "Dr. Laura Toda" ? "center 30%" : "center"
                      }}
                    />
                    <div className="text-center">
                      <h3 className="text-2xl font-display mb-2">{doctor.name}</h3>
                      <p className="text-brown-800 font-semibold whitespace-pre-line">{doctor.role}</p>
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    {doctor.competencies && (
                      <>
                        <div className="flex items-center mb-4">
                          {doctor.icon}
                          <h3 className="text-2xl font-display ml-4">Competențe și arii de interes</h3>
                        </div>
                        <ul className="space-y-3 mb-8">
                          {doctor.competencies.map((competency, idx) => (
                            <li key={idx} className="flex items-start text-brown-800">
                              <span className="text-brown-800 mr-2 flex-shrink-0">●</span>
                              <span>{competency}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    <div className="flex items-center mb-6">
                      {!doctor.competencies && doctor.icon}
                      <h3 className="text-2xl font-display ml-4">Servicii Oferite</h3>
                    </div>
                    <ul className="space-y-3">
                      {doctor.services.map((service, idx) => (
                        <li key={idx} className="flex items-start text-brown-800">
                          <span className="text-brown-800 mr-2 flex-shrink-0">●</span>
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={getWhatsAppLink(doctor.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vintage-button mt-6 inline-block"
                    >
                      Programează Consultație
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Services */}
          <div className="mt-16">
            <h2 className="text-3xl font-display text-brown-900 mb-12 text-center">
              Servicii Complementare
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {additionalServices.map((service, index) => (
                <div key={index} className="vintage-card">
                  <div className="flex justify-center mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-display text-center mb-3">
                    {service.title}
                  </h3>
                  <p className="text-brown-700 mb-4 text-center">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.procedures.map((procedure, idx) => (
                      <li key={idx} className="flex items-center text-brown-800">
                        <span className="w-2 h-2 bg-brown-800 rounded-full mr-2"></span>
                        {procedure}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="vintage-card inline-block">
              <h3 className="text-2xl font-display mb-4">
                Programează o Consultație
              </h3>
              <p className="text-brown-700 mb-6">
                Suntem aici pentru a vă oferi cea mai bună îngrijire medicală.
                Programați o consultație astăzi!
              </p>
              <a 
                href={getWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="vintage-button"
              >
                Programează-te Acum
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;