# WhatsApp assistant: setup

When someone messages the business WhatsApp number (often after tapping the
Facebook page or an ad), the assistant asks a few questions one at a time and
saves the answers to the **WhatsApp Leads** tab of the Joanson Leads sheet. The
code is in `src/lib/whatsapp/` and `src/app/api/whatsapp/route.ts`. It stays
switched off until the four Vercel settings in step 5 exist.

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
   your phone. You keep chatting from the app as normal.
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

## 6. Update the Google Sheet script

The sheet's Apps Script needs the WhatsApp Leads addition. Until it is updated,
WhatsApp answers are not saved to the sheet (they are still in the WhatsApp
chat), and nothing is written to the wrong tab.

1. Open the Joanson Leads spreadsheet → **Extensions** → **Apps Script**.
2. Replace the script with the current `docs/booking-sheet.gs` from the website
   repository, and save.
3. **Deploy** → **Manage deployments** → the existing web app → **Edit** (pencil)
   → **Version**: **New version** → **Deploy**. Keep the same deployment so its
   URL doesn't change.

The **WhatsApp Leads** tab is created automatically, with its column headings,
the first time a lead arrives.

## 7. Connect the webhook

1. Back in the Meta app, open **WhatsApp** → **Configuration** → **Webhook** →
   **Edit**.
2. Callback URL: `https://www.joansonbjames.com/api/whatsapp`
3. Verify token: the same phrase you used for `WHATSAPP_VERIFY_TOKEN`.
4. **Verify and save**. Under **Webhook fields**, subscribe to **messages**. If
   **smb_message_echoes** is listed (it is with coexistence), subscribe to it as
   well: it lets the assistant step back when you reply from your phone.

## 8. Go live and test

1. Switch the app from **Development** to **Live** at the top of the app
   dashboard. In Development mode only listed test numbers get replies.
2. From a different phone, send "Hi" to the business number. You should get
   "Hi, thanks for messaging Joanson Baptiste James. What is your full name?"
3. Answer the questions and check that a row appears in the WhatsApp Leads tab.

## How it behaves

- Questions, in order: full name, date of birth, employment type, occupation,
  and what they would like help with.
- If the employment answer is No or Student, it also asks for the person who
  would pay: name, date of birth (must be 18 or older), employment, occupation
  and phone.
- If someone came from a Facebook or Instagram ad or post, the lead records
  which one.
- When you reply to someone yourself from the WhatsApp Business app, the
  assistant stops asking that person questions.
- Typing `agent` also makes it go quiet; typing `restart` starts the questions
  again.
- After the questions are answered, or after you've taken over, it stays quiet
  with that person for 30 days. A conversation left half finished for a week
  starts again from the first question.
- Answers are removed from the progress file once the questions are finished.
