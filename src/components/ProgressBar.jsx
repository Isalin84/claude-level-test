import { motion } from 'framer-motion';

export default function ProgressBar({ progress }) {
  return (
    <div style={{
      background: 'white',
      height: 10,
      margin: '0 28px',
      borderRadius: 5,
      overflow: 'hidden',
      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.08)',
      position: 'relative',
      zIndex: 1,
    }}>
      <motion.div
        style={{
          height: '100%',
          background: 'linear-gradient(90deg, #D4AF37 0%, #FFD700 100%)',
          borderRadius: 5,
          boxShadow: '0 0 12px rgba(212,175,55,0.6)',
          transformOrigin: 'left',
        }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />
      {progress > 0 && (
        <motion.span
          style={{
            position: 'absolute',
            right: 8,
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '0.65em',
            fontFamily: "'Montserrat', sans-serif",
            color: progress < 80 ? '#999' : '#0B1D3A',
            fontWeight: 700,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {Math.round(progress)}%
        </motion.span>
      )}
    </div>
  );
}
