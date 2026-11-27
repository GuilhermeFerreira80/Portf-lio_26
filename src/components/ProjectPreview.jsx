/**
 * Animated SVG micro-scenes for each project card, grounded in the real
 * architectures from Guilherme's GitHub repositories.
 * Uses a restrained 4-color semantic palette (--pv-blue, --pv-green, --pv-amber, --pv-red)
 * that adapts cleanly to both Dark and Light themes.
 */

function HomelabPreview() {
  return (
    <svg viewBox="0 0 360 124" className="preview-svg" aria-hidden="true">
      {/* Zero-trust ingress + mesh paths */}
      <line x1="60" y1="50" x2="114" y2="50" className="pv-line pv-dash pv-stroke-blue" />
      <line x1="168" y1="50" x2="216" y2="24" className="pv-line pv-dash pv-stroke-green" />
      <line x1="168" y1="50" x2="216" y2="54" className="pv-line pv-dash pv-stroke-blue" />
      <line x1="168" y1="50" x2="216" y2="84" className="pv-line pv-dash pv-stroke-green" />
      <line x1="37" y1="70" x2="37" y2="104" className="pv-line pv-dash" />
      <line x1="37" y1="104" x2="216" y2="104" className="pv-line pv-dash pv-stroke-amber" />

      {/* Travelling packets */}
      <circle r="2.6" className="pv-fill-blue">
        <animateMotion dur="2.4s" repeatCount="indefinite" path="M60,50 L140,50 L216,24" />
      </circle>
      <circle r="2.6" className="pv-fill-green">
        <animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite" path="M60,50 L140,50 L216,84" />
      </circle>
      <circle r="2.2" className="pv-fill-amber">
        <animateMotion dur="3.2s" repeatCount="indefinite" path="M37,70 L37,104 L216,104" />
      </circle>

      {/* Cloudflare Tunnel */}
      <rect x="12" y="32" width="50" height="38" rx="6" className="pv-box pv-stroke-blue" />
      <text x="37" y="48" textAnchor="middle" className="pv-label pv-fill-blue">CF</text>
      <text x="37" y="60" textAnchor="middle" className="pv-sub">TUNNEL</text>

      {/* Nginx Proxy Manager */}
      <rect x="114" y="30" width="56" height="40" rx="6" className="pv-box pv-box-strong" />
      <text x="142" y="47" textAnchor="middle" className="pv-label">NPM</text>
      <text x="142" y="59" textAnchor="middle" className="pv-sub pv-fill-green">SSL/TLS</text>

      {/* Docker + Portainer containers */}
      <rect x="216" y="12" width="132" height="22" rx="5" className="pv-box" />
      <circle cx="227" cy="23" r="2.6" className="pv-pulse pv-fill-green" />
      <text x="236" y="26" className="pv-sub">NEXTCLOUD + MARIADB</text>

      <rect x="216" y="42" width="132" height="22" rx="5" className="pv-box" />
      <circle cx="227" cy="53" r="2.6" className="pv-pulse pv-delay-1 pv-fill-blue" />
      <text x="236" y="56" className="pv-sub">DOCKER MAILSERVER</text>

      <rect x="216" y="72" width="132" height="22" rx="5" className="pv-box" />
      <path d="M224 83 L232 83 L236 77 L240 89 L244 81 L248 83 L258 83" className="pv-ekg pv-stroke-green" />
      <text x="264" y="86" className="pv-sub">NETDATA TELEMETRY</text>

      {/* Tailscale mesh */}
      <rect x="216" y="98" width="132" height="16" rx="4" className="pv-box pv-stroke-amber" />
      <text x="282" y="109" textAnchor="middle" className="pv-sub pv-fill-amber">TAILSCALE MESH VPN</text>
    </svg>
  )
}

function IdsPreview() {
  return (
    <svg viewBox="0 0 360 124" className="preview-svg" aria-hidden="true">
      {/* WAN -> DMZ Hub -> Passive Out-of-Band Tap -> Suricata */}
      <line x1="48" y1="62" x2="108" y2="62" className="pv-line pv-dash pv-stroke-blue" />
      <line x1="108" y1="62" x2="178" y2="62" className="pv-line" />
      <line x1="108" y1="62" x2="108" y2="96" className="pv-line pv-dash pv-stroke-amber" />

      {/* Normal baseline packet vs malicious probe */}
      <circle r="2.6" className="pv-fill-blue">
        <animateMotion dur="2.4s" repeatCount="indefinite" path="M48,62 L178,62" />
      </circle>
      <circle r="3" className="pv-fill-red">
        <animateMotion dur="2.6s" begin="0.9s" repeatCount="indefinite" path="M48,62 L108,62 L108,96" />
      </circle>

      {/* WAN / Kali */}
      <rect x="12" y="44" width="38" height="36" rx="6" className="pv-box pv-stroke-red" />
      <text x="31" y="59" textAnchor="middle" className="pv-label pv-fill-red">WAN</text>
      <text x="31" y="71" textAnchor="middle" className="pv-sub">PROBE</text>

      {/* DMZ Hub */}
      <circle cx="108" cy="62" r="16" className="pv-node" />
      <text x="108" y="60" textAnchor="middle" className="pv-sub">DMZ</text>
      <text x="108" y="69" textAnchor="middle" className="pv-sub">HUB</text>

      {/* Suricata Sensor (Passive) */}
      <rect x="64" y="88" width="88" height="26" rx="5" className="pv-box pv-stroke-amber" />
      <circle cx="75" cy="101" r="2.6" className="pv-pulse pv-fill-amber" />
      <text x="114" y="104" textAnchor="middle" className="pv-sub pv-fill-amber">SURICATA IDS</text>

      {/* Security Onion Alert Stream */}
      <rect x="176" y="14" width="172" height="98" rx="7" className="pv-box" />
      <circle cx="187" cy="27" r="2.5" className="pv-pulse pv-fill-red" />
      <text x="196" y="30" className="pv-sub">SECURITY ONION // GNS3</text>
      <line x1="184" y1="36" x2="340" y2="36" className="pv-line" />

      <text x="186" y="50" className="pv-sub pv-fill-red">[ALERT] NMAP SYN SCAN</text>
      <rect x="186" y="54" width="144" height="4" rx="2" className="pv-bar pv-fill-red" />

      <text x="186" y="70" className="pv-sub pv-fill-amber">[ALERT] HYDRA SSH BRUTE</text>
      <rect x="186" y="74" width="122" height="4" rx="2" className="pv-bar pv-bar-2 pv-fill-amber" />

      <text x="186" y="90" className="pv-sub pv-fill-blue">[PASS]  ICMP BASELINE</text>
      <rect x="186" y="94" width="96" height="4" rx="2" className="pv-bar pv-bar-3 pv-fill-blue" />
    </svg>
  )
}

function RoutingPreview() {
  return (
    <svg viewBox="0 0 360 124" className="preview-svg" aria-hidden="true">
      {/* Multi-area OSPF + EIGRP + OSPFv3 + Failover links */}
      <line x1="68" y1="62" x2="152" y2="26" className="pv-line pv-stroke-blue" />
      <line x1="68" y1="62" x2="152" y2="62" className="pv-line pv-stroke-blue" />
      <line x1="68" y1="62" x2="152" y2="98" className="pv-line pv-dash pv-stroke-amber" />
      <line x1="152" y1="26" x2="238" y2="38" className="pv-line pv-stroke-blue" />
      <line x1="152" y1="62" x2="238" y2="38" className="pv-line" />
      <line x1="152" y1="98" x2="238" y2="86" className="pv-line pv-dash pv-stroke-amber" />
      <line x1="238" y1="38" x2="312" y2="38" className="pv-line pv-stroke-green" />
      <line x1="238" y1="86" x2="312" y2="86" className="pv-line pv-dash pv-stroke-amber" />

      {/* Travelling packets */}
      <circle r="2.8" className="pv-fill-blue">
        <animateMotion dur="2.5s" repeatCount="indefinite" path="M68,62 L152,26 L238,38 L312,38" />
      </circle>
      <circle r="2.5" className="pv-fill-amber">
        <animateMotion dur="3.3s" begin="1s" repeatCount="indefinite" path="M68,62 L152,98 L238,86 L312,86" />
      </circle>

      {/* Nodes */}
      <circle cx="68" cy="62" r="18" className="pv-node pv-box-strong" />
      <text x="68" y="60" textAnchor="middle" className="pv-sub">EAC</text>
      <text x="68" y="69" textAnchor="middle" className="pv-sub pv-fill-blue">AREA 0</text>

      <circle cx="152" cy="26" r="14" className="pv-node pv-stroke-blue" />
      <text x="152" y="29" textAnchor="middle" className="pv-sub">OSPFv3</text>

      <circle cx="152" cy="62" r="14" className="pv-node" />
      <text x="152" y="65" textAnchor="middle" className="pv-sub">EIGRP</text>

      <circle cx="152" cy="98" r="14" className="pv-node pv-stroke-amber" />
      <text x="152" y="101" textAnchor="middle" className="pv-sub">PBR</text>

      <rect x="218" y="24" width="42" height="28" rx="5" className="pv-box pv-stroke-green" />
      <text x="239" y="37" textAnchor="middle" className="pv-sub">NAT</text>
      <text x="239" y="47" textAnchor="middle" className="pv-sub pv-fill-green">1G ISP</text>

      <rect x="218" y="72" width="42" height="28" rx="5" className="pv-box pv-stroke-amber" />
      <text x="239" y="85" textAnchor="middle" className="pv-sub">AD=10</text>
      <text x="239" y="95" textAnchor="middle" className="pv-sub pv-fill-amber">BACKUP</text>

      <rect x="292" y="26" width="54" height="24" rx="5" className="pv-box pv-stroke-green" />
      <text x="319" y="41" textAnchor="middle" className="pv-sub pv-fill-green">ISP-1</text>

      <rect x="292" y="74" width="54" height="24" rx="5" className="pv-box pv-stroke-amber" />
      <text x="319" y="89" textAnchor="middle" className="pv-sub pv-fill-amber">ISP-2</text>
    </svg>
  )
}

function CablingPreview() {
  return (
    <svg viewBox="0 0 360 124" className="preview-svg" aria-hidden="true">
      {/* OS2 Single-mode Fiber Ring */}
      <rect x="52" y="22" width="168" height="78" rx="18" className="pv-line pv-dash pv-stroke-blue" />
      <circle r="3" className="pv-fill-blue">
        <animateMotion dur="3.8s" repeatCount="indefinite" path="M70,22 L202,22 Q220,22 220,40 L220,82 Q220,100 202,100 L70,100 Q52,100 52,82 L52,40 Q52,22 70,22" />
      </circle>

      {/* 40G Interconnect MDF <-> ESOC */}
      <line x1="76" y1="22" x2="196" y2="22" className="pv-line pv-stroke-green" />
      <text x="136" y="16" textAnchor="middle" className="pv-sub pv-fill-green">40G SYNC · OS2</text>

      <rect x="28" y="12" width="54" height="22" rx="4" className="pv-box pv-box-strong" />
      <text x="55" y="26" textAnchor="middle" className="pv-sub">MDF CMD</text>

      <rect x="192" y="12" width="54" height="22" rx="4" className="pv-box pv-stroke-green" />
      <text x="219" y="26" textAnchor="middle" className="pv-sub">ESOC DR</text>

      <rect x="28" y="88" width="54" height="22" rx="4" className="pv-box" />
      <text x="55" y="102" textAnchor="middle" className="pv-sub">IDF CAT6A</text>

      <rect x="192" y="88" width="54" height="22" rx="4" className="pv-box pv-stroke-amber" />
      <text x="219" y="102" textAnchor="middle" className="pv-sub pv-fill-amber">SOC AIRGAP</text>

      {/* Wi-Fi 7 MLO AP */}
      <line x1="220" y1="60" x2="296" y2="60" className="pv-line pv-stroke-blue" />
      <circle cx="308" cy="60" r="4" className="pv-fill-blue" />
      <circle cx="308" cy="60" r="13" className="pv-ring pv-stroke-blue" />
      <circle cx="308" cy="60" r="24" className="pv-ring pv-ring-outer pv-stroke-blue" />
      <text x="308" y="102" textAnchor="middle" className="pv-sub">WI-FI 7 MLO</text>
    </svg>
  )
}

function CloudPreview() {
  return (
    <svg viewBox="0 0 360 124" className="preview-svg" aria-hidden="true">
      <line x1="54" y1="54" x2="306" y2="54" className="pv-line pv-dash pv-stroke-blue" />
      <circle r="3" className="pv-fill-amber">
        <animateMotion dur="2.6s" repeatCount="indefinite" path="M44,54 L316,54" />
      </circle>

      {[
        { x: 20, label: 'GIT', sub: 'PUSH', color: '' },
        { x: 102, label: 'ACTIONS', sub: 'BUILD', color: 'pv-stroke-blue' },
        { x: 184, label: 'AWS S3', sub: 'SYNC', color: 'pv-stroke-amber' },
        { x: 266, label: 'CDN', sub: 'PURGE /*', color: 'pv-stroke-green' },
      ].map((step, i) => (
        <g key={step.label}>
          <rect x={step.x} y="32" width="72" height="44" rx="7" className={`pv-box ${step.color}`} />
          <circle cx={step.x + 10} cy="42" r="2.2" className={`pv-pulse pv-delay-${i} ${i === 2 ? 'pv-fill-amber' : i === 3 ? 'pv-fill-green' : 'pv-fill-blue'}`} />
          <text x={step.x + 38} y="51" textAnchor="middle" className="pv-label">{step.label}</text>
          <text x={step.x + 38} y="64" textAnchor="middle" className="pv-sub">{step.sub}</text>
        </g>
      ))}

      <rect x="84" y="90" width="192" height="18" rx="4" className="pv-box pv-stroke-green" />
      <text x="180" y="102" textAnchor="middle" className="pv-sub pv-fill-green">HTTPS // WWW.GUIFERREIRA.XYZ</text>
    </svg>
  )
}

function TaxiPreview() {
  return (
    <svg viewBox="0 0 360 124" className="preview-svg" aria-hidden="true">
      {/* Street grid */}
      <line x1="24" y1="30" x2="210" y2="30" className="pv-line" />
      <line x1="24" y1="60" x2="210" y2="60" className="pv-line" />
      <line x1="24" y1="90" x2="210" y2="90" className="pv-line" />
      <line x1="58" y1="14" x2="58" y2="108" className="pv-line" />
      <line x1="118" y1="14" x2="118" y2="108" className="pv-line" />
      <line x1="178" y1="14" x2="178" y2="108" className="pv-line" />

      {/* Moving vehicles (veiculo.c) */}
      <rect x="-5" y="-5" width="10" height="10" rx="2.5" className="pv-fill-amber">
        <animateMotion dur="4s" repeatCount="indefinite" path="M58,30 L178,30 L178,90 L58,90 Z" />
      </rect>
      <rect x="-5" y="-5" width="10" height="10" rx="2.5" className="pv-fill-green">
        <animateMotion dur="3.4s" begin="1s" repeatCount="indefinite" path="M118,90 L118,30 L24,30 L24,60 L210,60" />
      </rect>

      {/* IPC pipe link */}
      <line x1="210" y1="60" x2="234" y2="60" className="pv-line pv-dash pv-stroke-blue" />

      {/* Controller (controlador.c) */}
      <rect x="234" y="18" width="114" height="86" rx="7" className="pv-box pv-stroke-blue" />
      <circle cx="247" cy="32" r="2.6" className="pv-pulse pv-fill-green" />
      <text x="296" y="35" textAnchor="middle" className="pv-label">CONTROLADOR</text>
      <line x1="244" y1="43" x2="338" y2="43" className="pv-line" />
      <text x="291" y="57" textAnchor="middle" className="pv-sub pv-fill-blue">FIFO // O_NONBLOCK</text>
      <text x="291" y="72" textAnchor="middle" className="pv-sub">select() · pthread</text>
      <text x="291" y="87" textAnchor="middle" className="pv-sub pv-fill-amber">SIGUSR1 · fork()</text>
    </svg>
  )
}

function SignsPreview() {
  return (
    <svg viewBox="0 0 360 124" className="preview-svg" aria-hidden="true">
      {/* Highway gantry (placar.exe) */}
      <line x1="56" y1="78" x2="56" y2="92" className="pv-line" />
      <line x1="304" y1="78" x2="304" y2="92" className="pv-line" />
      <rect x="34" y="14" width="292" height="64" rx="8" className="pv-box pv-box-strong" />
      <rect x="44" y="23" width="272" height="46" rx="5" className="pv-box pv-stroke-amber" />

      <circle cx="62" cy="46" r="4" className="pv-pulse pv-fill-amber" />
      <text x="186" y="44" textAnchor="middle" className="pv-led pv-fill-amber">A1 KM 42 // CAUTION</text>
      <text x="186" y="59" textAnchor="middle" className="pv-sub">PLACAR.EXE · GDI DOUBLE-BUFFER</text>

      {/* Win32 IPC pipeline */}
      <rect x="34" y="90" width="90" height="22" rx="5" className="pv-box pv-stroke-blue" />
      <text x="79" y="104" textAnchor="middle" className="pv-sub pv-fill-blue">CENTRAL.EXE</text>

      <line x1="124" y1="101" x2="236" y2="101" className="pv-line pv-dash pv-stroke-blue" />
      <text x="180" y="96" textAnchor="middle" className="pv-sub">SHM_ALERTA · MUTEX</text>

      <rect x="236" y="90" width="90" height="22" rx="5" className="pv-box pv-stroke-green" />
      <text x="281" y="104" textAnchor="middle" className="pv-sub pv-fill-green">MONITOR.EXE</text>
    </svg>
  )
}

function DhcpPreview() {
  return (
    <svg viewBox="0 0 360 124" className="preview-svg" aria-hidden="true">
      <rect x="18" y="14" width="324" height="96" rx="7" className="pv-box" />
      <text x="32" y="30" className="pv-sub pv-fill-blue">ORACLE SQL // SUBREDE 192.168.10.0/24</text>
      <line x1="32" y1="36" x2="328" y2="36" className="pv-line" />

      {[
        { y: 52, ip: '192.168.10.11', state: 'LEASED', bar: 'pv-fill-green', delay: '' },
        { y: 70, ip: '192.168.10.12', state: 'RENEW', bar: 'pv-fill-amber', delay: 'pv-bar-2' },
        { y: 88, ip: '192.168.10.13', state: 'RESERVED', bar: 'pv-fill-blue', delay: 'pv-bar-3' },
      ].map((row) => (
        <g key={row.ip}>
          <text x="32" y={row.y} className="pv-sub">{row.ip}</text>
          <rect x="130" y={row.y - 6} width="120" height="5" rx="2.5" className={`pv-bar ${row.delay} ${row.bar}`} />
          <text x="328" y={row.y} textAnchor="end" className={`pv-sub ${row.bar}`}>{row.state}</text>
        </g>
      ))}
      <text x="32" y="103" className="pv-sub">TABLES: POOL_IP · DISPOSITIVOS · LEASE · LOG_EVENTO</text>
    </svg>
  )
}

function GardenPreview() {
  const cells = []
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      cells.push({ r, c, idx: (r * 6 + c) % 4 })
    }
  }
  return (
    <svg viewBox="0 0 360 124" className="preview-svg" aria-hidden="true">
      {cells.map(({ r, c, idx }) => (
        <rect
          key={`${r}-${c}`}
          x={28 + c * 30}
          y={20 + r * 28}
          width="24"
          height="22"
          rx="4"
          className={`pv-cell pv-cell-${idx}`}
        />
      ))}
      <rect x="228" y="20" width="110" height="82" rx="7" className="pv-box pv-stroke-green" />
      <text x="283" y="45" textAnchor="middle" className="pv-label pv-fill-green">C++14</text>
      <text x="283" y="61" textAnchor="middle" className="pv-sub">2D GRID TICK</text>
      <text x="283" y="75" textAnchor="middle" className="pv-sub pv-fill-blue">COMMAND +</text>
      <text x="283" y="88" textAnchor="middle" className="pv-sub pv-fill-amber">SNAPSHOTS</text>
    </svg>
  )
}

const PREVIEW_MAP = {
  homelab: HomelabPreview,
  ids: IdsPreview,
  routing: RoutingPreview,
  cabling: CablingPreview,
  cloud: CloudPreview,
  taxi: TaxiPreview,
  signs: SignsPreview,
  dhcp: DhcpPreview,
  garden: GardenPreview,
}

export default function ProjectPreview({ type }) {
  const Scene = PREVIEW_MAP[type]
  if (!Scene) return null
  return (
    <div className="project-preview">
      <Scene />
    </div>
  )
}
