import { BuySection } from "@/components/BuySection";
import { Colorways } from "@/components/Colorways";
import { Environments } from "@/components/Environments";
import { FeatureBento } from "@/components/FeatureBento";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { ProductJourney } from "@/components/ProductJourney";
import { SilenceScene } from "@/components/SilenceScene";
import { Specs } from "@/components/Specs";
import { StickyBuyBar } from "@/components/StickyBuyBar";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <ProductJourney />
      <SilenceScene />
      <Environments />
      <FeatureBento />
      <Colorways />
      <Specs />
      <BuySection />
      <Footer />
      <StickyBuyBar />
    </main>
  );
}
