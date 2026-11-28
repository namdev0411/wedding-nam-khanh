import { CoupleNames } from "./CoupleNames";
import { site } from "@/config";
import { photoById } from "@/lib/photos";
import { Picture } from "./Picture";

const rings = photoById["21-rings"];

export function Invitation() {
  return (
    <section className="invite" id="thiep">
      <div className="invite-media" aria-hidden="true">
        <Picture photo={rings} sizes="100vw" fit="cover" />
        <span className="invite-veil" />
      </div>
      <div className="invite-copy">
        <p className="kicker">Credits</p>
        <h2 className="hero-names invite-names">
          <CoupleNames />
        </h2>
        <dl className="credits">
          <div>
            <dt>Chú rể</dt>
            <dd>{site.groomFull}</dd>
          </div>
          <div>
            <dt>Cô dâu</dt>
            <dd>{site.brideFull}</dd>
          </div>
          <div>
            <dt>Ngày</dt>
            <dd>{site.dateLine}</dd>
          </div>
          <div>
            <dt>Nơi</dt>
            <dd>{site.venueLine}</dd>
          </div>
        </dl>
        <p className="muted invite-note">{site.invitationNote}</p>
      </div>
    </section>
  );
}
