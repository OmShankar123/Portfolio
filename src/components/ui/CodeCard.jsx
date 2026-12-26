import { motion } from 'framer-motion'
import data from '../../data/cv.json'

const lines = [
  [['k', 'const '], ['v', 'developer'], ['p', ' = {']],
  [['i', '  name'], ['p', ': '], ['s', `"${data.personal.name}"`], ['p', ',']],
  [['i', '  role'], ['p', ': '], ['s', `"${data.personal.role}"`], ['p', ',']],
  [['i', '  stack'], ['p', ': ['], ['s', '"React"'], ['p', ', '], ['s', '"Next.js"'], ['p', ', '], ['s', '"Node"'], ['p', '],']],
  [['i', '  ai'], ['p', ': ['], ['s', '"Claude"'], ['p', ', '], ['s', '"Antigravity"'], ['p', '],']],
  [['i', '  openTo'], ['p', ': ['], ...data.personal.openTo.flatMap((c, i) => [...(i ? [['p', ', ']] : []), ['s', `"${c}"`]]), ['p', '],']],
  [['p', '}']],
]

export default function CodeCard() {
  return (
    <motion.div
      className="code-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.8 }}
    >
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="code-card-bar">
          <span /><span /><span />
          <em>developer.js</em>
        </div>
        <pre className="code-card-body">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.18 }}
            >
              {line.map(([c, t], j) => <span key={j} className={`tok-${c}`}>{t}</span>)}
            </motion.div>
          ))}
          <span className="caret" />
        </pre>
      </motion.div>
    </motion.div>
  )
}
