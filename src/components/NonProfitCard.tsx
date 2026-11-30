import {asset} from '../utils/asset'
import {RoleTimeline} from './RoleTimeline'
import type {VoluntaryOrganisation} from '../i18n'

interface NonProfitCardProps {
    entry: VoluntaryOrganisation
}

export function NonProfitCard({entry}: NonProfitCardProps) {
    return (
        <div className="entry-card">
            <div className="entry-header">
                {entry.logo
                    ? <img src={asset(entry.logo)} alt="" className="entry-logo"/>
                    : <span className="entry-logo-placeholder" aria-hidden="true"/>
                }
                <div className="entry-meta">
                    <h3 className="entry-org">{entry.organisation}</h3>
                </div>
            </div>
            <RoleTimeline roles={entry.roles}/>
        </div>
    )
}

