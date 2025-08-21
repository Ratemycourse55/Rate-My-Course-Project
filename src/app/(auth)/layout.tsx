import { Metadata } from "next";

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
        {children}
      </body>
    </html>
  )
}