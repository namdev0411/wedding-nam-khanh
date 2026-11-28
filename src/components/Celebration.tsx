import { site } from "@/config";

export function Celebration() {
  return (
    <section className="celebration" id="le">
      <p className="kicker">Lễ</p>
      <h2 className="lede">Ngày, nơi, và đường đi — điền khi sẵn sàng.</h2>
      <dl className="credits celebration-list">
        <div>
          <dt>{site.dateLabel}</dt>
          <dd data-placeholder="date">{site.dateLine}</dd>
        </div>
        <div>
          <dt>{site.venueLabel}</dt>
          <dd data-placeholder="venue">{site.venueLine}</dd>
        </div>
        <div>
          <dt>{site.mapLabel}</dt>
          <dd data-placeholder="map">{site.mapLine}</dd>
        </div>
      </dl>
      <div className="map-ghosts">
        <span>{site.mapGroom}</span>
        <span>{site.mapBride}</span>
      </div>
    </section>
  );
}
