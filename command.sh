
# Step 1: Create React application
npx create-react-app propeller-app

# Step 2: Navigate to project
cd propeller-app

# Step 3: Initialize GitHub repository
gh auth login
gh repo create propeller-app --public --source=. --remote=origin

# Step 4: Create and switch to update_logo branch
git switch -c update_logo

# Step 5: Update Propeller logo and website link
# Edit src/App.js

# Step 6: Commit and push changes
git add .
git commit -m "Update Propeller logo and website link"
git push -u origin update_logo

# Step 7: Create pull request
gh pr create --base master --head update_logo --title "Update Propeller logo" --body "Updated Propeller logo and website link."

# Step 8: Merge pull request
gh pr merge update_logo --merge

# Repository URL
# REPO_URL https://github.com/hrishikeshkashid786-arch/propeller-app
