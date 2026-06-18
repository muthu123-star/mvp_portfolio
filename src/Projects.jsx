import project_one from './assets/project_one.png'
import project_two from './assets/project_two.png'
import project_three from './assets/project_three.png'
import project_four from './assets/project_four.png'
import project_five from './assets/project_five.png'
import project_six from './assets/project_six.png'
function Projects({projectsRef}){
     let projects=[
        {
         name:"Playin",
         discription:"Immersive gaming platform UI focusing on user engagement.",
         tech:"TAILWIND REACT",
         image:project_one
        },
        {
         name:"Betin",
         discription:"ImComplex data-driven dashboard with time updates.",
         tech:"CHARTS.JS JS ES6",
         image:project_two
        },
        {
         name:"FunMatch",
         discription:"Immersive gaming platform UI focusing on user engagement.",
         tech:"BOOTSTRAP RESPONSIVE",
         image:project_three
        },
        {
         name:"Admin Panel",
         discription:"Robust administrative backend with prehensive user controls.",
         tech:"CRUD  FIGMA  UI",
         image:project_four
        },
        {
         name:"MSG Switch",
         discription:"Messaging application UI with focus on real-time interactivity.",
         tech:"WEBSOCKETS  UI UX",
         image:project_five
        },
        {
         name:"Disbursex",
         discription:"High-end fintech project prioritizing security and clarity.",
         tech:"FINTECH  VALIDATION",
         image:project_six
        },
     ]
     return(
        <> 
         <div className='project_con' ref={projectsRef}>
              <h3 className='feature_head'>Featured Projects</h3>
                
           <div className='pro_details_con'>
            <div className='pro_flx'>
                {
                        projects.map((pro,index)=>
                           
                             <span key={index}  className='pro_details'>
                                   <img  src={pro.image} alt={print.name} />
                                   <div className='in_pro_content'>
                                    <h2>{pro.name}</h2>
                                   <p className='pro_dis'>{pro.discription}</p>
                                   <p className='pro_tech'>{pro.tech}</p>
                                   </div>
                            </span>
                        )
                    }
            </div> 

           </div>
        </div>
        </>
     )
}
export default Projects