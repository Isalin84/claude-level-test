import { motion } from 'framer-motion';

export default function QuestionBlock({ question, index, answers, onChange, hasError }) {
  const { id, type, text, options } = question;

  const handleChange = (optionIndex, value, checked) => {
    if (type === 'radio') {
      onChange(id, [{ index: optionIndex, value }]);
    } else {
      const current = answers[id] || [];
      let updated;
      if (checked) {
        updated = [...current, { index: optionIndex, value }];
      } else {
        updated = current.filter(a => a.index !== optionIndex);
      }
      onChange(id, updated);
    }
  };

  const isOptionSelected = (optionIndex) => {
    const ans = answers[id];
    if (!ans || ans.length === 0) return false;
    return ans.some(a => a.index === optionIndex);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ x: 5 }}
      style={{
        background: 'white',
        padding: '22px 20px',
        marginBottom: 16,
        borderRadius: 12,
        borderLeft: `4px solid ${hasError ? '#ef4444' : '#D4AF37'}`,
        boxShadow: hasError
          ? '0 2px 8px rgba(239,68,68,0.15)'
          : '0 2px 8px rgba(0,0,0,0.05)',
        transition: 'box-shadow 0.2s',
        cursor: 'default',
      }}
    >
      {/* Question title */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        marginBottom: 14,
        gap: 12,
      }}>
        <motion.div
          style={{
            background: hasError
              ? '#ef4444'
              : 'linear-gradient(135deg, #D4AF37 0%, #FFD700 100%)',
            color: hasError ? 'white' : '#0B1D3A',
            width: 30,
            height: 30,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontSize: '0.85em',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700,
            boxShadow: '0 2px 6px rgba(212,175,55,0.3)',
          }}
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          {index + 1}
        </motion.div>
        <span style={{
          fontFamily: "'Montserrat', sans-serif",
          color: '#0B1D3A',
          fontSize: '0.98em',
          fontWeight: 700,
          lineHeight: 1.4,
        }}>
          {text}
        </span>
      </div>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {options.map((opt, i) => {
          const selected = isOptionSelected(i);
          return (
            <motion.label
              key={i}
              whileHover={{ x: 4, backgroundColor: '#fff' }}
              whileTap={{ scale: 0.98 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '11px 14px',
                border: `2px solid ${selected ? '#D4AF37' : '#e5e7eb'}`,
                borderRadius: 8,
                cursor: 'pointer',
                background: selected
                  ? 'linear-gradient(90deg, rgba(212,175,55,0.1) 0%, rgba(212,175,55,0.05) 100%)'
                  : '#fafafa',
                boxShadow: selected ? '0 2px 6px rgba(212,175,55,0.15)' : 'none',
                transition: 'border-color 0.2s, background 0.2s',
                userSelect: 'none',
              }}
            >
              <input
                type={type}
                name={id}
                checked={selected}
                onChange={e => handleChange(i, opt.value, e.target.checked)}
                style={{ cursor: 'pointer', accentColor: '#D4AF37', width: 16, height: 16, flexShrink: 0 }}
              />
              <span style={{
                fontSize: '0.92em',
                color: selected ? '#0B1D3A' : '#4B5563',
                fontWeight: selected ? 600 : 400,
                lineHeight: 1.4,
              }}>
                {opt.label}
              </span>
            </motion.label>
          );
        })}
      </div>
    </motion.div>
  );
}
