import React from 'react';
import { Link } from 'react-router-dom';

export default function Github() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-900">GitHub</h1>
      <p className="mt-4 text-lg text-gray-600">
        Visit our GitHub repository for source code and updates.
      </p>
      <a
        href="https://github.com/basantjamwal"
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-block rounded-lg bg-orange-700 px-5 py-3 text-white hover:bg-orange-800"
      >
        Open GitHub
      </a>
      <div className="mt-4">
        <Link to="/" className="text-orange-700 hover:underline">
          Back to home
        </Link>
      </div>
    </div>
  );
}
