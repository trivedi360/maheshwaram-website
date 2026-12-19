const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  external: "M6 18 18 6M8 6h10v10",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  chat: "M20 11.5c0 4-3.6 7-8 7a9 9 0 0 1-2.9-.5L5 20l.8-3.6A6.6 6.6 0 0 1 4 11.5c0-4 3.6-7.5 8-7.5s8 3.5 8 7.5ZM8 12h8",
  phone: "M5 3h4l1.5 5-2.4 2.2a17 17 0 0 0 5.7 5.7l2.2-2.4 5 1.5v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z",
  instagram: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1-5h.01",
  email: "M3 6h18v12H3V6Zm0 1 9 6 9-6",
  car: "M5 17v2m14-2v2M4 12l2-5h12l2 5M3 12h18v5H3v-5Zm4 2h.01M17 14h.01",
  reception: "M3 18h18M5 15a7 7 0 0 1 14 0H5Zm7-7V5m-1 0h2",
  lift: "M5 3h14v18H5V3Zm7 9v9M8 9l2-2 2 2m0-2 2 2 2-2",
  power: "M13 3 5 13h6l-1 8 9-11h-6l1-7Z",
  kitchen: "M4 4h16v16H4V4Zm0 5h16M8 6.5h.01m4 0h.01m4 0h.01M8 13h8v4H8v-4Z",
  sofa: "M6 12V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4m-13 4v3m14-3v3M4 12a2 2 0 0 1 2 2h12a2 2 0 0 1 4 0v3H2v-3a2 2 0 0 1 2-2Z",
  fridge: "M7 3h10a1 1 0 0 1 1 1v16H6V4a1 1 0 0 1 1-1Zm-1 7h12M9 6v1m0 6v3m-2 4v1m10-1v1",
  food: "M5 3v6a3 3 0 0 0 6 0V3M8 3v18m10-18c-2 2-3 5-3 8h4m0-8v18",
  meeting: "M4 15h16m-2 0-1 5M6 15l1 5m4-7a3 3 0 1 1-6 0m14 0a3 3 0 1 1-6 0M8 7h.01m8 0h.01",
} as const;

export function SiteIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  );
}
