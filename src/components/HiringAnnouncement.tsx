import React from 'react';
import { Building2, Stethoscope, Brain, MessageCircle, HeartPulse, Phone, Mail, MapPin, Megaphone } from 'lucide-react';

const specialties = [
  { icon: Stethoscope, label: 'Diabet zaharat, nutriție și boli metabolice' },
  { icon: Brain, label: 'Neurologie' },
  { icon: MessageCircle, label: 'Psihiatrie' },
  { icon: HeartPulse, label: 'Medicină fizică și de reabilitare' },
];

const HiringAnnouncement = () => {
  return (
    <section className="px-4 pt-12" aria-labelledby="anunt-angajare">
      <div className="max-w-6xl mx-auto bg-vernil-900 text-cream rounded-2xl shadow-2xl overflow-hidden ring-4 ring-cream">
        <div className="grid lg:grid-cols-5">
          <div className="lg:col-span-3 p-8 md:p-10">
            <div className="inline-flex items-center gap-2 bg-amber-400 text-vernil-900 px-4 py-1.5 rounded-full text-sm font-semibold uppercase tracking-wide mb-6">
              <Megaphone className="h-4 w-4 animate-pulse" />
              Anunț – Angajăm
            </div>
            <h2 id="anunt-angajare" className="text-3xl md:text-4xl font-display leading-tight mb-4">
              CordAorta Med se extinde și își mărește echipa!
            </h2>
            <p className="text-lg text-cream/90 leading-relaxed mb-4 flex gap-3">
              <Building2 className="h-6 w-6 flex-shrink-0 mt-0.5 text-amber-300" />
              <span>
                Pe lângă clinica noastră din zona periferică, de pe Strada Steagului, pregătim deschiderea unui
                <strong className="text-cream"> nou punct de lucru în zona centrală a Aradului</strong>.
              </span>
            </p>
            <p className="text-lg text-cream/90 leading-relaxed">
              Dacă îți dorești să faci parte dintr-o echipă medicală implicată și să contribui la dezvoltarea unui
              proiect dedicat pacienților, ne-ar plăcea să ne cunoaștem!
            </p>
          </div>

          <div className="lg:col-span-2 bg-vernil-800 p-8 md:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm uppercase tracking-wider text-amber-300 font-semibold mb-4">
                Căutăm medici specialiști (angajare sau colaborare)
              </p>
              <ul className="space-y-3">
                {specialties.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 bg-vernil-900/60 rounded-lg px-4 py-3 transition-transform duration-300 hover:translate-x-1"
                  >
                    <Icon className="h-5 w-5 flex-shrink-0 text-amber-300" />
                    <span className="text-cream">{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 text-cream/90">
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 text-amber-300" />
                CordAorta Med – Strada Steagului, Arad
              </p>
              <a href="tel:+40754508172" className="flex items-center gap-3 hover:text-amber-300 transition-colors">
                <Phone className="h-5 w-5 flex-shrink-0 text-amber-300" />
                0754 508 172
              </a>
              <a
                href="mailto:cordaorta.med@gmail.com"
                className="flex items-center gap-3 hover:text-amber-300 transition-colors break-all"
              >
                <Mail className="h-5 w-5 flex-shrink-0 text-amber-300" />
                cordaorta.med@gmail.com
              </a>
              <p className="text-sm text-cream/70 pt-1">Detalii în privat, telefonic sau pe e-mail.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HiringAnnouncement;
