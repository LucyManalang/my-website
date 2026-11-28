import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

type Project = {
  title: string;
  image: string;
  description: string;
  link?: string; // only projects with a write-up page get a "See here!" button
};

const projectList: Project[] = [
  {
    title: 'Personal Trainer',
    image: '/res/Trainer.webp',
    link: '/personal-trainer',
    description:
      'A full-stack training app that turns Strava and WHOOP data into adaptive weekly workout plans.',
  },
  {
    title: 'Multimodal RAG Chatbot',
    image: '/res/Anote.jpg',
    link: '/anote-2b-deliverable',
    description:
      'A local chatbot that answers questions from text, images, audio, and video, with cited sources.',
  },
  {
    title: 'Sudoku Solver',
    image: '/res/Sudoku.png',
    description:
      'Brute-force, greedy, and exact-cover Sudoku solvers, with step-by-step visualizations.',
  },
  {
    title: 'Boggle!',
    image: '/res/Boggle.png',
    description:
      'A digital version of Boggle in Java, with a solver and seeded multiplayer.',
  },
  {
    title: 'Personal Portfolio Website',
    image: '/res/Website.png',
    description: 'The site you are on right now, built with Next.js and Tailwind.',
  },
];

export default function Projects() {
  return (
    <div className="grid gap-6 mt-4 grid-cols-[repeat(auto-fill,minmax(18rem,1fr))]">
      {projectList.map((project) => (
        <div
          key={project.title}
          className="card card-compact bg-base-100 drop-shadow-md rounded-[10px] overflow-hidden"
        >
          <figure className="h-48 overflow-hidden border-b-2 border-secondary">
            <Image
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center"
              width={320}
              height={240}
            />
          </figure>
          <div className="card-body">
            <h3 className="card-title">{project.title}</h3>
            <p>{project.description}</p>
            {project.link && (
              <div className="card-actions justify-end">
                <Link href={project.link} className="btn btn-primary">
                  See here!
                </Link>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
