import arrow from './assets/arrow.svg'
import mvp from './assets/mvp.png'
import brackets from './assets/brackets.svg'
import frame from'./assets/frame.svg'
import tools from './assets/tools.svg'
import resume from "./assets/pdf/Muthu_CV.pdf";

function Top_section(){
    // languages
    const  languages=["HTML5" ,"css", "JS ES6+"]
    const  frameworks=["TAILWIND CSS","BOOTSTRAP","REACT JS"]
    const Tools=["GIT","GitHub","FIGMA","VITE","JIRA","Bitbucket"]
      return(
        <>
            <div className="main_con com_wid"> 
                    <div className="main_con_lt">
                         <h4>JUNIOR UI DEVELOPER</h4>
                         <h1>Frontend Development
                             focused on precision.</h1>
                         <p>A passionate developer specializing in building beautiful,
                              accessible, and high-performance user interfaces. Transitioning
                              from engineering roots to digital architecture with a sharp eye for
                              detail.</p>
                              <div className="main_con_btns">
                              <a href="mailto:muthuvel04@gmail.com" className="touch_btn">
                                         <p>Get In Touch</p>
                                   <img src={arrow} alt="arrow" />
                                   </a>                         
                                            <button className='resume_btn' href={resume} >
                                    <a href={resume} download className="resume_btn resume_01"> Resume</a>
                                    </button>
                              </div>
                    </div>
                    <img className='my_image' src={mvp} alt="my image" />
            </div>
            <div className="stack">
                 <h2>Technical Stack</h2>
                 <div className='stack_con'>
                    <div className='languages_con'>
                            <h3 className="lang_head"><img src={brackets} alt="frame" className="tool_icon" />Tools</h3>        
                           <div className='lang_list'>
                               {
                                languages.map((lang,index)=>(
                                     <span key={index} className='lang_detail'>
                                         {lang}
                                     </span>
                                ))
                               }
                           </div>
                    </div>
                    <div className='languages_con'>
                          <h3 className="lang_head"><img src={frame} alt="frame" className="tool_icon" />Tools</h3>        
                          <div className='lang_list'>
                            {
                                frameworks.map ((frame,index)=>(
                                    <span key={index} className='lang_detail'>
                                         {frame}
                                    </span>
                                ))
                            }

                          </div>
                    </div>
                    <div className='languages_con'>
                      <h3 className="lang_head"><img src={tools} alt="frame" className="tool_icon" />Tools</h3>        
                                         <div className='lang_list'>
                               {
                                 Tools.map((tool,index)=>(
                                    <span key={index} className='lang_detail'>
                                         {tool}
                                    </span>
                                 ))
                               }
                           </div> 
                    </div>
                 </div>
          </div>
        </>
      )
}
export default Top_section