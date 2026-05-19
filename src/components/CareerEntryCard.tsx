import {asset} from '../utils/asset'
import {parseInlineLinks} from '../utils/parseInlineLinks'
import type {CareerEntry} from '../i18n'

interface CareerEntryCardProps {
    entry: CareerEntry
}

export function CareerEntryCard({entry}: CareerEntryCardProps) {
    return (
        <div className="entry-card">
            <div className="entry-header">
                <img src={asset(entry.logo)} alt={entry.employer} className="entry-logo"/>
                <div className="entry-meta">
                    <h3 className="entry-org">{entry.employer}</h3>
                    <span className="entry-sub">{entry.role}</span>
                </div>
                <span className="entry-period">{entry.period}</span>
            </div>
            <ul className="content-list">
                {entry.items.map((item) => (
                    <li key={item}>{parseInlineLinks(item)}</li>
                ))}
            </ul>
        </div>
    )
}

