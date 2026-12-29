export const scenes = {
  concert: (
    <>
      <defs>
        <linearGradient id="stage-light" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffd2ae" />
          <stop offset="1" stopColor="#ff76ae" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M64 0H90L365 340H170ZM306 0H340L218 350H10Z"
        fill="url(#stage-light)"
        opacity=".65"
      />
      <g
        transform="translate(287 96) rotate(33)"
        fill="none"
        stroke="#ffe9cc"
        strokeWidth="7"
      >
        <circle cy="-24" r="30" />
        <path
          d="M-29 -31H29M-14 3L-8 72H8L14 3M0 72V82C0 119 70 83 70 138"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g stroke="#ff91b5" strokeWidth="6" strokeLinecap="round">
        {[
          8, 16, 28, 14, 36, 52, 23, 12, 19, 6, 14, 32, 18, 44, 69, 48, 24, 38,
          14, 7, 23, 34, 19, 9, 14, 29, 48, 66, 37, 19, 40, 11, 8, 26, 12, 6,
        ].map((h, i) => (
          <path key={i} d={`M${8 + i * 11} ${626 - h}v${2 * h}`} />
        ))}
      </g>
    </>
  ),
  calendar: (
    <>
      <rect
        x="240"
        y="30"
        width="130"
        height="120"
        fill="none"
        rx="16"
        stroke="#fff"
        strokeWidth="8"
      />
      <path
        d="M240 66h130M272 18v26M338 18v26"
        fill="none"
        stroke="#fff"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="262" y="84" width="20" height="20" fill="#fff" rx="4" />
      <rect x="262" y="114" width="20" height="20" fill="#fff" rx="4" />
      <rect x="296" y="84" width="20" height="20" fill="#ffd60a" rx="4" />
      <rect x="296" y="114" width="20" height="20" fill="#fff" rx="4" />
      <rect x="330" y="84" width="20" height="20" fill="#fff" rx="4" />
      <rect x="330" y="114" width="20" height="20" fill="#ff5a4f" rx="4" />
      <path
        d="M60 590a50 50 0 0 1 88-28M160 610a50 50 0 0 1-88 28"
        fill="none"
        stroke="#fff"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M150 528v36h-36M70 672v-36h36"
        fill="none"
        stroke="#fff"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="300" cy="600" r="36" fill="#fff" />
      <path
        d="M300 564v22l20 14-8 24h-24l-8-24 20-14"
        fill="none"
        stroke="#0e4a6b"
        strokeWidth="5"
      />
    </>
  ),
  grotrack: (
    <>
      <rect x="80" y="560" width="11" height="100" fill="#fff" />
      <rect x="94" y="560" width="5" height="100" fill="#fff" />
      <rect x="102" y="560" width="5" height="100" fill="#fff" />
      <rect x="124" y="560" width="11" height="100" fill="#fff" />
      <rect x="132" y="560" width="5" height="100" fill="#fff" />
      <rect x="150" y="560" width="5" height="100" fill="#fff" />
      <rect x="172" y="560" width="11" height="100" fill="#fff" />
      <rect x="180" y="560" width="5" height="100" fill="#fff" />
      <rect x="198" y="560" width="5" height="100" fill="#fff" />
      <rect x="210" y="560" width="11" height="100" fill="#fff" />
      <rect x="232" y="560" width="5" height="100" fill="#fff" />
      <rect x="240" y="560" width="5" height="100" fill="#fff" />
      <rect x="264" y="560" width="11" height="100" fill="#fff" />
      <rect x="284" y="560" width="5" height="100" fill="#fff" />
      <rect x="292" y="560" width="5" height="100" fill="#fff" />
      <rect x="314" y="560" width="11" height="100" fill="#fff" />
      <path d="M50 610H350" fill="none" stroke="#ff453a" strokeWidth="5" />
      <circle cx="312" cy="120" r="46" fill="#ff453a" />
      <circle cx="348" cy="120" r="46" fill="#ff453a" />
      <path
        d="M330 80q0-26 24-36"
        fill="none"
        stroke="#30d158"
        strokeWidth="9"
      />
    </>
  ),
  walkjog: (
    <>
      <path
        d="M-10 610C70 520 130 660 215 585S320 540 345 575"
        fill="none"
        stroke="#fff"
        strokeWidth="7"
        strokeDasharray="2 18"
        strokeLinecap="round"
      />
      <circle cx="30" cy="586" r="13" fill="#fff" />
      <path d="M345 578c-30-34-26-62 0-62s30 28 0 62z" fill="#ff9f0a" />
      <circle cx="345" cy="540" r="9" fill="#0c5c42" />
      <circle cx="322" cy="52" r="14" fill="#fff" />
      <path
        d="M316 72l-14 38 24 18-8 34M302 110l-22 24-26-4M313 80l-30 8-8 22M314 84l20 20 24-4"
        fill="none"
        stroke="#fff"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M214 90h42M196 112h54M222 134h34"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  toolbox: (
    <>
      <g transform="rotate(40 318 80)">
        <rect x="309" y="70" width="18" height="106" fill="#e0a458" rx="8" />
        <rect x="278" y="44" width="80" height="34" fill="#dfe3e8" rx="7" />
      </g>
      <g transform="rotate(45 95 590)">
        <rect x="83" y="560" width="24" height="116" fill="#dfe3e8" rx="12" />
        <path
          d="M95 505a36 36 0 0 0-14 69h28a36 36 0 0 0-14-69v30z"
          fill="#dfe3e8"
        />
        <rect x="84" y="497" width="22" height="36" fill="#7a3b0c" />
        <circle cx="95" cy="658" r="5" fill="#7a3b0c" />
      </g>
      <path
        d="M180 590h150v34l-12-12-13 14-12-14-13 14-12-14-13 14-12-14-13 14-12-14-13 14-12-14-14 12z"
        fill="#dfe3e8"
      />
      <path d="M326 576h44q14 0 14 14v30q0 14-14 14h-44z" fill="#e0a458" />
      <rect x="342" y="592" width="26" height="26" fill="#7a3b0c" rx="10" />
    </>
  ),
  pong: (
    <>
      <path
        d="M0 42H400M0 662H400"
        fill="none"
        stroke="#4f6bff"
        strokeWidth="10"
      />
      <path
        d="M200 60V112M200 560V646"
        fill="none"
        stroke="#fff"
        strokeWidth="6"
        strokeDasharray="18 16"
      />
      <rect x="30" y="56" width="18" height="82" fill="#fff" rx="9" />
      <rect x="352" y="536" width="18" height="96" fill="#fff" rx="9" />
      <circle cx="222" cy="622" r="7" fill="#ff5a4f" />
      <circle cx="244" cy="608" r="10" fill="#ff5a4f" />
      <circle cx="272" cy="590" r="15" fill="#ff3b30" />
      <circle cx="302" cy="100" r="32" fill="#fff" />
      <path
        d="M302 80l18 8q-2 23-18 34-16-11-18-34z"
        fill="none"
        stroke="#12206b"
        strokeWidth="7"
      />
    </>
  ),
  galaxy: (
    <>
      <circle cx="0" cy="0" r="2.6" fill="#fff" />
      <circle cx="97" cy="211" r="1.5" fill="#fff" />
      <circle cx="194" cy="422" r="1.5" fill="#fff" />
      <circle cx="291" cy="633" r="1.5" fill="#fff" />
      <circle cx="388" cy="144" r="2.6" fill="#fff" />
      <circle cx="85" cy="355" r="1.5" fill="#fff" />
      <circle cx="182" cy="566" r="1.5" fill="#fff" />
      <circle cx="279" cy="77" r="1.5" fill="#fff" />
      <circle cx="376" cy="288" r="2.6" fill="#fff" />
      <circle cx="73" cy="499" r="1.5" fill="#fff" />
      <circle cx="170" cy="10" r="1.5" fill="#fff" />
      <circle cx="267" cy="221" r="1.5" fill="#fff" />
      <circle cx="364" cy="432" r="2.6" fill="#fff" />
      <circle cx="61" cy="643" r="1.5" fill="#fff" />
      <circle cx="158" cy="154" r="1.5" fill="#fff" />
      <circle cx="255" cy="365" r="1.5" fill="#fff" />
      <circle cx="352" cy="576" r="2.6" fill="#fff" />
      <circle cx="49" cy="87" r="1.5" fill="#fff" />
      <circle cx="146" cy="298" r="1.5" fill="#fff" />
      <circle cx="243" cy="509" r="1.5" fill="#fff" />
      <circle cx="340" cy="20" r="2.6" fill="#fff" />
      <circle cx="37" cy="231" r="1.5" fill="#fff" />
      <circle cx="134" cy="442" r="1.5" fill="#fff" />
      <circle cx="231" cy="653" r="1.5" fill="#fff" />
      <circle cx="320" cy="90" r="40" fill="#b59a7a" />
      <circle cx="308" cy="82" r="10" fill="#7d6650" />
      <circle cx="334" cy="102" r="7.199999999999999" fill="#7d6650" />
      <circle cx="70" cy="570" r="30" fill="#b59a7a" />
      <circle cx="61" cy="564" r="7.5" fill="#7d6650" />
      <circle cx="80.5" cy="579" r="5.3999999999999995" fill="#7d6650" />
      <path
        d="M300 540l16 52 26 26v14l-30-8h-24l-30 8v-14l26-26z"
        fill="#c9ced6"
      />
      <path d="M290 634h20l-10 50z" fill="#ff9f0a" />
      <path
        d="M300 512v-26"
        fill="none"
        stroke="#f5f56b"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  snake: (
    <>
      <path d="M0 0l4-12 3 12" fill="none" stroke="#9be15d" strokeWidth="2" />
      <path
        d="M83 149l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M166 298l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M249 447l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M332 596l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path d="M15 45l4-12 3 12" fill="none" stroke="#9be15d" strokeWidth="2" />
      <path
        d="M98 194l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M181 343l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M264 492l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M347 641l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path d="M30 90l4-12 3 12" fill="none" stroke="#9be15d" strokeWidth="2" />
      <path
        d="M113 239l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M196 388l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M279 537l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M362 686l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M45 135l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M128 284l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M211 433l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M294 582l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M377 31l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M60 180l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M143 329l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M226 478l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M309 627l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M392 76l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M75 225l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M158 374l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M241 523l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path
        d="M324 672l4-12 3 12"
        fill="none"
        stroke="#9be15d"
        strokeWidth="2"
      />
      <path d="M7 121l4-12 3 12" fill="none" stroke="#9be15d" strokeWidth="2" />
      <path
        d="M-20 590H150V640H300"
        fill="none"
        stroke="#2fbf4a"
        strokeWidth="30"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="300" cy="630" r="6" fill="#fff" />
      <circle cx="300" cy="650" r="6" fill="#fff" />
      <circle cx="302" cy="630" r="3" fill="#000" />
      <circle cx="302" cy="650" r="3" fill="#000" />
      <circle cx="320" cy="110" r="28" fill="#e02424" />
      <path
        d="M320 84q2-14 14-18"
        fill="none"
        stroke="#7a4a1f"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  tetris: (
    <>
      <rect x="0" y="0" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="0" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="34" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="34" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="68" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="68" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="102" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="102" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="136" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="136" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="170" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="170" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="204" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="204" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="238" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="238" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="272" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="272" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="306" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="306" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="340" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="340" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="374" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="374" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="408" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="408" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="442" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="442" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="476" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="476" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="510" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="510" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="544" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="544" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="578" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="578" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="612" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="612" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="646" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="646" width="24" height="31" fill="#5b7088" />
      <rect x="0" y="680" width="24" height="31" fill="#5b7088" />
      <rect x="376" y="680" width="24" height="31" fill="#5b7088" />
      <rect
        x="238"
        y="0"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.108"
        rx="4"
      />
      <rect
        x="272"
        y="0"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.108"
        rx="4"
      />
      <rect
        x="306"
        y="0"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.108"
        rx="4"
      />
      <rect
        x="272"
        y="-34"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.108"
        rx="4"
      />
      <rect
        x="238"
        y="68"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.225"
        rx="4"
      />
      <rect
        x="272"
        y="68"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.225"
        rx="4"
      />
      <rect
        x="306"
        y="68"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.225"
        rx="4"
      />
      <rect
        x="272"
        y="34"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.225"
        rx="4"
      />
      <rect
        x="238"
        y="136"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.45"
        rx="4"
      />
      <rect
        x="272"
        y="136"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.45"
        rx="4"
      />
      <rect
        x="306"
        y="136"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.45"
        rx="4"
      />
      <rect
        x="272"
        y="102"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.45"
        rx="4"
      />
      <rect
        x="238"
        y="204"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.9"
        rx="4"
      />
      <rect
        x="272"
        y="204"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.9"
        rx="4"
      />
      <rect
        x="306"
        y="204"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.9"
        rx="4"
      />
      <rect
        x="272"
        y="170"
        width="31"
        height="31"
        fill="#a020f0"
        opacity="0.9"
        rx="4"
      />
      <rect
        x="34"
        y="646"
        width="31"
        height="31"
        fill="#7ee83a"
        opacity="1"
        rx="4"
      />
      <rect
        x="68"
        y="646"
        width="31"
        height="31"
        fill="#7ee83a"
        opacity="1"
        rx="4"
      />
      <rect
        x="68"
        y="612"
        width="31"
        height="31"
        fill="#7ee83a"
        opacity="1"
        rx="4"
      />
      <rect
        x="102"
        y="612"
        width="31"
        height="31"
        fill="#7ee83a"
        opacity="1"
        rx="4"
      />
      <rect
        x="170"
        y="646"
        width="31"
        height="31"
        fill="#d6d6d6"
        opacity="1"
        rx="4"
      />
      <rect
        x="204"
        y="646"
        width="31"
        height="31"
        fill="#d6d6d6"
        opacity="1"
        rx="4"
      />
      <rect
        x="238"
        y="646"
        width="31"
        height="31"
        fill="#d6d6d6"
        opacity="1"
        rx="4"
      />
      <rect
        x="204"
        y="612"
        width="31"
        height="31"
        fill="#d6d6d6"
        opacity="1"
        rx="4"
      />
    </>
  ),
  tank: (
    <>
      <path
        d="M0 96H92V30M400 130H316M0 530H74M0 650H100V700"
        fill="none"
        stroke="#fff"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M150 92q40-60 90-30t76-14"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeDasharray="3 14"
        strokeLinecap="round"
      />
      <path d="M312 34l44-4-20 38z" fill="#ff6b4a" />
      <g transform="translate(0 26)">
        <rect x="216" y="590" width="160" height="44" fill="#d8d42a" rx="22" />
        <circle cx="240" cy="612" r="12" fill="#3f4718" />
        <circle cx="276" cy="612" r="12" fill="#3f4718" />
        <circle cx="316" cy="612" r="12" fill="#3f4718" />
        <circle cx="352" cy="612" r="12" fill="#3f4718" />
        <path d="M232 590l16-28h96l22 28z" fill="#d8d42a" />
        <path d="M262 562a34 30 0 0 1 68 0z" fill="#8ed62f" />
        <path
          d="M270 546l-92-28"
          fill="none"
          stroke="#8ed62f"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="178" cy="518" r="12" fill="#8ed62f" />
        <circle cx="178" cy="518" r="5" fill="#3f4718" />
      </g>
    </>
  ),
};
