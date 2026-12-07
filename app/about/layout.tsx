import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Experience, education and languages of Pablo García, senior product designer in València.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
