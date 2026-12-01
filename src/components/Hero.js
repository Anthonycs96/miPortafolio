'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowDownRight, ArrowUpRight, Atom, Code2, Database, FileCode2, GitBranch } from 'lucide-react'
import portrait from '../../assets/imagen2.jpg'

const snippets = {
    'perfil.ts': { variable: 'anthony', entries: [['área', 'Software'], ['base', 'Lima, Perú'], ['proyecto', 'Movendi GO']] },
    'saas.ts': { variable: 'movendi', entries: [['web', 'Next.js'], ['api', 'NestJS'], ['datos', 'PostgreSQL']] },
}

function PortraitPanel() {
    const [file, setFile] = useState('perfil.ts')
    const snippet = snippets[file]
    return (
        <div className="hero-visual">
            <div className="hero-orbit" aria-hidden="true" />
            <div className="hero-picture"><Image src={portrait} fill priority sizes="(max-width: 700px) 245px, 338px" alt="Retrato de Anthony Carhuayalle" /></div>
            <div className="hero-code">
                <div className="code-files" role="group" aria-label="Archivos de presentación">
                    {Object.keys(snippets).map(name => <button key={name} type="button" aria-pressed={name === file} aria-controls="hero-snippet" onClick={() => setFile(name)}><FileCode2 size={12} />{name}</button>)}
                </div>
                <code className="code-lines" id="hero-snippet" aria-live="polite">
                    <span className="code-entry" key={file}>
                        <span><b>const</b> {snippet.variable} = {'{'}</span>
                        {snippet.entries.map(([key, value]) => <span key={key} className="code-prop">{key}: <i>&quot;{value}&quot;</i>,</span>)}
                        <span>{'}'}</span>
                    </span>
                </code>
            </div>
        </div>
    )
}

export default function Hero() {
    return (
        <header id="inicio" className="folio-hero">
            <div className="folio-width hero-grid">
                <div className="folio-intro">
                    <p className="folio-kicker"><Code2 size={16} aria-hidden="true" /> <span className="hero-typed">Desarrollo de software</span></p>
                    <h1>Hola, soy<br /><span>Anthony.</span></h1>
                    <p className="folio-lead">Desarrollo aplicaciones web para equipos que trabajan en campo. Mi proyecto principal es <strong>Movendi GO</strong>, un SaaS que reúne transporte, restaurantes, tiendas y citas.</p>
                    <div className="folio-actions">
                        <a className="folio-button" href="#movendi-go">Explorar Movendi GO <ArrowDownRight size={17} /></a>
                        <a className="folio-link" href="#about">Mi historia <ArrowUpRight size={15} /></a>
                    </div>
                    <ul className="hero-tech" aria-label="Tecnologías que utilizo">
                        <li><b className="tech-ts">TS</b>TypeScript</li><li><Atom className="tech-react" size={19} />React</li>
                        <li><Database className="tech-db" size={17} />PostgreSQL</li><li><GitBranch className="tech-git" size={17} />Git</li>
                    </ul>
                </div>
                <PortraitPanel />
            </div>
        </header>
    )
}
