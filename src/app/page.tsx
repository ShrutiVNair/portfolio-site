import { Hero } from "@/components/sections/Hero";
import { About, Capabilities, Contact, Experiments, Impact, Journey, Work } from "@/components/sections/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Impact />
      <About />
      <Work />
      <Journey />
      <Capabilities />
      <Experiments />
      <Contact />
    </>
  );
}
