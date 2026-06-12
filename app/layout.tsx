import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SZ4 Growth Marketing | Marketing, Vendas, CRM, Automações e Tecnologia",
  description:
    "A SZ4 Growth Marketing estrutura marketing, vendas, CRM, automações e tecnologia para criar operações escaláveis, mensuráveis e lucrativas.",
  openGraph: {
    title: "SZ4 Growth Marketing",
    description:
      "Crescimento previsível com método, dados e sistemas bem construídos.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
