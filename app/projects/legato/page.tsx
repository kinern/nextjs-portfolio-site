import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function LegatoPage() {
    return (
        <main style={{width:"100%", minHeight:"100vh", backgroundColor:"#faecdc"}}>
            <Header /> 
            <div style={{minHeight:"100vh", maxWidth:"800px", margin:"auto"}}>
                <div style={{margin:"0 12px"}}>
                    <h1 style={{paddingTop:"25vh", margin:"0 0 18px 0"}}>Legato</h1>
                    <h5 style={{color:"#555"}}>2021-2023</h5>
                    <br />
                    <p>Engineered multilingual UI components and backend video-processing pipelines for a global musician and virtual concert platform.
                    </p>
                    <p><b>Livestreaming Services</b></p>
                    <p><b>Website Design Reamp</b></p>
                    <br /><br />
                    <p style={{textAlign:"center", fontSize:"14px", color:"#555"}}>
                        Legato was a product of Twisted Rope Inc.
                    </p>
                </div>
            </div>
            <Footer />
        </main>
    );
  }