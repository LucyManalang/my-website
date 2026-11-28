import React from 'react';

import '../styles/globals.css';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Lucy Manalang</title>
        <meta
          name="description"
          content="Lucy Manalang: Computer Science and Studio Art student at Macalester College (May 2027), building software people actually use. Looking for full-time roles starting summer 2027."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Lucy Manalang" />
        <meta
          property="og:description"
          content="CS + Studio Art at Macalester College. Full-stack and automation projects, experience, and resume."
        />
        <meta property="og:image" content="/res/Portrait.jpeg" />
      </head>
      {/* suppressHydrationWarning: browser extensions often add attributes to <body> */}
      <body suppressHydrationWarning>
        <main>{children}</main>
      </body>
    </html>
  );
};

export default Layout;
