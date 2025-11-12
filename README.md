# Earl - Personal Message and Picture Storage

A beautiful, animated website to store your personal messages and pictures securely.

## Features

- Password-protected access
- Store text messages
- Upload and store images
- Smooth animations
- Responsive design
- Local storage (data stays on your device)

## How to Use

1. Open `index.html` in your web browser
2. Enter the password: `earl123` (you can change this in `script.js`)
3. Add messages and upload pictures
4. Your data is stored locally in your browser

## Hosting

This is a static website that can be hosted on any web server or static hosting service:

- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting
- Any web server

### GitHub Pages Setup

1. Create a new repository on GitHub (e.g., `earl-website`)
2. In the terminal, add the remote origin:
   ```
   git remote add origin https://github.com/yourusername/earl-website.git
   ```
3. Push the code:
   ```
   git push -u origin master
   ```
4. Go to your repository settings on GitHub
5. Scroll down to "Pages" section
6. Under "Source", select "Deploy from a branch"
7. Select "master" branch and "/ (root)" folder
8. Click "Save"
9. Your site will be available at `https://yourusername.github.io/earl-website/`

Simply upload all files in this directory to your hosting provider.

## Security Note

Data is stored in browser localStorage, which is not encrypted. For better security, consider using a backend with proper encryption.

## Customization

- Change the password in `script.js`
- Modify styles in `styles.css`
- Add more features as needed
