function Professional({experienceRef}){
    const professional_mpl=[
         {
            company:"Swipewire Technologies",
            date:"Jan 2024 - Present",
            role:"Swipewire Technologies",
            description:"Focusing on modern frontend technologies, implementing responsive designs, and collaborating on high-fidelity user interfaces."
         },
          {
            company:"Kovilpatti Lakshmi Mill",
            date:"Dec 2020 - Sep 2023",
            role:"Supervisor - Production Dept",
            description:"FocusManaged daily operations, ensured manufacturing precision, and optimized production workflows for maximum efficiency."
         },
         {
            company:"Simtech Industries",
            date:"Feb 2019 - Mar 2020",
            role:"Quality Engineer",
            description:" Responsible for stringent quality control measures, technical inspections, and manufacturing accuracy."
         },
         {
            company:"Srisai Industries",
            date:"Jun 2018 - Jan 2019",
            role:"Project Management",
            description:" ResCNC operation specialist and site supervisor. Managed technical project timelines and resource allocation."
         }
    ]
     return(
         <>
            <div className="profess_con" ref={experienceRef}>
                  <h2>Professional Journey</h2>
                  <div className="profess_whole">
                      <div className="profess_whole_01">
                            <div className="company_name name_01">
                                 <h4 className="off_name">Swipewire Technologies</h4>
                                 <p className="years">Jan 2024 - Present</p>
                            </div>
                            <div className="work_details">
                                <p className="work_ty">Supervisor - Production Dept</p>
                                <p className=" work_ty ty_detail">Focusing on modern frontend technologies, implementing
                                             responsive designs, and collaborating on high-fidelity user
                                             interfaces.</p>
                            </div>
                             <div className="company_name name_02">
                                 <h4 className="off_name">Simtech Industries</h4>
                                 <p className="years">Dec 2020 - Sep 2023</p>
                            </div>
                            <div className="work_details">
                                <p className="work_ty">Project Management</p>
                                <p  className="work_ty ty_detail">CNC operation specialist and site supervisor. Managed
technical project timelines and resource allocation.</p>
                            </div>
                      </div>
                      <div className="timeline">
                           <div className="timeline_line"></div>
                           <div className="timeline_dot active"></div>
                           <div className="timeline_dot dot2"></div>
                           <div className="timeline_dot dot3"></div>
                           <div className="timeline_dot dot4"></div>
                      </div>
                      <div className="profess_whole_01 profess_whole_02">
                            <div className="work_details">
                                <p className="work_ty">Junior UI Developer</p>
                                <p className=" work_ty ty_detail">Managed daily operations, ensured manufacturing precision,
and optimized production workflows for maximum efficiency.</p>
                            </div>
                             <div className="company_name name_03">
                                 <h4 className="off_name">Kovilpatti Lakshmi Mill</h4>
                                 <p className="years">Dec 2020 - Sep 2023</p>
                            </div>
                            <div className="work_details">
                                <p className="work_ty">Quality Engineer</p>
                                <p  className="work_ty ty_detail">Responsible for stringent quality control measures, technical
                                           inspections, and manufacturing accuracy.</p>
                            </div>
                             <div className="company_name name_04">
                                 <h4 className="off_name">Srisai Industries</h4>
                                 <p className="years">Feb 2019 - Mar 2020</p>
                            </div>
                            
                      </div>
                  </div>
            </div>

            <div className="per_mpl_con">
                       <div className="per_all_con">
                           <div className="whole_per">
                            <div className="stright_bor">
                                  <div className="str_bor">

                                  </div>
                                  <div className="dots_bor">
                                  <p className="dot_01"></p>
                                  <p className="dot_02"></p>
                                  <p className="dot_03"></p>
                                  <p className="dot_04"></p>
                                  </div>
                            </div>
                             <div className="per_all_con_01">
                                     { professional_mpl.map((expri,index)=>(
                                   <div className="per_item" key={index}>
                                         <div className="expri_con">
                                             <h2>{expri.company}</h2>
                                             <p>{expri.date}</p>
                                         </div>
                                         <div className="expri_con_01">
                                            <h2>{expri.role}</h2>
                                            <p>{expri.description}</p>
                                         </div>
                                         <div>

                                         </div>
                                   </div>
                                ))
                                
                                }
                             </div>
                               
                           </div>
                       </div>
            </div>

         </>
     )
}
export default Professional