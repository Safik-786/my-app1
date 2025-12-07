import { Inter, Indie_Flower, Comic_Neue } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"] });


const comicNeue = Comic_Neue({
  weight: ['300', '400', '700'], // Light, Regular, Bold
  subsets: ['latin'],
  display: 'swap',
});
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={comicNeue.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}
