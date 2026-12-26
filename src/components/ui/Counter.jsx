import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

export default function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const target = parseInt(value, 10)
  const suffix = String(value).replace(/[0-9]/g, '')
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, target, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => controls.stop()
  }, [inView, target])

  return <span ref={ref}>{n}{suffix}</span>
}
