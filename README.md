# Fetch Email

Esercizio didattico in JavaScript vanilla che recupera 10 indirizzi email casuali da un'API REST e li visualizza in una griglia responsive.

---

## Obiettivi didattici

Studiando questo esercizio imparerai a:

- Usare la **Fetch API** per effettuare richieste HTTP asincrone
- Gestire l'asincronicità con le **Promise** (`.then()`, `.catch()`)
- Lanciare richieste in parallelo con **`Promise.all()`**
- Manipolare il **DOM** per inserire contenuto dinamico
- Strutturare un layout responsive con **CSS Flexbox**

---

## Struttura del progetto

```
js-fetch-email/
├── index.html        # Struttura HTML della pagina
├── scripts/
│   └── index.js     # Logica JavaScript (fetch + render)
└── styles/
    └── index.css    # Stile e layout flexbox
```

---

## Come avviare il progetto

Apri `index.html` direttamente nel browser, oppure usa l'estensione **Live Server** di VS Code per ricaricare la pagina automaticamente ad ogni modifica.

---

## Come funziona

1. Al caricamento della pagina, vengono lanciate **10 richieste parallele** all'API — una per ogni email da mostrare.
2. **`Promise.all()`** attende che tutte le richieste siano completate.
3. Le email ricevute vengono inserite nel DOM come card colorate.

---

## API utilizzata

**Endpoint:** `https://flynn.boolean.careers/exercises/api/random/mail`

Ogni chiamata `GET` restituisce un oggetto JSON con questa struttura:

```json
{
  "response": "mario.rossi@example.com"
}
```

L'email si trova nel campo `response` dell'oggetto restituito.

---

## Concetti chiave

### Promise

Una **Promise** rappresenta il risultato futuro di un'operazione asincrona — come ricevere una risposta di rete. Puoi immaginarla come una ricevuta: al momento non hai il risultato, ma ti viene "promesso" che arriverà.

Una Promise si trova sempre in uno di questi tre stati:

| Stato | Significato |
|-------|-------------|
| `pending` | In attesa — l'operazione è ancora in corso |
| `fulfilled` | Completata con successo — il valore è disponibile |
| `rejected` | Fallita — è disponibile un errore |

Si "consuma" con i metodi `.then()` (successo) e `.catch()` (errore):

```js
fetch(url)
  .then(risultato => console.log(risultato)) // eseguito se va a buon fine
  .catch(errore => console.error(errore));   // eseguito in caso di errore
```

---

### Fetch API

`fetch()` è la funzione nativa del browser per fare richieste HTTP. Sostituisce il vecchio `XMLHttpRequest` con una sintassi molto più leggibile.

Restituisce una **Promise**, quindi si combina naturalmente con `.then()`.

**Perché servono due `.then()` in cascata?**

```js
fetch(url)
  .then(response => response.json()) // 1° then: converte la risposta HTTP grezza in JSON
  .then(data => console.log(data));  // 2° then: lavora con i dati effettivi
```

La prima Promise si risolve appena arriva l'intestazione HTTP (prima ancora del corpo). `response.json()` legge il corpo e restituisce a sua volta una Promise — ecco perché è necessario un secondo `.then()`.

---

### Promise.all()

`Promise.all()` riceve un **array di Promise** e ne restituisce una singola che si risolve solo quando **tutte** le Promise interne sono completate.

```js
Promise.all([promise1, promise2, promise3])
  .then(risultati => {
    // risultati è un array con i valori di tutte e tre le promise
    console.log(risultati); // ["email1", "email2", "email3"]
  });
```

**Perché è utile qui?**

Senza `Promise.all()`, dovremmo aspettare la prima email, poi la seconda, poi la terza... in sequenza. Con `Promise.all()`, le 10 richieste viaggiano **in parallelo** e aspettiamo solo che l'ultima termini — rendendo tutto molto più veloce.

> **Attenzione:** se anche solo una Promise viene rifiutata (`rejected`), l'intera `Promise.all()` fallisce immediatamente.
