import React from 'react';
import { Award, Heart, UserCheck } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: "Dr. Cismaș Andreea",
      role: "Medic specialist Cardiologie",
      description: "Specialist în cardiologie clinica și diagnostic cardiac avansat",
      image: "https://i.imgur.com/bFP0kI6.jpeg"
    },
    {
      name: "Dr. Topan Mădălina",
      role: "Medic Primar Gastroenterologie",
      description: "Specializată în diagnosticul și tratamentul afecțiunilor digestive",
      image: "https://i.imgur.com/vMv9Dit.jpeg"
    },
    {
      name: "Dr. Paraschiv Ciprian",
      role: "Medic Primar Pneumologie",
      description: "Expert în diagnosticul și tratamentul afecțiunilor respiratorii",
      image: "https://i.imgur.com/GYSfgLz.jpeg"
    },
    {
      name: "Dr. Laura Toda",
      role: "Medic Specialist Endocrinolog",
      description: "Specializată în afecțiuni tiroidiene, diabet zaharat și tulburări hormonale",
      image: "https://imgur.com/abqInMj.jpeg"
    },
    {
      name: "Dr. Avram Radu",
      role: "Medic Specialist Chirurgie Vasculară",
      description: "Expert în patologia vasculară și tratamentul modern al afecțiunilor vasculare",
      image: "https://imgur.com/5zcFQJ0.jpeg"
    },
    {
      name: "Dr. Avram Adela",
      role: "Medic Specialist Chirurgie Vasculară",
      description: "Expert în patologia vasculară și tratamentul modern al afecțiunilor vasculare",
      image: "https://imgur.com/wFMvUER.jpeg"
    },
    {
      name: "Scrob Cătălina",
      role: "Kinetoterapeut",
      description: "Specializată în recuperare medicală și masaj terapeutic",
      image: "https://i.imgur.com/AqwhaQ8.jpeg"
    },
    {
      name: "Claudia Hojbota",
      role: "Asistentă medicală",
      description: "Claudia este o tânără dedicată și pasionată de profesia ei, pe care o practică cu multă grijă și respect față de oameni. Cu o atitudine deschisă, empatică și mereu zâmbitoare, reușește să creeze o legătură autentică cu pacienții, fiind apreciată pentru calmul, răbdarea și profesionalismul său.",
      image: "https://i.imgur.com/CRt6GXx.jpeg"
    }
  ];

  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), 
                           url('https://scontent-otp1-1.xx.fbcdn.net/v/t39.30808-6/475652325_568317162875485_6536453731713081099_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=f727a1&_nc_ohc=HYtMqeX8IK8Q7kNvgEDwGXb&_nc_zt=23&_nc_ht=scontent-otp1-1.xx&_nc_gid=04MJlfldiUtdrzdNPFfzSg&oh=00_AYFU9Gx5g3Io-8Hb8sSr2ZzHAFGaTxANdXwioRHUrZc1Ww&oe=67EBAE6A')`
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-cream px-4">
            <h1 className="text-5xl font-display mb-4">Despre Noi</h1>
            <p className="text-xl max-w-2xl mx-auto">
              O tradiție de excelență în cardiologie, din 2023.
            </p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="vintage-card mb-12">
            <h2 className="text-3xl font-display text-brown-900 mb-6">Povestea Noastră</h2>
            <p className="text-brown-700 mb-4">
              Clinica CordAorta Med din Arad oferă servicii medicale specializate, având ca domeniu principal cardiologia. Înființată în anul 2023, clinica pune accentul pe profesionalism, atenție personalizată și abordări moderne ale problemelor de sănătate. Echipa CordAorta Med își propune să asigure pacienților săi o experiență medicală sigură și confortabilă, fiind într-un continuu proces de dezvoltare și având colaborări cu specialiști din domenii complementare precum pneumologia, gastroenterologia, medicina internă, endocrinologia, kinetoterapia, psihologia, nutriția. Aici, sănătatea pacienților este prioritatea principală, într-un cadru prietenos și dedicat.

              De-a lungul anilor, am tratat sute de pacienți și am devenit un reper în medicina arădeană. Astăzi, suntem mândri să continuăm această tradiție de excelență, oferind servicii medicale la cele mai înalte standarde în multiple specialități medicale.
            </p>
            <p className="text-brown-700">
            </p>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="vintage-card text-center">
              <Heart className="h-12 w-12 text-brown-800 mx-auto mb-4" />
              <h3 className="text-xl font-display mb-2">Pasiune</h3>
              <p className="text-brown-700">
                Dedicați îngrijirii sănătății pacienților noștri
              </p>
            </div>

            <div className="vintage-card text-center">
              <Award className="h-12 w-12 text-brown-800 mx-auto mb-4" />
              <h3 className="text-xl font-display mb-2">Excelență</h3>
              <p className="text-brown-700">
                Standarde înalte în practica medicală
              </p>
            </div>

            <div className="vintage-card text-center">
              <UserCheck className="h-12 w-12 text-brown-800 mx-auto mb-4" />
              <h3 className="text-xl font-display mb-2">Încredere</h3>
              <p className="text-brown-700">
                Relații de lungă durată cu pacienții noștri
              </p>
            </div>
          </div>

          {/* Team Section */}
          <h2 className="text-3xl font-display text-brown-900 mb-8 text-center">
            Echipa Noastră
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="vintage-card">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover mb-4 rounded-sm"
                  style={{
                    objectPosition: member.name.includes("Scrob") ? "top center" : "center"
                  }}
                />
                <h3 className="text-xl font-display mb-2">{member.name}</h3>
                <p className="text-brown-800 font-semibold mb-2">{member.role}</p>
                <p className="text-brown-700">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;