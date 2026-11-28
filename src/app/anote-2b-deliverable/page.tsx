'use client';

import { PiGithubLogoLight } from 'react-icons/pi';

import Link from 'next/link';
import React from 'react';

import '../../styles/globals.css';
import ProjectNav from '../../components/projectNav';

const AnoteDeliverable = () => {
  return (
    <>
      <div className="section">
        <h1>Multimodal RAG Chatbot</h1>
        <h2>Overview:</h2>
        <p>
          For the Break Through Tech AI Studio in Fall 2025, I worked on a team
          of four to build a chatbot for the startup Anote AI. It answers
          questions using text, images, audio, and video, and cites where each
          answer came from. Everything runs locally, so private documents never
          leave the computer.
        </p>

        <h2>My part:</h2>
        <ul className="list-disc pl-4">
          <li>
            <p>
              Built the ingestion pipeline: chunking text, Markdown, and PDFs;
              captioning images and reading their text with OCR; transcribing
              audio with Whisper; and pulling keyframes from video.
            </p>
          </li>
          <li>
            <p>
              Built the query engine, which retrieves evidence with hybrid search
              (BM25 keyword search plus embeddings) and has a local Llama model
              (through Ollama) answer with citations.
            </p>
          </li>
          <li>
            <p>
              Wrote the evaluation pipeline that measures retrieval quality
              (Recall@K and MRR), plus a small computer-vision SDK for
              training and evaluating object-detection models.
            </p>
          </li>
          <li>
            <p>Presented most of our final demo to the Anote team.</p>
          </li>
        </ul>

        <h2>Built with:</h2>
        <p>
          Python, Ollama (Llama 3.2), Whisper, FAISS, BM25, and
          sentence-transformers.
        </p>

        <div className="pt-5 w-min text-text text-4xl">
          <Link
            className="hover:text-secondary"
            href="https://github.com/LucyManalang/Anote-2B-Deliverable"
            target="_blank"
            aria-label="Multimodal RAG Chatbot on GitHub"
          >
            <PiGithubLogoLight />
          </Link>
        </div>
      </div>
      <ProjectNav />
    </>
  );
};

export default AnoteDeliverable;
