// src/components/layout/PrimusPageShell.tsx
import NavBar from "./NavBar";

export default function PrimusPageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="pq-main pt-6 pb-10">{children}</main>
      <footer className="pq-main pq-footer">
        © {new Date().getFullYear()} Primus Systems LLC · The Solana Quant
        Intelligence Terminal.
      </footer>
    </>
  );
}
