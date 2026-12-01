export function RenewableEnergyLineGraph() {
  // Years: 2010, 2015, 2018, 2020, 2025 -> x = 50, 145, 202, 240, 335
  // Y scale: 0% -> 180, 50% -> 20 (3.2px per 1%)
  const y = (pct: number) => 180 - pct * 3.2;
  const hydroPts = `50,${y(40)} 145,${y(37)} 202,${y(36)} 240,${y(35)} 335,${y(35)}`;
  const windPts = `50,${y(12)} 145,${y(18)} 202,${y(22)} 240,${y(24)} 335,${y(28)}`;
  const solarPts = `50,${y(5)} 145,${y(12)} 202,${y(18)} 240,${y(26)} 335,${y(44)}`;

  return (
    <div className="p-4 rounded-2xl apple-sub-box border border-[var(--line)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Line Graph · Electricity Generation by Renewable Source (%)
        </span>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#b81d18" }} /> Solar (5% to 44%)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#2563eb" }} /> Hydro (40% to 35%)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#15803d" }} /> Wind (12% to 28%)
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 380 210"
        role="img"
        aria-label="Grafik garis proporsi listrik energi terbarukan 2010 hingga 2025: Solar naik dari 5% ke 44%, Hydro stabil dari 40% ke 35%, dan Wind naik dari 12% ke 28%"
        className="w-full h-auto max-h-[240px]"
      >
        {[0, 10, 20, 30, 40, 50].map((tick) => (
          <g key={tick}>
            <line
              x1="46"
              y1={y(tick)}
              x2="352"
              y2={y(tick)}
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeDasharray="3 3"
            />
            <text
              x="40"
              y={y(tick) + 4}
              textAnchor="end"
              fontSize="10"
              fill="currentColor"
              opacity="0.65"
            >
              {tick}%
            </text>
          </g>
        ))}

        {[
          { x: 50, label: "2010" },
          { x: 145, label: "2015" },
          { x: 202, label: "2018" },
          { x: 240, label: "2020" },
          { x: 335, label: "2025" },
        ].map((yr) => (
          <text
            key={yr.label}
            x={yr.x}
            y="198"
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            opacity="0.7"
          >
            {yr.label}
          </text>
        ))}

        <polyline fill="none" stroke="#2563eb" strokeWidth="2.6" points={hydroPts} />
        <polyline fill="none" stroke="#15803d" strokeWidth="2.6" points={windPts} />
        <polyline fill="none" stroke="#b81d18" strokeWidth="3" points={solarPts} />

        <circle cx="50" cy={y(40)} r="3.5" fill="#2563eb" />
        <circle cx="335" cy={y(35)} r="3.5" fill="#2563eb" />
        <circle cx="50" cy={y(12)} r="3.5" fill="#15803d" />
        <circle cx="335" cy={y(28)} r="3.5" fill="#15803d" />
        <circle cx="50" cy={y(5)} r="3.5" fill="#b81d18" />
        <circle cx="202" cy={y(18)} r="3.5" fill="#b81d18" />
        <circle cx="335" cy={y(44)} r="4" fill="#b81d18" />

        <text x="342" y={y(44) + 3} fontSize="10" fontWeight="700" fill="#b81d18">
          44%
        </text>
        <text x="342" y={y(35) + 3} fontSize="10" fontWeight="700" fill="#2563eb">
          35%
        </text>
        <text x="342" y={y(28) + 3} fontSize="10" fontWeight="700" fill="#15803d">
          28%
        </text>
      </svg>
    </div>
  );
}

export function DesalinationProcessFlowchart() {
  const steps = [
    {
      num: "01",
      titleLine1: "Coastal Intake",
      titleLine2: "& Pre-Filter",
      descLine1: "Raw seawater passes",
      descLine2: "coarse screens.",
    },
    {
      num: "02",
      titleLine1: "High-Pressure",
      titleLine2: "RO Membrane",
      descLine1: "Turbines force brine",
      descLine2: "through membranes.",
    },
    {
      num: "03",
      titleLine1: "Remineralization",
      titleLine2: "& Treatment",
      descLine1: "Ca, Mg & chlorine",
      descLine2: "restore potability.",
    },
    {
      num: "04",
      titleLine1: "Municipal Storage",
      titleLine2: "& Urban Grid",
      descLine1: "Purified water pumped",
      descLine2: "to silos & homes.",
    },
  ];

  return (
    <div className="p-4 rounded-2xl apple-sub-box border border-[var(--line)] space-y-3">
      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)] block">
        Process Diagram · Reverse-Osmosis Seawater Desalination
      </span>

      <svg
        viewBox="0 0 640 175"
        role="img"
        aria-label="Diagram alur 4 tahap desalinasi air laut reverse osmosis: intake dan filtrasi awal, membran bertekanan tinggi dengan saluran kembali air garam pekat ke laut, remineralisasi, lalu penyimpanan dan distribusi kota"
        className="w-full h-auto"
      >
        <defs>
          <marker id="upw-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" opacity="0.65" />
          </marker>
        </defs>

        {steps.map((st, idx) => {
          const x = 10 + idx * 158;
          return (
            <g key={st.num}>
              <rect
                x={x}
                y="14"
                width="142"
                height="96"
                rx="14"
                fill="currentColor"
                fillOpacity="0.06"
                stroke="currentColor"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
              <text x={x + 12} y="34" fontSize="10" fontWeight="700" fill="#b81d18">
                STAGE {st.num}
              </text>
              <text x={x + 12} y="51" fontSize="10.5" fontWeight="700" fill="currentColor">
                {st.titleLine1}
              </text>
              <text x={x + 12} y="64" fontSize="10" fontWeight="600" fill="currentColor" opacity="0.82">
                {st.titleLine2}
              </text>
              <text x={x + 12} y="82" fontSize="9" fill="currentColor" opacity="0.72">
                {st.descLine1}
              </text>
              <text x={x + 12} y="95" fontSize="9" fill="currentColor" opacity="0.72">
                {st.descLine2}
              </text>
              {idx < steps.length - 1 && (
                <line
                  x1={x + 144}
                  y1="62"
                  x2={x + 156}
                  y2="62"
                  stroke="currentColor"
                  strokeOpacity="0.65"
                  strokeWidth="1.8"
                  markerEnd="url(#upw-arrow)"
                />
              )}
            </g>
          );
        })}

        <path
          d="M 238 110 L 238 144 L 82 144 L 82 114"
          fill="none"
          stroke="#b81d18"
          strokeWidth="1.8"
          strokeDasharray="4 3"
          markerEnd="url(#upw-arrow)"
        />
        <text x="160" y="160" textAnchor="middle" fontSize="10" fontWeight="600" fill="#b81d18">
          Concentrated Salt Brine Effluent -&gt; Returned to Ocean
        </text>
      </svg>
    </div>
  );
}

export function UrbanCommuteBarChart() {
  const cities = [
    { name: "Amsterdam", transit: 32, active: 48, car: 20 },
    { name: "Tokyo", transit: 64, active: 24, car: 12 },
    { name: "Singapore", transit: 58, active: 18, car: 24 },
    { name: "Toronto", transit: 34, active: 14, car: 52 },
  ];
  // Y scale: 0% -> 182, 80% -> 22 (2px per 1%)
  const y = (pct: number) => 182 - pct * 2;

  return (
    <div className="p-4 rounded-2xl apple-sub-box border border-[var(--line)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Bar Chart · Daily Commute Mode Share Across 4 Cities (2024, %)
        </span>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: "#2563eb" }} /> Public Transit
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: "#15803d" }} /> Cycling / Walking
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: "#b81d18" }} /> Private Car
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 460 212"
        role="img"
        aria-label="Diagram batang perbandingan moda komuter harian 2024 di 4 kota: Amsterdam (Transit 32%, Sepeda/Jalan 48%, Mobil 20%), Tokyo (64%, 24%, 12%), Singapore (58%, 18%, 24%), Toronto (34%, 14%, 52%)"
        className="w-full h-auto max-h-[240px]"
      >
        {[0, 20, 40, 60, 80].map((tick) => (
          <g key={tick}>
            <line
              x1="44"
              y1={y(tick)}
              x2="444"
              y2={y(tick)}
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeDasharray="3 3"
            />
            <text x="38" y={y(tick) + 3.5} textAnchor="end" fontSize="9.5" fill="currentColor" opacity="0.65">
              {tick}%
            </text>
          </g>
        ))}

        {cities.map((c, idx) => {
          const groupX = 64 + idx * 96;
          const bars = [
            { val: c.transit, color: "#2563eb", dx: 0 },
            { val: c.active, color: "#15803d", dx: 24 },
            { val: c.car, color: "#b81d18", dx: 48 },
          ];
          return (
            <g key={c.name}>
              {bars.map((b) => {
                const top = y(b.val);
                const h = 182 - top;
                return (
                  <g key={b.dx}>
                    <rect x={groupX + b.dx} y={top} width="20" height={h} rx="4" fill={b.color} opacity="0.9" />
                    <text
                      x={groupX + b.dx + 10}
                      y={top - 4}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      fill="currentColor"
                      opacity="0.85"
                    >
                      {b.val}%
                    </text>
                  </g>
                );
              })}
              <text
                x={groupX + 34}
                y="200"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="currentColor"
                opacity="0.8"
              >
                {c.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

interface PieSlice {
  label: string;
  pct: number;
  color: string;
}

function buildPieSegments(cx: number, cy: number, r: number, slices: PieSlice[]) {
  let cumulative = 0;
  return slices.map((slice) => {
    const startAngle = (cumulative / 100) * Math.PI * 2 - Math.PI / 2;
    cumulative += slice.pct;
    const endAngle = (cumulative / 100) * Math.PI * 2 - Math.PI / 2;
    const midAngle = (startAngle + endAngle) / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = slice.pct > 50 ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
    const lx = cx + r * 0.64 * Math.cos(midAngle);
    const ly = cy + r * 0.64 * Math.sin(midAngle);
    return { ...slice, d, lx, ly };
  });
}

export function LibraryBudgetPieChart() {
  const palette = {
    print: "#b81d18",
    staff: "#2563eb",
    digital: "#15803d",
    programs: "#d97706",
    maintenance: "#64748b",
  };

  const slices2015: PieSlice[] = [
    { label: "Print Books", pct: 42, color: palette.print },
    { label: "Staff & Operations", pct: 30, color: palette.staff },
    { label: "Digital Databases", pct: 14, color: palette.digital },
    { label: "Community Programs", pct: 8, color: palette.programs },
    { label: "Facility Upkeep", pct: 6, color: palette.maintenance },
  ];

  const slices2025: PieSlice[] = [
    { label: "Print Books", pct: 12, color: palette.print },
    { label: "Staff & Operations", pct: 28, color: palette.staff },
    { label: "Digital Databases", pct: 36, color: palette.digital },
    { label: "Community Programs", pct: 18, color: palette.programs },
    { label: "Facility Upkeep", pct: 6, color: palette.maintenance },
  ];

  const leftPie = buildPieSegments(125, 96, 68, slices2015);
  const rightPie = buildPieSegments(355, 96, 68, slices2025);

  return (
    <div className="p-4 rounded-2xl apple-sub-box border border-[var(--line)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Pie Charts · Municipal Public Library Budget Allocation (2015 vs 2025)
        </span>
      </div>

      <svg
        viewBox="0 0 480 200"
        role="img"
        aria-label="Dua diagram lingkaran alokasi anggaran perpustakaan kota 2015 vs 2025: Print Books turun dari 42% ke 12%, Digital Databases melonjak dari 14% ke 36%, Community Programs naik dari 8% ke 18%, Staff stabil 30% ke 28%, Facility tetap 6%"
        className="w-full h-auto max-h-[230px]"
      >
        <text x="125" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor">
          2015 ($2.4M Total)
        </text>
        <text x="355" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor">
          2025 ($3.1M Total)
        </text>

        {leftPie.map((seg) => (
          <g key={`15-${seg.label}`}>
            <path d={seg.d} fill={seg.color} stroke="var(--surf, #ffffff)" strokeWidth="1.5" />
            {seg.pct >= 8 && (
              <text
                x={seg.lx}
                y={seg.ly + 3}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#ffffff"
              >
                {seg.pct}%
              </text>
            )}
          </g>
        ))}

        {rightPie.map((seg) => (
          <g key={`25-${seg.label}`}>
            <path d={seg.d} fill={seg.color} stroke="var(--surf, #ffffff)" strokeWidth="1.5" />
            {seg.pct >= 8 && (
              <text
                x={seg.lx}
                y={seg.ly + 3}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#ffffff"
              >
                {seg.pct}%
              </text>
            )}
          </g>
        ))}

        {[
          { label: "Print (42% -> 12%)", color: palette.print, x: 18 },
          { label: "Staff (30% -> 28%)", color: palette.staff, x: 118 },
          { label: "Digital (14% -> 36%)", color: palette.digital, x: 214 },
          { label: "Programs (8% -> 18%)", color: palette.programs, x: 318 },
          { label: "Upkeep (6%)", color: palette.maintenance, x: 422 },
        ].map((item) => (
          <g key={item.label} transform={`translate(${item.x}, 182)`}>
            <rect width="8" height="8" rx="2" fill={item.color} />
            <text x="11" y="7.5" fontSize="8.3" fontWeight="600" fill="currentColor" opacity="0.85">
              {item.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function StudentHousingTable() {
  const rows = [
    { city: "Melbourne", rent: "$980", food: "$410", transit: "$130", total: "$1,520" },
    { city: "Manchester", rent: "$760", food: "$340", transit: "$95", total: "$1,195" },
    { city: "Berlin", rent: "$690", food: "$320", transit: "$65", total: "$1,075" },
    { city: "Kuala Lumpur", rent: "$310", food: "$210", transit: "$40", total: "$560" },
  ];

  return (
    <div className="p-4 rounded-2xl apple-sub-box border border-[var(--line)] space-y-3">
      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)] block">
        Data Table · Average Monthly Postgraduate Living Costs (USD, 2025)
      </span>

      <svg
        viewBox="0 0 540 198"
        role="img"
        aria-label="Tabel biaya hidup bulanan mahasiswa pascasarjana 2025 dalam USD: Melbourne total 1520 (sewa 980, makan 410, transport 130), Manchester total 1195 (760, 340, 95), Berlin total 1075 (690, 320, 65), Kuala Lumpur total 560 (310, 210, 40)"
        className="w-full h-auto max-h-[225px]"
      >
        <rect
          x="6"
          y="8"
          width="528"
          height="182"
          rx="12"
          fill="currentColor"
          fillOpacity="0.03"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
        <rect x="6" y="8" width="528" height="36" rx="12" fill="currentColor" fillOpacity="0.1" />
        <rect x="6" y="32" width="528" height="12" fill="currentColor" fillOpacity="0.1" />

        <text x="22" y="30" fontSize="10.5" fontWeight="700" fill="currentColor">
          University City
        </text>
        <text x="208" y="30" textAnchor="end" fontSize="10.5" fontWeight="700" fill="currentColor">
          Shared Rent
        </text>
        <text x="308" y="30" textAnchor="end" fontSize="10.5" fontWeight="700" fill="currentColor">
          Food &amp; Groceries
        </text>
        <text x="412" y="30" textAnchor="end" fontSize="10.5" fontWeight="700" fill="currentColor">
          Local Transit
        </text>
        <text x="516" y="30" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#b81d18">
          Total / Month
        </text>

        {rows.map((r, idx) => {
          const rowY = 44 + idx * 36;
          return (
            <g key={r.city}>
              {idx % 2 === 1 && (
                <rect x="7" y={rowY} width="526" height="36" fill="currentColor" fillOpacity="0.04" />
              )}
              <line
                x1="7"
                y1={rowY}
                x2="533"
                y2={rowY}
                stroke="currentColor"
                strokeOpacity="0.12"
              />
              <text x="22" y={rowY + 22} fontSize="11" fontWeight="700" fill="currentColor">
                {r.city}
              </text>
              <text x="208" y={rowY + 22} textAnchor="end" fontSize="11" fill="currentColor" opacity="0.88">
                {r.rent}
              </text>
              <text x="308" y={rowY + 22} textAnchor="end" fontSize="11" fill="currentColor" opacity="0.88">
                {r.food}
              </text>
              <text x="412" y={rowY + 22} textAnchor="end" fontSize="11" fill="currentColor" opacity="0.88">
                {r.transit}
              </text>
              <text x="516" y={rowY + 22} textAnchor="end" fontSize="11.5" fontWeight="700" fill="#b81d18">
                {r.total}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SolarOutputMixedChart() {
  const data = [
    { month: "Jan", kwh: 22, temp: 16 },
    { month: "Mar", kwh: 34, temp: 22 },
    { month: "May", kwh: 46, temp: 30 },
    { month: "Jul", kwh: 54, temp: 38 },
    { month: "Sep", kwh: 40, temp: 29 },
    { month: "Nov", kwh: 26, temp: 19 },
  ];

  // Left axis (kWh): 0 -> 182, 60 -> 26 (2.6px per kWh)
  const yKwh = (v: number) => 182 - v * 2.6;
  // Right axis (C): 0 -> 182, 40 -> 26 (3.9px per C)
  const yTemp = (c: number) => 182 - c * 3.9;
  const xCenter = (idx: number) => 78 + idx * 58;

  const linePts = data.map((d, i) => `${xCenter(i)},${yTemp(d.temp).toFixed(1)}`).join(" ");

  return (
    <div className="p-4 rounded-2xl apple-sub-box border border-[var(--line)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Mixed Chart · Solar Microgrid Output (kWh/day) &amp; Peak Temp (°C)
        </span>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: "#2563eb" }} /> Solar Output (kWh)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)]">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#b81d18" }} /> Peak Temp (°C)
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 460 214"
        role="img"
        aria-label="Grafik kombinasi batang dan garis output listrik surya harian kWh dan suhu puncak derajat Celsius: Jan 22 kWh 16C, Mar 34 kWh 22C, May 46 kWh 30C, Jul puncak 54 kWh 38C, Sep 40 kWh 29C, Nov 26 kWh 19C"
        className="w-full h-auto max-h-[240px]"
      >
        {[0, 15, 30, 45, 60].map((tick) => (
          <g key={tick}>
            <line
              x1="46"
              y1={yKwh(tick)}
              x2="404"
              y2={yKwh(tick)}
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeDasharray="3 3"
            />
            <text x="40" y={yKwh(tick) + 3.5} textAnchor="end" fontSize="9.5" fill="#2563eb" fontWeight="600">
              {tick}
            </text>
          </g>
        ))}

        {[0, 10, 20, 30, 40].map((c) => (
          <text key={c} x="412" y={yTemp(c) + 3.5} textAnchor="start" fontSize="9.5" fill="#b81d18" fontWeight="600">
            {c}°C
          </text>
        ))}

        <text x="40" y="14" textAnchor="end" fontSize="8.5" fontWeight="700" fill="#2563eb">
          kWh
        </text>
        <text x="412" y="14" textAnchor="start" fontSize="8.5" fontWeight="700" fill="#b81d18">
          Temp
        </text>

        {data.map((d, idx) => {
          const cx = xCenter(idx);
          const top = yKwh(d.kwh);
          return (
            <g key={d.month}>
              <rect
                x={cx - 15}
                y={top}
                width="30"
                height={182 - top}
                rx="5"
                fill="#2563eb"
                opacity="0.72"
              />
              <text x={cx} y={top + 13} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">
                {d.kwh}
              </text>
              <text x={cx} y="200" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor" opacity="0.8">
                {d.month}
              </text>
            </g>
          );
        })}

        <polyline fill="none" stroke="#b81d18" strokeWidth="2.8" points={linePts} />
        {data.map((d, idx) => {
          const cx = xCenter(idx);
          const cy = yTemp(d.temp);
          return (
            <g key={`pt-${d.month}`}>
              <circle cx={cx} cy={cy} r="4" fill="#b81d18" stroke="#ffffff" strokeWidth="1.2" />
              <text x={cx} y={cy - 8} textAnchor="middle" fontSize="9" fontWeight="700" fill="#b81d18">
                {d.temp}°
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function HarborRedevelopmentMap() {
  return (
    <div className="p-4 rounded-2xl apple-sub-box border border-[var(--line)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Before / After Maps · Northport Waterfront Redevelopment (1995 vs 2025)
        </span>
        <span className="text-[10px] font-mono font-bold text-[var(--text-tertiary)]">N ↑</span>
      </div>

      <svg
        viewBox="0 0 600 235"
        role="img"
        aria-label="Peta perbandingan sebelum dan sesudah kawasan pantai Northport 1995 vs 2025: Gudang menjadi Tech Innovation Hub, Lahan Pertanian menjadi Apartemen dan Jalur Trem, Depot Batu Bara menjadi Museum Maritim dan Taman Publik, Pasar Ikan menjadi Promenade Pejalan Kaki, Dermaga Kargo menjadi Marina Penumpang dan Terminal Feri Surya"
        className="w-full h-auto max-h-[260px]"
      >
        {/* LEFT MAP: 1995 */}
        <g transform="translate(8, 8)">
          <rect
            width="284"
            height="218"
            rx="14"
            fill="currentColor"
            fillOpacity="0.03"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <text x="142" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
            Northport Harbor (1995)
          </text>

          <path d="M 10 162 Q 142 150 274 162 L 274 208 L 10 208 Z" fill="#2563eb" fillOpacity="0.16" />
          <text x="142" y="198" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2563eb">
            NORTHPORT BAY
          </text>

          <line x1="12" y1="100" x2="272" y2="100" stroke="currentColor" strokeOpacity="0.45" strokeWidth="5" />
          <text x="142" y="95" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" opacity="0.7">
            Coastal Road
          </text>

          <rect x="18" y="32" width="112" height="54" rx="8" fill="#64748b" fillOpacity="0.22" stroke="#64748b" />
          <text x="74" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">
            Industrial
          </text>
          <text x="74" y="69" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.8">
            Warehouses
          </text>

          <rect x="150" y="32" width="116" height="54" rx="8" fill="#15803d" fillOpacity="0.18" stroke="#15803d" />
          <text x="208" y="62" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">
            Open Farmland
          </text>

          <rect x="18" y="110" width="110" height="42" rx="8" fill="#b81d18" fillOpacity="0.16" stroke="#b81d18" />
          <text x="73" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">
            Coal Storage Depot
          </text>

          <rect x="152" y="110" width="112" height="42" rx="8" fill="#d97706" fillOpacity="0.18" stroke="#d97706" />
          <text x="208" y="135" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">
            Fish Market &amp; Pier
          </text>

          <rect x="52" y="164" width="84" height="18" rx="4" fill="#64748b" fillOpacity="0.5" />
          <text x="94" y="176" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#ffffff">
            Cargo Docks
          </text>
        </g>

        {/* RIGHT MAP: 2025 */}
        <g transform="translate(308, 8)">
          <rect
            width="284"
            height="218"
            rx="14"
            fill="currentColor"
            fillOpacity="0.03"
            stroke="#b81d18"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <text x="142" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b81d18">
            Northport Waterfront (2025)
          </text>

          <path d="M 10 162 Q 142 150 274 162 L 274 208 L 10 208 Z" fill="#2563eb" fillOpacity="0.16" />
          <text x="142" y="198" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2563eb">
            PASSENGER MARINA
          </text>

          <line
            x1="12"
            y1="100"
            x2="272"
            y2="100"
            stroke="#b81d18"
            strokeWidth="3.5"
            strokeDasharray="6 3"
          />
          <text x="142" y="94" textAnchor="middle" fontSize="8" fontWeight="700" fill="#b81d18">
            Electric Tram Corridor
          </text>

          <rect x="18" y="32" width="112" height="54" rx="8" fill="#2563eb" fillOpacity="0.18" stroke="#2563eb" />
          <text x="74" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">
            Tech Innovation
          </text>
          <text x="74" y="69" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.8">
            Hub
          </text>

          <rect x="150" y="32" width="116" height="54" rx="8" fill="#d97706" fillOpacity="0.2" stroke="#d97706" />
          <text x="208" y="56" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">
            Coastal Apartments
          </text>
          <text x="208" y="69" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.8">
            &amp; Tram Station
          </text>

          <rect x="18" y="110" width="110" height="42" rx="8" fill="#15803d" fillOpacity="0.2" stroke="#15803d" />
          <text x="73" y="129" textAnchor="middle" fontSize="9" fontWeight="700" fill="currentColor">
            Maritime Museum
          </text>
          <text x="73" y="142" textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.82">
            &amp; Public Park
          </text>

          <rect x="152" y="110" width="112" height="42" rx="8" fill="#2563eb" fillOpacity="0.14" stroke="#2563eb" />
          <text x="208" y="129" textAnchor="middle" fontSize="9" fontWeight="700" fill="currentColor">
            Waterfront
          </text>
          <text x="208" y="142" textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.82">
            Promenade
          </text>

          <rect x="154" y="164" width="106" height="18" rx="4" fill="#15803d" fillOpacity="0.85" />
          <text x="207" y="176" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#ffffff">
            Solar Ferry Terminal
          </text>
        </g>
      </svg>
    </div>
  );
}

export function WritingTask1Visual({ promptId }: { promptId: string }) {
  switch (promptId) {
    case "wp-ielts-task1-1":
      return <RenewableEnergyLineGraph />;
    case "wp-ielts-task1-2":
      return <DesalinationProcessFlowchart />;
    case "wp-ielts-task1-3":
      return <UrbanCommuteBarChart />;
    case "wp-ielts-task1-4":
      return <LibraryBudgetPieChart />;
    case "wp-ielts-task1-5":
      return <StudentHousingTable />;
    case "wp-ielts-task1-6":
      return <SolarOutputMixedChart />;
    case "wp-ielts-task1-7":
      return <HarborRedevelopmentMap />;
    default:
      return null;
  }
}
