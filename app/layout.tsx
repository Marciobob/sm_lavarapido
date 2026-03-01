import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SM Lava Rápido - Estética Automotiva no Grajaú",
  description: "SM Lava Rápido oferece serviços de estética automotiva profissional no Grajaú. Cuidamos do seu veículo com produtos de alta qualidade e acabamento impecável. Agende seu serviço pelo WhatsApp e deixe seu carro brilhando!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
      >
        {children}
      </body>
    </html>
  );
}
