import phone from './assets/phone.svg'
import email from './assets/email.svg'
import location from './assets/location.svg'
import share from './assets/share.svg'
import link from './assets/link.svg'

import git from './assets/git.svg'


function Footer({footerRef}){
    return(
        <>
        <div  ref={footerRef} className='foot_whole'>
                <div className="footer_con" >
              <h2 className="foot_head">Ready to build something exceptional?</h2>
              <p className="foot_bhara">Currently open to new opportunities and collaborations in frontend development.</p>
                <div className="foot_all">
                    <div className='foot_details'>
                       <img className='icon_im' src={phone} alt="phone" />
                       <p>Phone  <span>9489035443</span></p>
                    </div>
                    <div className='foot_details'>
                       <img className='icon_im' src={email} alt="email" />
                       <p>Email  <span>muthuvelpandi938@gmail.com</span></p>
                    </div>
                    <div className='foot_details'>
                       <img className='icon_im' src={location} alt="location" />
                       <p>Location  <span>Palavakkam, Chennai</span></p>
                    </div>
                    <div className='foot_details'> 
                           <a href="/Muthuvel_Pandi_Resume.pdf" target="_blank">
                                <img className="icon_im" src={share} alt="Resume" />
                           </a>  
                           <a href="https://www.linkedin.com/in/muthuvel04" target="_blank" >
                                <img className="icon_im" src={link} alt="LinkedIn" />
                           </a> 
                            <a href="https://github.com/login"  target="_blank">
                              <img className='icon_im' src={git} alt="Git" />
                            </a>   
                    </div>
                </div>
           </div> 
           <div className='footer_btm'>
                 <p className='foot_name'>Muthuvel Pandi  <span>© 2024 Muthuvel Pandi. Built for performance.</span></p>
                  <div className='last_con'>
                      <a  href="https://www.linkedin.com/in/muthuvel04f" target="_blank">LinkedIn</a>
                      {/* <a href="">GitHub</a>
                      <a href="">Twitter</a> */}
                      <a href="mailto:muthuvelpandi938@gmail.com">Email</a>
                  </div>
           </div>
              </div>
          
        </>
    )

}
export default Footer