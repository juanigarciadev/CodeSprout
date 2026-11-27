/** @type {import('next').NextConfig} */
export default {
  async redirects() {
    // La portada elige el idioma según el navegador; cada idioma tiene su dirección.
    return [
      { source: '/', has: [{ type: 'header', key: 'accept-language', value: '^en.*' }], destination: '/en', permanent: false },
      { source: '/', destination: '/es', permanent: false },
    ]
  },
}
