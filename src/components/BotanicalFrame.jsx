import React from "react";

export default function BotanicalFrame() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Top Left Botanical & Floral Cluster */}
      <svg
        className="absolute top-0 left-0 w-[30vw] max-w-[200px] text-emerald-700 opacity-90 transition-all duration-300"
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Palm Leaves */}
        <g stroke="#1b4d3e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#2d6a4f">
          <path d="M0,0 C60,40 120,50 180,20 C140,70 90,110 0,100 Z" />
          <path d="M0,20 C80,80 140,80 200,60 C150,110 80,140 0,130 Z" opacity="0.9" />
          <path d="M0,60 C90,120 130,140 170,140 C120,170 50,170 0,160 Z" opacity="0.8" />
        </g>
        {/* Leaf Veins */}
        <g stroke="#80b996" strokeWidth="1" strokeLinecap="round">
          <path d="M10,10 Q90,35 170,22" />
          <path d="M30,15 L45,35 M70,25 L90,45 M110,25 L135,42 M145,23 L160,35" />
          <path d="M10,25 Q100,75 190,62" />
          <path d="M40,38 L55,58 M85,55 L108,72 M135,62 L158,78" />
        </g>
        {/* Pink Lotus & Flower Petals */}
        <g fill="#e75480" stroke="#a01a48" strokeWidth="1.5">
          <path d="M90,10 C110,-10 130,-10 140,10 C120,30 100,25 90,10 Z" fill="#ff758f" />
          <path d="M130,5 C150,-15 170,-10 175,15 C155,30 135,20 130,5 Z" fill="#e75480" />
          <path d="M110,20 C130,5 150,10 155,35 C135,45 115,35 110,20 Z" fill="#ff4d6d" />
        </g>
        {/* Gold Accent Dots & Vines */}
        <g fill="#e2bd76" opacity="0.9">
          <circle cx="150" cy="90" r="3" />
          <circle cx="165" cy="105" r="2.5" />
          <circle cx="140" cy="115" r="4" />
          <circle cx="120" cy="130" r="3" />
          <circle cx="180" cy="80" r="3" />
          <circle cx="195" cy="95" r="2" />
          <path d="M50,140 Q110,160 140,210" stroke="#dfb86c" strokeWidth="2" strokeDasharray="3 3" fill="none" />
        </g>
      </svg>

      {/* Top Right Botanical & Floral Cluster (Mirrored) */}
      <svg
        className="absolute top-0 right-0 w-[30vw] max-w-[200px] transform scale-x-[-1] opacity-90 transition-all duration-300"
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#1b4d3e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#2d6a4f">
          <path d="M0,0 C60,40 120,50 180,20 C140,70 90,110 0,100 Z" />
          <path d="M0,20 C80,80 140,80 200,60 C150,110 80,140 0,130 Z" opacity="0.9" />
          <path d="M0,60 C90,120 130,140 170,140 C120,170 50,170 0,160 Z" opacity="0.8" />
        </g>
        <g stroke="#80b996" strokeWidth="1" strokeLinecap="round">
          <path d="M10,10 Q90,35 170,22" />
          <path d="M30,15 L45,35 M70,25 L90,45 M110,25 L135,42 M145,23 L160,35" />
          <path d="M10,25 Q100,75 190,62" />
        </g>
        <g fill="#e75480" stroke="#a01a48" strokeWidth="1.5">
          <path d="M90,10 C110,-10 130,-10 140,10 C120,30 100,25 90,10 Z" fill="#ff758f" />
          <path d="M130,5 C150,-15 170,-10 175,15 C155,30 135,20 130,5 Z" fill="#e75480" />
          <path d="M110,20 C130,5 150,10 155,35 C135,45 115,35 110,20 Z" fill="#ff4d6d" />
        </g>
        <g fill="#e2bd76" opacity="0.9">
          <circle cx="150" cy="90" r="3" />
          <circle cx="165" cy="105" r="2.5" />
          <circle cx="140" cy="115" r="4" />
          <circle cx="120" cy="130" r="3" />
          <path d="M50,140 Q110,160 140,210" stroke="#dfb86c" strokeWidth="2" strokeDasharray="3 3" fill="none" />
        </g>
      </svg>

      {/* Side Floral Accent Elements */}
      <div className="absolute top-1/3 bottom-1/3 left-1 w-6 sm:w-10 flex flex-col justify-around items-center opacity-70">
        <div className="w-2.5 h-2.5 rounded-full bg-pink-400 border border-amber-300 my-2" />
        <div className="w-3.5 h-3.5 rounded-full bg-emerald-600 border border-amber-300 my-2" />
        <div className="w-2.5 h-2.5 rounded-full bg-rose-400 border border-amber-300 my-2" />
      </div>

      <div className="absolute top-1/3 bottom-1/3 right-1 w-6 sm:w-10 flex flex-col justify-around items-center opacity-70">
        <div className="w-2.5 h-2.5 rounded-full bg-pink-400 border border-amber-300 my-2" />
        <div className="w-3.5 h-3.5 rounded-full bg-emerald-600 border border-amber-300 my-2" />
        <div className="w-2.5 h-2.5 rounded-full bg-rose-400 border border-amber-300 my-2" />
      </div>

      {/* Bottom Left Paisley / Swirl motif */}
      <svg
        className="absolute bottom-0 left-0 w-24 sm:w-36 md:w-48 opacity-85"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20,180 C20,120 70,80 120,90 C160,98 170,140 130,160 C100,175 60,150 70,120 C75,100 100,95 110,110"
          stroke="#dfb86c"
          strokeWidth="3"
          fill="none"
        />
        <g fill="#dfb86c">
          <circle cx="40" cy="170" r="4" />
          <circle cx="55" cy="155" r="3.5" />
          <circle cx="70" cy="142" r="3" />
          <circle cx="85" cy="133" r="2.5" />
        </g>
      </svg>

      {/* Bottom Right Paisley / Swirl motif (Mirrored) */}
      <svg
        className="absolute bottom-0 right-0 w-24 sm:w-36 md:w-48 transform scale-x-[-1] opacity-85"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20,180 C20,120 70,80 120,90 C160,98 170,140 130,160 C100,175 60,150 70,120 C75,100 100,95 110,110"
          stroke="#dfb86c"
          strokeWidth="3"
          fill="none"
        />
        <g fill="#dfb86c">
          <circle cx="40" cy="170" r="4" />
          <circle cx="55" cy="155" r="3.5" />
          <circle cx="70" cy="142" r="3" />
          <circle cx="85" cy="133" r="2.5" />
        </g>
      </svg>
    </div>
  );
}
