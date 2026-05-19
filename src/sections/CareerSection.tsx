import {CareerCard} from '../components/CareerCard'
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
                    <CareerCard key={`${entry.employer}-${entry.role}`} entry={entry}/>
                ))}
            </div>
        </>
    )
}

