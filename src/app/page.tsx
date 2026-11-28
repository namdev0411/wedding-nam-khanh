import { Invitation } from "@/components/Invitation";
import { Gallery } from "@/components/Gallery";
import { Guestbook } from "@/components/Guestbook";
import { LightboxProvider } from "@/components/Lightbox";
import { Nav } from "@/components/Nav";
import { OpeningHero } from "@/components/OpeningHero";
import { Story } from "@/components/Story";
import { site } from "@/config";

export default function Home() {
  return (
    <LightboxProvider>
      <main className="site">
        <OpeningHero />
        <p
          className="lede muted"
          style={{
            textAlign: "center",
            padding: "56px 22px 8px",
            maxWidth: "18em",
            margin: "0 auto",
          }}
        >
          Từ đèn lồng nón lá đến hoa anh đào.
        </p>
        <p
          className="muted"
          style={{
            textAlign: "center",
            padding: "0 22px 12px",
            margin: 0,
          }}
        >
          Một chút Nhật, một chút Việt, rất nhiều mình.
        </p>
        <Story />
        <Gallery />
        <Guestbook />
        <Invitation />
        <footer className="footer">
          <p className="footer-names">
            {site.groom} {site.ampersand} {site.bride}
          </p>
          <p>Cảm ơn bạn đã đọc tới đây.</p>
        </footer>
      </main>
      <Nav />
    </LightboxProvider>
  );
}
