export const getWhatsAppLink = (doctorName?: string) => {
  const phone = "+40754508172";
  
  let message = "Buna ziua, doresc sa fac o programare la clinica CordAorta Med.";
  
  if (doctorName) {
    switch (doctorName) {
      case "Dr. Cismaș Andreea":
        message = "Buna ziua! Doresc o programare la Doamna Doctor Cismas Andreea.";
        break;
      case "Dr. Topan Mădălina":
        message = "Buna ziua! Doresc o programare la Doamna Doctor Topan Madalina.";
        break;
      case "Dr. Paraschiv Ciprian":
        message = "Buna ziua! Doresc o programare la domnul Doctor Paraschiv Ciprian.";
        break;
      case "Scrob Cătălina":
        message = "Buna ziua doresc o programare la Kinetoterapeut Scrob Catalina!";
        break;
      case "Dr. Laura Toda":
        message = "Buna ziua! Doresc o programare la Doamna Doctor Laura Toda.";
        break;
      case "Dr. Avram Radu":
        message = "Buna ziua! Doresc o programare la Domnul Doctor Avram Radu.";
        break;
      case "Dr. Avram Adela":
        message = "Buna ziua! Doresc o programare la Doamna Doctor Avram Adela.";
        break;
      default:
        message = "Buna ziua, doresc sa fac o programare la clinica CordAorta Med.";
    }
  }
  
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};