'use client'

export default function Map() {
  const address = "Rua 9, nº 165, Bairro Polo Industrial, Colina - SP, 14773-058";
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=17&ie=UTF8&iwloc=A&output=embed`;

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
        loading="lazy"
        allowFullScreen
      ></iframe>
    </div>
  );
}
