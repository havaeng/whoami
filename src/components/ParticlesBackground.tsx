const PARTICLES = Array.from({length: 28}, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 5 + 3,
}))

export function ParticlesBackground() {
    return (
        <div className="particles-bg" aria-hidden="true">
            {PARTICLES.map((p) => (
                <span
                    key={p.id}
                    className="particle"
                    style={{left: p.left, top: p.top, width: p.size, height: p.size}}
                />
            ))}
        </div>
    )
}

