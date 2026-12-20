# Project Reflection

## Challenges and solutions

- Connecting a browser form to n8n requires the exact same field names on both sides. The frontend and workflow now share `studentName`, `email`, `courseName`, `rating`, and `feedbackMessage`.
- Vite only reads environment files from the project root. The local `.env` was under `src`, so it was moved intact beside `package.json` and checked with a production build.
- A webhook must distinguish invalid input from a completed integration run. The workflow validates first, returns HTTP 400 for invalid submissions, and returns success only after Sheets and email complete.
- Google and email credentials are account-specific. They are intentionally configured in n8n Credentials rather than stored in source files or invented for this assignment.

## What I learned

React components let a page be divided into reusable parts. FormData reads named HTML inputs, and Fetch sends those values as JSON. An environment variable keeps the webhook URL out of the frontend source. In n8n, a Webhook starts a workflow, condition nodes route data, and app nodes connect to services. A workflow response can communicate success or failure back to the form.

## Verification completed

After configuring the workflow and connecting the Google Sheets and Gmail credentials, I tested the form and confirmed that submissions were processed successfully. The workflow recorded feedback in the spreadsheet and sent the thank-you email. I also checked the rating categories and form validation.
