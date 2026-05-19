import {useRef} from 'react'
import {animate} from 'animejs'
import {asset} from '../utils/asset'

interface TechCardProps {
    name: string
    logo: string
    largeLogo?: boolean
}

export function TechCard({name, logo, largeLogo}: TechCardProps) {
    const innerRef = useRef<HTMLDivElement>(null)
    const flipped = useRef(false)
    const lastPointerType = useRef<string>('mouse')

    const flip = (toFlipped: boolean) => {
        if (!innerRef.current) return
        flipped.current = toFlipped
        animate(innerRef.current, {
            rotateY: toFlipped ? 180 : 0,
            duration: 420,
            easing: 'easeInOutQuad',
        })
    }

    return (
        <div
            className="tech-card"
            onPointerEnter={(e) => {
                lastPointerType.current = e.pointerType
                if (e.pointerType === 'mouse') flip(true)
            }}
            onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') flip(false)
            }}
            onClick={() => {
                if (lastPointerType.current !== 'mouse') flip(!flipped.current)
            }}
        >
            <div className="tech-card-inner" ref={innerRef}>
                <div className="tech-card-front">
                    <img
                        src={asset(logo)}
                        alt={name}
                        className="tech-logo"
                        style={largeLogo ? {width: 78, height: 78} : undefined}
                    />
                </div>
                <div className="tech-card-back">
                    <span className="tech-name">{name}</span>
                </div>
            </div>
        </div>
    )
}

