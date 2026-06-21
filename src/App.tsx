import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import './App.css'
import { portfolio } from './data'
import BorderGlow from './components/BorderGlow'
import Prism from './components/Prism'
import TextPressure from './components/TextPressure'
import { Phone, Mail } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

const GithubIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
)

const QQIcon = () => (
  <svg width="24" height="24" viewBox="0 0 1024 1024" fill="currentColor">
    <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64z m210.5 612.4c-11.5 1.4-44.9-52.7-44.9-52.7 0 31.3-16.2 72.2-51.1 101.8 16.9 5.2 54.9 19.2 45.9 34.4-7.3 12.3-125.6 7.9-159.8 4-34.2 3.8-152.5 8.3-159.8-4-9.1-15.2 28.9-29.2 45.8-34.4-35-29.5-51.1-70.4-51.1-101.8 0 0-33.4 54.1-44.9 52.7-5.4-0.7-12.4-29.6 9.4-99.7 10.3-33 22-60.5 40.2-105.8-3.1-116.9 45.3-215 160.4-215 113.9 0 163.3 96.1 160.4 215 18.1 45.2 29.9 72.8 40.2 105.8 21.7 70.1 14.6 99.1 9.3 99.7z" />
  </svg>
)

const DouyinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
  </svg>
)

const XiaohongshuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 1024 1024" fill="currentColor">
    <path d="M19.242667 401.066667h68.053333s-7.936 113.962667-10.026667 133.973333c-2.090667 20.053333-9.6 73.898667-39.253333 108.117333L3.370667 567.594667c0 0.042667 7.936-7.509333 15.872-166.528zM133.461333 310.656h68.437334v315.008s-13.909333 49.536-52.309334 48.981333h-36.736l-29.866666-59.349333h44.074666c4.736 0 4.608-6.528 4.608-4.778667 0.042667 3.882667 1.792-299.861333 1.792-299.861333zM476.288 307.84l-34.517333 77.909333s-6.101333 15.573333 3.882666 16.128c10.026667 0.554667 57.301333 0 57.301334 0l-47.872 107.392s-4.992 13.909333 4.437333 13.909334h35.626667l-23.722667 55.637333h-78.08s-33.962667-4.992-20.053333-35.626667 34.517333-79.018667 34.517333-79.018666l-35.072 0.554666s-31.701333-6.698667-16.128-38.954666c15.573333-32.298667 54.528-117.973333 54.528-117.973334h65.152zM247.552 400.256H314.88s8.917333 162.773333 16 163.370667l-34.389333 77.610666s-31.701333-23.936-40.064-120.490666c-6.869333-79.701333-8.874667-120.490667-8.874667-120.490667zM362.752 600.576s2.218667 6.101333 27.818667 6.101333h77.909333l-31.146667 67.328H354.389333s-24.192 0.554667-23.509333-7.253333l31.872-66.176zM679.424 333.44v67.370667h-42.325333v205.909333h65.706666v67.328h-225.408l29.482667-66.773333h57.898667l1.109333-207.018667-40.618667-0.554667-1.664-66.261333z" />
    <path d="M1024 615.04v-94.592c0-56.192-59.648-58.453333-59.648-58.453333h-17.237333V399.658667c0.554667-57.301333-68.992-66.218667-68.992-66.218667h-42.837334v-26.154667h-66.773333l1.109333 26.154667h-47.317333v66.218667h45.653333v62.890666H698.88v67.328l68.992 0.554667v143.573333h67.328V529.92h107.392c14.464 0 15.573333 14.464 15.573333 14.464s3.626667 39.381333 2.645334 56.192c-0.981333 16.682667-13.226667 15.573333-13.226667 15.573333h-55.637333l26.709333 57.898667h50.645333c59.050667 0 54.698667-59.008 54.698667-59.008z m-142.592-209.493333v55.637333H834.133333V400.512h40.362667c7.808 0 6.912 5.034667 6.912 5.034667z" />
    <path d="M992 398.549333H960v-32c0-17.578667 14.421333-32 32-32 17.621333 0 32 14.421333 32 32s-14.378667 32-32 32z" />
  </svg>
)

const BilibiliIcon = () => (
  <svg width="24" height="24" viewBox="0 0 1024 1024" fill="currentColor">
    <path d="M729.329 373.95c-9.795-5.945-19.062-6.785-19.144-6.785l-1.065-0.05c-57.2-3.866-121.165-5.832-190.126-5.832l-13.988 0.005c-68.956 0-132.925 1.96-190.12 5.831l-1.066 0.052c-0.082 0-9.349 0.84-19.144 6.784-15.047 9.129-24.273 25.948-27.417 49.97-10.071 76.913-4.383 173.65 0.19 251.393 2.938 49.966 33.407 62.459 85.048 67.149 10.782 0.988 69.089 5.867 159.508 5.893v-0.005c90.42-0.02 148.726-4.905 159.514-5.888 51.64-4.69 82.11-17.183 85.043-67.15 4.577-77.741 10.26-174.479 0.19-251.391-3.15-24.028-12.376-40.848-27.423-49.977z m-390.99 172.718a23.65 23.65 0 0 1-31.687-10.845 23.68 23.68 0 0 1 10.844-31.687c2.038-1.004 50.693-24.725 110.541-43.065a23.68 23.68 0 1 1 13.88 45.292c-56.294 17.25-103.111 40.074-103.577 40.305z m268.898 35.886c-0.44 2.232-11.269 54.64-50.939 54.64-21.442 0-36.1-14.049-44.984-26.772-8.694 12.708-22.805 26.772-42.655 26.772-35.533 0-50.135-48.266-51.681-53.77a11.366 11.366 0 0 1 21.878-6.17c2.75 9.652 14.13 37.202 29.798 37.202 16.374 0 28.892-23.644 31.985-31.928a11.372 11.372 0 0 1 10.65-7.388h0.06a11.376 11.376 0 0 1 10.63 7.506c0.107 0.286 11.965 31.815 34.314 31.815 20.864 0 28.565-35.952 28.641-36.32a11.346 11.346 0 0 1 13.358-8.94 11.361 11.361 0 0 1 8.945 13.353z m110.116-46.736a23.68 23.68 0 0 1-31.683 10.844c-0.47-0.23-47.472-23.116-103.572-40.31a23.69 23.69 0 0 1-15.708-29.583 23.67 23.67 0 0 1 29.578-15.703c59.848 18.34 108.498 42.061 110.551 43.065a23.68 23.68 0 0 1 10.834 31.687z" />
    <path d="M849.92 51.2H174.08c-67.866 0-122.88 55.014-122.88 122.88v675.84c0 67.87 55.014 122.88 122.88 122.88h675.84c67.87 0 122.88-55.01 122.88-122.88V174.08c0-67.86-55.01-122.88-122.88-122.88z m-36.603 627.45c-2.626 44.58-21.821 78.634-55.516 98.49-25.682 15.134-54.175 19.486-81.137 21.938-32.455 2.95-92.718 6.098-164.664 6.119-71.941-0.02-132.209-3.164-164.664-6.119-26.962-2.452-55.455-6.804-81.132-21.939-33.695-19.855-52.89-53.903-55.51-98.483-4.706-80.133-10.574-179.855 0.194-262.108C221.542 335.165 280.99 311.572 311.5 310.38a2482.642 2482.642 0 0 1 81.423-4.086c-7.536-8.535-19.88-23.322-28.815-38.114-13.737-22.737 8.53-41.687 8.53-41.687s23.68-20.367 44.528 5.213c15.698 19.266 38.38 55.997 48.62 72.954l53.207-0.215c13.26 0 26.332 0.072 39.22 0.215 10.24-16.957 32.92-53.683 48.619-72.954 20.843-25.58 44.528-5.213 44.528-5.213s22.262 18.95 8.525 41.687c-8.934 14.792-21.279 29.579-28.815 38.114 28.36 0.978 55.562 2.34 81.423 4.08 30.515 1.198 89.958 24.791 100.613 106.174 10.778 82.248 4.915 181.97 0.21 262.103z" />
  </svg>
)

function App() {
  const appRef = useRef<HTMLDivElement | null>(null)
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const [isVideoLoading, setIsVideoLoading] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const [videoReloadKey, setVideoReloadKey] = useState(0)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const activeProject = useMemo(
    () => portfolio.projects.find((project) => project.id === activeProjectId) ?? null,
    [activeProjectId],
  )
  const marqueeItems = [
    'AI Product',
    'RAG',
    'Agent',
    'Prompt Design',
    'Product Thinking',
    'User Research',
  ]
  const marqueeItemsTripled = [...marqueeItems, ...marqueeItems, ...marqueeItems]

  useEffect(() => {
    if (!activeProject?.video) {
      setShouldLoadVideo(false)
      setIsVideoLoading(false)
      setVideoError(false)
      setVideoReloadKey(0)
      return
    }

    setShouldLoadVideo(false)
    setIsVideoLoading(false)
    setVideoError(false)
    setVideoReloadKey(0)
  }, [activeProject?.id, activeProject?.video])

  const handleVideoLoad = () => {
    setShouldLoadVideo(true)
    setIsVideoLoading(true)
    setVideoError(false)
  }

  const handleVideoRetry = () => {
    const videoElement = videoRef.current

    setVideoError(false)
    setIsVideoLoading(true)
    setShouldLoadVideo(true)
    setVideoReloadKey((current) => current + 1)

    if (!videoElement) {
      return
    }

    videoElement.pause()
    videoElement.currentTime = 0
    videoElement.load()
  }

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const overlay = document.querySelector('.opening-overlay')

      if (prefersReducedMotion) {
        gsap.set(overlay, { autoAlpha: 0, display: 'none' })
        return
      }

      const openingTimeline = gsap.timeline({
        defaults: {
          ease: 'power4.inOut',
        },
      })

      gsap.set('.motion-divider .divider-chip', {
        transformOrigin: 'left center',
      })

      openingTimeline
        .from('.opening-overlay-panel.top', {
          yPercent: 0,
          duration: 0.9,
        })
        .from(
          '.opening-overlay-panel.bottom',
          {
            yPercent: 0,
            duration: 0.9,
          },
          '<',
        )
        .to(
          '.opening-overlay-panel.top',
          {
            yPercent: -102,
            duration: 1.3,
          },
          '+=0.15',
        )
        .to(
          '.opening-overlay-panel.bottom',
          {
            yPercent: 102,
            duration: 1.3,
          },
          '<',
        )
        .fromTo(
          '.motion-topbar',
          {
            y: -42,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.15,
            ease: 'power3.out',
          },
          '-=0.7',
        )
        .fromTo(
          '.hero-title-reveal',
          {
            yPercent: 112,
            scaleX: 0.76,
            scaleY: 1.18,
            skewY: 5,
            opacity: 0,
          },
          {
            yPercent: 0,
            scaleX: 1,
            scaleY: 1,
            skewY: 0,
            opacity: 1,
            duration: 1.7,
            ease: 'power4.out',
          },
          '-=0.55',
        )
        .fromTo(
          '.hero-intent, .hero-actions > *, .motion-marquee',
          {
            y: 60,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            stagger: 0.12,
          },
          '-=1.15',
        )
        .fromTo(
          '.hero-blob',
          {
            clipPath: 'inset(0 0 100% 0 round 180px 180px 34px 120px)',
            y: 70,
            rotate: 6,
          },
          {
            clipPath: 'inset(0 0 0% 0 round 180px 180px 34px 120px)',
            y: 0,
            rotate: 0,
            duration: 1.55,
            ease: 'power4.out',
          },
          '-=1.2',
        )
        .fromTo(
          '.hero-blob img',
          {
            scale: 1.24,
            yPercent: 12,
          },
          {
            scale: 1,
            yPercent: 0,
            duration: 1.55,
            ease: 'power3.out',
          },
          '<',
        )
        .to(
          overlay,
          {
            autoAlpha: 0,
            duration: 0.45,
            onComplete: () => {
              gsap.set(overlay, { display: 'none' })
              ScrollTrigger.refresh()
            },
          },
          '<0.2',
        )

      gsap.utils.toArray<HTMLElement>('.motion-divider').forEach((divider) => {
        const chip = divider.querySelector('.divider-chip')
        const line = divider.querySelector('.divider-line')
        const shape = divider.querySelector('.divider-shape')

        gsap.fromTo(
          chip,
          {
            x: -120,
            y: 90,
            opacity: 0,
            scale: 2.2,
            letterSpacing: '0.22em',
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            letterSpacing: '0.08em',
            duration: 1.5,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: divider,
              start: 'top 85%',
            },
          },
        )

        gsap.fromTo(
          [line, shape],
          {
            x: -60,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: divider,
              start: 'top 85%',
            },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('.motion-section').forEach((section) => {
        const heading = section.querySelector('.section-heading')
        const cards = section.querySelectorAll('.motion-card')
        const revealMedia = section.querySelectorAll<HTMLElement>('.motion-reveal-media')

        if (heading) {
          const headingNumber = heading.querySelector('p')
          const headingTitle = heading.querySelector('h3')
          const headingCopy = heading.querySelector('span')

          gsap.fromTo(
            [headingNumber, headingTitle, headingCopy],
            {
              y: 90,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              ease: 'power3.out',
              stagger: 0.08,
              scrollTrigger: {
                trigger: heading,
                start: 'top 82%',
              },
            },
          )
        }

        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            {
              y: 120,
              opacity: 0,
              rotate: -1.4,
            },
            {
              y: 0,
              opacity: 1,
              rotate: 0,
              duration: 1.2,
              ease: 'power3.out',
              stagger: 0.12,
              scrollTrigger: {
                trigger: section,
                start: 'top 74%',
              },
            },
          )
        }

        revealMedia.forEach((media) => {
          const mediaImage = media.querySelector('img')

          gsap.fromTo(
            media,
            {
              clipPath: 'inset(0 0 100% 0 round 28px)',
            },
            {
              clipPath: 'inset(0 0 0% 0 round 28px)',
              duration: 1.35,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: media,
                start: 'top 82%',
              },
            },
          )

          if (mediaImage) {
            gsap.fromTo(
              mediaImage,
              {
                yPercent: 14,
                scale: 1.16,
              },
              {
                yPercent: -10,
                scale: 1.02,
                ease: 'none',
                scrollTrigger: {
                  trigger: media,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1.1,
                },
              },
            )
          }
        })
      })
    },
    { scope: appRef },
  )

  return (
    <div className="page-shell" ref={appRef}>
      <div className="opening-overlay" aria-hidden="true">
        <div className="opening-overlay-panel top" />
        <div className="opening-overlay-panel bottom" />
      </div>
      <div className="prism-background">
        <Prism
          animationType="rotate"
          timeScale={0.3}
          height={4}
          baseWidth={6}
          scale={4}
          hueShift={0}
          colorFrequency={1.2}
          noise={0}
          glow={1.2}
          bloom={1.5}
        />
      </div>
      <header className="topbar motion-topbar">
        <a className="brand" href="#hero">
          <span className="brand-mark">YJ</span>
          <span className="brand-copy">
            <strong>{portfolio.profile.name}</strong>
            <span>{portfolio.profile.title}</span>
          </span>
        </a>

        <nav className="nav">
          <a href="#education">教育背景</a>
          <a href="#internship">实习经历</a>
          <a href="#projects">项目经历</a>
          <a href="#strengths">个人优势</a>
          <a href="#contact">联系我</a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="hero">
          <span aria-hidden="true" className="confetti confetti-triangle" />
          <span aria-hidden="true" className="confetti confetti-pill" />

          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-title-shell">
                <div className="hero-title-reveal">
                  <TextPressure
                    text="Hi~ I'm Yunjie !"
                    className="hero-title"
                    width={true}
                    weight={true}
                    italic={true}
                    alpha={false}
                    flex={true}
                    textColor="var(--foreground)"
                    minFontSize={48}
                  />
                </div>
              </div>

              <div className="hero-intent">
                <span className="intent-label">求职意向：</span>
                <span className="intent-value">AI产品实习生</span>
              </div>

              <div className="hero-actions">
                <a className="primary-button" href="#contact">
                  <span>联系我</span>
                  <span className="button-icon">→</span>
                </a>
                <a className="secondary-button" href="#projects">
                  <span>查看项目</span>
                </a>
                <a className="secondary-button" href={asset('/resume.pdf')} download>
                  <span>下载简历</span>
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-label="个人头像">
              <div className="hero-blob motion-reveal-media">
                <img alt="刘运杰" src={asset('/avatar.jpg')} />
              </div>
            </div>
          </div>

          <div className="marquee motion-marquee" aria-hidden="true">
            <div className="marquee-track">
              {marqueeItemsTripled.map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider motion-divider" aria-hidden="true">
          <span className="divider-chip">Learning</span>
          <span className="divider-line" />
          <span className="divider-shape divider-shape-circle" />
        </div>

        <section className="content-section motion-section" id="education">
          <div className="section-heading">
            <p>01</p>
            <div>
              <h3>教育背景</h3>
              <span>以通信工程为基础，向 AI 产品与智能应用方向延展。</span>
            </div>
          </div>

          <div className="timeline-grid">
            {portfolio.education.map((item, index) => (
              <BorderGlow key={`${item.school}-${item.period}`} borderRadius={26} glowRadius={35} edgeSensitivity={0} glowIntensity={2} animated={true} fillOpacity={0.8}>
                <article className={`info-card tone-${index % 4} motion-card`}>
                  <span className="card-orb" aria-hidden="true">
                    {index === 0 ? '▲' : '●'}
                  </span>
                  <div className="card-meta">
                    <span>{item.period}</span>
                    <span>{item.location}</span>
                  </div>
                  <h4>{item.school}</h4>
                  <p className="card-subtitle">
                    {item.degree} / {item.role}
                  </p>
                  <ul>
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </article>
              </BorderGlow>
            ))}
          </div>

          <div className="awards-strip">
            {portfolio.awards.map((award) => (
              <span key={award}>{award}</span>
            ))}
          </div>
        </section>

        <div className="section-divider motion-divider" aria-hidden="true">
          <span className="divider-chip divider-chip-secondary">Experience</span>
          <span className="divider-line divider-line-dashed" />
          <span className="divider-shape divider-shape-square" />
        </div>

        <section className="content-section motion-section" id="internship">
          <div className="section-heading">
            <p>02</p>
            <div>
              <h3>实习经历</h3>
              <span>在内容运营和用户服务场景中打磨洞察力、执行力与表达能力。</span>
            </div>
          </div>

          {portfolio.internships.map((item) => (
            <BorderGlow key={`${item.company}-${item.period}`} borderRadius={26} glowRadius={35} edgeSensitivity={0} glowIntensity={2} animated={true} fillOpacity={0.8}>
              <article className="experience-card motion-card">
                <div className="experience-layout">
                  <div className="experience-content">
                    <div className="experience-head">
                      <div>
                        <div className="experience-badge-row">
                          <p className="badge">{item.company}</p>
                          <div className="experience-meta">
                            <span>{item.period}</span>
                            <span>{item.location}</span>
                          </div>
                        </div>
                        <h4>{item.role}</h4>
                      </div>
                    </div>

                    <div className="experience-list">
                      {item.highlights.map((highlight) => (
                        <div className="experience-item" key={highlight}>
                          <span className="experience-bullet" aria-hidden="true" />
                          <p>{highlight}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="experience-media" aria-label={`${item.company} 内容展示`}>
                    {item.showcase?.map((image, index) => (
                      <figure className={`experience-shot tone-${index % 4} motion-reveal-media`} key={image}>
                        <img src={image} alt={`${item.company} 展示图 ${index + 1}`} />
                      </figure>
                    ))}
                  </div>
                </div>
              </article>
            </BorderGlow>
          ))}
        </section>

        <div className="section-divider motion-divider" aria-hidden="true">
          <span className="divider-chip divider-chip-tertiary">Projects</span>
          <span className="divider-line" />
          <span className="divider-shape divider-shape-triangle" />
        </div>

        <section className="content-section motion-section" id="projects">
          <div className="section-heading">
            <p>03</p>
            <div>
              <h3>项目经历</h3>
              <span>参与agent项目从0-1的搭建流程</span>
            </div>
          </div>

          <div className="project-grid">
            {portfolio.projects.map((project, index) => (
              <BorderGlow key={project.id} borderRadius={28} glowRadius={35} edgeSensitivity={0} glowIntensity={2} animated={true} fillOpacity={0.8}>
                <button
                  className={`project-card tone-${index % 4} motion-card`}
                  onClick={() => setActiveProjectId(project.id)}
                  type="button"
                >
                  <span className="card-orb project-orb" aria-hidden="true">
                    {index === 0 ? '✦' : '■'}
                  </span>
                  <div className="project-image-wrap motion-reveal-media">
                    <img src={project.cover} alt={project.title} />
                  </div>
                  <div className="project-body">
                    <div className="project-topline">
                      <span>{project.category}</span>
                      <span>{project.period}</span>
                    </div>
                    {project.link ? (
                      <h4>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                          onClick={(event) => event.stopPropagation()}
                        >
                          {project.title}
                          <span className="project-link-hint">点击在线体验</span>
                        </a>
                      </h4>
                    ) : (
                      <h4>{project.title}</h4>
                    )}
                    <p>{project.summary}</p>
                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    {(project.sourceDownload || project.download) && (
                      <div className="project-actions">
                        {project.sourceDownload && (
                          <a
                            href={project.sourceDownload}
                            download
                            className="project-download"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <span>下载源码</span>
                          </a>
                        )}
                        {project.download && (
                          <a
                            href={project.download}
                            download
                            className="project-download"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <span>下载需求文档</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </button>
              </BorderGlow>
            ))}
          </div>
        </section>

        <div className="section-divider motion-divider" aria-hidden="true">
          <span className="divider-chip divider-chip-mint">Strengths</span>
          <span className="divider-line divider-line-dashed" />
          <span className="divider-shape divider-shape-pill" />
        </div>

        <section className="content-section motion-section" id="strengths">
          <div className="section-heading">
            <p>04</p>
            <div>
              <h3>个人优势</h3>
              <span>从用户理解、产品抽象到文档表达，形成偏完整的产品能力结构。</span>
            </div>
          </div>

          <div className="strength-grid">
            {portfolio.strengths.map((item, index) => (
              <BorderGlow key={item.title} borderRadius={24} glowRadius={35} edgeSensitivity={0} glowIntensity={2} animated={true} fillOpacity={0.8}>
                <article className={`strength-card tone-${index % 4} motion-card`}>
                  <span className="card-orb strength-orb" aria-hidden="true">
                    {['◆', '●', '▲', '✦'][index % 4]}
                  </span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </article>
              </BorderGlow>
            ))}
          </div>
        </section>

        <section className="contact-section motion-section" id="contact">
          <BorderGlow borderRadius={36} glowRadius={45} edgeSensitivity={0} glowIntensity={2} animated={true} fillOpacity={0.8} style={{ width: '100%' }}>
            <div className="contact-panel motion-card">
              <p className="eyebrow">Let's Build Something Thoughtful</p>
              <h3>在实践中沉淀，在思考中成长</h3>
              <p className="contact-copy">
                期待在 AI 产品、策略分析与创新项目中创造真实价值。如果你正在寻找兼具学生视角、AI 兴趣和产品执行意识的合作对象，欢迎联系我。
              </p>

              <div className="contact-icons">
                <a href={`tel:${portfolio.profile.phone}`} title="电话" aria-label="电话">
                  <Phone size={24} />
                </a>
                <a href={`mailto:${portfolio.profile.email}`} title="邮箱" aria-label="邮箱">
                  <Mail size={24} />
                </a>
                <a href={portfolio.profile.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub">
                  <GithubIcon />
                </a>
                <a href={portfolio.profile.qq} target="_blank" rel="noopener noreferrer" title="QQ" aria-label="QQ">
                  <QQIcon />
                </a>
                <a href={portfolio.profile.douyin} target="_blank" rel="noopener noreferrer" title="抖音" aria-label="抖音">
                  <DouyinIcon />
                </a>
                <a href={portfolio.profile.xiaohongshu} target="_blank" rel="noopener noreferrer" title="小红书" aria-label="小红书">
                  <XiaohongshuIcon />
                </a>
                <a href={portfolio.profile.bilibili} target="_blank" rel="noopener noreferrer" title="B站" aria-label="B站">
                  <BilibiliIcon />
                </a>
              </div>
            </div>
          </BorderGlow>
        </section>
      </main>

      {activeProject && (
        <div
          aria-modal="true"
          className="project-modal"
          onClick={() => setActiveProjectId(null)}
          role="dialog"
        >
          <div className="modal-panel" onClick={(event) => event.stopPropagation()}>
            <button
              aria-label="关闭项目详情"
              className="modal-close"
              onClick={() => setActiveProjectId(null)}
              type="button"
            >
              ×
            </button>

            <div className="modal-header">
              <div>
                <p className="badge">{activeProject.category}</p>
                <h3>{activeProject.title}</h3>
              </div>
              <div className="experience-meta">
                <span>{activeProject.role}</span>
                <span>{activeProject.period}</span>
              </div>
            </div>

            <p className="modal-summary">{activeProject.summary}</p>

            <div className="modal-layout">
              <div className="modal-main">
                {activeProject.video && (
                  <div
                    className={`modal-video-container${isVideoLoading ? ' is-loading' : ''}${videoError ? ' modal-video-error' : ''}${!shouldLoadVideo ? ' is-idle' : ''}`}
                  >
                    {shouldLoadVideo ? (
                      <video
                        key={`${activeProject.id}-${activeProject.video}-${videoReloadKey}`}
                        ref={videoRef}
                        src={activeProject.video}
                        poster={activeProject.cover}
                        autoPlay
                        controls
                        preload="auto"
                        playsInline
                        className="modal-video"
                        onLoadStart={() => {
                          setIsVideoLoading(true)
                          setVideoError(false)
                        }}
                        onLoadedData={() => {
                          setIsVideoLoading(false)
                        }}
                        onCanPlay={() => {
                          setIsVideoLoading(false)
                        }}
                        onPlaying={() => {
                          setIsVideoLoading(false)
                        }}
                        onWaiting={() => {
                          setIsVideoLoading(true)
                        }}
                        onStalled={() => {
                          setIsVideoLoading(true)
                        }}
                        onError={() => {
                          setVideoError(true)
                          setIsVideoLoading(false)
                        }}
                      >
                        您的浏览器不支持视频播放
                      </video>
                    ) : (
                      <button
                        type="button"
                        className="modal-video-poster"
                        onClick={handleVideoLoad}
                        aria-label={`播放 ${activeProject.title} 项目演示视频`}
                      >
                        <img src={activeProject.cover} alt={`${activeProject.title} 视频封面`} />
                        <span className="modal-video-poster-overlay">
                          <span className="modal-video-play-button" aria-hidden="true">
                            ▶
                          </span>
                          <span className="modal-video-poster-copy">
                            点击播放演示视频
                          </span>
                        </span>
                      </button>
                    )}
                    <div
                      aria-hidden={!isVideoLoading || videoError}
                      className="modal-video-loading"
                    >
                      <span className="modal-video-spinner" aria-hidden="true" />
                      <span>加载中...</span>
                    </div>
                    <div aria-live="polite" className="modal-video-error-message">
                      <p>视频加载失败</p>
                      <button type="button" onClick={handleVideoRetry}>
                        重试
                      </button>
                    </div>
                  </div>
                )}
                <div className="modal-gallery">
                  {activeProject.gallery.map((image) => (
                    <img key={image} alt={activeProject.title} src={image} />
                  ))}
                </div>

                <div className="modal-columns">
                  <div>
                    <h4>项目成果</h4>
                    <ul>
                      {activeProject.achievements.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>我的工作</h4>
                    <ul>
                      {activeProject.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <aside className="modal-aside">
                <div className="modal-note tone-1">
                  <span className="modal-note-label">角色</span>
                  <strong>{activeProject.role}</strong>
                </div>
                <div className="modal-note tone-2">
                  <span className="modal-note-label">时间</span>
                  <strong>{activeProject.period}</strong>
                </div>
                <div className="modal-note tone-3">
                  <span className="modal-note-label">关键词</span>
                  <div className="modal-tag-list">
                    {activeProject.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
