import React from 'react';

export default function TrackagoHero({
    onStartClick,
    currentTrain
}) {
    const flapLetters = "TRACKORA".split("");
    
    return (
        <div className='relative h-screen max-h-screen overflow-hidden flex flex-col justify-between bg-[#08090] px-4 pt-6 pb-4 select-none">
        <div 
         className="absolute inset-0 pointer-events-none bg-cover bg-center opacity-30 filter contrast-115"
         style={{
            backgroundImage: `
                radial-gradient(circle at 75% 45%, rgba(245, 158, 11, 0.15), transparent 50%),
                radial-gradient(circle at 20% 70%, rgba(59, 130, 246, 0.1), transparent 50%),
                linear-gradient(to right, rgba(8, 9, 12, 0.92) 0% rgba(8, 9, 12, 0.4) 50%, rgba(8, 9, 12, 0.85) 100%),
                linear-gradient(to bottom, rgba(8, 9, 12, 0.6) 0% transparent 25%, transparent 75%, rgba(8, 9, 12, 0.98) 100%),
                url('/images/train_bg.jpg')
            `
         }}
        />

        <div className="absolute left-6 sm:left-14 top-0 bottom-0 pointer-events-none hidden md:block z-0">
            <div className="railway-track-vertical" style={{ left: 0 }} />
            <div className="railway-track-vertical" style={{ left: 54 }} />
            <div className="railway-track-vertical" style={{ left: 108 }} />

            <div className="absolute top-16 left-[45px] w-14 h-14 rounded-lg bg-[#14151a] border border-[#3f3f46] p-0.5 shadow-lg overflow-hidden opacity-90">
                <img
                  src="/images/vande_bharat.jpg"
                  alt="Vande Bharat Express"
                  classname="w-full h-full object-cover rounded"
                />
            </div>
            <div className="absolute top-[320px] left-[45px] w-14 h-14 rounded-lg bg-[#14151a] border border-[#3f3f46] p-0.5 shadow-lg overflow-hidden opactiy-90">
                <img 
                  src="/images/locomotives.png"
                  alt="Locomotive"
                  className="w-full h-full object-cover object-top rounded filter contrast-top rounded filter contrast-110"
                />
            </div>
        </div>

        <div className="relative z-10 pt-2 text-center shrink-0">
            <p className="font-mono text-xs tracking-[0.4em] uppercase text-zinc-400 font-light">
                i n d i a n &nbsp; r a i l w a y 
            </p>
        </div>

        <div className="relative z-10 w-full max-w-3xl mx-auto my-auto flex flex-col items-center justify-center">
            <div className="relative w-full flex items-center justify-center  py-2">
                