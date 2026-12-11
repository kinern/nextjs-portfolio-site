import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function PSPIncPage() {
    return (
        <main style={{width:"100%", minHeight:"100vh", backgroundColor:"#faecdc"}}>
        <Header />
        <div style={{background:"cream", width:"100%", height:"100vh"}}>
            <div style={{display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", width:"100%", height:"100%"}}>
                <h1>PSP Inc</h1>
                <h2 style={{color:"#555"}}>Case Studies</h2>
            </div>
        </div>

        <div style={{display:"flex", flexDirection:"column", maxWidth:"800px", margin:"auto auto 100px auto"}}>
            <div style={{margin:"0 12px 100px 12px"}}>
                <h1 style={{margin:"18px 0"}}>PSP Pilot</h1>
                <h5 style={{color:"#555"}}>Year 2019</h5>
                <br />
                <p><b>PSP Pilot</b> is a CRM tool for small businesses. Employee, client and project tracking are all combined within the application. I was a lead developer in the creation of PSP Pilot, and had an essential role in the back-end development of the product.
                </p>
                <br /><br />
                <p>Additional services for PSP Pilot include Feedback and Help Desk.
                </p>
                <br />
                <br />
                <p><b>Feedback</b> is a survey generating tool that connects to the client section of PSP Pilot. As a team member for Feedback, my role included updating the survey retrieval and display system, improving overall performance.
                </p>
                <br /><br />
                <p><b>Help Desk</b> is an online email tool that allows support teams to quickly handle requests and record email threads into PSP Pilot. I played a major role in the creation and development for this project. More information can be found in the next project section.
                </p>
                <br /><br />
                <p style={{textAlign:"center", fontSize:"14px", color:"#555"}}>
                PSP Pilot is a product of Pacific Software Publishing Inc.
                </p>
            </div>
            
            <div style={{margin:"0 12px 100px 12px"}}>
                <h1 style={{margin:"18px 0"}}>HelpDesk</h1>
                <h5 style={{color:"#555"}}>Year 2019</h5>
                <br />
                <p><b>Helpdesk</b> is an online email client specifically catered for support teams in small businesses. This tool connects directly to the client section of PSP Pilot. Email threads are kept track of and displayed in an organized fashion. New clients can be added on Helpdesk, which then get generated on PSP Pilot automatically.
                </p>
                
                <h3 style={{margin:"24px 0"}}>Highlights</h3>
                
                <p><b>Online Email Client</b>
                <br />
                Helpdesk is an online email client that enhances the user experience for customer support teams. I was the lead developer in implementing the backend structure and email system.
                </p>
                <br />
                <p><b>PSP Pilot Integration</b>
                <br />
                There were several aspects to connecting Helpdesk to PSP Pilot. These included retieving and automatically adding new client and customer information to PSP Pilot, displaying message threads on PSP Pilot's client and customer modules, retriving saved user information for sending reply messages.
                </p>
                <br /><br />
                <p style={{textAlign:"center", fontSize:"14px", color:"#555"}}>
                HelpDesk is a product of Pacific Software Publishing Inc.
                </p>
            </div>
            
            <div style={{margin:"0 12px 100px 12px"}}>
                <h1 style={{margin:"18px 0"}}>Bloguru</h1>
                <h5 style={{color:"#555"}}>Years 2016 - 2019</h5>
                <br />
                <p><b>Bloguru</b> is a long-established bilingual blogging website for English & Japanese speakers.
                </p>

                <h3 style={{margin:"24px 0"}}>Highlights</h3>
                
                <p><b>Video Management System</b><br />
                One of the highlights of Bloguru is the user video management tool, located within the member interface. For this feature, I designed and implemented a backend system for formatting, storing, and retrieving video data and information. This was one of the larger projects that I was the main developer for. Along with the main storage system, there was a number of extra parts that went into building this feature. These include: Automated thumbnail generation for uploaded videos, hotlinking prevention, integration with Twitter and Facebook APIs for blog posting.
                <br /><br />
                <b>Notifications, Emails and Social Media</b><br />
                I maintained and updated automated scripts for emails and notifications for various conditions, such as blog inactivity and the blog daily ranking system. Furthermore, I revamped the API regarding users linking their social media accounts and automatically adding new posts to their user feeds.
                <br /><br />
                <b>Custom Themes</b><br />
                Users of Bloguru have a vast variety of colorful and novel themes to pick from. There is also the option of building one's own custom theme to create a unique design. One of the projects our team had was to modernize the custom theme generator, including new areas that could be colored, dropdown menus, and new header image placement. I worked closely with a front end design and developer to update this tool. My work included handling saved theme data as well as refactoring the theme generator interface functionality.
                </p>
                <br /><br />
                <p style={{textAlign:"center", fontSize:"14px", color:"#555"}}>
                Bloguru is a product of Pacific Software Publishing Inc.
                </p>
            </div>
        </div>
        <Footer />
      </main>
    );
  }