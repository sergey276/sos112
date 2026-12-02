import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vo výpise „Network“ necháva len skutočnú Wi-Fi/LAN adresu (192.168.x.x);
// virtuálne adaptéry (Hyper-V, WSL, Docker – napr. 172.x.x.x) skrýva.
// Server pritom stále počúva na všetkých adresách vrátane localhost.
function hideVirtualNetworkUrls() {
  return {
    name: 'hide-virtual-network-urls',
    configureServer(server) {
      const printUrls = server.printUrls.bind(server);
      server.printUrls = () => {
        const real = server.resolvedUrls?.network?.filter((url) =>
          url.includes('//192.168.'),
        );
        if (real?.length) server.resolvedUrls.network = real;
        printUrls();
      };
    },
  };
}

export default defineConfig({
  plugins: [react(), hideVirtualNetworkUrls()],
  // Relatívna cesta, aby build fungoval aj na GitHub Pages.
  base: './',
  // Server je dostupný aj z telefónu či tabletu v rovnakej Wi-Fi sieti
  // (adresu „Network“ vypíše terminál). Rozpoznávanie reči vyžaduje
  // zabezpečený kontext, cez http na LAN sa použije náhradný režim.
  server: {
    host: true,
  },
});
