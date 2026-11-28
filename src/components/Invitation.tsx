import { CoupleNames } from "./CoupleNames";
import { HyMark } from "./HyMark";
import { site } from "@/config";

export function Invitation() {
  return (
    <section className="invite" id="thiep">
      <div className="invite-pattern" aria-hidden="true" />
      <div className="invite-copy">
        <HyMark className="hy-invite" />
        <p className="kicker gold">{site.honorific}</p>
        <h2 className="hero-names invite-names">
          <CoupleNames />
        </h2>
        <p className="invite-full">
          {site.groomFull}
          <span className="amp"> {site.ampersand} </span>
          {site.brideFull}
        </p>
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
            <dt>{site.dateLabel}</dt>
            <dd>{site.dateLine}</dd>
          </div>
          <div>
            <dt>{site.venueLabel}</dt>
            <dd>{site.venueLine}</dd>
          </div>
        </dl>
        <p className="invite-note">{site.invitationNote}</p>
      </div>
    </section>
  );
}
