import {useRef, type MouseEvent} from 'react'
import type {EntryListItem, RoleEntry} from '../i18n'
import {EntryDatePills} from './EntryDatePills'
import {EntryList} from './EntryList'

function RoleTitle({role}: {role: RoleEntry}) {
    return (
        <span className="role-title">
            {role.logo && <img src={role.logo} alt="" className="role-logo"/>}
            <span className="entry-sub">{role.role}</span>
        </span>
    )
}

function RoleDetails({role, items}: {role: RoleEntry; items: EntryListItem[]}) {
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
        <details className="role-panel" ref={detailsRef}>
            <summary className={role.logo ? 'role-heading has-role-logo' : 'role-heading'} onClick={toggleRole}>
                <RoleTitle role={role}/>
                {role.period && <EntryDatePills period={role.period}/>}
                <span className="role-chevron" aria-hidden="true"/>
            </summary>
            <EntryList items={items} className="content-list role-content"/>
        </details>
    )
}

export function RoleTimeline({roles}: {roles: RoleEntry[]}) {
    const hasTimeline = roles.length > 1

    return (
        <div className={hasTimeline ? 'role-list role-timeline' : 'role-list'}>
            {roles.map((role) => (
                <div className="role-timeline-entry" key={`${role.role}-${role.period}`}>
                    {hasTimeline && (
                        <span className={role.current ? 'role-timeline-dot is-current' : 'role-timeline-dot'} aria-hidden="true"/>
                    )}
                    {role.items?.length ? (
                        <RoleDetails role={role} items={role.items}/>
                    ) : (
                        <div className={role.logo ? 'role-panel role-heading has-role-logo' : 'role-panel role-heading'}>
                            <RoleTitle role={role}/>
                            {role.period && <EntryDatePills period={role.period}/>}
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}
