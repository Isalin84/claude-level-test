import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';

const FANFARE_URL = 'https://raw.githubusercontent.com/Isalin84/assets/main/media/fanfare.mp3';

const groupColors = {
  beginner: { bg: 'linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%)', text: 'white' },
  intermediate: { bg: 'linear-gradient(135deg, #FF9800 0%, #FFA726 100%)', text: 'white' },
  advanced: { bg: 'linear-gradient(135deg, #D4AF37 0%, #FFD700 100%)', text: '#0B1D3A' },
};

function CountUpScore({ target }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const step = Math.ceil(target / (duration / 30));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [target]);

  return <>{count}</>;
}

export default function ResultBlock({ score, result, onReset }) {
  const audioRef = useRef(null);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [showConfetti, setShowConfetti] = useState(true);
  const colors = groupColors[result.group] || groupColors.intermediate;

  useEffect(() => {
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Play fanfare
  useEffect(() => {
    const audio = new Audio(FANFARE_URL);
    audio.volume = 0.7;
    audioRef.current = audio;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // autoplay blocked — ignore silently
      });
    }
    // Stop confetti after 7s
    const timer = setTimeout(() => setShowConfetti(false), 7000);
    return () => {
      audio.pause();
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={250}
          colors={['#D4AF37', '#FFD700', '#FFF8DC', '#0B1D3A', '#1E3A5F', '#4CAF50']}
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 999, pointerEvents: 'none' }}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'backOut' }}
        style={{
          background: 'white',
          padding: '30px 24px',
          margin: '20px 0',
          borderRadius: 16,
          border: '3px solid #D4AF37',
          boxShadow: '0 8px 32px rgba(212,175,55,0.25)',
        }}
      >
        {/* Score */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <motion.div
            style={{
              fontSize: 'clamp(2.5em, 8vw, 3.5em)',
              fontFamily: "'Montserrat', sans-serif",
              color: '#D4AF37',
              textShadow: '0 2px 10px rgba(212,175,55,0.3)',
              lineHeight: 1,
              marginBottom: 6,
            }}
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'backOut' }}
          >
            <CountUpScore target={score} />
          </motion.div>
          <div style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '0.9em',
            color: '#999',
            letterSpacing: '2px',
            textTransform: 'uppercase',
          }}>
            баллов
          </div>
        </div>

        {/* Group badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
          style={{ textAlign: 'center', marginBottom: 24 }}
        >
          <span style={{
            display: 'inline-block',
            padding: '14px 28px',
            borderRadius: 50,
            background: colors.bg,
            color: colors.text,
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 'clamp(1em, 3vw, 1.2em)',
            fontWeight: 800,
            boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
            letterSpacing: '0.5px',
          }}>
            {result.badge}
          </span>
        </motion.div>

        {/* Profile / recommendation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            background: '#f8f9fa',
            padding: '20px',
            borderRadius: 10,
            borderLeft: '4px solid #1E3A5F',
            marginBottom: 16,
          }}
        >
          {result.profile && (
            <>
              <h3 style={{
                fontFamily: "'Montserrat', sans-serif",
                color: '#0B1D3A',
                marginBottom: 12,
                fontSize: '1em',
              }}>
                Ваш профиль:
              </h3>
              <ul style={{ marginLeft: 20, marginBottom: 20 }}>
                {result.profile.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + i * 0.08 }}
                    style={{ marginBottom: 6, color: '#374151', fontSize: '0.93em', lineHeight: 1.5 }}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </>
          )}

          <h3 style={{
            fontFamily: "'Montserrat', sans-serif",
            color: '#0B1D3A',
            marginBottom: 12,
            fontSize: '1em',
          }}>
            {result.learnTitle}
          </h3>
          <ul style={{ marginLeft: 20 }}>
            {result.learn.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + i * 0.08 }}
                style={{ marginBottom: 6, color: '#374151', fontSize: '0.93em', lineHeight: 1.5 }}
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Buttons */}
        <div style={{ textAlign: 'center', marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <motion.button
            whileHover={{ translateY: -2, boxShadow: '0 6px 16px rgba(30,58,95,0.3)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => window.print()}
            style={{
              background: '#1E3A5F',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: 8,
              cursor: 'pointer',
              fontFamily: "'Lora', serif",
              fontSize: '0.9em',
            }}
          >
            🖨️ Сохранить результат
          </motion.button>
          <motion.button
            whileHover={{ translateY: -2, boxShadow: '0 6px 16px rgba(212,175,55,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={onReset}
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #FFD700 100%)',
              color: '#0B1D3A',
              border: 'none',
              padding: '12px 24px',
              borderRadius: 8,
              cursor: 'pointer',
              fontFamily: "'Lora', serif",
              fontWeight: 700,
              fontSize: '0.9em',
            }}
          >
            🔄 Пройти тест заново
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}
