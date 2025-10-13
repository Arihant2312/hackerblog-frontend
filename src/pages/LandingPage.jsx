import Hero from "../components/ui/Hero";
import About from "../components/ui/About";
import Terminal from "../components/ui/Terminal";
import Community from "../components/ui/Community";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Hero section */}
      <section id="hero">
        <Hero />
      </section>

      {/* About section */}
      <section id="about">
        <About />
      </section>

      {/* Features / Terminal section */}
      <section id="features">
        <Terminal />
      </section>

      {/* Community section */}
      <section id="community">
        <Community />
      </section>

      {/* Footer */}
     <section>
      <Footer  id="contact"/>
     </section>
    </div>
  );
};

export default LandingPage;
