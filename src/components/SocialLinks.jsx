import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Facebook, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';

const ICON_MAP = {
  Linkedin,
  Facebook,
  Mail
};

export default function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {SOCIAL_LINKS.map((social) => {
        const Icon = ICON_MAP[social.icon] || Mail;
        const external = social.href.startsWith('http');
        return (
          <motion.a
            key={social.id}
            href={social.href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            aria-label={social.name}
            title={`${social.name} — ${social.handle}`}
            whileHover={{ y: -2, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/25 dark:border-[#693B93]/60 bg-purple-100/70 dark:bg-[#2C1250]/65 text-[#1A0B2E] dark:text-white hover:bg-[#7127BA] hover:border-[#9857D3] hover:text-white hover:shadow-neon transition"
          >
            <Icon className="h-4 w-4" />
          </motion.a>
        );
      })}
    </div>
  );
}
