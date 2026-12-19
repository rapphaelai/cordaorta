# Project memory

## Product intent & audience

- Proiect: site pentru cordaortamed.ro, clinică/domeniu medical („Corda Orta Med"), publicat pe domeniul propriu prin Bolt Cloud.
- Utilizatorul nu are expertiză tehnică DNS/hosting; ghidare pas cu pas în română.
- Utilizatorul nu are hosting separat — site-ul va fi găzduit integral pe Bolt Cloud.

## Brand personality & voice

- Ton clar, pașit-pașit, în limba română; explicații simple despre DNS, domenii și publicare.

## Visual design & UX direction

- Stack: Vite + React (JSX), Tailwind CSS, lucide-react pentru iconuri; fără pachete UI suplimentare fără cerere explicită.
- Imagini: linkuri directe către stock photos (unsplash), nu descărcate.
- Design production-ready, complet, nu generic.
- Cerință client (dec. 2026): fără chenare negre. Fundalul cel mai închis permis pentru chenare, carduri, anunțuri și casete din articole este verde închis: bg-vernil-600 (principal) sau bg-vernil-700 (zone secundare). Nu se folosesc bg-black, bg-vernil-900, bg-vernil-800 pentru chenare.
- Articole blog: se adaugă în src/pages/Blog.tsx (rezumat) și src/components/BlogArticle.tsx (conținut); pozele proprii stau în public/images/. Autorii fără poză apar cu inițiale (src/utils/authors.ts).

## Decisions, constraints & rationale

- Hosting (din 7 dec. 2026): GitHub Pages, repo rapphaelai/cordaorta. Orice modificare sincronizată pe GitHub (branch main) se publică automat pe cordaortamed.ro. Domeniul nu a putut fi conectat în Bolt Cloud pentru că era blocat de un site vechi din Netlify. DNS la HostGate: 4 înregistrări A 185.199.108-111.153 și www CNAME rapphaelai.github.io.
- La publicare se generează automat blog/<slug>.html cu titlul, descrierea și poza fiecărui articol, pentru previzualizarea pe Facebook/WhatsApp (scripts/prerender-blog-meta.mjs).
- Domeniul cordaortamed.ro este la alt registrar (nu HostGate); varianta recomandată: setare nameservere ns1/ns2.hostgate.ro, apoi configurare înregistrări conform instrucțiunilor Bolt.
- Corecție importantă: 80.96.6.85 era adresa HostGate — nu mai e relevantă; A record pentru cordaortamed.ro trebuie schimbat la adresa afișată de Bolt (nu adăugat nou). www → CNAME `site-dns.bolt.host`. TXT `_bolt-verify` cu valoarea completă de la Bolt.
- MX/autoconfig/autodiscover: se păstrează doar dacă se folosește e-mail pe domeniu; altfel pot fi șterse.
- Necesită publicare prealabilă în Bolt înainte de verificarea domeniului; verificarea poate dura minute–ore.

## Open questions & assumptions

- Valoarea TXT `bolt-verify` poate fi incomplet copiată — de confirmat.
- Nu e clar dacă utilizatorul folosește e-mail pe acest domeniu (decide dacă MX rămân).
- Nameserverele/pasii DNS nu fuseseră încă efectuați; propagarea poate dura ore.
- Presupunere: site-ul final trebuie servit pe cordaortamed.ro după verificare.