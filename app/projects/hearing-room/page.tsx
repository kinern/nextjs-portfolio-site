import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function HearingRoomPage() {
    return (
        <main style={{width:"100%", minHeight:"100vh", backgroundColor:"#faecdc"}}>
            <Header /> 
            <div style={{minHeight:"100vh", maxWidth:"800px", margin:"auto"}}>
                <div style={{margin:"0 12px"}}>
                    <h1 style={{paddingTop:"25vh", margin:"0 0 18px 0"}}>The Hearing Room</h1>
                    <h5 style={{color:"#555"}}>2021</h5>
                    <br />
                    <p>Prototyped the UI and built a web application showcasing an interactive machine learning experience during a collaborative hackathon sprint.
                    </p>
                    <br /><br />
                    <p style={{textAlign:"center", fontSize:"14px", color:"#555"}}>
                        The Hearing Room was a collaboration for the Hackaton.
                    </p>
                </div>
            </div>
            <Footer />
        </main>
    );
  }