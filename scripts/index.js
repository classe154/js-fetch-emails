// @ts-check
'use strict';

/**
 * Endpoint dell'API: ogni chiamata restituisce un'email casuale diversa.
 * @type {string}
 * @constant
*/
const API_URL = 'https://flynn.boolean.careers/exercises/api/random/mail';

/** @type {Promise<string>[]} */
const promiseEmails = [];

// L'API restituisce UNA sola email per chiamata, quindi lanciamo 10 richieste
// in parallelo — una per ogni email che vogliamo mostrare.
for (let i = 0; i < 10; i++) {
    const promise = fetch(API_URL)
        // Primo .then(): fetch() restituisce una Response HTTP grezza.
        // response.json() la converte in un oggetto JavaScript (restituisce a sua volta una Promise).
        .then((response) => {
            return response.json();
        })
        // Secondo .then(): l'oggetto JSON ha questa forma: { response: "mario@example.com" }
        // Estraiamo quindi il campo `response` per ottenere la stringa email.
        .then((response) => {
            const email = response.response;
            return email;

        })
        .catch((error) => {
            console.error(error);
        })
    promiseEmails.push(promise);
}

const emailsEl = document.querySelector('.emails');

// Promise.all() riceve un array di Promise e ne restituisce una sola che si risolve
// quando TUTTE le Promise interne sono completate. Così aspettiamo tutte e 10 le email
// prima di aggiornare il DOM, evitando aggiornamenti parziali.
Promise.all(promiseEmails)
    .then(emails => {
        let emailHtml = '';
        for (let i = 0; i < emails.length; i++) {
            console.log(`- ${i} ${emails[i]}`); // debug: da rimuovere in produzione
            emailHtml += `
                <div class="col">
                    <p>
                        ${emails[i]}
                    </p>
                </div>
            `;
        }

        if (emailsEl !== null) {
            emailsEl.innerHTML = emailHtml;
        }
    })
