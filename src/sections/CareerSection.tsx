import {CareerEntryCard} from '../components/CareerEntryCard'
import type {CareerSection as CareerSectionData} from '../i18n'

interface CareerSectionProps {
    data: CareerSectionData
}

export function CareerSection({data}: CareerSectionProps) {
    return (
        <>
            <h2>{data.title}</h2>
            <div className="career-entries">
                {data.entries.map((entry) => (
                    <CareerEntryCard key={`${entry.employer}-${entry.role}`} entry={entry}/>
                ))}
            </div>
        </>
    )
}

