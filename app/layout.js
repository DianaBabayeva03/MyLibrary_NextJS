import { Geist, Geist_Mono, Nunito, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import {AuthProvider} from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ['latin'],
  weight: ['300','400','600','700','800','900'],
});

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800', '900'], 
  subsets: ['latin'],
  variable: '--font-poppins',
});

// const playwrite = Playwrite_NZ_Basic({
//   subsets: ["latin"],
//   weight: ["100","200","300","400"],
//   variable: "--font-playwrite",
// });

export const metadata = {
  title: "Readora | Your Personal Reading Tracker",
  description: "Build your personal library, track your reading progress, and save your favorite book quotes with Readora.",
};


export default function RootLayout({ children }) {
  
  
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${nunito.variable} antialiased`}>
        <AuthProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
