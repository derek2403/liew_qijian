// Small original icons drawn on whole pixels, in the manner of 32px desktop icons.
const svg = (size, w, h, children) => (
  <svg width={size} height={(size * h) / w} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" aria-hidden="true" focusable="false">
    {children}
  </svg>
);

export const FolderIcon = ({ size = 32 }) =>
  svg(size, 32, 32, (
    <>
      <path d="M3 8h1V7h10v1h1v2h13v1h1v16h-1v1H4v-1H3z" fill="#1d1d3a" />
      <path d="M4 8h10v3H4z" fill="#b9b9f0" />
      <path d="M4 11h24v16H4z" fill="#9c9cdf" />
      <path d="M4 11h24v1H4zM4 11h1v16H4z" fill="#dcdcff" />
      <path d="M27 12h1v15H5v-1h22z" fill="#6f6fb8" />
      <path d="M29 13h1v16H6v-1h23z" fill="#000" opacity=".25" />
    </>
  ));

export const DocIcon = ({ size = 32 }) =>
  svg(size, 32, 32, (
    <>
      <path d="M6 2h14v1h1v1h1v1h1v1h1v1h1v1h1v22H6z" fill="#222" />
      <path d="M7 3h12v7h6v19H7z" fill="#fff" />
      <path d="M20 4v5h5V8h-1V7h-1V6h-1V5h-1V4z" fill="#ccc" />
      <path d="M9 8h8v1H9zM9 12h13v1H9zM9 15h13v1H9zM9 18h11v1H9zM9 21h13v1H9zM9 24h8v1H9z" fill="#777" />
      <path d="M26 10h1v21H8v-1h18z" fill="#000" opacity=".25" />
    </>
  ));

export const MovieIcon = ({ size = 16 }) =>
  svg(size, 16, 16, (
    <>
      <path d="M2 1h9v1h1v1h1v1h1v11H2z" fill="#333" />
      <path d="M3 2h7v3h3v9H3z" fill="#fff" />
      <path d="M4 7h8v5H4z" fill="#5a5ab4" />
      <path d="M7 8h1v3H7zM8 9h1v1H8z" fill="#fff" />
      <path d="M11 3v1h1V3z" fill="#bbb" />
    </>
  ));

export const PlainDocIcon = ({ size = 16 }) =>
  svg(size, 16, 16, (
    <>
      <path d="M2 1h9v1h1v1h1v1h1v11H2z" fill="#333" />
      <path d="M3 2h7v3h3v9H3z" fill="#fff" />
      <path d="M11 3v1h1V3z" fill="#bbb" />
      <path d="M4 7h7v1H4zM4 9h8v1H4zM4 11h6v1H4z" fill="#999" />
    </>
  ));

export const SmallFolderIcon = ({ size = 16 }) =>
  svg(size, 16, 16, (
    <>
      <path d="M1 3h1V2h5v1h1v1h6v1h1v8h-1v1H2v-1H1z" fill="#1d1d3a" />
      <path d="M2 3h5v2H2z" fill="#b9b9f0" />
      <path d="M2 5h12v8H2z" fill="#9c9cdf" />
      <path d="M2 5h12v1H2zM2 5h1v8H2z" fill="#dcdcff" />
    </>
  ));

export const MailIcon = ({ size = 32 }) =>
  svg(size, 32, 32, (
    <>
      <path d="M2 8h28v18H2z" fill="#222" />
      <path d="M3 9h26v16H3z" fill="#fff" />
      <path d="M3 9h2v1h2v1h2v1h2v1h2v1h2v1h2v-1h2v-1h2v-1h2v-1h2v-1h2V9h2v2h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-2v-1h-2v-1h-2v-1H9v-1H7v-1H5v-1H3z" fill="#9c9cdf" />
      <path d="M30 10h1v17H4v-1h26z" fill="#000" opacity=".25" />
    </>
  ));

export const GlobeIcon = ({ size = 32 }) =>
  svg(size, 32, 32, (
    <>
      <path d="M11 2h10v1h3v1h2v2h2v2h1v3h1v10h-1v3h-1v2h-2v2h-2v1h-3v1H11v-1H8v-1H6v-2H4v-2H3v-3H2V11h1V8h1V6h2V4h2V3h3z" fill="#1c2c52" />
      <path d="M11 3h10v1h3v1h1v2h2v2h1v3h1v8h-1v3h-1v2h-2v2h-1v1h-3v1H11v-1H8v-1H7v-2H5v-2H4v-3H3v-8h1V9h1V7h2V5h1V4h3z" fill="#5d8fd6" />
      <path d="M9 6h6v2h2v3h-3v2h-3v3H8v-2H6v-4h1V8h2zM18 14h6v2h2v4h-2v3h-2v3h-3v-4h-2v-5h1zM20 5h3v3h-3z" fill="#4c9a4c" />
      <path d="M11 4h6v1h-6zM8 5h3v1H8z" fill="#bcd6ff" />
    </>
  ));

export const TrashIcon = ({ size = 32 }) =>
  svg(size, 32, 32, (
    <>
      <path d="M12 2h8v2h6v1h1v3h-1v21h-1v1H7v-1H6V8H5V5h1V4h6z" fill="#222" />
      <path d="M13 3h6v1h-6zM6 5h20v2H6z" fill="#ddd" />
      <path d="M7 8h18v21H7z" fill="#b4b4b4" />
      <path d="M7 8h3v21H7z" fill="#eee" />
      <path d="M22 8h3v21h-3z" fill="#888" />
      <path d="M11 10h1v17h-1zM15 10h1v17h-1zM19 10h1v17h-1z" fill="#666" />
      <path d="M12 10h1v17h-1zM16 10h1v17h-1zM20 10h1v17h-1z" fill="#ddd" />
      <path d="M27 9h1v22H8v-1h19z" fill="#000" opacity=".25" />
    </>
  ));

// A compact all-in-one computer, 40x48, with room on its screen for the corgi.
export const ComputerArt = () =>
  svg(120, 40, 48, (
    <>
      <path d="M3 0h34v1h1v1h1v1h1v38h-2v7H2v-7H0V3h1V2h1V1h1z" fill="#222" />
      <path d="M3 1h34v1h1v1h1v37H1V3h1V2h1z" fill="#d8d2c0" />
      <path d="M3 1h34v1H3zM1 3h1v37H1z" fill="#f6f2e6" />
      <path d="M38 3h1v37h-1zM3 41h34v6H3z" fill="#a39c88" />
      <path d="M5 4h30v25H5z" fill="#8d8674" />
      <path d="M6 5h28v23H6z" fill="#222" />
      <path d="M7 6h26v21H7z" fill="#cfd6ea" />
      <path d="M21 34h13v1H21z" fill="#222" />
      <path d="M21 35h13v1H21z" fill="#f6f2e6" />
      <path d="M5 34h4v3H5z" fill="#28c840" />
    </>
  ));

export const HouseIcon = ({ size = 32 }) =>
  svg(size, 32, 32, (
    <>
      <path d="M15 3h2v1h1v1h1v1h1v1h1v1h1V5h4v7h1v1h1v1h1v1h1v2h-3v12H5V17H2v-2h1v-1h1v-1h1v-1h1v-1h1v-1h1V9h1V8h1V7h1V6h1V5h1V4h1z" fill="#222" />
      <path d="M15 5h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1H5v-1h1v-1h1v-1h1v-1h1v-1h1V9h1V8h1V7h1V6h1zM23 6h2v5h-1v-1h-1z" fill="#c8554a" />
      <path d="M6 17h20v11H6z" fill="#f6efe0" />
      <path d="M13 19h6v9h-6z" fill="#8a5a2b" />
      <path d="M17 23h1v1h-1z" fill="#f9d66b" />
      <path d="M8 19h3v3H8zM21 19h3v3h-3z" fill="#5d8fd6" />
    </>
  ));
