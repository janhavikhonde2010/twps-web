# The Wise Parrot - AI-Powered Business Automation Platform

## Setup Instructions

### Environment Variables Setup

1. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and replace the placeholder values with your actual credentials:

   ```env
   # OpenAI API Configuration
   OPENAI_API_KEY=your_actual_openai_api_key_here

   # MongoDB Atlas Configuration
   MONGODB_URI=your_actual_mongodb_connection_string_here
   MONGODB_DB_NAME=wiseparrot

   # JWT Configuration
   JWT_SECRET=your_actual_jwt_secret_here
   JWT_EXPIRES_IN=7d

   # Session Configuration
   SESSION_SECRET=your_actual_session_secret_here
   ```

### For Vite/Client Environment Variables

For the client-side application, you'll also need to set the OpenAI API key as a Vite environment variable:

Add to your `.env` file:

```env
VITE_OPENAI_API_KEY=your_actual_openai_api_key_here
```

### Installation & Running

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

### Important Security Notes

- Never commit `.env` files to version control
- Use different API keys for development and production
- Regularly rotate your API keys
- The `.env` file is already added to `.gitignore` to prevent accidental commits

### Deployment

When deploying to production platforms:

- Set environment variables in your hosting platform's dashboard
- Use secure methods to manage secrets
- Never expose API keys in client-side code
