import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Project 5X: High-Velocity YouTube Blueprint",
  description: "Generate scripts, image prompts, and animations for your stickman YouTube channel.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            tailwind.config = {
              theme: {
                extend: {
                  colors: {
                    brand: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a' },
                    accent: { main: '#4f46e5', success: '#059669', warning: '#d97706', danger: '#dc2626' }
                  },
                  fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] }
                }
              }
            }
          `
        }} />
      </head>
      <body className="bg-brand-50 text-brand-700 font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
