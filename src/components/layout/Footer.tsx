"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { GraduationCap, MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube, Linkedin } from "lucide-react"
import { api } from "@/lib/api"
import type { WebsiteSettings } from "@/types"

export function Footer() {
  const [settings, setSettings] = useState<WebsiteSettings | null>(null)

  useEffect(() => {
    api.settings.get().then(setSettings).catch(() => {})
  }, [])

  const schoolName = settings?.schoolName || "Greenwood International Academy"
  const tagline = settings?.tagline || "Empowering Minds, Shaping Futures"
  const phone = settings?.phone || ""
  const email = settings?.email || ""
  const address = settings?.address || ""
  const year = new Date().getFullYear()

  const quickLinks = [
    { href: "/about", label: "About Us" },
    { href: "/students-favourites", label: "Students' Favourites" },
    { href: "/academics", label: "Academics" },
    { href: "/gallery", label: "Gallery" },
    { href: "/admissions", label: "Admissions" },
    { href: "/notices", label: "Notice Board" },
    { href: "/contact", label: "Contact" },
  ]

  const socialLinks = [
    { url: settings?.facebookUrl, icon: Facebook, label: "Facebook" },
    { url: settings?.instagramUrl, icon: Instagram, label: "Instagram" },
    { url: settings?.twitterUrl, icon: Twitter, label: "Twitter" },
    { url: settings?.youtubeUrl, icon: Youtube, label: "YouTube" },
    { url: settings?.linkedinUrl, icon: Linkedin, label: "LinkedIn" },
  ].filter(s => Boolean(s.url && s.url.trim()))

  return (
    <footer className="bg-navy-800 text-navy-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* Brand Area */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gold-500 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="text-navy-800" size={18} />
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white block leading-tight">{schoolName}</span>
                {settings?.tagline && <span className="block text-[10px] text-navy-300 tracking-widest uppercase mt-0.5">{settings.tagline}</span>}
              </div>
            </div>
            <p className="text-sm text-navy-300 leading-relaxed">{tagline}</p>

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3 mt-6">
                {socialLinks.map((s, idx) => (
                  <a
                    key={idx}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-navy-700 hover:bg-gold-500 hover:text-navy-900 flex items-center justify-center text-navy-300 transition-colors"
                    aria-label={s.label}
                  >
                    <s.icon size={15} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-white mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm hover:text-gold-500 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-display font-bold text-white mb-5">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              {address && (
                <li className="flex gap-2.5">
                  <MapPin className="text-gold-500 mt-0.5 flex-shrink-0" size={16} />
                  <span>{address}</span>
                </li>
              )}
              {phone && (
                <li className="flex gap-2.5">
                  <Phone className="text-gold-500 mt-0.5 flex-shrink-0" size={16} />
                  <span>{phone}</span>
                </li>
              )}
              {email && (
                <li className="flex gap-2.5">
                  <Mail className="text-gold-500 mt-0.5 flex-shrink-0" size={16} />
                  <span>{email}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-navy-400">
            &copy; {year} {schoolName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-navy-400">
            <span className="hover:text-gold-500 cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-gold-500 cursor-pointer transition">Terms of Service</span>
            <Link href="/admin/login" className="hover:text-gold-500 transition font-medium">
              Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}