import {useRef, type MouseEvent} from 'react'
import {asset} from '../utils/asset'
import {parseInlineLinks} from '../utils/parseInlineLinks'
import type {CareerEmployer, CareerRole} from '../i18n'

interface CareerCardProps {
    entry: CareerEmployer
}

function CareerRoleDetails({role}: {role: CareerRole}) {
    const detailsRef = useRef<HTMLDetailsElement>(null)
    const animationRef = useRef<{animation: Animation; opening: boolean} | null>(null)

    function toggleRole(event: MouseEvent<HTMLElement>) {
        const details = detailsRef.current
        if (!details || event.defaultPrevented || typeof details.animate !== 'function') return

        event.preventDefault()
        const running = animationRef.current
        const opening = !(running?.opening ?? details.open)
        const startHeight = details.getBoundingClientRect().height
        running?.animation.cancel()
        animationRef.current = null

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            details.open = opening
            return
        }

        // Keep the list rendered while it shrinks so the timeline follows its height.
        details.open = true
        const endHeight = opening
            ? details.getBoundingClientRect().height
            : event.currentTarget.getBoundingClientRect().height + details.offsetHeight - details.clientHeight
        const animation = details.animate(
            [{height: `${startHeight}px`}, {height: `${endHeight}px`}],
            {duration: 150, easing: 'ease-in-out', fill: 'forwards'},
        )
        animationRef.current = {animation, opening}
        animation.onfinish = () => {
            if (animationRef.current?.animation !== animation) return
            details.open = opening
            animation.cancel()
            animationRef.current = null
        }
    }

    return (
        <details className="career-role" ref={detailsRef}>
            <summary className="career-role-summary" onClick={toggleRole}>
                <span className="entry-sub">{role.role}</span>
                {role.period && <span className="entry-period">{role.period}</span>}
                <span className="career-role-chevron" aria-hidden="true"/>
            </summary>
            <ul className="content-list career-role-content">
                {role.items.map((item) => (
                    <li key={item}>{parseInlineLinks(item)}</li>
                ))}
            </ul>
        </details>
    )
}

export function CareerCard({entry}: CareerCardProps) {
    return (
        <div className="entry-card">
            <div className="entry-header">
                <img src={asset(entry.logo)} alt={entry.employer} className="entry-logo"/>
                <div className="entry-meta">
                    <h3 className="entry-org">{entry.employer}</h3>
                </div>
            </div>
            <div className={entry.roles.length > 1 ? 'career-roles career-timeline' : 'career-roles'}>
                {entry.roles.map((role) => (
                    <div className="career-timeline-entry" key={`${role.role}-${role.period}`}>
                        {entry.roles.length > 1 && (
                            <span className={role.current ? 'career-timeline-dot is-current' : 'career-timeline-dot'} aria-hidden="true"/>
                        )}
                        <CareerRoleDetails role={role}/>
                    </div>
                ))}
            </div>
        </div>
    )
}

