import Link from "next/link";

interface HeaderProps {
  activePage?: string;
}

export default function Header({ activePage = "home" }: HeaderProps) {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="relative z-20 py-6 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white"
          >
            {/* Rocket body */}
            <path
              d="M12 2L2 7L12 12L22 7L12 2Z"
              fill="white"
              stroke="white"
              strokeWidth="1"
            />
            {/* Rocket exhaust */}
            <path
              d="M2 17L12 22L22 17M2 12L12 17L22 12"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Blue accent */}
            <path
              d="M12 2L8 4.5L12 7L16 4.5L12 2Z"
              fill="#3b82f6"
            />
            {/* Orange flame */}
            <path
              d="M10 17L12 20L14 17"
              fill="#ff6b35"
            />
          </svg>
          <div className="flex items-center">
            <span className="text-xl font-bold text-white">GetOn</span>
            <span className="text-xl font-bold text-blue-500"> Tec</span>
          </div>
        </Link>

        {/* Navigation - Centered */}
        <nav className="hidden md:flex items-center gap-6 absolute left-1/2 transform -translate-x-1/2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-white hover:text-gray-300 transition-colors relative ${
                activePage.toLowerCase() === link.name.toLowerCase()
                  ? "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-500"
                  : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Get Started Button */}
        <Link
          href="/contact"
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white-500 font-semibold rounded-lg transition-colors"
        >
          Get Started
        </Link>
      </div>
    </header>
  );
}
