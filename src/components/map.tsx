'use client'

export default function Map() {
  const lat = -21.0428;
  const lon = -48.5369;
  const bboxLeft = lon - 0.01;
  const bboxRight = lon + 0.01;
  const bboxTop = lat + 0.01;
  const bboxBottom = lat - 0.01;

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bboxLeft},${bboxBottom},${bboxRight},${bboxTop}&layer=mapnik&marker=${lat},${lon}`;

  return (
    <div className="w-full h-full">
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight={0}
        marginWidth={0}
        src={mapUrl}
        title="Mapa da Marmoraria Ramos"
        aria-label="Mapa da Marmoraria Ramos"
        style={{ border: 0 }}
      ></iframe>
    </div>
  );
}
