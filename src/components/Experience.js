"use client";
import React, { useState } from "react";
import Aos from "aos";
function Experience() {
  const [readMoreBtn, setReadMoreBtn] = useState(false);

  const content = ` Graphics Designer 
At GBD Company, I have over 2 years of experience working as a Graphic Designer & Reels Editor, specializing in creating scroll stopping visuals and performance driven content for digital marketing campaigns. I design high converting ad creatives, cohesive branding assets and engaging short-form videos that increase reach, strengthen brand identity, and drive audience engagement.

With a strong blend of strategic thinking and visual storytelling, I consistently translate marketing objectives into impactful creative solutions, delivering high quality work on time and maintaining professional standards.
`;

  const prevLength = 500;

  return (
    <>
      <h1 className="text-2xl flex justify-center md:pt-8 pt-5 md:text-3xl font-semibold bg-gradient-to-r from-blue-500 via-green-400 to-indigo-500 bg-clip-text text-transparent ">
        Experience
      </h1>

      <div
        className="w-full md:py-20 py-4 rounded-xl shadow-md flex justify-center"
        data-aos="zoom-in-up"
      >
        <p className="w-[80%] md:w-[50%] text-justify tracking-tighter md:tracking-normal text-xl font-semibold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
          {readMoreBtn ? content : `${content.slice(0, prevLength)}...`}
          <button
            onClick={() => setReadMoreBtn(!readMoreBtn)}
            className="ml-2 underline text-blue-600 hover:text-blue-800"
          >
            {readMoreBtn ? "Read Less..." : "Read More..."}
          </button>
        </p>
      </div>
    </>
  );
}

export default Experience;
