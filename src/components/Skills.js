'use client'

import { Database, Monitor, Server, Truck } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { skills } from '../data/skills'

const icons = { Database, Monitor, Server, Truck }

export default function Skills() {
    const reduceMotion = useReducedMotion()
    return (
        <section id="skills" className="skills-section" aria-labelledby="skills-title">
            <div className="folio-width">
                <h2 id="skills-title">Tecnologías y experiencia</h2>
                <div className="skills-grid">
                    {skills.map(({ name, icon, stack, work }, index) => {
                        const Icon = icons[icon]
                        return (
                            <motion.article
                                className="card skill-example"
                                key={name}
                                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                whileHover={reduceMotion ? undefined : { y: -4 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.06 }}
                            >
                                <span className="story-icon"><Icon size={19} aria-hidden="true" /></span>
                                <h3>{name}</h3>
                                <p className="story-context">{stack}</p>
                                <p className="story-description">{work}</p>
                            </motion.article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
