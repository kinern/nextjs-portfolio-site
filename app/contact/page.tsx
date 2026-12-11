import Footer from '@/components/Footer';
import Header from '@/components/Header';


export default function Projects() {
    return (
        <main>
          <Header />
            <div style={{maxWidth:"1270px", margin:"25vh auto"}}>
              <div style={{textAlign:"center", margin:"36px 0 100px 0"}}>
                  <h1 style={{margin:"100px 0"}}>Contact</h1>
                  <div>
                    <h2 style={{margin:"24px 0"}}>Send A Message</h2>
                    <p>
                    If you have inquiries or would like to know more about my work, feel free to send me a message below!
                    </p>
                    <br />
                    <p style={{fontSize:"14px", margin:"0 0 12px 0"}}>
                    I can also be contacted through any of my social media profiles.
                    </p>
                </div>
                <div>
                    <form>
                        <input style={{margin:"4px 12px"}} type="text" name="name" placeholder="Name"/>
                        <input style={{margin:"4px 12px"}} type="text" name="email" placeholder="Email"/>
                        <textarea style={{margin:"4px 12px"}} name="inqury" placeholder="Write your message here!"></textarea>
                        <button style={{margin:"4px 12px"}} type="submit" name="send">Submit</button>
                    </form>
                </div>
              </div>
            </div>
            <Footer />
        </main>
    );
}