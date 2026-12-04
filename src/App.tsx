import Home from './pages/Home'
import Works from './pages/Works'
import BuildingElevations from './pages/BuildingElevations'
import Contact from './pages/Contact'
import Footer from './components/Footer'
import ProjectCallout from './components/ProjectCallout'
import Header from './components/Header'
import './fonts.css'
import './studio.css'

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const Page = path === '/contact' ? Contact : path === '/works' ? Works
    : path === '/works/building-elevations' ? BuildingElevations : Home

  return (
    <div className="studio-site relative min-h-screen" id="top">
      <Header path={path} />
      <main id="main" className="page-enter">
        <Page />
        {Page !== BuildingElevations && <ProjectCallout onContact={Page === Contact} />}
      </main>
      <Footer path={path} />
    </div>
  )
}
