# Student Feedback Automation System

A React + Vite feedback form that sends five matching fields to an n8n Webhook. The n8n workflow validates the submission, classifies its rating, appends it to Google Sheets, and sends a thank-you email.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- An n8n instance (Cloud or self-hosted)
- A Google account with access to the target spreadsheet
- A Google account authorized for the Gmail node, or another email provider configured in n8n

## Run the frontend

Clone the repository and open a terminal in the project folder. Install the dependencies:

```bash
npm install
```

Create a `.env` file in the project root and set `VITE_N8N_WEBHOOK_URL` to the Test URL or Production URL shown by your n8n Webhook node:

```dotenv
VITE_N8N_WEBHOOK_URL=https://your-n8n-instance/webhook/your-webhook-id
```

Start the frontend:

```bash
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173/`. Vite reads `.env` from the project root when the dev server starts, so restart `npm run dev` after changing the webhook URL. `.env` is ignored by Git; do not commit it or any credentials.

Values beginning with `VITE_` are included in browser code, so the webhook URL is not a secret. Never put Google/email credentials or private keys in `.env` or any `VITE_` variable. The public webhook can be called outside this form; for production, consider rate limiting, spam protection, or a CAPTCHA-backed server-side check.

## Import and configure n8n

1. In n8n, create a workflow and choose **Import from File**. Select `n8n/student-feedback-workflow.json`.
2. Open **Append Feedback to Google Sheets**. Create a spreadsheet, create a tab named `Feedback`, and add these headers in row 1 in this exact order: `Submitted At`, `Student Name`, `Email`, `Course Name`, `Rating`, `Rating Category`, `Feedback Message`.
3. In that node, replace `REPLACE_WITH_GOOGLE_SPREADSHEET_ID` with the ID from the spreadsheet URL, select your Google Sheets credential, and confirm the sheet tab is `Feedback`.
4. Open **Send Thank-you Email** and select your Gmail credential. The message is sent to the submitted `email` address after the sheet row is appended.
5. In **Feedback Webhook**, keep the method as POST and the response mode as **Using Respond to Webhook Node**. Its allowed origin is set to `http://localhost:5173` for local development.
6. To deploy the frontend on a different origin, update **Allowed Origins** on the Webhook and the `Access-Control-Allow-Origin` response header on all three Respond nodes to that exact origin.
7. Save the workflow. For testing, choose **Listen for Test Event** and copy the displayed Test URL into the root `.env`. For normal use, publish/activate the workflow and copy its Production URL into `.env` instead. Restart Vite after changing it.

### Google Sheets credentials

In the Google Sheets node, use the credential selector to create/select a Google Sheets OAuth2 credential and authorize the Google account that owns or can edit the spreadsheet. If using a self-hosted n8n instance, follow its Google OAuth setup instructions; do not paste a client secret or refresh token into this project. The imported workflow deliberately contains no credentials.

### Gmail credentials

In the Gmail node, create/select a Gmail OAuth2 credential and authorize the sender account. If using another mail provider, replace the Gmail node with an n8n email node configured with your provider. Keep all passwords and tokens inside n8n Credentials.

## Workflow nodes

| Node                             | Purpose                                                                                                          |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Feedback Webhook                 | Receives POST JSON at the `student-feedback` path and allows the local frontend origin.                          |
| Validate and Classify            | Trims and checks the five inputs, validates email and rating, adds a timestamp, and assigns the rating category. |
| Required fields valid?           | Routes valid data onward and invalid data to an HTTP 400 response.                                               |
| Reject Invalid Feedback          | Returns `{ "success": false, "message": "..." }` for invalid input.                                              |
| Rating 1 or 2?                   | Conditional branch for Needs Improvement (1-2); 3-5 are Positive Feedback.                                       |
| Prepare Sheet Row                | Creates values matching the spreadsheet headers.                                                                 |
| Append Feedback to Google Sheets | Appends the feedback row. Configure the spreadsheet and credential after import.                                 |
| Send Thank-you Email             | Sends a plain-text acknowledgement after the row is saved. Configure the sender credential after import.         |
| Respond Success                  | Returns HTTP 200 and `{ "success": true, "message": "..." }` only after both integrations succeed.               |
| Respond Processing Error         | Returns a generic HTTP 500 for Sheets or email errors without exposing internal details.                         |

## Data contract

The frontend and workflow use the same JSON property names:

```json
{
  "studentName": "Alex Morgan",
  "email": "alex@example.com",
  "courseName": "Introduction to Biology",
  "rating": 5,
  "feedbackMessage": "The lab examples made the topic clear."
}
```

Ratings 1 and 2 are categorized as `Needs Improvement`; ratings 3, 4, and 5 are categorized as `Positive Feedback`.

## Test checklist

- Submit valid data with rating 5. Expect a Positive Feedback sheet row and a thank-you email.
- Submit valid data with rating 2. Expect a Needs Improvement sheet row and a thank-you email.
- Submit with a required field blank. The browser should block submission; a direct invalid webhook request should get HTTP 400.
- Enter a malformed email. The browser's email validation should block submission; a direct invalid webhook request should get HTTP 400.
- Temporarily use an invalid webhook URL. Expect an inline error, no success state, and the form values retained.
- With credentials connected, confirm the row appears under the expected headers and the email arrives.
- Confirm repeated clicks while the request is pending are disabled.

The repository checks are:

```powershell
npm run lint
npm run build
```

Live Google Sheets/email tests require your credentials and an active/test-listening n8n workflow. Do not use a production recipient for repeated tests; use an address you control.

## Loom recording and reflection

See [docs/loom-checklist.md](docs/loom-checklist.md) for a recording sequence and [docs/reflection.md](docs/reflection.md) for the assignment reflection.

## Screenshot

After importing and configuring the workflow, open it in n8n, fit the full canvas to the screen, and save a screenshot as `n8n/student-feedback-workflow.png`. The export is provided here, but an actual n8n editor screenshot cannot be captured until it is imported into your authenticated n8n account.
