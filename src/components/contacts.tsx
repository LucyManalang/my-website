import Link from 'next/link';
import React, { useState } from 'react';

import {
  RiMailSendLine,
  RiGithubLine,
  RiLinkedinBoxLine,
} from 'react-icons/ri';

// The address is stored reversed and base64-encoded, then decoded only when a
// person clicks the mail icon, so it never appears in the page's HTML for
// scrapers to find.
const ENCODED_EMAIL = 'bW9jLmxpYW1nQGduYWxhbmFtZWN1bA==';
const decodeEmail = () => atob(ENCODED_EMAIL).split('').reverse().join('');

const socials = [
  {
    logo: <RiLinkedinBoxLine />,
    label: 'LinkedIn',
    link: 'https://linkedin.com/in/lucy-manalang-5905582b4',
  },
  {
    logo: <RiGithubLine />,
    label: 'GitHub',
    link: 'https://github.com/LucyManalang',
  },
];

export default function Contacts() {
  const [email, setEmail] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <ul className="inline-flex">
        {socials.map((item) => (
          <li
            key={item.label}
            className="text-text text-5xl hover:text-secondary"
          >
            <Link href={item.link} target="_blank" aria-label={item.label}>
              {item.logo}
            </Link>
          </li>
        ))}
      </ul>
      {email ? (
        <a
          className="text-xl font-bold text-secondary"
          href={`mailto:${email}`}
        >
          {email}
        </a>
      ) : (
        <button
          className="text-text text-5xl hover:text-secondary h-fit"
          title="Show my email"
          aria-label="Show my email"
          onClick={() => setEmail(decodeEmail())}
        >
          <RiMailSendLine />
        </button>
      )}
    </div>
  );
}
