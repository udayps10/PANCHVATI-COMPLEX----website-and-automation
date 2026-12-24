import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

const PHONE = '9321122731'
const RERA = 'P51700053373'
const SITE_ADDRESS = 'S. No. 85, H. No. 4, Village Goddev, Taluka & District Thane, Maharashtra'
const MAPS_URL = 'https://maps.app.goo.gl/25vw5uKRNw5T3Ucu8'
const API_BASE = import.meta.env.VITE_API_BASE_URL || ''
const ENQUIRY_ENDPOINT = `${API_BASE.replace(/\/$/, '')}/enquiry`
const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

const amenityItems = [
    {
        title: 'Rooftop amenities',
        detail: 'Open-air spaces bringing together a kids’ play zone, senior citizen sitting area and walking track.',
        image: '/images/amenities/rooftop-amenities.jpg',
        tag: 'OPEN-AIR LIVING',
    },
    {
        title: 'Kids play zone',
        detail: 'A dedicated play space for younger residents within the complex.',
        image: '/images/amenities/kids-play-zone.jpg',
        tag: 'SPACE TO PLAY',
    },
    {
        title: 'Vaastu-compliant spaces',
        detail: 'Homes described in the brochure as Vaastu compliant.',
        image: '/images/amenities/vaastu-compliant-spaces.jpg',
        tag: 'THOUGHTFUL HOMES',
    },
    {
        title: 'Cozy bedrooms',
        detail: 'Comfort-led bedroom spaces for rest and everyday living.',
        image: '/images/amenities/cozy-bedrooms.jpg',
        tag: 'A PLACE TO UNWIND',
    },
    {
        title: 'Lavish bathroom',
        detail: 'The brochure highlights lavish bathrooms and branded C.P. fittings.',
        image: '/images/amenities/lavish-bathroom.jpg',
        tag: 'EVERYDAY COMFORT',
    },
    {
        title: 'Modern modular kitchen',
        detail: 'A modern modular kitchen, alongside the semi-modular kitchen specification in the amenities list.',
        image: '/images/amenities/modern-modular-kitchen.jpg',
        tag: 'MADE FOR EVERYDAY',
    },
    {
        title: 'Three high-speed elevators',
        detail: 'The brochure specifies three reputed high-speed elevators.',
        image: '/images/amenities/high-speed-elevators.jpg',
        tag: 'SMOOTH MOVEMENT',
    },
    {
        title: 'Grand entrance lobby',
        detail: 'A designer grand entrance lobby for a welcoming arrival.',
        image: '/images/amenities/grand-entrance-lobby.jpg',
        tag: 'A WARM WELCOME',
    },
    {
        title: 'Temple inside the complex',
        detail: 'A temple within the complex, as shown in the project brochure.',
        image: '/images/amenities/temple-inside-complex.jpg',
        tag: 'A MOMENT OF PEACE',
    },
]

const additionalFeatures = [
    'Branded C.P. fittings',
    'CCTV for security',
    'Core cutting for AC installation',
    'Proposed gymnasium',
    'Intercom facility',
]


const locationGroups = [
    {
        number: '01',
        title: 'Connectivity',
        icon: 'connectivity',
        kicker: 'MOVE WITH EASE',
        lines: ['Bhayandar Railway Station — 1 km', 'Metro Station — 1 km', 'Easy bus connectivity to Mumbai'],
    },
    {
        number: '02',
        title: 'Education',
        icon: 'education',
        kicker: 'ROOM TO GROW',
        lines: ['Abhinav — 1 min', 'Don Bosco — 2 min', 'Reena Mehta — 1.5 km', 'Seven Square — 1 km', 'L. N. Tiwari College — 2 km'],
    },
    {
        number: '03',
        title: 'Healthcare',
        icon: 'healthcare',
        kicker: 'CARE CLOSE BY',
        lines: ['Deepak Hospital — 1 km', 'Thunga & Suvarna — 1 km', 'Lifeline — 1 km', 'Wockhardt — 2 km', 'Bhaktivedanta — 3 km'],
    },
    {
        number: '04',
        title: 'Shopping',
        icon: 'shopping',
        kicker: 'EVERYDAY ESSENTIALS',
        lines: ['Maxus Mall — 2 km', 'D Mart — 2 km', 'Star Bazaar — 2 km'],
    },
    {
        number: '05',
        title: 'Recreation & culture',
        icon: 'recreation',
        kicker: 'TIME WELL SPENT',
        lines: ['Sports Complex — 500 m', 'Culture Centre — 500 m'],
    },
    {
        number: '06',
        title: 'Banking',
        icon: 'banking',
        kicker: 'DAILY CONVENIENCE',
        lines: ['Abhyudaya Bank — 2 min', 'Canara Bank — 2 min', 'Bharat Bank — 2 min', 'Central Bank — 1 km'],
    },
]

function LocationIcon({ type }) {
    const common = {
        viewBox: '0 0 48 48',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
    }

    const artwork = {
        connectivity: (
            <>
                <rect x="10" y="7" width="28" height="29" rx="5" />
                <path d="M10 17h28M16 12h5M27 12h5" />
                <path d="M16 24h5M27 24h5" />
                <circle cx="17" cy="31" r="1.6" fill="currentColor" stroke="none" />
                <circle cx="31" cy="31" r="1.6" fill="currentColor" stroke="none" />
                <path d="M15 40l-4 3M33 40l4 3M18 36l-2 7M30 36l2 7" />
            </>
        ),
        education: (
            <>
                <path d="M4 17 24 7l20 10-20 10L4 17Z" />
                <path d="M12 21v10c6 5 18 5 24 0V21M42 19v12" />
                <circle cx="42" cy="34" r="2" />
                <path d="M18 32v5M30 32v5" />
            </>
        ),
        healthcare: (
            <>
                <path d="M24 5c-10.5 0-19 8.5-19 19s8.5 19 19 19 19-8.5 19-19S34.5 5 24 5Z" />
                <path d="M20 13h8v7h7v8h-7v7h-8v-7h-7v-8h7v-7Z" fill="currentColor" stroke="none" />
            </>
        ),
        shopping: (
            <>
                <path d="M9 17h30l-2.5 25h-25L9 17Z" />
                <path d="M17 18v-5a7 7 0 0 1 14 0v5" />
                <path d="M18 25v3M30 25v3" />
            </>
        ),
        recreation: (
            <>
                <path d="M14 26c-6 0-9-4-7-9 1-3 4-5 8-5 1-6 6-9 11-7 4 1 6 5 5 9 6 1 9 5 7 9-1 2-4 3-7 3H14Z" />
                <path d="M25 26v17M18 43h14" />
                <path d="M7 34c-4 0-5-3-4-5 1-2 3-3 5-3 1-4 4-5 7-4M10 34v9M6 43h8" />
            </>
        ),
        banking: (
            <>
                <path d="M5 17 24 7l19 10H5Z" />
                <path d="M8 41h32M5 45h38M10 20v18M19 20v18M29 20v18M38 20v18" />
                <path d="M7 38h34" />
            </>
        ),
    }

    return <svg {...common}>{artwork[type] || artwork.connectivity}</svg>
}

function EnquiryModal({ open, onClose, mode, onFloorPlanAccess }) {
    const [submitted, setSubmitted] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')
    const isFloorPlan = mode === 'floor-plan'

    useEffect(() => {
        if (!open) return undefined
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') onClose()
        }
        document.body.classList.add('modal-open')
        window.addEventListener('keydown', handleKeyDown)
        return () => {
            document.body.classList.remove('modal-open')
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [open, onClose])

    useEffect(() => {
        if (open) {
            setSubmitted(false)
            setError('')
        }
    }, [open, mode])

    if (!open) return null

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        setSubmitting(true)

        const fields = new FormData(event.currentTarget)
        const payload = {
            name: String(fields.get('name') || '').trim(),
            email: String(fields.get('email') || '').trim(),
            phone: String(fields.get('phone') || '').trim(),
        }

        try {
            const response = await fetch(ENQUIRY_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })
            if (!response.ok) throw new Error(`Enquiry failed (${response.status})`)
            if (isFloorPlan) onFloorPlanAccess?.()
            setSubmitted(true)
        } catch (submitError) {
            console.error('[Panchvati] Enquiry submission failed:', submitError)
            setError('We could not send your details right now. Please try again or call us directly.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
        }}>
            <section className="enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
                <button className="modal-close" type="button" onClick={onClose} aria-label="Close enquiry form">×</button>
                {!submitted ? (
                    <>
                        <p className="eyebrow">NATIONAL ASSOCIATES PRESENTS</p>
                        <h2 id="enquiry-title">{isFloorPlan ? <>Unlock the <em>floor plans.</em></> : <>A little closer to <em>your next chapter.</em></>}</h2>
                        <p className="modal-intro">
                            {isFloorPlan
                                ? 'Enter your full name and email address to view both original brochure floor plans.'
                                : 'Leave your details and register your interest in Panchvati Complex.'}
                        </p>
                        <form className="enquiry-form" onSubmit={handleSubmit}>
                            <label>
                                Full name
                                <input name="name" type="text" placeholder="Your full name" autoComplete="name" required />
                            </label>
                            {!isFloorPlan && (
                                <label>
                                    Phone number
                                    <input name="phone" type="tel" placeholder="Your 10-digit mobile number" autoComplete="tel" pattern="[0-9+()\- ]{10,16}" required />
                                </label>
                            )}
                            <label>
                                Email address
                                <input name="email" type="email" placeholder="Your email address" autoComplete="email" required />
                            </label>
                            <label className="consent-row">
                                <input name="consent" type="checkbox" required />
                                <span>I agree to be contacted by Panchvati Complex via email, SMS, WhatsApp and calls.</span>
                            </label>
                            <button className="button button-dark form-submit" type="submit" disabled={submitting}>{submitting ? 'Sending…' : (isFloorPlan ? 'Request floor plans' : 'Submit enquiry')} <span>↗</span></button>
                            {error && <p className="form-error" role="alert">{error}</p>}
                            <p className="form-note">Your details will be used only to respond to your enquiry.</p>
                        </form>
                    </>
                ) : (
                    <div className="success-state">
                        <span className="success-mark">✓</span>
                        <p className="eyebrow">THANK YOU</p>
                        <h2>{isFloorPlan ? <>Your plans are <em>unlocked.</em></> : <>We appreciate <em>your interest.</em></>}</h2>
                        <p>{isFloorPlan ? 'Your details have been received by the Panchvati Complex team. Both brochure floor plans are now unlocked below.' : 'Your details have been received by the Panchvati Complex team. We will get back to you soon.'}</p>
                        <button className="button button-dark" type="button" onClick={onClose}>{isFloorPlan ? 'View floor plans' : 'Close'}</button>
                    </div>
                )}
            </section>
        </div>
    )
}

function SafeImage({ src, alt, className = '', ...props }) {
    const [failed, setFailed] = useState(false)

    useEffect(() => setFailed(false), [src])

    if (failed) {
        return (
            <div className={`image-fallback ${className}`} role="img" aria-label={alt}>
                <span>Artistic impression</span>
            </div>
        )
    }

    return (
        <img
            src={assetUrl(src)}
            alt={alt}
            className={className}
            onError={() => {
                console.error(`[Panchvati] Image could not be loaded: ${assetUrl(src)}`);
                setFailed(true);
            }}
            {...props}
        />
    )
}

function App() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [modalOpen, setModalOpen] = useState(false)
    const [modalMode, setModalMode] = useState('general')
    const [floorPlansUnlocked, setFloorPlansUnlocked] = useState(false)
    const [activeAmenityIndex, setActiveAmenityIndex] = useState(0)
    const amenityTrackRef = useRef(null)
    const rootRef = useRef(null)
    const lenisRef = useRef(null)

    const openEnquiry = (mode = 'general') => {
        lenisRef.current?.stop()
        setModalMode(mode)
        setModalOpen(true)
        setMenuOpen(false)
    }

    const closeEnquiry = () => {
        setModalOpen(false)

        requestAnimationFrame(() => {
            lenisRef.current?.start()
            ScrollTrigger.refresh()
        })
    }

    const unlockFloorPlans = () => {
        setFloorPlansUnlocked(true)
        try {
            window.sessionStorage.setItem('panchvati-floor-plans-unlocked', 'yes')
        } catch {
            // The plans remain unlocked for the current page even if storage is unavailable.
        }
    }

    useEffect(() => {
        try {
            setFloorPlansUnlocked(window.sessionStorage.getItem('panchvati-floor-plans-unlocked') === 'yes')
        } catch {
            // Session storage may be disabled; the enquiry form can still unlock the plans in memory.
        }
    }, [])

    useEffect(() => {
        let alreadyShown = false
        try {
            alreadyShown = window.sessionStorage.getItem('panchvati-enquiry-seen') === 'yes'
        } catch {
            // Continue showing the form if browser storage is unavailable.
        }
        if (alreadyShown) return undefined

        const timer = window.setTimeout(() => {
            lenisRef.current?.stop()
            setModalMode('general')
            setModalOpen(true)
            try {
                window.sessionStorage.setItem('panchvati-enquiry-seen', 'yes')
            } catch {
                // The modal still works without session storage.
            }
        }, 1800)
        return () => window.clearTimeout(timer)
    }, [])

    useEffect(() => {
        if (typeof window === 'undefined') return undefined

        gsap.registerPlugin(ScrollTrigger)

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        let lenis = null
        let lenisTicker = null
        let refreshFrame = 0
        let refreshTimer = 0

        const syncActiveAmenity = () => {
            if (!window.matchMedia('(min-width: 900px)').matches) return

            const steps = rootRef.current?.querySelectorAll('.amenity-step')
            if (!steps?.length) return

            const activationPoint = window.innerHeight * 0.58
            let activeIndex = 0

            steps.forEach((step, index) => {
                if (step.getBoundingClientRect().top <= activationPoint) {
                    activeIndex = index
                }
            })

            setActiveAmenityIndex((current) =>
                current === activeIndex ? current : activeIndex
            )
        }

        const handleScroll = () => {
            ScrollTrigger.update()
            syncActiveAmenity()
        }

        if (!reducedMotion) {
            // Use GSAP's ticker as the single animation clock for Lenis + ScrollTrigger.
            lenis = new Lenis({
                autoRaf: false,
                lerp: 0.085,
                smoothWheel: true,
                syncTouch: false,
                anchors: true,
            })

            lenisRef.current = lenis
            lenis.on('scroll', handleScroll)

            lenisTicker = (time) => {
                lenis?.raf(time * 1000)
            }

            gsap.ticker.add(lenisTicker)
            gsap.ticker.lagSmoothing(0)
        } else {
            lenisRef.current = null
        }

        // Native scroll is also observed as a fallback (including reduced-motion mode).
        window.addEventListener('scroll', syncActiveAmenity, { passive: true })

        const context = gsap.context(() => {
            if (reducedMotion) {
                gsap.set('.reveal-on-scroll', { clearProps: 'all' })
                return
            }

            gsap.fromTo(
                '.hero-content .hero-project-name, .hero-content .hero-kicker, .hero-content h1, .hero-content .hero-description, .hero-content .hero-actions',
                { autoAlpha: 0, y: 34 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 1.05,
                    stagger: 0.13,
                    ease: 'power3.out',
                    delay: 0.18,
                }
            )

            gsap.to('.hero-video', {
                scale: 1.09,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1,
                },
            })

            gsap.utils.toArray('.reveal-on-scroll').forEach((section) => {
                gsap.fromTo(
                    section,
                    { autoAlpha: 0, y: 46 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.95,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 84%',
                            once: true,
                        },
                    }
                )
            })

            gsap.utils.toArray('.location-card').forEach((card, index) => {
                gsap.fromTo(
                    card,
                    { autoAlpha: 0, y: 34, rotateX: 3 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        rotateX: 0,
                        duration: 0.8,
                        delay: index * 0.06,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                            once: true,
                        },
                    }
                )
                const icon = card.querySelector('.location-icon-orbit')
                if (icon) {
                    gsap.fromTo(
                        icon,
                        { scale: 0.72, rotate: -14, y: 10 },
                        {
                            scale: 1,
                            rotate: 0,
                            y: 0,
                            duration: 0.85,
                            delay: index * 0.06 + 0.12,
                            ease: 'back.out(1.7)',
                            scrollTrigger: { trigger: card, start: 'top 90%', once: true },
                        }
                    )
                }
            })

            gsap.utils.toArray('.floor-plan-card').forEach((card, index) => {
                gsap.fromTo(
                    card,
                    { autoAlpha: 0, y: 38, scale: 0.975 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.9,
                        delay: index * 0.12,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 88%',
                            once: true,
                        },
                    }
                )
            })

            gsap.utils.toArray('[data-parallax]').forEach((image) => {
                gsap.fromTo(
                    image,
                    { yPercent: -5 },
                    {
                        yPercent: 5,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: image.closest('figure') || image.parentElement,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 1,
                        },
                    }
                )
            })

            // Bring the left-aligned building artwork into view with a gentle architectural reveal.
            gsap.fromTo(
                '.developer-building-artwork',
                { autoAlpha: 0, x: -72, scale: 0.93 },
                {
                    autoAlpha: 1,
                    x: 0,
                    scale: 1,
                    duration: 1.35,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.developer-section',
                        start: 'top 74%',
                        once: true,
                    },
                }
            )

            // Amenity text steps drive the sticky image on desktop.
            if (window.matchMedia('(min-width: 900px)').matches) {
                gsap.utils.toArray('.amenity-step').forEach((step, index) => {
                    ScrollTrigger.create({
                        trigger: step,
                        start: 'top 58%',
                        end: 'bottom 58%',
                        onEnter: () => setActiveAmenityIndex(index),
                        onEnterBack: () => setActiveAmenityIndex(index),
                    })
                })
            }

            gsap.to('.map-pulse', {
                scale: 1.8,
                opacity: 0.28,
                repeat: -1,
                yoyo: true,
                duration: 1.55,
                ease: 'sine.inOut',
                transformOrigin: 'center center',
            })

            gsap.to('.wordmark-symbol, .footer-wordmark img', {
                y: -3,
                rotate: 2,
                duration: 3.2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                stagger: 0.2,
            })

            gsap.fromTo(
                '.top-scroll-progress',
                { scaleX: 0 },
                {
                    scaleX: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: rootRef.current,
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: true,
                    },
                }
            )
        }, rootRef.current)

        // Recalculate scroll positions after the page's assets and fonts settle.
        const refreshScrollScenes = () => {
            if (refreshFrame) cancelAnimationFrame(refreshFrame)

            refreshFrame = requestAnimationFrame(() => {
                refreshFrame = 0
                ScrollTrigger.refresh()
                syncActiveAmenity()
            })
        }

        const handlePageReturn = () => {
            if (
                document.visibilityState === 'visible' &&
                !document.body.classList.contains('modal-open')
            ) {
                lenis?.start()
            }
            refreshScrollScenes()
        }

        const images = Array.from(rootRef.current?.querySelectorAll('img') ?? [])
        const pendingImages = images.filter((image) => !image.complete)

        pendingImages.forEach((image) => {
            image.addEventListener('load', refreshScrollScenes, { once: true })
            image.addEventListener('error', refreshScrollScenes, { once: true })
        })

        window.addEventListener('load', refreshScrollScenes)
        window.addEventListener('resize', refreshScrollScenes)
        window.addEventListener('orientationchange', refreshScrollScenes)
        window.addEventListener('focus', handlePageReturn)
        window.addEventListener('pageshow', handlePageReturn)
        document.addEventListener('visibilitychange', handlePageReturn)

        if (document.fonts?.ready) {
            document.fonts.ready.then(refreshScrollScenes).catch(() => {})
        }

        // Two animation frames allow React layout and image dimensions to settle first.
        refreshScrollScenes()
        refreshTimer = window.setTimeout(refreshScrollScenes, 700)

        return () => {
            window.clearTimeout(refreshTimer)
            if (refreshFrame) cancelAnimationFrame(refreshFrame)

            pendingImages.forEach((image) => {
                image.removeEventListener('load', refreshScrollScenes)
                image.removeEventListener('error', refreshScrollScenes)
            })

            window.removeEventListener('scroll', syncActiveAmenity)
            window.removeEventListener('load', refreshScrollScenes)
            window.removeEventListener('resize', refreshScrollScenes)
            window.removeEventListener('orientationchange', refreshScrollScenes)
            window.removeEventListener('focus', handlePageReturn)
            window.removeEventListener('pageshow', handlePageReturn)
            document.removeEventListener('visibilitychange', handlePageReturn)

            if (lenis) {
                lenis.off('scroll', handleScroll)
                if (lenisTicker) gsap.ticker.remove(lenisTicker)
                lenis.destroy()
                gsap.ticker.lagSmoothing(500, 33)
            }

            context.revert()
            lenisRef.current = null
        }
    }, [])

    const scrollAmenities = (direction) => {
        if (window.matchMedia('(min-width: 900px)').matches) {
            const steps = document.querySelectorAll('.amenity-step')
            const nextIndex = Math.max(0, Math.min(amenityItems.length - 1, activeAmenityIndex + direction))
            steps[nextIndex]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            return
        }

        const track = amenityTrackRef.current
        const firstCard = track?.querySelector('.amenity-mobile-card')
        if (!track || !firstCard) return
        const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 18
        track.scrollBy({ left: direction * (firstCard.getBoundingClientRect().width + gap), behavior: 'smooth' })
    }

    return (
        <div className="site-shell" ref={rootRef}>
            <div className="top-scroll-progress" aria-hidden="true" />
            <a className="brochure-tab" href={assetUrl('/documents/panchvati-brochure.pdf')} target="_blank" rel="noreferrer">DOWNLOAD BROCHURE <span>↓</span></a>
            <header className="site-header">
                <a className="wordmark" href="#home" aria-label="Panchvati Complex home">
                    <img
                        className="wordmark-symbol"
                        src={assetUrl('/images/panchvati-leaf-mark.jpg')}
                        alt=""
                        aria-hidden="true"
                    />
                    <span className="wordmark-copy">
            <strong>PANCHVATI</strong>
            <small>COMPLEX</small>
          </span>
                </a>
                <div className="header-rera">MAHARERA <span>{RERA}</span></div>
                <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
                    <span /><span />
                </button>
                <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
                    <a href="#overview" onClick={() => setMenuOpen(false)}>Overview</a>
                    <a href="#amenities" onClick={() => setMenuOpen(false)}>Amenities</a>
                    <a href="#layouts" onClick={() => setMenuOpen(false)}>Layouts</a>
                    <a href="#location-advantages" onClick={() => setMenuOpen(false)}>Location</a>
                    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                    <button className="nav-enquire" type="button" onClick={() => openEnquiry()}>Enquire <span>↗</span></button>
                </nav>
            </header>

            <main>
                <section className="hero" id="home">
                    <video className="hero-video" autoPlay muted loop playsInline preload="metadata">
                        <source src={assetUrl('/videos/panchvati-hero.mp4')} type="video/mp4" />
                    </video>
                    <div className="hero-shade" />
                    <div className="hero-content">
                        <p className="hero-project-name">PANCHVATI COMPLEX</p>
                        <p className="hero-kicker"><span /> A PROPOSED RESIDENTIAL & COMMERCIAL ADDRESS</p>
                        <h1>Live Where<br /><em>You Love.</em></h1>
                        <p className="hero-description"><strong>A place to belong. A space to grow.</strong><br />Goddev, Bhayandar East · Thane</p>
                        <div className="hero-actions">
                            <a className="button button-light" href="#overview">Discover Panchvati <span>↗</span></a>
                            <button className="button button-outline-light" type="button" onClick={() => openEnquiry()}>Register your interest</button>
                        </div>
                    </div>
                    <div className="hero-bottomline">
                        <span>01 — PANCHVATI COMPLEX</span>
                        <span>MAHARERA {RERA}</span>
                        <a href="#overview">SCROLL TO EXPLORE ↓</a>
                    </div>
                    <div className="hero-side-note">GODDEV <i /> BHAYANDAR EAST</div>
                </section>
                <section className="overview-section section-pad reveal-on-scroll" id="overview">
                    <div className="section-index">01 <span>THE PROJECT</span></div>
                    <div className="overview-grid">
                        <div className="overview-heading">
                            <p className="eyebrow">AN ADDRESS TO CALL YOUR OWN</p>
                            <h2>Everyday living,<br /><em>thoughtfully considered.</em></h2>
                        </div>
                        <div className="overview-copy">
                            <p className="large-copy">Panchvati Complex is a proposed residential and commercial building by National Associates, at Village Goddev, Bhayandar East.</p>
                            <p>Guided by the thought “Live Where You Love”, the project brings together Vaastu-compliant spaces, a designer entrance lobby, rooftop amenities and everyday conveniences.</p>
                            <button className="text-link" type="button" onClick={() => openEnquiry()}>ENQUIRE ABOUT THE PROJECT <span>↗</span></button>
                        </div>
                    </div>
                    <div className="overview-image-row">
                        <figure className="overview-image-main overview-building-frame" aria-label="Panchvati Complex 3D architectural visualisation">
                            <SafeImage className="overview-building-model" src="/images/panchvati-building-3d.webp" alt="Three-dimensional architectural visualisation of a residential and commercial complex" loading="lazy" />
                            <span className="overview-orbit-dot overview-orbit-dot-one" aria-hidden="true" />
                            <span className="overview-orbit-dot overview-orbit-dot-two" aria-hidden="true" />
                            <figcaption>3D ARTISTIC IMPRESSION</figcaption>
                        </figure>
                        <div className="overview-facts">
                            <div><span>PROJECT BY</span><strong>National Associates</strong></div>
                            <div><span>PROJECT TYPE</span><strong>Residential & commercial</strong></div>
                            <div><span>LOCATION</span><strong>Goddev, Bhayandar East</strong></div>
                            <div><span>MAHARERA</span><strong>{RERA}</strong></div>
                        </div>
                    </div>
                </section>

                <section className="philosophy-section reveal-on-scroll">
                    <div className="philosophy-image">
                        <SafeImage src="/images/amenities/vaastu-compliant-spaces.jpg" alt="Vaastu-compliant living space, artistic impression" loading="lazy" data-parallax />
                        <span>ARTISTIC IMPRESSION</span>
                    </div>
                    <div className="philosophy-copy">
                        <p className="eyebrow">A SENSE OF BELONGING</p>
                        <h2>Spaces for life<br /><em>as it unfolds.</em></h2>
                        <p>From the first welcome at the entrance lobby to the open-air rooftop spaces, the brochure brings together features for comfort, convenience and time well spent.</p>
                        <a className="text-link" href="#amenities">EXPLORE AMENITIES <span>↗</span></a>
                    </div>
                </section>

                <section className="amenities-section section-pad" id="amenities">
                    <div className="section-heading-row amenities-heading-row reveal-on-scroll">
                        <div>
                            <div className="section-index">02 <span>AMENITIES</span></div>
                            <p className="eyebrow">DETAILS THAT MAKE A DIFFERENCE</p>
                            <h2>Thoughtful spaces for<br /><em>everyday living.</em></h2>
                            <p className="amenities-intro">Explore the spaces and facilities shown in the Panchvati Complex brochure. Scroll to move through the gallery.</p>
                        </div>
                        <div className="amenity-carousel-tools">
                            <span>09 BROCHURE VISUALS</span>
                            <div className="carousel-controls">
                                <button type="button" aria-label="Scroll to previous amenity" onClick={() => scrollAmenities(-1)}>←</button>
                                <button type="button" aria-label="Scroll to next amenity" onClick={() => scrollAmenities(1)}>→</button>
                            </div>
                        </div>
                    </div>

                    <div className="amenity-story">
                        <div className="amenity-visual-column">
                            <figure className="amenity-visual-sticky" aria-live="polite">
                                <SafeImage
                                    key={activeAmenityIndex}
                                    className="amenity-story-image"
                                    src={amenityItems[activeAmenityIndex].image}
                                    alt={`${amenityItems[activeAmenityIndex].title}, artistic impression`}
                                    loading="eager"
                                />
                                <div className="amenity-visual-shade" />
                                <figcaption>
                                    <span>0{activeAmenityIndex + 1} OF 09</span>
                                    <div>
                                        <small>{amenityItems[activeAmenityIndex].tag}</small>
                                        <strong>{amenityItems[activeAmenityIndex].title}</strong>
                                    </div>
                                    <em>ARTISTIC IMPRESSION</em>
                                </figcaption>
                            </figure>
                        </div>
                        <div className="amenity-steps">
                            {amenityItems.map((item, index) => (
                                <article className={`amenity-step ${activeAmenityIndex === index ? 'is-active' : ''}`} key={item.title}>
                                    <div className="amenity-step-top"><span>0{index + 1}</span><i /></div>
                                    <p>{item.tag}</p>
                                    <h3>{item.title}</h3>
                                    <span className="amenity-step-detail">{item.detail}</span>
                                </article>
                            ))}
                        </div>
                    </div>

                    <div className="amenity-mobile-gallery-wrap">
                        <div className="amenity-mobile-track" ref={amenityTrackRef} aria-label="Swipe through Panchvati Complex amenities" tabIndex="0">
                            {amenityItems.map((item, index) => (
                                <article className="amenity-mobile-card" key={item.title}>
                                    <figure>
                                        <SafeImage src={item.image} alt={`${item.title}, artistic impression`} loading={index < 3 ? 'eager' : 'lazy'} />
                                        <figcaption>ARTISTIC IMPRESSION <span>0{index + 1}</span></figcaption>
                                    </figure>
                                    <div className="amenity-mobile-copy">
                                        <p>{item.tag}</p>
                                        <h3>{item.title}</h3>
                                        <span>{item.detail}</span>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <div className="amenity-scroll-footer">
                            <span>← SWIPE TO EXPLORE →</span>
                            <span>09 BROCHURE VISUALS</span>
                        </div>
                    </div>

                    <div className="amenity-extras">
                        <p className="eyebrow">MORE EVERYDAY CONVENIENCES</p>
                        <div className="amenity-extra-list">
                            {additionalFeatures.map((feature) => <span key={feature}>{feature}</span>)}
                        </div>
                    </div>
                </section>

                <section className="layouts-section section-pad reveal-on-scroll" id="layouts">
                    <div className="section-index">03 <span>THE LAYOUTS</span></div>
                    <div className="layouts-heading">
                        <div>
                            <p className="eyebrow">ORIGINAL DRAWINGS FROM THE BROCHURE</p>
                            <h2>Explore the <em>layouts.</em></h2>
                        </div>
                        <p>Two original floor-plan drawings are available to view after submitting your details.</p>
                    </div>

                    <div className={`floor-plan-grid ${floorPlansUnlocked ? 'is-unlocked' : 'is-locked'}`}>
                        <article className="floor-plan-card">
                            <div className={`floor-plan-square ${floorPlansUnlocked ? 'is-open' : 'is-locked'}`}>
                                <SafeImage src="/images/floor-plans/typical-floor-plan.webp" alt="Original Panchvati Complex typical floor plan from the brochure" loading="lazy" />
                                {!floorPlansUnlocked ? (
                                    <button className="plan-lock-overlay" type="button" onClick={() => openEnquiry('floor-plan')} aria-label="Unlock typical floor plan">
                                        <span className="plan-lock-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><rect x="4.5" y="10" width="15" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3" /><path d="M12 14v3" /></svg></span>
                                        <small>FLOOR PLAN 01</small>
                                        <strong>Unlock to view</strong>
                                        <b>REQUEST ACCESS ↗</b>
                                    </button>
                                ) : (
                                    <a className="plan-open-link" href={assetUrl('/images/floor-plans/typical-floor-plan.webp')} target="_blank" rel="noreferrer">VIEW FULL PLAN ↗</a>
                                )}
                            </div>
                            <div className="floor-plan-card-copy">
                                <span>01 · RESIDENTIAL LEVELS</span>
                                <h3>Typical Floor Plan</h3>
                                <p>2nd–6th, 8th–11th, 13th–16th, 18th–21st and 23rd–24th floors.</p>
                            </div>
                        </article>

                        <article className="floor-plan-card">
                            <div className={`floor-plan-square ${floorPlansUnlocked ? 'is-open' : 'is-locked'}`}>
                                <SafeImage src="/images/floor-plans/refuge-floor-plan.webp" alt="Original Panchvati Complex refuge floor plan from the brochure" loading="lazy" />
                                {!floorPlansUnlocked ? (
                                    <button className="plan-lock-overlay" type="button" onClick={() => openEnquiry('floor-plan')} aria-label="Unlock refuge floor plan">
                                        <span className="plan-lock-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><rect x="4.5" y="10" width="15" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3" /><path d="M12 14v3" /></svg></span>
                                        <small>FLOOR PLAN 02</small>
                                        <strong>Unlock to view</strong>
                                        <b>REQUEST ACCESS ↗</b>
                                    </button>
                                ) : (
                                    <a className="plan-open-link" href={assetUrl('/images/floor-plans/refuge-floor-plan.webp')} target="_blank" rel="noreferrer">VIEW FULL PLAN ↗</a>
                                )}
                            </div>
                            <div className="floor-plan-card-copy">
                                <span>02 · REFUGE LEVELS</span>
                                <h3>Refuge Floor Plan</h3>
                                <p>7th, 12th, 17th and 22nd floors.</p>
                            </div>
                        </article>
                    </div>

                    {!floorPlansUnlocked ? (
                        <div className="layouts-cta">
                            <span>Access both original brochure drawings.</span>
                            <button className="button button-dark" type="button" onClick={() => openEnquiry('floor-plan')}>Unlock floor plans <span>↗</span></button>
                        </div>
                    ) : (
                        <div className="floor-plans-unlocked-note"><span>✓</span> Both brochure floor plans are unlocked for this browsing session.</div>
                    )}
                </section>

                <section className="location-advantages section-pad reveal-on-scroll" id="location-advantages">
                    <div className="section-index">04 <span>THE NEIGHBOURHOOD</span></div>
                    <div className="location-heading"><div><p className="eyebrow">CONNECTED TO WHAT MATTERS</p><h2>Close to your <em>everyday.</em></h2></div><p>Everyday destinations around Panchvati Complex, as listed in the project brochure.</p></div>
                    <div className="location-grid">
                        {locationGroups.map((group) => (
                            <article className="location-card" key={group.number}>
                                <div className="location-card-top">
                                    <span>{group.number} <i /> 06</span>
                                    <div className="location-icon-orbit">
                                        <span className="location-icon-halo" />
                                        <LocationIcon type={group.icon} />
                                    </div>
                                </div>
                                <p className="location-card-kicker">{group.kicker}</p>
                                <h3>{group.title}</h3>
                                <ul>{group.lines.map((line) => <li key={line}>{line}</li>)}</ul>
                            </article>
                        ))}
                    </div>
                    <p className="distance-note">Distances and travel times are as stated in the project brochure and have not been independently verified.</p>
                </section>

                <section className="map-section section-pad reveal-on-scroll" id="location-plan">
                    <div className="map-copy">
                        <div className="section-index">05 <span>FIND PANCHVATI</span></div>
                        <p className="eyebrow">THE LOCATION PLAN</p>
                        <h2>Find your way<br /><em>to Panchvati.</em></h2>
                        <p>The original locality plan from the project brochure, highlighting the surrounding roads, landmarks and proposed project site.</p>
                        <div className="map-address"><span>PROJECT SITE</span><strong>{SITE_ADDRESS}</strong></div>
                        <a className="button button-dark" href={MAPS_URL} target="_blank" rel="noreferrer">Open directions <span>↗</span></a>
                    </div>
                    <figure className="location-plan-image">
                        <SafeImage src="/images/panchvati-location-plan.webp" alt="Panchvati Complex location plan from the project brochure, showing Bhayandar East and West, Cabin Road, BP Road, Kajri Sweets, Abhinav College and the proposed project site" loading="lazy" data-parallax />
                        <span className="map-pulse" aria-label="Proposed project site" />
                        <figcaption>LOCATION PLAN · PROJECT BROCHURE</figcaption>
                    </figure>
                </section>

                <section className="developer-section reveal-on-scroll" id="about">
                    <div className="developer-image" aria-label="Panchvati Complex building artistic impression">
                        <SafeImage className="developer-building-artwork" src="/images/project-building-artistic-impression.webp" alt="Panchvati Complex building architectural illustration from the project brochure" loading="lazy" data-parallax />
                        <span className="developer-image-caption">ARTISTIC IMPRESSION</span>
                    </div>
                    <div className="developer-copy">
                        <div className="section-index">06 <span>THE PEOPLE BEHIND THE PROJECT</span></div>
                        <p className="eyebrow">BUILT BY NATIONAL ASSOCIATES</p>
                        <h2>A considered approach<br />to <em>building homes.</em></h2>
                        <p>Panchvati Complex is a project by National Associates, with a professional team identified in the project brochure.</p>
                        <div className="team-list">
                            <div><span>PROJECT BY</span><strong>National Associates</strong></div>
                            <div><span>ARCHITECT</span><strong>Ar. Dinanath Deshpande</strong></div>
                            <div><span>RCC CONSULTANT</span><strong>SHM Consultants</strong></div>
                            <div><span>LEGAL ADVISOR</span><strong>R. K. Mishra</strong></div>
                        </div>
                        <div className="track-record"><p className="eyebrow">COMPLETED PROJECTS IN MIRA ROAD</p><div><strong>Vasudev Planet</strong><strong>Vasudev Sky High</strong></div></div>
                    </div>
                </section>

                <section className="contact-section section-pad reveal-on-scroll" id="contact">
                    <div className="contact-intro">
                        <div className="section-index">07 <span>GET IN TOUCH</span></div>
                        <p className="eyebrow">YOUR NEXT STEP STARTS HERE</p>
                        <h2>Let's start a <em>conversation.</em></h2>
                        <p>Ask about the project, request floor plans or arrange a site visit with the Panchvati team.</p>
                        <a className="contact-phone" href={`tel:+91${PHONE}`}>{PHONE} <span>↗</span></a>
                    </div>
                    <div className="contact-details">
                        <div><span>PROJECT SITE ADDRESS</span><strong>Proposed Residential & Commercial Building<br />{SITE_ADDRESS}</strong></div>
                        <div><span>MAHARERA REGISTRATION</span><strong>{RERA}</strong><a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noreferrer">maharera.mahaonline.gov.in ↗</a></div>
                        <button className="button button-dark" type="button" onClick={() => openEnquiry()}>Send an enquiry <span>↗</span></button>
                    </div>
                </section>
            </main>

            <footer className="site-footer">
                <div className="footer-main">
                    <div className="footer-brand-block">
                        <a className="footer-wordmark" href="#home" aria-label="Panchvati Complex home">
                            <span><strong>PANCHVATI</strong><small>COMPLEX</small></span>
                        </a>
                        <p>‘Live Where You Love.’<br />A proposed residential and commercial project by National Associates in Goddev, Bhayandar East.</p>
                        <span className="footer-rera">MAHARERA REGISTRATION <strong>{RERA}</strong></span>
                    </div>

                    <div className="footer-contact-us">
                        <p className="footer-contact-eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p>
                        <h2>Contact Us</h2>
                        <a className="footer-contact-link" href="https://wa.me/919321122731" target="_blank" rel="noreferrer" aria-label="Chat with Panchvati Complex on WhatsApp">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none"><path d="M20.1 11.7a8.1 8.1 0 0 1-12 7.1L4 20l1.2-4A8.1 8.1 0 1 1 20.1 11.7Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.3 8.2c.2-.5.5-.5.8-.5h.4c.2 0 .3.1.4.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.2.2-.1.4 0 .6.6 1 1.3 1.7 2.3 2.2.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .3-.2 1-.7 1.3-.5.4-1 .5-1.6.4-.5-.1-1.1-.3-1.8-.6-2.7-1.2-4.4-4-4.5-4.2-.1-.2-.7-.9-.7-1.7 0-.8.4-1.2.5-1.4Z" fill="currentColor"/></svg>
                </span>
                            <span><small>WHATSAPP</small><strong>+91 93211 22731</strong></span>
                            <b className="footer-link-arrow">↗</b>
                        </a>
                        <a className="footer-contact-link" href="mailto:panchvatioff25@gmail.com" aria-label="Email Panchvati Complex">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/><path d="m4.5 7 7.5 6 7.5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                            <span><small>EMAIL</small><strong>panchvatioff25@gmail.com</strong></span>
                            <b className="footer-link-arrow">↗</b>
                        </a>
                        <div className="footer-socials" aria-label="Panchvati Complex social media">
                            <a href="https://www.instagram.com/panchvatibhayander?gwpx=YjhvcWNjY3N3MXoy" target="_blank" rel="noreferrer" aria-label="Panchvati Complex on Instagram">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.7"/><circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.7"/><circle cx="17.7" cy="6.7" r="1.1" fill="currentColor"/></svg>
                                <span>Instagram</span>
                            </a>
                            <a href="https://www.facebook.com/people/Panchvati-Complex/61554787515370/#" target="_blank" rel="noreferrer" aria-label="Panchvati Complex on Facebook">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V10H7.6v3h2.7v8h3.2Z"/></svg>
                                <span>Facebook</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-links"><a href="#overview">Overview</a><a href="#amenities">Amenities</a><a href="#layouts">Layouts</a><a href="#location-advantages">Location</a><a href="#about">About</a><a href="#contact">Contact</a></div>
                <div className="footer-bottom"><span>MAHARERA {RERA}</span><span>© {new Date().getFullYear()} PANCHVATI COMPLEX</span><span>GODDEV · BHAYANDAR EAST</span></div>
            </footer>

            <div className="floating-actions" aria-label="Quick contact actions">
                <a className="floating-call" href={`tel:+91${PHONE}`}><span>CALL NOW</span><b>↗</b></a>
                <button className="floating-enquire" type="button" onClick={() => openEnquiry()}>ENQUIRE NOW <span>↗</span></button>
            </div>

            <EnquiryModal open={modalOpen} onClose={closeEnquiry} mode={modalMode} onFloorPlanAccess={unlockFloorPlans} />
        </div>
    )
}

export default App
