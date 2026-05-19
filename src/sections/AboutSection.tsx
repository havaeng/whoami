import {asset} from '../utils/asset'
import type {AboutSection as AboutSectionData} from '../i18n'

interface AboutSectionProps {
    data: AboutSectionData
}

export function AboutSection({data}: AboutSectionProps) {
    return (
        <div className="about-section">
            <img
                src={asset('/portrait.jpeg')}
                alt={data.portraitAlt}
                className="portrait"
            />
            <div className="about-text">
                <p>{data.bio}</p>
                <a
                    href="https://www.linkedin.com/in/havaeng/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                >
                    <img src={asset('/linkedin.png')} alt="LinkedIn" className="contact-link-logo"/>
                    {data.contactLabel}
                </a>
            </div>
        </div>
    )
}

