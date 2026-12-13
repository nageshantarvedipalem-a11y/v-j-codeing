import { Intro } from "@/components/Intro";
import { Hero } from "@/components/home/Hero";
import { SixMoods } from "@/components/home/SixMoods";
import { StyleTheSet } from "@/components/home/StyleTheSet";
import { PickAPiece } from "@/components/home/PickAPiece";
import { TheRail } from "@/components/home/TheRail";
import { MuseFilm } from "@/components/home/MuseFilm";
import { MuseReels } from "@/components/home/MuseReels";
import { BridalVault } from "@/components/home/BridalVault";
import { TheMaking } from "@/components/home/TheMaking";
import { Testimonials } from "@/components/home/Testimonials";
import { Ticker } from "@/components/Ticker";

export default function Home() {
  return (
    <>
      <Intro />
      <Hero />
      <SixMoods />
      <StyleTheSet />
      <PickAPiece />
      <TheRail />
      <MuseFilm />
      <MuseReels />
      <BridalVault />
      <Ticker />
      <TheMaking />
      <Testimonials />
    </>
  );
}
