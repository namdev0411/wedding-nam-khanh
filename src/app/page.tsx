import { Invitation } from "@/components/Invitation";
import { CoupleNames } from "@/components/CoupleNames";
import { Gallery } from "@/components/Gallery";
import { Guestbook } from "@/components/Guestbook";
import { LightboxProvider } from "@/components/Lightbox";
import { Nav } from "@/components/Nav";
import { OpeningHero } from "@/components/OpeningHero";
import { Progress } from "@/components/Progress";
import { Story } from "@/components/Story";

export default function Home() {
  return (
    <LightboxProvider>
      <Progress />
      <main className="site" data-edition="reel-2026">
        <OpeningHero />
        <p className="intertitle">
          Từ đèn lồng nón lá
          <span> đến hoa anh đào.</span>
        </p>
        <Story />
        <Gallery />
        <Guestbook />
        <Invitation />
        <footer className="footer">
          <p className="footer-names">
            <CoupleNames />
          </p>
          <p>Cảm ơn bạn đã đọc tới đây.</p>
        </footer>
      </main>
      <Nav />
    </LightboxProvider>
  );
}
