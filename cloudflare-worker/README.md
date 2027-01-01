# Notifiche con app chiusa: Worker Cloudflare

Questo Worker riceve dall'app la sottoscrizione push e i promemoria futuri.
Un cron ogni minuto manda la notifica Web Push quando arriva l'ora, anche con
l'app chiusa. I dati dei workout restano sul telefono: al Worker arrivano solo
sottoscrizione push e testo dei promemoria.

## Cosa configurare su Cloudflare (una volta sola)

Serve un account Cloudflare (anche piano Free) e Node.js installato sul computer.

1. Apri il terminale nella cartella `cloudflare-worker`.
2. Accedi a Cloudflare:
   ```
   npx wrangler login
   ```
   Si apre il browser: autorizza il tuo account.
3. Genera le chiavi VAPID:
   ```
   node generate-vapid-keys.mjs
   ```
   Stampa una riga JSON (`VAPID_PRIVATE_KEY`) e una chiave pubblica di controllo.
   Tieni la riga JSON: è segreta, non metterla nel repository.
4. Crea lo spazio KV che salva le sottoscrizioni:
   ```
   npx wrangler kv namespace create PUSH_KV
   ```
   Copia l'`id` che stampa e incollalo in `wrangler.toml` al posto di
   `INCOLLA_QUI_L_ID_DEL_KV`.
5. In `wrangler.toml` cambia `VAPID_SUBJECT` con la tua email, per esempio
   `mailto:federico@example.com`.
6. Salva la chiave privata come secret (quando chiede il valore, incolla la riga
   JSON del punto 3 e premi Invio):
   ```
   npx wrangler secret put VAPID_PRIVATE_KEY
   ```
7. Pubblica il Worker:
   ```
   npx wrangler deploy
   ```
   Stampa un indirizzo tipo
   `https://mycalisthenics-push.tuonome.workers.dev`.
8. Controlla nel dashboard Cloudflare → Workers & Pages → `mycalisthenics-push`:
   - Settings → Triggers: deve esserci il cron `* * * * *` (ogni minuto).
   - Settings → Variables and Secrets: deve esserci `VAPID_PRIVATE_KEY` come secret
     e `VAPID_SUBJECT` come variabile.
   - Settings → Bindings: deve esserci il binding KV `PUSH_KV`.

Il piano Free basta: 1 cron al minuto e KV gratuito sono inclusi.

## Attivare nell'app

1. Apri MyCalisthenicsApp (su iPhone: dalla schermata Home, non da Safari).
2. Impostazioni → Promemoria allenamento: accendi il permesso e l'interruttore
   "Promemoria allenamento".
3. Nella sezione "Notifiche ad app chiusa (Cloudflare)" incolla l'indirizzo del
   Worker e tocca **Attiva**.
4. Tocca **Prova dal server**: la notifica di prova arriva dal Worker. Prova anche
   a chiudere l'app prima di toccarla.
5. Ogni volta che cambi calendario o promemoria, l'app aggiorna da sola il piano
   sul Worker.

## iPhone / iPad

- Serve iOS 16.4 o successivo.
- L'app deve essere aggiunta alla schermata Home (Safari → Condividi → Aggiungi
  alla schermata Home) e aperta da lì.
- Il permesso notifiche si dà dentro l'app, dal pulsante o dall'interruttore.
- Con l'app chiusa le notifiche arrivano tramite Apple Push. Se il telefono è
  offline, Apple le consegna quando torna la rete (entro il tempo di validità).
- Concentrazione/Focus o notifiche silenziose possono nasconderle.
- I pulsanti "Segna fatto" e "Rinvia" possono non comparire su iPhone: toccando la
  notifica si apre l'app e puoi segnare o rinviare da lì.

## Sicurezza e limiti

- L'indirizzo del Worker è pubblico. Chi lo conosce può creare sottoscrizioni e
  consumare spazio KV. Per uso personale va bene; se vuoi, aggiungi un controllo
  o disattivalo dal dashboard quando non ti serve.
- Il Worker conserva solo sottoscrizione e testi dei prossimi promemoria (max 300
  per dispositivo). Non vede schede, diario o progressi.
- I promemoria vengono calcolati con l'ora locale del telefono. Se cambi fuso
  orario con l'app chiusa, si aggiornano alla prossima apertura.
- Il cron gira ogni minuto: un promemoria può arrivare fino a circa un minuto
  dopo l'ora impostata.
