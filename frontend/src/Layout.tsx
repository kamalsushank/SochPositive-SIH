import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <nav className="bg-gray-800 text-white p-4">Navbar</nav>
      <main className="flex-1 p-6">{children}</main>
      <footer className="bg-gray-200 text-center p-4">Footer</footer>
    </div>
  );
}
