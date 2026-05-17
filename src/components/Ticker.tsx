"use client";

const ITEMS = [
  "//SPARTAN",
  "We are officially expanding our neural compute clusters to three new global regions, providing sub-50ms inference speeds for our enterprise partners across EMEA, APAC, and North America.",
  "//SPARTAN",
  "New model release: Digital Brain v4.0.2 — now supporting 95+ languages with sub-50ms inference at global scale.",
  "//SPARTAN",
  "Spartan AI achieves SOC2 Type II certification across all enterprise infrastructure.",
];

export default function Ticker() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            {item.startsWith("//") ? (
              <strong style={{ color: "rgba(255,255,255,0.9)", fontFamily: "'Roboto Mono',monospace", letterSpacing: "0.08em" }}>
                {item}
              </strong>
            ) : (
              <>{item}</>
            )}
            <span className="ticker-dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
