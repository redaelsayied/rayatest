import "./globals.css";

export const metadata = {
  title: "Raya Safety — Fire Systems Architecture",
  description:
    "Enterprise fire safety systems platform for risk identification, prevention, and response engineering."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
