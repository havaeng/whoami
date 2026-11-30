import {asset} from '../utils/asset'
import type {CareerEmployer} from '../i18n'
import {RoleTimeline} from './RoleTimeline'

interface CareerCardProps {
    entry: CareerEmployer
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
            <RoleTimeline roles={entry.roles}/>
        </div>
    )
}

