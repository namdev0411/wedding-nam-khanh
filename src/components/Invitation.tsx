import { site } from "@/config";

export function Invitation() {
  return (
    <section className="invite" id="thiep">
      <p className="kicker">Thiệp</p>
      <h2 className="lede">Hai người. Một lời hứa. Còn ngày giờ, sẽ tới.</h2>
      <div className="invite-card">
        <p className="kicker">Trân trọng</p>
        <div className="invite-row">
          <span className="muted">Chú rể</span>
          <strong>{site.groomFull}</strong>
        </div>
        <hr className="hairline" />
        <div className="invite-row">
          <span className="muted">Cô dâu</span>
          <strong>{site.brideFull}</strong>
        </div>
        <hr className="hairline" />
        <div className="invite-row">
          <span className="muted">Ngày</span>
          <strong>{site.dateLine}</strong>
        </div>
        <div className="invite-row">
          <span className="muted">Nơi</span>
          <strong>{site.venueLine}</strong>
        </div>
        <p className="muted" style={{ marginBottom: 0, fontSize: "0.92rem" }}>
          {site.invitationNote}
        </p>
      </div>
    </section>
  );
}
