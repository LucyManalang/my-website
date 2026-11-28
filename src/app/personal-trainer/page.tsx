'use client';

import { PiGithubLogoLight } from 'react-icons/pi';

import Link from 'next/link';
import React from 'react';

import '../../styles/globals.css';
import ProjectNav from '../../components/projectNav';

const PersonalTrainer = () => {
  return (
    <>
      <div className="section">
        <h1>Personal Trainer</h1>
        <h2>Overview:</h2>
        <p>
          A full-stack personal training app I built on my own in early 2026
          during my fellowship with Anote AI. Most training plans are static.
          This one reads my real training and recovery data from Strava and
          WHOOP and adapts my week around it. I used it for my own training
          while I was building it.
        </p>

        <h2>How it works:</h2>
        <p>
          The AI coach works in two steps. First, it analyzes recent workouts,
          heart-rate variability, sleep, recovery, and training load the way a
          coach would. Then it uses that analysis to write the next workouts.
          A daily readiness check-in lets it adjust the plan to how I actually
          feel that day.
        </p>

        <h2>Features:</h2>
        <ul className="list-disc pl-4">
          <li>
            <p>Strava and WHOOP integrations that sync workouts and recovery data</p>
          </li>
          <li>
            <p>Adaptive weekly schedules with detailed, specific workouts</p>
          </li>
          <li>
            <p>Daily readiness check-ins that adjust the day{"'"}s plan</p>
          </li>
          <li>
            <p>Edit the plan by chatting with the coach</p>
          </li>
          <li>
            <p>Goal tracking, phone-friendly layout, and dark mode</p>
          </li>
        </ul>

        <h2>Built with:</h2>
        <p>
          Python, FastAPI, and SQL on the backend; React, Vite, and Tailwind
          CSS on the frontend; the OpenAI API for the coach.
        </p>

        <div className="pt-5 w-min text-text text-4xl">
          <Link
            className="hover:text-secondary"
            href="https://github.com/LucyManalang/Personal-Trainer"
            target="_blank"
            aria-label="Personal Trainer on GitHub"
          >
            <PiGithubLogoLight />
          </Link>
        </div>
      </div>
      <ProjectNav />
    </>
  );
};

export default PersonalTrainer;
