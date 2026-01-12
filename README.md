# LinkedIn NovaLink Backend

Backend API for LinkedIn integration using the NovaLink application.

## Features

- LinkedIn OAuth 2.0 authentication
- Post text content to LinkedIn
- Post images to LinkedIn
- Post articles/links to LinkedIn
- Post to business pages/organizations
- Token refresh functionality
- Get user profile information
- Get user organizations
- Validate organization access
- Test connectivity endpoints

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your LinkedIn API credentials
```

3. Run in development mode:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
npm start
```

## API Endpoints

### Health Check
- `GET /api/health` - Check if API is running

### LinkedIn Authentication
- `GET /api/linkedin/auth/url` - Get LinkedIn authorization URL
- `POST /api/linkedin/auth/callback` - Handle OAuth callback
- `POST /api/linkedin/auth/refresh` - Refresh access token
- `GET /api/linkedin/auth/verify` - Verify current access token

### LinkedIn Profile
- `GET /api/linkedin/profile` - Get authenticated user profile
- `GET /api/linkedin/profile/organizations` - Get user's organizations
- `GET /api/linkedin/profile/organizations/{id}/validate` - Validate organization access

### LinkedIn Posts
- `POST /api/linkedin/post/text` - Create a text post
- `POST /api/linkedin/post/image` - Create an image post
- `POST /api/linkedin/post/article` - Share an article/link

### Testing
- `GET /api/linkedin/test/connection` - Test LinkedIn API connection
- `POST /api/linkedin/test/post` - Test post creation (dry run)

## Environment Variables

See `.env.example` for required environment variables.

## Technology Stack

- Node.js
- Express.js
- TypeScript
- Axios
- LinkedIn API v2
