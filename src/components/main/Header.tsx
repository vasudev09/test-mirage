import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-bold text-foreground hover:text-primary transition-colors"
          >
            Grievance Portal
          </Link>

          {/* Navigation */}
          <nav>
            <ul className="flex gap-6 items-center">
              <li>
                <Link
                  href="/about"
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="bg-primary text-primary-foreground hover:bg-primary-700 px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  Login
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
