import Link from 'next/link';
import CaseStudyCard from '@/components/CaseStudyCard';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

const projects = [
    {
      slug: 'legato',
      title: 'Legato — Livestreaming Platform',
      description:
        'Engineered multilingual UI components and backend video-processing pipelines for a global musician and virtual concert platform.',
    },
    {
      slug: 'marathon-platform',
      title: 'Racing Event & Athlete Training Platform',
      description:
        'Built responsive race-discovery search filters and core UI interfaces for a nationwide running platform.',
    },
    {
      slug: 'hearing-room',
      title: 'The Hearing Room',
      description:
        'Prototyped the UI and built a web application showcasing an interactive machine learning experience during a collaborative hackathon sprint.',
    },
    {
      slug: 'jtrack',
      title: 'JTrack',
      description:
        'Designed and developed custom data visualizations and workout-logging flows for an Android fitness tracking app.',
    },
    {
      slug: 'psp-projects#psp-pilot',
      title: 'PSP Pilot',
      description:
        'Developed workflow dashboards and backend architecture for an internal business-launch and operations portal.',
    },
    {
      slug: 'psp-projects#helpdesk',
      title: 'HelpDesk',
      description:
        'Built ticket-tracking interfaces and responsive UI features to streamline client-support communication.',
    },
    {
      slug: 'psp-projects#bloguru',
      title: 'Bloguru',
      description:
        'Implemented video upload and processing features alongside modernized email notifications for an English–Japanese blogging community.',
    },
];


export default function Projects() {
    return (
        <main>
          <Header />
            <div style={{maxWidth:"1270px", margin:"25vh auto"}}>
              <div style={{textAlign:"center", margin:"36px 0 100px 0"}}>
                  <h1>Case Studies</h1>
              </div>
              <section className="grid grid-cols-1 gap-8 md:grid-cols-2" >
              {projects.map((project) => (
                  <CaseStudyCard key={project.slug} {...project} />
              ))}
              </section>
            </div>
            <Footer />
        </main>
    );
}