import { useRef } from 'react'
import './App.css'
import Footer from './footer'
import Header from './Header'
import Professional from './Professional'
import Projects from './Projects'
import Skills from './skills'
import Top_section from './Top_section'
function App() {
  const experienceRef=useRef(null)
  const  projectsRef=useRef(null)
  const footerRef=useRef(null)
  return (
    <>
        <Header experienceRef={experienceRef} projectsRef={projectsRef} footerRef={footerRef}/>  
        <Top_section/>    
        <Professional experienceRef={experienceRef}/>
        <Projects projectsRef={projectsRef}/>
        <Skills/>
        <Footer footerRef={footerRef}/>
    </>
  )
}

export default App
