import { motion } from 'framer-motion';

export default function SectionHeader({ title, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      style={{
        background: 'linear-gradient(90deg, #0B1D3A 0%, #1E3A5F 100%)',
        color: 'white',
        padding: '14px 20px',
        margin: '30px -30px 20px -30px',
        fontFamily: "'Montserrat', sans-serif",
        fontSize: '1.1em',
        fontWeight: 700,
        position: 'relative',
        letterSpacing: '0.5px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      {/* Gold accent bar */}
      <div style={{
        position: 'absolute',
        left: 0,
        bottom: 0,
        width: 60,
        height: 3,
        background: '#D4AF37',
      }} />
      {/* Section number circle */}
      <div style={{
        background: 'rgba(212,175,55,0.2)',
        border: '1px solid rgba(212,175,55,0.4)',
        borderRadius: '50%',
        width: 28,
        height: 28,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.85em',
        color: '#D4AF37',
        fontWeight: 800,
        flexShrink: 0,
      }}>
        {index + 1}
      </div>
      {title.replace(/^Блок \d+: /, '')}
    </motion.div>
  );
}
