# Sentinel-AI 🇮🇳

Sentinel-AI is a next-generation smart fraud detection prototype customized for the Indian context. It simulates a high-end banking security interface using advanced behavioral analytics, geolocation tracking, and dynamic risk assessment to flag suspicious transactions in real-time.

## Features ✨

- **Indian Context Localized**: Built with Indian Rupee (₹) formatting and top Indian metropolitans for accurate regional simulations.
- **Dynamic Risk Engine**: Assesses risk levels based on transaction amount, time, source location, and device fingerprints.
- **Futuristic UI/UX**: Stunning dark-mode glassmorphism interface built with React.
- **Real-Time Heatmap Visualization**: Displays simulated origins of requests over the national grid.
- **Multi-layer Security**: Mocked secondary verification prompts (OTP/PIN) for transactions classified as High/Medium risk.
- **1-Click Demo Profiles**: Includes rapid demo presets to quickly demonstrate Normal, Medium Risk, and Suspicious transactions.

## Tech Stack 🛠️

- **Frontend**: React (v19)
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (CSS Variables for UI tokens)
- **Deployment**: Configured for Vercel

## Screenshots 📸

*(Add screenshots of your application here)*

- `Landing Page`: Showcases the futuristic intro panel.
- `Transaction Input`: The parameters configuration screen with demo presets.
- `Analysis Console`: Displaying the "Scanning" step with voice feedback.
- `Security Dashboard`: Outputting the final blocked/approved status with risk breakdown and heatmap.

## Local Development 🚀

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd smart-fraud-detector
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

## Deployment on Vercel ▲

This React application uses Vite, making it extremely easy to deploy directly to Vercel.

1. Push your code to a GitHub repository.
2. Log into [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel will automatically detect that you're using **Vite**. The default configurations will be:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. In under a minute, your app will be live and accessible on a Vercel-generated URL.

## Author
Developed by Mehaweesh Afsa / Team Bytebeatles for demonstration purposes.
