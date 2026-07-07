import React from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-900">Contact us</h1>
      <p className="mt-4 text-lg text-gray-600">
        Reach out to us for questions, feedback, or support.
      </p>
      <Link to="/" className="mt-8 inline-block rounded-lg bg-orange-700 px-5 py-3 text-white hover:bg-orange-800">
        Back to home
      </Link>
    </div>
  );
}
