import Link from "next/link";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 border-b border-gray-200">
      <Link href="/">Home</Link>
      <nav>
        <ul className="flex gap-4">
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
          <li>
            <Link href="/dashboard">Dashboard</Link>
          </li>
        </ul>
      </nav>
      <Link href="/login">Login</Link>
    </header>
  );
}
