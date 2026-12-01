import { ArrowUpRight, Code2, Moon, Sun } from 'lucide-react'

export default function Navbar({ dark, onToggleTheme }) {
    return (
        <nav className="folio-nav" aria-label="Navegación principal">
            <div className="folio-width">
                <a className="folio-brand" href="#inicio"><Code2 size={18} aria-hidden="true" />anthony<span>.dev</span></a>
                <div className="folio-nav-links">
                    <a href="#movendi-go">Movendi GO</a>
                    <a href="#about" className="folio-desktop-link">Historia</a>
                    <a href="#skills" className="folio-desktop-link">Habilidades</a>
                    <a href="#projects">Proyectos</a>
                    <a href="#contact">Contacto <ArrowUpRight size={13} /></a>
                </div>
                <button className="theme-toggle" type="button" aria-label={dark ? 'Activar tema claro' : 'Activar tema oscuro'} onClick={onToggleTheme}>
                    {dark ? <Sun size={17} /> : <Moon size={17} />}
                </button>
            </div>
        </nav>
    )
}
