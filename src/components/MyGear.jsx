import React from "react";

const gearList = [
  { id: 1, label: "Main Camera", value: "RET Monsta 8K II Ultra Vision" },
  { id: 2, label: "Main Lens", value: "Eget 70–200mm f/2.8 Sport" },
  { id: 3, label: "Camera Gimbal", value: "Ultric Steady Pro Maxx" },
  { id: 4, label: "Tripod", value: "Blandit Travel Posuere 2 Go" },
];

const MyGear = () => {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Top black stripe */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-black z-40" />

      <div className="relative z-10 min-h-[80vh] md:min-h-[86vh] flex items-stretch">
        {/* LEFT: narrow column holding vertical text + person */}
        <div className="relative w-[36%] md:w-[34%] lg:w-[30%] flex-shrink-0">
          {/* Vertical rotated text (centered vertically) */}
          <div
            className="hidden md:flex absolute z-10 pointer-events-none"
            style={{
              position: "absolute",
              left: "90%",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          >
            <div className="flex flex-col justify-center items-center rotate-180 space-y-2 tracking-wider">
              <span
                className="font-extrabold text-[2.5rem] md:text-[4rem] lg:text-[6rem]  text-black"
                style={{ writingMode: "vertical-rl" }}
              >
                My
              </span>
              <br />
              <span
                className="font-extrabold text-[2.5rem] md:text-[4rem] lg:text-[6rem]   text-black"
                style={{ writingMode: "vertical-rl" }}
              >
                Gear
              </span>
            </div>
          </div>

          {/* Person image - sits above the vertical text */}
          <div className="absolute left-0 bottom-0 w-full flex justify-center z-20">
            <img
              src="/images/vlogger-template-footer-img-1.png"
              alt="Person holding camera"
              className="h-[70vh] md:h-[86vh] lg:h-[92vh] object-contain z-20"
              style={{ transform: "translateX(-6%)" }}
            />
          </div>
        </div>

        {/* RIGHT: gear list */}
        <div className="flex-1 px-6 md:px-14 lg:px-20 py-12 md:py-20">
          <div className="max-w-[820px] mx-auto">
            {gearList.map((item, index) => (
              <div key={item.id} className="py-6 md:py-8">
                <div className="text-xs text-gray-500 uppercase tracking-widest">
                  {String(index + 1).padStart(2, "0")}. {item.label}
                </div>

                <h3 className="mt-3 text-lg md:text-2xl lg:text-3xl font-semibold text-black">
                  {item.value}
                </h3>

                {/* long thin separator */}
                <div className="mt-6 border-b border-gray-300 w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative drones/items on top-right */}
      <img
        src="/images/vlogger-img-03.png"
        alt="Drone decorative"
        className="absolute top-6 right-8 z-30 pointer-events-none hidden sm:block"
        style={{
          width: "400px",
          transform: "translate(8px, -8px) rotate(-6deg)",
        }}
      />

      {/* Mobile: smaller layout adjustments */}
      <style jsx>{`
        @media (max-width: 767px) {
          /* Show a compact "My Gear" inline heading on mobile instead of huge rotated text */
          .mobile-heading {
            display: block;
          }
        }
      `}</style>
    </section>
  );
};

export default MyGear;
