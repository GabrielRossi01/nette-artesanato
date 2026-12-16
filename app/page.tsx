import { About } from "@/components/About";
import { BackstageGallery } from "@/components/BackstageGallery";
import { BrandVideo } from "@/components/BrandVideo";
import { Care } from "@/components/Care";
import { Arrangements } from "@/components/Arrangements";
import { Collections } from "@/components/Collections";
import { CustomCursor } from "@/components/CustomCursor";
import { DeadlinesCalendar } from "@/components/DeadlinesCalendar";
import { Faq } from "@/components/Faq";
import { Featured } from "@/components/Featured";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { InstagramSection } from "@/components/instagram/InstagramSection";
import { JsonLd } from "@/components/JsonLd";
import { Nav } from "@/components/Nav";
import { OrderDialogMount } from "@/components/OrderDialogMount";
import { Payment } from "@/components/Payment";
import { Plans } from "@/components/Plans";
import { Process } from "@/components/Process";
import { RevealObserver } from "@/components/RevealObserver";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Subscription } from "@/components/Subscription";
import { Ticker } from "@/components/Ticker";
import { Vases } from "@/components/Vases";

/** Seções na ordem do protótipo. */
export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Collections />
        <BrandVideo />
        <Featured />
        <Arrangements />
        <Subscription />
        <Plans />
        <Vases />
        <Payment />
        <DeadlinesCalendar />
        <Process />
        <BackstageGallery />
        <Gallery />
        <Care />
        <About />
        <Faq />
      </main>
      <FinalCta />
      <InstagramSection />
      <Footer />
      <OrderDialogMount />
      <RevealObserver />
      <SmoothScroll />
      <CustomCursor />
    </>
  );
}
