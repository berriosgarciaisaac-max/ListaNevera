const QRCode = require('qrcode');
const os = require('os');
const path = require('path');

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

const PORT = 3000;
const ip = getLocalIP();
const url = `http://${ip}:${PORT}`;

console.log(`Generando QR code para: ${url}`);

QRCode.toFile(path.join(__dirname, 'public', 'qrcode.png'), url, {
  width: 600,
  margin: 2,
  color: {
    dark: '#2c3e50',
    light: '#ffffff'
  }
}, (err) => {
  if (err) {
    console.error('Error generando QR:', err);
    process.exit(1);
  }
  console.log('QR code guardado en public/qrcode.png');
  console.log(`Accede desde tu red local en: ${url}`);
});
