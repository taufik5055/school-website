"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
} from "lucide-react"

interface ContactInfoProps {
  phone: string
  email: string
  address: string
  officeHours: { label: string; time: string }[]
  socialLinks: { platform: string; url: string }[]
  mapUrl?: string
}

interface SocialIconProps {
  size?: number | string
  className?: string
}

const FacebookIcon: React.FC<SocialIconProps> = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const InstagramIcon: React.FC<SocialIconProps> = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const TwitterIcon: React.FC<SocialIconProps> = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const YoutubeIcon: React.FC<SocialIconProps> = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
)

const LinkedinIcon: React.FC<SocialIconProps> = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const socialIconMap: Record<string, React.FC<SocialIconProps>> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  twitter: TwitterIcon,
  youtube: YoutubeIcon,
  linkedin: LinkedinIcon,
}

const FALLBACK_MAP_IMAGE = "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80"

export function ContactInfo({
  phone,
  email,
  address,
  officeHours,
  socialLinks,
  mapUrl,
}: ContactInfoProps) {
  const [mapImg, setMapImg] = useState(FALLBACK_MAP_IMAGE)
  const isEmbedUrl = Boolean(mapUrl && (mapUrl.includes("/embed") || mapUrl.includes("pb=")))

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-3xl font-bold text-navy-600 mb-6">
          Get in Touch
        </h2>

        {/* Contact details */}
        <div className="space-y-6">
          {/* Address */}
          {address && (
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-navy-600 flex items-center justify-center flex-shrink-0">
                <MapPin className="text-gold-500" size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-navy-600 text-sm mb-1">
                  Address
                </h3>
                <p className="text-sm text-navy-400 leading-relaxed whitespace-pre-line">
                  {address}
                </p>
              </div>
            </div>
          )}

          {/* Phone */}
          {phone && (
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold-500 flex items-center justify-center flex-shrink-0">
                <Phone className="text-navy-600" size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-navy-600 text-sm mb-1">
                  Phone
                </h3>
                <p className="text-sm text-navy-400">{phone}</p>
              </div>
            </div>
          )}

          {/* Email */}
          {email && (
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-navy-600 flex items-center justify-center flex-shrink-0">
                <Mail className="text-gold-500" size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-navy-600 text-sm mb-1">
                  Email
                </h3>
                <p className="text-sm text-navy-400">{email}</p>
              </div>
            </div>
          )}

          {/* Office Hours */}
          {officeHours.length > 0 && (
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold-500 flex items-center justify-center flex-shrink-0">
                <Clock className="text-navy-600" size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-navy-600 text-sm mb-1">
                  Office Hours
                </h3>
                <div className="space-y-0.5">
                  {officeHours.map((item, i) => (
                    <p key={i} className="text-sm text-navy-400">
                      {item.label}: {item.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Social links */}
        {socialLinks.filter((s) => s.url).length > 0 && (
          <div className="mt-8 flex gap-3">
            {socialLinks
              .filter((s) => s.url)
              .map((social) => {
                const Icon = (socialIconMap[social.platform.toLowerCase()] || Mail) as React.FC<SocialIconProps>
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-navy-50 flex items-center justify-center text-navy-500 hover:bg-navy-600 hover:text-gold-500 transition-all"
                    aria-label={social.platform}
                  >
                    <Icon size={16} />
                  </a>
                                )
              })}
          </div>
        )}
      </motion.div>

      {/* Map / Location Image Block */}
      {isEmbedUrl ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl overflow-hidden border border-navy-100 h-[260px] relative bg-navy-100"
        >
          <iframe
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Campus Location"
            className="w-full h-full"
          />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl overflow-hidden border border-navy-100 h-[260px] relative bg-navy-100 group"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mapImg}
            alt="Campus Location Map"
            className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
            onError={() => setMapImg("https://picsum.photos/seed/mapview/800/280.jpg")}
          />
          <div className="absolute inset-0 bg-navy-900/30 flex items-center justify-center p-4">
            <div className="glass rounded-xl p-5 text-center shadow-xl max-w-xs">
              <MapPin className="text-gold-500 text-3xl mb-2 mx-auto" size={28} />
              <p className="font-semibold text-navy-600 text-sm">
                {address.split("\n")[0] || "42, Academy Lane, Vasant Nagar"}
              </p>
              {mapUrl && (
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-lg bg-navy-600 text-white text-xs font-semibold hover:bg-navy-700 transition"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}