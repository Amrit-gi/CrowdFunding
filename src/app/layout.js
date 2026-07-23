import "./globals.css";


import NavBar from "../../Components/NavBar";
import Footer from "../../Components/Footer";
import {CrowdFundingProvider} from "../../Context/CrowdFunding";

export const metadata = {
  title: "Crowdfunding App",
  description: "Web3 Crowdfunding",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <CrowdFundingProvider>
        <NavBar />
        {children}
        <Footer />
        </CrowdFundingProvider>
      </body>
    </html>
  );
}