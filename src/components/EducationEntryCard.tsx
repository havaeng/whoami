import {asset} from '../utils/asset'
import {parseInlineLinks} from '../utils/parseInlineLinks'
import type {EducationEntry, EducationItem} from '../i18n'

function renderItem(item: EducationItem, index: number) {
    if (typeof item === 'string') {
        return <li key={index}>{parseInlineLinks(item)}</li>
    }
    return (
        <li key={index}>
            {parseInlineLinks(item.text)}
            <ul className="sub-items">
                {item.items.map((sub, i) => (
                    <li key={i}>{parseInlineLinks(sub)}</li>
                ))}
            </ul>
        </li>
    )
}

interface EducationEntryCardProps {
    entry: EducationEntry
}

export function EducationEntryCard({entry}: EducationEntryCardProps) {
    return (
        <div className="entry-card">
            <div className="entry-header">
                <img src={asset(entry.logo)} alt={entry.institution} className="entry-logo"/>
                <div className="entry-meta">
                    <h3 className="entry-org">{entry.institution}</h3>
                    <span className="entry-sub">{entry.programme}</span>
                    <span className="entry-degree">{entry.degree}</span>
                </div>
                <div className="entry-right">
                    <span className="entry-period">{entry.period}</span>
                    <span className="entry-credits">{entry.credits}</span>
                </div>
            </div>
            <ul className="content-list">
                {entry.items.map((item, i) => renderItem(item, i))}
            </ul>
        </div>
    )
}

