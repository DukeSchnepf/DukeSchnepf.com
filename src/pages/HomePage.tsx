
import { SEO } from '@/components/layout/SEO'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import TechArsenal from '@/components/sections/TechArsenal'
import Experience from '@/components/sections/Experience'
import Education from '@/components/sections/Education'
import Contact from '@/components/sections/Contact'


interface HomePageProps {
  showContent?: boolean;
}

export function HomePage({ showContent = true }: HomePageProps) {


  return (
    <>
      <SEO />



      <div>
        <Hero showContent={showContent} />
        <About id="about" />
        <TechArsenal id="skills" />
        <Experience id="experience" />
        <Education id="education" />
        <Projects id="projects" />
        <Contact id="contact" />
      </div>
    </>
  )
}
