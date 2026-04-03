import { toCanvas } from 'qrcode';

// Function to generate QR Code
async function generateQRCode() {
    const text = document.getElementById('qr-text').value;
    const canvas = document.getElementById('qr-canvas');
    
    if (!text) {
        canvas.style.display = 'none';
        return;
    }
    
    try {
        await toCanvas(canvas, text, {
            width: 200,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            }
        });
        canvas.style.display = 'block';
    } catch (err) {
        console.error(err);
    }
}

// Initialize the app
function initApp() {
    const appDiv = document.getElementById('app');
    
    appDiv.innerHTML = `
        <div class="qrcode-generator">
            <h1>Gerador de QR Codes</h1>
            <div class="input-group">
                <textarea id="qr-text" placeholder="Insira o texto aqui..." rows="5"></textarea>
                <button id="generate-btn">Gerar QR Code</button>
            </div>
            <div class="qr-container">
                <canvas id="qr-canvas" style="display: none;"></canvas>
            </div>
            <div class="download-group">
                <button id="download-btn" disabled>Descarregar QR Code</button>
            </div>
        </div>
    `;
    
    // Add event listeners
    document.getElementById('generate-btn').addEventListener('click', generateQRCode);
    
    document.getElementById('download-btn').addEventListener('click', () => {
        const canvas = document.getElementById('qr-canvas');
        const link = document.createElement('a');
        link.download = 'qrcode.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
    
    document.getElementById('qr-text').addEventListener('input', () => {
        const text = document.getElementById('qr-text').value;
        document.getElementById('download-btn').disabled = !text;
    });
}

// Initialize the app when the DOM is loaded
initApp();