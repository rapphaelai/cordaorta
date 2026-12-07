# Project memory

## Product intent & audience

- Proiect: site pentru cordaortamed.ro, o clinică/domeniu medical (denumire „Corda Orta Med").
- Scop: publicare pe domeniul propriu prin Bolt Cloud; utilizatorul nu are expertiză tehnică DNS.

## Brand personality & voice

- Ton de asistență clar, pașopas, în limba română; explicații simple despre DNS/verificare domeniu.

## Visual design & UX direction

- Stack: Vite + React (JSX), Tailwind CSS, lucide-react pentru iconuri; fără pachete UI suplimentare fără cerere explicită.
- Imagini: linkuri directe către stock photos (unsplash), nu descărcate.
- Design orientat spre pagini complete, de calitate production-ready.

## Decisions, constraints & rationale

- Domeniul cordaortamed.ro este administrat de un alt registrar (nu HostGate); verificarea Bolt (`_bolt-verify` TXT) nu se vede până când nameserverele nu sunt schimbate în ns1/ns2.hostgate.ro sau până nu se adaugă TXT la registrarul curent.
- Plan A pe domeniu: înregistrare A spre 80.96.6.85 (HostGate); MX pentru e-mail rămâne neschimbat — nu se ating înregistrările de mail.
- Preferință: mutarea domeniului pe HostGate varianta recomandată.
- Nu s-au modificat fișiere de cod în această sesiune; discussions DNS-only.

## Open questions & assumptions

- Valoarea TXT `bolt-verify-f515…` poate fi incomplet copiată — de confirmat.
- Nameserverele nu fuseseră schimbate încă; propagarea poate dura ore.
- Presupunere: site-ul final trebuie servit pe cordaortamed.ro după verificare.