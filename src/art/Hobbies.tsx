export const hobbies = [
  {
    color: "#157347",
    title: "Soccer",
    art: (
      <svg viewBox="0 0 120 60" aria-hidden="true">
        <path d="M72 52V14h20l18 38M6 52h108" />
        <path
          d="M78 14l12 38M85 14l15 38M72 24h25M72 33h30M72 42h33M82 14v38M94 18v34"
          opacity=".4"
          style={{ strokeWidth: ".8" }}
        />
        <g className="kick">
          <g className="pop">
            <circle cx="16" cy="44" r="8" fill="#fff" stroke="none" />
            <path
              d="M16 40.8l3 2.2-1.15 3.55h-3.7L13 43z"
              fill="#157347"
              stroke="none"
            />
            <path
              d="M16 40.8V37M19 43l3.6-1.2M17.85 46.55l2.2 3M14.15 46.55l-2.2 3M13 43l-3.6-1.2"
              stroke="#157347"
              strokeWidth=".9"
            />
            <path
              d="M14 36.3l2 1.5 2-1.5M22.6 39.5l-.4 2.4 1.7 1.6M21.5 48.8l-2.4.2-.8 2.5M10.5 48.8l2.4.2.8 2.5M9.4 39.5l.4 2.4-1.7 1.6"
              stroke="#157347"
              strokeWidth="1.3"
            />
          </g>
        </g>
        <path
          className="burst"
          d="M108 36h8M106 31l6-6M106 41l6 6M102 29v-7M97 31l-5-5"
        />
      </svg>
    ),
  },
  {
    color: "#0a5fb4",
    title: "Table tennis",
    art: (
      <svg viewBox="0 0 120 60" aria-hidden="true">
        <path d="M20 40h80M28 40v14M92 40v14M60 40V29" />
        <circle cx="9" cy="28" r="6" fill="#e5383b" />
        <path d="M8 34l-3 7" />
        <circle cx="111" cy="28" r="6" fill="#111" />
        <path d="M112 34l3 7" />
        <circle
          className="rally"
          cx="17"
          cy="28"
          r="3"
          fill="#fff"
          stroke="none"
        />
      </svg>
    ),
  },
  {
    color: "#7b2cbf",
    title: "Live music",
    art: (
      <svg viewBox="0 0 120 60" aria-hidden="true">
        <path
          className="beam"
          style={{ transformOrigin: "20px 0" }}
          d="M20 0L6 52h28z"
        />
        <path
          className="beam"
          style={{ transformOrigin: "100px 0", animationDelay: "-2s" }}
          d="M100 0L86 52h28z"
        />
        <path d="M6 52h108" />
        <g className="bob">
          <circle cx="28" cy="19" r="4.5" />
          <path d="M28 24v15l-6 13M28 39l6 13" />
          <g fill="#fff" stroke="none">
            <circle cx="25" cy="37" r="6" />
            <circle cx="31" cy="34" r="4.2" />
          </g>
          <path d="M32 33L46 23" strokeWidth="2.6" />
          <path d="M45 21l4 1-2 4z" fill="#fff" />
          <circle cx="26" cy="36.5" r="1.6" fill="#7b2cbf" stroke="none" />
          <path d="M28 27l-9 5 7 5M28 27l8 8 5-8" />
        </g>
        <g className="bob" style={{ animationDelay: "-.25s" }}>
          <circle cx="60" cy="18" r="4.5" />
          <path d="M60 23v16l-6 13M60 39l6 13M60 28l8 1M68 52V29" />
          <circle cx="68" cy="27" r="2" fill="currentColor" />
        </g>
        <g className="bob" style={{ animationDelay: "-.12s" }}>
          <circle cx="93" cy="23" r="4" />
          <path d="M93 27v10M93 30l-11 4M93 30l11 4" />
        </g>
        <circle cx="93" cy="44" r="8" fill="#7b2cbf" />
        <path d="M76 34h12M98 34h12M82 34v18M104 34v18" />
      </svg>
    ),
  },
  {
    color: "#d9480f",
    title: "3D printing and modelling",
    art: (
      <svg viewBox="0 0 120 60" aria-hidden="true">
        <rect x="22" y="2" width="76" height="56" rx="5" />
        <path d="M22 50h76" />
        <circle cx="30" cy="54" r="1.5" />
        <circle cx="37" cy="54" r="1.5" />
        <g transform="translate(24 16.8) scale(.6)">
          <g className="boat" stroke="none" fill="#fff">
            <path d="M30 37h28l32-5q-2 15-14 20H38q-7-5-8-15zM45 37V22h23v14h-5V26H53v11zM41 22l3-5h27v5zM49 17v-5h7v5z" />
            <path
              d="M30 40h60M30 44h60M30 48h60M42 31h28"
              stroke="#d9480f"
              strokeWidth=".9"
            />
          </g>
        </g>
        <g className="lift">
          <path d="M22 39h76M22 41h76" strokeWidth=".8" />
          <g className="slider">
            <rect x="54" y="35" width="12" height="9" rx="2.5" fill="#25b172" />
            <path d="M57 44l3 4 3-4z" fill="#fff" />
          </g>
        </g>
      </svg>
    ),
  },
  {
    color: "#1d1d1f",
    title: "Cars",
    art: (
      <svg viewBox="0 0 120 60" aria-hidden="true">
        <path className="road" d="M2 54h116" />
        <path className="wind" d="M0 20h22M2 28h12" opacity=".6" />
        <g className="car">
          <path d="M24 44H10V34l16-4 16-14h32l18 14 18 4v10h-8M86 44H40M46 20v10h32" />
          <g className="wheel">
            <circle cx="32" cy="44" r="8" />
            <path d="M32 36v16M24 44h16" />
          </g>
          <g className="wheel">
            <circle cx="94" cy="44" r="8" />
            <path d="M94 36v16M86 44h16" />
          </g>
        </g>
      </svg>
    ),
  },
  {
    color: "#c2185b",
    title: "Video games",
    art: (
      <svg viewBox="0 0 120 60" aria-hidden="true">
        <path
          d="M45 9c-7 0-11 3-12 9l-4 27c-1 11 8 12 12 5l6-10h26l6 10c4 7 13 6 12-5l-4-27c-1-6-5-9-12-9-4 0-5 3-9 3H54c-4 0-5-3-9-3z"
          fill="#fff"
          stroke="none"
        />
        <g stroke="none" fill="#1d1d1f">
          <circle cx="45" cy="22" r="6" opacity=".25" />
          <circle className="stick" cx="45" cy="22" r="3.8" />
          <circle cx="68" cy="32" r="5" opacity=".25" />
          <circle cx="68" cy="32" r="3.2" />
          <path d="M49.5 27h3v3.5H56v3h-3.5V37h-3v-3.5H46v-3h3.5z" />
          <circle cx="60" cy="18" r="2.2" />
          <circle cx="75" cy="18" r="2.1" fill="#e6a800" />
          <circle cx="79" cy="22" r="2.1" fill="#d62828" />
          <circle cx="75" cy="26" r="2.1" fill="#2b9348" />
          <circle cx="71" cy="22" r="2.1" fill="#1971c2" />
        </g>
      </svg>
    ),
  },
];
