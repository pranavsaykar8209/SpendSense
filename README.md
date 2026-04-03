# SpendSense

A modern, fast, and intelligent React application to help you seamlessly log and categorize your daily expenses from raw text. Built with React, Tailwind CSS, and powered by the **Google Gemini API**.

<div align="center">
  <img src="screenshots/Screenshot 2026-04-04 at 12.13.50 AM.png" alt="SpendSense Screenshot" width="800" />
</div>

## ✨ Features

- **Smart Amount Extraction**: Instantly pulls numbers from unstructured text. Robustly supports commas, decimals, and various currency symbols (`₹`, `$`, `€`, `£`, `Rs.`).
- **AI-Powered Categorization**: Utilizes **Gemini 2.5 Flash** to analyze your expense description and automatically label it as *Food*, *Travel*, *Bills*, *Shopping*, *Entertainment*, or *Other*.
- **Premium User Interface**: Features dynamic micro-animations, glassmorphism, responsive inputs, and vibrant category tags built with Tailwind CSS.
- **Fast and Lightweight**: Built entirely on the client-side for rapid testing and performance.

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository** (if applicable) or navigate into the project directory:
   ```bash
   cd SpendSense
   ```

2. **Install all dependencies**:
   ```bash
   npm install
   ```

3. **Set up the Environment Variables**:
   Create a `.env` file in the root of the project and add your Google Gemini API Key:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
   > Keep your API key secure and do not commit the `.env` file to public repositories.

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to the URL provided in the terminal (usually `http://localhost:5173/`).

## 💡 How It Works

Simply type a transaction in plain English into the input field:
- *"pizza and burger 5,400"*
- *"spent ₹1,250 on food"*
- *"movie 300.50"*

The application cleanly extracts the numeric **Amount**, uses AI to classify the remaining **Description**, and presents the results in a beautiful, highly readable UI card.

## 🛠️ Built With

- **[React](https://reactjs.org/)** - For the dynamic UI and component states
- **[Tailwind CSS](https://tailwindcss.com/)** - For comprehensive and responsive utility-first styling
- **[Google Generative AI](https://ai.google.dev/)** - For automated categorizing via LLMs
- **[Lucide React](https://lucide.dev/)** - For slick, customizable SVG icons
