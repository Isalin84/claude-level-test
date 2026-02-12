import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import SectionHeader from './components/SectionHeader';
import QuestionBlock from './components/QuestionBlock';
import ResultBlock from './components/ResultBlock';
import { sections, REQUIRED_QUESTIONS, getResult } from './data/questions';

// Flatten all questions in order with their section context
const allQuestions = sections.flatMap(s =>
  s.questions.map(q => ({ ...q, sectionTitle: s.title, sectionIndex: s.id - 1 }))
);
const totalRequired = REQUIRED_QUESTIONS.length;

function calcProgress(answers) {
  let answered = 0;
  for (const qid of REQUIRED_QUESTIONS) {
    if (answers[qid] && answers[qid].length > 0) answered++;
  }
  return (answered / totalRequired) * 100;
}

function calcScore(answers) {
  let total = 0;
  for (const q of allQuestions) {
    const ans = answers[q.id];
    if (ans && ans.length > 0) {
      total += ans.reduce((sum, a) => sum + a.value, 0);
    }
  }
  return total;
}

export default function App() {
  const [answers, setAnswers] = useState({});
  const [errors, setErrors] = useState([]);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);

  const handleChange = useCallback((qid, value) => {
    setAnswers(prev => ({ ...prev, [qid]: value }));
    setErrors(prev => prev.filter(e => e !== qid));
  }, []);

  const handleSubmit = () => {
    // Validate required questions
    const missing = REQUIRED_QUESTIONS.filter(qid => !answers[qid] || answers[qid].length === 0);
    if (missing.length > 0) {
      setErrors(missing);
      // Scroll to first error
      const firstMissing = allQuestions.find(q => missing.includes(q.id));
      if (firstMissing) {
        const el = document.getElementById(`q-${firstMissing.id}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const s = calcScore(answers);
    setScore(s);
    setResult(getResult(s));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setErrors([]);
    setResult(null);
    setScore(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const progress = calcProgress(answers);

  // Group questions by section for rendering
  return (
    <>
      {/* Aurora background blobs */}
      <div className="aurora-bg" aria-hidden="true">
        <div className="aurora-blob" />
        <div className="aurora-blob" />
        <div className="aurora-blob" />
      </div>

      <div className="container">
        <Header />

        <div style={{ padding: '16px 0 4px' }}>
          <ProgressBar progress={progress} />
          <div style={{
            textAlign: 'right',
            padding: '4px 28px 0',
            fontSize: '0.75em',
            color: '#9CA3AF',
            fontFamily: "'Montserrat', sans-serif",
          }}>
            {Math.round(progress)}% пройдено
          </div>
        </div>

        <div style={{ padding: '20px 30px 30px' }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{
              marginBottom: 24,
              color: '#1E3A5F',
              fontSize: '1em',
              lineHeight: 1.6,
              background: 'linear-gradient(90deg, rgba(212,175,55,0.05), transparent)',
              padding: '14px 16px',
              borderRadius: 8,
              borderLeft: '3px solid rgba(212,175,55,0.4)',
            }}
          >
            <strong>Инструкция:</strong> Ответьте честно на все вопросы. Выберите те варианты ответов,
            которые наиболее точно отражают ваш текущий опыт. Результаты помогут определить подходящую
            группу для обучения.
          </motion.p>

          <AnimatePresence>
            {!result && (
              <>
                {sections.map((section, si) => (
                  <div key={section.id}>
                    <SectionHeader title={section.title} index={si} />
                    {section.questions.map((q, qi) => {
                      // Global index for question numbering
                      const globalIndex = allQuestions.findIndex(aq => aq.id === q.id);
                      return (
                        <div id={`q-${q.id}`} key={q.id}>
                          <QuestionBlock
                            question={q}
                            index={globalIndex}
                            answers={answers}
                            onChange={handleChange}
                            hasError={errors.includes(q.id)}
                          />
                        </div>
                      );
                    })}
                  </div>
                ))}

                {/* Error message */}
                <AnimatePresence>
                  {errors.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        background: '#FEF2F2',
                        border: '1px solid #FECACA',
                        borderRadius: 8,
                        padding: '12px 16px',
                        color: '#DC2626',
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: '0.9em',
                        marginBottom: 20,
                      }}
                    >
                      ⚠️ Пожалуйста, ответьте на все обязательные вопросы (выделены красным)
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  onClick={handleSubmit}
                  whileHover={{ translateY: -3, boxShadow: '0 8px 24px rgba(212,175,55,0.6)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    background: 'linear-gradient(135deg, #D4AF37 0%, #FFD700 100%)',
                    color: '#0B1D3A',
                    border: 'none',
                    padding: '18px 44px',
                    fontSize: '1.05em',
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 800,
                    borderRadius: 12,
                    cursor: 'pointer',
                    display: 'block',
                    margin: '40px auto 10px',
                    boxShadow: '0 4px 15px rgba(212,175,55,0.4)',
                    letterSpacing: '0.5px',
                  }}
                >
                  📊 Узнать свой уровень
                </motion.button>
              </>
            )}
          </AnimatePresence>

          {result && (
            <ResultBlock score={score} result={result} onReset={handleReset} />
          )}
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            background: '#0B1D3A',
            color: '#F5DEB3',
            padding: '20px',
            textAlign: 'center',
            fontSize: '0.88em',
          }}
        >
          <p>
            <strong style={{ fontFamily: "'Montserrat', sans-serif", color: '#D4AF37' }}>
              BEST PRACTICE
            </strong>{' '}
            — ИИ помогает сделать ваше производство безопаснее и эффективнее
          </p>
          <p style={{ marginTop: 8 }}>
            Эксперт: Иван Салин |{' '}
            <a href="https://salinsafety.ru" style={{ color: '#D4AF37', textDecoration: 'none' }}>
              salinsafety.ru
            </a>
          </p>
        </motion.footer>
      </div>
    </>
  );
}
