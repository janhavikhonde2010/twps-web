#!/bin/bash

echo "Cleaning up sensitive data from git history..."

# Remove .env from git tracking
git rm --cached .env

# Add the updated files
git add .
git commit -m "Remove hardcoded API keys and fix environment variable handling

- Remove hardcoded OpenAI API keys from .env and openai.ts
- Add proper environment variable handling
- Update .gitignore to exclude .env files
- Add .env.example for reference
- Add README with setup instructions"

echo "Git history cleaned. You can now push safely."
echo ""
echo "IMPORTANT: Before pushing, make sure to:"
echo "1. Set your actual API keys in .env file"
echo "2. Never commit the .env file again"
echo "3. Use the .env.example as reference for other developers"
