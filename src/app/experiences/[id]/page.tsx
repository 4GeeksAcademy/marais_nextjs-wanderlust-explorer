import { notFound } from 'next/navigation';
import { experiences } from '@/data/experiences';
import ExperienceDetail from '@/components/ExperienceDetail';
export function generateStaticParams() { return experiences.map(experience => ({ id: experience.id })); }
export default async function ExperiencePage({ params }: PageProps<'/experiences/[id]'>) { const { id } = await params; const experience = experiences.find(item => item.id === id); if (!experience) notFound(); return <ExperienceDetail experience={experience} />; }
