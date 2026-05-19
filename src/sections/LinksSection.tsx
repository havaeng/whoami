import {asset} from '../utils/asset'
import type {LinksSection as LinksSectionData} from '../i18n'

interface LinksSectionProps {
    data: LinksSectionData
}

export function LinksSection({data}: LinksSectionProps) {
    return (
        <>
            <h2>{data.title}</h2>
            <div className="links-list">
                {data.items.map((item) => (
                    <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-card"
                    >
                        <img src={asset(item.logo)} alt={item.label} className="link-logo"/>
                        <div className="link-text">
                            <span className="link-label">{item.label}</span>
                            {item.description && (
                                <span className="link-description">{item.description}</span>
                            )}
                        </div>
                    </a>
                ))}
            </div>
        </>
    )
}

