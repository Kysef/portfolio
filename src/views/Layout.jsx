import About from "../components/About";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import CursorPreview from "../components/CursorPreview";

function Layout({ accentColor,setAccentColor }) {
  return (
    <div className="w-full">

      <section className="min-h-screen flex flex-col items-center justify-center md:pb-8">
        <About accentColor={accentColor} />
        <Skills accentColor={accentColor} />
      </section>

        <CursorPreview/>
      
      
      <section className="w-full">
        <Contact accentColor={accentColor} setAccentColor={setAccentColor}/>   
      </section>

    </div>
  );
}

export default Layout;