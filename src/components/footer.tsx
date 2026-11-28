import Link from "next/link";

// Secondary pages live here, not in the navbar. Books and Quotes: issue #28.
const links = [{ name: "Uses", href: "/uses" }];

export default function Footer() {
  return (
    <footer className="mt-16 py-8 text-sm">
      <nav className="flex gap-4">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.name}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
