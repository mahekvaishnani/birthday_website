import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { Heart, Gift, ChevronRight, ChevronLeft, Lock, Delete, Mail, Play, Pause } from 'lucide-react';
import './index.css';
import Countdown from './Countdown';
import ScratchCard from './ScratchCard';

const BIRTH_DATE = new Date('2004-08-21T00:00:00');

const BACKGROUND_DOTS = [...Array(25)].map(() => ({
  left: `${Math.random() * 100}%`,
  animationDelay: `${Math.random() * 15}s`,
  animationDuration: `${10 + Math.random() * 20}s`
}));

const BACKGROUND_HEARTS = [...Array(20)].map(() => ({
  left: `${Math.random() * 100}%`,
  animationDelay: `${Math.random() * 15}s`,
  animationDuration: `${10 + Math.random() * 20}s`
}));

const AnimatedNumber = ({ value }) => {
  const numericValue = typeof value === 'string' ? parseInt(value.replace(/,/g, ''), 10) : value;
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString());

  useEffect(() => {
    const isFirstRun = count.get() === 0;
    const animation = animate(count, numericValue, {
      duration: isFirstRun ? 2 : 0.3,
      ease: "easeOut"
    });
    return animation.stop;
  }, [numericValue, count]);

  return <motion.span>{rounded}</motion.span>;
};

function App() {
  const [showCountdown, setShowCountdown] = useState(true);
  const [phase, setPhase] = useState(1); // 1 to 6
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [timeSince, setTimeSince] = useState({ years: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [currentPhoto, setCurrentPhoto] = useState(0);



  // Phase 1 States
  const [giftState, setGiftState] = useState('gift'); // 'gift' or 'passcode'
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [heartFloating, setHeartFloating] = useState(false);
  const [currentTimeStr, setCurrentTimeStr] = useState('');

  // Confetti setup
  const confettiColors = ['#ff4b72', '#d4af37', '#48dbfb', '#badc58', '#e056fd'];
  const confettiShapes = ['square', 'circle'];

  // Audio setup
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio('/mixed_song.mp3');
    audioRef.current.loop = true;
  }, []);

  const startMusicAndProceed = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Fresh start guarantee
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(e => console.log("Audio play blocked:", e));
    }
    setGiftState('passcode');
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Phase 4 States
  const [poppedBalloons, setPoppedBalloons] = useState([]);
  const [activeWish, setActiveWish] = useState('');
  const wishes = [
    'You deserve the entire universe 🪐',
    'May your dreams take flight ✨',
    'Wishing you endless joy 😊',
    'A year full of surprises 🎁',
    'Stay as sweet as you are 🍬',
    'To a lifetime of love ❤️'
  ];
  const balloonColors = ['#ff7979', '#f6e58d', '#7ed6df', '#e056fd', '#badc58', '#ffbe76'];

  const handlePop = (index) => {
    if (!poppedBalloons.includes(index)) {
      setPoppedBalloons([...poppedBalloons, index]);
      setActiveWish(wishes[index]);
    }
  };

  // Phase 5 & 6 States
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const fullLetterText = "On this very special day, I want you to know how deeply you are loved. Every single moment I spend with you feels like a beautiful dream I never want to wake up from.\n\nYou make every ordinary day feel extraordinary. You deserve the entire universe and more.\n\nHappy Birthday My Love! 💖";

  useEffect(() => {
    if (phase === 6 && letterOpened) {
      let index = 0;
      setDisplayedText('');
      const intervalId = setInterval(() => {
        setDisplayedText(fullLetterText.slice(0, index + 1));
        index++;
        if (index >= fullLetterText.length) {
          clearInterval(intervalId);
        }
      }, 50); // typing speed
      return () => clearInterval(intervalId);
    }
  }, [phase, letterOpened]);

  const NEXT_BIRTHDAY = new Date('2026-08-21T00:00:00');

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();

      // Calculate time remaining until next birthday
      let diffLeft = NEXT_BIRTHDAY - now;
      if (diffLeft < 0) diffLeft = 0;

      const days = Math.floor(diffLeft / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffLeft % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffLeft % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, minutes, seconds });

      // Calculate time since birth
      const diffSince = now - BIRTH_DATE;
      const sinceYears = Math.floor(diffSince / (1000 * 60 * 60 * 24 * 365.25));
      const totalDays = Math.floor(diffSince / (1000 * 60 * 60 * 24));
      const totalHours = Math.floor(diffSince / (1000 * 60 * 60));
      const totalMinutes = Math.floor(diffSince / (1000 * 60));
      const sinceSeconds = Math.floor((diffSince % (1000 * 60)) / 1000);
      setTimeSince({ years: sinceYears, days: totalDays, hours: totalHours, minutes: totalMinutes, seconds: sinceSeconds });

      // Current time for lock screen
      let hoursStr = now.getHours().toString().padStart(2, '0');
      let minStr = now.getMinutes().toString().padStart(2, '0');
      setCurrentTimeStr(`${hoursStr}:${minStr}`);
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const photos = [
    { url: '/first-meet.jpeg', text: 'Our First Meet To My Love✨' },
    { url: '/unforgateble-moment.jpeg', text: 'Unforgettable Moments ✨' },
    { url: '/always-smiling.jpeg', text: 'Always Smiling 💖' }
  ];

  const nextPhoto = () => {
    setCurrentPhoto((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentPhoto((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleGiftClick = () => {
    if (heartFloating) return;
    setHeartFloating(true);
    setTimeout(() => {
      setGiftState('passcode');
    }, 2000); // Wait 2s for heart to float up
  };

  const handleKeypad = (val) => {
    if (pinError) setPinError(false);

    if (val === 'back') {
      setPin(prev => prev.slice(0, -1));
    } else {
      const newPin = pin + val;
      if (newPin.length <= 4) {
        setPin(newPin);
        if (newPin.length === 4) {
          if (newPin === '3121') {
            setTimeout(() => setPhase(2), 500);
          } else {
            setPinError(true);
            setTimeout(() => setPin(''), 1000); // Clear after error
          }
        }
      }
    }
  };

  const handleRestart = () => {
    setPhase(0);
    setGiftState('gift');
    setPin('');
    setPinError(false);
    setHeartFloating(false);
    setCurrentPhoto(0);
    setPoppedBalloons([]);
    setActiveWish('');
    setScratchRevealed(false);
    setLetterOpened(false);
    setDisplayedText('');
  };

  return (
    <div className="app-container">
      {/* Magical Background Elements */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      {/* Background Particles Globally */}
      <div className="particles">
        {BACKGROUND_DOTS.map((style, i) => (
          <div key={`dot-${i}`} className="particle dot" style={style} />
        ))}
        {BACKGROUND_HEARTS.map((style, i) => (
          <div key={`heart-${i}`} className="particle heart" style={style} />
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        {showCountdown ? (
          <Countdown onComplete={() => setShowCountdown(false)} />
        ) : (
          <AnimatePresence mode="wait">
            {/* Phase 1: The Gift & Passcode */}
            {phase === 1 && (
              <motion.div
                key="phase1"
                className="screen"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                {giftState === 'gift' ? (
                  <div className="gift-container" style={{ textAlign: 'center', width: '100%', maxWidth: '500px', margin: '0 auto', padding: '20px' }}>
                    <p style={{ color: '#aaa', letterSpacing: '3px', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '8px' }}>Someone crafted something magical</p>
                    <p style={{ color: '#aaa', letterSpacing: '3px', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '25px' }}>For</p>
                    <h1 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#fff', fontSize: '5rem', marginBottom: '10px', textShadow: '0 5px 15px rgba(0,0,0,0.5)' }}>Tejal</h1>

                    {/* The Magic Begins Countdown */}
                    <div style={{
                      margin: '40px auto',
                      padding: '30px 20px',
                      background: 'rgba(30, 15, 20, 0.4)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '20px',
                      border: '1px solid rgba(255, 75, 114, 0.2)',
                      boxShadow: '0 15px 35px rgba(0,0,0,0.4)'
                    }}>
                      <h2 style={{ fontFamily: "'Dancing Script', cursive", color: '#ff4b72', fontSize: '2.5rem', marginBottom: '25px', textShadow: '0 2px 10px rgba(255, 75, 114, 0.3)' }}>The Magic Begins...</h2>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        {[
                          { label: 'DAYS', value: timeLeft.days },
                          { label: 'HOURS', value: timeLeft.hours },
                          { label: 'MINUTES', value: timeLeft.minutes },
                          { label: 'SECONDS', value: timeLeft.seconds }
                        ].map((item, idx) => (
                          <div key={idx} style={{
                            background: 'rgba(0, 0, 0, 0.4)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '15px',
                            padding: '15px 10px',
                            width: '75px',
                            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)'
                          }}>
                            <div style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '5px', fontVariantNumeric: 'tabular-nums' }}>
                              <AnimatedNumber value={item.value} />
                            </div>
                            <div style={{ color: '#aaa', fontSize: '0.6rem', letterSpacing: '1.5px' }}>{item.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                      <button
                        className="btn-next"
                        onClick={startMusicAndProceed}
                        style={{
                          background: 'linear-gradient(45deg, #ff4b72, #ff7695)',
                          border: 'none',
                          color: '#fff',
                          padding: '15px 40px',
                          borderRadius: '30px',
                          fontSize: '1.1rem',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          boxShadow: '0 10px 25px rgba(255, 75, 114, 0.5)',
                          margin: 0,
                          letterSpacing: '1px'
                        }}
                      >
                        Tap to Open <span style={{ marginLeft: '8px' }}>❤</span>
                      </button>
                      <button
                        onClick={startMusicAndProceed}
                        style={{
                          background: 'transparent',
                          border: '1px solid rgba(255,255,255,0.2)',
                          color: '#bbb',
                          padding: '10px 25px',
                          borderRadius: '30px',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          letterSpacing: '1px'
                        }}
                        onMouseOver={(e) => { e.target.style.background = 'rgba(255,255,255,0.1)'; e.target.style.color = '#fff'; }}
                        onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#bbb'; }}
                      >
                        Can't wait, peek now 👀
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="passcode-container">
                    <div className="clock">{currentTimeStr}</div>
                    <div className="clock-subtitle">Birthday Surprise ❤️</div>
                    <div className="lock-icon-container">
                      <Lock className="lock-icon" size={24} color="var(--secondary)" />
                    </div>
                    <h2 className="passcode-title">Enter the secret code 🗝️</h2>


                    <div className={`pin-dots ${pinError ? 'error' : ''}`}>
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className={`dot ${i < pin.length ? 'filled' : ''}`} />
                      ))}
                    </div>
                    <div style={{ height: '20px', marginBottom: '20px' }}>
                      {pinError && <p className="pin-error-text">Wrong code! Try again</p>}
                    </div>

                    <div className="keypad">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <button key={num} className="keypad-btn" onClick={() => handleKeypad(num.toString())}>
                          {num}
                        </button>
                      ))}
                      <button className="keypad-btn empty"></button>
                      <button className="keypad-btn" onClick={() => handleKeypad('0')}>0</button>
                      <button className="keypad-btn" onClick={() => handleKeypad('back')}>
                        <Delete size={20} />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Phase 2: The Reveal */}
            {phase === 2 && (
              <motion.div
                key="phase2"
                className="screen"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.8, type: 'spring' }}
              >
                {/* Confetti Container */}
                <div className="confetti-container">
                  {[...Array(80)].map((_, i) => (
                    <div
                      key={i}
                      className={`confetti ${confettiShapes[i % 2]}`}
                      style={{
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`,
                        animationDuration: `${3 + Math.random() * 4}s`,
                        backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                        width: `${Math.random() * 8 + 6}px`,
                        height: `${Math.random() * 8 + 6}px`
                      }}
                    />
                  ))}
                </div>

                <h1 className="reveal-title" style={{ fontFamily: 'Dancing Script, cursive', fontSize: '4rem', color: '#ff4b72', fontWeight: 'bold' }}>Happy Birthday Cutiepiee</h1>
                <h2 className="reveal-date" style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1rem', color: '#fff', letterSpacing: '1px', textTransform: 'none', marginBottom: '30px' }}>The World Has Been Better Since 💖</h2>

                <div className="stats-grid" style={{ gap: '15px 30px', maxWidth: '400px', marginBottom: '20px' }}>
                  {[
                    { label: 'YEARS', value: timeSince.years.toLocaleString() },
                    { label: 'DAYS', value: timeSince.days.toLocaleString() },
                    { label: 'HOURS', value: timeSince.hours.toLocaleString() },
                    { label: 'MINUTES', value: timeSince.minutes.toLocaleString() }
                  ].map((stat, i) => (
                    <div key={i} className="stat-box" style={{ background: 'transparent', border: 'none', padding: '0', flex: '1 1 40%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span className="stat-value" style={{ color: '#f3e1a2', fontSize: '2.2rem', fontFamily: 'Poppins, sans-serif', fontVariantNumeric: 'tabular-nums' }}>
                        <AnimatedNumber value={stat.value} />
                      </span>
                      <span className="stat-label" style={{ color: '#aaaaaa', fontSize: '0.7rem', marginTop: '5px' }}>{stat.label}</span>
                    </div>
                  ))}
                </div>

                <motion.img
                  src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f382/512.gif"
                  alt="Animated Birthday Cake"
                  style={{ width: '220px', height: 'auto', marginBottom: '20px', filter: 'drop-shadow(0 10px 15px rgba(255,75,114,0.3))' }}
                  animate={{ y: [0, -15, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                />

                <button className="btn-next" style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', padding: '8px 20px', borderRadius: '20px', fontSize: '0.9rem', marginBottom: '20px', marginTop: '0' }} onClick={() => { }}>
                  💡 Relight
                </button>

                <button className="btn-open" style={{ borderRadius: '30px', padding: '12px 30px', fontSize: '1rem', border: '1px solid rgba(255, 75, 114, 0.5)' }} onClick={() => setPhase(3)}>
                  See Our Memories 🌸
                </button>
              </motion.div>
            )}

            {/* Phase 3: Memories Carousel */}
            {phase === 3 && (
              <motion.div
                key="phase3"
                className="screen"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, y: -100 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="memories-title">Cute Memories 💖</h2>

                <div className="carousel-container">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPhoto}
                      className="carousel-card"
                      initial={{ opacity: 0, rotateY: -90 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={{ opacity: 0, rotateY: 90 }}
                      transition={{ duration: 0.5 }}
                    >
                      <img src={photos[currentPhoto].url} alt="Memory" className="carousel-image" />
                      <p className="carousel-text">{photos[currentPhoto].text}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="carousel-controls">
                  <button className="btn-open" style={{ padding: '10px 20px' }} onClick={prevPhoto}>
                    <ChevronLeft size={24} />
                  </button>
                  <button className="btn-next" style={{ margin: 0 }} onClick={() => setPhase(4)}>
                    Next Surprise ✨
                  </button>
                  <button className="btn-open" style={{ padding: '10px 20px' }} onClick={nextPhoto}>
                    <ChevronRight size={24} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Phase 4: Pop the Wishes */}
            {phase === 4 && (
              <motion.div
                key="phase4"
                className="screen"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -100 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="memories-title" style={{ marginBottom: '10px' }}>Pop the Wishes 🎈</h2>
                <p className="passcode-subtitle" style={{ marginBottom: '40px' }}>Tap each balloon to reveal a little wish</p>

                <div className="balloons-container">
                  {wishes.map((wish, i) => (
                    <div key={i} className="balloon-wrapper" onClick={() => handlePop(i)}>
                      <AnimatePresence>
                        {!poppedBalloons.includes(i) && (
                          <motion.div
                            key="balloon"
                            className="balloon"
                            style={{ backgroundColor: balloonColors[i] }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="balloon-string"></div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>

                <div style={{ height: '70px', marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AnimatePresence mode="wait">
                    {activeWish && (
                      <motion.div
                        key={activeWish}
                        className="active-wish-box"
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                      >
                        {activeWish}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="popped-counter" style={{ marginTop: '20px', border: '1px solid rgba(255,255,255,0.2)', padding: '10px 20px', borderRadius: '20px', color: '#fff', fontSize: '0.9rem' }}>
                  Popped {poppedBalloons.length}/6
                </div>

                <AnimatePresence>
                  {poppedBalloons.length === 6 && (
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="btn-next"
                      style={{ marginTop: '20px' }}
                      onClick={() => setPhase(5)}
                    >
                      One Last Surprise ✨
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Phase 5: Scratch Card Puzzle */}
            {phase === 5 && (
              <motion.div
                key="phase5"
                className="screen"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -100 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="memories-title" style={{ marginBottom: '10px' }}>One Last Surprise ✨</h2>
                <p className="passcode-subtitle" style={{ marginBottom: '40px' }}>You uncovered it! 💖</p>

                <ScratchCard onComplete={() => setScratchRevealed(true)}>
                  <img
                    src="/couple.jpg"
                    alt="Hidden Surprise"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </ScratchCard>

                <AnimatePresence>
                  {scratchRevealed ? (
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="btn-next"
                      style={{ marginTop: '30px' }}
                      onClick={() => setPhase(6)}
                    >
                      Read My Letter 💌
                    </motion.button>
                  ) : (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="btn-next"
                      style={{ marginTop: '30px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', padding: '10px 20px', fontSize: '0.9rem' }}
                      onClick={() => setPhase(6)}
                    >
                      Skip
                    </motion.button>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Phase 6: The Letter */}
            {phase === 6 && (
              <motion.div
                key="phase6"
                className="screen"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                {!letterOpened ? (
                  <div style={{ textAlign: 'center', cursor: 'pointer' }} onClick={() => setLetterOpened(true)}>
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{ width: '50px', height: '35px', background: 'rgba(255,255,255,0.9)', borderRadius: '8px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 5px 15px rgba(255, 75, 114, 0.3)' }}>
                        <Heart fill="#ff4b72" stroke="none" size={18} />
                      </div>
                    </div>
                    <h2 className="memories-title" style={{ fontSize: '2.2rem', marginBottom: '40px', textShadow: '0 0 15px rgba(255, 255, 255, 0.5)' }}>A Letter Just For You</h2>
                    <motion.div
                      className="envelope"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        width: '240px',
                        height: '160px',
                        background: 'linear-gradient(135deg, #f6e58d, #ffbe76)',
                        borderRadius: '12px',
                        margin: '0 auto',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
                        overflow: 'hidden'
                      }}
                    >
                      <div style={{ position: 'absolute', top: 0, left: 0, width: 0, height: 0, borderLeft: '120px solid transparent', borderRight: '120px solid transparent', borderTop: '85px solid rgba(0,0,0,0.1)' }}></div>

                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          x: '-50%',
                          y: '-50%',
                          width: '45px',
                          height: '45px',
                          background: 'radial-gradient(circle, #ff4b72, #d63031)',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 5px 15px rgba(255, 75, 114, 0.6)',
                          zIndex: 2,
                          border: '2px solid rgba(255,255,255,0.8)'
                        }}
                      >
                        <Heart fill="#fff" stroke="none" size={20} />
                      </motion.div>
                    </motion.div>
                    <p style={{ marginTop: '30px', color: '#fff', fontSize: '1rem', opacity: 0.8, letterSpacing: '2px', textTransform: 'uppercase' }}>Tap to open 💌</p>
                  </div>
                ) : (
                  <div className="letter-container" style={{
                    background: 'rgba(20, 10, 15, 0.4)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderRadius: '20px',
                    padding: '50px 30px 40px',
                    border: '1px solid rgba(255, 75, 114, 0.4)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.8), inset 0 0 30px rgba(255, 75, 114, 0.1)',
                    width: '90%',
                    maxWidth: '450px',
                    margin: '0 auto',
                    position: 'relative'
                  }}>
                    <div style={{ position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)', background: '#fff', borderRadius: '8px', padding: '8px 15px', boxShadow: '0 5px 20px rgba(255, 75, 114, 0.4)' }}>
                      <Heart fill="#ff4b72" stroke="none" size={24} />
                    </div>
                    <h2 className="memories-title letter-heading-mobile" style={{ fontSize: '1.6rem', marginBottom: '35px', textAlign: 'center', color: '#f6e58d', textShadow: '0 0 10px rgba(246, 229, 141, 0.3)' }}>A Letter Just For You</h2>
                    <div className="letter-body" style={{ fontFamily: "'Dancing Script', cursive", fontSize: '1.5rem', lineHeight: '1.9', textAlign: 'left', minHeight: '220px', color: '#ffffff', textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
                      <span className="letter-greeting-mobile" style={{ color: '#f6e58d', display: 'block', marginBottom: '15px', fontSize: '2rem', textShadow: '0 2px 5px rgba(0,0,0,0.5)' }}>My dearest,</span>
                      <div style={{ whiteSpace: 'pre-wrap' }}>
                        {displayedText}
                        {displayedText.length < fullLetterText.length && <span style={{ opacity: 0.5 }}>|</span>}
                      </div>
                    </div>

                    <AnimatePresence>
                      {displayedText.length === fullLetterText.length && (
                        <div style={{ textAlign: 'center' }}>
                          <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                            className="btn-next"
                            onClick={handleRestart}
                            style={{ marginTop: '40px', background: 'rgba(255, 75, 114, 0.2)', border: '1px solid #ff4b72', boxShadow: '0 0 15px rgba(255, 75, 114, 0.4)' }}
                          >
                            Relive the Magic ✨
                          </motion.button>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {/* Floating Audio Toggle Button */}
      {phase >= 1 && (
        <button
          onClick={toggleAudio}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'rgba(255, 75, 114, 0.2)',
            border: '1px solid rgba(255, 75, 114, 0.4)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 9999,
            boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
            backdropFilter: 'blur(10px)',
            transition: 'all 0.3s ease'
          }}
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
        </button>
      )}
    </div>
  );
}

export default App;
