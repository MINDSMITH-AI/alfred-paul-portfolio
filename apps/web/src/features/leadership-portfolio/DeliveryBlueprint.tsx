import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../shared/hooks/useReducedMotion'
import { drawFactory, stationPositions } from './factory'
import { portfolio } from './portfolio.data'

const { stages } = portfolio
const heroEntrance = { opacity: 0, y: 12 }
const stageEntrance = { opacity: 0.4, y: 4 }
const settled = { opacity: 1, y: 0 }
const stageTransition = { duration: 0.22, ease: 'easeOut' } as const

export function DeliveryBlueprint({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion()
  const canvas = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)
  const stage = stages[active]
  const finished = active === stages.length - 1
  const [stationX, stationY] = stationPositions[active]

  useEffect(() => {
    const redraw = () => {
      if (canvas.current) drawFactory(canvas.current, active)
    }
    redraw()
    window.addEventListener('resize', redraw)
    return () => window.removeEventListener('resize', redraw)
  }, [active])

  useEffect(() => {
    if (!playing || finished) return
    const timer = window.setTimeout(() => {
      setActive(active + 1)
      if (active + 1 === stages.length - 1) setPlaying(false)
    }, 3600)
    const pauseInBackground = () => {
      if (document.hidden) {
        setPlaying(false)
        setPaused(true)
      }
    }
    document.addEventListener('visibilitychange', pauseInBackground)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', pauseInBackground)
    }
  }, [active, playing, finished])

  function chooseStation(index: number) {
    setPlaying(false)
    setPaused(false)
    setActive(index)
  }

  function toggleWalkthrough() {
    if (playing) {
      setPaused(true)
      setPlaying(false)
      return
    }
    if (finished) setActive(0)
    setPaused(false)
    setPlaying(true)
  }

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <motion.div
          className="hero-copy"
          initial={reducedMotion ? false : heroEntrance}
          animate={settled}
          transition={{ duration: reducedMotion ? 0 : 0.42, ease: 'easeOut' }}
        >
          {children}
        </motion.div>
        <motion.figure
          className={playing ? 'factory-map is-playing' : 'factory-map'}
          initial={reducedMotion ? false : heroEntrance}
          animate={settled}
          transition={{
            duration: reducedMotion ? 0 : 0.5,
            delay: reducedMotion ? 0 : 0.08,
            ease: 'easeOut',
          }}
        >
          <figcaption>
            <span>Engineering delivery blueprint</span>
            <span>Interactive schematic</span>
          </figcaption>
          <div className="map-art">
            <canvas ref={canvas} height={372} width={700} aria-hidden="true" />
            {stages.map(({ name }, index) => {
              const [x, y] = stationPositions[index]
              return (
                <button
                  className="station-hit"
                  key={name}
                  type="button"
                  style={{
                    left: (279 + x - y) / 7 + '%',
                    top: (49 + 0.43 * (x + y + 63)) / 3.72 + '%',
                  }}
                  aria-label={name + ' station'}
                  aria-pressed={active === index}
                  onClick={() => chooseStation(index)}
                />
              )
            })}
            <span
              className="station-pulse"
              aria-hidden="true"
              style={{
                left: (270 + stationX - stationY) / 7 + '%',
                top: (57 + 0.43 * (stationX + stationY + 110)) / 3.72 + '%',
              }}
            />
          </div>
          <div className="map-foot">
            <span>Selected stage</span>
            <span>Industrial automation inspired</span>
          </div>
        </motion.figure>
      </div>
      <div id="workflow" className="shell workflow">
        <div className="workflow-head">
          <h2>How I deliver software with AI</h2>
          <button
            className="button compact"
            type="button"
            onClick={toggleWalkthrough}
          >
            {playing
              ? 'Pause walkthrough'
              : finished
                ? 'Replay walkthrough'
                : paused
                  ? 'Resume walkthrough'
                  : 'Play walkthrough'}
          </button>
        </div>
        <div className="workflow-stages" aria-label="Delivery stages">
          {stages.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={index === active}
              onClick={() => chooseStation(index)}
            >
              <span aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              {name}
            </button>
          ))}
        </div>
        <div className="workflow-progress" aria-hidden="true">
          <span style={{ width: (100 * (active + 1)) / stages.length + '%' }} />
        </div>
        <div className="stage-detail" aria-live="polite" aria-atomic="true">
          <motion.div
            key={stage.name}
            initial={reducedMotion ? false : stageEntrance}
            animate={settled}
            transition={reducedMotion ? { duration: 0 } : stageTransition}
          >
            <span className="label">{stage.owner}</span>
            <h3>{stage.title}</h3>
          </motion.div>
          <motion.p
            key={stage.name + '-description'}
            initial={reducedMotion ? false : stageEntrance}
            animate={settled}
            transition={reducedMotion ? { duration: 0 } : stageTransition}
          >
            {stage.description}
          </motion.p>
          <a
            className="text-link"
            href={
              stage.target.startsWith('note-')
                ? '/ai-lab/' + stage.target.slice(5) + '/'
                : '#' + stage.target
            }
          >
            {stage.label}
          </a>
        </div>
      </div>
    </section>
  )
}
