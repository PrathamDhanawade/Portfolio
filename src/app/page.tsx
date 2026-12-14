import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Expertise } from "@/components/sections/Expertise";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { TerminalSection } from "@/components/sections/TerminalSection";
import { Work } from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="divide-y divide-line [&>section]:border-line">
        <About />
        <Work />
        <Expertise />
        <Journey />
        <TerminalSection />
        <Contact />
      </div>
    </>
  );
}
