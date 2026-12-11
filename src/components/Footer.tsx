import Link from "next/link";
import { MapPin, MessageCircle, ArrowUpRight, Mail } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { footerLegalLinks, primaryNavigation } from "@/data/navigation";
import { roomsData } from "@/data/rooms";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/lib/booking-utils";

export function Footer() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}! I would like to enquire about stays in Munnar.`
  );

  return (
    <footer
      id="contact"
      className="scroll-mt-24 bg-forest text-ivory border-t border-gold/20"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand & Tagline */}
          <div className="lg:col-span-4 space-y-6">
            <BrandLogo variant="light" showDescriptor />
            <p className="font-serif text-2xl text-ivory/95 leading-snug">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="text-sm leading-relaxed text-ivory/75 max-w-sm">
              A traveller-first Munnar room-stay discovery and direct WhatsApp
              booking enquiry platform—bridging thoughtful budget rooms and
              elevated mountain retreats.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border border-ivory/20 px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] text-ivory/85 transition-colors hover:border-gold hover:text-gold"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/booking"
                  className="font-medium text-gold transition-colors hover:text-ivory"
                >
                  Start Booking Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Accommodation Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Accommodation
            </h3>
            <div className="space-y-4 text-sm">
              <div>
                <Link
                  href="/#premium-collection"
                  className="font-medium text-ivory hover:text-gold transition-colors"
                >
                  Premium Collection
                </Link>
                <ul className="mt-1.5 space-y-1 text-ivory/70">
                  {roomsData
                    .filter((r) => r.category === "premium")
                    .map((room) => (
                      <li key={room.id}>
                        <Link
                          href={`/rooms/${room.slug}`}
                          className="hover:text-ivory transition-colors"
                        >
                          {room.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
              <div>
                <Link
                  href="/#comfort-collection"
                  className="font-medium text-ivory hover:text-gold transition-colors"
                >
                  Comfort Collection
                </Link>
                <ul className="mt-1.5 space-y-1 text-ivory/70">
                  {roomsData
                    .filter((r) => r.category === "comfort")
                    .map((room) => (
                      <li key={room.id}>
                        <Link
                          href={`/rooms/${room.slug}`}
                          className="hover:text-ivory transition-colors"
                        >
                          {room.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Location & Direct WhatsApp */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Location &amp; Enquiries
            </h3>
            <div className="space-y-3.5 text-sm text-ivory/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="font-medium text-ivory">
                    {siteConfig.shortLocation}
                  </p>
                  <p className="mt-1 text-xs text-ivory/65 leading-relaxed">
                    {siteConfig.addressLine}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="hover:text-gold transition-colors"
                >
                  {siteConfig.contactEmail}
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-ivory"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <p className="mt-2 text-[11px] text-sage">
                  WhatsApp: {siteConfig.whatsappDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Representative Demo Notice & Legal Bar */}
        <div className="mt-14 border-t border-ivory/15 pt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs text-ivory/65 leading-relaxed">
              {siteConfig.disclaimers.imageryNotice}
            </p>
            <p className="text-xs text-sage">
              © {new Date().getFullYear()} {siteConfig.brandName}. Client
              Demonstration Platform — {siteConfig.shortLocation}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-ivory/75">
            {footerLegalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
