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

## Decisions, constraints & rationale

- Hosting: Bolt Cloud (fără alt provider). Publicare prin butonul Publish, apoi conectare domeniu în All project settings → Domains & Hosting.
- Domeniul cordaortamed.ro este la alt registrar (nu HostGate); varianta recomandată: setare nameservere ns1/ns2.hostgate.ro, apoi configurare înregistrări conform instrucțiunilor Bolt.
- Corecție importantă: 80.96.6.85 era adresa HostGate — nu mai e relevantă; A record pentru cordaortamed.ro trebuie schimbat la adresa afișată de Bolt (nu adăugat nou). www → CNAME `site-dns.bolt.host`. TXT `_bolt-verify` cu valoarea completă de la Bolt.
- MX/autoconfig/autodiscover: se păstrează doar dacă se folosește e-mail pe domeniu; altfel pot fi șterse.
- Necesită publicare prealabilă în Bolt înainte de verificarea domeniului; verificarea poate dura minute–ore.

## Open questions & assumptions

- Valoarea TXT `bolt-verify` poate fi incomplet copiată — de confirmat.
- Nu e clar dacă utilizatorul folosește e-mail pe acest domeniu (decide dacă MX rămân).
- Nameserverele/pasii DNS nu fuseseră încă efectuați; propagarea poate dura ore.
- Presupunere: site-ul final trebuie servit pe cordaortamed.ro după verificare.