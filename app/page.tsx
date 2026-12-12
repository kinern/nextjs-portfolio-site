import Image from "next/image";
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { FaLinkedin, FaInstagram, FaDribbble, FaGithub } from 'react-icons/fa';
import CaseStudyCard from '@/components/CaseStudyCard';

import portfolioPortrait from '../public/images/portfolio-portrait.svg';
import seattleBg from '../public/images/seattle-scott-horn-unsplash.jpg';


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


export default function Home() {
  return (
    <div>
      <Header />
      <div className="titleBlock bg-cover bg-center h-96 w-full" style={{backgroundImage: `url(${seattleBg.src})`, display:"flex", alignItems:"center", justifyContent:"center", backgroundColor:"#bed0ed", width:"100%", minHeight:"100vh"}}>
        <div style={{backgroundColor:"rgba(255,255,255,0.5)", width:"100%", textAlign:"center", padding:"36px", margin:"24px 0px 24px 0px"}}>
          <h1 style={{margin:"0 0 24px 0"}}>Natalie Kiner</h1>
          <h2 style={{color:"#555"}}>Software Engineer & Illustrator</h2>
        </div>
      </div>
      <div className="introBlock" style={{display:"flex", alignItems:"center", justifyContent:"center", backgroundColor:"#faecdc", width:"100%", minHeight:"100vh"}}>
        <div style={{display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"center"}}>
          <div style={{minWidth:"200px"}}>
          <Image 
            src={portfolioPortrait} 
            alt="Portfolio Image" 
            width={300} 
            height={300} 
            style={{margin:"24px"}}
          />
          </div>
          <div style={{maxWidth:"600px"}}>
            <p>Hi! My name is Natalie Kiner and I am a Web Developer located in the Pacific Northwest. I have worked on a number of applications, including the blogging hub Bloguru and the CRM suite PSP Pilot.
            <br />
            I enjoy working with the latest technologies and have a number of personal projects.
            <br />
            Outside the tech world, I am passionate about art. I create line-art and watercolor illustrations. A glimpse of my art can be seen on Instagram.
            </p>
          </div>
        </div>
      </div>
      <div className="caseStudiesBlock" style={{display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", backgroundColor:"#bed0ed", width:"100%", minHeight:"100vh"}}>
        
        <div style={{margin:"60px 12px"}}>
          <div style={{textAlign:"center", padding:"24px", margin:"36px 0 36px 0"}}>
            <h1>Case Studies</h1>
          </div>
          <section style={{maxWidth:"1270px"}} className="grid grid-cols-1 gap-8 md:grid-cols-2" >
          {projects.map((project) => (
            <CaseStudyCard key={project.slug} {...project} />
          ))}
          </section>
        </div>

      </div>
      <div className="getInTouchBlock" style={{display:"flex", alignItems:"center", justifyContent:"center", backgroundColor:"#faecdc", width:"100%", minHeight:"100vh"}}>
          <div style={{textAlign:"center"}}>
            <h1>Get In Touch</h1>
            <h3>You can find me on these platforms</h3>
            <div style={{margin:"24px 0", display:"flex", justifyContent:"space-between"}}>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="LinkedIn"
              >
                <FaLinkedin size={52} />
              </a>

              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram"
              >
                <FaInstagram size={52} />
              </a>

              <a 
                href="https://dribbble.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Dribbble"
              >
                <FaDribbble size={52} />
              </a>

              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="GitHub"
              >
                <FaGithub size={52} />
              </a>
            </div>
          </div>
      </div>
      <div className="contactBlock" style={{display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", backgroundColor:"#bed0ed", width:"100%", minHeight:"100vh"}}>
          <div>
            <h1>Send A Message</h1>
            <p>
            If you have inquiries or would like to know more about my work, feel free to send me a message below!
            <br /><br />
            I can also be contacted through any of my social media profiles.
            </p>
          </div>
          <div>
            <form>
            <input type="text" name="name" placeholder="Name"/>
            <input type="text" name="email" placeholder="Email"/>
            <textarea name="inqury" placeholder="Write your message here!"></textarea>
            <button type="submit" name="send">Submit</button>
            </form>
          </div>
      </div>
      <Footer />
    </div>
  );
}
