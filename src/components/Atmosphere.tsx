const PETALS = Array.from({ length: 16 }, (_, i) => i);

export function Atmosphere() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="lantern-field" aria-hidden="true">
        <span className="orb orb-gold a" />
        <span className="orb orb-gold b" />
        <span className="orb orb-sakura c" />
        <span className="orb orb-sakura d" />
        <span className="orb orb-gold e" />
      </div>
      <div className="petals" aria-hidden="true">
        {PETALS.map((i) => (
          <i key={i} className={`petal p${i}`} />
        ))}
      </div>
    </>
  );
}
