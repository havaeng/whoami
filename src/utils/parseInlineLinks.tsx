import React from 'react'

/** Renders a string that may contain [label](url) markdown links as React nodes. */
export function parseInlineLinks(text: string): React.ReactNode {
    const pattern = /\[([^\]]+)]\(([^)]+)\)/g
    const parts: React.ReactNode[] = []
    let last = 0
    let match: RegExpExecArray | null
    while ((match = pattern.exec(text)) !== null) {
        if (match.index > last) parts.push(text.slice(last, match.index))
        parts.push(
            <a key={match.index} href={match[2]} target="_blank" rel="noopener noreferrer">
                {match[1]}
            </a>
        )
        last = match.index + match[0].length
    }
    if (last < text.length) parts.push(text.slice(last))
    return parts.length === 1 ? parts[0] : <>{parts}</>
}

