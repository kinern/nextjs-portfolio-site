import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function JtrackPage() {
    return (
        <main style={{width:"100%", minHeight:"100vh", backgroundColor:"#faecdc"}}>
            <Header /> 
            <div style={{minHeight:"100vh", maxWidth:"800px", margin:"auto"}}>
                <div style={{margin:"0 12px"}}>
                    <h1 style={{paddingTop:"25vh", margin:"0 0 18px 0"}}>JTrack</h1>
                    <h5 style={{color:"#555"}}>2021</h5>
                    <br />
                    <p>Designed and developed custom data visualizations and workout-logging flows for an Android fitness tracking app.
                    </p>
                    <br /><br />
                    <p style={{textAlign:"center", fontSize:"14px", color:"#555"}}>
                        JTrack was created by Natalie Kiner.
                    </p>
                </div>
            </div>
            <Footer />
        </main>
    );
  }