# WhatsApp quote assistant: setup

The assistant replies to anyone who messages the business WhatsApp number. It asks
the quote questions one at a time and saves the answers to the Quote Requests
sheet, the same as the website quote form. The code is in `src/lib/whatsapp/` and
`src/app/api/whatsapp/route.ts`. It stays switched off until the four Vercel
settings in step 5 exist.

Cost: Meta does not charge for replies sent within 24 hours of a customer's
message, and the assistant only ever replies. It runs on the existing Vercel
hosting. Each message saves a small progress file in the site's private Vercel
Blob storage, which counts toward the free plan's monthly storage operations.

## 1. Create the Meta app

1. Go to developers.facebook.com, log in with the Facebook account that manages
   the Joanson Baptiste James business, and open **My Apps** → **Create app**.
2. Choose the use case for **WhatsApp** (connecting with customers), and link it
   to the existing business portfolio.
3. In the app, open **App settings** → **Basic**. Add the privacy policy URL
   `https://www.joansonbjames.com/privacy` and save.

## 2. Connect the phone number

1. In the app, open **WhatsApp** → **API Setup** (or **Getting started**) and add
   a phone number.
2. If Meta offers to connect the number already used in the **WhatsApp Business
   app** ("coexistence"), choose that and follow the QR code steps in the app on
   your phone. You keep chatting from the app as normal, and the assistant
   answers new enquiries.
3. If coexistence isn't offered, stop here and decide whether to use a second
   number for the assistant. A number moved to the platform without coexistence
   can no longer be used in the phone app.
4. On the API Setup page, copy the **Phone number ID** (a long number, not the
   phone number itself).

## 3. Create a permanent access token

1. Go to business.facebook.com → **Settings** → **Users** → **System users**.
2. Add a system user with the **Admin** role.
3. **Assign assets**: give it full control of the app and of the WhatsApp
   account.
4. **Generate new token**: pick the app, set expiry to **Never**, and tick
   `whatsapp_business_messaging` and `whatsapp_business_management`.
5. Copy the token. It is shown once.

## 4. Copy the app secret

In the app, **App settings** → **Basic** → **App secret** → **Show**. Copy it.

## 5. Add the settings in Vercel

Vercel → the joansonbjames project → **Settings** → **Environment Variables**.
Add these for **Production**:

| Name | Value |
| --- | --- |
| `WHATSAPP_ACCESS_TOKEN` | The token from step 3 |
| `WHATSAPP_APP_SECRET` | The app secret from step 4 |
| `WHATSAPP_PHONE_NUMBER_ID` | The phone number ID from step 2 |
| `WHATSAPP_VERIFY_TOKEN` | Any long phrase you make up, for example four random words |

Then **Deployments** → latest → **Redeploy**.

## 6. Connect the webhook

1. Back in the Meta app, open **WhatsApp** → **Configuration** → **Webhook** →
   **Edit**.
2. Callback URL: `https://www.joansonbjames.com/api/whatsapp`
3. Verify token: the same phrase you used for `WHATSAPP_VERIFY_TOKEN`.
4. **Verify and save**, then under **Webhook fields** subscribe to **messages**.

## 7. Go live and test

1. Switch the app from **Development** to **Live** at the top of the app
   dashboard. In Development mode only listed test numbers get replies.
2. From a different phone, send "Hi" to the business number. You should get
   "Hi, thanks for messaging Joanson Baptiste James. Where are you with
   insurance right now?" with two buttons.
3. Finish one request and check that it appears in the Quote Requests sheet,
   with WhatsApp as the source page.

## How it behaves

- First message (or a first message after a week of silence): a one-line hello
  and straight into the first question.
- Typing `agent`: the assistant goes quiet so you can reply yourself.
- After a request is sent, the assistant stays quiet for that person for 30
  days unless they send the word `quote`.
- Typing `restart` starts the questions again.
- Answers are cleared from the progress file once they are saved to the sheet.
