# GatherNear

GatherNear is a student hackathon demo exploring how local community groups could help people find company during the Christmas season. The sample events and host groups in this project are fictional; this is not a live event service.

## The problem

Some people spend Christmas alone because they do not have nearby family or social connections. Local groups may want to welcome them but need a simple way to share gatherings and coordinate interest.

## What the demo does

- Shows fictional gatherings with date, time, general area, host information, and available places.
- Lets visitors search by area and filter the sample gatherings.
- Opens an event detail view with a request form and an 18+ confirmation.
- Saves requests in the browser for local preview, or sends them to the AWS Lambda Function URL when configured.
- Shows a clear confirmation that no real host will contact demo sign-ups.

The host dashboard, host sign-in, organization verification, and host-side review of requests are not implemented. The Lambda endpoint intentionally has no read operation, so private contact details cannot be viewed through this demo. Do not enter real personal information.

## Run the website locally

Requirements: Node.js and npm.

1. Open this project folder in VS Code.
2. Open **Terminal → New Terminal**.
3. Run:

   ```powershell
   npm install
   npm run dev
   ```

4. Open the local address Vite prints, usually `http://localhost:5173`.

With no API URL configured, requests are saved only in that browser's local storage. Clear the browser's site data to remove those demo requests.

## AWS architecture

The current console setup uses:

1. **AWS Lambda (Node.js 24)** — validates and receives a `POST` request through a Lambda Function URL.
2. **Amazon DynamoDB** — stores requests in the `requests` table.

The Lambda execution role has a table-scoped `dynamodb:PutItem` permission. The function has no read operation. The Function URL is public (`Auth type: NONE`), and CORS is restricted to `http://localhost:5173` for local preview. Use fictional contact details only. The frontend uses `VITE_GATHERNEAR_API_URL` to connect to the Function URL. The older `backend/template.yaml` SAM template is an alternative setup and has not been deployed.

### Connect a deployed API

The current `.env.local` file contains the Lambda Function URL. If you create a new Function URL, update the setting in `.env.local`:

```text
VITE_GATHERNEAR_API_URL=https://your-function-id.lambda-url.ap-south-1.on.aws/
```

Replace the example with the exact URL shown in Lambda, then restart the Vite server. Do not commit `.env.local` or AWS credentials.

The backend deployment instructions are in [`backend/README.md`](backend/README.md). The CloudShell environment is currently pending AWS verification, so deployment is not complete yet.

## Privacy and safety limits

- Use only fictional details in the demo.
- Sample locations are general areas; there are no real event addresses.
- Sign-up requests contain contact information. The Lambda function writes them to DynamoDB, but this demo has no host login or review screen. Use fictional details only.
- DynamoDB TTL deletion is asynchronous; the 30-day setting does not guarantee immediate deletion at the exact time.
- This prototype does not verify community organizations, confirm event safety, or arrange real attendance.

## Project status

| Part | Status |
| --- | --- |
| Responsive event browsing and sample content | Implemented |
| Search, filters, event details, and demo sign-up | Implemented |
| Browser-only local preview | Implemented |
| AWS Lambda Function URL and DynamoDB table | Created; website connection configured locally |
| Amplify hosting | Not deployed |
| Cognito host sign-in and host dashboard | Not implemented |
| Real host verification and real gatherings | Not implemented |

## Built with

- HTML, CSS, and JavaScript using Vite
- Lucide icons
- AWS SAM, API Gateway, Lambda, and DynamoDB for the planned backend

For a hackathon submission, describe which coding tools assisted development and make sure you can explain the code and each AWS service used.
