import { motion } from 'framer-motion';

const LOGO_URL = 'https://raw.githubusercontent.com/Isalin84/assets/main/media/LogoBP_YellowCircle.png';

export default function Header() {
  return (
    <motion.div
      className="header"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        background: 'linear-gradient(135deg, #0B1D3A 0%, #1E3A5F 100%)',
        color: 'white',
        padding: '36px 30px 30px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated glow orbs */}
      <motion.div
        style={{
          position: 'absolute',
          top: '-50%',
          right: '-5%',
          width: 280,
          height: 280,
          background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={{
          position: 'absolute',
          bottom: '-30%',
          left: '-5%',
          width: 200,
          height: 200,
          background: 'radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Logo + Title row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, position: 'relative', zIndex: 1 }}>
        <motion.img
          src={LOGO_URL}
          alt="Best Practice Logo"
          style={{ width: 64, height: 64, objectFit: 'contain', flexShrink: 0 }}
          initial={{ opacity: 0, rotate: -15, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'backOut', delay: 0.2 }}
          whileHover={{ rotate: 5, scale: 1.1 }}
        />
        <div>
          <motion.h1
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 'clamp(1.3em, 3.5vw, 2em)',
              color: '#D4AF37',
              textShadow: '0 2px 10px rgba(212,175,55,0.3)',
              marginBottom: 6,
              lineHeight: 1.2,
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Определение уровня владения Claude
          </motion.h1>
          <motion.p
            style={{ fontSize: '1em', color: '#F5DEB3', marginBottom: 4 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Тренинг для руководителей
          </motion.p>
          <motion.p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              color: '#D4AF37',
              fontSize: '0.8em',
              letterSpacing: '3px',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            BEST PRACTICE
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
