import {EducationEntryCard} from '../components/EducationEntryCard'
import type {EducationSection as EducationSectionData} from '../i18n'

interface EducationSectionProps {
    data: EducationSectionData
}

export function EducationSection({data}: EducationSectionProps) {
    return (
        <>
            <h2>{data.title}</h2>
            <div className="career-entries">
                {data.entries.map((entry) => (
                    <EducationEntryCard key={`${entry.institution}-${entry.programme}`} entry={entry}/>
                ))}
            </div>
        </>
    )
}

