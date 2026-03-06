# sonar.ai

Sonar AI is a Next.js-based telephony dashboard and customer-calling platform that integrates with Twilio (Programmable Voice) to initiate, monitor, and record calls. The project provides UI for operators and admin, batch call scheduling, call-history, and recording management. It uses MongoDB for persistence and Cloudinary (optional) for storing recording media.

First, run the development server: 

## Architecture (high-level)

Users (Browser) -> Next.js Frontend & API -> Twilio (REST API) -> Twilio Webhooks -> Next.js Webhook handlers -> MongoDB -> Optional Worker reads BatchCallJob -> Cloudinary (recordings)

See `docs/architecture` (if present) or use the provided architecture and sequence diagram prompts in the repo tasks to generate visual diagrams.

## Call lifecycle (simplified)
1. UI or Batch Worker requests a call via `POST /api/calls` or invokes Twilio directly
2. API creates a `Call` document (status updated as events arrive)
3. API/Worker calls Twilio REST API to create the outgoing call (statusCallback points to `/api/webhook`)
4. Twilio emits webhook callbacks for call events (initiated, ringing, answered, completed) to `POST /api/webhook` (and `POST /api/webhook/incoming` for incoming calls)
5. Webhook handler updates `Call` and `CallRecord` documents in MongoDB; may upload recording media to Cloudinary

## Important files and mappings
- UI entry points: `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/page-new.tsx`
- Dashboard components: `src/components/dashboard/*`
- API routes:
  - `src/app/api/calls` — create/manage calls
  - `src/app/api/webhook` — webhook handlers for Twilio events
  - `src/app/api/batch-calls` — schedule/manage batch call jobs
- Models:
  - `src/models/Call.ts`
  - `src/models/CallRecord.ts`
  - `src/models/BatchCallJob.ts`
  - `src/models/Customer.ts` and `src/models/User.ts`
- Helpers:
  - `src/lib/mongodb.ts` — MongoDB connection
  - `src/lib/cloudinary.ts` — Cloudinary integration
  - `src/lib/auth.ts` — authentication (NextAuth)

## Environment variables
At minimum, configure the following environment variables (e.g., in `.env.local` for local dev):

- `MONGODB_URI` — MongoDB connection string
- `NEXTAUTH_SECRET` — NextAuth secret
- `TWILIO_ACCOUNT_SID` — Twilio account SID (used by workers/api when calling Twilio REST API)
- `TWILIO_AUTH_TOKEN` — Twilio auth token (used to sign/validate webhook requests and for REST API)
- `TWILIO_PHONE_NUMBER` — Twilio number used to place calls

- `TWILIO_FORWARD_NUMBER` — Phone number to forward incoming calls to (used by webhook/incoming route)
- `CLOUDINARY_URL` — Cloudinary connection URL (optional)

## Local development and testing
1. Install dependencies (this project uses pnpm in the repo; fallback to npm if necessary):


```powershell
pnpm install
# or
npm install
```

2. Add a `.env.local` file with the env vars from above.

3. Start the dev server:

```powershell
pnpm dev
# or
npm run dev
```

4. Expose local server for Twilio webhooks using ngrok:

```powershell
.\ngrok.exe http 3000
# Configure Twilio webhook URL to https://<ngrok-id>.ngrok.io/api/webhook/incoming
```

5. Test incoming call handling by calling your Twilio number. The `/api/webhook/incoming` route returns TwiML that forwards the call to `TWILIO_FORWARD_NUMBER`.

## Recommended production deployment
- Host the Next.js app and its API routes on Vercel or similar (serverless). For long-running or high-throughput background workers use a separate container service (ECS/Fargate, DigitalOcean App, or a VM) and a queue (Redis) for job coordination.
- Use managed MongoDB (Atlas) and Cloudinary (or S3 with lifecycle rules) for recordings.
- Secure Twilio webhooks by validating signatures (use `twilio` SDK or manual header validation).

## Security and privacy notes
- Validate Twilio webhook signatures to prevent spoofed requests.
- Don't store plain PII or credentials in logs.
- Use HTTPS for all endpoints exposed to Twilio or clients.
- Apply retention policies for recordings and personal data per regulatory needs.

## Next steps and recommendations
- Add a worker implementation to process `BatchCallJob` documents if you expect large batch volumes.
- Add a Redis/RabbitMQ queue for high throughput and retries.
- Add tests for API routes and webhook handlers (unit + integration with a test Twilio sandbox).


