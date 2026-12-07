import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yan Guilherme | Estudante de IA e dados",
  description:
    "Portfólio de Yan Guilherme Oliveira da Silva, aluno do Técnico em Inteligência Artificial: consultoria de IA para empresas, o produto Persona, Python, SQL e análise de dados.",
  authors: [{ name: "Yan Guilherme Oliveira da Silva" }],
  openGraph: {
    title: "Yan Guilherme | Estudante de IA e dados",
    description:
      "Mais de 30 horas por semana economizadas com IA, mais de 15 advogados mentorados em 3 meses, duas vezes semifinalista do Empreenda Senac e prata na OMASP.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f6fa",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
