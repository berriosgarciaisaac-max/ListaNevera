# ListaNevera

Lista de compras familiar para la nevera. Escanea el QR y agrega lo que falta.

## Inicio rápido

```bash
npm install
npm start
```

Abre `http://localhost:3000` en tu navegador.

## Generar QR

```bash
npm run qr
```

Esto genera `public/qrcode.png` con la URL local. Imprímelo y pégalo en la nevera.

## Despliegue

Para que funcione fuera de tu red local, despliega en:
- [Render](https://render.com)
- [Fly.io](https://fly.io)
- [Railway](https://railway.app)
- Cualquier VPS

## Datos

Los items se guardan en `data/items.json`.

## Licencia

MIT
