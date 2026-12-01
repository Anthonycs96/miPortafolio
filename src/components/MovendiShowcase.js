'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, CalendarDays, Check, Layers, Network, Store, Truck, Users, Utensils } from 'lucide-react'

const areas = [
    {
        name: 'Transporte', icon: Truck, title: 'Del pedido de transporte al cierre del viaje',
        story: 'El planificador recibe una solicitud, incluso desde Excel. Asigna tracto, remolque y conductores según su disponibilidad. Durante el viaje, la torre de control reúne horarios, incidencias y evidencias para que el siguiente turno sepa qué queda pendiente.',
        flow: ['Recepción', 'Programación', 'Seguimiento', 'Cierre'],
        tools: ['Flota, bitrenes, equipos y documentos con vigencia', 'Seguridad operativa, inspecciones, mantenimiento y taller', 'Gastos, anticipos, liquidaciones, valorizaciones, cobranza y reportes'],
    },
    {
        name: 'Restaurante', icon: Utensils, title: 'De la mesa a la cocina y la caja',
        story: 'El equipo de salón toma el pedido y cocina recibe la comanda. Al cobrar, caja puede dividir la cuenta y consultar el historial. El Club permite inscribir clientes por QR, validar su membresía en caja y aplicar beneficios según las reglas del restaurante.',
        flow: ['Salón', 'Comanda', 'Cocina', 'Caja'],
        tools: ['Carta, mesas, productos, extras y recetas', 'Inventario de insumos e historial de cobros', 'Clientes, promociones, puntos, canjes y reportes por sede'],
    },
    {
        name: 'Minimarket', icon: Store, title: 'Del ingreso de mercadería al cierre de caja',
        story: 'Recibir una compra suma unidades al inventario de la tienda. El cajero encuentra el artículo por nombre, SKU o código de barras y registra la venta. Al terminar el turno puede contrastar los movimientos con el efectivo de su caja.',
        flow: ['Compra', 'Inventario', 'Venta', 'Caja'],
        tools: ['Catálogo y precios por unidad o peso', 'Compras, ajustes, movimientos y alertas de stock mínimo', 'Turnos de caja y registro de efectivo, tarjeta, Yape o Plin'],
    },
    {
        name: 'Citas', icon: CalendarDays, title: 'Un horario que respeta a las personas y los recursos',
        story: 'Recepción elige un servicio, un profesional y los recursos que requiere cada etapa. Al confirmar, se comprueba la disponibilidad. Una reprogramación conserva el historial y cada profesional consulta sus compromisos en Mi agenda.',
        flow: ['Servicio', 'Disponibilidad', 'Reserva', 'Agenda'],
        tools: ['Catálogo de servicios, horarios, ausencias y bloqueos', 'Reservas, reprogramaciones y cancelaciones con motivo', 'Consulta pública de disponibilidad por enlace'],
    },
    {
        name: 'Personal', icon: Users, title: 'Un expediente que acompaña al trabajador',
        story: 'El responsable de una sede puede consultar la ficha de una persona, revisar sus documentos y registrar una capacitación con su resultado y vigencia. El historial reúne actuaciones que de otro modo quedarían repartidas entre archivos.',
        flow: ['Directorio', 'Expediente', 'Actividad', 'Seguimiento'],
        tools: ['Directorio y documentos por sede', 'Capacitaciones, advertencias y suspensiones', 'Historial individual y seguimiento de actividades'],
    },
    {
        name: 'Plataforma SaaS', icon: Network, title: 'Una plataforma para varias empresas y sedes',
        story: 'La empresa administra sedes, miembros y permisos. Desde el centro de control se configuran planes y módulos por sede, se consultan contratos y cobros, y se registra quién intervino cuando una empresa requiere soporte.',
        flow: ['Empresa', 'Sede', 'Plan', 'Accesos'],
        tools: ['Roles, sesiones, seguridad de cuenta y auditoría', 'Habilitaciones, suscripciones, vigencias y cobranza', 'Soporte temporal con motivo registrado y monitoreo de plataforma'],
    },
    {
        name: 'Tecnología', icon: Layers, title: 'Qué ocurre al confirmar una operación',
        story: 'La web envía la operación a la API, que verifica empresa, sede y permisos. La base registra el cambio y su evento en una transacción. Un proceso separado atiende los trabajos pendientes. Así se puede comprobar un cobro tras un corte de conexión antes de repetirlo.',
        flow: ['Web', 'API', 'PostgreSQL', 'Worker'],
        tools: ['Next.js y TypeScript en la web, NestJS y Fastify en la API', 'Prisma y PostgreSQL, con reglas de negocio organizadas por módulo', 'Importaciones y exportaciones, búsqueda y asistencia contextual con MOVEN'],
    },
]

export default function MovendiShowcase() {
    const [selected, setSelected] = useState(0)
    const area = areas[selected]
    return (
        <section id="movendi-go" className="folio-case" aria-labelledby="movendi-heading">
            <div className="folio-width">
                <div className="folio-case-heading">
                    <div>
                        <p className="folio-kicker"><span className="folio-line" /> Proyecto principal</p>
                        <h2 id="movendi-heading">Movendi <em>GO</em></h2>
                    </div>
                    <p>Un SaaS multiempresa para cuatro rubros. Cada sede reúne sus operaciones, su personal y sus permisos en un mismo espacio.</p>
                </div>
                <div className="folio-explorer">
                    <div className="folio-picker" role="group" aria-label="Explorar áreas de Movendi GO">
                        {areas.map(({ name, icon: Icon }, index) => (
                            <button key={name} type="button" aria-pressed={selected === index} aria-controls="movendi-detail" onClick={() => setSelected(index)}>
                                <Icon size={18} aria-hidden="true" /> {name}
                            </button>
                        ))}
                    </div>
                    <article id="movendi-detail" className="folio-detail" aria-live="polite" aria-atomic="true">
                        <div className="folio-detail-brand"><Image src="/movendi-go.png" width={34} height={34} alt="" /><span>Movendi GO / {area.name}</span></div>
                        <h3>{area.title}</h3>
                        <p>{area.story}</p>
                        <ol className="folio-flow" aria-label="Etapas">{area.flow.map((step, i) => <li key={step}>{i > 0 && <ArrowRight size={13} aria-hidden="true" />}{step}</li>)}</ol>
                        <ul className="folio-features">{area.tools.map(item => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
                    </article>
                </div>
            </div>
        </section>
    )
}
