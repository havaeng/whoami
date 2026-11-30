import {asset} from '../utils/asset'
import {parseInlineLinks} from '../utils/parseInlineLinks'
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
            {entry.roles.map(({role, period, items}) => (
                <div className="non-profit-role" key={`${role}-${period}`}>
                    <div className="non-profit-role-heading">
                        <h4 className="entry-sub">{role}</h4>
                        <span className="entry-period">{period}</span>
                    </div>
                    {items && items.length > 0 && (
                        <ul className="content-list">
                            {items.map((item) => (
                                <li key={item}>{parseInlineLinks(item)}</li>
                            ))}
                        </ul>
                    )}
                </div>
            ))}
        </div>
    )
}

