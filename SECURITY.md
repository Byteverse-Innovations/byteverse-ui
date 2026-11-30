# Security Configuration

## Environment Variables

This application uses environment variables for configuration. **Never commit production secrets to the repository.**

### Local Development

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Fill in the actual values in `.env.local`

3. `.env.local` is git-ignored and will not be committed

### Production Deployment

Production environment variables must be injected at build time through CI/CD:

- **GitHub Actions**: Use GitHub Secrets
- **AWS**: Use AWS Secrets Manager with secret name `byteverse-ui/appsync-config`
- **Other CI/CD**: Inject as build-time environment variables

Required production variables:
- `VITE_APPSYNC_API_KEY`
- `VITE_COGNITO_USER_POOL_ID`
- `VITE_COGNITO_USER_POOL_WEB_CLIENT_ID`
- `VITE_COGNITO_IDENTITY_POOL_ID`
- `VITE_APPSYNC_ENDPOINT`
- `VITE_AWS_REGION`

## Important Security Note

⚠️ **The production AppSync API key was previously committed to this repository and must be rotated.**

The previously committed key was exposed in git history and should be:
1. Revoked/rotated in AWS AppSync immediately
2. The new key should be stored only in secure secret management (AWS Secrets Manager secret `byteverse-ui/appsync-config`)
3. Never committed to the repository again

**All exposed credentials** (AppSync API key, Cognito User Pool ID, Client ID, Identity Pool ID) should be considered compromised and rotated.

## Git Configuration

The `.gitignore` file is configured to exclude all `.env*` files except `.env.example`:

```gitignore
.env*
!.env.example
```

This ensures that no environment files with secrets can be accidentally committed.
