import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function MarathonPlatformPage() {
    return (
      <main style={{width:"100%", minHeight:"100vh", backgroundColor:"#faecdc"}}>
        <Header />
        <div style={{minHeight:"100vh", maxWidth:"800px", margin:"auto auto 100px auto"}}>
            <div style={{margin:"0 12px"}}>
                <h1 style={{paddingTop:"25vh", margin:"0 0 18px 0"}}>Marathon Platform</h1>
                <h5 style={{color:"#555"}}>2023</h5>
                <br />
                <p>
                    I worked as the lead front-end developer in the initial creation of a marathon website. 
                    I built out the front end portion and integrated the backend data to the website. 
                    My front end contributions included a the main search menu and adding the google map interface to the search and results.
                </p>
                <p><b>Search Menu & Results Filtering</b></p>
                <p><b>Google Map API Integration</b></p>
                <br /><br />
                <p style={{textAlign:"center", fontSize:"14px", color:"#555"}}>
                    Marathon Platform is a project from a former employer.
                </p>
            </div>
        </div>
        <Footer />
      </main>
    );
  }