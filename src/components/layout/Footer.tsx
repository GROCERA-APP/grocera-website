import Image from "next/image";
import Link from "next/link";

const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "For Customers", href: "/wishlist" },
      { label: "Vendors", href: "/vendors" },
      { label: "Riders", href: "/riders" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "Twitter (X)", href: "https://twitter.com" },
      { label: "Facebook", href: "https://facebook.com" },
      { label: "Instagram", href: "https://www.instagram.com/mygrocera/" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Terms of Use", href: "/terms-of-use" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Account Deletion", href: "/account-deletion" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-black text-neutral-400">
      <div className="mx-auto w-full max-w-[1072px] px-4 pt-12 pb-16 sm:pt-14 sm:pb-20">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          {/* Brand + Copyright */}
          <div className="shrink-0">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/grocera_logo.png"
                alt="Grocera home"
                width={363}
                height={120}
                className="h-7 w-auto"
              />
            </Link>
            <p className="mt-3 text-xs font-normal text-neutral-400">
              Copyright &copy; 2026 GROCERA
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-16 lg:gap-24">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="mb-3.5 text-sm font-medium text-white">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs font-normal text-neutral-400 transition-colors hover:text-white"
                        {...(link.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
