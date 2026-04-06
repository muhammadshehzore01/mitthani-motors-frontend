import "./globals.css";
import Layout from "@/src/components/layout/Layout";
import { Poppins, Orbitron, Rajdhani } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const orbitron = Orbitron({ subsets: ["latin"], weight: ["600", "700", "800"] });
const rajdhani = Rajdhani({ subsets: ["latin"], weight: ["500", "600", "700"] });

export const metadata = {
  title: "Your Brand",
  description: "Premium Car Accessories & Detailing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.className} bg-gradient-hero text-neutral-100`}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
