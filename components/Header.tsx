import Link from 'next/link';

export default function Header() {
    return (
        <div className="headerBlock" style={{position:"fixed", top:"0", left:"0", boxShadow:"0 8px 6px -6px rgba(0, 0, 0, 0.3)", backgroundColor:"rgb(85, 85, 85)", color:"rgb(221, 221, 221)", width:"100%", display:"flex", justifyContent:"flex-end"}}>
            <Link className="header-link" href="/" style={{margin:"4px 12px"}}>Home</Link>
            <Link className="header-link" href="/projects" style={{margin:"4px 12px"}}>Projects</Link>
            <Link className="header-link" href="/contact" style={{margin:"4px 36px 2px 12px"}}>Contact</Link>
        </div>
    );
}