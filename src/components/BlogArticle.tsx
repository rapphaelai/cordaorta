import React, { useEffect } from 'react';
import { Calendar, Heart, ArrowLeft } from 'lucide-react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { getWhatsAppLink } from '../utils/whatsapp';
import AuthorAvatar from './AuthorAvatar';

interface BlogArticleData {
  id: number;
  title: string;
  author: string;
  date: string;
  readTime: string;
  content: React.ReactNode;
  slug: string;
  image?: string;
}

const BlogArticle = () => {
  const { slug } = useParams<{ slug: string }>();

  const articles: BlogArticleData[] = [
    {
      id: 29,
      slug: "gripa-si-vsr-la-copii-simptome-ingrijire-semne-de-alarma",
      title: "Gripă și virusul sincițial respirator la copii: simptome, îngrijire și semne de alarmă",
      author: "Dr. Lupei Andrada",
      date: "7 Decembrie 2026",
      readTime: "3",
      image: "https://cordaortamed.ro/images/gripa-vsr-copii.jpg",
      content: (
        <>
          <div className="space-y-8">
            <div className="rounded-lg overflow-hidden mb-8 max-w-xl mx-auto">
              <img
                src="/images/gripa-vsr-copii.jpg"
                alt="Gripa și VSR la copii – CordAorta Med, Dr. Lupei Andrada, medic pediatru"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>

            <p className="text-xl text-vernil-800 font-semibold italic">
              Medicul pediatru explică
            </p>

            <p className="text-lg text-vernil-800">
              <strong>Gripa</strong> și infecția cu <strong>virusul sincițial respirator (VSR)</strong> sunt frecvente în sezonul rece. Ambele pot provoca febră și tuse, însă VSR poate evolua uneori spre bronșiolită sau pneumonie, mai ales la sugari.
            </p>
            <p className="text-lg text-vernil-800 font-semibold">
              Simptomele se pot suprapune, așa că diagnosticul nu se stabilește doar după felul în care tușește copilul.
            </p>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum se manifestă gripa?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Gripa începe adesea brusc. Copilul poate avea febră, frisoane, dureri musculare sau de cap, oboseală, tuse și durere în gât. La unii copii apar și vărsături sau diaree.
              </p>
              <p className="text-lg text-vernil-800">
                Copiii sub 5 ani, în special cei sub 2 ani, și copiii cu anumite boli cronice au un risc mai mare de complicații.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum se manifestă infecția cu VSR?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                VSR începe adesea cu nas înfundat sau secreții nazale, tuse și poftă de mâncare redusă. La unii copii, respirația se poate îngreuna după câteva zile.
              </p>
              <p className="text-lg text-vernil-800 mb-3">
                Sugarii pot deveni iritabili sau neobișnuit de somnolenți, pot mânca mai puțin ori pot avea pauze de respirație. Febra poate lipsi.
              </p>
              <p className="text-lg text-vernil-800">
                Prematurii și copiii cu boli cronice de inimă, plămâni sau imunitate pot avea risc mai mare de forme severe.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum îl îngrijim acasă?
              </h3>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>Oferiți-i copilului lichide și urmăriți-i respirația, alimentația și urinarea.</li>
                <li>Pentru febră sau disconfort, folosiți medicamente potrivite vârstei și greutății, conform recomandării medicului.</li>
                <li>Antibioticele nu tratează infecțiile virale.</li>
                <li>În gripă, medicul poate recomanda tratament antiviral, mai ales copiilor cu risc crescut sau cu forme severe. Acesta este mai eficient când este început cât mai devreme.</li>
              </ul>
            </div>

            <div className="bg-vernil-900 text-cream p-6 rounded-lg">
              <h3 className="text-2xl font-display mb-4">
                Când cerem ajutor medical?
              </h3>
              <p className="text-lg mb-3">Solicitați evaluare medicală urgentă dacă copilul:</p>
              <ul className="list-disc pl-6 text-lg space-y-2">
                <li>respiră greu sau foarte repede;</li>
                <li>i se retrag coastele când respiră;</li>
                <li>are buzele vineții;</li>
                <li>este greu de trezit;</li>
                <li>nu poate bea ori urinează mult mai rar.</li>
              </ul>
              <p className="text-lg mt-4 font-semibold">
                Febra la un sugar sub 3 luni necesită evaluare medicală promptă. Dacă simptomele se agravează sau reapar după o ameliorare, cereți sfatul medicului.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Prevenție
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Vaccinarea antigripală anuală este recomandată începând de la vârsta de 6 luni, conform indicației medicului.
              </p>
              <p className="text-lg text-vernil-800 mb-3">
                Pentru protecția sugarilor împotriva formelor severe de VSR există opțiuni de imunizare. Întrebați medicul despre recomandările și disponibilitatea din România.
              </p>
              <p className="text-lg text-vernil-800">
                Spălatul mâinilor, aerisirea încăperilor și evitarea contactului apropiat cu persoanele bolnave ajută la reducerea răspândirii virusurilor.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg">
              <p className="text-base text-vernil-700 italic">
                Articol informativ. Pentru diagnostic și recomandări adaptate copilului, adresați-vă medicului pediatru.
              </p>
              <p className="text-lg text-vernil-800 font-semibold mt-4">
                Dr. Lupei Andrada, medic pediatru
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 28,
      slug: "ma-doare-in-piept-este-inima-sau-altceva",
      title: "Mă doare în piept. Este inima sau altceva?",
      author: "Dr. Cismaș Andreea",
      date: "15 Octombrie 2026",
      readTime: "8",
      content: (
        <>
          <div className="space-y-8">
            <p className="text-xl text-vernil-800 font-semibold italic">
              Cardiologul explică
            </p>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <p className="text-lg text-vernil-800 italic mb-2">„Simt o apăsare în piept.”</p>
              <p className="text-lg text-vernil-800 italic mb-2">„Mă arde în capul pieptului.”</p>
              <p className="text-lg text-vernil-800 italic mb-2">„Durerea se duce spre braț.”</p>
              <p className="text-lg text-vernil-800 italic">„Este de la inimă, de la stomac sau de la coloană?”</p>
            </div>

            <p className="text-lg text-vernil-800">
              Durerea în piept nu înseamnă automat infarct. Poate avea cauze cardiace, pulmonare, digestive, musculare sau poate apărea în timpul unui episod de anxietate.
            </p>
            <p className="text-lg text-vernil-800 font-semibold">
              Totuși, simptomele se pot asemăna, iar cauza nu poate fi stabilită întotdeauna acasă. De aceea, o durere nouă, intensă sau diferită de ceea ce ai simțit anterior nu trebuie ignorată.
            </p>

            <div className="bg-white p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum se poate manifesta durerea cardiacă?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Durerea produsă de reducerea fluxului de sânge către inimă nu este întotdeauna o durere propriu-zisă. Pacientul o poate descrie ca:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>apăsare, presiune sau greutate în piept;</li>
                <li>strângere ori constricție;</li>
                <li>arsură sau senzație asemănătoare indigestiei;</li>
                <li>disconfort în centrul pieptului;</li>
                <li>durere care se extinde spre unul sau ambele brațe, umeri, spate, gât, mandibulă ori partea superioară a abdomenului.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                În angina stabilă, disconfortul apare frecvent la mers rapid, urcatul scărilor, frig sau stres emoțional și se ameliorează după oprirea efortului. Chiar dacă trece în repaus, simptomul necesită evaluare cardiologică.[1]
              </p>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Dacă durerea apare mai frecvent, la eforturi tot mai mici, durează mai mult sau începe să apară în repaus, situația poate fi instabilă și trebuie evaluată rapid.[2,3]
              </p>
            </div>

            <div className="bg-vernil-900 text-cream p-6 rounded-lg">
              <h3 className="text-2xl font-display mb-4">
                Când trebuie să sunăm la 112?
              </h3>
              <p className="text-lg mb-3">Solicitați imediat ajutor medical dacă durerea:</p>
              <ul className="list-disc pl-6 text-lg space-y-2">
                <li>este nouă, intensă sau persistentă;</li>
                <li>durează mai mult de câteva minute;</li>
                <li>dispare și reapare;</li>
                <li>apare în repaus sau la un efort foarte mic;</li>
                <li>este diferită ori mai puternică decât episoadele anterioare;</li>
                <li>este însoțită de lipsă de aer, transpirații reci, greață, amețeală, slăbiciune marcată sau pierderea stării de conștiență;</li>
                <li>se extinde spre brațe, spate, gât sau mandibulă.</li>
              </ul>
              <p className="text-lg mt-4 font-semibold">
                În această situație, nu așteptați să vedeți dacă trece și nu conduceți singur spre spital. Sunați la 112.
              </p>
              <p className="text-lg mt-4">
                O durere bruscă, extrem de intensă, care iradiază spre spate, precum și durerea asociată cu lipsă severă de aer pot indica și alte urgențe cardiovasculare, precum disecția de aortă sau embolia pulmonară.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-amber-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Femeile pot avea și alte manifestări
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Durerea sau disconfortul toracic reprezintă un simptom important atât la femei, cât și la bărbați. Unele femei pot prezenta însă mai frecvent simptome asociate precum:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>lipsă de aer;</li>
                <li>greață sau vărsături;</li>
                <li>transpirații reci;</li>
                <li>durere în spate, umăr ori mandibulă;</li>
                <li>oboseală neobișnuită;</li>
                <li>amețeală sau stare generală greu de explicat.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Aceste manifestări nu trebuie puse automat pe seama stresului, oboselii sau menopauzei.[4]
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Dacă durerea se modifică la mișcare, sigur nu este inima?
              </h3>
              <p className="text-lg text-vernil-800 mb-4 font-semibold">Nu neapărat.</p>
              <p className="text-lg text-vernil-800 mb-4">
                O durere bine localizată, accentuată la apăsare, mișcare sau inspirație profundă este mai frecvent de origine musculară ori costală, dar această caracteristică nu exclude singură o problemă cardiacă.
              </p>
              <p className="text-lg text-vernil-800 mb-4">
                La fel, senzația de arsură nu înseamnă întotdeauna reflux gastric. Uneori, ischemia cardiacă poate semăna cu o indigestie.
              </p>
              <p className="text-lg text-vernil-800">
                De aceea, expresia „durere atipică” este tot mai puțin recomandată. Simptomele trebuie considerate cardiace, posibil cardiace sau non-cardiace numai după evaluarea lor corectă.[4]
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum se stabilește cauza?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Evaluarea începe prin discutarea simptomelor și a factorilor de risc: hipertensiune arterială, diabet, colesterol crescut, fumat, boală renală, antecedente cardiovasculare sau cazuri de boală cardiacă în familie.
              </p>
              <p className="text-lg text-vernil-800 mb-3">În cazul durerii acute, investigațiile pot include:</p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>electrocardiograma;</li>
                <li>determinarea troponinei cardiace de înaltă sensibilitate;</li>
                <li>repetarea EKG-ului și a troponinei atunci când este necesar;</li>
                <li>examenul clinic și monitorizarea funcțiilor vitale;</li>
                <li>investigații imagistice, în funcție de situație.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Un EKG normal efectuat o singură dată nu exclude întotdeauna un sindrom coronarian acut.[2–4]
              </p>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Troponina crescută înseamnă întotdeauna infarct?
              </h3>
              <p className="text-lg text-vernil-800 mb-4 font-semibold">Nu.</p>
              <p className="text-lg text-vernil-800 mb-4">
                Noua Definiție universală a infarctului miocardic din 2026, elaborată împreună de ESC, ACC, AHA și WHF, subliniază diferența dintre infarctul miocardic și alte forme de leziune a mușchiului cardiac.[5]
              </p>
              <p className="text-lg text-vernil-800 mb-3">
                O valoare crescută a troponinei arată că există o leziune miocardică, dar nu stabilește singură cauza și nu înseamnă automat infarct. Rezultatul trebuie interpretat în dinamică, împreună cu:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>simptomele pacientului;</li>
                <li>modificările EKG;</li>
                <li>contextul clinic;</li>
                <li>investigațiile imagistice, atunci când sunt necesare.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                Documentul din 2026 recomandă utilizarea traseelor rapide de diagnostic bazate pe troponina cardiacă de înaltă sensibilitate și clasifică infarctul în funcție de mecanismul care l-a produs.[5]
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce investigații pot fi necesare ulterior?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Pentru durerile stabile sau repetate, medicul poate recomanda, în funcție de riscul și particularitățile pacientului:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>ecografie cardiacă;</li>
                <li>angio-CT coronarian;</li>
                <li>test de efort;</li>
                <li>ecografie de stres;</li>
                <li>tomoscintigrafie de perfuzie;</li>
                <li>RMN cardiac de stres;</li>
                <li>coronarografie, în cazurile selectate.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                Nu orice pacient are nevoie de toate aceste investigații. Alegerea lor trebuie personalizată.[1]
              </p>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Nu încerca să stabilești singur cauza durerii și nu o pune automat pe seama stomacului, coloanei sau stresului.
              </p>
            </div>

            <div className="bg-vernil-100 p-6 rounded-lg border-2 border-vernil-600 text-center">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Pentru dureri repetate sau apărute la efort
              </h3>
              <p className="text-lg text-vernil-800 mb-2">
                Programează o evaluare cardiologică la <strong>CordAorta Med</strong>:
              </p>
              <p className="text-lg text-vernil-800 mb-2">
                Tel: <strong>0740 044 206</strong> sau <strong>0754 508 172</strong>
              </p>
              <p className="text-lg text-vernil-800 mb-4">Str. Steagului nr. 91A, Arad</p>
              <p className="text-lg text-vernil-900 font-semibold">
                Durerea bruscă, intensă sau persistentă, însoțită de lipsă de aer, transpirații reci, greață ori stare de leșin reprezintă o urgență: sunați la 112.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h4 className="text-lg font-display text-vernil-900 mb-3">Referințe medicale</h4>
              <ol className="list-decimal pl-6 text-sm text-vernil-700 space-y-1">
                <li>European Society of Cardiology – 2024 ESC Guidelines for the Management of Chronic Coronary Syndromes.</li>
                <li>European Society of Cardiology – 2023 ESC Guidelines for the Management of Acute Coronary Syndromes.</li>
                <li>ACC/AHA/ACEP/NAEMSP/SCAI – 2025 Guideline for the Management of Patients With Acute Coronary Syndromes.</li>
                <li>AHA/ACC – 2021 Guideline for the Evaluation and Diagnosis of Chest Pain.</li>
                <li>ESC/ACC/AHA/WHF – Fifth Universal Definition of Myocardial Infarction, 2026.</li>
              </ol>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="text-sm text-vernil-700 italic">
                Material cu caracter informativ, actualizat în octombrie 2026. Nu înlocuiește consultația și evaluarea medicală individuală.
              </p>
            </div>

            <div className="text-center mt-8">
              <p className="text-lg font-display text-vernil-900">Dr. Andreea Cismaș</p>
              <p className="text-vernil-700">Medic specialist cardiolog</p>
              <p className="text-vernil-700">CordAorta Med</p>
              <p className="text-vernil-700 italic mt-2">Pentru noi, fiecare bătaie de inimă contează.</p>
            </div>
          </div>
        </>
      )
    },
    {
      id: 27,
      slug: "insuficienta-cardiaca-tratament-ghid-esc-2026",
      title: "De ce obosesc atât de repede? Partea a II-a – Când diagnosticul este insuficiența cardiacă",
      author: "Dr. Cismaș Andreea",
      date: "28 August 2026",
      readTime: "10",
      image: "https://imgur.com/wCveoMs.jpeg",
      content: (
        <>
          <div className="space-y-8">
            <div className="rounded-lg overflow-hidden mb-8">
              <img
                src="https://imgur.com/wCveoMs.jpeg"
                alt="Insuficiența cardiacă – tratament conform Ghidului ESC 2026"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>

            <p className="text-xl text-vernil-800 font-semibold italic">
              Partea a II-a - Cum poate tratamentul corect sa redea pacientului respiratia, puterea si speranta
            </p>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <p className="text-lg text-vernil-800 italic">
                „Acum doua saptamani ma opream dupa cativa pasi. Astazi am ajuns singur pana la cabinet. Parca sunt alt om."
              </p>
            </div>

            <p className="text-lg text-vernil-800">
              In prima parte a acestei serii am vorbit despre oboseala: cand poate fi explicata prin stres, somn insuficient sau lipsa miscarii si cand poate reprezenta un semnal al inimii. Ideea esentiala ramane aceeasi: oboseala este un simptom, nu un diagnostic.
            </p>

            <p className="text-lg text-vernil-800 font-semibold">
              Uneori insa, in spatele oboselii la efort, al lipsei de aer si al picioarelor umflate se afla un diagnostic serios, dar tratabil: insuficienta cardiaca.
            </p>

            <div className="bg-white p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Insuficienta cardiaca nu inseamna ca inima s-a oprit
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Inseamna ca inima nu mai reuseste sa pompeze sau sa primeasca sangele suficient de eficient pentru nevoile organismului. Uneori muschiul cardiac se contracta mai slab. Alteori, contractia pare pastrata, dar inima este rigida si se umple cu dificultate. In ambele situatii, pacientul poate avea simptome importante.
              </p>
              <p className="text-lg text-vernil-800">
                Multi oameni imi spun ca nu mai pot urca scarile, ca trebuie sa se opreasca dupa cativa pasi sau ca nu mai reusesc sa faca lucruri pe care inainte le faceau fara sa se gandeasca. Unii dorm cu mai multe perne pentru ca respira greu intinsi. Altii observa ca li se umfla gleznele, ca se ingrasa rapid prin retentie de apa ori ca obosesc chiar si cand se imbraca.
              </p>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Semnele care merita evaluate
              </h3>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>oboseala nou aparuta sau o scadere evidenta a capacitatii de efort;</li>
                <li>lipsa de aer la mers, la urcat scari, in pozitie culcata sau in timpul noptii;</li>
                <li>umflarea gleznelor si a gambelor;</li>
                <li>crestere rapida in greutate, de exemplu peste 2 kg intr-o saptamana;</li>
                <li>palpitatii, ameteali, tuse nocturna, balonare sau pierderea poftei de mancare.</li>
              </ul>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Diagnosticul pe care il tratez cu mandrie
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Insuficienta cardiaca este diagnosticul pe care il tratez cu mandrie. Nu pentru ca ar fi o boala usoara, ci pentru ca medicina moderna ne ofera astazi posibilitatea de a schimba profund evolutia si viata pacientului.
              </p>
              <p className="text-lg text-vernil-800 mb-4">
                Atunci cand diagnosticul este pus la timp, tratamentul este inceput corect, conform ghidului, iar pacientul revine la control in cel mult doua saptamani, de multe ori in fata mea se afla parca un alt om. Pacientul care se oprea dupa cativa pasi imi spune ca poate merge din nou. Cel care nu putea dormi intins incepe sa respire mai bine. Edemele se reduc, organismul elimina surplusul de apa, iar energia revine treptat.
              </p>
              <p className="text-lg text-vernil-800">
                Nu inseamna ca boala a disparut si nici ca fiecare pacient va raspunde identic. Inseamna ca un diagnostic corect, un tratament bine ales, monitorizarea atenta si implicarea pacientului pot produce schimbari extraordinare.
              </p>
            </div>

            <div className="bg-vernil-900 text-cream p-6 rounded-lg">
              <p className="text-lg italic">
                Medicina evolueaza, Slava Domnului! Iar noi, cu ajutorul Lui si folosind cu responsabilitate stiinta, putem salva vieti si putem reda oamenilor speranta.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-amber-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce aduce nou Ghidul ESC 2026
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Noul Ghid al Societatii Europene de Cardiologie pentru insuficienta cardiaca pune un accent si mai mare pe preventie, diagnostic precoce, initierea rapida a tratamentului si urmarirea apropiata a pacientului.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                1. O clasificare mai simpla
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Vechea categorie de insuficienta cardiaca cu fractie de ejectie usor redusa dispare. Ghidul descrie acum doua mari fenotipuri: insuficienta cardiaca cu fractie de ejectie redusa, atunci cand FEVS este sub 50%, si insuficienta cardiaca cu fractie de ejectie pastrata, cand FEVS este de cel putin 50%.
              </p>
              <p className="text-lg text-vernil-800 font-semibold">
                In plus, insuficienta cardiaca este privita in stadii, de la pacientul aflat doar la risc pana la boala avansata. Mesajul este important: nu trebuie sa asteptam ca pacientul sa ajunga sever simptomatic pentru a interveni.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                2. Tratamentul trebuie inceput si optimizat fara intarzieri
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Ghidul recomanda reevaluarea si cresterea treptata a tratamentului, cand este posibil, la intervale de 1-2 saptamani. Acesta este motivul pentru care chem pacientul repede la control: verific simptomele, tensiunea, pulsul, greutatea, edemele, functia renala si potasiul si ajustez tratamentul in siguranta.
              </p>
              <p className="text-lg text-vernil-800">
                In insuficienta cardiaca cu fractie de ejectie redusa, tratamentul fundamental se bazeaza pe asocierea precoce a medicamentelor care modifica evolutia bolii: inhibitor SGLT2, antagonist al receptorilor mineralocorticoizi, betablocant si tratament care actioneaza asupra sistemului renina-angiotensina, preferabil ARNI la pacientii potriviti. Diureticul este esential atunci cand exista congestie, pentru a elimina surplusul de lichid si a ameliora respiratia.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                3. Doua clase sunt recomandate acum indiferent de fractia de ejectie
              </h3>
              <p className="text-lg text-vernil-800">
                La pacientii cu insuficienta cardiaca simptomatica, ghidul recomanda inhibitorii SGLT2 si antagonistii receptorilor mineralocorticoizi indiferent de valoarea fractiei de ejectie, daca pacientul este eligibil si poate fi monitorizat corespunzator. Extinderea recomandarii pentru antagonistii receptorilor mineralocorticoizi la intregul spectru al fractiei de ejectie este una dintre cele mai importante noutati ale ghidului.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                4. Tratamentul nu se opreste doar pentru ca pacientul se simte bine
              </h3>
              <p className="text-lg text-vernil-800">
                Chiar daca simptomele dispar sau fractia de ejectie se imbunatateste, tratamentul fundamental trebuie, de regula, continuat la dozele maxime tolerate. O inima care si-a revenit sub tratament nu este automat o inima vindecata definitiv. Oprirea nejustificata a medicatiei poate permite bolii sa reapara.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-amber-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                5. Obezitatea este tratata ca parte a bolii, nu doar ca un numar pe cantar
              </h3>
              <p className="text-lg text-vernil-800">
                Pentru pacientii atent selectati, cu insuficienta cardiaca simptomatica, FEVS de cel putin 45% si IMC de minimum 30 kg/m2, semaglutida sau tirzepatida pot fi luate in considerare indiferent daca exista sau nu diabet. Scopul recomandarii este reducerea greutatii si imbunatatirea capacitatii de efort si a calitatii vietii. Indicatia trebuie stabilita medical, individual, nu doar pe baza dorintei de a slabi.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                6. Recuperarea cardiovasculara devine o parte esentiala a tratamentului
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Exercitiul fizic personalizat, in cadrul unui program multidisciplinar de recuperare cardiovasculara, este recomandat tuturor pacientilor stabili, daca nu exista contraindicatii. Dupa un episod de decompensare, recuperarea trebuie inceputa cat mai curand posibil, atunci cand este sigur.
              </p>
              <p className="text-lg text-vernil-800 font-semibold">
                Medicamentele ajuta inima sa functioneze mai eficient si reduc riscul de spitalizare si deces. Recuperarea ajuta pacientul sa isi recapete forta, increderea si independenta. Cele doua nu se exclud; se completeaza.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-800">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                De ce conteaza atat de mult controlul la doua saptamani
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Primele saptamani nu sunt o perioada de asteptare, ci una de tratament activ. La control pot observa daca pacientul elimina corect lichidele, daca mai are semne de congestie, daca tolereaza medicatia si daca dozele pot fi crescute.
              </p>
              <p className="text-lg text-vernil-800">
                Uneori schimbarea este vizibila rapid. Alteori este nevoie de rabdare, ajustari repetate si investigatii suplimentare. Important este ca pacientul sa nu ramana luni intregi pe o schema incompleta sau pe doze prea mici fara reevaluare.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce poate face pacientul acasa
              </h3>
              <ul className="space-y-3 text-lg text-vernil-800">
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> sa isi ia tratamentul exact cum a fost prescris si sa nu il intrerupa cand se simte mai bine;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> sa se cantareasca regulat, preferabil dimineata, in conditii asemanatoare;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> sa urmareasca edemele, respiratia si distanta pe care o poate parcurge;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> sa masoare tensiunea si pulsul conform recomandarii;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> sa respecte recomandarile individuale privind sarea, lichidele, alimentatia si miscarea;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> sa anunte medicul daca simptomele se agraveaza sau apar reactii adverse.</li>
              </ul>
            </div>

            <div className="bg-vernil-900 text-cream p-6 rounded-lg">
              <h3 className="text-2xl font-display mb-4">
                Cand este o urgenta
              </h3>
              <p className="text-lg mb-3">
                Sunati la 112 daca lipsa de aer este severa sau apare brusc, daca exista durere toracica persistenta, lesin, confuzie, buze vinetii, transpiratii reci ori o agravare rapida a starii generale.
              </p>
              <p className="text-lg font-semibold">
                Aceste situatii nu trebuie amanate pana la urmatorul control.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-800">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Un diagnostic serios, dar nu lipsit de speranta
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Insuficienta cardiaca ramane o boala importanta, care necesita monitorizare pe termen lung. Dar astazi avem mai multe posibilitati ca oricand sa prevenim agravarea, sa reducem spitalizarile, sa prelungim viata si sa redam pacientului capacitatea de a face lucrurile care conteaza pentru el.
              </p>
              <p className="text-lg text-vernil-800 mb-4">
                De aceea am ales sa scriu acest articol. Pentru ca omul care oboseste dupa cativa pasi sa nu creada automat ca este doar varsta, lipsa de conditie fizica sau ceva cu care trebuie sa se obisnuiasca. Uneori, in spatele oboselii se afla o inima care cere ajutor. Iar cand o ascultam la timp si tratam corect cauza, schimbarea poate fi extraordinara.
              </p>
              <p className="text-lg text-vernil-800 font-semibold italic">
                Asculta-ti organismul. Oboseala este un simptom, nu un diagnostic.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h4 className="text-lg font-display text-vernil-900 mb-3">Sursa medicala principala</h4>
              <p className="text-sm text-vernil-700">
                2026 ESC Guidelines for the management of heart failure, European Heart Journal, publicat la 28 august 2026.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="text-sm text-vernil-700 italic">
                Articolul are scop informativ si nu inlocuieste consultatia cardiologica. Tratamentul insuficientei cardiace se stabileste individual, in functie de tipul bolii, simptome, analize, functia renala, tensiune si celelalte afectiuni ale pacientului.
              </p>
            </div>

            <div className="text-center mt-8">
              <p className="text-lg font-display text-vernil-900">Dr. Andreea Cismas</p>
              <p className="text-vernil-700">Medic specialist cardiolog</p>
              <p className="text-vernil-700">CordAorta Med</p>
              <p className="text-vernil-700 italic mt-2">Pentru noi, fiecare bataie de inima conteaza.</p>
            </div>

            <div className="text-center">
              <a
                href="/Articol_Partea_II_Insuficienta_cardiaca_ESC_2026.docx"
                target="_blank"
                rel="noopener noreferrer"
                className="vintage-button inline-flex items-center"
              >
                Descarca articolul complet
              </a>
            </div>
          </div>
        </>
      )
    },
    {
      id: 26,
      slug: "de-ce-obosesc-asa-de-repede-poate-fi-inima-de-vina",
      title: "De ce obosesc atât de repede? Poate fi inima de vină?",
      author: "Dr. Cismaș Andreea",
      date: "22 August 2026",
      readTime: "8",
      image: "https://imgur.com/gk2mes2.jpeg",
      content: (
        <>
          <div className="space-y-8">
            <div className="rounded-lg overflow-hidden mb-8">
              <img
                src="https://imgur.com/gk2mes2.jpeg"
                alt="De ce obosesc atât de repede? Poate fi inima de vină?"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>

            <p className="text-xl text-vernil-800 font-semibold italic">
              Partea I - Cand oboseala poate fi un semnal al inimii
            </p>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <p className="text-lg text-vernil-800 italic mb-2">{'"'}Nu mai am energia de altadata.{'"'}</p>
              <p className="text-lg text-vernil-800 italic mb-2">{'"'}Obosesc numai cand urc cateva trepte.{'"'}</p>
              <p className="text-lg text-vernil-800 italic mb-2">{'"'}Trebuie sa ma opresc din mers ca sa-mi trag sufletul.{'"'}</p>
              <p className="text-lg text-vernil-800 italic">{'"'}Oare este de la varsta sau poate fi din cauza inimii?{'"'}</p>
            </div>

            <p className="text-lg text-vernil-800">
              Oboseala este unul dintre cele mai frecvente simptome intalnite in cabinet. De cele mai multe ori, ea poate avea explicatii simple: o perioada aglomerata, somn insuficient, stres, lipsa miscarii sau o alimentatie dezechilibrata.
            </p>

            <p className="text-lg text-vernil-800 font-semibold">
              Uneori insa, scaderea capacitatii de efort poate fi primul semnal al unei afectiuni cardiovasculare.
            </p>

            <div className="bg-white p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce inseamna, de fapt, {'"'}obosesc repede{'"'}?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Pentru medic, este foarte important sa inteleaga ce numeste pacientul {'"'}oboseala{'"'}. Este vorba despre somnolenta si lipsa generala de energie? Despre slabiciune musculara? Sau despre faptul ca, la mers, la urcatul scarilor ori in timpul activitatilor obisnuite, apar lipsa de aer, palpitatiile si nevoia de a face pauza?
              </p>
              <p className="text-lg text-vernil-800 font-semibold">
                Oboseala care poate sugera o cauza cardiaca se manifesta, de obicei, prin scaderea tolerantei la efort.
              </p>
              <p className="text-lg text-vernil-800 mt-4">
                Cu alte cuvinte, activitati pe care inainte le faceai fara dificultate incep sa devina tot mai solicitante. Nu oboseala aparuta dupa o zi grea este cea care ne atrage cel mai mult atentia, ci schimbarea fata de propriul nivel obisnuit: pana de curand urcai doua etaje fara sa te opresti, iar acum simti nevoia sa faci pauza dupa primul.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum poate inima sa provoace oboseala?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                In timpul efortului, muschii au nevoie de mai mult oxigen, iar inima trebuie sa pompeze o cantitate mai mare de sange. Daca inima nu reuseste sa raspunda corespunzator acestei solicitari, organismul poate transmite semnale precum:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>oboseala disproportionata fata de efort;</li>
                <li>lipsa de aer;</li>
                <li>slabiciune la nivelul picioarelor;</li>
                <li>palpitatii;</li>
                <li>ameteala;</li>
                <li>presiune sau disconfort in piept;</li>
                <li>nevoia de a te opri din mers.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                Astfel de manifestari pot aparea in insuficienta cardiaca, in anumite tulburari de ritm, in bolile valvelor inimii sau in boala coronariana.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-amber-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Manifestari mai putin tipice
              </h3>
              <p className="text-lg text-vernil-800">
                La unele persoane, inclusiv la femei, ischemia cardiaca poate fi insotita de manifestari mai putin sugestive la prima vedere: oboseala neobisnuita, lipsa de aer, greata, transpiratii, ameteala sau o stare generala dificil de explicat. Totusi, durerea sau disconfortul toracic raman manifestari importante si nu trebuie ignorate.
              </p>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Aceasta nu inseamna ca orice episod de oboseala reprezinta o problema cardiaca, ci ca o schimbare noua si evidenta nu trebuie ignorata.
              </p>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce simptome asociate ne fac sa ne gandim mai mult la inima?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Este indicata o evaluare medicala atunci cand oboseala:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>a aparut recent si nu are o explicatie evidenta;</li>
                <li>se accentueaza progresiv;</li>
                <li>apare la eforturi din ce in ce mai mici;</li>
                <li>este insotita de lipsa de aer;</li>
                <li>se asociaza cu palpitatii, ameteali sau senzatie de lesin;</li>
                <li>apare impreuna cu presiune ori durere in piept;</li>
                <li>este insotita de umflarea picioarelor;</li>
                <li>se asociaza cu dificultati de respiratie in pozitie culcata;</li>
                <li>provoaca treziri nocturne din cauza lipsei de aer.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                Evaluarea este cu atat mai importanta daca persoana are hipertensiune arteriala, diabet, colesterol crescut, fumeaza, are antecedente cardiovasculare sau cazuri de boala cardiaca in familie.
              </p>
            </div>

            <div className="bg-vernil-900 text-cream p-6 rounded-lg">
              <h3 className="text-2xl font-display mb-4">
                Cand este nevoie de ajutor imediat?
              </h3>
              <p className="text-lg mb-3">
                Sunati la 112 daca oboseala sau slabiciunea apar brusc si sunt insotite de:
              </p>
              <ul className="list-disc pl-6 text-lg space-y-2">
                <li>durere, presiune sau senzatie de apasare in piept;</li>
                <li>lipsa severa de aer;</li>
                <li>transpiratii reci;</li>
                <li>greata sau stare de rau intensa;</li>
                <li>ameteala severa sau pierderea starii de constienta;</li>
                <li>durere care iradiaza spre unul sau ambele brate, spate, umar, gat ori mandibula.</li>
              </ul>
              <p className="text-lg mt-4 font-semibold">
                Intr-o astfel de situatie, nu asteptati ca simptomele sa dispara si nu va deplasati singur la spital.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Oboseala este un simptom, nu un diagnostic
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Oboseala nu inseamna automat ca inima este bolnava. Anemia, afectiunile tiroidei, diabetul, bolile pulmonare, apneea in somn, anumite medicamente, stresul, depresia, somnul insuficient si lipsa activitatii fizice pot produce simptome asemanatoare.
              </p>
              <p className="text-lg text-vernil-800">
                De aceea, cauza nu poate fi stabilita doar pe baza unei senzatii si nici prin automedicatie. Discutia cu medicul, examenul clinic si, in functie de situatie, electrocardiograma, ecografia cardiaca, analizele de sange, monitorizarea Holter sau alte investigatii pot ajuta la identificarea problemei reale.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-800">
              <p className="text-lg text-vernil-800 mb-4 font-semibold">
                Asculta-ti organismul. Daca activitatile obisnuite au devenit dintr-odata mai grele, nu considera automat ca este doar varsta sau lipsa de energie.
              </p>
              <p className="text-lg text-vernil-800 italic">
                Uneori, oboseala este felul discret prin care inima ne spune ca are nevoie de atentie.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h4 className="text-lg font-display text-vernil-900 mb-3">Referinte medicale</h4>
              <ol className="list-decimal pl-6 text-sm text-vernil-700 space-y-1">
                <li>McDonagh TA, Metra M, Adamo M, et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. European Heart Journal. 2021;42(36):3599-3726.</li>
                <li>McDonagh TA, Metra M, Adamo M, et al. 2023 Focused Update of the 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. European Heart Journal. 2023;44(37):3627-3639.</li>
                <li>Van Gelder IC, Rienstra M, Bunting KV, et al. 2024 ESC Guidelines for the management of atrial fibrillation. European Heart Journal. 2024;45(36):3314-3414.</li>
                <li>Vrints C, Andreotti F, Koskinas KC, et al. 2024 ESC Guidelines for the management of chronic coronary syndromes. European Heart Journal. 2024;45(36):3415-3537.</li>
                <li>Praz F, Borger MA, Lanz J, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. European Heart Journal. 2025;46(44):4635-4736.</li>
                <li>Byrne RA, Rossello X, Coughlan JJ, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. European Heart Journal. 2023;44(38):3720-3826.</li>
                <li>American Heart Association. Heart Failure Signs and Symptoms. Ultima revizuire: 29 mai 2025.</li>
                <li>American Heart Association. Warning Signs of a Heart Attack. Ultima revizuire: 12 decembrie 2024.</li>
                <li>NHS. Tiredness and Fatigue - Causes, Evaluation and Warning Signs.</li>
              </ol>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="text-sm text-vernil-700 italic">
                Materialul are caracter informativ si nu inlocuieste consultatia si evaluarea medicala individuala.
              </p>
            </div>

            <div className="text-center mt-8">
              <p className="text-lg font-display text-vernil-900">Dr. Andreea Cismas</p>
              <p className="text-vernil-700">Medic specialist cardiolog</p>
              <p className="text-vernil-700">CordAorta Med</p>
              <p className="text-vernil-700 italic mt-2">Pentru noi, fiecare bataie de inima conteaza.</p>
            </div>

            <div className="text-center">
              <a
                href="/De_ce_obosesc_a%C8%99a_de_repede_.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="vintage-button inline-flex items-center"
              >
                Descarca articolul PDF
              </a>
            </div>
          </div>
        </>
      )
    },
    {
      id: 25,
      slug: "sauna-imersie-apa-rece-riscuri-inima",
      title: "Sauna urmată de imersia în apă rece – între beneficiile promovate și riscurile reale pentru inimă",
      author: "Dr. Cismaș Andreea",
      date: "10 Iulie 2026",
      readTime: "10",
      content: (
        <>
          <div className="space-y-8">
            <p className="text-lg text-vernil-800">
              In ultimele zile, tragicul deces al fostului fotbalist Gabriel Muresan a readus in atentia publicului un subiect insuficient discutat din perspectiva medicala: impactul expunerii bruste la temperaturi extreme asupra sistemului cardiovascular.
            </p>
            <p className="text-lg text-vernil-800">
              Alternanta dintre sauna fierbinte si imersia in apa foarte rece a devenit tot mai populara, fiind prezentata frecvent in mediul online drept o metoda de recuperare musculara, intarire a sistemului imunitar si crestere a rezilientei organismului.
            </p>
            <p className="text-lg text-vernil-800">
              Desi exista unele dovezi privind anumite beneficii metabolice si asupra recuperarii dupa efort, din punct de vedere cardiologic aceasta practica nu este lipsita de riscuri. Pentru unele persoane, ea poate reprezenta un stres cardiovascular important si, in situatii particulare, poate declansa evenimente severe, inclusiv aritmii maligne sau moarte cardiaca subita.
            </p>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum reactioneaza organismul in timpul saunei?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Expunerea la temperaturi ridicate produce modificari fiziologice complexe, asemanatoare celor intalnite in timpul unui efort fizic moderat:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>vasodilatatie periferica importanta;</li>
                <li>cresterea frecventei cardiace cu aproximativ 50-70%;</li>
                <li>cresterea debitului cardiac cu pana la 60-70%;</li>
                <li>transpiratie abundenta, cu pierdere de apa si electroliti;</li>
                <li>reducerea volumului circulant si tendinta la deshidratare.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                Aceste adaptari sunt, in general, bine tolerate de persoanele sanatoase, insa solicita suplimentar sistemul cardiovascular.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce se intampla cand intram imediat in apa foarte rece?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Problema apare atunci cand organismul incalzit este expus brusc la apa rece. Contactul cu apa rece determina o activare intensa a sistemului nervos simpatic, care produce:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>vasoconstrictie periferica severa;</li>
                <li>cresterea rapida a tensiunii arteriale;</li>
                <li>majorarea postincarcarii ventriculului stang;</li>
                <li>eliberarea masiva de adrenalina si noradrenalina.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                In paralel, daca fata este scufundata sau vine in contact cu apa rece, este activat reflexul de scufundare ("diving reflex"), mediat de nervul vag, care determina bradicardie si modificari ale conducerii electrice cardiace.
              </p>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                „Autonomic conflict" -- mecanismul care poate declansa aritmii fatale
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Literatura de specialitate descrie un fenomen denumit autonomic conflict. In aceasta situatie, inima primeste simultan doua comenzi contradictorii:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>sistemul nervos simpatic stimuleaza accelerarea activitatii cardiace;</li>
                <li>sistemul nervos parasimpatic incearca sa o incetineasca.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Aceasta activare simultana destabilizeaza activitatea electrica a miocardului si reprezinta unul dintre cele mai bine documentate mecanisme implicate in aparitia tahicardiei ventriculare, fibrilatiei ventriculare si a mortii cardiace subite in timpul imersiei in apa rece.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-amber-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                De ce poate aparea infarctul miocardic?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Trecerea brusca la apa rece creste considerabil tensiunea arteriala si consumul de oxigen al inimii. La persoanele care prezinta placi de aterom la nivelul arterelor coronare, chiar daca acestea nu au fost diagnosticate anterior, necesarul crescut de oxigen poate depasi aportul disponibil. Consecintele pot include:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>ischemie miocardica acuta;</li>
                <li>infarct miocardic;</li>
                <li>aritmii ventriculare severe;</li>
                <li>stop cardiac.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                In plus, deshidratarea si pierderea electrolitilor produse prin transpiratie reduc pragul de aparitie al aritmiilor, iar hiperventilatia reflexa determinata de contactul cu apa rece poate amplifica instabilitatea electrica a miocardului.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cine prezinta cel mai mare risc?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Riscul este mai mare la persoanele care au:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>boala coronariana;</li>
                <li>hipertensiune arteriala;</li>
                <li>insuficienta cardiaca;</li>
                <li>cardiomiopatii hipertrofice sau dilatative;</li>
                <li>sindrom QT lung;</li>
                <li>sindrom Brugada;</li>
                <li>tahicardie ventriculara catecolaminergica polimorfa;</li>
                <li>antecedente de sincopa sau aritmii;</li>
                <li>consum de alcool;</li>
                <li>deshidratare;</li>
                <li>efort fizic intens inainte de sauna.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Este important de retinut ca numeroase persoane care sufera moarte cardiaca subita nu stiau ca au o afectiune cardiovasculara. Uneori, primul simptom al unei boli cardiace este chiar evenimentul fatal.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-800">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Exista beneficii demonstrate?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Sauna utilizata in mod corect a fost asociata in mai multe studii observationale, in special cele provenite din Finlanda, cu un risc mai redus de evenimente cardiovasculare si mortalitate, atunci cand este practicata regulat si fara contraste termice extreme.
              </p>
              <p className="text-lg text-vernil-800 mb-4">
                In ceea ce priveste baile reci, dovezile existente sugereaza posibile beneficii asupra recuperarii musculare si a perceptiei durerii dupa efort, insa rezultatele privind efectele cardiovasculare pe termen lung sunt limitate si insuficiente pentru a sustine recomandarea acestei practici in populatia generala.
              </p>
              <p className="text-lg text-vernil-800 font-semibold">
                Pana in prezent, ghidurile europene si americane de cardiologie nu recomanda alternanta brusca dintre sauna fierbinte si imersia in apa foarte rece ca metoda de preventie cardiovasculara.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Recomandarile cardiologului
              </h3>
              <ul className="space-y-3 text-lg text-vernil-800">
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> Evitati intrarea imediata in apa foarte rece dupa sauna.</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> Permiteti organismului sa se raceasca progresiv timp de cateva minute.</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> Hidratati-va corespunzator inainte si dupa sauna.</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> Evitati consumul de alcool inainte de expunerea la temperaturi extreme.</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> Persoanele cu boli cardiovasculare sau factori de risc ar trebui sa solicite sfatul medicului cardiolog inainte de a practica terapii bazate pe contraste termice.</li>
              </ul>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cand trebuie solicitat ajutor medical?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Solicitati imediat asistenta medicala daca dupa expunerea la temperaturi extreme apar:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>durere toracica;</li>
                <li>dificultati de respiratie;</li>
                <li>palpitatii persistente;</li>
                <li>ameteala severa;</li>
                <li>pierderea starii de constiinta.</li>
              </ul>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-800">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Concluzii
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Expunerea la temperaturi extreme reprezinta un test important pentru sistemul cardiovascular. In timp ce sauna, utilizata responsabil, poate face parte dintr-un stil de viata sanatos pentru multe persoane, trecerea brusca intr-o baie foarte rece produce modificari hemodinamice si neurovegetative intense, care pot deveni periculoase la persoanele susceptibile.
              </p>
              <p className="text-lg text-vernil-800 font-semibold">
                In cardiologie, preventia inseamna identificarea riscului inainte ca acesta sa se transforme intr-o tragedie. O evaluare cardiologica periodica, controlul factorilor de risc si respectarea limitelor fiziologice ale organismului pot salva vieti.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h4 className="text-lg font-display text-vernil-900 mb-3">Bibliografie selectiva</h4>
              <ol className="list-decimal pl-6 text-sm text-vernil-700 space-y-1">
                <li>Hannuksela ML, Ellahham S. Benefits and risks of sauna bathing. American Journal of Medicine. 2001;110:118-126.</li>
                <li>Laukkanen T, et al. Sauna bathing is inversely associated with cardiovascular disease and all-cause mortality. JAMA Internal Medicine. 2015;175(4):542-548.</li>
                <li>Tipton MJ, et al. The autonomic conflict hypothesis of cold water immersion. Experimental Physiology. 2017.</li>
                <li>European Society of Cardiology. 2021 Guidelines on cardiovascular disease prevention. European Heart Journal. 2021.</li>
                <li>American Heart Association. Scientific statements regarding exercise, environmental stress and cardiovascular safety.</li>
                <li>Tipton MJ. Cold water immersion: sudden death and cardiac arrhythmias. Extreme Physiology & Medicine.</li>
              </ol>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="text-sm text-vernil-700 italic">
                Acest articol are scop informativ si nu inlocuieste consultul medical de specialitate. Fiecare pacient este diferit, cu simptome, antecedente si nevoi specifice, motiv pentru care recomandarile medicale trebuie individualizate in urma unei evaluari complete.
              </p>
            </div>

            <div className="text-center mt-8">
              <p className="text-lg font-display text-vernil-900">Dr. Cismas Andreea</p>
              <p className="text-vernil-700">Medic specialist Cardiologie</p>
              <p className="text-vernil-700">CordAorta Med</p>
            </div>

            <div className="text-center">
              <a
                href="/Saună.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="vintage-button inline-flex items-center"
              >
                Descarca articolul PDF
              </a>
            </div>
          </div>
        </>
      )
    },
    {
      id: 24,
      slug: "scleroterapia-tratament-minim-invaziv-vene",
      title: "Scleroterapia – tratamentul minim invaziv al venelor superficiale și al venectaziilor",
      author: "Dr. Avram Adela",
      date: "1 Iulie 2026",
      readTime: "6",
      content: (
        <>
          <div className="space-y-8">
            <p className="text-xl text-vernil-800 font-semibold italic">
              Picioarele tale merita sa fie sanatoase si frumoase.
            </p>
            <p className="text-lg text-vernil-800">
              Vasele fine rosiatice sau albastrui ("vene in panza de paianjen"), dar si unele vene reticulare vizibile, reprezinta una dintre cele mai frecvente probleme estetice si vasculare intalnite la femei, dar si la barbati.
            </p>
            <p className="text-lg text-vernil-800">
              La <strong>Clinica CordAorta Med</strong>, aceste proceduri sunt efectuate de <strong>Dr. Avram Adela -- medic specialist chirurgie vasculara</strong>, dupa o evaluare completa a circulatiei venoase.
            </p>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce este scleroterapia?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Scleroterapia este o procedura minim invaziva prin care se injecteaza, cu ajutorul unui ac foarte fin, o substanta sclerozanta in venele afectate. Aceasta produce inchiderea controlata a venei, care in timp este resorbita de organism, iar circulatia este preluata de venele sanatoase.
              </p>
              <p className="text-lg text-vernil-800 mb-3">Rezultatul este:</p>
              <ul className="space-y-2 text-lg text-vernil-800">
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> diminuarea sau disparitia venelor inestetice;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> ameliorarea senzatiei de picioare grele;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> reducerea disconfortului local;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> imbunatatirea aspectului estetic al membrelor inferioare.</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cine poate beneficia?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Scleroterapia este indicata pacientilor care prezinta:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>telangiectazii ("vase sparte", vene in panza de paianjen);</li>
                <li>vene reticulare albastrui;</li>
                <li>unele varice de dimensiuni mici si medii, atent selectionate;</li>
                <li>simptome precum senzatia de greutate, arsura sau disconfort asociate insuficientei venoase superficiale.</li>
              </ul>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-amber-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce investigatii efectuam inainte?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                La CordAorta Med nu tratam doar aspectul estetic, ci identificam cauza. Inaintea oricarei proceduri sunt recomandate:
              </p>
              <ul className="space-y-2 text-lg text-vernil-800">
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10003;</span> consultatie de chirurgie vasculara;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10003;</span> ecografie Doppler venoasa a membrelor inferioare;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10003;</span> evaluarea sistemului venos superficial si profund;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10003;</span> stabilirea indicatiei terapeutice personalizate.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Ecografia Doppler este esentiala deoarece uneori venele vizibile la suprafata reprezinta doar consecinta unei insuficiente venoase mai profunde. In aceste situatii, tratarea exclusiva a venelor superficiale nu ofera rezultatul dorit.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum se desfasoara procedura?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Procedura este realizata in cabinet, fara internare si fara anestezie. Medicul injecteaza cu un ac foarte fin substanta sclerozanta direct in vasele afectate.
              </p>
              <p className="text-lg text-vernil-800 mb-3">
                Procedura dureaza aproximativ <strong>15-30 de minute</strong>, in functie de numarul si dimensiunea venelor tratate. Majoritatea pacientilor descriu doar un usor disconfort sau o senzatie tranzitorie de intepatura.
              </p>
              <p className="text-lg text-vernil-800">
                Dupa tratament, pacientul poate pleca acasa si isi poate relua activitatile obisnuite.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce recomandari exista dupa procedura?
              </h3>
              <ul className="space-y-3 text-lg text-vernil-800">
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> mers pe jos timp de 20-30 minute imediat dupa tratament;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> purtarea ciorapilor compresivi conform indicatiei medicului;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> evitarea bailor fierbinti, saunei si expunerii la temperaturi ridicate in primele zile;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> evitarea expunerii directe la soare si a bronzului asupra zonelor tratate pana la disparitia completa a eventualelor echimoze sau hiperpigmentari;</li>
                <li className="flex items-start"><span className="text-green-600 mr-2 font-bold">&#10004;</span> prezentarea la controlul recomandat.</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Care este cea mai buna perioada pentru scleroterapie?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Desi procedura poate fi efectuata in orice perioada a anului, <strong>toamna, iarna si inceputul primaverii</strong> sunt considerate perioadele ideale, deoarece:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>temperaturile sunt mai scazute si permit purtarea confortabila a ciorapilor compresivi;</li>
                <li>expunerea la soare este redusa, diminuand riscul aparitiei hiperpigmentarii;</li>
                <li>pana la sezonul cald exista suficient timp pentru obtinerea rezultatului estetic optim, deoarece disparitia venelor tratate este progresiva si poate necesita mai multe sedinte.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                In sezonul cald procedura se poate realiza in continuare, insa este necesara respectarea cu strictete a recomandarilor privind protectia solara si compresia.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-800">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cate sedinte sunt necesare?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Numarul sedintelor difera de la un pacient la altul si depinde de:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>extinderea leziunilor;</li>
                <li>tipul venelor tratate;</li>
                <li>existenta insuficientei venoase;</li>
                <li>raspunsul individual la tratament.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                Uneori este suficienta o singura sedinta, iar in alte cazuri sunt necesare mai multe tratamente efectuate la intervale recomandate de medic.
              </p>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                La CordAorta Med
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                La Clinica CordAorta Med, tratamentul venelor superficiale este precedat intotdeauna de o evaluare vasculara completa. Scopul nostru nu este doar imbunatatirea aspectului estetic, ci si identificarea si tratarea corecta a insuficientei venoase atunci cand aceasta este prezenta.
              </p>
              <p className="text-lg text-vernil-800 font-semibold">
                Dr. Avram Adela va poate recomanda cea mai potrivita solutie terapeutica, adaptata fiecarui caz, pentru rezultate sigure, naturale si de durata.
              </p>
              <p className="text-lg text-vernil-800 mt-4 font-semibold italic">
                Pentru noi, fiecare pas conteaza la fel de mult ca fiecare bataie de inima.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="text-sm text-vernil-700 italic">
                Acest articol are scop informativ si nu inlocuieste consultul medical de specialitate. Fiecare pacient este diferit, cu simptome, antecedente si nevoi specifice, motiv pentru care recomandarile medicale trebuie individualizate in urma unei evaluari complete.
              </p>
            </div>

            <div className="text-center mt-8">
              <p className="text-lg font-display text-vernil-900">Dr. Avram Adela</p>
              <p className="text-vernil-700">Medic specialist chirurgie vasculara</p>
              <p className="text-vernil-700">CordAorta Med</p>
            </div>

            <div className="text-center">
              <a
                href="/Scleroterapie.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="vintage-button inline-flex items-center"
              >
                Descarca articolul PDF
              </a>
            </div>
          </div>
        </>
      )
    },
    {
      id: 23,
      slug: "consult-cardiologic-complet-nu-doar-ascultam-inima",
      title: 'De ce un consult cardiologic adevărat nu înseamnă doar „să ascultăm inima"?',
      author: "Dr. Cismaș Andreea",
      date: "16 Iunie 2026",
      readTime: "8",
      image: "https://i.imgur.com/h5kwglG.jpeg",
      content: (
        <>
          <div className="space-y-8">
            <div className="rounded-lg overflow-hidden mb-8">
              <img
                src="https://i.imgur.com/h5kwglG.jpeg"
                alt="Consult cardiologic complet"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>

            <p className="text-lg text-vernil-800">
              De multe ori, pacientii vin la cardiolog spunand: „Doamna doctor, verificati-mi inima sa vedeti daca este bine." Insa realitatea medicala este mult mai complexa. Inima nu functioneaza izolat, ci intr-o legatura permanenta cu toate celelalte organe ale corpului. De aceea, un consult cardiologic complet nu trebuie sa se limiteze doar la ascultarea cordului cu stetoscopul, ci presupune o evaluare atenta a intregului organism, folosind aparatura si investigatii moderne.
            </p>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Inima -- „dirijorul" unei orchestre numite organism
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Inima pompeaza sangele catre fiecare celula din corp, dar, la randul ei, depinde de buna functionare a altor organe. O problema aparuta intr-un alt sistem poate avea consecinte directe asupra sanatatii cardiovasculare.
              </p>
              <p className="text-lg text-vernil-800">
                Un pacient poate avea palpitatii cauzate de o tulburare tiroidiana, dificultati de respiratie determinate de o afectiune pulmonara sau hipertensiune arteriala secundara unei boli renale. Daca ne concentram exclusiv asupra inimii, riscam sa tratam doar efectul si sa omitem adevarata cauza.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Rinichii si inima -- o relatie stransa
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Rinichii regleaza tensiunea arteriala si echilibrul apei si electrolitilor din organism. Atunci cand functia renala este afectata, pot aparea:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>hipertensiune arteriala dificil de controlat;</li>
                <li>retentie de lichide si agravarea insuficientei cardiace;</li>
                <li>tulburari de ritm prin modificarea nivelului potasiului si al altor electroliti.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Nu intamplator exista termenul de sindrom cardiorenal, care descrie influenta reciproca dintre cele doua organe.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Plamanii pot „vorbi" prin inima
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Bolile pulmonare precum BPOC, astmul bronsic sau apneea obstructiva in somn determina scaderea oxigenarii organismului si obliga inima sa depuna un efort suplimentar. In timp, pot aparea:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>hipertensiune pulmonara;</li>
                <li>dilatarea inimii drepte;</li>
                <li>aritmii;</li>
                <li>insuficienta cardiaca.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4">
                De multe ori, ceea ce pacientul percepe drept o problema cardiaca isi are originea la nivel pulmonar.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-amber-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Hormonii influenteaza sanatatea inimii
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Dezechilibrele endocrine reprezinta unele dintre cele mai frecvente cauze ascunse ale afectiunilor cardiovasculare. Astfel:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>hipertiroidismul poate provoca palpitatii si fibrilatie atriala;</li>
                <li>hipotiroidismul favorizeaza cresterea colesterolului;</li>
                <li>diabetul zaharat accelereaza procesul de ateroscleroza;</li>
                <li>obezitatea si sindromul metabolic cresc semnificativ riscul de infarct si accident vascular cerebral;</li>
                <li>excesul de cortizol sau alte tulburari hormonale pot determina hipertensiune arteriala.</li>
              </ul>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ficatul si metabolismul grasimilor
              </h3>
              <p className="text-lg text-vernil-800">
                Ficatul gras si tulburarile metabolismului lipidic au un impact major asupra riscului cardiovascular. Valorile crescute ale colesterolului si trigliceridelor nu reprezinta doar cifre pe o analiza, ci contribuie la formarea placilor de aterom in artere si la aparitia infarctului miocardic sau a accidentului vascular cerebral.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Sangele si vasele -- transportatorii vietii
              </h3>
              <p className="text-lg text-vernil-800">
                Anemia poate determina oboseala, tahicardie si senzatie de lipsa de aer. Tulburarile de coagulare pot favoriza trombozele sau sangererile, iar boala arteriala periferica reprezinta adesea un semnal de alarma ca ateroscleroza afecteaza intregul organism si nu doar arterele inimii.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-800">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                De ce sunt importante aparatele si investigatiile?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Un consult cardiologic modern inseamna mult mai mult decat un stetoscop. In functie de simptomele pacientului si de factorii de risc, evaluarea poate include:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>electrocardiograma (EKG);</li>
                <li>ecocardiografie;</li>
                <li>monitorizare Holter EKG;</li>
                <li>Holter de tensiune arteriala;</li>
                <li>indice glezna-brat pentru evaluarea circulatiei periferice;</li>
                <li>analize de sange;</li>
                <li>evaluarea functiei renale si hepatice;</li>
                <li>investigatii endocrine sau pulmonare atunci cand situatia o impune.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Aceste investigatii ne permit sa intelegem cauza reala a simptomelor si sa stabilim un plan terapeutic personalizat.
              </p>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Tratam omul, nu doar inima
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Medicina moderna se indeparteaza tot mai mult de abordarea fragmentata. Un pacient nu este „o inima", „un rinichi" sau „un plaman". Este un intreg in care fiecare organ influenteaza functionarea celorlalte.
              </p>
              <p className="text-lg text-vernil-800 font-semibold">
                Un consult cardiologic complet inseamna sa privim dincolo de electrocardiograma si dincolo de stetoscop. Inseamna sa cautam cauza, sa prevenim complicatiile si sa intelegem ca sanatatea inimii incepe cu sanatatea intregului organism.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-800">
              <p className="text-lg text-vernil-800 mb-4 font-semibold">
                Nu asteptati pana cand inima cere ajutor!
              </p>
              <p className="text-lg text-vernil-800 mb-4">
                Aveti grija de inima dumneavoastra inainte ca ea sa va atraga atentia prin boala. Nu asteptati aparitia durerii in piept, a palpitatiilor severe sau a unui eveniment cardiovascular major pentru a solicita un consult.
              </p>
              <p className="text-lg text-vernil-800 mb-4">
                Multe afectiuni cardiovasculare pot fi prevenite, depistate precoce si tratate eficient atunci cand pacientul beneficiaza de o evaluare completa si personalizata.
              </p>
              <p className="text-lg text-vernil-800">
                La <strong>CordAorta Med</strong>, credem ca medicina de calitate inseamna sa privim pacientul in ansamblu. Evaluam nu doar inima, ci si legatura ei cu rinichii, plamanii, sistemul endocrin, metabolismul si vasele de sange, pentru a identifica adevarata cauza a simptomelor si pentru a oferi cele mai bune solutii terapeutice.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="text-sm text-vernil-700 italic">
                Acest articol are scop informativ si nu inlocuieste consultul medical de specialitate. Fiecare pacient este diferit, cu simptome, antecedente si nevoi specifice, motiv pentru care recomandarile medicale trebuie individualizate in urma unei evaluari complete.
              </p>
            </div>

            <div className="text-center mt-8">
              <p className="text-lg font-display text-vernil-900">Dr. Cismas Andreea</p>
              <p className="text-vernil-700">Medic cardiolog</p>
              <p className="text-vernil-700">Preventie, diagnostic si recuperare cardiovasculara</p>
            </div>
          </div>
        </>
      )
    },
    {
      id: 22,
      slug: "obezitatea-si-hormonii-consult-endocrinologic",
      title: "Obezitatea și hormonii – când este necesar un consult endocrinologic?",
      author: "Dr. Toda Laura",
      date: "7 Iunie 2026",
      readTime: "5",
      image: "https://imgur.com/GWJBHoi.jpeg",
      content: (
        <>
          <div className="space-y-8">
            <div className="rounded-lg overflow-hidden mb-8">
              <img
                src="https://imgur.com/GWJBHoi.jpeg"
                alt="Obezitatea și hormonii – consult endocrinologic"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>

            <p className="text-lg text-vernil-800">
              Conform ghidurilor medicale actuale, obezitatea este o boală cronică și complexă, influențată de numeroși factori: alimentație, activitate fizică, predispoziție genetică, mediu, metabolism și hormoni.
            </p>

            <p className="text-lg text-vernil-800">
              Deși majoritatea persoanelor cu obezitate nu au o afecțiune endocrină ca și cauză principală, există situații în care anumite dezechilibre hormonale pot favoriza creșterea în greutate sau pot îngreuna procesul de slăbire.
            </p>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cele mai frecvente cauze endocrinologice
              </h3>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>hipotiroidismul;</li>
                <li>rezistența la insulină;</li>
                <li>sindromul ovarelor polichistice;</li>
                <li>modificările hormonale asociate menopauzei;</li>
                <li>mai rar, sindromul Cushing și alte afecțiuni endocrine.</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-amber-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Când este util un consult endocrinologic?
              </h3>
              <p className="text-lg text-vernil-800">
                Un consult endocrinologic poate fi util atunci când excesul ponderal este asociat cu:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2 mt-3">
                <li>oboseală persistentă;</li>
                <li>tulburări menstruale;</li>
                <li>infertilitate;</li>
                <li>poftă crescută de dulce;</li>
                <li>acumularea grăsimii abdominale;</li>
                <li>dificultăți importante în pierderea în greutate.</li>
              </ul>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-800">
              <p className="text-lg text-vernil-800">
                La <strong>CordAorta Med</strong>, <strong>Dr. Toda Laura</strong>, medic specialist endocrinolog, vă stă la dispoziție pentru evaluarea completă a statusului hormonal și stabilirea unui plan terapeutic personalizat.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Abordarea modernă a obezității
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                În acord cu recomandările actuale, managementul obezității presupune o abordare complexă, care poate include:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>optimizarea stilului de viață;</li>
                <li>consiliere nutrițională;</li>
                <li>activitate fizică adaptată;</li>
                <li>pentru pacienții eligibili, terapii medicamentoase moderne destinate tratamentului obezității.</li>
              </ul>
            </div>

            <p className="text-lg text-vernil-800 font-semibold">
              Scopul nu este doar scăderea în greutate, ci îmbunătățirea stării generale de sănătate, reducerea riscului cardiovascular și prevenirea complicațiilor pe termen lung.
            </p>

            <div className="bg-vernil-50 p-4 rounded-lg border-l-4 border-vernil-800">
              <p className="text-lg text-vernil-800">
                Puteți descărca materialul complet în format PDF: {' '}
                <a
                  href="/Obezitatea_%C8%99i_hormonii.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-vernil-900 underline font-semibold hover:text-vernil-700 transition-colors"
                >
                  Descarcă PDF
                </a>
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="text-sm text-vernil-700 italic">
                Acest material este destinat exclusiv informării pacienților. Nu reprezintă un consult medical, un diagnostic sau o recomandare terapeutică individualizată.
              </p>
            </div>

            <div className="text-center mt-8">
              <p className="text-lg font-display text-vernil-900">Dr. Toda Laura</p>
              <p className="text-vernil-700">Medic Specialist Endocrinolog</p>
              <p className="text-vernil-700">CordAorta Med</p>
            </div>
          </div>
        </>
      )
    },
    {
      id: 21,
      slug: "oboseala-la-efort-insuficienta-cardiaca",
      title: "Oboseala la efort și insuficiența cardiacă – un simptom care nu trebuie ignorat",
      author: "Dr. Cismaș Andreea",
      date: "8 Mai 2026",
      readTime: "7",
      image: "https://imgur.com/oNM6r7L.jpeg",
      content: (
        <>
          <div className="space-y-8">
            <div className="rounded-lg overflow-hidden mb-8">
              <img
                src="https://imgur.com/oNM6r7L.jpeg"
                alt="Oboseala la efort și insuficiența cardiacă"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>

            <p className="text-lg text-vernil-800">
              Mulți pacienți observă la un moment dat că:
            </p>
            <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
              <li>obosesc mai repede decât înainte;</li>
              <li>nu mai pot urca scările fără pauză;</li>
              <li>respiră greu la eforturi mici;</li>
              <li>simt că „nu mai au energie".</li>
            </ul>

            <p className="text-lg text-vernil-800">
              De multe ori aceste simptome sunt puse pe seama stresului, vârstei sau oboselii cotidiene. Totuși, uneori ele pot reprezenta primele semne ale <strong>insuficienței cardiace</strong>.
            </p>

            <p className="text-lg text-vernil-800">
              Conform celor mai noi recomandări, insuficiența cardiacă este una dintre cele mai frecvente boli cardiovasculare și apare atunci când inima nu mai reușește să pompeze sângele suficient de eficient pentru nevoile organismului.
            </p>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                De ce apare oboseala?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                În mod normal, la efort, inima crește cantitatea de sânge și oxigen trimisă către mușchi. În insuficiența cardiacă, acest mecanism nu mai funcționează corespunzător, iar organismul începe să resimtă:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>oboseală rapidă;</li>
                <li>lipsă de aer;</li>
                <li>scăderea rezistenței fizice;</li>
                <li>nevoia de pauze frecvente.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 italic">
                Pacienții spun adesea: „Înainte puteam face aceste lucruri fără probleme."
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cele mai frecvente simptome
              </h3>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>oboseala la efort;</li>
                <li>lipsa de aer;</li>
                <li>palpitațiile;</li>
                <li>umflarea picioarelor;</li>
                <li>creșterea în greutate prin retenție de apă;</li>
                <li>tuse nocturnă;</li>
                <li>senzația de sufocare în poziția culcat.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                În unele cazuri, simptomele apar lent și pot fi ignorate luni sau chiar ani.
              </p>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cine are risc mai mare?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Riscul este mai mare la pacienții cu:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>hipertensiune arterială;</li>
                <li>diabet;</li>
                <li>fibrilație atrială;</li>
                <li>infarct miocardic în antecedente;</li>
                <li>obezitate;</li>
                <li>boală renală;</li>
                <li>fumat;</li>
                <li>sindrom metabolic;</li>
                <li>sedentarism.</li>
              </ul>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce investigații sunt necesare?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Evaluarea cardiologică poate include:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>consult cardiologic;</li>
                <li>electrocardiogramă (ECG);</li>
                <li>ecografie cardiacă;</li>
                <li>analize specifice precum NT-proBNP;</li>
                <li>test de efort;</li>
                <li>Holter ECG și monitorizarea tensiunii;</li>
                <li>angio CT de artere coronare / angiocoronarografie – acolo unde este cazul;</li>
                <li>RMN cardiac în cazuri selecționate.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Ecografia cardiacă rămâne una dintre cele mai importante investigații pentru evaluarea funcției inimii.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-amber-500">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Deficitul de fier și oboseala
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Noile ghiduri europene subliniază importanța deficitului de fier la pacienții cu insuficiență cardiacă. Acesta poate accentua:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>oboseala;</li>
                <li>lipsa de energie;</li>
                <li>scăderea capacității de efort.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                De aceea, evaluarea corectă a pacientului trebuie să fie completă și individualizată!
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Stilul de viață contează
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Controlul tensiunii arteriale, renunțarea la fumat, alimentația echilibrată, activitatea fizică adaptată și controlul greutății au un rol esențial în prevenția și evoluția insuficienței cardiace.
              </p>
              <p className="text-lg text-vernil-800 mb-3">
                Oboseala la efort nu trebuie ignorată, mai ales atunci când:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>apare progresiv;</li>
                <li>limitează activitățile zilnice;</li>
                <li>se asociază cu lipsă de aer sau palpitații.</li>
              </ul>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Diagnosticată la timp, insuficiența cardiacă poate fi controlată mult mai eficient, iar calitatea vieții pacientului poate fi semnificativ îmbunătățită.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-800">
              <p className="text-lg text-vernil-800 mb-4">
                La <strong>CordAorta Med</strong> – diagnosticăm și tratăm insuficiența cardiacă conform celor mai noi recomandări și ghiduri europene. Abordarea pacientului include evaluare cardiologică completă, tratamente moderne personalizate, monitorizare atentă și sprijin pentru recuperarea cardiovasculară.
              </p>
              <p className="text-lg text-vernil-800">
                Totodată, pacienții pot beneficia și de recuperare cardiacă prin gimnastică medicală și programe de kinetoterapie decontate prin CAS, acolo unde există indicație medicală.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="text-sm text-vernil-700 italic">
                Acest articol este destinat informării pacienților și are rol educativ. Nu reprezintă un material academic și nu poate înlocui consultația medicală. Diagnosticul și recomandările terapeutice trebuie stabilite individual, în urma unui consult cardiologic și a investigațiilor necesare.
              </p>
            </div>

            <div className="text-center mt-8">
              <p className="text-lg font-display text-vernil-900">Dr. Cismaș Andreea</p>
              <p className="text-vernil-700">Medic cardiolog</p>
              <p className="text-vernil-700">Prevenție, diagnostic și recuperare cardiovasculară</p>
            </div>
          </div>
        </>
      )
    },
    {
      id: 20,
      slug: "inima-primul-semn-al-existentei",
      title: "Inima – primul semn al existenței",
      author: "Dr. Cismaș Andreea",
      date: "24 Aprilie 2026",
      readTime: "4",
      image: "https://imgur.com/6MZa6cS.jpeg",
      content: (
        <>
          <div className="space-y-8">
            <div className="rounded-lg overflow-hidden mb-8">
              <img
                src="https://imgur.com/6MZa6cS.jpeg"
                alt="Inima – primul semn al existenței"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>

            <p className="text-lg text-vernil-800">
              Inima începe să bată la doar câteva săptămâni după concepție, într-un moment în care viața este încă nevăzută și fragilă. Este uimitor cum, atât de devreme, apare acest prim semn al existenței – un ritm discret, dar esențial, care marchează începutul unei călătorii extraordinare.
            </p>

            <p className="text-lg text-vernil-800">
              Ceea ce fascinează profund este faptul că inima nu are nevoie de o comandă externă pentru a porni. Ea funcționează prin propriul ei sistem electric, format din celule capabile să genereze impulsuri și să coordoneze contracțiile. Este ca și cum ar avea, încă de la început, un „ceas" interior perfect reglat, care îi dă viață.
            </p>

            <p className="text-lg text-vernil-800">
              În fazele inițiale, inima nu seamănă cu forma pe care o știm, ci este o structură simplă, în continuă transformare. Și totuși, chiar și în această formă incipientă, începe să pompeze sângele, susținând dezvoltarea întregului organism. Este o dovadă că viața nu așteaptă perfecțiunea pentru a începe, ci crește și se organizează pas cu pas, cu o precizie uimitoare.
            </p>

            <p className="text-lg text-vernil-800">
              De-a lungul întregii vieți, inima rămâne fidelă acestui mecanism propriu. Ritmul ei poate fi influențat de emoții, de efort sau de liniște, dar esența funcționării ei vine din interior. Bate neîntrerupt, fără pauză, susținând fiecare clipă a existenței noastre.
            </p>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <p className="text-lg text-vernil-800 italic">
                Privind toate acestea, nu putem să nu fim copleșiți de cât de profundă și atent orchestrată este viața. În tăcere, fără zgomot, într-un spațiu nevăzut, începe să bată o inimă. Și poate tocmai aici se află una dintre cele mai simple și profunde înțelegeri: că există un Creator care pune în noi viață, care aprinde această primă bătaie… și tot El este Cel care, la un moment dat, o oprește.
              </p>
            </div>
          </div>
        </>
      )
    },
    {
      id: 19,
      slug: "palpitatiile-inimii-cauze-simptome-cand-mergi-la-cardiolog",
      title: "Palpitațiile inimii – cauze, simptome și când trebuie să mergi la cardiolog",
      author: "Dr. Cismaș Andreea",
      date: "14 Martie 2026",
      readTime: "8",
      image: "https://i.imgur.com/EB4uW2I.jpeg",
      content: (
        <>
          <div className="space-y-8">
            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce sunt palpitațiile?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Palpitațiile reprezintă senzația conștientă a bătăilor inimii, pe care pacientul o poate percepe ca:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>bătăi rapide ale inimii</li>
                <li>bătăi puternice</li>
                <li>bătăi neregulate</li>
                <li>„fluturări" în piept</li>
                <li>senzația că inima „sare peste o bătaie"</li>
              </ul>
            </div>

            <p className="text-lg text-vernil-800">
              Majoritatea oamenilor experimentează palpitații la un moment dat în viață. De multe ori acestea sunt benigne, însă uneori pot indica o <strong>aritmie cardiacă</strong> sau o altă <strong>afecțiune cardiovasculară</strong>.
            </p>

            <div className="bg-white p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Care sunt cele mai frecvente cauze ale palpitațiilor?
              </h3>

              <h4 className="text-xl font-display text-vernil-900 mb-3 mt-4">
                1. Aritmii cardiace
              </h4>
              <p className="text-lg text-vernil-800 mb-3">
                Palpitațiile sunt frecvent cauzate de tulburări de ritm cardiac, cum ar fi:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2 mb-4">
                <li>extrasistole atriale / supraventriculare</li>
                <li>extrasistole ventriculare</li>
                <li>tahicardie supraventriculară</li>
                <li>fibrilație atrială</li>
                <li>tahicardie ventriculară sau alte aritmii atriale / supraventriculare / ventriculare</li>
              </ul>
              <div className="bg-red-50 p-4 rounded mt-2">
                <p className="text-lg text-vernil-900 font-semibold">
                  Unele dintre aceste aritmii sunt benigne, dar altele necesită tratament și monitorizare cardiologică!
                </p>
              </div>

              <h4 className="text-xl font-display text-vernil-900 mb-3 mt-6">
                2. Factori legați de stilul de viață
              </h4>
              <p className="text-lg text-vernil-800 mb-3">
                Palpitațiile pot apărea și în absența unei boli cardiace, fiind declanșate de:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2 mb-4">
                <li>consum excesiv de cafea sau energizante</li>
                <li>alcool</li>
                <li>fumat</li>
                <li>stres și anxietate</li>
                <li>lipsa somnului</li>
                <li>deshidratare</li>
              </ul>

              <h4 className="text-xl font-display text-vernil-900 mb-3 mt-6">
                3. Alte afecțiuni medicale
              </h4>
              <p className="text-lg text-vernil-800 mb-3">
                Uneori palpitațiile pot fi semnul unei alte probleme medicale, cum ar fi:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>hipertiroidism</li>
                <li>anemie</li>
                <li>febră</li>
                <li>hipoglicemie</li>
                <li>dezechilibre electrolitice / deshidratare</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-amber-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce simptome pot însoți palpitațiile?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                În unele situații, palpitațiile pot fi însoțite de:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2 mb-4">
                <li>amețeli</li>
                <li>senzație de leșin</li>
                <li>dificultăți de respirație</li>
                <li>durere toracică</li>
                <li>transpirații reci</li>
              </ul>
              <div className="bg-amber-50 p-4 rounded">
                <p className="text-lg text-vernil-900 font-semibold">
                  Dacă apar aceste simptome, este importantă evaluarea cardiologică rapidă.
                </p>
              </div>
            </div>

            <div className="bg-vernil-100 p-6 rounded-lg border-2 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-6">
                Cum se investighează palpitațiile?
              </h3>
              <p className="text-lg text-vernil-800 mb-6">
                La clinica <strong>CordAorta Med</strong>, evaluarea palpitațiilor include mai multe etape:
              </p>

              <div className="space-y-6">
                <div className="bg-white p-5 rounded-lg">
                  <h4 className="text-xl font-display text-vernil-900 mb-3">Consultația cardiologică</h4>
                  <p className="text-lg text-vernil-800 mb-2">Medicul analizează:</p>
                  <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-1">
                    <li>frecvența episoadelor</li>
                    <li>durata lor</li>
                    <li>factorii declanșatori</li>
                    <li>istoricul familial de boli cardiace</li>
                  </ul>
                </div>

                <div className="bg-white p-5 rounded-lg">
                  <h4 className="text-xl font-display text-vernil-900 mb-3">Electrocardiograma (ECG)</h4>
                  <p className="text-lg text-vernil-800 mb-2">ECG-ul este prima investigație și poate identifica:</p>
                  <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-1">
                    <li>aritmii cardiace</li>
                    <li>tulburări de conducere</li>
                    <li>semne de ischemie cardiacă</li>
                  </ul>
                </div>

                <div className="bg-white p-5 rounded-lg">
                  <h4 className="text-xl font-display text-vernil-900 mb-3">Monitorizarea Holter ECG</h4>
                  <p className="text-lg text-vernil-800 mb-2">
                    Dacă palpitațiile nu apar în timpul consultației, se poate recomanda:
                  </p>
                  <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-1">
                    <li>Holter ECG 24 sau 48 de ore</li>
                  </ul>
                  <p className="text-lg text-vernil-800 mt-2">
                    Această investigație înregistrează permanent ritmul inimii și poate identifica aritmiile episodice.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-lg">
                  <h4 className="text-xl font-display text-vernil-900 mb-3">Ecocardiografia</h4>
                  <p className="text-lg text-vernil-800 mb-2">
                    Ecografia cardiacă permite evaluarea structurii și funcției inimii și poate depista:
                  </p>
                  <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-1">
                    <li>boli valvulare</li>
                    <li>cardiomiopatii</li>
                    <li>modificări ale funcției cardiace</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum se tratează palpitațiile?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Tratamentul depinde de <strong>cauza identificată</strong>!
              </p>

              <h4 className="text-xl font-display text-vernil-900 mb-3">Modificări ale stilului de viață</h4>
              <p className="text-lg text-vernil-800 mb-2">În multe situații sunt suficiente:</p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2 mb-4">
                <li>reducerea consumului de cafeină / nicotină / alcool, ideal renunțarea la fumat și alcool</li>
                <li>gestionarea stresului</li>
                <li>somn adecvat</li>
                <li>hidratare corectă</li>
              </ul>

              <h4 className="text-xl font-display text-vernil-900 mb-3 mt-4">Tratament medicamentos</h4>
              <p className="text-lg text-vernil-800 mb-2">În anumite aritmii pot fi prescrise:</p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2 mb-4">
                <li>beta-blocante</li>
                <li>blocante de canale de calciu</li>
                <li>medicamente antiaritmice</li>
              </ul>

              <h4 className="text-xl font-display text-vernil-900 mb-3 mt-4">Proceduri cardiologice</h4>
              <p className="text-lg text-vernil-800 mb-2">În cazurile selectate se pot recomanda:</p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>ablația prin cateter</li>
                <li>implantarea unui pacemaker</li>
                <li>implantarea unui defibrilator cardiac</li>
              </ul>
            </div>

            <div className="bg-red-50 p-6 rounded-lg border-2 border-red-400">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Când trebuie să mergi la cardiolog?
              </h3>
              <p className="text-lg text-vernil-800 mb-3">
                Consultația cardiologică este recomandată dacă:
              </p>
              <ul className="list-disc pl-6 text-lg text-vernil-800 space-y-2">
                <li>palpitațiile apar frecvent</li>
                <li>sunt însoțite de amețeli sau leșin</li>
                <li>apar la efort</li>
                <li>există antecedente de boli cardiace</li>
                <li>există istoric familial de moarte subită cardiacă</li>
              </ul>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Concluzie
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Palpitațiile sunt un simptom frecvent și adesea benign, însă uneori pot indica o problemă cardiacă importantă. <strong>Evaluarea corectă</strong> permite stabilirea diagnosticului și alegerea tratamentului adecvat.
              </p>
            </div>

            <div className="bg-vernil-100 p-6 rounded-lg border-2 border-vernil-600 text-center">
              <p className="text-lg text-vernil-800 mb-2">
                <strong>Programări – CordAorta Med – Arad</strong>
              </p>
              <p className="text-lg text-vernil-800 mb-2">
                Str. Steagului nr 91A
              </p>
              <p className="text-lg text-vernil-800 mb-4">
                Tel: 0742 040 182 sau 0754 508 172
              </p>
              <p className="text-lg text-vernil-900 font-semibold">
                Consultații cardiologice complete pentru diagnosticarea și tratamentul aritmiilor cardiace.
              </p>
            </div>

            <div className="text-center text-vernil-800">
              <p className="mb-1">Cu grijă și dedicare,</p>
              <p className="font-display mb-1">Dr. Cismaș Andreea</p>
              <p className="mb-1">CordAorta Med</p>
              <p className="flex items-center justify-center">
                Cu <Heart className="h-5 w-5 mx-1 text-red-500" />, pentru inima ta.
              </p>
            </div>
          </div>
        </>
      )
    },
    {
      id: 18,
      slug: "test-rapid-hba1c-depistare-diabet-prediabet",
      title: "Test rapid pentru depistarea diabetului și prediabetului – Hemoglobina glicozilată (HbA1c)",
      author: "Dr. Cismaș Andreea",
      date: "4 Martie 2026",
      readTime: "5",
      content: (
        <>
          <div className="space-y-8">
            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <p className="text-lg text-vernil-800">
                La <strong>CordAorta Med</strong>, am introdus o nouă tehnologie medicală modernă – <strong>analizorul Performa A1c</strong>, care ne permite să detectăm prediabetul și diabetul în doar câteva secunde, direct în cabinet.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce este hemoglobina glicozilată (HbA1c)?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Hemoglobina glicozilată este o analiză care arată <strong>media valorilor glicemiei din ultimele 3 luni</strong>.
              </p>
              <p className="text-lg text-vernil-800">
                Spre deosebire de glicemia simplă, care poate varia de la o oră la alta, HbA1c oferă o <strong>imagine de ansamblu</strong> a modului în care organismul tău gestionează zahărul în sânge pe termen lung.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-amber-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                De ce este important acest test?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Pentru că <strong>diabetul și prediabetul evoluează silențios</strong>. Mulți pacienți nu știu că au această afecțiune, până când apar complicațiile grave:
              </p>
              <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800">
                <li>infarct miocardic</li>
                <li>accident vascular cerebral</li>
                <li>afectarea rinichilor, nervilor sau vaselor de sânge</li>
              </ul>
              <div className="bg-amber-50 p-4 rounded mt-4">
                <p className="text-lg text-vernil-900 font-semibold">
                  Un rezultat crescut al HbA1c poate fi primul semn că organismul tău are nevoie de atenție și echilibru.
                </p>
              </div>
            </div>

            <div className="bg-vernil-100 p-6 rounded-lg border-2 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum se face testul?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-lg text-vernil-800 flex items-start">
                    <span className="text-vernil-600 font-bold mr-2">&#10004;</span>
                    O picătură de sânge capilar sau venos
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-lg text-vernil-800 flex items-start">
                    <span className="text-vernil-600 font-bold mr-2">&#10004;</span>
                    Rezultat în câteva secunde
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-lg text-vernil-800 flex items-start">
                    <span className="text-vernil-600 font-bold mr-2">&#10004;</span>
                    Fără să fie nevoie să fii nemâncat
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-lg text-vernil-800 flex items-start">
                    <span className="text-vernil-600 font-bold mr-2">&#10004;</span>
                    Interpretare imediată de către medicul cardiolog
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                De ce la CordAorta Med?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Pentru că privim inima ca parte dintr-un întreg. <strong>Diabetul dezechilibrat este una dintre cele mai frecvente cauze ale bolilor cardiovasculare.</strong>
              </p>
              <p className="text-lg text-vernil-800">
                Prin detectarea precoce a dezechilibrelor glicemice, putem interveni rapid, prevenind complicațiile majore.
              </p>
            </div>

            <div className="bg-vernil-900 text-cream p-8 rounded-lg">
              <h3 className="text-2xl font-display mb-4">
                Programează-te acum
              </h3>
              <p className="text-lg mb-2">
                <strong>CordAorta Med</strong>
              </p>
              <p className="text-lg mb-2">
                Str. Steagului nr. 91A, Arad
              </p>
              <p className="text-lg mb-4">
                Telefon: <strong>0742 040 182</strong> sau <strong>0754 508 172</strong>
              </p>
              <p className="text-lg italic">
                Diagnostic precis, imediat, fără așteptare. Pentru o inimă sănătoasă, controlul glicemiei este primul pas.
              </p>
            </div>
          </div>
        </>
      )
    },
    {
      id: 17,
      slug: "kinetoterapie-recuperare-cardiovasculara-musculoscheletala",
      title: "Kinetoterapie pentru recuperare cardiovasculară și musculoscheletală",
      author: "Dr. Cismaș Andreea",
      date: "4 Martie 2026",
      readTime: "6",
      content: (
        <>
          <div className="space-y-8">
            <div className="rounded-lg overflow-hidden">
              <img
                src="https://i.imgur.com/EB4uW2I.jpeg"
                alt="Kinetoterapie pentru recuperare cardiovasculară și musculoscheletală"
                className="w-full h-auto rounded-lg"
              />
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <p className="text-lg text-vernil-800">
                La CordAorta Med, credem că recuperarea nu înseamnă doar refacerea forței fizice, ci și redobândirea echilibrului inimii și circulației.
              </p>
              <p className="text-lg text-vernil-800 mt-4">
                Sub îndrumarea kinetoterapeutei <strong>Scrob Cătălina</strong>, oferim programe personalizate de kinetoterapie și recuperare medicală pentru afecțiuni cardiovasculare și musculoscheletale, <strong>în contract cu Casa de Asigurări de Sănătate (CAS)</strong>.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Recuperare cardiovasculară
              </h3>
              <p className="text-lg text-vernil-800 mb-4">Destinată pacienților cu:</p>
              <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800 mb-6">
                <li>infarct miocardic în antecedente</li>
                <li>cardiopatie ischemică cronică</li>
                <li>insuficiență cardiacă</li>
                <li>hipertensiune arterială</li>
                <li>aritmii cardiace (fibrilație atrială, extrasistole etc.)</li>
                <li>post-intervenții coronariene (angioplastie, stent, by-pass aorto-coronarian)</li>
                <li>post-intervenții valvulare</li>
                <li>sindroame de anxietate cu manifestări cardiace (palpitații, dispnee de efort)</li>
                <li>oboseală, intoleranță la efort, dispnee la efort minim</li>
              </ul>
              <div className="bg-vernil-50 p-4 rounded">
                <h4 className="text-xl font-semibold text-vernil-900 mb-2">Obiective:</h4>
                <p className="text-lg text-vernil-800">
                  Creșterea toleranței la efort, reglarea tensiunii arteriale, reducerea frecvenței cardiace de repaus, oxigenarea țesuturilor și îmbunătățirea calității vieții.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Recuperare vasculară
              </h3>
              <p className="text-lg text-vernil-800 mb-4">Pentru pacienții cu:</p>
              <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800 mb-6">
                <li>arteriopatie obliterantă a membrelor inferioare</li>
                <li>insuficiență venoasă cronică, varice, picioare grele</li>
                <li>post-tromboză venoasă profundă</li>
                <li>stază limfatică (limfedem) – drenaj prin masaj și gimnastică</li>
              </ul>
              <div className="bg-vernil-50 p-4 rounded">
                <h4 className="text-xl font-semibold text-vernil-900 mb-2">Obiective:</h4>
                <p className="text-lg text-vernil-800">
                  Stimularea circulației, reducerea edemelor, ameliorarea durerii, redarea mobilității și prevenirea complicațiilor vasculare.
                </p>
              </div>
            </div>

            <div className="bg-vernil-100 p-6 rounded-lg border-2 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Alte tipuri de recuperare
              </h3>
              <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800">
                <li>recuperare post-AVC (neurologică)</li>
                <li>recuperare ortopedică și post-traumatică</li>
                <li>recuperare după intervenții chirurgicale</li>
                <li>kinetoterapie pentru dureri de coloană, musculatura spatelui și alte articulații</li>
                <li>reeducare posturală și programe de tonifiere generală</li>
              </ul>
            </div>

            <div className="bg-vernil-900 text-cream p-8 rounded-lg">
              <h3 className="text-2xl font-display mb-4">
                Abordare integrată CordAorta Med
              </h3>
              <p className="text-lg mb-4">
                Fiecare pacient este evaluat medical și beneficiază de un plan personalizat, coordonat între medicul cardiolog și kinetoterapeut, pentru o recuperare sigură și eficientă.
              </p>
              <div className="bg-cream/10 p-5 rounded mt-6">
                <p className="text-lg mb-2">
                  <strong>Str. Steagului, nr 91 A - Arad</strong>
                </p>
                <p className="text-lg mb-4">
                  Programări: <strong>0754 508 172</strong>
                </p>
                <p className="text-lg italic">
                  Serviciile de kinetoterapie pot fi accesate cu bilet de trimitere CAS sau în regim privat.
                </p>
              </div>
            </div>
          </div>
        </>
      )
    },
    {
      id: 16,
      slug: "captopril-sublingual-riscuri",
      title: "De ce nu mai folosim Captopril sub limbă? Lecții din practică și ghidurile actuale",
      author: "Dr. Cismaș Andreea",
      date: "14 Decembrie 2025",
      readTime: "8",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6 italic">
            (Articolul de mai jos nu are scop academic, ci informativ. Am formulat conținutul într-un limbaj accesibil pacienților, pentru a clarifica pe înțelesul tuturor modul corect de gestionare a tensiunii arteriale și riscurile anumitor practici.)
          </p>

          <div className="space-y-8">
            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <p className="text-lg text-vernil-800 mb-4">
                Mult timp, Captoprilul sublingual a fost considerat soluția rapidă „de urgență" atunci când tensiunea arterială creștea brusc. Astăzi însă, ghidurile moderne arată că această practică este depășită și poate fi periculoasă, deoarece determină scăderi rapide și imprevizibile ale tensiunii, cu risc de hipoperfuzie cerebrală.
              </p>
              <div className="bg-white p-5 rounded">
                <p className="text-lg text-vernil-900 font-semibold mb-3">Recomandările actuale sunt clare:</p>
                <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800">
                  <li>hipertensiunea severă fără simptome acute se tratează prin scădere treptată a tensiunii, prin ajustarea tratamentului oral</li>
                  <li>urgențele hipertensive reale necesită tratament intravenos, monitorizat</li>
                  <li>Captoprilul sublingual nu este inclus în opțiunile moderne pentru scăderea acută a tensiunii</li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                De ce este riscant Captoprilul sublingual?
              </h3>

              <div className="space-y-5">
                <div className="bg-vernil-50 p-4 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">Scădere prea rapidă a tensiunii</h4>
                  <p className="text-lg text-vernil-800">
                    La un pacient hipertensiv cronic, o reducere bruscă de la valori foarte mari (de exemplu 200 mmHg) la valori aparent „bune" (120/80 mmHg) poate afecta sever perfuzia cerebrală.
                  </p>
                </div>

                <div className="bg-vernil-50 p-4 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">Administrare peste tratamentul de fond</h4>
                  <p className="text-lg text-vernil-800">
                    Dacă pacientul ia deja medicație din aceeași clasă, fluctuațiile tensionale devin și mai mari.
                  </p>
                </div>

                <div className="bg-vernil-50 p-4 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">Efect imprevizibil</h4>
                  <p className="text-lg text-vernil-800">
                    În situații acute este nevoie de control fin al tensiunii, nu de scăderi dramatice și necontrolate.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-vernil-100 p-6 rounded-lg border-2 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Caz real la CordAorta Med – ce s-a întâmplat cu un pacient care lua Captopril de 3 ori/zi
              </h3>

              <p className="text-lg text-vernil-800 mb-4">
                Ieri, un pacient s-a prezentat pentru prima dată în clinica noastră, trimis pentru evaluare cardiologică și monitorizare Holter, după o vizită în UPU cu două zile înainte pentru valori tensionale &gt;200 mmHg, fluctuații pe care pacientul le avea de aproximativ 3 săptămâni.
              </p>

              <p className="text-lg text-vernil-800 mb-4">
                Pacientul relata că, temându-se de recurența tensiunilor mari, își administrase Captopril si de trei ori pe zi, pe lângă tratamentul său de fond (Triplixam). La sosirea în cabinet, tensiunea era 120/80 mmHg — o valoare care, raportată la administrările repetate de Captopril, indică o scădere probabil bruscă, nu un control stabil al hipertensiunii.
              </p>

              <div className="bg-white p-5 rounded mb-4 border-l-4 border-red-600">
                <h4 className="text-xl font-semibold text-vernil-900 mb-3">Debutul simptomelor neurologice în timpul ecocardiografiei</h4>
                <p className="text-lg text-vernil-800 mb-3">
                  În timpul ecocardiografiei, pacientul a început să descrie:
                </p>
                <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800">
                  <li>amorțeală la nivelul mâinii stângi</li>
                  <li>imposibilitatea de a o menține sub cap</li>
                  <li>ulterior amorțeală și slăbiciune în piciorul stâng</li>
                  <li>pierderea progresivă a sensibilității la nivelul hemicorpului stâng</li>
                  <li>amorțeală a maxilarului</li>
                  <li>apoi, în aproximativ 20 de minute, imposibilitatea de a se mai ține în picioare</li>
                </ul>
              </div>

              <div className="bg-vernil-900 text-cream p-4 rounded mb-4">
                <p className="text-lg font-semibold">
                  Toate aceste manifestări sunt simptome clasice de accident vascular ischemic.
                </p>
              </div>

              <p className="text-lg text-vernil-800 mb-4">
                Am sunat imediat la 112, exact ceea ce trebuie să facă oricine observă simptome neurologice acute. Intervenția rapidă este esențială pentru ca pacientul să poată beneficia de tratamentul specific disponibil în primele ore.
              </p>

              <div className="bg-white p-4 rounded">
                <p className="text-lg text-vernil-900 font-semibold">
                  Acest caz demonstrează riscul real al scăderilor bruște ale tensiunii induse de Captoprilul sublingual și importanța unei monitorizări corecte.
                </p>
              </div>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Cum se gestionează corect tensiunea crescută?
              </h3>

              <div className="space-y-5">
                <div className="bg-white p-5 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-3">HTA severă fără simptome</h4>
                  <ul className="space-y-2 text-lg text-vernil-800">
                    <li>✓ Ajustarea treptată a tratamentului oral de fond</li>
                    <li>✓ Monitorizare atentă</li>
                    <li className="text-red-600 font-semibold">✗ Fără Captopril sublingual</li>
                  </ul>
                </div>

                <div className="bg-white p-5 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-3">Suspiciune de AVC sau urgență hipertensivă cu simptome</h4>
                  <ul className="space-y-2 text-lg text-vernil-800">
                    <li>✓ Sunați imediat la 112</li>
                    <li>✓ Transport rapid într-un centru cu competențe neurologice</li>
                    <li>✓ Tratament intravenos, controlat, conform ghidurilor</li>
                    <li className="text-red-600 font-semibold">✗ Fără administrare de medicamente rapide acasă</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-vernil-900 text-cream p-8 rounded-lg">
              <h3 className="text-2xl font-display mb-4">
                Concluzie
              </h3>
              <p className="text-xl mb-4 font-semibold">
                Captoprilul sub limbă nu mai este o opțiune sigură pentru controlul valorilor tensionale crescute.
              </p>
              <p className="text-lg mb-4">
                Nu este recomandat de ghidurile moderne, iar scăderea bruscă pe care o produce poate afecta grav perfuzia cerebrală și poate precipita un accident vascular ischemic, așa cum a demonstrat cazul recent din clinica noastră.
              </p>
              <p className="text-xl font-display text-center mt-6">
                Tensiunea arterială trebuie tratată gradual, corect, monitorizat și personalizat, pentru a proteja pacientul și a preveni complicațiile severe.
              </p>
            </div>
          </div>
        </>
      )
    },
    {
      id: 14,
      slug: "sangerari-sub-tratament-anticoagulant",
      title: "Sângerările sub tratament anticoagulant – un semnal de ALARMĂ",
      author: "Dr. Cismaș Andreea",
      date: "23 Noiembrie 2025",
      readTime: "7",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6 leading-relaxed">
            Tratamentul anticoagulant modern (DOAC) sau AVK reduce dramatic riscul de accident vascular cerebral, embolie pulmonară sau alte tromboze. Conform ghidurilor ESC 2024, ACC 2020, EHRA 2021 și actualizărilor clinice din 2025, scăderea dozelor de anticoagulant în fața unei sângerări este o eroare dacă nu este investigată cauza reală.
          </p>

          <div className="bg-vernil-900 text-cream p-6 rounded-lg mb-8">
            <p className="text-xl font-semibold text-center">
              Anticoagulantul nu produce tumori, ulcerații sau leziuni structurale. El doar le face vizibile. 🩸
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Caz clinic recent – Radiografia normală nu înseamnă pacient sănătos
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Un pacient trimis recent pentru „ajustarea anticoagulantului" deoarece "tușea și scuipa sânge" a venit cu o radiografie toracică normală.
              </p>
              <p className="text-lg text-vernil-800 mb-4">
                Recomandarea de la medicul de familie a fost: <span className="font-semibold">"Reduceți doza de anticoagulant."</span>
              </p>
              <div className="bg-white p-4 rounded mb-4">
                <p className="text-lg text-vernil-900 font-semibold">
                  Conform ghidurilor internaționale, hemoptizia nu se explică niciodată prin anticoagulant, iar o radiografie normală NU exclude cancerul pulmonar!
                </p>
              </div>
              <p className="text-lg text-vernil-800 mb-4">
                În cabinet, am spus: <span className="italic">"Nu se poate. Sigur este ceva, dar nu se vede la radiografie. Trimitem la CT."</span>
              </p>
              <div className="bg-vernil-100 p-5 rounded border-2 border-vernil-700">
                <h4 className="text-xl font-semibold text-vernil-900 mb-3">Rezultatul CT – partea relevantă clinic:</h4>
                <p className="text-lg text-vernil-900 font-semibold italic">
                  Tumoră pulmonară în lobul inferior stâng, aproximativ 36 mm, cu contur spiculiform și amputarea unei bronșii subsegmentare, asociind atelectazie periferică.
                </p>
              </div>
              <p className="text-lg text-vernil-800 mt-4 font-semibold">
                Acesta este un cancer pulmonar invizibil pe radiografia de torace, dar clar pe CT.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-red-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Dacă s-ar fi redus anticoagulantul fără investigație:
              </h3>
              <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800">
                <li>diagnosticul s-ar fi întârziat</li>
                <li>riscul de AVC ar fi crescut, pacientul fiind cu fibrilație atrială permanentă</li>
                <li>boala ar fi evoluat silențios</li>
              </ul>
            </div>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce spun ghidurile despre sângerările sub anticoagulant
              </h3>

              <div className="space-y-6">
                <div className="bg-white p-5 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-3">Hemoptizie</h4>
                  <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800">
                    <li>Radiografia NU este suficientă</li>
                    <li>CT toracic obligatoriu dacă hemoptizia persistă</li>
                    <li>DOAC-urile NU produc hemoptizie</li>
                  </ul>
                </div>

                <div className="bg-white p-5 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-3">Hemoragii digestive</h4>
                  <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800">
                    <li>Necesită gastroscopie / colonoscopie, nu reducerea dozei</li>
                    <li>Adesea descoperim: cancer gastric/colonic, polipi, angiodisplazii</li>
                  </ul>
                </div>

                <div className="bg-white p-5 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-3">Hematurie</h4>
                  <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800">
                    <li>Necesită evaluare urologică, ecografie și adesea CT</li>
                    <li>Cele mai multe cazuri ascund tumori renale sau vezicale</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-vernil-100 p-6 rounded-lg border-2 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                De ce nu reducem anticoagulantul?
              </h3>
              <ul className="list-disc list-inside space-y-3 text-lg text-vernil-800">
                <li>Reducerea dozelor crește riscul de AVC cu 30–50% (ESC 2024)</li>
                <li>Subdozarea dublează riscul de tromboză (EHRA 2021)</li>
                <li>Reducerea nu oprește sângerarea dacă există o cauză organică reală</li>
              </ul>
            </div>

            <div className="bg-vernil-900 text-cream p-8 rounded-lg">
              <h3 className="text-2xl font-display mb-4">
                Concluzie
              </h3>
              <p className="text-xl mb-6 font-semibold">
                Anticoagulantul nu este problema. Leziunea care provoacă sângerarea este problema. 🩸
              </p>

              <div className="space-y-4 text-lg mb-6">
                <p className="font-semibold">În fața unei sângerări:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>nu reducem tratamentul</li>
                  <li>nu ne liniștim cu o radiografie</li>
                  <li>căutăm cauza reală prin investigația adecvată</li>
                </ul>
              </div>

              <div className="space-y-3 text-lg mb-6">
                <p>✓ Hemoptizia necesită CT</p>
                <p>✓ Sângerarea digestivă necesită endoscopie</p>
                <p>✓ Hematuria necesită evaluare urologică completă</p>
              </div>

              <p className="text-xl font-display text-center mt-6">
                Sângerarea este un semnal de alarmă. Nu îl ignorăm. Îl investigăm. 🙏
              </p>
            </div>
          </div>
        </>
      )
    },
    {
      id: 13,
      slug: "diabetul-zaharat-boala-intregului-organism",
      title: "Diabetul Zaharat – O Boală a Întregului Organism și Principala Amenințare pentru Inimă",
      author: "Dr. Cismaș Andreea",
      date: "14 Noiembrie 2025",
      readTime: "10",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6 italic">
            Abordarea cardiometabolică modernă în prevenția riscului cardiovascular
          </p>

          <div className="space-y-8">
            <p className="text-lg text-vernil-800 leading-relaxed">
              Diabetul zaharat, în special Diabetul Zaharat de tip 2 (DZ2), nu mai este privit astăzi doar ca o tulburare a glicemiei. Conform ghidurilor internaționale actualizate (ADA 2024, EASD 2023, ESC 2024), diabetul este o boală cardiometabolică complexă, cu impact profund asupra vaselor de sânge, inimii, rinichilor, creierului și metabolismului general.
            </p>

            <p className="text-lg text-vernil-800 leading-relaxed">
              La Clinica CordAorta Med, vedem în fiecare zi această realitate: mulți pacienți cu diabet nu mor din cauza hiperglicemiei, ci din cauza infarctului, accidentului vascular cerebral sau insuficienței cardiace — complicații care pot fi prevenite dacă boala este înțeleasă și tratată corect, la timp.
            </p>

            <div className="bg-vernil-50 p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Diabetul și inima: ce ne spun datele actuale?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Studiile recente arată clar:
              </p>
              <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800 mb-4">
                <li>Persoanele cu DZ2 au un risc de 2–4 ori mai mare de infarct miocardic față de populația generală</li>
                <li>Peste 70% dintre pacienții cu diabet mor prin boală cardiovasculară (ESC 2024)</li>
                <li>Diabetul accelerează ateroscleroza în tot organismul, ducând la:
                  <ul className="list-circle list-inside ml-8 mt-2 space-y-1">
                    <li>boală coronariană</li>
                    <li>insuficiență cardiacă</li>
                    <li>arteriopatie periferică</li>
                    <li>boală cerebrovasculară</li>
                  </ul>
                </li>
              </ul>
              <p className="text-lg text-vernil-800">
                Mai mult, riscul cardiovascular începe cu ani înainte de diagnostic, deoarece inflamația cronică, rezistența la insulină și obezitatea viscerală afectează endoteliul vascular încă din stadiul de prediabet.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                De ce vorbim despre „boala cardiometabolică"?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                În ultimii ani, medicina s-a schimbat radical: diabetul nu mai este tratat separat de obezitate, de rinichi sau de inimă.
              </p>
              <p className="text-lg text-vernil-800 mb-4">
                Conform ADA–EASD 2024 și ESC 2024, există patru domenii care se alimentează reciproc:
              </p>
              <div className="space-y-4">
                <div className="bg-vernil-50 p-4 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">1. Diabet zaharat</h4>
                  <p className="text-vernil-800">Produce inflamație, stres oxidativ și afectare vasculară.</p>
                </div>
                <div className="bg-vernil-50 p-4 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">2. Obezitatea viscerală</h4>
                  <p className="text-vernil-800">Secretă hormoni și citokine care cresc tensiunea, glicemia, rezistența la insulină și disfuncția endotelială.</p>
                </div>
                <div className="bg-vernil-50 p-4 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">3. Boala cronică de rinichi (BCR)</h4>
                  <p className="text-vernil-800">Scade filtrarea substanțelor nocive, crește volumul circulant și favorizează insuficiența cardiacă.</p>
                </div>
                <div className="bg-vernil-50 p-4 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">4. Steatohepatita metabolică (MASH)</h4>
                  <p className="text-vernil-800">Crește rezistența la insulină și accelerează inflamația cardiometabolică.</p>
                </div>
              </div>
              <p className="text-lg text-vernil-900 font-semibold mt-4">
                Rezultatul: O spirală care duce la înfundarea vaselor, îngroșarea inimii, insuficiență cardiacă și infarct — chiar la persoane tinere.
              </p>
            </div>

            <div className="bg-vernil-100 p-6 rounded-lg border-2 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                De ce CordAorta Med tratează DIABETUL cu o abordare cardiologică?
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Pentru că inima este cel mai vulnerabil organ într-un corp afectat de diabet.
              </p>
              <p className="text-lg text-vernil-800 mb-4">
                La CordAorta Med, urmărim modelul internațional „Heart First", recomandat de ESC și ADA:
              </p>
              <ul className="list-none space-y-2 text-lg text-vernil-800 mb-4">
                <li>✔️ evaluăm riscul cardiovascular la fiecare pacient cu diabet</li>
                <li>✔️ monitorizăm tensiunea, profilul lipidic, rinichii, ficatul, greutatea și inflamația</li>
                <li>✔️ folosim tehnologii moderne (Holter TA/EKG, EKG, ecografie, Doppler vascular)</li>
                <li>✔️ construim planuri multidisciplinare cu endocrinologi, cardiologi, gastroenterologie, psihologi, nutriționiști</li>
                <li>✔️ introducem terapii moderne cu beneficii pe inimă și rinichi</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Ce spune medicina modernă? Tratamentul diabetului = tratament pentru inimă
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                Medicamentele recomandate ca primă linie pentru pacienții cu DZ2 LA RISC CARDIOVASCULAR ÎNALT sunt:
              </p>

              <div className="space-y-6">
                <div className="bg-vernil-50 p-5 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-3">1️⃣ Agoniști GLP-1 (semaglutidă, tirzepatidă)</h4>
                  <p className="text-lg text-vernil-800 mb-2 font-semibold">Beneficii demonstrate:</p>
                  <ul className="list-disc list-inside space-y-1 text-vernil-800">
                    <li>reduc cu 20–25% riscul de infarct și AVC</li>
                    <li>scad semnificativ greutatea</li>
                    <li>reduc inflamația metabolică</li>
                    <li>protejează ficatul în MASH</li>
                  </ul>
                </div>

                <div className="bg-vernil-50 p-5 rounded">
                  <h4 className="text-xl font-semibold text-vernil-900 mb-3">2️⃣ Inhibitorii SGLT2 (dapagliflozin, empagliflozin)</h4>
                  <p className="text-lg text-vernil-800 mb-2 font-semibold">Beneficii esențiale:</p>
                  <ul className="list-disc list-inside space-y-1 text-vernil-800">
                    <li>reduc cu 30–35% spitalizările pentru insuficiență cardiacă</li>
                    <li>încetinesc progresia bolii renale</li>
                    <li>scad tensiunea și greutatea</li>
                  </ul>
                </div>
              </div>

              <p className="text-lg text-vernil-900 font-semibold mt-4">
                Aceste terapii sunt medicamente cardiovasculare, nu doar antidiabetice — motiv pentru care includerea lor precoce schimbă evoluția bolii.
              </p>
            </div>

            <div className="bg-vernil-100 p-6 rounded-lg border-2 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Prevenția – pilonul de bază la CordAorta Med
              </h3>
              <p className="text-lg text-vernil-800 mb-4">
                80% dintre bolile cardiovasculare la pacienții diabetici pot fi prevenite prin:
              </p>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">1. Controlul greutății</h4>
                  <p className="text-vernil-800">O scădere de 5–10% reduce riscul cardiovascular cu până la 40%.</p>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">2. Alimentație cardioprotectoare</h4>
                  <p className="text-vernil-800">Dieta mediteraneană rămâne aurul standard.</p>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">3. Monitorizarea periodică</h4>
                  <ul className="list-disc list-inside text-vernil-800 ml-4">
                    <li>consult cardiologic complet</li>
                    <li>ecografie cardiacă</li>
                    <li>analize metabolice</li>
                    <li>evaluarea rinichilor</li>
                    <li>verificarea profilului lipidic</li>
                    <li>control anual pentru arteriopatie periferică</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">4. Mișcare adaptată</h4>
                  <p className="text-vernil-800">150 minute pe săptămână reduc riscul de infarct cu 30–40%.</p>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">5. Renunțarea la fumat</h4>
                  <p className="text-vernil-800">Cel mai important pas pentru protecția vaselor.</p>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-vernil-900 mb-2">6. Control tensional și lipidic</h4>
                  <ul className="list-disc list-inside text-vernil-800 ml-4">
                    <li>TA &lt; 130/80 mmHg</li>
                    <li>LDL &lt; 55 mg/dl la risc înalt (ESC 2024)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border-l-4 border-vernil-600">
              <h3 className="text-2xl font-display text-vernil-900 mb-4">
                Diabetul și riscul cardiovascular: ce evaluări facem la CordAorta Med?
              </h3>

              <div className="mb-6">
                <h4 className="text-xl font-semibold text-vernil-900 mb-3">Evaluare cardiologică integrată:</h4>
                <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800">
                  <li>ecografie cardiacă și Doppler vascular</li>
                  <li>EKG / Holter EKG</li>
                  <li>Holter TA</li>
                  <li>analiză compoziție corporală pentru grăsimea viscerală</li>
                  <li>evaluare funcție renală</li>
                  <li>evaluare MASH (steatohepatita metabolică) prin ecografie și analize</li>
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-semibold text-vernil-900 mb-3">Plan terapeutic personalizat:</h4>
                <ul className="list-disc list-inside space-y-2 text-lg text-vernil-800">
                  <li>tratament pentru inimă</li>
                  <li>tratament pentru rinichi</li>
                  <li>tratament pentru glicemie</li>
                  <li>alimentație și nutriție</li>
                  <li>intervenție pe stil de viață</li>
                  <li>monitorizare lunară în primele 3 luni</li>
                </ul>
              </div>
            </div>

            <div className="bg-vernil-900 text-cream p-8 rounded-lg">
              <h3 className="text-2xl font-display mb-4">
                Concluzie: Diabetul nu este doar o glicemie — este un risc cardiovascular major
              </h3>
              <p className="text-lg mb-4">
                La Clinica CordAorta Med, abordăm diabetul exact așa cum îl descriu ghidurile moderne — ca o boală cardiometabolică.
              </p>
              <p className="text-lg mb-4 font-semibold">
                Iar misiunea noastră este clară:
              </p>
              <ul className="list-none space-y-2 text-lg">
                <li>✓ să protejăm inima înainte de toate</li>
                <li>✓ să prevenim, nu doar să tratăm</li>
                <li>✓ să vedem omul, nu doar boala</li>
                <li>✓ să oferim speranță, nu doar medicamente</li>
              </ul>
              <p className="text-xl font-display mt-6 text-center">
                CordAorta Med – Pentru că fiecare inimă merită să trăiască în siguranță.
              </p>
            </div>
          </div>
        </>
      )
    },
    {
      id: 9,
      slug: "medicina-un-mod-de-a-trai-nu-doar-o-profesie",
      title: "Medicina – un mod de a trăi, nu doar o profesie",
      author: "Dr. Cismaș Andreea",
      date: "12 Octombrie 2025",
      readTime: "4",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6 font-semibold">
            În anul 2009, acum 16 ani, am pășit pentru prima dată pe drumul medicinei, odată cu începerea Facultății de Medicină Generală din Timișoara. Încă din copilărie am știut că vreau să fiu doctor pentru pacienți. Nu m-a atras cariera academică sau ideea de a deveni profesor universitar, ci am simțit că menirea mea este să fiu lângă oameni, să îi ascult, să îi înțeleg și să îi ajut.
          </p>

          <p className="text-lg text-vernil-800 mb-6">
            De la primele pagini studiate am pus suflet în tot ceea ce făceam. Când am ajuns în fața pacientului, am înțeles că superficialitatea nu își are locul în această profesie. Conștiința nu m-ar lăsa să trec peste detalii. Dacă nu am toate informațiile, simt că puzzle-ul medical nu este complet și nu pot merge mai departe. De aceea, pentru mine un consult nu se rezumă la o singură vizită – uneori durează mai multe zile, cu investigații și analize suplimentare, pentru ca în final să trag o concluzie corectă.
          </p>

          <p className="text-lg text-vernil-800 mb-6">
            Ca medic cardiolog, am învățat să privesc omul în ansamblu. Organismul nostru nu înseamnă doar inimă, ci un întreg complex. De multe ori, pacienții care au venit pentru probleme cardiace au fost diagnosticați de mine cu afecțiuni ce țineau de alte specialități. I-am îndrumat către specialiști și suspiciunile s-au confirmat. Aceasta este dovada că medicina adevărată cere răbdare, atenție și privirea holistică a pacientului.
          </p>

          <div className="bg-vernil-50 p-6 rounded-sm border-l-4 border-vernil-600 mb-6">
            <p className="text-lg text-vernil-800 font-semibold mb-2">🔑 Sfatul meu pentru studenții la medicină:</p>
            <p className="text-lg text-vernil-800">
              Faceți lucrurile temeinic și niciodată superficial. Medicina nu e o profesie pe care o practici „pe jumătate". Este nevoie de implicare totală, de responsabilitate și de empatie. Pacientul are nevoie de un medic care caută adevărul medical, care privește omul în ansamblu și care nu face compromisuri.
            </p>
          </div>

          <p className="text-lg text-vernil-800 mb-6">
            Pentru mine, medicina nu a fost niciodată doar o meserie. Este o formă de dăruire. Este responsabilitatea de a nu trece niciodată pe lângă suferința unui om și de a rămâne sincer cu tine însuți și cu conștiința ta.
          </p>

          <div className="bg-cream p-6 rounded-sm border-2 border-vernil-200 text-center">
            <p className="text-xl text-vernil-900 font-display font-semibold">
              ❤️ Medicina nu este doar o profesie. Este un mod de a trăi.
            </p>
          </div>

          <div className="mt-8 p-6 bg-vernil-50 rounded-sm">
            <h3 className="text-xl font-display text-vernil-900 mb-4">Programează o consultație cu Dr. Cismaș Andreea</h3>
            <p className="text-vernil-800 mb-4">
              Dacă dorești o abordare holistică și atentă a sănătății tale cardiovasculare, te invit să programezi o consultație. Fiecare pacient este unic și merită o evaluare completă și personalizată.
            </p>
            <a
              href={getWhatsAppLink('Dr. Cismaș Andreea')}
              target="_blank"
              rel="noopener noreferrer"
              className="vintage-button inline-flex items-center"
            >
              Programează Consultație Cardiologie
              <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </>
      )
    },
    {
      id: 7,
      slug: "controlul-cardiologic-in-sarcina-ce-trebuie-sa-stii",
      title: "Controlul cardiologic în sarcină: Ce trebuie să știi",
      author: "Dr. Cismaș Andreea",
      date: "16 August 2025",
      readTime: "6",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6">
            Sarcina este o perioadă de transformări majore pentru organismul femeii, iar inima 
            trebuie să se adapteze la cerințele crescute ale acestei perioade speciale.
          </p>

          <p className="text-lg text-vernil-800 mb-6 font-semibold">
            Monitorizarea cardiologică în timpul sarcinii este esențială pentru sănătatea 
            mamei și a copilului.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Modificările cardiovasculare normale în sarcină
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            În timpul sarcinii, sistemul cardiovascular suferă adaptări fiziologice importante:
          </p>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Creșterea volumului sanguin cu 40-50%</li>
            <li className="mb-2">Creșterea debitului cardiac cu 30-50%</li>
            <li className="mb-2">Scăderea ușoară a tensiunii arteriale în primul și al doilea trimestru</li>
            <li className="mb-2">Creșterea frecvenței cardiace cu 10-20 bătăi/minut</li>
            <li className="mb-2">Modificări în poziția inimii din cauza creșterii uterului</li>
          </ul>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Când este necesară evaluarea cardiologică?
          </h3>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h4 className="text-xl font-display text-vernil-900 mb-3">
              Evaluare obligatorie pentru:
            </h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-lg mr-3">🔹</span>
                <p className="text-vernil-800">Femei cu boli cardiace cunoscute (congenitale sau dobândite)</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">🔹</span>
                <p className="text-vernil-800">Istoric de aritmii cardiace</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">🔹</span>
                <p className="text-vernil-800">Hipertensiune arterială preexistentă</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">🔹</span>
                <p className="text-vernil-800">Diabet zaharat</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">🔹</span>
                <p className="text-vernil-800">Istoric familial de boli cardiovasculare</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Simptome care impun evaluare cardiologică urgentă
          </h3>

          <div className="bg-red-50 p-6 rounded-sm mb-6">
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-lg mr-3">⚠️</span>
                <p className="text-red-800">Dispnee severă sau care se agravează progresiv</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">⚠️</span>
                <p className="text-red-800">Dureri toracice persistente</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">⚠️</span>
                <p className="text-red-800">Palpitații intense sau prelungite</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">⚠️</span>
                <p className="text-red-800">Leșinuri sau amețeli severe</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">⚠️</span>
                <p className="text-red-800">Edem generalizat sau care apare brusc</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">⚠️</span>
                <p className="text-red-800">Scăderea toleranței la efort</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Investigații cardiologice în sarcină
          </h3>

          <div className="space-y-4 mb-6">
            <div className="flex items-start">
              <span className="text-2xl mr-3">🩺</span>
              <div>
                <p className="font-semibold text-vernil-900 mb-1">Examen clinic complet</p>
                <p className="text-vernil-800">Auscultația cardiacă, măsurarea tensiunii arteriale, evaluarea edemelor</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">📊</span>
              <div>
                <p className="font-semibold text-vernil-900 mb-1">EKG (Electrocardiograma)</p>
                <p className="text-vernil-800">Sigură în sarcină, detectează aritmiile și modificările electrice</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">🫀</span>
              <div>
                <p className="font-semibold text-vernil-900 mb-1">Ecocardiografia</p>
                <p className="text-vernil-800">Investigația de elecție, complet sigură pentru mamă și făt</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">⏰</span>
              <div>
                <p className="font-semibold text-vernil-900 mb-1">Holter EKG/TA</p>
                <p className="text-vernil-800">Pentru monitorizarea aritmiilor sau a tensiunii arteriale pe 24h</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Afecțiuni cardiace frecvente în sarcină
          </h3>

          <div className="space-y-6 mb-6">
            <div className="bg-vernil-50 p-6 rounded-sm">
              <h4 className="text-xl font-display text-vernil-900 mb-3">
                1. Hipertensiunea arterială în sarcină
              </h4>
              <ul className="list-disc pl-6 text-vernil-800">
                <li className="mb-2">Hipertensiune preexistentă</li>
                <li className="mb-2">Hipertensiune gestațională</li>
                <li className="mb-2">Preeclampsie/eclampsie</li>
              </ul>
            </div>

            <div className="bg-vernil-50 p-6 rounded-sm">
              <h4 className="text-xl font-display text-vernil-900 mb-3">
                2. Cardiomiopatia peripartum
              </h4>
              <p className="text-vernil-800">
                Afecțiune rară dar gravă care poate apărea în ultimul trimestru sau în primele 
                luni postpartum, caracterizată prin slăbirea funcției cardiace.
              </p>
            </div>

            <div className="bg-vernil-50 p-6 rounded-sm">
              <h4 className="text-xl font-display text-vernil-900 mb-3">
                3. Aritmiile cardiace
              </h4>
              <p className="text-vernil-800">
                Extrasistolele și tahicardiile supraventriculare sunt frecvente și de obicei benigne, 
                dar necesită evaluare specializată.
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Recomandări pentru o sarcină sănătoasă din punct de vedere cardiac
          </h3>

          <div className="bg-vernil-100 p-6 rounded-sm mb-6">
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-lg mr-3">✅</span>
                <p className="text-vernil-800"><strong>Controale regulate</strong> cu medicul cardiolog și obstetrician</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✅</span>
                <p className="text-vernil-800"><strong>Monitorizarea tensiunii arteriale</strong> acasă</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✅</span>
                <p className="text-vernil-800"><strong>Activitate fizică adaptată</strong> (după recomandarea medicului)</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✅</span>
                <p className="text-vernil-800"><strong>Alimentație echilibrată</strong> cu restricție de sare dacă este cazul</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✅</span>
                <p className="text-vernil-800"><strong>Evitarea fumatului și alcoolului</strong></p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✅</span>
                <p className="text-vernil-800"><strong>Administrarea corectă a medicației</strong> prescrise</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Planificarea nașterii
          </h3>

          <p className="text-lg text-vernil-800 mb-6">
            Pentru femeile cu afecțiuni cardiace, planificarea nașterii trebuie făcută în colaborare 
            între cardiolog, obstetrician și anestezist. Modalitatea de naștere (naturală sau cezariană) 
            se decide în funcție de:
          </p>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Tipul și severitatea afecțiunii cardiace</li>
            <li className="mb-2">Funcția cardiacă maternă</li>
            <li className="mb-2">Riscul pentru mamă și făt</li>
            <li className="mb-2">Experiența echipei medicale</li>
          </ul>

          <div className="bg-yellow-50 p-6 rounded-sm mb-6">
            <h3 className="text-xl font-display text-vernil-900 mb-4 flex items-center">
              <span className="text-2xl mr-2">💡</span>
              Important de reținut
            </h3>
            <div className="space-y-3">
              <p className="text-vernil-800">
                <strong>Majoritatea femeilor cu afecțiuni cardiace pot avea sarcini sigure</strong> 
                cu monitorizare adecvată și îngrijire specializată.
              </p>
              <p className="text-vernil-800">
                <strong>Consultul preconceptual</strong> este ideal pentru femeile cu boli cardiace 
                cunoscute, pentru optimizarea tratamentului înainte de concepție.
              </p>
              <p className="text-vernil-800">
                <strong>Colaborarea multidisciplinară</strong> între cardiolog, obstetrician și 
                alți specialiști este esențială pentru rezultate optime.
              </p>
            </div>
          </div>

          <div className="bg-vernil-100 p-6 rounded-sm mb-6">
            <p className="text-lg text-vernil-900 font-semibold mb-4">
              Clinica CordAorta Med oferă consultații cardiologice specializate pentru femei în perioada reproductivă și în timpul sarcinii.
            </p>
            <div className="space-y-2 text-vernil-800">
              <p className="flex items-center">
                <span className="mr-2">📍</span>
                Pentru programări și consultații: <a href="tel:0742040182" className="ml-1 font-semibold hover:text-vernil-900">0742 040 182</a>
              </p>
              <p className="flex items-center">
                <span className="mr-2">📧</span>
                Email: <a href="mailto:cordaorta.med@gmail.com" className="ml-1 font-semibold hover:text-vernil-900">cordaorta.med@gmail.com</a>
              </p>
            </div>
          </div>

          <div className="text-center text-vernil-800 mt-8">
            <p className="mb-1">Cu grijă și dedicare,</p>
            <p className="font-display mb-1">Dr. Cismaș Andreea</p>
            <p className="mb-1">Medic cardiolog, CordAorta Med</p>
            <p className="flex items-center justify-center">
              Cu <Heart className="h-5 w-5 mx-1 text-red-500" />, pentru sănătatea dumneavoastră și a copilului.
            </p>
          </div>
        </>
      )
    },
    {
      id: 8,
      slug: "investigatiile-cardiace-puzzle-ul-inimii-tale",
      title: "Investigațiile cardiace: Puzzle-ul inimii tale",
      author: "Dr. Cismaș Andreea",
      date: "27 August 2025",
      readTime: "5",
      content: (
        <>
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-vernil-800 mb-6 font-semibold">
              Pacienții mă întreabă deseori dacă este necesar să facă și ecocardiografia, pe lângă EKG. Răspunsul meu este simplu: fiecare investigație arată altceva și doar împreună ne pot oferi imaginea completă a sănătății inimii – ca piesele unui puzzle.
            </p>

            <h2 className="text-2xl font-display text-vernil-900 mb-4 mt-8">Electrocardiograma (EKG)</h2>
            <p className="mb-4">
              Arată ritmul și activitatea electrică a inimii în acel moment. Este ca o fotografie rapidă – surprinde ce se întâmplă atunci, dar dacă problemele apar rar, EKG-ul poate fi normal chiar și la un pacient cu afecțiuni.
            </p>

            <h2 className="text-2xl font-display text-vernil-900 mb-4 mt-8">Ecocardiografia (Eco Doppler cardiac)</h2>
            <p className="mb-4">
              Este o „ecografie a inimii" care arată structura și funcția: pereți, valve, cavități, cât de bine pompează sângele. Ne ajută să depistăm malformații, boli de valve sau slăbirea mușchiului cardiac.
            </p>

            <h2 className="text-2xl font-display text-vernil-900 mb-4 mt-8">Holter EKG și Holter TA (de tensiune)</h2>
            <p className="mb-4">
              Monitorizează ritmul inimii și valorile tensiunii pe o perioadă mai lungă (24–72 h). În felul acesta, surprind aritmii sau variații tensionale care nu apar la o consultație obișnuită.
            </p>

            <h2 className="text-2xl font-display text-vernil-900 mb-4 mt-8">Investigații suplimentare</h2>
            <p className="mb-4">
              Uneori, nici aceste investigații nu sunt suficiente și trebuie să recurgem la teste suplimentare, precum:
            </p>
            <ul className="list-disc list-inside mb-6 space-y-2">
              <li><strong>Test de efort</strong> – cum răspunde inima la solicitare;</li>
              <li><strong>Angiocoronarografie</strong> – arată blocajele din arterele inimii;</li>
              <li><strong>Ecografie transesofagiană</strong> – oferă detalii suplimentare asupra valvelor și structurilor inimii;</li>
              <li><strong>CT sau RMN cardiac</strong> – imagini de mare precizie pentru diagnostice complexe.</li>
            </ul>

            <div className="bg-vernil-50 p-6 rounded-lg mt-8">
              <h2 className="text-2xl font-display text-vernil-900 mb-4">✅ Concluzie</h2>
              <p className="text-lg text-vernil-800">
                Un singur test nu poate arăta totul. Fiecare investigație este importantă și doar prin completarea lor putem înțelege cum funcționează inima și cum o putem proteja.
              </p>
            </div>

            <p className="mb-4">
              Pentru o evaluare completă și personalizată a sănătății inimii dumneavoastră, vă recomand să programați o consultație cardiologică.
            </p>

            <a 
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="vintage-button inline-flex items-center mt-6"
            >
              Programează Consultație
            </a>
          </div>
        </>
      )
    },
    {
      id: 6,
      slug: "colesterolul-crescut-ce-trebuie-sa-stii-despre-hipercolesterolemie",
      title: "Colesterolul crescut: Ce trebuie să știi despre hipercolesterolemie",
      author: "Dr. Cismaș Andreea",
      date: "22 Iulie 2025",
      readTime: "5",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6">
            Colesterolul este o substanță esențială pentru organism. Fără el, nu am putea produce hormoni, 
            vitamina D sau membranele celulelor.
          </p>

          <p className="text-lg text-vernil-800 mb-6 font-semibold">
            Dar atunci când valorile colesterolului „rău" (LDL) sunt prea mari, apare un pericol tăcut: 
            riscul crescut de infarct și accident vascular cerebral.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Tipuri de hipercolesterolemie:
          </h3>

          <h4 className="text-xl font-display text-vernil-900 mb-3">
            1. Hipercolesterolemia esențială (primară)
          </h4>
          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Cea mai frecventă formă, cauzată de moștenirea genetică și stilul de viață.</li>
            <li className="mb-2">Apare frecvent după 40-50 de ani.</li>
          </ul>

          <h4 className="text-xl font-display text-vernil-900 mb-3">
            2. Hipercolesterolemia familială
          </h4>
          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Determinată de o mutație genetică clară care afectează eliminarea colesterolului LDL.</li>
            <li className="mb-2">Colesterol foarte mare încă din copilărie sau adolescență.</li>
            <li className="mb-2">Istoric familial de infarct precoce, xantoame.</li>
          </ul>

          <h4 className="text-xl font-display text-vernil-900 mb-3">
            3. Hipercolesterolemia secundară
          </h4>
          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Apare din cauza altor boli (hipotiroidism, diabet, boala renală) sau medicamente.</li>
          </ul>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            De ce este periculos colesterolul crescut?
          </h3>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Formează plăci de aterom în vasele de sânge.</li>
            <li className="mb-2">Crește riscul de infarct, accident vascular cerebral și complicații cardiovasculare.</li>
          </ul>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Tratamentul este esențial!
          </h3>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800">Scade riscul de infarct sau accident vascular.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800">Îmbunătățește calitatea vieții.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800">Oprește progresia bolii.</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Ce presupune tratamentul?
          </h3>

          <div className="space-y-4 mb-6">
            <div className="flex items-start">
              <span className="text-2xl mr-3">🥗</span>
              <div>
                <p className="font-semibold text-vernil-900 mb-1">1. Regim alimentar sănătos:</p>
                <p className="text-vernil-800">mai puține grăsimi animale, mai multe fibre.</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">🏃</span>
              <div>
                <p className="font-semibold text-vernil-900 mb-1">2. Mișcare regulată:</p>
                <p className="text-vernil-800">minim 30 de minute pe zi.</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">💊</span>
              <div>
                <p className="font-semibold text-vernil-900 mb-1">3. Medicamente:</p>
                <p className="text-vernil-800">statine, ezetimib, inhibitori PCSK9.</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-2xl mr-3">🩺</span>
              <div>
                <p className="font-semibold text-vernil-900 mb-1">4. Controlul bolilor asociate:</p>
                <p className="text-vernil-800">diabet, hipertensiune, obezitate.</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-6 rounded-sm mb-6">
            <h3 className="text-xl font-display text-vernil-900 mb-4 flex items-center">
              <span className="text-2xl mr-2">⚠️</span>
              Atenție!
            </h3>
            <p className="text-vernil-800 mb-4">
              Valorile de colesterol „normal" nu sunt aceleași pentru toți pacienții. În funcție de riscul fiecăruia, 
              medicul poate recomanda scăderea colesterolului la valori mult mai mici decât cele din analizele standard.
            </p>
            <p className="text-vernil-800">
              Persoanele cu afecțiuni cardiace, diabet sau factori multipli de risc au nevoie de un control 
              mult mai strict al colesterolului LDL.
            </p>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            De reținut:
          </h3>

          <div className="bg-vernil-100 p-6 rounded-sm mb-6">
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-lg mr-3">📌</span>
                <p className="text-vernil-800 font-semibold">Hipercolesterolemia NU doare, dar face rău în tăcere.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">📌</span>
                <p className="text-vernil-800 font-semibold">Poți avea colesterol mare chiar dacă ești slab sau faci sport.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">📌</span>
                <p className="text-vernil-800 font-semibold">Tratamentul scade riscul de infarct sau AVC cu până la 50%.</p>
              </div>
            </div>
          </div>

          <div className="bg-vernil-100 p-6 rounded-sm mb-6">
            <p className="text-lg text-vernil-900 font-semibold mb-4">
              Clinica CordAorta Med oferă evaluare completă a profilului lipidic și managementul hipercolesterolemiei.
            </p>
            <div className="space-y-2 text-vernil-800">
              <p className="flex items-center">
                <span className="mr-2">📍</span>
                Pentru programări și consultații: <a href="tel:0742040182" className="ml-1 font-semibold hover:text-vernil-900">0742 040 182</a>
              </p>
              <p className="flex items-center">
                <span className="mr-2">📧</span>
                Email: <a href="mailto:cordaorta.med@gmail.com" className="ml-1 font-semibold hover:text-vernil-900">cordaorta.med@gmail.com</a>
              </p>
            </div>
          </div>

          <div className="text-center text-vernil-800 mt-8">
            <p className="mb-1">Cu grijă și dedicare,</p>
            <p className="font-display mb-1">Dr. Cismaș Andreea</p>
            <p className="mb-1">Medic cardiolog, CordAorta Med</p>
            <p className="flex items-center justify-center">
              Cu <Heart className="h-5 w-5 mx-1 text-red-500" />, pentru sănătatea dumneavoastră.
            </p>
          </div>
        </>
      )
    },
    {
      id: 5,
      slug: "caldura-tensiunea-si-picioarele-umflate",
      title: "Căldura, tensiunea și picioarele umflate – ce se întâmplă vara cu circulația noastră?",
      author: "Dr. Cismaș Andreea",
      date: "5 Iulie 2025",
      readTime: "4",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6 font-semibold">
            Vara vine cu soare, vacanțe… și foarte multe telefoane de la pacienți care spun același lucru:
          </p>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <div className="space-y-2 text-lg text-vernil-800">
              <p>„Mi s-au umflat picioarele!"</p>
              <p>„Simt că mi se înmoaie genunchii!"</p>
              <p>„Îmi scade tensiunea și nu știu de ce."</p>
            </div>
          </div>

          <p className="text-lg text-vernil-800 mb-6">
            Toate aceste simptome sunt efecte firești ale căldurii excesive asupra sistemului nostru 
            circulator. Iată ce se întâmplă în corp:
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            1. Vasodilatația – când vasele „se relaxează" prea mult
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            În zilele toride, corpul nostru încearcă să elimine căldura în exces. Pentru asta, vasele de 
            sânge se dilată (vasodilatație) – un mecanism normal, care ajută la reglarea temperaturii.
          </p>

          <h4 className="text-xl font-display text-vernil-900 mb-3">Ce înseamnă pentru noi?</h4>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Tensiunea arterială poate scădea (uneori brusc), mai ales la cei care deja iau tratament antihipertensiv.</li>
            <li className="mb-2">Circulația sângelui încetinește în zonele declive (picioare), iar lichidul se acumulează în țesuturi. Așa apar edemele – glezne umflate, senzația de greutate sau „picioare ca de plumb."</li>
          </ul>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            2. Tratamentul pentru tensiune: atenție vara!
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            Dacă iei medicamente pentru hipertensiune (diuretice, betablocante, blocante de calciu, 
            etc.), efectul combinat cu vasodilatația produsă de căldură poate duce la:
          </p>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">tensiuni prea mici,</li>
            <li className="mb-2">amețeli,</li>
            <li className="mb-2">slăbiciune,</li>
            <li className="mb-2">risc crescut de leșin.</li>
          </ul>

          <p className="text-lg text-vernil-800 mb-6 font-semibold">
            Uneori, e nevoie de ajustarea dozelor pe timpul verii – dar acest lucru se face doar 
            împreună cu medicul, nu din proprie inițiativă.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            3. Cum prevenim edemele și disconfortul vascular?
          </h3>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800"><strong>Hidratează-te corect</strong> – 1,5–2,5 litri de apă pe zi.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800"><strong>Evită expunerea prelungită la soare.</strong></p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800"><strong>Ține picioarele ridicate</strong> 10–15 minute seara.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800"><strong>Fă mișcare ușoară</strong> – mers pe jos, pedalat, exerciții circulatorii.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800"><strong>Poartă haine și încălțăminte</strong> comode și lejere.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800"><strong>Poți folosi geluri răcoritoare,</strong> comprese cu apă rece sau dușuri alternative (cald-rece).</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800"><strong>Evită statul prelungit</strong> în picioare sau pe scaun.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">✔️</span>
                <p className="text-vernil-800"><strong>Uneori, pot ajuta ciorapii compresivi ușori</strong> (la recomandarea medicului).</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Când trebuie să te adresezi medicului?
          </h3>

          <div className="bg-red-50 p-6 rounded-sm mb-6">
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-lg mr-3">⚠️</span>
                <p className="text-red-800">Dacă umflăturile sunt asimetrice (un singur picior), dureroase, roșii sau calde.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">⚠️</span>
                <p className="text-red-800">Dacă ai amețeli persistente, leșinuri sau bătăi neregulate ale inimii.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">⚠️</span>
                <p className="text-red-800">Dacă tensiunea scade sub 100/60 mmHg și apar simptome.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">⚠️</span>
                <p className="text-red-800">Dacă ai insuficiență cardiacă sau boală vasculară și simptomele se agravează.</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            🏥 La CordAorta Med, te așteptăm cu răbdare și răcoare
          </h3>

          <p className="text-lg text-vernil-800 mb-6">
            Vara nu ne ia prin surprindere. Suntem aici pentru a adapta tratamentele, a verifica starea 
            inimii tale și a te ajuta să treci cu bine de lunile fierbinți.
          </p>

          <p className="text-xl font-display text-vernil-900 text-center mb-6">
            Pentru că sănătatea circulației tale nu ia concediu – și nici noi.
          </p>

          <div className="bg-vernil-100 p-6 rounded-sm mb-6">
            <p className="text-lg text-vernil-900 font-semibold mb-4">
              Clinica CordAorta Med oferă consultații cardiologice și monitorizare adaptată sezonului.
            </p>
            <div className="space-y-2 text-vernil-800">
              <p className="flex items-center">
                <span className="mr-2">📍</span>
                Pentru programări și consultații: <a href="tel:0742040182" className="ml-1 font-semibold hover:text-vernil-900">0742 040 182</a>
              </p>
              <p className="flex items-center">
                <span className="mr-2">📧</span>
                Email: <a href="mailto:cordaorta.med@gmail.com" className="ml-1 font-semibold hover:text-vernil-900">cordaorta.med@gmail.com</a>
              </p>
            </div>
          </div>

          <div className="text-center text-vernil-800 mt-8">
            <p className="mb-1">Cu grijă și dedicare,</p>
            <p className="font-display mb-1">Dr. Cismaș Andreea</p>
            <p className="mb-1">Medic cardiolog, CordAorta Med</p>
            <p className="flex items-center justify-center">
              Cu <Heart className="h-5 w-5 mx-1 text-red-500" />, pentru sănătatea dumneavoastră.
            </p>
          </div>
        </>
      )
    },
    {
      id: 4,
      slug: "obezitatea-si-sindromul-de-apnee-in-somn",
      title: "Obezitatea și Sindromul de Apnee în Somn",
      author: "Dr. Cismaș Andreea",
      date: "25 Iunie 2025",
      readTime: "5",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6 font-semibold">
            Un cerc vicios care afectează inima, creierul și viața de zi cu zi
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Ce este sindromul de apnee în somn?
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            Sindromul de apnee în somn (SAS) este o tulburare respiratorie caracterizată prin pauze 
            repetate în respirație în timpul somnului, care durează cel puțin 10 secunde și apar de 
            minimum 5 ori pe oră.
          </p>

          <p className="text-lg text-vernil-800 mb-6">
            Cea mai frecventă formă este apneea obstructivă de somn (AOS), cauzată de colapsul 
            țesuturilor din gât care blochează temporar căile respiratorii.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            De ce obezitatea crește riscul?
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            Obezitatea este principalul factor de risc pentru sindromul de apnee în somn. Iată de ce:
          </p>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Țesutul gras în exces din jurul gâtului și limbii îngustează căile respiratorii.</li>
            <li className="mb-2">Grăsimea abdominală afectează respirația în timpul somnului, crescând presiunea asupra diafragmei.</li>
            <li className="mb-2">Obezitatea este frecvent asociată cu inflamație cronică, ceea ce reduce tonusul muscular și agravează colapsul căilor aeriene în timpul somnului.</li>
          </ul>

          <p className="text-lg text-vernil-800 mb-6 font-semibold">
            Peste 70% dintre pacienții cu apnee de somn au un indice de masă corporală (IMC) crescut.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Simptomele tipice:
          </h3>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Sforăit zgomotos și pauze în respirație observate de partener</li>
            <li className="mb-2">Somn neodihnitor, treziri frecvente</li>
            <li className="mb-2">Greață matinală, gură uscată</li>
            <li className="mb-2">Somnolență excesivă în timpul zilei</li>
            <li className="mb-2">Dificultăți de concentrare, iritabilitate</li>
            <li className="mb-2">Scăderea libidoului și depresie</li>
          </ul>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Complicații grave dacă nu este tratată:
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            SAS netratat are consecințe grave asupra sănătății:
          </p>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-2xl mr-3">🫀</span>
                <div>
                  <p className="font-semibold text-vernil-900 mb-1">Cardiovasculare:</p>
                  <p className="text-vernil-800">hipertensiune arterială rezistentă, insuficiență cardiacă, fibrilație atrială, infarct miocardic, accident vascular cerebral.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-2xl mr-3">🧠</span>
                <div>
                  <p className="font-semibold text-vernil-900 mb-1">Cognitive:</p>
                  <p className="text-vernil-800">tulburări de memorie, concentrare, risc crescut de accidente rutiere sau de muncă.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-2xl mr-3">⚠️</span>
                <div>
                  <p className="font-semibold text-vernil-900 mb-1">Risc de moarte subită:</p>
                  <p className="text-vernil-800">în special în somn, din cauza hipoxiei prelungite și a aritmiilor severe.</p>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Cum diagnosticăm?
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            Diagnosticul se stabilește prin poligrafie respiratorie nocturnă sau polisomnografie completă, 
            investigații care măsoară:
          </p>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">fluxul respirator</li>
            <li className="mb-2">saturația cu oxigen</li>
            <li className="mb-2">mișcările toracice și abdominale</li>
            <li className="mb-2">frecvența cardiacă</li>
            <li className="mb-2">eventualele treziri din somn</li>
          </ul>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Tratamentul corect salvează vieți
          </h3>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-lg mr-3">🔹</span>
                <p className="text-vernil-800"><strong>Scăderea în greutate</strong> – chiar și o reducere de 10% din greutatea corporală poate îmbunătăți semnificativ simptomele.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">🔹</span>
                <p className="text-vernil-800"><strong>CPAP (Continuous Positive Airway Pressure)</strong> – dispozitiv care menține căile respiratorii deschise în timpul somnului.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">🔹</span>
                <p className="text-vernil-800"><strong>Tratamentul comorbidităților:</strong> HTA, diabet, dislipidemie etc.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3">🔹</span>
                <p className="text-vernil-800"><strong>Educație privind igiena somnului,</strong> evitarea alcoolului și a sedativelor.</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Concluzie
          </h3>

          <p className="text-lg text-vernil-800 mb-6">
            Obezitatea și sindromul de apnee în somn sunt strâns legate și creează un cerc vicios care 
            afectează întreaga sănătate: metabolică, cardiovasculară, psihică. Diagnosticul precoce și 
            tratamentul personalizat pot preveni complicații severe și pot îmbunătăți semnificativ 
            calitatea vieții.
          </p>

          <div className="bg-vernil-100 p-6 rounded-sm mb-6">
            <p className="text-lg text-vernil-900 font-semibold mb-4">
              Clinica CordAorta Med oferă evaluare completă pentru apneea de somn și managementul obezității asociate.
            </p>
            <div className="space-y-2 text-vernil-800">
              <p className="flex items-center">
                <span className="mr-2">📍</span>
                Pentru programări și consultații: <a href="tel:0742040182" className="ml-1 font-semibold hover:text-vernil-900">0742 040 182</a>
              </p>
              <p className="flex items-center">
                <span className="mr-2">📧</span>
                Email: <a href="mailto:cordaorta.med@gmail.com" className="ml-1 font-semibold hover:text-vernil-900">cordaorta.med@gmail.com</a>
              </p>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-sm">
            <h4 className="text-lg font-display text-vernil-900 mb-4">Referințe:</h4>
            <div className="space-y-2 text-sm text-vernil-700">
              <p>1. AASM Clinical Practice Guideline for the Treatment of Obstructive Sleep Apnea in Adults - <a href="https://jcsm.aasm.org" target="_blank" rel="noopener noreferrer" className="text-vernil-800 hover:text-vernil-900">jcsm.aasm.org</a></p>
              <p>2. ESC Guidelines on Cardiovascular Disease Prevention in Clinical Practice (2021) - <a href="https://academic.oup.com/eurheartj" target="_blank" rel="noopener noreferrer" className="text-vernil-800 hover:text-vernil-900">academic.oup.com/eurheartj</a></p>
              <p>3. ERS/ESRS Clinical Practice Guideline on Diagnosis and Treatment of Obstructive Sleep Apnea - <a href="https://erj.ersjournals.com" target="_blank" rel="noopener noreferrer" className="text-vernil-800 hover:text-vernil-900">erj.ersjournals.com</a></p>
              <p>4. ACP Clinical Guidelines – Diagnosis of Obstructive Sleep Apnea in Adults - <a href="https://www.acpjournals.org" target="_blank" rel="noopener noreferrer" className="text-vernil-800 hover:text-vernil-900">acpjournals.org</a></p>
              <p>5. NICE Guideline NG202 – OSAHS and Obesity Hypoventilation Syndrome - <a href="https://www.nice.org.uk/guidance/ng202" target="_blank" rel="noopener noreferrer" className="text-vernil-800 hover:text-vernil-900">nice.org.uk/guidance/ng202</a></p>
            </div>
          </div>

          <div className="text-center text-vernil-800 mt-8">
            <p className="mb-1">Cu grijă și dedicare,</p>
            <p className="font-display mb-1">Dr. Cismaș Andreea</p>
            <p className="mb-1">CordAorta Med</p>
            <p className="flex items-center justify-center">
              Cu <Heart className="h-5 w-5 mx-1 text-red-500" />, pentru sănătatea dumneavoastră.
            </p>
          </div>
        </>
      )
    },
    {
      id: 3,
      slug: "palpitatiile-ce-sunt-si-de-ce-nu-trebuie-ignorate",
      title: "Palpitațiile – Ce sunt și de ce nu trebuie ignorate",
      author: "Dr. Cismaș Andreea",
      date: "20 Aprilie 2025",
      readTime: "3",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6">
            Inima ta bate prea repede? Simți că „o ia la galop", sare peste bătăi sau bate neregulat?
            Aceste senzații, cunoscute sub numele de palpitații, sunt un simptom frecvent și pot avea
            cauze foarte variate – unele complet benigne, altele care necesită tratament și monitorizare
            atentă.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Ce se ascunde în spatele palpitațiilor?
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            Palpitațiile pot fi semnul unor:
          </p>
          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Extrasistole – bătăi suplimentare care apar ocazional și sunt adesea inofensive;</li>
            <li className="mb-2">Tahicardii supraventriculare – ritmuri rapide care pornesc din camerele superioare ale inimii;</li>
            <li className="mb-2">Flutter atrial sau fibrilație atrială – tulburări de ritm care pot crește riscul de accident vascular cerebral;</li>
            <li className="mb-2">Alte aritmii - ventriculare, care pot fi periculoase dacă nu sunt diagnosticate și tratate la timp.</li>
          </ul>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            EKG-ul în cabinet nu este întotdeauna suficient!
          </h3>

          <p className="text-lg text-vernil-800 mb-6">
            În timpul consultației, dacă palpitațiile nu apar chiar atunci, un EKG obișnuit poate ieși
            perfect normal. De aceea, pentru un diagnostic corect, este esențială o monitorizare Holter
            EKG de 24 de ore – un test care înregistrează activitatea electrică a inimii pe parcursul unei
            zile întregi, surprinzând episoadele reale de aritmie atunci când acestea apar.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Monitorizarea Holter este:
          </h3>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Ușor de realizat (doar aplicarea unor electrozi și purtarea unui mic dispozitiv);</li>
            <li className="mb-2">Decontată de CAS în cadrul Clinicii CordAorta Med, pentru pacienții asigurați.</li>
          </ul>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Nu amâna!
          </h3>

          <p className="text-lg text-vernil-800 mb-6">
            Dacă ai palpitații, vino la un consult cardiologic complet – îți putem oferi o evaluare
            corectă, investigații moderne și, dacă e nevoie, tratamentul potrivit.
          </p>

          <p className="text-xl font-display text-vernil-900 text-center mb-6">
            Te așteptăm cu inima deschisă la Clinica CordAorta!
          </p>

          <div className="text-center text-vernil-800">
            <p className="mb-1">Cu grijă și dedicare,</p>
            <p className="font-display mb-1">Dr. Cismaș Andreea</p>
            <p className="mb-1">CordAorta Med</p>
            <p className="flex items-center justify-center">
              Cu <Heart className="h-5 w-5 mx-1 text-red-500" />, pentru inima ta.
            </p>
          </div>
        </>
      )
    },
    {
      id: 2,
      slug: "holterul-de-tensiune-arteriala",
      title: "Holterul de Tensiune Arterială – Ce îți spune inima ta în tăcere, în 24 de ore!",
      author: "Dr. Cismaș Andreea",
      date: "15 Aprilie 2025",
      readTime: "4",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6">
            Dușmanul tăcut nu doarme niciodată… Hipertensiunea arterială poate acționa în tăcere, 
            chiar și în somn, fără să-ți dea semne. Dar noi o putem depista la timp!
          </p>

          <div className="aspect-w-16 aspect-h-9 mb-6">
            <iframe
              src="https://player.vimeo.com/video/1075856025?h=528abb7c0a"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="w-full h-[400px] rounded-sm"
              title="Holter TA Video"
            ></iframe>
          </div>

          <p className="text-lg text-vernil-800 mb-6">
            Tensiunea arterială poate părea „în limite normale" la un consult de rutină, dar asta 
            nu înseamnă neapărat că este și stabilă pe parcursul întregii zile. Aici intervine un 
            instrument extrem de valoros în medicina cardiologică: monitorizarea tensiunii arteriale 
            pe 24 de ore, cunoscută și sub numele de Holter TA.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            De ce este important Holterul TA?
          </h3>

          <p className="text-lg text-vernil-800 mb-6">
            Tensiunea arterială nu este statică. Ea se modifică în funcție de activitățile zilnice, 
            starea emoțională, somn, stres, efort fizic. Prin urmare, o singură măsurătoare în cabinet 
            nu oferă întotdeauna imaginea completă.
          </p>

          <p className="text-lg text-vernil-800 mb-6">
            Holterul TA înregistrează tensiunea la intervale regulate, pe tot parcursul unei zile și 
            nopți, oferind un profil detaliat al variațiilor tensionale.
          </p>

          <p className="text-lg text-vernil-800 mb-4">Este singura metodă care ne arată:</p>
          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Dacă ai valori tensionale crescute pe timpul nopții, în somn, fără să simți nimic.</li>
            <li className="mb-2">Dacă apar creșteri bruște de tensiune în anumite momente ale zilei (de exemplu, dimineața devreme – risc crescut pentru AVC și infarct).</li>
            <li className="mb-2">Dacă tensiunea ta „normală" din cabinet e de fapt mascată de valori crescute acasă (hipertensiune mascată).</li>
            <li className="mb-2">Dacă suferi de hipertensiune de halat alb – tensiune crescută doar când te afli în cabinetul medicului, dar normală acasă.</li>
          </ul>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Hipertensiunea nocturnă – dușmanul nevăzut!
          </h3>

          <p className="text-lg text-vernil-800 mb-6">
            Mulți pacienți dorm prost, au insomnii sau se trezesc obosiți, fără să bănuiască că în 
            timpul somnului, tensiunea lor arterială urcă în mod periculos. De cele mai multe ori, 
            nici nu simt nimic.
          </p>

          <p className="text-lg text-vernil-800 mb-6">
            Holterul TA este singura metodă care poate detecta aceste valori crescute pe timpul 
            nopții – valori care pot afecta în timp inima, creierul, rinichii, ochii și toate 
            vasele de sânge.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Când este recomandat Holterul TA?
          </h3>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Dacă ai deja un diagnostic de hipertensiune și tratamentul pare să nu funcționeze optim.</li>
            <li className="mb-2">Dacă ai simptome neclare: dureri de cap, oboseală, insomnii, palpitații.</li>
            <li className="mb-2">Dacă ai factori de risc: fumat, colesterol crescut, diabet, istoric familial.</li>
            <li className="mb-2">Dacă vrei pur și simplu să știi cum funcționează inima ta pe parcursul unei zile și nopți.</li>
          </ul>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Holter TA pe 24H – simplu, accesibil, decontat!
          </h3>

          <p className="text-lg text-vernil-800 mb-6">
            Monitorizare TA pe 24H – cu aparatură de ultimă generație, decontată de CAS, fără niciun 
            cost pentru tine! Tot ce ai nevoie este un bilet de trimitere către specialitatea Cardiologie.
          </p>

          <p className="text-xl font-display text-vernil-900 text-center mb-6">
            Vino pentru o prevenție optimă și un tratament personalizat!
          </p>

          <p className="text-xl font-display text-vernil-900 text-center mb-6">
            Programează-te și ai grijă de inima ta, așa cum merită!
          </p>

          <div className="text-center text-vernil-800">
            <p className="mb-1">Cu grijă și dedicare,</p>
            <p className="font-display mb-1">Dr. Cismaș Andreea</p>
            <p className="mb-1">CordAorta Med</p>
            <p className="flex items-center justify-center">
              Cu <Heart className="h-5 w-5 mx-1 text-red-500" />, pentru inima ta.
            </p>
          </div>
        </>
      )
    },
    {
      id: 1,
      slug: "dusmanul-tacut-hipertensiunea-arteriala",
      title: "Dușmanul tăcut: Hipertensiunea arterială",
      author: "Dr. Cismaș Andreea",
      date: "10 Aprilie 2025",
      readTime: "3",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6">
            Hipertensiunea arterială este una dintre cele mai răspândite afecțiuni ale secolului nostru. 
            O numim „dușmanul tăcut" pentru că, în multe cazuri, nu provoacă niciun simptom până când 
            nu apar complicații grave: infarctul miocardic, accidentul vascular cerebral, insuficiența 
            renală sau alte probleme cardiovasculare.
          </p>

          <p className="text-lg text-vernil-800 mb-6">
            Mulți pacienți diagnosticați și aflați sub tratament antihipertensiv consideră că, dacă 
            se simt bine, tensiunea lor este sub control și nu mai au nevoie de monitorizare regulată. 
            Adevărul este exact invers.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            De ce este periculos să ne bazăm doar pe cum ne simțim?
          </h3>

          <p className="text-lg text-vernil-800 mb-6">
            Organismul și, mai ales, creierul nostru au capacitatea de a se adapta treptat la valori 
            crescute ale tensiunii arteriale. Astfel, chiar și atunci când aceasta depășește limitele 
            normale, e posibil să nu mai resimțim dureri de cap, amețeli sau alte simptome. Acest 
            fenomen creează o falsă senzație de siguranță și ne expune unui risc tăcut, dar real.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Ce este de făcut?
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            Drag pacient, dacă ai fost diagnosticat cu hipertensiune arterială, este esențial să-ți 
            monitorizezi tensiunea și pulsul în mod constant. Îți recomand să faci acest lucru:
          </p>

          <ul className="list-disc pl-6 mb-6 text-lg text-vernil-800">
            <li className="mb-2">Dimineața, la trezire, înainte de a lua tratamentul;</li>
            <li className="mb-2">Seara, înainte de culcare.</li>
          </ul>

          <p className="text-lg text-vernil-800 mb-6">
            Ideal, măcar o dată pe săptămână în ambele momente. Notează valorile și adu-le cu tine 
            la controalele medicale. Aceste date ne oferă o imagine mult mai clară asupra eficienței 
            tratamentului și ne ajută să prevenim complicații.
          </p>

          <p className="text-xl font-display text-vernil-900 text-center mb-6">
            Pentru că fiecare bătaie de inimă contează!
          </p>

          <div className="text-center text-vernil-800">
            <p className="mb-1">Cu grijă și dedicare,</p>
            <p className="font-display mb-1">Dr. Cismaș Andreea</p>
            <p className="mb-1">CordAorta Med</p>
            <p className="flex items-center justify-center">
              Cu <Heart className="h-5 w-5 mx-1 text-red-500" />, pentru inima ta.
            </p>
          </div>
        </>
      )
    },
    {
      id: 10,
      slug: "anxietatea-generalizata-fara-panica",
      title: "Hai să vorbim despre anxietatea generalizată… fără să ne panicăm!",
      author: "Dr. Cismaș Andreea",
      date: "15 Octombrie 2025",
      readTime: "5",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6">
            Salut! Dacă ai ajuns aici, probabil că anxietatea nu-ți este deloc străină. Și, crede-mă, nu ești singur: anxietatea generalizată e ca un musafir care vine fără invitație și parcă nu vrea să plece. Dar vestea bună? Se poate gestiona, chiar și fără să devii un guru al meditației sau să-ți petreci zile întregi în sală. Hai să facem o tură ghidată prin lumea anxietății generalizate, cu zâmbetul pe buze.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Ce este anxietatea generalizată (TAG)?
          </h3>

          <p className="text-lg text-vernil-800 mb-6">
            Tulburarea de anxietate generalizată, prescurtat TAG, e atunci când mintea ta pare să fie mereu în modul „alertă maximă", chiar și când nu există vreun pericol real. E ca și cum ai avea o notificare permanentă în creier: „Fii atent!", „Ceva rău s-ar putea întâmpla!".
          </p>

          <p className="text-lg text-vernil-800 mb-6">
            Nu e doar o stare de neliniște temporară – anxietatea generalizată este persistentă și afectează viața de zi cu zi, de la somn la muncă și relații.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Criterii de diagnostic (DSM-5 style, dar pe înțelesul tuturor)
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            Ca să spunem „Da, e TAG", specialiștii caută câteva lucruri esențiale:
          </p>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-lg mr-3 font-semibold">1.</span>
                <p className="text-vernil-800"><strong>Grijile excesive și greu de controlat</strong> – pentru multe lucruri, chiar și mărunte.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3 font-semibold">2.</span>
                <p className="text-vernil-800"><strong>Persistența anxietății</strong> – mai mult de 6 luni.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3 font-semibold">3.</span>
                <p className="text-vernil-800"><strong>Simptome fizice</strong> – tensiune musculară, oboseală, iritabilitate, dificultăți de concentrare, tulburări de somn.</p>
              </div>
              <div className="flex items-start">
                <span className="text-lg mr-3 font-semibold">4.</span>
                <p className="text-vernil-800"><strong>Impact asupra vieții</strong> – anxietatea interferează cu muncă, școală, relații sau activități sociale.</p>
              </div>
            </div>
          </div>

          <p className="text-lg text-vernil-800 mb-6">
            Dacă mai multe din acestea sunt prezente, ar fi momentul să consulți un psiholog sau psihiatru.
          </p>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Tehnici de autogestionare pe care le poți folosi zi de zi
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            Anxietatea generalizată nu dispare peste noapte, dar există strategii simple care fac viața mai ușoară:
          </p>

          <div className="space-y-4 mb-6">
            <div className="flex items-start">
              <span className="text-lg mr-3 font-semibold">1.</span>
              <div>
                <p className="text-vernil-800"><strong>Respirația conștientă</strong> – inspiră 4 secunde, ține 4, expiră 6. Simplu, eficient și rapid.</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-lg mr-3 font-semibold">2.</span>
              <div>
                <p className="text-vernil-800"><strong>Jurnalul grijilor</strong> – scrie-ți grijile și apoi evaluează probabilitatea lor reală (spoiler: multe sunt exagerări).</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-lg mr-3 font-semibold">3.</span>
              <div>
                <p className="text-vernil-800"><strong>Rutine de relaxare</strong> – plimbări, muzică, hobby-uri. Anxietatea adoră plictiseala și lipsa de relaxare.</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-lg mr-3 font-semibold">4.</span>
              <div>
                <p className="text-vernil-800"><strong>Tehnica „STOP"</strong> – S: Stop, T: Take a breath, O: Observe, P: Proceed. O metodă rapidă de reset mental.</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-lg mr-3 font-semibold">5.</span>
              <div>
                <p className="text-vernil-800"><strong>Mindfulness</strong> – nu trebuie să devii guru, ci doar să observi ce simți fără să te judeci.</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-display text-vernil-900 mb-4">
            Și cât despre tratamentul medicamentos
          </h3>

          <p className="text-lg text-vernil-800 mb-4">
            În unele cazuri, când anxietatea devine copleșitoare sau nu răspunde la terapie, medicul poate recomanda medicamente. Cele mai frecvent utilizate sunt:
          </p>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <ul className="space-y-2 text-vernil-800">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span><strong>ISRS (inhibitori selectivi ai recaptării serotoninei)</strong> – de obicei primele opțiuni.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span><strong>SNRI (inhibitori ai recaptării serotoninei și norepinefrinei)</strong> – alternative bune dacă ISRS nu sunt suficienți.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span><strong>Benzodiazepine</strong> – doar pe termen scurt, pentru situații acute, pentru că pot crea dependență.</span>
              </li>
            </ul>
          </div>

          <p className="text-lg text-vernil-800 mb-6 font-semibold">
            Important: tratamentul trebuie prescris și monitorizat de un medic psihiatru.
          </p>

          <div className="bg-vernil-100 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">Concluzie</h3>
            <p className="text-lg text-vernil-800">
              Anxietatea generalizată poate fi obositoare și uneori frustrantă, dar cu instrumentele potrivite – CBT, tehnici de autogestionare și, dacă e nevoie, medicație – se poate ține sub control. Și, da, poți să râzi în timp ce faci asta! Pentru că, în fond, mintea ta anxioasă are nevoie și de un pic de umor pentru a-și lua pauza.
            </p>
          </div>

          <div className="text-center text-vernil-800 mt-8">
            <p className="mb-1">Cu grijă și dedicare,</p>
            <p className="font-display mb-1">Dr. Cismaș Andreea</p>
            <p className="flex items-center justify-center">
              Cu <Heart className="h-5 w-5 mx-1 text-red-500" />, pentru sănătatea dumneavoastră.
            </p>
          </div>
        </>
      )
    },
    {
      id: 11,
      slug: "mituri-si-minciuni-despre-psihiatrie",
      title: "Top 10 mituri și minciuni despre psihiatrie",
      author: "Dr. Cismaș Andreea",
      date: "18 Octombrie 2025",
      readTime: "6",
      content: (
        <>
          <p className="text-lg text-vernil-800 mb-6 font-semibold italic">
            (sau cum să nu-ți fie frică de doctorul care îți liniștește neuronii)
          </p>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">
              🧩 1. „Dacă merg la psihiatru, înseamnă că sunt nebun."
            </h3>
            <p className="text-lg text-vernil-800 mb-4">
              Hai să ne înțelegem: dacă mergi la stomatolog, ești cariat, nu „stricat la cap". Psihiatrul e medicul creierului emoțional. Așa cum inima are cardiologul ei, și mintea are psihiatrul.
            </p>
            <p className="text-vernil-900 font-semibold">
              👉 Adevărul: A merge la psihiatru înseamnă că vrei să ai grijă de tine, nu că ai pierdut busola.
            </p>
          </div>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">
              💊 2. „Medicamentele te transformă într-un zombie."
            </h3>
            <p className="text-lg text-vernil-800 mb-4">
              Ah, clasicul mit al pastilei care te face să vorbești rar și să privești în gol. Realitatea? Un tratament corect te ajută să revii la tine, nu să te pierzi.
            </p>
            <p className="text-vernil-900 font-semibold">
              👉 Adevărul: Efectele adverse pot apărea, dar sunt temporare și ajustabile. Scopul tratamentului e să te stabilizeze, nu să te anuleze.
            </p>
          </div>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">
              🔮 3. „Antidepresivele dau dependență."
            </h3>
            <p className="text-lg text-vernil-800 mb-4">
              Nu, nu sunt bomboane magice, dar nici droguri. Dependența reală e emoțională: de binele pe care îl simți când te echilibrezi.
            </p>
            <p className="text-vernil-900 font-semibold">
              👉 Adevărul: Antidepresivele NU dau dependență. Se scad treptat, sub supravegherea medicului, tocmai pentru a evita disconfortul la întrerupere.
            </p>
          </div>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">
              🧠 4. „Psihiatrul doar dă pastile, nu te ascultă."
            </h3>
            <p className="text-lg text-vernil-800 mb-4">
              Depinde la ce psihiatrul mergi, dar cei buni știu că relația terapeutică contează. Mulți lucrează mână în mână cu psihoterapeuți.
            </p>
            <p className="text-vernil-900 font-semibold">
              👉 Adevărul: Psihiatria modernă e integrativă – combină medicația cu psihoterapia, educația emoțională și stilul de viață sănătos.
            </p>
          </div>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">
              🚨 5. „Dacă iau medicamente, trebuie să le iau toată viața."
            </h3>
            <p className="text-lg text-vernil-800 mb-4">
              Fals. Unele tratamente sunt de câteva luni, altele mai lungi, dar nu sunt condamnări pe viață.
            </p>
            <p className="text-vernil-900 font-semibold">
              👉 Adevărul: Durata depinde de afecțiune, răspunsul organismului și stabilitatea pacientului. Obiectivul e mereu autonomia, nu dependența.
            </p>
          </div>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">
              👀 6. „Oamenii puternici nu au nevoie de psihiatru."
            </h3>
            <p className="text-lg text-vernil-800 mb-4">
              Oamenii puternici tocmai de aceea cer ajutor când au nevoie.
            </p>
            <p className="text-vernil-900 font-semibold">
              👉 Adevărul: A cere sprijin e un semn de maturitate psihologică, nu de slăbiciune. „Supereroii" care ignoră sănătatea mintală ajung epuizați, nu invincibili.
            </p>
          </div>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">
              📺 7. „Psihiatria e doar pentru cazuri grave."
            </h3>
            <p className="text-lg text-vernil-800 mb-4">
              Depresia, anxietatea, atacurile de panică, burnout-ul – toate pot beneficia de evaluare psihiatrică.
            </p>
            <p className="text-vernil-900 font-semibold">
              👉 Adevărul: Cu cât mergi mai devreme, cu atât tratamentul e mai scurt și recuperarea mai rapidă.
            </p>
          </div>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">
              🕵️‍♀️ 8. „Psihiatrul o să mă bage în spital."
            </h3>
            <p className="text-lg text-vernil-800 mb-4">
              Nu, psihiatrul nu are o butonieră secretă care deschide porțile spitalului de „nebuni" (nebunii sunt oricum afara - in cabinet si in spital, avem doar bolnavi).
            </p>
            <p className="text-vernil-900 font-semibold">
              👉 Adevărul: Internarea e rară și doar pentru situații severe sau de siguranță (de exemplu, risc suicidar). Majoritatea cazurilor se tratează ambulatoriu.
            </p>
          </div>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">
              💬 9. „Dacă iau pastile, nu mai sunt eu însumi."
            </h3>
            <p className="text-lg text-vernil-800 mb-4">
              Adevărul e fix invers: devii din nou tu – fără bruma aia de anxietate, tristețe sau haos care îți lua tot aerul.
            </p>
            <p className="text-vernil-900 font-semibold">
              👉 Adevărul: Tratamentul restabilește echilibrul chimic care îți permite să gândești și să simți clar.
            </p>
          </div>

          <div className="bg-vernil-50 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">
              🌱 10. „Psihiatria e doar despre chimie, nu despre suflet."
            </h3>
            <p className="text-lg text-vernil-800 mb-4">
              Minciună clasică. Un psihiatru bun știe că omul nu e doar un creier cu serotonină, ci o ființă întreagă – cu povești, traume și sensuri.
            </p>
            <p className="text-vernil-900 font-semibold">
              👉 Adevărul: Psihiatria modernă e holistică: corp, minte, emoții, relații, stil de viață – toate contează.
            </p>
          </div>

          <div className="bg-vernil-100 p-6 rounded-sm mb-6">
            <h3 className="text-2xl font-display text-vernil-900 mb-4">🔔 În loc de concluzie:</h3>
            <div className="space-y-3 text-lg text-vernil-800">
              <p>Psihiatria nu e bau-baul care te leagă de pat și îți dă „calmante".</p>
              <p>E o ramură a medicinei care, în secolul XXI, salvează vieți, relații și cariere.</p>
              <p>Dacă îți tratezi corpul, tratează-ți și mintea cu aceeași grijă.</p>
              <p className="italic pt-4">
                „Sănătatea mintală nu e un moft, e un act de igienă interioară."
              </p>
            </div>
          </div>

          <div className="text-center text-vernil-800 mt-8">
            <p className="mb-1">Cu grijă și dedicare,</p>
            <p className="font-display mb-1">Dr. Cismaș Andreea</p>
            <p className="flex items-center justify-center">
              Cu <Heart className="h-5 w-5 mx-1 text-red-500" />, pentru sănătatea dumneavoastră.
            </p>
          </div>
        </>
      )
    }
  ];

  const article = articles.find(a => a.slug === slug);

  useEffect(() => {
    if (!article) return;

    const ogImage = article.image || 'https://i.imgur.com/UGHpcPV.jpeg';
    const ogTitle = `${article.title} | CordAorta Med`;
    const ogDescription = `${article.title} - ${article.author}`;
    const ogUrl = `https://cordaortamed.ro/blog/${article.slug}`;

    document.title = ogTitle;

    const metaTags: Record<string, string> = {
      'og:title': ogTitle,
      'og:description': ogDescription,
      'og:image': ogImage,
      'og:url': ogUrl,
      'og:type': 'article',
      'twitter:title': ogTitle,
      'twitter:description': ogDescription,
      'twitter:image': ogImage,
      'twitter:card': 'summary_large_image',
    };

    Object.entries(metaTags).forEach(([property, content]) => {
      let meta = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    });

    return () => {
      document.title = 'CordAorta Med Arad | Clinică Medicală de Cardiologie și Specialități în Arad';
      const defaults: Record<string, string> = {
        'og:title': 'CordAorta Med Arad | Clinică Medicală de Cardiologie și Specialități în Arad',
        'og:description': 'Clinică medicală în Arad cu servicii de cardiologie, gastroenterologie, pneumologie, kinetoterapie și psihologie.',
        'og:image': 'https://i.imgur.com/UGHpcPV.jpeg',
        'og:url': 'https://cordaortamed.ro/',
        'og:type': 'website',
        'twitter:title': 'CordAorta Med Arad | Clinică Medicală de Cardiologie și Specialități în Arad',
        'twitter:description': 'Clinică medicală în Arad cu servicii de cardiologie, gastroenterologie, pneumologie, kinetoterapie și psihologie.',
        'twitter:image': 'https://i.imgur.com/UGHpcPV.jpeg',
        'twitter:card': 'summary_large_image',
      };
      Object.entries(defaults).forEach(([property, content]) => {
        const meta = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
        if (meta) meta.setAttribute('content', content);
      });
    };
  }, [article]);

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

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
            <h1 className="text-4xl md:text-5xl font-display mb-4">{article.title}</h1>
            <p className="text-xl max-w-2xl mx-auto">
              {article.author} • {article.date}
            </p>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back to Blog Button */}
          <div className="mb-8">
            <Link 
              to="/blog" 
              className="inline-flex items-center text-vernil-700 hover:text-vernil-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Înapoi la Blog
            </Link>
          </div>

          <article className="vintage-card">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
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

              <div className="prose prose-vernil max-w-none">
                {article.content}
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-vernil-200">
              <div className="flex justify-between items-center">
                <a 
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vintage-button"
                >
                  Programează o Consultație
                </a>
                <Link to="/contact" className="hidden md:block text-vernil-700 hover:text-vernil-900 transition-colors">
                  Contactează-ne
                </Link>
              </div>
            </div>
          </article>

          {/* Share Section */}
          <div className="mt-8 text-center">
            <h3 className="text-xl font-display text-vernil-900 mb-4">Distribuie acest articol</h3>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => {
                  const shareUrl = `${window.location.origin}/blog/${article.slug}`;
                  if (navigator.share) {
                    navigator.share({
                      title: article.title,
                      text: `${article.title} - ${article.author}`,
                      url: shareUrl,
                    });
                  } else {
                    navigator.clipboard.writeText(shareUrl);
                    alert('Link-ul a fost copiat în clipboard!');
                  }
                }}
                className="vintage-button"
              >
                Distribuie
              </button>
              <button
                onClick={() => {
                  const shareUrl = `${window.location.origin}/blog/${article.slug}`;
                  navigator.clipboard.writeText(shareUrl);
                  alert('Link-ul a fost copiat în clipboard!');
                }}
                className="vintage-button"
              >
                Copiază Link
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogArticle;