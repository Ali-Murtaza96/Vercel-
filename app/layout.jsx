import "./globals.css";

export const metadata = {
  title: "Ali Murtaza — Editorial Leadership & Gaming Media",
  description: "Portfolio of Ali Murtaza, Head of IGN Pakistan. Editorial leadership, gaming journalism, and digital media strategy."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
