'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Briefcase, Code2, GraduationCap, Truck } from 'lucide-react'
import journeyPhoto from '../../assets/imagen1.jpg'

const experience = [
    {
        icon: Truck,
        period: '2020 – 2023',
        title: 'De digitador a supervisor de transporte',
        context: 'Transportes 77 / Backus, LOGTRACK y AQTRANS',
        text: 'Empecé registrando datos de operación. Después coordiné flotas, seguí viajes por GPS y atendí incidencias durante el turno. Aprendí a reconocer qué información necesita el siguiente equipo para retomar un viaje.',
    },
    {
        icon: Briefcase,
        period: 'Desde 2023',
        title: 'La operación continúa en la liquidación',
        context: 'CICSA',
        text: 'Como auxiliar de liquidaciones, trabajé con expedientes y órdenes de compra. Esa experiencia me mostró cuánto importa poder relacionar cada gasto con el servicio que lo generó.',
    },
    {
        icon: GraduationCap,
        period: 'Desde 2024',
        title: 'Ingeniería en Software',
        context: 'Universidad Tecnológica del Perú',
        text: 'Retomé mi formación en tecnología en la UTP después de estudiar Desarrollo de Sistemas de la Información en IDAT. Empecé a llevar mis preguntas sobre la operación a proyectos web.',
    },
    {
        icon: Code2,
        title: 'Desarrollo de Movendi GO',
        context: 'Proyecto principal',
        text: 'En Movendi GO, un viaje puede empezar con una solicitud de Excel y terminar con una liquidación. Entre ambos pasos, el equipo puede consultar recursos, horarios e incidencias en la torre de control. La plataforma aplica ese enfoque al trabajo de restaurantes, tiendas y negocios con citas.',
    },
]

export default function About() {
    const reduceMotion = useReducedMotion()
    return (
        <section id="about" className="story-section" aria-labelledby="story-title">
            <div className="folio-width story-grid">
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: reduceMotion ? 0 : 0.48 }}
                >
                    <h2 id="story-title">De la operación<br /> al <span className="text-grad">software</span></h2>
                    <p className="story-intro">Durante un turno de transporte, confirmar una salida podía implicar revisar la programación, el GPS y los mensajes del equipo. Ese trabajo me dejó una pregunta que hoy guía lo que desarrollo: ¿cómo reunir la información para que la siguiente persona pueda actuar?</p>
                    <div className="story-image">
                        <Image src={journeyPhoto} alt="Anthony Carhuayalle" fill sizes="(max-width: 740px) 90vw, 440px" />
                    </div>
                    <a className="story-link" href="#movendi-go">Ver cómo funciona Movendi GO <ArrowUpRight size={15} aria-hidden="true" /></a>
                </motion.div>
                <ol className="story-timeline" aria-label="Trayectoria profesional">
                    {experience.map(({ icon: Icon, title, text, period, context }, index) => (
                        <motion.li
                            key={title}
                            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.055 }}
                        >
                            <span className="story-icon"><Icon size={18} aria-hidden="true" /></span>
                            <div>
                                {period && <p className="story-period">{period}</p>}
                                <h3>{title}</h3>
                                <p className="story-context">{context}</p>
                                <p className="story-description">{text}</p>
                            </div>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
