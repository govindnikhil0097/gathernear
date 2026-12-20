# GatherNear backend

This SAM application creates the public sign-up API, one Lambda function, and a DynamoDB table. It intentionally has no endpoint for reading guest contact information.

## Deploy from AWS CloudShell

1. Create a ZIP of this `backend` folder and upload it to AWS CloudShell.
2. Extract the ZIP into a folder and change into that folder.
3. Run `sam build`.
4. Run `sam deploy --guided` and review the proposed CloudFormation changes before approving deployment.
5. Copy the `GatherNearApiUrl` output. It is the API base URL; the frontend adds `/signups`.

The deployment uses AWS SAM to create and manage the AWS resources from `template.yaml`. CloudShell has the AWS CLI and SAM CLI available and uses the signed-in AWS session, so do not create or paste access keys into the project.

## Connect the frontend

In the project root, create `.env.local` with:

```text
VITE_GATHERNEAR_API_URL=https://your-api-id.execute-api.ap-south-1.amazonaws.com/prod
```

Use the exact base URL printed by SAM, without a trailing slash. Restart the Vite development server after changing `.env.local`.

The event cards are fictional. Use fictional guest details in the demo. The Lambda function validates and stores requests but deliberately returns only a request ID and has no route to read sign-ups.
