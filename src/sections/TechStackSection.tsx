import {TechCard} from '../components/TechCard'
import type {TechStackSection as TechStackSectionData} from '../i18n'

const TECH_STACK = [
    {name: 'Kotlin (server-side)', logo: '/kotlin.png', largeLogo: true},
    {name: 'Spring Boot', logo: '/spring-boot.svg.png'},
    {name: 'Gradle', logo: '/gradle.png'},
    {name: 'Azure', logo: '/azure.png'},
    {name: 'Terraform', logo: '/terraform.png'},
    {name: 'Kubernetes', logo: '/k8s.png'},
    {name: 'Docker', logo: '/docker.png.webp'},
    {name: 'PostgreSQL', logo: '/postgre.svg.png'},
    {name: 'GitHub', logo: '/github.png'},
    {name: 'GitHub Copilot', logo: '/copilot.png'},
    {name: 'Git', logo: '/git.png'},
    {name: 'Home Assistant', logo: '/home-assistant.png'},
    {name: 'Java', logo: '/java.png'},
    {name: 'Azure DevOps', logo: '/azure-devops.jpeg'},
    {name: 'Miro', logo: '/miro.png'},
    {name: 'React', logo: '/react.png'},
    {name: 'Argo CD', logo: '/argo.png'},
    {name: 'Jira', logo: '/jira.jpeg'},
]

interface TechStackSectionProps {
    data: TechStackSectionData
}

export function TechStackSection({data}: TechStackSectionProps) {
    return (
        <>
            <h2>{data.title}</h2>
            <div className="tech-stack-grid">
                {TECH_STACK.map((tech) => (
                    <TechCard
                        key={tech.name}
                        name={tech.name}
                        logo={tech.logo}
                        largeLogo={tech.largeLogo}
                    />
                ))}
            </div>
        </>
    )
}

