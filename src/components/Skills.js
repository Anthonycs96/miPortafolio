import { Database, Monitor, Server, Truck } from 'lucide-react'
import { skills } from '../data/skills'

const icons = { Database, Monitor, Server, Truck }

export default function Skills() {
    return (
        <section id="skills" className="skills-section" aria-labelledby="skills-title">
            <div className="folio-width">
                <h2 id="skills-title">Tecnologías y experiencia</h2>
                <div className="skills-grid">
                    {skills.map(({ name, icon, stack, work }) => {
                        const Icon = icons[icon]
                        return (
                            <article className="card skill-example" key={name}>
                                <span className="story-icon"><Icon size={19} aria-hidden="true" /></span>
                                <h3>{name}</h3>
                                <p className="story-context">{stack}</p>
                                <p className="story-description">{work}</p>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
