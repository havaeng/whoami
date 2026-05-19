import {NonProfitEntryCard} from '../components/NonProfitEntryCard'
import type {VoluntarySection as NonProfitSectionData} from '../i18n'

interface NonProfitSectionProps {
    data: NonProfitSectionData
}

export function NonProfitSection({data}: NonProfitSectionProps) {
    return (
        <>
            <h2>{data.title}</h2>
            <div className="career-entries">
                {data.entries.map((entry) => (
                    <NonProfitEntryCard
                        key={`${entry.organisation}-${entry.role}-${entry.period}`}
                        entry={entry}
                    />
                ))}
            </div>
        </>
    )
}

