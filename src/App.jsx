import React, { useState } from "react";
import ConfettiCanvas from "./components/ConfettiCanvas";
import Balloons from "./components/Balloons";
import Fireworks from "./components/Fireworks";
import GiftBox from "./components/GiftBox";
import { Swiper, SwiperSlide } from "swiper/react";
import hero from "./assets/p4.jpg";
import { Pagination, Autoplay, Navigation } from "swiper/modules";





import photo1 from "./assets/p1.jpg";
import photo2 from "./assets/p2.jpg";
import photo3 from "./assets/p3.jpg";
import photo4 from "./assets/p4.jpg";
import photo5 from "./assets/p5.jpg";
import photo6 from "./assets/p6.jpg";
import photo7 from "./assets/p7.jpg";
import photo9 from "./assets/p8.jpg";
import photo10 from "./assets/p9.jpg";
import photo11 from "./assets/p10.jpg";
import photo12 from "./assets/p11.jpg";
import photo13 from "./assets/p12.jpg";
import photo14 from "./assets/p13.jpg";
import photo15 from "./assets/p14.jpg";
import photo16 from "./assets/p15.jpg";
import photo17 from "./assets/p16.jpg";
import photo18 from "./assets/p17.jpg";
import photo19 from "./assets/p18.jpg";


export default function App() {
  const [giftOpened, setGiftOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  return (
    <div className="app-root relative min-h-screen overflow-x-hidden bg-gradient-to-br from-pink-200 via-white to-blue-100">

      {/* ⭐ EMOJI WALLPAPER (safe, non-breaking) */}
      <div className="bg-party-emoji">
        🎉 ✨ 💖 🎀 🎂 🎊 ✨ 💖 🎈 🎉  
        ✨ 🎀 🎊 💖 🎉 🎂 💫 🎉 ✨ 💖  
        🎈 🎀 🎉 💖 ✨ 🎊 🎂 🎉 🎈 💖
      </div>

      {/* ⭐ TWINKLING STARS */}
      <div className="stars-bg" aria-hidden />

      {/* ⭐ ALL EFFECTS */}
      <ConfettiCanvas active={giftOpened} />
      <Balloons active={giftOpened} />
      <Fireworks active={giftOpened} />

      {/* AUDIO */}
      <audio id="birthday-music" src="/birthday-song.mp3" loop />

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col items-center justify-center z-20 relative px-6">
   <h1 
  className="
    text-4xl 
    sm:text-5xl 
    md:text-6xl 
    lg:text-7xl 
    font-extrabold 
    text-red-700 
    drop-shadow-lg 
    animate-popIn 
    text-center 
    w-full
  "
>
  <span className="emoji-fix">🎉</span> HAPPY BIRTHDAY! <span className="emoji-fix">🎂</span>
</h1>

<h1 
  className="
    text-4xl 
    sm:text-5xl 
    md:text-6xl 
    lg:text-7xl 
    font-extrabold 
    text-red-700 
    drop-shadow-lg 
    animate-popIn 
    text-center 
    w-full
  "
>
  PRINCESS <span className="emoji-fix">👑</span>
</h1>

        <p className="text-lg mt-4 text-gray-700 animate-fadeInSlow">
          There is a lot more for you my princess, 
          Scroll down to celebrate ! ⬇️
        </p>

       <div className="relative mt-10 flex items-center justify-center">
  
  {/* Floating decorative elements */}
  <span className="absolute -top-6 -left-6 text-pink-500 text-4xl animate-bounce">💖</span>
  <span className="absolute -top-4 right-0 text-yellow-400 text-3xl animate-pulse">✨</span>
  <span className="absolute bottom-0 -left-4 text-red-500 text-4xl animate-bounce">❤️</span>
  <span className="absolute -bottom-6 right-4 text-indigo-500 text-4xl animate-ping">🌟</span>

  {/* Outer Glow Circle */}
  <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full bg-pink-300 blur-3xl opacity-40 animate-pulse"></div>

  {/* Hero Image Frame */}
  <div className="relative p-2 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 shadow-2xl shadow-pink-400 animate-float">
    <div className="p-1 rounded-full bg-white">
      <img
        src={hero}
        alt="hero"
        className="
          w-56 h-56 
          md:w-72 md:h-72 
          rounded-full 
          object-cover 
          shadow-xl 
          sparkle
        "
      />
    </div>
  </div>
</div>


        <button
          onClick={() => {
            const audio = document.getElementById("birthday-music");
            if (!audio) return;
            if (!musicOn) { audio.play(); setMusicOn(true); }
            else { audio.pause(); setMusicOn(false); }
          }}
          className="mt-6 px-4 py-2 rounded-full bg-indigo-600 text-white shadow hover:scale-105 transition"
        >
          {musicOn ? "Pause Music" : "Play Music"}
        </button>
        
      </section>
      

     {/* MESSAGE */}
<section className="py-24 px-6 relative z-20">
  {/* Decorative floating elements */}
  <div className="absolute top-10 left-10 w-20 h-20 bg-pink-300/40 blur-3xl rounded-full animate-pulse"></div>
  <div className="absolute bottom-10 right-10 w-24 h-24 bg-indigo-300/40 blur-3xl rounded-full animate-ping"></div>

  <div className="max-w-3xl mx-auto relative">
    {/* Cute corner decorations */}
    <div className="absolute -top-4 -left-4 w-10 h-10 bg-gradient-to-br from-pink-400 to-indigo-400 rounded-xl rotate-12 opacity-80"></div>
    <div className="absolute -bottom-4 -right-4 w-10 h-10 bg-gradient-to-br from-indigo-400 to-pink-400 rounded-xl -rotate-12 opacity-80"></div>

    <div className="bg-white/80 backdrop-blur-lg p-10 rounded-3xl shadow-[0_0_35px_rgba(99,102,241,0.25)] ring-4 ring-pink-100 border border-white/60 transform -rotate-1 hover:rotate-0 hover:scale-[1.02] transition-all duration-300">
      
      {/* Title */}
      <h2 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-indigo-600 bg-clip-text text-transparent drop-shadow-sm">
        🎁 A letter for you, my love
      </h2>

      {/* Decorative underline */}
      <div className="mt-2 w-24 h-1 bg-gradient-to-r from-pink-400 to-indigo-400 rounded-full"></div>

      {/* Message */}
      <p className="mt-6 text-gray-700 leading-relaxed text-lg">
        My princess, the grand day is finally here — it's your birthday today, 
        the birthday of the most beautiful girl in this world, the cutest girl, 
        and also the hottest girl. 💖  
        I’m so proud of you for being so strong and resilient.  
        It’s time to celebrate now.  
        I made this website for you… go through it and smile for me! 🥳✨
      </p>
    </div>
  </div>
</section>


    
   {/* PHOTO GALLERY – FANCY VERSION */}
<section className="py-24 px-6 bg-gradient-to-b from-amber-100 to-pink-100 relative z-20">
  <h2 className="text-4xl md:text-5xl font-extrabold text-center text-rose-700 drop-shadow-lg">
    ✨ Cute Photos of You ✨
  </h2>

  <div className="mt-16 max-w-7xl mx-auto">
    <Swiper
      modules={[Pagination, Autoplay, Navigation]}
      navigation={true}
      effect={"coverflow"}
      grabCursor={true}
      centeredSlides={true}
      slidesPerView={"auto"}
      loop={true}
      autoplay={{ delay: 2200 }}
      coverflowEffect={{
        rotate: 12,
        stretch: 0,
        depth: 180,
        modifier: 1.2,
        slideShadows: true,
      }}
      pagination={{ clickable: true }}
      className="fancy-gallery pb-16"
    >
      {[
        photo1, photo2, photo3, photo4, photo5, photo6,
        photo7, photo9, photo10, photo11, photo12,
        photo13, photo14, photo15, photo16, photo17,
        photo18, photo19
      ].map((src, i) => (
        <SwiperSlide
          key={i}
          className="!w-[330px] sm:!w-[360px] md:!w-[380px] lg:!w-[420px]"
        >
          <div className="
            backdrop-blur-xl 
            bg-white/40 
            rounded-3xl 
            overflow-hidden 
            p-1 
            shadow-[0px_15px_40px_rgba(255,0,100,0.25)]
            border border-white/50
            glow-frame
          ">
            <img
              src={src}
              className="
                w-full 
                h-[460px] 
                object-cover 
                rounded-3xl 
                hover:scale-105 
                transition-transform 
                duration-500 
                sparkle
              "
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
</section>



    {/* FINAL SURPRISE – SUPER FANCY */}
<section className="min-h-screen relative flex flex-col items-center justify-center px-6 overflow-hidden">

  {/* ⭐ Background Glow Circles */}
  <div className="absolute w-[500px] h-[500px] bg-pink-400/40 blur-[160px] rounded-full -top-40 left-10 animate-pulse"></div>
  <div className="absolute w-[450px] h-[450px] bg-purple-400/40 blur-[150px] rounded-full -bottom-40 right-10 animate-pulse"></div>

  {/* ⭐ Floating Elements */}
  <span className="floating-emoji absolute text-5xl top-20 left-10">💖</span>
  <span className="floating-emoji absolute text-6xl bottom-28 right-20 animation-delay-200">✨</span>
  <span className="floating-emoji absolute text-5xl bottom-20 left-20 animation-delay-400">🎊</span>

  {/* ⭐ Heading */}
  <h2 className="text-5xl md:text-6xl font-extrabold text-indigo-900 drop-shadow-2xl mb-10 animate-bounceSlow glow-text">
    🎊 Final Surprise 🎊
  </h2>

  {/* ⭐ Stage Platform */}
  <div className="relative mt-4">
    {/* Neon ring under gift */}
    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-64 h-10 bg-gradient-to-r from-pink-400 to-purple-400 blur-2xl opacity-70 rounded-full"></div>

    {/* Inner white glow ring */}
    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-48 h-6 bg-white/40 blur-xl rounded-full"></div>

    {/* Gift Box */}
    <GiftBox onOpen={() => setGiftOpened(true)} />
  </div>

  {/* ❤️ Floating Hearts */}
  <div className="absolute text-4xl text-pink-500 animate-heartFloat left-1/3 bottom-1/4">❤️</div>
  <div className="absolute text-5xl text-red-400 animate-heartFloat animation-delay-500 right-1/3 bottom-1/3">💗</div>

  {/* ⭐ Button */}
  <button
    onClick={() => setGiftOpened(true)}
    className="
      mt-12 px-10 py-4 
      text-xl font-bold 
      bg-gradient-to-r from-indigo-600 to-purple-600 
      text-white rounded-full shadow-2xl
      hover:scale-110 hover:shadow-pink-500/50
      active:scale-95 
      transition-all 
      pulse-btn
    "
  >
    🎁 Open the Gift!
  </button>

</section>


      <footer className="py-10 relative z-20 text-center">
  <div className="max-w-lg mx-auto p-4 rounded-2xl bg-white/20 backdrop-blur-md border border-white/40 shadow-xl">
    <p className="text-lg font-semibold text-pink-700">
      Made with 💖 for my princess
    </p>
    <p className="text-sm text-pink-900 mt-1 opacity-80">
      Hope this little surprise made your day brighter ✨
    </p>
    <div className="mt-3 text-2xl animate-heartFloat">💞</div>
  </div>
</footer>

    </div>
  );
}

