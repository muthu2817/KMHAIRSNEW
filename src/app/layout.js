import {  Inter } from "next/font/google";
import "./globals.css";
import NavMain from "./components/Navbar";


const Interfont = Inter({
  weight: ['400','500','700'],
  subsets: ['latin'],
  variable: '--font-Inter',
});


export const metadata = {
  title: "KmHairInternational",
  description: "B2B human hair production company",
  icons: {
    icon: "/logo.png"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={Interfont.className}>
        <div className="container">
          <div className="root">
            <NavMain />
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}   
