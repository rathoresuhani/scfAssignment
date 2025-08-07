#!/bin/bash

# Set your GitHub repo URL here
REPO_URL="https://github.com/your-username/your-repo-name.git"
BRANCH="main"

echo "Initializing Git..."
git init

echo "Adding remote origin..."
git remote add origin https://github.com/rathoresuhani/scfAssignment.git

echo "Adding files..."
git add .

echo "Committing changes..."
git commit -m "Initial commit"

echo "Pushing to GitHub..."
git push -u origin $BRANCH

echo "Done!"