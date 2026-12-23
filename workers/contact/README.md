# Contact form

[kelvin.st/contact](https://kelvin.st/contact) sends its message to `kelvin.st/api/contact`. The small Cloudflare Worker in [worker.js](worker.js) answers there and mails the message to my own inbox. The rest of the site stays static.

## Put it live in the Cloudflare dashboard

1. **Inbox**: under Email Routing > Destination addresses, the inbox has to be **Verified**. Mail can only go to an address on that list.
2. **Worker**: under Workers & Pages, create a Worker called `kelvin-st-contact`. Choose **Edit code**, replace everything with [worker.js](worker.js) and deploy.
3. **Settings of the Worker**:
   - Bindings: add **Send email** with the name `EMAIL`.
   - Variables and Secrets: add a **Secret** `CONTACT_TO` with the inbox address. A secret, because this repository is public.
   - Domains & Routes: add the **Route** `kelvin.st/api/contact`, and turn off `workers.dev` and the preview URLs.
4. **Limit**: under Security rules of the domain, add a rate limiting rule. URI path equals `/api/contact`, more than 3 requests in 10 seconds from one IP address: block.
5. **Gmail**: add a filter for `from:hello@kelvin.st` with **Never send it to Spam**, and send yourself a message with the form.

After a change in `worker.js`, paste it again (step 2). Changing `src/data/contact.ts` means changing `worker.js` too; `npm test` checks that they match.

## How it stays safe

- The recipient is fixed in Cloudflare, so the form cannot be used to mail anyone else.
- Nobody has to solve a puzzle. Bots are stopped by a hidden field, by sending too fast, by coming from another site, and by the limit of step 4.
- What a visitor types is only ever shown as text: code in it does nothing, links show their real address, and the mail loads no images or anything else. Line breaks are taken out of names and addresses.
- Names, addresses and messages are not logged, only the code of a failed send.
- "Sent" is only shown once Cloudflare accepted the mail. Otherwise the text stays in the form, with a link to send it by mail.
