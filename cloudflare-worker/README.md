# Notifiche con app chiusa: Worker Cloudflare

Questo Worker riceve dall'app la sottoscrizione push e i promemoria futuri.
Un cron ogni minuto manda la notifica Web Push quando arriva l'ora, anche con
l'app chiusa. I dati dei workout restano sul telefono: al Worker arrivano solo
sottoscrizione push e testo dei promemoria.

Ogni chiamata al Worker è protetta da un token condiviso (`PUSH_TOKEN`). Senza
token il Worker risponde `401 Unauthorized`.

## Cosa serve

- Un account Cloudflare (anche piano Free).
- Un browser (Chrome, Edge, Firefox o Safari) per configurare tutto dal dashboard.
- **Node.js non serve.** Puoi usare il dashboard Cloudflare e la pagina
  `generate-vapid-keys.html` per generare le chiavi.
- Se preferisci, puoi usare Node.js + `npx wrangler` (vedi in fondo).

## Passo passo dal dashboard (senza Node.js)

### 1. Genera chiavi e token

Apri nel browser:

`https://federicomargherit9.github.io/mycalisthenicsapp/cloudflare-worker/generate-vapid-keys.html`

Tocca **Genera chiavi e token** e copia i tre valori. In alternativa puoi aprire
il file `generate-vapid-keys.html` dal tuo computer.

- `VAPID_PRIVATE_KEY`: una riga JSON, segreta.
- `PUSH_TOKEN`: una stringa lunga casuale, segreta. Serve anche nell'app.
- Chiave pubblica di controllo: facoltativa.

Tieni questa pagina aperta finché non hai finito.

### 2. Crea lo spazio KV

1. Dashboard Cloudflare → **Storage & Databases** → **KV** → **Create a namespace**.
2. Nome: `PUSH_KV` → **Add**.
3. Copia l'ID del namespace (lo userai al punto 4).

### 3. Crea il Worker

1. **Workers & Pages** → **Create** → **Create Worker**.
2. Nome: `mycalisthenics-push` → **Deploy**.
3. Tocca **Edit code** (o **Modifica codice**).
4. Cancella il codice di esempio e incolla tutto il contenuto del file
   `cloudflare-worker/worker.js` → **Deploy**.

### 4. Collega KV, secret, variabile e cron

Nel Worker `mycalisthenics-push` → **Settings**:

- **Bindings** → **Add** → **KV namespace**:
  - Variable name: `PUSH_KV`
  - KV namespace: scegli quello creato al punto 2 (o incolla l'ID).
  - **Save**.
- **Variables and Secrets** → **Add**:
  - Tipo **Secret**, nome `VAPID_PRIVATE_KEY`, valore: la riga JSON copiata.
  - Tipo **Secret**, nome `PUSH_TOKEN`, valore: il token copiato.
  - Tipo **Text**, nome `VAPID_SUBJECT`, valore: `mailto:tua-email@example.com`
    (metti una tua email o un indirizzo `https://...`). Puoi anche mettere questa
    variabile in `wrangler.toml`; sul dashboard va messa qui.
  - **Deploy** dopo ogni modifica.
- **Trigger Events** → **Cron Triggers** → **Add Cron Trigger**:
  - Cron expression: `* * * * *` (ogni minuto).
  - **Add**.

Se il dashboard ti chiede un **compatibility date**, usa `2026-01-01` o una data
simile. Il codice del Worker non usa librerie esterne.

### 5. Controlla l'indirizzo

Nella pagina del Worker trovi l'indirizzo tipo:

`https://mycalisthenics-push.tuonome.workers.dev`

Prova ad aprirlo nel browser: senza token deve rispondere
`{"error":"Unauthorized"}`. È normale: vuol dire che la protezione funziona.

### 6. Attiva nell'app

1. Apri MyCalisthenicsApp (su iPhone: dalla schermata Home, non da Safari).
2. Impostazioni → Promemoria allenamento: accendi il permesso e l'interruttore
   "Promemoria allenamento".
3. Nella sezione "Notifiche ad app chiusa (Cloudflare)" incolla l'indirizzo del
   Worker e il `PUSH_TOKEN`, poi tocca **Attiva**.
4. Tocca **Prova dal server**: la notifica di prova arriva dal Worker. Prova anche
   a chiudere l'app prima di toccarla.
5. Ogni volta che cambi calendario o promemoria, l'app aggiorna da sola il piano
   sul Worker.

Se il token è sbagliato, l'app mostra "Token non valido". Controlla che il valore
nell'app sia uguale al secret `PUSH_TOKEN` su Cloudflare.

## Come funziona il promemoria

- Con Cloud Push attivo, l'app **non** segna più il promemoria come inviato quando
  arriva l'ora: manda il piano al Worker e lascia inviare la notifica al Worker.
  Così la notifica non si perde se l'app è aperta.
- Se il Worker non è raggiungibile o il token è sbagliato, l'app torna a usare il
  motore locale (notifiche solo con l'app aperta).
- Il cron gira ogni minuto: un promemoria può arrivare fino a circa un minuto
  dopo l'ora impostata.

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

- Il Worker controlla `X-MCA-Token` (oppure `Authorization: Bearer ...`) su ogni
  richiesta. Senza il token giusto risponde `401`.
- Il Worker conserva solo sottoscrizione e testi dei prossimi promemoria (max 300
  per dispositivo). Non vede schede, diario o progressi.
- I promemoria vengono calcolati con l'ora locale del telefono. Se cambi fuso
  orario con l'app chiusa, si aggiornano alla prossima apertura.

## Alternativa con Node.js e wrangler

Se hai Node.js installato e preferisci il terminale:

```
cd cloudflare-worker
npx wrangler login
node generate-vapid-keys.mjs
npx wrangler kv namespace create PUSH_KV
```

Poi:

1. Incolla l'ID del KV in `wrangler.toml` al posto di `INCOLLA_QUI_L_ID_DEL_KV`.
2. Cambia `VAPID_SUBJECT` in `wrangler.toml`.
3. Salva i secret (incolla il valore quando lo chiede):
   ```
   npx wrangler secret put VAPID_PRIVATE_KEY
   npx wrangler secret put PUSH_TOKEN
   ```
4. Pubblica:
   ```
   npx wrangler deploy
   ```

Node.js non è obbligatorio: il dashboard e la pagina HTML fanno le stesse cose.
