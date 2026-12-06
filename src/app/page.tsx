import { Sprite } from "@/components/Sprite";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ToastProvider } from "@/components/Toast";
import { Nav } from "@/components/Nav";
import { Film } from "@/components/Film";
import { Ritual } from "@/components/Ritual";
import { Menu } from "@/components/Menu";
import { TakeAway } from "@/components/TakeAway";
import { Shop } from "@/components/Shop";
import { BarSection } from "@/components/BarSection";
import { Footer } from "@/components/Footer";
import { PageMotion } from "@/components/PageMotion";

export default function Home() {
  return (
    <SmoothScroll>
      <ToastProvider>
        <Sprite />
        <Nav />
        <main id="top">
          <Film />
          <Ritual />
          <div className="after">
            <Menu />
            <TakeAway />
            <Shop />
            <BarSection />
            <Footer />
          </div>
        </main>
        <PageMotion />
      </ToastProvider>
    </SmoothScroll>
  );
}
