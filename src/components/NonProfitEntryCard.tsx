import {asset} from '../utils/asset'
import {parseInlineLinks} from '../utils/parseInlineLinks'
import type {VoluntaryEntry} from '../i18n'

interface NonProfitEntryCardProps {
    entry: VoluntaryEntry
}

export function NonProfitEntryCard({entry}: NonProfitEntryCardProps) {
    return (
        <div className="entry-card">
            <div className="entry-header">
                {entry.logo
                    ? <img src={asset(entry.logo)} alt={entry.organisation} className="entry-logo"/>
                    : <span className="entry-logo-placeholder" aria-hidden="true"/>
                }
                <div className="entry-meta">
                    <h3 className="entry-org">{entry.organisation}</h3>
                    <span className="entry-sub">{entry.role}</span>
                </div>
                <span className="entry-period">{entry.period}</span>
            </div>
            {entry.items && entry.items.length > 0 && (
                <ul className="content-list">
                    {entry.items.map((item) => (
                        <li key={item}>{parseInlineLinks(item)}</li>
                    ))}
                </ul>
            )}
        </div>
    )
}

