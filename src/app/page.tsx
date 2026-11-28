'use client';

import { IoFileTrayFullOutline } from 'react-icons/io5';
import { MdFileDownload } from 'react-icons/md';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import Projects from '../components/projects';
import '../styles/globals.css';
import Navigation from '../components/navigation';
import Contacts from '../components/contacts';
import resume from '../data/resume.json';

const RESUME_PDF = '/res/Lucy-Manalang-Resume.pdf';

const dates = (start: string, end: string) =>
  start ? `${start} – ${end === 'present' ? 'Present' : end}` : end;

type Entry = {
  org: string;
  title: string;
  location?: string;
  start: string;
  end: string;
  bullets: string[];
};

const EntryList = ({ entries }: { entries: Entry[] }) => (
  <ul className="list-disc pl-4">
    {entries.map((e, i) => (
      <React.Fragment key={e.org + e.title}>
        <li className={i === 0 ? 'ml-1' : 'ml-1 mt-3'}>
          <p>
            <strong>{e.title}</strong>, {e.org}
            {e.location ? ` (${e.location})` : ''}
          </p>
        </li>
        <li className="ml-5">
          <p>{dates(e.start, e.end)}</p>
        </li>
        {e.bullets.map((b) => (
          <li key={b} className="ml-5">
            <p>{b}</p>
          </li>
        ))}
      </React.Fragment>
    ))}
  </ul>
);

const App = () => {
  return (
    <>
      <main className="flex flex-col">
        <div
          id="hero"
          className="px-48 pt-20 h-screen min-h-[708px] flex flex-wrap-reverse align-center"
        >
          <div className="my-5 max-w-md">
            <h1>Hi, I{"'"}m Lucy!</h1>
            <div>
              <p>
                I{"'"}m a Computer Science and Studio Art student at{' '}
                <Link
                  className="hover:text-secondary"
                  href="https://www.macalester.edu/"
                  target="_blank"
                >
                  Macalester College
                </Link>
                , graduating in May 2027. I{"'"}m from Oakland, CA and based in
                St. Paul, MN.
              </p>
              <p className="mt-3">
                I build software that people actually use, from automation tools
                for an event-planning company to a training app I use myself.
              </p>
              <p className="mt-3 text-accent">
                Looking for full-time roles starting summer 2027.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <a className="btn btn-primary text-lg" href="#resume">
                  See my experience
                </a>
                <a className="btn text-lg bg-base-200" href="#contact">
                  Get in touch
                </a>
              </div>
            </div>
          </div>
          <div>
            <Image
              className="max-w-72 rounded-[5px]"
              src="/res/Portrait.jpeg"
              alt="Portrait of Lucy Manalang"
              width={288}
              height={288}
              priority
            />
          </div>
        </div>

        <div id="about-me" className="section bg-base-200">
          <h1>About Me:</h1> <br />
          <h2>Quick Info:</h2>
          <p>
            I{"'"}m a senior at Macalester College. Right now I{"'"}m an
            automation consultant for Tied Together Marketing, where I build
            tools that replace hours of manual spreadsheet work for their event
            planners. I{"'"}m also the head teaching assistant for Data
            Structures (my seventh semester as a TA) and I work at Macalester
            {"'"}s Sustainability Office, mostly in the campus bike shop.
          </p>
          <h2>How I Build:</h2>
          <p>
            My background in art shapes how I program. I try to make software
            that is beautiful and easy to use, and I care about writing code
            that is readable, well tested, and easy to extend. I like the whole
            process: figuring out what people actually need, building it from
            scratch, and polishing it until it feels right.
          </p>
          <h2>Community:</h2>
          <p>
            I{"'"}m the social and spirit captain of Macalester{"'"}s women
            {"'"}s ultimate frisbee team, which placed 5th at nationals and won
            the Spirit award, and the event coordinator for the Filipinos
            Association at Macalester. Before that, I was an RA for first-year
            students and helped run the Class of 2028{"'"}s Discord server and
            Instagram so incoming students could meet before arriving.
          </p>
          <h2>Fun Info:</h2>
          <p>
            I have a passion for ceramics, here is my{' '}
            <Link href="/art" className="hover:text-secondary">
              {' '}
              ceramics portfolio{' '}
            </Link>
            . I also love biking (mountain and road), and I{"'"}m a highly rated
            <Link
              href="https://www.geoguessr.com/"
              className="hover:text-secondary"
              target="_blank"
            >
              {' '}
              Geoguessr
            </Link>{' '}
            player.
          </p>
        </div>

        <div id="resume" className="section">
          <h1>Experience:</h1> <br />
          <p>
            Here is an overview of my experience. View or download my resume
            below for more details.
          </p>
          <h2>Education:</h2>
          <ul className="list-disc pl-4">
            {resume.education.map((e, i) => (
              <React.Fragment key={e.school}>
                <li className={i === 0 ? 'ml-1' : 'ml-1 mt-2'}>
                  <p>
                    <strong>{e.school}</strong>
                    {e.location ? `, ${e.location}` : ''}
                  </p>
                </li>
                <li className="ml-5">
                  <p>{e.degree}</p>
                </li>
                <li className="ml-5">
                  <p>
                    {e.gpa
                      ? `Expected Graduation: ${e.end} | GPA: ${e.gpa}`
                      : dates(e.start, e.end)}
                  </p>
                </li>
                {e.honors.length > 0 && (
                  <li className="ml-5">
                    <p>{e.honors.join(' | ')}</p>
                  </li>
                )}
              </React.Fragment>
            ))}
          </ul>
          <h2>Work Experience:</h2>
          <EntryList entries={resume.experience} />
          <h2>Projects:</h2>
          <EntryList
            entries={resume.projects.map((p) => ({
              org: p.tech.slice(0, 4).join(', '),
              title: p.name,
              start: p.start,
              end: p.end,
              bullets: p.bullets,
            }))}
          />
          <h2>Leadership:</h2>
          <EntryList entries={resume.leadership} />
          <h2>Technical Skills:</h2>
          <ul className="list-disc pl-4">
            {Object.entries(resume.skills).map(([label, items]) => (
              <li key={label} className="ml-1">
                <p>
                  <strong>{label}:</strong> {items.join(', ')}
                </p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 my-4">
            <a
              className="btn text-xl bg-base-200"
              href={RESUME_PDF}
              target="_blank"
              rel="noopener"
            >
              <IoFileTrayFullOutline /> View my resume
            </a>
            <a
              className="btn text-xl bg-base-200"
              href={RESUME_PDF}
              download="Lucy-Manalang-Resume.pdf"
            >
              <MdFileDownload /> Download
            </a>
          </div>
        </div>

        <div id="projects" className="section bg-base-200">
          <h1>Projects:</h1> <br />
          <Projects />
        </div>

        <div id="contact" className="relative section">
          <h1>Contact Me:</h1>
          <p>
            I{"'"}m looking for full-time roles starting in summer 2027. Feel
            free to connect with me on LinkedIn, look at my GitHub, or email me!
          </p>
          <div className="p-2">
            <Contacts />
          </div>
          <footer className="footer footer-center pt-8">
            <p>&copy; {new Date().getFullYear()} Lucy Manalang</p>
          </footer>
        </div>
      </main>
      <Navigation />
    </>
  );
};

export default App;
