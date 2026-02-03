const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const html = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React App — Tes Deploy</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, sans-serif;
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .card {
            background: rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 24px;
            padding: 56px 48px;
            max-width: 520px;
            width: 100%;
            text-align: center;
            color: white;
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
        }
        .icon {
            font-size: 64px;
            margin-bottom: 24px;
            display: block;
        }
        h1 {
            font-size: 30px;
            font-weight: 700;
            margin-bottom: 8px;
            letter-spacing: -0.5px;
        }
        .subtitle {
            font-size: 15px;
            opacity: 0.75;
            margin-bottom: 28px;
        }
        .info-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 10px;
            padding: 12px 18px;
            margin-bottom: 10px;
            font-size: 14px;
        }
        .info-row .label {
            opacity: 0.7;
        }
        .info-row .value {
            font-weight: 600;
        }
        .badge {
            display: inline-block;
            background: rgba(46, 204, 113, 0.25);
            border: 1px solid rgba(46, 204, 113, 0.5);
            color: #2ecc71;
            padding: 8px 20px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 600;
            margin-top: 24px;
        }
    </style>
</head>
<body>
    <div class="card">
        <span class="icon">⚛️</span>
        <h1>React App</h1>
        <p class="subtitle">Deployment Test — STATIC_BUILD</p>

        <div class="info-row">
            <span class="label">Tipe Deploy</span>
            <span class="value">STATIC_BUILD</span>
        </div>
        <div class="info-row">
            <span class="label">Framework</span>
            <span class="value">React (Simulated)</span>
        </div>
        <div class="info-row">
            <span class="label">Build Output</span>
            <span class="value">dist/</span>
        </div>
        <div class="info-row">
            <span class="label">Build Time</span>
            <span class="value">${new Date().toLocaleString('id-ID')}</span>
        </div>
        <div class="info-row">
            <span class="label">Served By</span>
            <span class="value">Nginx (Static)</span>
        </div>

        <div class="badge">✅ Deploy Berhasil</div>
    </div>
</body>
</html>`;

fs.writeFileSync(path.join(distDir, 'index.html'), html);
console.log('✅ React build selesai → dist/index.html');