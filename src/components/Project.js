"use client";
import React, { useState } from "react";

/* =========================
   Section Heading Component
   ========================= */
const SectionHeading = ({ title }) => {
  return (
    <div className="flex items-center gap-4 mt-10 md:px-[120px] px-4">
      <h2
        className="text-2xl md:text-3xl font-semibold whitespace-nowrap
        bg-gradient-to-r from-blue-500 via-green-400 to-indigo-500
        bg-clip-text text-transparent"
      >
        {title}
      </h2>
      <div className="w-20 h-[2px] bg-gradient-to-r from-blue-500 via-green-400 to-indigo-500 opacity-70"></div>
    </div>
  );
};

function Project() {
  const [selectedItem, setSelectedItem] = useState(null);

  const data = [
    // First 6 - Carousel
    { title: "", image: "/images/escapes world 1080 x 1080 px 1.jpg", description: "" },
    { title: "", image: "/images/escapes world 1080 x 1080 px 2.jpg", description: "" },
    { title: "", image: "/images/escapes world 1080 x 1080 px 3.jpg", description: "" },
    { title: "", image: "/images/escapes world 1080 x 1080 px 4.jpg", description: "" },
    { title: "", image: "/images/escapes world 1080 x 1080 px.jpg", description: "" },
    { title: "", image: "/images/_Dar al haram Creatives 1.jpg", description: "" },

    // Next 6 - Statics
    { title: "", image: "/images/Al Buraq Creatives 4 (1).jpg", description: "" },
    { title: "", image: "/images/Al Buraq Creatives 6.jpg", description: "" },
    { title: "", image: "/images/Al Buraq Creatives 5.jpg", description: " " },
    { title: "", image: "/images/Al Buraq Creatives 7.jpg", description: "" },
    { title: "", image: "/images/Al Buraq Creatives 8.jpg", description: "" },
    { title: "", image: "/images/Al Buraq Creatives 9.jpg", description: "" },

    // Last 6 - Video (YouTube Link Added Here)
    { title: "", video: "https://www.youtube.com/embed/fX3vktpvpJs" },
    { title: "", video: "https://www.youtube.com/embed/WXYQ3YQOszc" },
    { title: "", video: "https://www.youtube.com/embed/CIsbZuxNHLQ" },
    { title: "", video: "https://www.youtube.com/embed/mfW7IW4jjI8" },
    { title: "", video: "https://www.youtube.com/embed/70e5KzRMkpc" },
    { title: "", video: "https://www.youtube.com/embed/qL_msq0EIeA" },
  ];

  const firstBatch = data.slice(0, 6);
  const secondBatch = data.slice(6, 12);
  const thirdBatch = data.slice(12, 18);

  const renderBatch = (batch) =>
    batch.map((item, index) => {
      // Check if the video is from YouTube
      const isYouTube = item.video && item.video.includes("youtube.com");

      return (
        <div
          key={index}
          onClick={() => setSelectedItem(item)}
          className="border-1 rounded-xl shadow-xl shadow-yellow-500/40 w-full md:h-auto bg-black 
          transform transition-all duration-500 hover:scale-105 hover:-translate-y-4 
          cursor-pointer overflow-hidden"
          data-aos="flip-left"
          data-aos-duration="1000"
        >
          <div className="relative">
            {item.video ? (
              isYouTube ? (
                /* YouTube Embed for Grid */
                <iframe
                  src={item.video}
                  className="h-full w-full md:h-50 md:w-full rounded-t-xl object-cover pointer-events-none"
                  title={item.title}
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              ) : (
                /* Local Video for Grid */
                <video
                  src={item.video}
                  className="h-full w-full md:h-50 md:w-full rounded-t-xl object-cover"
                  controls
                  controlsList="nodownload"
                  disablePictureInPicture
                  onClick={(e) => e.stopPropagation()}
                />
              )
            ) : (
              /* Image for Grid */
              <div className="h-50 w-full relative">
                <img
                  src={item.image}
                  className="h-full w-full object-cover rounded-t-xl opacity-60 transition-opacity duration-300 hover:opacity-100"
                  alt={item.title}
                />
              </div>
            )}

            <div className="flex flex-col justify-center items-center p-4">
              <h5 className="bg-gradient-to-r from-blue-600 via-green-400 to-indigo-500 bg-clip-text text-transparent md:text-2xl text-lg font-semibold flex justify-center text-center">
                {item.title || ""}
              </h5>
              <p className="bg-gradient-to-r from-blue-500 via-green-400 to-indigo-500 bg-clip-text text-transparent pt-2 px-3 tracking-tighter text-center text-sm">
                {item.description}
              </p>
            </div>
          </div>
        </div>
      );
    });

  return (
    <div className="bg-black min-h-screen pb-20">
      <div className="font-bold text-2xl flex justify-center items-center pt-10">
        <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 via-green-400 to-indigo-500 bg-clip-text text-transparent uppercase tracking-widest">
          Projects
        </h1>
      </div>

      <SectionHeading title="Carousel Designs" />
      <div className="pt-12 mt-12 grid grid-cols-1 md:grid-cols-3 w-full md:gap-12 gap-8 md:px-[120px] px-6">
        {renderBatch(firstBatch)}
      </div>

      <SectionHeading title="Static" />
      <div className="pt-12 mt-12 grid grid-cols-1 md:grid-cols-3 w-full md:gap-12 gap-8 md:px-[120px] px-6">
        {renderBatch(secondBatch)}
      </div>

      <SectionHeading title="Video Editing" />
      <div className="pt-6 mt-6 grid grid-cols-1 md:grid-cols-3 w-full md:gap-12 gap-8 md:px-[120px] px-6">
        {renderBatch(thirdBatch)}
      </div>

      {/* ===== FULLSCREEN MODAL ===== */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/95 flex items-center justify-center z-50"
          onClick={() => setSelectedItem(null)}
        >
          <button
            className="absolute top-6 right-8 text-white text-4xl font-bold"
            onClick={() => setSelectedItem(null)}
          >
            ×
          </button>

          {selectedItem.video ? (
            selectedItem.video.includes("youtube.com") ? (
              <iframe
                src={`${selectedItem.video}?autoplay=1`}
                className="w-[90vw] h-[50vh] md:h-[80vh] rounded-xl"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
                onClick={(e) => e.stopPropagation()}
              ></iframe>
            ) : (
              <video
                src={selectedItem.video}
                controls
                autoPlay
                className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl"
                onClick={(e) => e.stopPropagation()}
              />
            )
          ) : (
            <img
              src={selectedItem.image}
              alt=""
              className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default Project;