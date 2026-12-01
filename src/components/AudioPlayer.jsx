'use client'

import { useEffect, useRef, useState } from 'react'
import { ExternalLink, Music2, X } from 'lucide-react'

const adventureId = 'GDnS0ZUuljc'
const preferenceKey = 'portfolio-music-video'
const videoIdPattern = /^[A-Za-z0-9_-]{11}$/
const youtubeHosts = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com']
const watchUrl = id => 'https://www.youtube.com/watch?v=' + id

function getVideoId(value) {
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
        }
        return videoIdPattern.test(id ?? '') ? id : null
    } catch {
        return null
    }
}

export default function AudioPlayer() {
    const [open, setOpen] = useState(false)
    const [videoId, setVideoId] = useState(adventureId)
    const [link, setLink] = useState('')
    const [error, setError] = useState('')
    const trigger = useRef(null)
    const panel = useRef(null)

    useEffect(() => {
        try {
            const savedId = localStorage.getItem(preferenceKey)
            if (videoIdPattern.test(savedId ?? '')) {
                setVideoId(savedId)
                setLink(watchUrl(savedId))
            }
        } catch {
            // El reproductor sigue disponible si el navegador bloquea el almacenamiento.
        }
    }, [])

    useEffect(() => {
        if (open) panel.current?.focus()
    }, [open])

    function close() {
        setOpen(false)
        trigger.current?.focus()
    }

    function selectVideo(id) {
        setVideoId(id)
        setLink(id === adventureId ? '' : watchUrl(id))
        setError('')
        try {
            if (id === adventureId) localStorage.removeItem(preferenceKey)
            else localStorage.setItem(preferenceKey, id)
        } catch {
            // La selección de esta visita se conserva en el estado del componente.
        }
    }

    function handleSubmit(event) {
        event.preventDefault()
        const id = getVideoId(link)
        if (!id) {
            setError('Pega el enlace de un video de YouTube o YouTube Music.')
            return
        }
        selectVideo(id)
    }

    return (
        <div className="music-widget" onKeyDown={event => { if (event.key === 'Escape' && open) close() }}>
            <button
                ref={trigger}
                type="button"
                className="music-trigger"
                title="Música"
                aria-expanded={open}
                aria-controls={open ? 'music-panel' : undefined}
                onClick={() => open ? close() : setOpen(true)}
            >
                <Music2 size={17} aria-hidden="true" /> Música
            </button>
            {open && (
                <section className="music-panel" id="music-panel" aria-labelledby="music-heading" ref={panel} tabIndex={-1}>
                    <div className="music-heading">
                        <h2 id="music-heading">{videoId === adventureId ? 'Música de aventura' : 'Tu música'}</h2>
                        <button type="button" aria-label="Cerrar reproductor" onClick={close}><X size={19} /></button>
                    </div>
                    <iframe
                        key={videoId}
                        title="Reproductor de YouTube"
                        src={'https://www.youtube.com/embed/' + videoId + '?playsinline=1'}
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                    />
                    <form className="music-form" onSubmit={handleSubmit}>
                        <label htmlFor="music-url">Enlace de YouTube</label>
                        <div className="music-fields">
                            <input
                                id="music-url"
                                inputMode="url"
                                autoComplete="off"
                                placeholder="https://youtu.be/…"
                                maxLength={2048}
                                value={link}
                                aria-invalid={Boolean(error)}
                                aria-describedby={error ? 'music-error' : undefined}
                                onChange={event => { setLink(event.target.value); setError('') }}
                            />
                            <button type="submit">Cargar</button>
                        </div>
                        {error && <p id="music-error" role="alert">{error}</p>}
                    </form>
                    <div className="music-links">
                        <button type="button" disabled={videoId === adventureId && !link && !error} onClick={() => selectVideo(adventureId)}>Volver a aventura</button>
                        <a href={watchUrl(videoId)} target="_blank" rel="noopener noreferrer">Abrir en YouTube <ExternalLink size={13} aria-hidden="true" /></a>
                    </div>
                </section>
            )}
        </div>
    )
}
