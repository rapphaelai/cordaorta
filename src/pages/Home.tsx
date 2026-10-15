import React, { useState, useEffect } from 'react';
import { ArrowRight, Heart, Award, Users, Star, Sparkles, Brain, FlaskRound as Flask, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getWhatsAppLink } from '../utils/whatsapp';
import HiringAnnouncement from '../components/HiringAnnouncement';

const Home = () => {
  const slides = [
    {
      image: "https://i.imgur.com/UGHpcPV.jpeg",
      title: "CordAorta Med Arad",
      subtitle: "Tradiție și excelență în îngrijirea sănătății inimii dumneavoastră din 2023",
      highlight: "Pentru că la noi fiecare bătaie de inimă contează!"
    },
    {
      image: "https://i.imgur.com/TQZ5GVE.jpeg",
      title: "Consultații Specializate",
      subtitle: "Echipă medicală cu experiență vastă în cardiologie"
    },
    {
      image: "https://i.imgur.com/bhVt1qb.jpeg",
      title: "Analize de Laborator",
      subtitle: "Acces rapid la analize medicale de laborator cu rezultate de încredere în 24h și interpretare de medicii Clinicii noastre"
    },
    {
      image: "https://i.imgur.com/iFc659i.jpeg",
      title: "Tehnologie Avansată",
      subtitle: "Aparatură modernă pentru diagnostic și tratament de înaltă precizie"
    }
  ];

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
      description: "Specializată în diagnostic vascular și tratamentul afecțiunilor venoase",
      image: "https://imgur.com/wFMvUER.jpeg"
    },
    {
      name: "Scrob Cătălina",
      role: "Kinetoterapeut",
      description: "Specializată în kinetoterapie și masaj terapeutic",
      image: "https://i.imgur.com/AqwhaQ8.jpeg",
      imagePosition: "top center"
    },
    {
      name: "Claudia Hojbota",
      role: "Asistentă medicală",
      description: "Dedicată și pasionată de profesia ei, cu o atitudine empatică și mereu zâmbitoare",
      image: "https://i.imgur.com/CRt6GXx.jpeg"
    }
  ];

  const cufarulTeam = [
    {
      name: "Albota Emese",
      role: "Psiholog",
      description: "Psiholog specializat în consiliere psihologică și evaluare, oferind consiliere experiențială pentru copil, adult, cuplu și familie, sprijinind astfel armonia și echilibrul emoțional al acestora.",
      image: "https://i.imgur.com/hMVkfK4.jpeg"
    },
    {
      name: "Denissa Corbu",
      role: "Psiholog",
      description: "Psiholog, consilier în dezvoltare personală și are formare în psihoterapii transpersonale, abordând holistic și profund dezvoltarea emoțională și personală a pacienților săi.",
      image: "https://i.imgur.com/KO3ZxUI.jpeg"
    }
  ];

  const galleryImages = [
    { url: "https://i.imgur.com/nu0HGrr.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/uaVcnXY.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/9jMwvFb.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/1KBa9fg.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/fE15wdS.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/2Crj5DC.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/1iGrlW1.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/sS3qizz.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/GxFcfFp.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/1cWcntH.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/GQP500Z.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/qFPrY53.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/Pr6KoOU.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/wfC6VUH.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/3AcjIrI.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/5FJEPBY.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/Cq4hZJY.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/FtesO7U.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/5i2qXvs.jpeg", alt: "Cufărul cu Emoții - Activități" },
    { url: "https://i.imgur.com/9XeKgzc.jpeg", alt: "Cufărul cu Emoții - Activități" }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const [isGalleryTransitioning, setIsGalleryTransitioning] = useState(false);

  const nextSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextGalleryImage = () => {
    setIsGalleryTransitioning(true);
    setCurrentGalleryIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevGalleryImage = () => {
    setIsGalleryTransitioning(true);
    setCurrentGalleryIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  useEffect(() => {
    if (isGalleryTransitioning) {
      const timer = setTimeout(() => {
        setIsGalleryTransitioning(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isGalleryTransitioning]);

  useEffect(() => {
    const timer = setInterval(nextGalleryImage, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Section with Slideshow */}
      <section className="relative h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-500 ${
              currentSlide === index 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-full'
            }`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${slide.image}')`,
                filter: 'brightness(0.7)'
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-cream px-4 max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-display mb-6 transform transition-all duration-700">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-4 max-w-2xl mx-auto">
                  {slide.subtitle}
                </p>
                {slide.highlight && (
                  <p className="text-xl md:text-2xl max-w-2xl mx-auto font-display font-semibold text-cream mb-8">
                    {slide.highlight}
                  </p>
                )}
                <div className="space-y-4">
                  <a 
                    href={getWhatsAppLink()} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="vintage-button text-lg inline-block"
                  >
                    Programează-te Acum
                    <ArrowRight className="inline-block ml-2 h-5 w-5" />
                  </a>
                  <div>
                    <Link 
                      to="/servicii" 
                      className="vintage-button text-lg inline-block"
                    >
                      Specialități
                      <ArrowRight className="inline-block ml-2 h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-cream/20 hover:bg-cream/30 rounded-full transition-all duration-300"
          aria-label="Previous slide"
        >
          <ArrowRight className="h-6 w-6 text-cream transform rotate-180" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-cream/20 hover:bg-cream/30 rounded-full transition-all duration-300"
          aria-label="Next slide"
        >
          <ArrowRight className="h-6 w-6 text-cream" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index 
                  ? 'bg-cream scale-125' 
                  : 'bg-cream/50 hover:bg-cream/70'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <HiringAnnouncement />

      {/* About Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display text-vernil-900 mb-4">
              Bun venit la CordAorta Med
            </h2>
            <p className="text-lg text-vernil-700 max-w-3xl mx-auto">
              Cu o tradiție în cardiologie, pneumologie, gastroenterologie, medicină internă, endocrinologie, kinetoterapie și psihologie oferim servicii medicale de înaltă calitate într-un mediu primitor și profesionist.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="vintage-card text-center">
              <Award className="h-12 w-12 text-vernil-800 mx-auto mb-4" />
              <h3 className="text-xl font-display mb-2">Calitate Garantată</h3>
              <p className="text-vernil-700">
                Servicii medicale la cele mai înalte standarde
              </p>
            </div>

            <div className="vintage-card text-center">
              <Flask className="h-12 w-12 text-vernil-800 mx-auto mb-4" />
              <h3 className="text-xl font-display mb-2">Analize de Laborator</h3>
              <p className="text-vernil-700">
                Acces rapid la analize medicale de laborator cu rezultate de încredere în 24h și interpretare de medicii Clinicii noastre
              </p>
            </div>

            <div className="vintage-card text-center">
              <Users className="h-12 w-12 text-vernil-800 mx-auto mb-4" />
              <h3 className="text-xl font-display mb-2">Îngrijire Personalizată</h3>
              <p className="text-vernil-700">
                Abordare individualizată pentru fiecare pacient
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 px-4 bg-vernil-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display text-vernil-900 mb-4">
              Unde ne găsiți
            </h2>
            <div className="flex items-center justify-center gap-2 text-lg text-vernil-700 mb-8">
              <MapPin className="h-6 w-6" />
              <p>Strada Steagului 91a, Arad 317120</p>
            </div>
          </div>
          
          <div className="vintage-card p-4">
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2785.4!2d21.3517677!3d46.1353041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47459b0d8f6d7527%3A0x1fb3b5f22a045b9b!2sCordAorta%20Med%20Consult%20SRL!5e0!3m2!1sro!2sro!4v1711644161439!5m2!1sro!2sro"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="CordAorta Med Location"
                className="rounded-sm"
              ></iframe>
            </div>
          </div>

          <div className="text-center mt-8">
            <a
              href="https://maps.google.com/?q=46.1353041,21.3517677"
              target="_blank"
              rel="noopener noreferrer"
              className="vintage-button inline-flex items-center"
            >
              Deschide în Google Maps
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display text-vernil-900 mb-4">
              Echipa Noastră
            </h2>
            <p className="text-lg text-vernil-700 max-w-3xl mx-auto">
              Profesioniști dedicați sănătății dumneavoastră, cu experiență vastă în 
              multiple specialități medicale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="vintage-card transform transition-all duration-500 hover:scale-105"
              >
                <div className="relative overflow-hidden rounded-sm">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                    style={{
                      objectPosition: member.name === "Scrob Cătălina" ? "top center" :
                                      member.name === "Dr. Laura Toda" ? "center 30%" : "center"
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-vernil-900/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <a
                      href={getWhatsAppLink(member.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="vintage-button w-full"
                    >
                      {member.role === "Asistentă medicală" ? "Contactează" : "Programează Consultație"}
                    </a>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-2xl font-display mb-2 text-vernil-900 font-semibold tracking-wide">{member.name}</h3>
                  <p className="text-vernil-800 font-semibold mb-2">{member.role}</p>
                  <p className="text-vernil-700 mb-4">{member.description}</p>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-vernil-800 mr-1" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/despre-noi" 
              className="vintage-button inline-flex items-center hover:scale-105 transition-transform duration-300"
            >
              Cunoaște Întreaga Echipă
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cufarul cu Emotii Section */}
      <section className="py-16 px-4 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display text-vernil-900 mb-4">
              Cufărul cu Emoții
            </h2>
            <p className="text-lg text-vernil-700 max-w-3xl mx-auto mb-6">
              În colaborare cu CordAorta Clinic, oferim servicii specializate de dezvoltare 
              socio-emoțională pentru copii și consiliere psihologică pentru adulți.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="vintage-card text-center">
              <Sparkles className="h-12 w-12 text-vernil-800 mx-auto mb-4" />
              <h3 className="text-xl font-display mb-2">Pentru Copii</h3>
              <p className="text-vernil-700">
                Activități creative și interactive pentru dezvoltarea abilităților 
                socio-emoționale, încrederii în sine și gestionarea emoțiilor.
              </p>
            </div>

            <div className="vintage-card text-center">
              <Brain className="h-12 w-12 text-vernil-800 mx-auto mb-4" />
              <h3 className="text-xl font-display mb-2">Pentru Adulți</h3>
              <p className="text-vernil-700">
                Ședințe de terapie și consiliere psihologică pentru dezvoltare personală, 
                gestionarea stresului și îmbunătățirea calității vieții.
              </p>
            </div>
          </div>

          {/* Photo Gallery */}
          <div className="mb-12">
            <h3 className="text-3xl font-display text-vernil-900 mb-8 text-center">
              Galerie Foto - Activități și Evenimente
            </h3>
            
            {/* Main Slideshow */}
            <div className="relative aspect-[16/9] vintage-card overflow-hidden">
              {/* Current Image */}
              <div 
                className={`absolute inset-0 transition-opacity duration-300 ${
                  isGalleryTransitioning ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <img
                  src={galleryImages[currentGalleryIndex].url}
                  alt={galleryImages[currentGalleryIndex].alt}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevGalleryImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-vernil-900/20 hover:bg-vernil-900/40 rounded-full transition-all duration-300 text-cream z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={nextGalleryImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-vernil-900/20 hover:bg-vernil-900/40 rounded-full transition-all duration-300 text-cream z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-vernil-900/70 text-cream px-4 py-2 rounded-full z-10">
                {currentGalleryIndex + 1} / {galleryImages.length}
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h3 className="text-3xl font-display text-vernil-900 mb-4">
              Echipa Cufărul cu Emoții
            </h3>
            <p className="text-lg text-vernil-700 max-w-3xl mx-auto">
              Specialiști dedicați dezvoltării și bunăstării emoționale
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {cufarulTeam.map((member, index) => (
              <div 
                key={index} 
                className="vintage-card transform transition-all duration-500 hover:scale-105"
              >
                <div className="relative overflow-hidden rounded-sm">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-vernil-900/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <a 
                      href={getWhatsAppLink(member.name)} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="vintage-button w-full"
                    >
                      Programează Ședință
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-display mb-2">{member.name}</h3>
                  <p className="text-vernil-800 font-semibold mb-3">{member.role}</p>
                  <p className="text-vernil-700 mb-4">{member.description}</p>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-vernil-800 mr-1" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a 
              href={getWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="vintage-button inline-flex items-center hover:scale-105 transition-transform duration-300"
            >
              Programează o Ședință
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;