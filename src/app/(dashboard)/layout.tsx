import Footer from "@/components/server/Footer";
import Header from "@/components/client/Header"
import { Metadata } from "next";
import './globals.css';

export const metadata: Metadata = {
      title: 'Rate My Course - Find the Best Courses & Make Informed Decisions',
      description: 'A description of my awesome app.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}