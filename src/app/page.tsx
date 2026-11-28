import { Celebration } from "@/components/Celebration";
import { CoupleNames } from "@/components/CoupleNames";
import { Entrance } from "@/components/Entrance";
import { Forever } from "@/components/Forever";
import { Gallery } from "@/components/Gallery";
import { Guestbook } from "@/components/Guestbook";
import { Heritage } from "@/components/Heritage";
import { Invitation } from "@/components/Invitation";
import { LightboxProvider } from "@/components/Lightbox";
import { Nav } from "@/components/Nav";
import { Progress } from "@/components/Progress";
import { Story } from "@/components/Story";

export default function Home() {
  return (
    <LightboxProvider>
      <Progress />
      <main className="site" data-edition="grand-hy">
        <Entrance />
        <Invitation />
        <Story />
        <Heritage />
        <Celebration />
        <Gallery />
        <Guestbook />
        <Forever />
        <footer className="footer">
          <p className="footer-names">
            <CoupleNames />
          </p>
          <p>Hỷ.</p>
        </footer>
      </main>
      <Nav />
    </LightboxProvider>
  );
}
