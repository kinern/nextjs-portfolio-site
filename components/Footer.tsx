import Link from 'next/link';

export default function Footer() {
    return (
        <div className="footerBlock">
            <div style={{display:"flex", flexWrap:"wrap", flexDirection:"row", justifyContent:"space-between", backgroundColor:"rgb(85, 85, 85)", color:"rgb(221, 221, 221)", minHeight:"400px", width:"100%", padding:"12px 60px 12px 60px"}}>
            
            <div style={{maxWidth:"300px", margin:"24px 0 0 0"}}>
                <h2 style={{color:"rgb(221, 221, 221)"}}> Natalie Kiner </h2>
                <p style={{fontSize:"14px"}}>
                Portfolio Created by Natalie Kiner © 2022
                <br />
                Stock images from Upsplash
                <br />
                Hosted with GitPages
                </p>
            </div>

            <div style={{display:"flex", maxWidth:"500px", margin:"24px 0 0 0"}}>
                <ul style={{margin:"0 12px 0 0"}}>
                <li><Link className="footer-link" href="/">Home</Link></li>
                <li><Link className="footer-link" href="/Contact">Contact</Link></li>
                </ul>
                <ul style={{margin:"0 12px"}}>
                <li><Link className="footer-link" href="/projects/legato">Legato</Link></li>
                <li><Link className="footer-link" href="/projects/jtrack">JTrack</Link></li>
                <li><Link className="footer-link" href="/projects/psp-inc#helpdesk">Helpdesk</Link></li>
                <li><Link className="footer-link" href="/projects/psp-inc#psp-pilot">PSP Pilot</Link></li>
                <li><Link className="footer-link" href="/projects/psp-inc#bloguru">Bloguru</Link></li>
                </ul>
                <ul style={{margin:"0 12px"}}>
                <li><Link className="footer-link" href="https://www.linkedin.com">LinkedIn</Link></li>
                <li><Link className="footer-link" href="https://www.github.com">Github</Link></li>
                <li><Link className="footer-link" href="https://www.dribbble.com">Dribbble</Link></li>
                <li><Link className="footer-link" href="https://www.instagram.com">Instagram</Link></li>
                </ul>
            </div>

            </div>
        </div>
    );
  }