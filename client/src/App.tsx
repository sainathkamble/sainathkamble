import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'
import Experience from './scene/experience'
import './App.css'

const chapters = [
  {
    year: '2025',
    title: 'Started building what I love',
    text: 'Stated building a real-time data streaming app for F1 nerds for the passion of motorsports and the love of coding. This is where I started to learn React, Typescript, Redis, Node.js. and MongoDB',
  },
  {
    year: '2026',
    title: 'Got into fitness',
    text: 'Begin to work on my body not just physical appearance but building endurance',
  },
]

const apps = [
  { id: 'finder', label: 'Finder', icon: 'F' },
  { id: 'notes', label: 'Notes', icon: 'N' },
  { id: 'terminal', label: 'Terminal', icon: '>_' },
  { id: 'settings', label: 'Settings', icon: '⚙' },
  { id: 'music', label: 'Music', icon: '♪' },
  { id: 'reaction', label: 'F1 Lights', icon: '●' },
]

type Track = {
  id: string
  title: string
  artist: string
  previewUrl: string
  storeUrl: string
}

const homeTrack: Track = {
  id: 'takane-no-hanako-san',
  title: 'Takane no Hanako-san',
  artist: 'back number',
  previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f6/b6/fe/f6b6fe11-9f5a-873b-db32-01f740bf4638/mzaf_13869072379295359407.plus.aac.p.m4a',
  storeUrl: 'https://music.apple.com/jp/album/%E9%AB%98%E5%B6%BA%E3%81%AE%E8%8A%B1%E5%AD%90%E3%81%95%E3%82%93/1451577721?i=1451577752',
}

const macTracks: Track[] = [
  {
    id: 'let-it-happen',
    title: 'Let It Happen',
    artist: 'Tame Impala',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/77/68/1f/77681ffc-56e6-813c-e1bc-d94a9b5893c1/mzaf_570579359857462588.plus.aac.p.m4a',
    storeUrl: 'https://music.apple.com/us/album/let-it-happen/1440838039?i=1440838060',
  },
  {
    id: '505',
    title: '505',
    artist: 'Arctic Monkeys',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d1/0d/ab/d10dabc8-cceb-e718-401f-01516b009460/mzaf_13845311225859403599.plus.aac.p.m4a',
    storeUrl: 'https://music.apple.com/us/album/505/251499221?i=251499791',
  },
  {
    id: 'earrings',
    title: 'Earrings',
    artist: 'Malcolm Todd',
    previewUrl: 'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d4/97/06/d4970622-b87b-9af3-b375-21af92396852/mzaf_1443470814230920096.plus.aac.p.m4a',
    storeUrl: 'https://music.apple.com/us/album/earrings/1738257523?i=1738257931',
  },
]

function AppLoader({ onReady }: { onReady: () => void }) {
  const { active, progress } = useProgress()

  useEffect(() => {
    if (!active && progress >= 100) onReady()
  }, [active, onReady, progress])

  return (
    <div className="loader-pill">
      <span className="loader-dot" />
      Setting up the room, {Math.round(progress)}%
    </div>
  )
}

function StoryRail({
  active,
  onSelect,
}: {
  active: number
  onSelect: (index: number) => void
}) {
  return (
    <nav className="story-rail glass" aria-label="Story timeline">
      <button className={active === -1 ? 'home-stop active' : 'home-stop'} onClick={() => onSelect(-1)}>
        <span>⌂</span> home
      </button>
      <span className="rail-label">move through the story</span>
      <div className="rail-track">
        {chapters.map((chapter, index) => (
          <button
            key={chapter.year}
            className={active === index ? 'rail-stop active' : 'rail-stop'}
            onClick={() => onSelect(index)}
            aria-label={`Go to ${chapter.year}: ${chapter.title}`}
            aria-current={active === index ? 'step' : undefined}
          >
            <span className="rail-dot" />
            <span className="rail-year">{chapter.year}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

function FinderApp() {
  const projects = [
    ['F1Sync', 'React · F1 APIs', 'Formula One companion', 'https://f1sync.vercel.app'],
  ]
  return (
    <div className="app-content project-grid">
      {projects.map(([name, stack, note, link]) => (
        <article className="project-card" key={name}>
          <span className="project-index">↗</span>
          <h3>{name}</h3>
          <p>{note}</p>
          <small>{stack}</small>
          {link && (
            <a className="project-link" href={link} target="_blank" rel="noreferrer">
              Open project
            </a>
          )}
        </article>
      ))}
    </div>
  )
}

function NotesApp() {
  return (
    <div className="app-content notes-layout">
      <aside>
        <button className="note-folder active">about me</button>
        <button className="note-folder">training log</button>
        <button className="note-folder">favourite moments</button>
      </aside>
      <article>
        <h2>hey, I’m Sainath</h2>
        <p>My world has a few constants: code, running, strength training, and Formula One.</p>
        <p>Strength training has become more than fitness. It has started building discipline and endurance — the same habits I bring into every project.</p>
        <div className="note-links">
          <a href="https://f1sync.vercel.app" target="_blank" rel="noreferrer">F1Sync ↗</a>
          <a href="https://www.strava.com/athletes/1186771013" target="_blank" rel="noreferrer">Strava profile ↗</a>
        </div>
      </article>
    </div>
  )
}

function TerminalApp() {
  const skills = ['React', 'TypeScript', 'React Native', 'Node.js', 'MongoDB', 'MySQL', 'Docker', 'Git', 'AWS', 'Python', 'Java', 'DSA']
  return (
    <div className="app-content terminal">
      <p><span>sainath@room</span>:~$ cat skills.txt</p>
      {skills.map((skill) => <p key={skill}><b>+</b> {skill}</p>)}
      <p><span>sainath@room</span>:~$ <i className="cursor" /></p>
    </div>
  )
}

function SettingsApp() {
  return (
    <div className="app-content settings-grid">
      <a href="https://docs.google.com/document/d/1T0nTIIJqJDO2rS5xDgz0y4RAh9-vkSkJCPkS63g59SE/edit?usp=sharing">View resume</a>
      <a href="mailto:sainathkamble232@gmail.com">Email me</a>
      <a href="https://github.com/sainathkamble" target="_blank" rel="noreferrer">GitHub</a>
    </div>
  )
}

function MusicApp({
  currentTrackId,
  playing,
  onSelectTrack,
  error,
}: {
  currentTrackId: string
  playing: boolean
  onSelectTrack: (track: Track) => void
  error: string | null
}) {
  return (
    <div className="app-content music-list">
      {macTracks.map((track, index) => {
        const isCurrentTrack = track.id === currentTrackId
        return (
          <div className="music-track" key={track.id}>
            <button
              className={isCurrentTrack && playing ? 'active' : ''}
              onClick={() => onSelectTrack(track)}
              aria-pressed={isCurrentTrack && playing}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <b>{track.title} — {track.artist}</b>
              <small>{isCurrentTrack && playing ? 'pause' : '▶ preview'}</small>
            </button>
            <a href={track.storeUrl} target="_blank" rel="noreferrer">Full track on Apple Music ↗</a>
          </div>
        )
      })}
      {error && <p className="music-error" role="status">{error}</p>}
      <p className="music-note">Apple Music previews play a 30-second sample.</p>
    </div>
  )
}

function ReactionApp() {
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'go' | 'result'>('idle')
  const [time, setTime] = useState<number | null>(null)
  const [best, setBest] = useState<number | null>(null)
  const startRef = useRef(0)
  const timerRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
  }, [])

  const start = () => {
    setPhase('waiting')
    setTime(null)
    timerRef.current = window.setTimeout(() => {
      startRef.current = performance.now()
      setPhase('go')
    }, 1400 + Math.random() * 2000)
  }

  const react = () => {
    if (phase === 'waiting') {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      setPhase('idle')
      return
    }
    if (phase === 'go') {
      const result = Math.round(performance.now() - startRef.current)
      setTime(result)
      setBest((old) => old === null ? result : Math.min(old, result))
      setPhase('result')
    }
  }

  return (
    <div className="app-content reaction-app" onClick={react}>
      <div className="start-lights" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((light) => (
          <span key={light} className={phase === 'go' ? 'off' : 'on'} />
        ))}
      </div>
      {phase === 'idle' && <button onClick={(event) => { event.stopPropagation(); start() }}>start lights</button>}
      {phase === 'waiting' && <p>wait for it...</p>}
      {phase === 'go' && <p className="go-label">GO</p>}
      {phase === 'result' && (
        <div className="reaction-result">
          <strong>{time} ms</strong>
          {best !== null && <small>best {best} ms</small>}
          <button onClick={(event) => { event.stopPropagation(); start() }}>again</button>
        </div>
      )}
    </div>
  )
}

function MacOS({
  activeApp,
  setActiveApp,
  onClose,
  currentTrackId,
  playing,
  onSelectTrack,
  playbackError,
}: {
  activeApp: string
  setActiveApp: (app: string) => void
  onClose: () => void
  currentTrackId: string
  playing: boolean
  onSelectTrack: (track: Track) => void
  playbackError: string | null
}) {
  const appName = apps.find((app) => app.id === activeApp)?.label ?? 'Finder'
  return (
    <section className="mac-shell" aria-label="Sainath desktop">
      <header className="menu-bar">
        <button className="apple-mark" onClick={onClose} aria-label="Back to room">●</button>
        {apps.map((app) => (
          <button
            key={app.id}
            className={activeApp === app.id ? 'menu-app active' : 'menu-app'}
            onClick={() => setActiveApp(app.id)}
          >
            <span>{app.icon}</span>
            {app.label}
          </button>
        ))}
        <span className="menu-time">21:18</span>
      </header>
      <div className="window glass-window">
        <div className="window-titlebar">
          <div className="traffic-lights" aria-hidden="true">
            <button onClick={onClose} aria-label="Close window" />
            <i /><i />
          </div>
          <b>{appName}</b>
        </div>
        {activeApp === 'finder' && <FinderApp />}
        {activeApp === 'notes' && <NotesApp />}
        {activeApp === 'terminal' && <TerminalApp />}
        {activeApp === 'settings' && <SettingsApp />}
        {activeApp === 'music' && (
          <MusicApp
            currentTrackId={currentTrackId}
            playing={playing}
            onSelectTrack={onSelectTrack}
            error={playbackError}
          />
        )}
        {activeApp === 'reaction' && <ReactionApp />}
      </div>
    </section>
  )
}

function LiveCounter() {
  const [age, setAge] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      const birthDate = new Date('2005-01-12T00:00:00')
      const elapsed = Date.now() - birthDate.getTime()
      setAge(elapsed / (365.25 * 24 * 60 * 60 * 1000))
    }, 100)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="live-counter glass" aria-label="Current age">
      <span>CURRENT AGE</span>
      <strong>{age.toFixed(9)}</strong>
    </div>
  )
}

function MusicPlayer({
  playing,
  onToggle,
  error,
}: {
  playing: boolean
  onToggle: () => void
  error: string | null
}) {
  return (
    <div className={playing ? 'music-player glass playing' : 'music-player glass'}>
      <button
        className="music-play"
        onClick={onToggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? 'Ⅱ' : '▶'}
      </button>
      <div className="music-meta">
        <span>{error ? 'PREVIEW ERROR' : '30-SECOND PREVIEW'}</span>
        <b>{homeTrack.title} · {homeTrack.artist}</b>
      </div>
      <div className="music-bars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((bar) => <i key={bar} />)}
      </div>
      {error && <span className="music-player-error" role="status">{error}</span>}
    </div>
  )
}

export default function App() {
  const [progress, setProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [mode, setMode] = useState<'room' | 'os'>('room')
  const [night, setNight] = useState(false)
  const [activeApp, setActiveApp] = useState('finder')
  const [currentTrack, setCurrentTrack] = useState(homeTrack)
  const [playing, setPlaying] = useState(false)
  const [playbackError, setPlaybackError] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const targetProgress = useRef(0)
  const drag = useRef<{ x: number; progress: number } | null>(null)

  const selectTrack = useCallback((track: Track) => {
    const audio = audioRef.current
    if (!audio) return

    setPlaybackError(null)
    if (currentTrack.id === track.id) {
      if (audio.paused) {
        if (audio.ended) audio.currentTime = 0
        void audio.play().catch(() => {
          setPlaybackError('Could not play this preview. Try opening the full track on Apple Music.')
          setPlaying(false)
        })
      } else {
        audio.pause()
      }
      return
    }

    setCurrentTrack(track)
    setPlaying(false)
    audio.src = track.previewUrl
    audio.load()
    void audio.play().catch(() => {
      setPlaybackError('Could not play this preview. Try opening the full track on Apple Music.')
      setPlaying(false)
    })
  }, [currentTrack.id])

  const toggleHomeTrack = useCallback(() => {
    if (currentTrack.id !== homeTrack.id) {
      selectTrack(homeTrack)
      return
    }
    selectTrack(homeTrack)
  }, [currentTrack.id, selectTrack])

  useEffect(() => {
    const hashApp = window.location.hash.replace(/^#\/?/, '')
    if (apps.some((app) => app.id === hashApp)) {
      setActiveApp(hashApp)
      setMode('os')
    }
  }, [])

  useEffect(() => {
    let frame = 0
    const animate = () => {
      setProgress((current) => {
        const next = current + (targetProgress.current - current) * 0.08
        return Math.abs(next - targetProgress.current) < 0.0005 ? targetProgress.current : next
      })
      frame = window.requestAnimationFrame(animate)
    }
    frame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (mode !== 'room') return
      const max = document.documentElement.scrollHeight - window.innerHeight
      targetProgress.current = max > 0 ? window.scrollY / max : 0
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [mode])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mode === 'os') closeMac()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const activeChapter = useMemo(() => {
    if (progress < 0.12) return -1
    if (progress < 0.58) return 0
    return 1
  }, [progress])

  const selectChapter = useCallback((index: number) => {
    const next = index === -1 ? 0 : index === 0 ? 0.25 : 0.72
    const max = document.documentElement.scrollHeight - window.innerHeight
    window.scrollTo({ top: max * next, behavior: 'smooth' })
  }, [])

  const openMac = useCallback(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    targetProgress.current = 1
    const max = document.documentElement.scrollHeight - window.innerHeight
    window.scrollTo({ top: max, behavior: reduce ? 'auto' : 'smooth' })
    window.setTimeout(() => setMode('os'), reduce ? 100 : 850)
  }, [])

  const closeMac = useCallback(() => {
    setMode('room')
    window.history.replaceState(null, '', window.location.pathname)
  }, [])

  const setApp = useCallback((app: string) => {
    setActiveApp(app)
    window.history.replaceState(null, '', `#/${app}`)
  }, [])

  const onPointerDown = (event: React.PointerEvent) => {
    if (mode !== 'room' || (event.target as HTMLElement).closest('button,a,.story-rail')) return
    drag.current = { x: event.clientX, progress: targetProgress.current }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: React.PointerEvent) => {
    if (!drag.current || mode !== 'room') return
    const max = document.documentElement.scrollHeight - window.innerHeight
    const delta = (drag.current.x - event.clientX) / Math.max(window.innerWidth * 1.25, 1)
    const next = Math.min(1, Math.max(0, drag.current.progress + delta))
    targetProgress.current = next
    window.scrollTo({ top: max * next, behavior: 'auto' })
  }

  const onPointerUp = () => {
    drag.current = null
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={homeTrack.previewUrl}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setPlaybackError('Could not load this preview. Try opening the full track on Apple Music.')
          setPlaying(false)
        }}
      />
      {!loaded && (
        <div className="loader">
          <AppLoader onReady={() => window.setTimeout(() => setLoaded(true), 300)} />
        </div>
      )}
      <main
        className={night ? 'portfolio night' : 'portfolio'}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <div className="scene">
          <Experience progress={progress} mode={mode} night={night} />
        </div>

        {mode === 'room' && (
          <>
            <section className={activeChapter === -1 ? 'hero active' : 'hero'} aria-label="Introduction">
              <div className="eyebrow"><span /> welcome to my room</div>
              <h1>Hello, I’m Sainath.</h1>
              <p className="hero-subtitle">Welcome home.</p>
              <p className="hero-instruction">scroll or drag to move through the story</p>
              <div className="counter">Enjoying life throught software</div>
            </section>

            <StoryRail active={activeChapter} onSelect={selectChapter} />

            {activeChapter >= 0 && (
              <article className="chapter-card glass" key={chapters[activeChapter].year}>
                <span className="chapter-number">0{activeChapter + 1}</span>
                <div>
                  <span className="chapter-year">{chapters[activeChapter].year}</span>
                  <h2>{chapters[activeChapter].title}</h2>
                  <p>{chapters[activeChapter].text}</p>
                </div>
              </article>
            )}

            <button className="jump-button glass" onClick={openMac}>
              jump to Mac <span>↗</span>
            </button>

            {activeChapter === -1 && (
              <>
                <LiveCounter />
                <MusicPlayer
                  playing={currentTrack.id === homeTrack.id && playing}
                  onToggle={toggleHomeTrack}
                  error={currentTrack.id === homeTrack.id ? playbackError : null}
                />
              </>
            )}
          </>
        )}

        {mode === 'os' && (
          <MacOS
            activeApp={activeApp}
            setActiveApp={setApp}
            onClose={closeMac}
            currentTrackId={currentTrack.id}
            playing={playing}
            onSelectTrack={selectTrack}
            playbackError={playbackError}
          />
        )}
        <button
          className="theme-toggle"
          onClick={() => setNight((value) => !value)}
          aria-label={night ? 'Switch to day room' : 'Switch to night room'}
        >
          {night ? '☀' : '◐'}
        </button>
      </main>
      <div className="scroll-space" aria-hidden="true" />
    </>
  )
}
