import About from '../components/About';
import Experience from '../components/Experience';
import Footer from '../components/Footer';
import Projects from '../components/Projects';
import ScrollSpine from '../components/ScrollSpine';

function Main() {
    return (
        <main id="content" className="pt-20 lg:relative lg:w-[52%] lg:py-24">
            <ScrollSpine />
            <About />
            <Experience />
            <Projects />
            <Footer />
        </main>
    );
}

export default Main;