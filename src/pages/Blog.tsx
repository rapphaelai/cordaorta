import React from 'react';
import { Calendar, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getWhatsAppLink } from '../utils/whatsapp';
import AuthorAvatar from '../components/AuthorAvatar';

const Blog = () => {
  const articles = [
    {
      id: 29,
      slug: "gripa-si-vsr-la-copii-simptome-ingrijire-semne-de-alarma",
      title: "Gripă și virusul sincițial respirator la copii: simptome, îngrijire și semne de alarmă",
      author: "Dr. Lupei Andrada",
      date: "7 Decembrie 2026",
      readTime: "3",
      excerpt: "Gripa și infecția cu virusul sincițial respirator (VSR) sunt frecvente în sezonul rece. Ambele pot provoca febră și tuse, însă VSR poate evolua uneori spre bronșiolită sau pneumonie, mai ales la sugari. Cum le recunoaștem, cum îngrijim copilul acasă și când cerem ajutor medical?"
    },
    {
      id: 28,
      slug: "ma-doare-in-piept-este-inima-sau-altceva",
      title: "Mă doare în piept. Este inima sau altceva?",
      author: "Dr. Cismaș Andreea",
      date: "15 Octombrie 2026",
      readTime: "8",
      excerpt: "Durerea în piept nu înseamnă automat infarct. Poate avea cauze cardiace, pulmonare, digestive, musculare sau poate apărea în timpul unui episod de anxietate. Totuși, simptomele se pot asemăna, iar cauza nu poate fi stabilită întotdeauna acasă. Când trebuie să sunăm la 112 și cum se stabilește cauza?"
    },
    {
      id: 27,
      slug: "insuficienta-cardiaca-tratament-ghid-esc-2026",
      title: "De ce obosesc atât de repede? Partea a II-a – Când diagnosticul este insuficiența cardiacă",
      author: "Dr. Cismaș Andreea",
      date: "28 August 2026",
      readTime: "10",
      excerpt: "Uneori, în spatele oboselii la efort, al lipsei de aer și al picioarelor umflate se află un diagnostic serios, dar tratabil: insuficiența cardiacă. Medicina modernă ne oferă astăzi posibilitatea de a schimba profund evoluția și viața pacientului. Ce aduce nou Ghidul ESC 2026?"
    },
    {
      id: 26,
      slug: "de-ce-obosesc-asa-de-repede-poate-fi-inima-de-vina",
      title: "De ce obosesc atât de repede? Poate fi inima de vină?",
      author: "Dr. Cismaș Andreea",
      date: "22 August 2026",
      readTime: "8",
      excerpt: "Oboseala este unul dintre cele mai frecvente simptome întâlnite în cabinet. De cele mai multe ori, ea poate avea explicații simple. Uneori însă, scăderea capacității de efort poate fi primul semnal al unei afecțiuni cardiovasculare. Când oboseala nu mai este doar oboseală?"
    },
    {
      id: 25,
      slug: "sauna-imersie-apa-rece-riscuri-inima",
      title: "Sauna urmată de imersia în apă rece – între beneficiile promovate și riscurile reale pentru inimă",
      author: "Dr. Cismaș Andreea",
      date: "10 Iulie 2026",
      readTime: "10",
      excerpt: "Alternanța dintre sauna fierbinte și imersia în apă foarte rece a devenit tot mai populară. Deși există unele dovezi privind anumite beneficii metabolice, din punct de vedere cardiologic această practică nu este lipsită de riscuri și poate declanșa evenimente severe, inclusiv aritmii maligne sau moarte cardiacă subită."
    },
    {
      id: 24,
      slug: "scleroterapia-tratament-minim-invaziv-vene",
      title: "Scleroterapia – tratamentul minim invaziv al venelor superficiale și al venectaziilor",
      author: "Dr. Avram Adela",
      date: "1 Iulie 2026",
      readTime: "6",
      excerpt: "Vasele fine roșiatice sau albăstrui, dar și unele vene reticulare vizibile, reprezintă una dintre cele mai frecvente probleme estetice și vasculare. La CordAorta Med, scleroterapia este efectuată după o evaluare completă a circulației venoase, pentru rezultate sigure și de durată."
    },
    {
      id: 23,
      slug: "consult-cardiologic-complet-nu-doar-ascultam-inima",
      title: 'De ce un consult cardiologic adevărat nu înseamnă doar „să ascultăm inima"?',
      author: "Dr. Cismaș Andreea",
      date: "16 Iunie 2026",
      readTime: "8",
      excerpt: "Inima nu funcționează izolată, ci într-o legătură permanentă cu toate celelalte organe ale corpului. Un consult cardiologic complet nu trebuie să se limiteze doar la ascultarea cordului cu stetoscopul, ci presupune o evaluare atentă a întregului organism."
    },
    {
      id: 22,
      slug: "obezitatea-si-hormonii-consult-endocrinologic",
      title: "Obezitatea și hormonii – când este necesar un consult endocrinologic?",
      author: "Dr. Toda Laura",
      date: "7 Iunie 2026",
      readTime: "5",
      excerpt: "Obezitatea este o boală cronică și complexă, influențată de numeroși factori. Deși majoritatea persoanelor cu obezitate nu au o afecțiune endocrină ca și cauză principală, există situații în care anumite dezechilibre hormonale pot favoriza creșterea în greutate sau pot îngreuna procesul de slăbire."
    },
    {
      id: 21,
      slug: "oboseala-la-efort-insuficienta-cardiaca",
      title: "Oboseala la efort și insuficiența cardiacă – un simptom care nu trebuie ignorat",
      author: "Dr. Cismaș Andreea",
      date: "8 Mai 2026",
      readTime: "7",
      excerpt: "Mulți pacienți observă la un moment dat că obosesc mai repede decât înainte, nu mai pot urca scările fără pauză, respiră greu la eforturi mici. De multe ori aceste simptome sunt puse pe seama stresului sau vârstei. Totuși, uneori ele pot reprezenta primele semne ale insuficienței cardiace."
    },
    {
      id: 20,
      slug: "inima-primul-semn-al-existentei",
      title: "Inima – primul semn al existenței",
      author: "Dr. Cismaș Andreea",
      date: "24 Aprilie 2026",
      readTime: "4",
      excerpt: "Inima începe să bată la doar câteva săptămâni după concepție, într-un moment în care viața este încă nevăzută și fragilă. Este uimitor cum, atât de devreme, apare acest prim semn al existenței – un ritm discret, dar esențial, care marchează începutul unei călătorii extraordinare."
    },
    {
      id: 19,
      slug: "palpitatiile-inimii-cauze-simptome-cand-mergi-la-cardiolog",
      title: "Palpitațiile inimii – cauze, simptome și când trebuie să mergi la cardiolog",
      author: "Dr. Cismaș Andreea",
      date: "14 Martie 2026",
      readTime: "8",
      excerpt: "Palpitațiile reprezintă senzația conștientă a bătăilor inimii, percepută ca bătăi rapide, puternice, neregulate sau \u201Efluturări\u201D în piept. Majoritatea oamenilor le experimentează la un moment dat. De multe ori sunt benigne, însă uneori pot indica o aritmie cardiacă sau o altă afecțiune cardiovasculară. Descoperă cauzele, simptomele și când trebuie să mergi la cardiolog."
    },
    {
      id: 18,
      slug: "test-rapid-hba1c-depistare-diabet-prediabet",
      title: "Test rapid pentru depistarea diabetului și prediabetului – Hemoglobina glicozilată (HbA1c)",
      author: "Dr. Cismaș Andreea",
      date: "4 Martie 2026",
      readTime: "5",
      excerpt: "La CordAorta Med, am introdus o nouă tehnologie medicală modernă – analizorul Performa A1c, care ne permite să detectăm prediabetul și diabetul în doar câteva secunde, direct în cabinet. Hemoglobina glicozilată este o analiză esențială care arată media valorilor glicemiei din ultimele 3 luni, oferind o imagine de ansamblu a modului în care organismul gestionează zahărul în sânge pe termen lung."
    },
    {
      id: 17,
      slug: "kinetoterapie-recuperare-cardiovasculara-musculoscheletala",
      title: "Kinetoterapie pentru recuperare cardiovasculară și musculoscheletală",
      author: "Dr. Cismaș Andreea",
      date: "4 Martie 2026",
      readTime: "6",
      excerpt: "La CordAorta Med, credem că recuperarea nu înseamnă doar refacerea forței fizice, ci și redobândirea echilibrului inimii și circulației. Sub îndrumarea kinetoterapeutei Scrob Cătălina, oferim programe personalizate de kinetoterapie și recuperare medicală pentru afecțiuni cardiovasculare și musculoscheletale, în contract cu Casa de Asigurări de Sănătate (CAS)."
    },
    {
      id: 16,
      slug: "captopril-sublingual-riscuri",
      title: "De ce nu mai folosim Captopril sub limbă? Lecții din practică și ghidurile actuale",
      author: "Dr. Cismaș Andreea",
      date: "14 Decembrie 2025",
      readTime: "8",
      excerpt: "Mult timp, Captoprilul sublingual a fost considerat soluția rapidă de urgență pentru tensiune crescută. Astăzi însă, ghidurile moderne arată că această practică este depășită și poate fi periculoasă. Descoperă de ce scăderile rapide ale tensiunii pot afecta grav perfuzia cerebrală și ce spune un caz real din practică."
    },
    {
      id: 14,
      slug: "sangerari-sub-tratament-anticoagulant",
      title: "Sângerările sub tratament anticoagulant – un semnal de ALARMĂ",
      author: "Dr. Cismaș Andreea",
      date: "23 Noiembrie 2025",
      readTime: "7",
      excerpt: "Tratamentul anticoagulant modern reduce dramatic riscul de accident vascular cerebral și embolie pulmonară. Însă scăderea dozelor în fața unei sângerări este o eroare dacă nu este investigată cauza reală. Anticoagulantul nu produce tumori sau ulcerații — el doar le face vizibile. Descoperă de ce sângerarea este un semnal de alarmă care trebuie investigat, nu ignorat."
    },
    {
      id: 13,
      slug: "diabetul-zaharat-boala-intregului-organism",
      title: "Diabetul Zaharat – O Boală a Întregului Organism și Principala Amenințare pentru Inimă",
      author: "Dr. Cismaș Andreea",
      date: "14 Noiembrie 2025",
      readTime: "10",
      excerpt: "Diabetul zaharat nu mai este privit astăzi doar ca o tulburare a glicemiei. Conform ghidurilor internaționale actualizate, diabetul este o boală cardiometabolică complexă, cu impact profund asupra vaselor de sânge, inimii, rinichilor și creierului. Descoperă abordarea cardiometabolică modernă în prevenția riscului cardiovascular."
    },
    {
      id: 9,
      slug: "medicina-un-mod-de-a-trai-nu-doar-o-profesie",
      title: "Medicina – un mod de a trăi, nu doar o profesie",
      author: "Dr. Cismaș Andreea",
      date: "15 Septembrie 2025",
      readTime: "4",
      excerpt: "În anul 2009, acum 16 ani, am pășit pentru prima dată pe drumul medicinei. Încă din copilărie am știut că vreau să fiu doctor pentru pacienți. Pentru mine, medicina nu a fost niciodată doar o meserie. Este o formă de dăruire."
    },
    {
      id: 8,
      slug: "investigatiile-cardiace-puzzle-ul-inimii-tale",
      title: "Investigațiile cardiace: Puzzle-ul inimii tale",
      author: "Dr. Cismaș Andreea",
      date: "27 August 2025",
      readTime: "5",
      excerpt: "Inima ta este ca un puzzle complex, iar investigațiile cardiace sunt piesele care ne ajută să înțelegem imaginea completă a sănătății tale cardiovasculare. Descoperă când și de ce sunt necesare principalele investigații cardiace."
    },
    {
      id: 7,
      slug: "controlul-cardiologic-in-sarcina-ce-trebuie-sa-stii",
      title: "Controlul cardiologic în sarcină: Ce trebuie să știi",
      author: "Dr. Cismaș Andreea",
      date: "16 August 2025",
      readTime: "6",
      excerpt: "Sarcina aduce transformări majore pentru inima femeii. Monitorizarea cardiologică este esențială pentru sănătatea mamei și copilului. Descoperă când este necesară evaluarea specializată, ce investigații sunt sigure și cum să ai o sarcină sănătoasă din punct de vedere cardiac."
    },
    {
      id: 6,
      slug: "colesterolul-crescut-ce-trebuie-sa-stii-despre-hipercolesterolemie",
      title: "Colesterolul crescut: Ce trebuie să știi despre hipercolesterolemie",
      author: "Dr. Cismaș Andreea",
      date: "22 Iulie 2025",
      readTime: "5",
      excerpt: "Colesterolul este esențial pentru organism, dar când valorile LDL sunt prea mari, apare un pericol tăcut. Descoperă tipurile de hipercolesterolemie, riscurile și tratamentul corect pentru prevenirea infarctului și accidentului vascular cerebral."
    },
    {
      id: 5,
      slug: "caldura-tensiunea-si-picioarele-umflate",
      title: "Căldura, tensiunea și picioarele umflate – ce se întâmplă vara cu circulația noastră?",
      author: "Dr. Cismaș Andreea",
      date: "5 Iulie 2025",
      readTime: "4",
      excerpt: "Vara vine cu soare, vacanțe… și foarte multe telefoane de la pacienți care spun același lucru: „Mi s-au umflat picioarele!\" Descoperă ce se întâmplă cu circulația noastră în zilele toride și cum să previi problemele vasculare de vară."
    },
    {
      id: 4,
      slug: "obezitatea-si-sindromul-de-apnee-in-somn",
      title: "Obezitatea și Sindromul de Apnee în Somn",
      author: "Dr. Cismaș Andreea",
      date: "25 Iunie 2025",
      readTime: "5",
      excerpt: "Un cerc vicios care afectează inima, creierul și viața de zi cu zi. Descoperă cum obezitatea și sindromul de apnee în somn sunt strâns legate și ce poți face pentru a preveni complicațiile grave."
    },
    {
      id: 3,
      slug: "palpitatiile-ce-sunt-si-de-ce-nu-trebuie-ignorate",
      title: "Palpitațiile – Ce sunt și de ce nu trebuie ignorate",
      author: "Dr. Cismaș Andreea",
      date: "20 Aprilie 2025",
      readTime: "3",
      excerpt: "Inima ta bate prea repede? Simți că „o ia la galop\"? Descoperă ce se ascunde în spatele palpitațiilor și de ce monitorizarea Holter EKG este esențială pentru un diagnostic corect."
    },
    {
      id: 2,
      slug: "holterul-de-tensiune-arteriala",
      title: "Holterul de Tensiune Arterială – Ce îți spune inima ta în tăcere, în 24 de ore!",
      author: "Dr. Cismaș Andreea",
      date: "15 Aprilie 2025",
      readTime: "4",
      excerpt: "Dușmanul tăcut nu doarme niciodată… Hipertensiunea arterială poate acționa în tăcere, chiar și în somn. Descoperă cum monitorizarea Holter TA pe 24 de ore poate salva vieți."
    },
    {
      id: 1,
      slug: "dusmanul-tacut-hipertensiunea-arteriala",
      title: "Dușmanul tăcut: Hipertensiunea arterială",
      author: "Dr. Cismaș Andreea",
      date: "10 Aprilie 2025",
      readTime: "3",
      excerpt: "Hipertensiunea arterială este una dintre cele mai răspândite afecțiuni ale secolului nostru. Descoperă de ce este periculos să te bazezi doar pe cum te simți și cum să-ți monitorizezi corect tensiunea."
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
            <h1 className="text-5xl font-display mb-4">Blog Medical</h1>
            <p className="text-xl max-w-2xl mx-auto">
              Articole și noutăți din lumea cardiologiei
            </p>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-8">
            {articles.map((article) => (
              <article key={article.id} className="vintage-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <AuthorAvatar author={article.author} />
                    <div>
                      <h3 className="font-display text-vernil-900">{article.author}</h3>
                      <p className="text-sm text-vernil-700">{article.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-vernil-700">
                    <Calendar className="h-5 w-5 mr-2" />
                    <span className="text-sm">Timp de citire: {article.readTime} min</span>
                  </div>
                </div>
                
                <h2 className="text-3xl font-display text-vernil-900 mb-4">
                  <Link 
                    to={`/blog/${article.slug}`}
                    className="hover:text-vernil-700 transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="text-lg text-vernil-800 mb-6">
                  {article.excerpt}
                </p>

                <div className="flex justify-between items-center">
                  <Link 
                    to={`/blog/${article.slug}`}
                    className="vintage-button inline-flex items-center"
                  >
                    Citește Articolul
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                  <a 
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:block text-vernil-700 hover:text-vernil-900 transition-colors"
                  >
                    Programează o Consultație
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;