import { ImageResponse } from 'next/og';

export const alt = 'Parijat Biswas, backend engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#0b0c0f', color: '#ece8df', padding: 72 }}>
        <div style={{ fontSize: 28, color: '#c8f23c', display: 'flex' }}>parijatbiswas.vercel.app</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, fontWeight: 700, lineHeight: 1 }}>Parijat Biswas</div>
          <div style={{ fontSize: 40, marginTop: 24, color: '#a9a69e' }}>Backend engineer. Founding Engineer at Inferred.</div>
        </div>
        <div style={{ fontSize: 30, color: '#a9a69e', display: 'flex' }}>36 merged pull requests across 25 open source projects</div>
      </div>
    ),
    size
  );
}
