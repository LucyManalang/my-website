import { HiMenuAlt2 } from 'react-icons/hi';

import Link from 'next/link';
import React from 'react';

import DarkMode from '../components/darkmode';

export default function Navigation() {
  // Plain links (no JavaScript scrolling), so they work on every page and even
  // if the page's scripts fail. Smooth scrolling comes from CSS.
  const navItems = [
    { name: 'About', href: '/#about-me', id: 1 },
    { name: 'Experience', href: '/#resume', id: 2 },
    { name: 'Projects', href: '/#projects', id: 3 },
    { name: 'Art', href: '/art', id: 4 },
    { name: 'Contact', href: '/#contact', id: 5 },
  ];

  const navList = navItems.map((item) => (
    <li key={item.id}>
      <Link href={item.href}>
        <p className="h-max flex align-middle justify-center">{item.name}</p>
      </Link>
    </li>
  ));

  return (
    <nav className="fixed top-0 w-screen border-b-2 border-secondary bg-base-200 drop-shadow-lg">
      <div className="flex flex-row flex-nowrap justify-between mx-3 my-1">
        <Link href="/">
          <h1 className="text-3xl flex justify-center items-center">
            Lucy Manalang
          </h1>
        </Link>
        <div className="flex flex-row items-center ">
          <DarkMode />
          <details id="nav-mobile" className="dropdown dropdown-end">
            <summary className="shadow-none m-1 btn text-xl">
              <HiMenuAlt2 />
            </summary>
            <ul className="p-2 menu dropdown-content bg-base-100 rounded-box">
              {navList}
            </ul>
          </details>
          <ul id="nav-desktop" className="p-2 menu bg-base-200 flex flex-row">
            {navList}
          </ul>
        </div>
      </div>
    </nav>
  );
}
