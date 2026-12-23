# Demo del ristorante per GitHub Pages

Versione dimostrativa: sito del ristorante, ordine dal tavolo e dashboard girano tutti nel browser.
Non c'è un server: ordini, conti e prenotazioni restano nel browser di chi la prova (si condividono tra le
sue schede, non tra dispositivi) e si azzerano con "Demo → Ricomincia da capo".

## Pubblicarla
1. Crea un repository **pubblico** su GitHub, per esempio `ristorante-demo`.
2. Carica **il contenuto** di questa cartella (non la cartella stessa): `index.html` deve stare nella radice.
3. Settings → Pages → Deploy from a branch → `main` e `/ (root)` → Save.
4. Dopo un paio di minuti: `https://<utente>.github.io/ristorante-demo/`

## Provarla
- Pulsante **Demo** in basso a sinistra: guida, collegamenti e "Ricomincia da capo".
- Codici della dashboard: Titolare `123456`, Sala demo `1111`, Cucina demo `2222`.
- Apri il cliente al tavolo in una scheda e la sala in un'altra: l'ordine arriva in pochi secondi.

Gli indirizzi sono nella forma `…/#/admin/sala`: funzionano anche ricaricando la pagina.
La versione vera, con server e database, è il progetto `ristorante` da pubblicare su Railway.
