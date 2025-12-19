import React from "react";
import image from "../assets/images.jpeg";

function About() {
  return (
    <section
      className="bg-yellow-50 py-12 transform transition duration-300 hover:scale-105"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        {/* Center image on small screens */}
        <div className="flex justify-center md:justify-start">
          <img
            src={image}
            alt="Team"
            className="rounded-lg border w-full max-w-sm object-cover"
          />
        </div>

        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold mb-4">What, No Who Are Minions?</h2>
          <p className="mb-6 text-gray-700">
            The Minions are fictional, yellow, cylinder-shaped creatures featured in the Despicable Me animated film franchise who exist solely to seek out and serve the most despicable villains in the world. They are known for their childlike behavior, gibberish language (Minionese), and devotion to their master, Gru.
          </p>
          <a
            href="#"
            className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
