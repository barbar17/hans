"use client";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import Hero from "./components/hero/Hero";
import Philosophy from "./components/philosophy/Philosophy";
import Portfolio from "./components/portfolio/Portfolio";
import SectionDevider from "./components/sectionDevider/SectionDevider";
import SelectedStories from "./components/selectedStories/selectedStories";
import Services from "./components/services/Services";
import Story from "./components/story/Story";
import Testimonials from "./components/testimonials/Testimonials";

export default function Home() {
  return (
    <div className="text-black flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <main className="flex flex-1 w-full flex-col items-center justify-between bg-white sm:items-start">
        <Hero />

        <Story
          section="A Photography Story"
          title="We Capture Feelings, Not Just Photos"
          text="Not every moment is planned. The best ones simply happen — and that’s where we step in."
        />

        <SectionDevider title="Selected Stories" number="01" id="stories"/>

        <SelectedStories/>

        <SectionDevider title="Portfolio" number="02" id="portfolio"/>

        <Portfolio />

        <SectionDevider title="Philosophy" number="03" id="philosophy"/>

        <Philosophy/>

        <SectionDevider title="Services" number="04" id="services"/>

        <Services/>

        <SectionDevider title="Testimonials" number="05" id="testimonials"/>

        <Testimonials/>

        <SectionDevider title="Contact" number="06" id="contact"/>

        <Contact/>

        <Footer/>
      </main>
    </div>
  );
}
