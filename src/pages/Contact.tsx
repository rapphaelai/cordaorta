import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
                           url('https://scontent-otp1-1.xx.fbcdn.net/v/t39.30808-6/475303563_568318006208734_3948181990810427815_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=f727a1&_nc_ohc=DpsMPLnkfPkQ7kNvgHO3oed&_nc_zt=23&_nc_ht=scontent-otp1-1.xx&_nc_gid=AGMrSu_BgYk2zIeNvWg95w&oh=00_AYEQ4yQTHAa92KTWqd2Ovqeon5zBbsUTEAE0IYJrcstfDA&oe=67EB81A2')`
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-cream px-4">
            <h1 className="text-7xl font-display mb-6">Contact</h1>
            <p className="text-2xl max-w-2xl mx-auto font-display">
              Suntem aici pentru dumneavoastră
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* CordAorta Med Contact Information */}
            <div>
              <h2 className="text-3xl font-display text-brown-900 mb-8">
                CordAorta Med
              </h2>
              
              <div className="space-y-6">
                <div className="vintage-card p-6">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-brown-800 mr-4 mt-1" />
                    <div>
                      <h3 className="font-display text-xl mb-2">Adresă</h3>
                      <p className="text-brown-700">
                        Strada Steagului 91a<br />
                        Arad 317120, România
                      </p>
                    </div>
                  </div>
                </div>

                <div className="vintage-card p-6">
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-brown-800 mr-4 mt-1" />
                    <div>
                      <h3 className="font-display text-xl mb-2">Telefon</h3>
                      <p className="text-brown-700">
                        <a href="tel:0754508172" className="hover:text-brown-900">0754 508 172</a>
                        <br />
                        <a href="tel:0742040182" className="hover:text-brown-900">0742 040 182</a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="vintage-card p-6">
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-brown-800 mr-4 mt-1" />
                    <div>
                      <h3 className="font-display text-xl mb-2">Email</h3>
                      <p className="text-brown-700">cordaorta.med@gmail.com</p>
                    </div>
                  </div>
                </div>

                <div className="vintage-card p-6">
                  <div className="flex items-start">
                    <Clock className="h-6 w-6 text-brown-800 mr-4 mt-1" />
                    <div>
                      <h3 className="font-display text-xl mb-2">Program</h3>
                      <div className="text-brown-700">
                        <p>Luni: 08:00 - 20:00</p>
                        <p>Marți: 08:00 - 20:00</p>
                        <p>Miercuri: 08:00 - 20:00</p>
                        <p>Joi: 08:00 - 20:00</p>
                        <p>Vineri: 08:00 - 20:00</p>
                        <p>Sâmbătă: 08:00 - 15:00</p>
                        <p>Duminică: Închis</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cufarul cu Emotii Contact Information */}
            <div>
              <h2 className="text-3xl font-display text-brown-900 mb-8">
                Cufărul cu Emoții
              </h2>
              
              <div className="space-y-6">
                <div className="vintage-card p-6">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-brown-800 mr-4 mt-1" />
                    <div>
                      <h3 className="font-display text-xl mb-2">Adresă</h3>
                      <p className="text-brown-700">
                        Strada Ilarie Chendi nr. 4<br />
                        Arad, România
                      </p>
                    </div>
                  </div>
                </div>

                <div className="vintage-card p-6">
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-brown-800 mr-4 mt-1" />
                    <div>
                      <h3 className="font-display text-xl mb-2">Social Media</h3>
                      <a 
                        href="https://www.facebook.com/profile.php?id=61568217313206"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brown-700 hover:text-brown-900 transition-colors"
                      >
                        Pagina noastră de Facebook
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-display text-brown-900 mb-8 text-center">
              Locația Noastră
            </h2>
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
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;