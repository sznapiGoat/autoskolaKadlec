import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Skupiny from "@/components/skupiny";
import OAutoskole from "@/components/o-autoskole";
import Cenik from "@/components/cenik";
import Skolici from "@/components/skolici";
import Prihlasky from "@/components/prihlasky";
import Kontakt from "@/components/kontakt";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Skupiny />
        <OAutoskole />
        <Cenik />
        <Skolici />
        <Prihlasky />
        <Kontakt />
      </main>
    </>
  );
}
