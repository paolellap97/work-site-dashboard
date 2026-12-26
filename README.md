# Cantieri

App per registrare entrate dei clienti, uscite verso i fornitori e le attività giornaliere nei cantieri.

## Funzioni

- **Inserimenti:** entrate e uscite con data, nome, importo e note.
- **Calendario:** cantiere e attività per ogni giorno, weekend e festività evidenziati.
- **Riepilogo:** entrate e uscite per mese, storico di ogni cliente e fornitore.
- **Esporta Excel** e conferma prima di ogni eliminazione.

## Pubblicazione su GitHub Pages

1. Estrai lo zip.
2. Su github.com crea un nuovo repository **pubblico** chiamato `cantieri`.
3. Clicca **uploading an existing file**, trascina tutti i file che stanno *dentro* la cartella `cantieri` e clicca **Commit changes**.
4. Vai in **Settings → Pages**, scegli *Deploy from a branch*, ramo `main`, cartella `/ (root)`, poi **Save**.
5. Dopo qualche minuto l'app è su `https://TUONOMEUTENTE.github.io/cantieri/`.

In alternativa, da terminale, dentro la cartella `cantieri`:

```bash
git init
git add .
git commit -m "App Cantieri"
git branch -M main
git remote add origin https://github.com/TUONOMEUTENTE/cantieri.git
git push -u origin main
```

Poi esegui il punto 4.

## Installazione sul telefono

- **Android (Chrome):** menu ⋮ → *Installa app* o *Aggiungi a schermata Home*.
- **iPhone (Safari):** Condividi → *Aggiungi alla schermata Home*.

Apri l'app una volta con la connessione: poi funziona anche offline.

## Dati

I dati restano solo sul dispositivo: non vanno su GitHub e non si sincronizzano tra telefoni. Quelli inseriti nella versione dentro Claude non passano a questa. Esporta spesso in Excel per avere una copia (l'app non reimporta il file).

## Aggiornamenti

Ricarica i file modificati nel repository: l'app si aggiorna alla riapertura con la connessione.
