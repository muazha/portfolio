import './App.css';
import Header from './components/Header'
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import ProjectsSection from './components/ProjectsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Skills />
      <Certificates />
      <ProjectsSection />
      <Footer />
    </div>
  );
}

export default App;
