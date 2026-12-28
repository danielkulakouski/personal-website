export const patterns = {
  about: {
    width: 260,
    height: 200,
    art: (
      <>
        <path
          d="M16 24h70M100 24h40M40 56h110M40 88h50M104 88h90M64 120h76M40 152h130M16 184h30"
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  experience: {
    width: 220,
    height: 220,
    art: (
      <>
        <path
          d="M0 180H70V70H180V0M180 220v-40h40"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="70" cy="180" r="9" fill="currentColor" />
        <circle cx="70" cy="70" r="9" fill="currentColor" />
        <circle cx="180" cy="70" r="9" fill="currentColor" />
      </>
    ),
  },
  interests: {
    width: 240,
    height: 240,
    art: (
      <>
        <circle cx="36" cy="40" r="14" fill="currentColor" />
        <path
          d="M150 30l22 38h-44zM60 160l26 26M86 160l-26 26M180 150q14-18 28 0t28 0M110 100h24"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  toolkit: {
    width: 108,
    height: 108,
    art: (
      <>
        <rect
          x="10"
          y="10"
          width="88"
          height="88"
          fill="none"
          rx="18"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <rect
          x="22"
          y="18"
          width="64"
          height="62"
          fill="none"
          rx="12"
          stroke="currentColor"
          strokeWidth="2.5"
        />
      </>
    ),
  },
  resume: {
    width: 320,
    height: 260,
    art: (
      <>
        <rect
          x="40"
          y="30"
          width="130"
          height="176"
          fill="none"
          rx="10"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M62 66h60M62 92h86M62 116h86M62 140h52M230 190l14 14 30-32"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
};
