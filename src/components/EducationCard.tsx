import {asset} from '../utils/asset'
import type {EducationEntry} from '../i18n'
import {EntryDatePills} from './EntryDatePills'
import {EntryList} from './EntryList'

interface EducationCardProps {
    entry: EducationEntry
}

export function EducationCard({entry}: EducationCardProps) {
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
                    <EntryDatePills period={entry.period}/>
                    <span className="entry-credits">{entry.credits}</span>
                </div>
            </div>
            <EntryList items={entry.items}/>
        </div>
    )
}

