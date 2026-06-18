
function Skills(){
    let skills=[
        "Responsive Web Design",
        "Cross-browser Compatibility",
        "UI/UX Implementation",
        "Unit Testing",
        "Problem Solving",
        "Form Validation",
        "Performance Optimization",
        "Team Collaboration"
    ];
    let education=[{
         course:"B.E Mechanical Engineering",
         years:"2015 - 2018",
        clg_name:"Info Institute of Engineering"
                   }];
    
    let language=[
           {
            name:"Tamil",
            details:"NATIVE"
           },
           {
            name:"English",
            details:"PROFESSIONAL"
           },
           {
            name:"Telugu",
            details:"CONVERSATIONAL"
           }
    ]
      return (
        <>
           <div className="skills_con">
                 <h2>Skills & Expertise</h2>
                 <div className="skill_in" >
                      {
                        skills.map((my_skill,index)=>(
                            <span key={index} className="pro_dis pro_dis_01">
                                 {my_skill}
                            </span>
                        ))
                      }
                 </div>
           </div>  
           <div className="edu_lang">
                    <div className="edu_con">
                         <h2 >Education</h2>
                         <div className="edu_all">
                             {education.map((study,index)=>(
                                <span className="edu_details" key={index}>
                                  <h2 className="lang_02">{study.course}</h2>
                                  <p className="edu_year">{study.years}</p>
                                  <p className="clg_name">{study.clg_name}</p>
                                </span>
                             ))}
                         </div>
                    </div>
                    <div className="edu_con">
                           <h2 >Languages</h2>
                           <div className="lang_all">
                                {language.map((lang,index)=>(
                                  <div className="speak_lang" key={index}>
                                     <h2>{lang.name}</h2>
                                     <p className="pro_tech">{lang.details}</p>
                                  </div>
                                ))}
                           </div>
                    </div>
            </div>         
        </>
      )

    }

    export default Skills