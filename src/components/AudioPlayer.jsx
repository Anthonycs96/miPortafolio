'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Music2, Pause, Play, X } from 'lucide-react'

const adventure = { type: 'youtube', source: 'GDnS0ZUuljc' }
const trackKey = 'portfolio-music-track'
const previousTrackKey = 'portfolio-music-video'
const volumeKey = 'portfolio-music-volume'
const hoverDismissDelay = 350
const touchDismissDelay = 5000
const videoIdPattern = /^[A-Za-z0-9_-]{11}$/
const audioExtension = /\.(mp3|m4a|aac|ogg|opus|wav|flac|weba)$/i
const youtubeHosts = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com']
const watchUrl = id => 'https://www.youtube.com/watch?v=' + id
let youtubeApi

function parseTrack(value) {
    const input = value.trim()
    if (!input) return null
    try {
        const url = new URL(input.includes('://') ? input : 'https://' + input)
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.port) return null
        const [, section, pathId, extra] = url.pathname.split('/')
        let id
        if (url.hostname === 'youtu.be' && !pathId) {
            id = section
        } else if (youtubeHosts.includes(url.hostname)) {
            if (url.pathname === '/watch') id = url.searchParams.get('v')
            if (['shorts', 'live', 'embed'].includes(section) && !extra) id = pathId
        } else if (url.protocol === 'https:' && audioExtension.test(url.pathname)) {
            return { type: 'audio', source: url.href }
        }
        return videoIdPattern.test(id ?? '') ? { type: 'youtube', source: id } : null
    } catch {
        return null
    }
}

function storedValue(key) {
    try { return localStorage.getItem(key) } catch { return null }
}

function saveValue(key, value) {
    try {
        if (value === null) localStorage.removeItem(key)
        else localStorage.setItem(key, value)
    } catch {
        // La preferencia de esta visita permanece disponible en la interfaz.
    }
}

function getYouTubeApi() {
    if (window.YT?.Player) return Promise.resolve(window.YT)
    if (youtubeApi) return youtubeApi

    youtubeApi = new Promise((resolve, reject) => {
        const script = document.createElement('script')
        const previousReady = window.onYouTubeIframeAPIReady
        function fail() {
            window.clearTimeout(timeout)
            window.onYouTubeIframeAPIReady = previousReady
            script.remove()
            reject(new Error('YouTube no está disponible'))
        }
        const timeout = window.setTimeout(fail, 12000)
        window.onYouTubeIframeAPIReady = () => {
            window.clearTimeout(timeout)
            window.onYouTubeIframeAPIReady = previousReady
            resolve(window.YT)
            previousReady?.()
        }
        script.src = 'https://www.youtube.com/iframe_api'
        script.onerror = fail
        document.head.append(script)
    }).catch(error => {
        youtubeApi = null
        throw error
    })
    return youtubeApi
}

export default function AudioPlayer() {
    const [panelOpen, setPanelOpen] = useState(false)
    const [touched, setTouched] = useState(false)
    const [editing, setEditing] = useState(false)
    const [track, setTrack] = useState(adventure)
    const [volume, setVolume] = useState(30)
    const [status, setStatus] = useState('idle')
    const [activated, setActivated] = useState(false)
    const [attempt, setAttempt] = useState(0)
    const [draft, setDraft] = useState('')
    const [inputError, setInputError] = useState('')
    const [notice, setNotice] = useState('')
    const widget = useRef(null)
    const panel = useRef(null)
    const trigger = useRef(null)
    const changeButton = useRef(null)
    const input = useRef(null)
    const audio = useRef(null)
    const videoSlot = useRef(null)
    const video = useRef(null)
    const wakeOnClick = useRef(true)
    const wantsPlayback = useRef(false)
    const resumeWhenVisible = useRef(false)
    const currentTrack = useRef(adventure)
    const currentVolume = useRef(30)
    const hoverTimer = useRef(null)
    const animationReduced = useReducedMotion()
    const isAdventure = track.type === adventure.type && track.source === adventure.source

    useEffect(() => {
        const previous = storedValue(previousTrackKey)
        const savedLink = storedValue(trackKey) ?? (videoIdPattern.test(previous ?? '') ? watchUrl(previous) : '')
        const savedTrack = parseTrack(savedLink)
        if (savedTrack) {
            currentTrack.current = savedTrack
            setTrack(savedTrack)
        }
        const savedVolume = storedValue(volumeKey)
        const number = Number(savedVolume)
        if (savedVolume !== null && Number.isFinite(number) && number >= 0 && number <= 100) {
            currentVolume.current = number
            setVolume(number)
        }
    }, [])

    const fail = useCallback((failedTrack) => {
        if (failedTrack !== currentTrack.current) return

        if (failedTrack.type === adventure.type && failedTrack.source === adventure.source) {
            wantsPlayback.current = false
            setNotice('No se pudo iniciar la pista de aventura. Prueba reproducirla de nuevo.')
            setStatus('error')
            return
        }

        saveValue(trackKey, null)
        saveValue(previousTrackKey, null)
        currentTrack.current = adventure
        setTrack(adventure)
        setNotice('La pista elegida no está disponible. Se recuperó la música de aventura.')
        setStatus(wantsPlayback.current ? 'loading' : 'paused')
    }, [])

    const playAudio = useCallback(() => {
        const element = audio.current
        const playingTrack = currentTrack.current
        if (!element || playingTrack.type !== 'audio') return
        element.volume = currentVolume.current / 100
        element.play().catch(error => {
            if (currentTrack.current !== playingTrack || !wantsPlayback.current) return
            if (error.name === 'NotAllowedError') setStatus('blocked')
            else if (error.name !== 'AbortError') fail(playingTrack)
        })
    }, [fail])

    const play = useCallback(() => {
        wakeOnClick.current = false
        wantsPlayback.current = true
        setActivated(true)
        setStatus('loading')
        if (currentTrack.current.type === 'audio') {
            playAudio()
        } else if (video.current) {
            // Mostrar el video antes de reanudarlo programáticamente.
            requestAnimationFrame(() => {
                if (wantsPlayback.current) video.current?.playVideo()
            })
        }
    }, [playAudio])

    const pause = useCallback(() => {
        wantsPlayback.current = false
        if (currentTrack.current.type === 'audio') audio.current?.pause()
        else video.current?.pauseVideo()
        setStatus('paused')
    }, [])

    useEffect(() => {
        function firstClick(event) {
            if (!event.isTrusted || !wakeOnClick.current || widget.current?.contains(event.target)) return
            play()
        }
        function visibilityChanged() {
            if (currentTrack.current.type !== 'youtube') return
            if (document.hidden && wantsPlayback.current) {
                resumeWhenVisible.current = true
                pause()
            } else if (!document.hidden && resumeWhenVisible.current) {
                resumeWhenVisible.current = false
                play()
            }
        }
        window.addEventListener('click', firstClick)
        document.addEventListener('visibilitychange', visibilityChanged)
        return () => {
            window.removeEventListener('click', firstClick)
            document.removeEventListener('visibilitychange', visibilityChanged)
        }
    }, [play, pause])

    useEffect(() => {
        if (!activated || track.type !== 'youtube') return

        const slot = videoSlot.current
        const source = new URL('https://www.youtube.com/embed/' + track.source)
        source.search = new URLSearchParams({ enablejsapi: '1', playsinline: '1', origin: location.origin })
        const frame = document.createElement('iframe')
        frame.title = 'Reproductor de YouTube'
        frame.src = source.href
        frame.referrerPolicy = 'strict-origin-when-cross-origin'
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
        frame.allowFullscreen = true
        slot.append(frame)

        let disposed = false
        let instance
        const readyTimeout = window.setTimeout(() => {
            if (!disposed) fail(track)
        }, 18000)
        getYouTubeApi().then(YT => {
            if (disposed) return
            instance = new YT.Player(frame, {
                events: {
                    onReady: ({ target }) => {
                        if (disposed) return
                        window.clearTimeout(readyTimeout)
                        video.current = target
                        target.setVolume(currentVolume.current)
                        if (wantsPlayback.current && !document.hidden) target.playVideo()
                    },
                    onStateChange: ({ data, target }) => {
                        if (disposed) return
                        if (data === YT.PlayerState.PLAYING) {
                            if (document.hidden) {
                                resumeWhenVisible.current = true
                                pause()
                                return
                            }
                            wantsPlayback.current = true
                            setStatus('playing')
                        }
                        if (data === YT.PlayerState.ENDED && wantsPlayback.current && !document.hidden) {
                            target.seekTo(0, true)
                            target.playVideo()
                        } else if ([YT.PlayerState.PAUSED, YT.PlayerState.ENDED].includes(data)) {
                            wantsPlayback.current = false
                            setStatus('paused')
                        }
                    },
                    onAutoplayBlocked: () => {
                        if (!disposed && wantsPlayback.current) setStatus('blocked')
                    },
                    onError: () => {
                        window.clearTimeout(readyTimeout)
                        if (!disposed) fail(track)
                    },
                },
            })
        }).catch(() => {
            window.clearTimeout(readyTimeout)
            if (!disposed) fail(track)
        })

        return () => {
            disposed = true
            window.clearTimeout(readyTimeout)
            video.current = null
            instance?.destroy()
            frame.remove()
        }
    }, [activated, attempt, fail, pause, track])

    useEffect(() => {
        if (track.type === 'audio' && wantsPlayback.current) playAudio()
    }, [track, playAudio])

    useEffect(() => {
        if (editing) input.current?.focus()
    }, [editing])

    const closePanel = useCallback((restoreFocus = false) => {
        window.clearTimeout(hoverTimer.current)
        setPanelOpen(false)
        setEditing(false)
        setInputError('')
        if (restoreFocus) trigger.current?.focus()
    }, [])

    useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

    useEffect(() => {
        if (!panelOpen) return
        const container = widget.current
        let touchTimer

        function closeOutside(event) {
            if (!container.contains(event.target)) closePanel()
        }

        function scheduleTouchDismiss() {
            window.clearTimeout(touchTimer)
            if (!touched || editing) return
            touchTimer = window.setTimeout(() => {
                if (!panel.current?.contains(document.activeElement) || !document.activeElement.matches(':focus-visible')) {
                    closePanel()
                }
            }, touchDismissDelay)
        }

        scheduleTouchDismiss()
        container.addEventListener('pointerdown', scheduleTouchDismiss)
        document.addEventListener('pointerdown', closeOutside)
        return () => {
            window.clearTimeout(touchTimer)
            container.removeEventListener('pointerdown', scheduleTouchDismiss)
            document.removeEventListener('pointerdown', closeOutside)
        }
    }, [closePanel, editing, panelOpen, touched])

    function enterControls(event) {
        if (event.pointerType !== 'mouse') return
        window.clearTimeout(hoverTimer.current)
        if (event.currentTarget === trigger.current) {
            setTouched(false)
            setPanelOpen(true)
        }
    }

    function leaveControls(event) {
        if (event.pointerType !== 'mouse' || editing) return
        window.clearTimeout(hoverTimer.current)
        hoverTimer.current = window.setTimeout(() => {
            if (!panel.current?.contains(document.activeElement) || !document.activeElement.matches(':focus-visible')) {
                closePanel()
            }
        }, hoverDismissDelay)
    }

    function activateControls(event) {
        window.clearTimeout(hoverTimer.current)
        if (event.nativeEvent.pointerType === 'mouse') {
            setTouched(false)
            setPanelOpen(true)
        } else if (panelOpen) {
            closePanel(true)
        } else {
            setTouched(event.detail !== 0)
            setPanelOpen(true)
            if (event.detail === 0) {
                requestAnimationFrame(() => panel.current?.querySelector('.music-play')?.focus())
            }
        }
    }

    function selectTrack(next) {
        resumeWhenVisible.current = false
        setInputError('')
        setNotice('')
        setEditing(false)
        if (track.type === next.type && track.source === next.source) {
            if (status === 'error') setAttempt(value => value + 1)
            play()
            return
        }

        audio.current?.pause()
        wantsPlayback.current = true
        wakeOnClick.current = false
        currentTrack.current = next
        setTrack(next)
        setActivated(true)
        setStatus('loading')
        saveValue(previousTrackKey, null)
        const nextIsAdventure = next.type === adventure.type && next.source === adventure.source
        saveValue(trackKey, nextIsAdventure ? null : next.type === 'youtube' ? watchUrl(next.source) : next.source)
    }

    function changeVolume(event) {
        const next = Number(event.target.value)
        currentVolume.current = next
        setVolume(next)
        if (audio.current) audio.current.volume = next / 100
        video.current?.setVolume(next)
        saveValue(volumeKey, String(next))
    }

    function submitTrack(event) {
        event.preventDefault()
        const next = parseTrack(draft)
        if (next) {
            selectTrack(next)
            changeButton.current?.focus()
        } else {
            setInputError('Pega un enlace de YouTube o un enlace HTTPS directo a un archivo de audio.')
        }
    }

    function togglePlayback() {
        resumeWhenVisible.current = false
        if (status === 'playing' || status === 'loading') pause()
        else {
            setNotice('')
            if (status === 'error') setAttempt(value => value + 1)
            play()
        }
    }

    const hasVideo = activated && track.type === 'youtube'
    const showVideo = hasVideo && !['paused', 'error'].includes(status)
    const canPause = status === 'playing' || status === 'loading'

    return (
        <div
            className="music-widget"
            ref={widget}
            onKeyDown={event => {
                if (event.key === 'Escape' && panelOpen) closePanel(true)
            }}
            onBlur={event => {
                if (panelOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closePanel()
            }}
        >
            <audio
                ref={audio}
                src={track.type === 'audio' ? track.source : undefined}
                preload="none"
                loop
                onPlaying={() => { if (currentTrack.current.type === 'audio' && wantsPlayback.current) setStatus('playing') }}
                onError={() => { if (track.type === 'audio') fail(track) }}
            />

            <AnimatePresence initial={false}>
                {panelOpen && (
                    <motion.section
                        id="music-panel"
                        className="music-panel"
                        aria-labelledby="music-heading"
                        ref={panel}
                        onPointerEnter={enterControls}
                        onPointerLeave={leaveControls}
                        initial={animationReduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={animationReduced ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: animationReduced ? 0 : 0.18 }}
                    >
                        <div className="music-heading">
                            <h2 id="music-heading">{isAdventure ? 'Música de aventura' : 'Tu música'}</h2>
                            <button type="button" aria-label="Cerrar controles de música" onClick={() => closePanel(true)}><X size={19} /></button>
                        </div>
                        <div className="music-settings">
                            <button className="music-play" type="button" onClick={togglePlayback}>
                                {canPause ? <Pause size={16} /> : <Play size={16} />} {canPause ? 'Pausar' : 'Reproducir'}
                            </button>
                            <label className="music-volume" htmlFor="music-volume">
                                <span>Volumen <output>{volume}%</output></span>
                                <input id="music-volume" type="range" min="0" max="100" value={volume} onChange={changeVolume} />
                            </label>
                        </div>
                        {notice && <p className="music-notice" role="status">{notice}</p>}
                        {status === 'blocked' && <p className="music-notice" role="status">Pulsa Reproducir para iniciar la música.</p>}
                        <div className="music-links">
                            <button ref={changeButton} type="button" aria-expanded={editing} onClick={() => {
                                setDraft('')
                                setInputError('')
                                window.clearTimeout(hoverTimer.current)
                                setEditing(value => !value)
                            }}>Cambiar música</button>
                            <button type="button" disabled={isAdventure} onClick={() => selectTrack(adventure)}>Volver a aventura</button>
                        </div>
                        {editing && (
                            <form className="music-form" onSubmit={submitTrack}>
                                <label htmlFor="music-url">Enlace de YouTube o audio</label>
                                <div className="music-fields">
                                    <input
                                        ref={input}
                                        id="music-url"
                                        inputMode="url"
                                        autoComplete="off"
                                        placeholder="https://youtu.be/…"
                                        maxLength={2048}
                                        value={draft}
                                        aria-invalid={Boolean(inputError)}
                                        aria-describedby={inputError ? 'music-error' : undefined}
                                        onChange={event => { setDraft(event.target.value); setInputError('') }}
                                    />
                                    <button type="submit">Cargar</button>
                                </div>
                                {inputError && <p id="music-error" role="alert">{inputError}</p>}
                            </form>
                        )}
                    </motion.section>
                )}
            </AnimatePresence>

            <div className="music-dock">
                {hasVideo && <div className="music-video" ref={videoSlot} hidden={!showVideo} />}
                <button
                    ref={trigger}
                    type="button"
                    className="music-trigger"
                    aria-label="Música"
                    title="Música"
                    aria-expanded={panelOpen}
                    aria-controls={panelOpen ? 'music-panel' : undefined}
                    data-playing={status === 'playing'}
                    onPointerEnter={enterControls}
                    onPointerLeave={leaveControls}
                    onClick={activateControls}
                >
                    <Music2 size={18} aria-hidden="true" />
                    {status === 'playing' && <span className="music-meter" aria-hidden="true"><i /><i /><i /></span>}
                </button>
            </div>
        </div>
    )
}
