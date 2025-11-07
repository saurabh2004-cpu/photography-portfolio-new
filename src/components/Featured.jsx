import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";

const videos = [
  { id: 1, title: "Viverra turpis pretium", src: "/video/v1.mp4" },
  { id: 2, title: "Adipiscing tellus orci", src: "/video/v21.mp4" },
  { id: 3, title: "Consectetur nunc risus", src: "/video/v41.mp4" },
  { id: 4, title: "Mauris euismod sapien", src: "/video/v11.mp4" },
];

const Featured = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeVideo = videos[activeIndex];

  const handleVideoClick = (index) => {
    setActiveIndex(index);
  };

  const handleVideoEnd = () => {
    setActiveIndex((prev) => (prev + 1) % videos.length);
  };

  return (
<div className="relative bg-black text-white flex flex-col items-center py-12 px-4 top-0 md:overflow-hidden  z-10">
{/* Title */}
      <h2 className="text-5xl md:text-6xl font-extrabold mb-6 text-center">
        Featured Vlog
      </h2>

      {/* Main Video */}
      <div className="relative w-full max-w-5xl rounded-xl overflow-hidden mb-8">
        <AnimatePresence mode="wait">
          <motion.video
            key={activeVideo.id}
            src={activeVideo.src}
            className="w-full h-[400px] md:h-[500px] object-cover rounded-xl"
            autoPlay
            muted
            playsInline
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            onEnded={handleVideoEnd}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
          <div className="flex items-center space-x-3">
            <button className="bg-white/20 hover:bg-white/40 text-white p-3 rounded-full">
              <Play size={24} />
            </button>
            <p className="text-lg font-semibold">{activeVideo.title}</p>
          </div>
        </div>
      </div>

      {/* Bottom Thumbnails */}
      <div className="flex gap-4 w-full max-w-5xl justify-center items-center">
        {/* For mobile: show only active video thumbnail */}
        <div className="md:hidden w-[200px] h-[120px] relative rounded-lg overflow-hidden cursor-pointer">
          <video
            src={activeVideo.src}
            className="w-full h-full object-cover"
            muted
            loop
            autoPlay
            playsInline
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center ">
            <Play size={24} className="text-white" />
          </div>
        </div>

        {/* For desktop: show all thumbnails */}
        <div className="hidden md:flex gap-4 w-full justify-center items-center">
          {videos.map((video, index) => (
            <div
              key={video.id}
              onClick={() => handleVideoClick(index)}
              className={`cursor-pointer relative rounded-lg overflow-hidden flex-shrink-0 transition-all duration-300 ${
                activeIndex === index
                  ? "ring-4 ring-white scale-110 z-10"
                  : "opacity-70 hover:opacity-100 scale-95"
              }`}
            >
              <video
                src={video.src}
                className="w-[200px] h-[120px] object-cover"
                muted
                loop
                autoPlay
                playsInline
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <Play size={24} className="text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Featured;
