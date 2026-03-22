const qrTextInput = document.getElementById('qr-text');
const colorDarkInput = document.getElementById('color-dark');
const colorLightInput = document.getElementById('color-light');
const qrSizeSelect = document.getElementById('qr-size');
const qrcodeDiv = document.getElementById('qrcode');
const placeholder = document.getElementById('placeholder');
const qrContainer = document.getElementById('qr-container');
const btnDownload = document.getElementById('btn-download');
const btnClear = document.getElementById('btn-clear');

let qrcode = null;

function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

function generateQRCode() {
    const text = qrTextInput.value.trim();
    const colorDark = colorDarkInput.value;
    const colorLight = colorLightInput.value;
    const size = parseInt(qrSizeSelect.value);

    if (!text) {
        clearQRStatesOnly();
        return;
    }

    qrContainer.classList.add('loading');
    placeholder.style.opacity = '0';

    setTimeout(() => {
        qrcodeDiv.innerHTML = '';
        placeholder.style.display = 'none';
        
        qrcode = new QRCode(qrcodeDiv, {
            text: text,
            width: size,
            height: size,
            colorDark: colorDark,
            colorLight: colorLight,
            correctLevel: QRCode.CorrectLevel.H
        });

        qrContainer.classList.remove('loading');
    }, 300);
}

const debouncedGenerate = debounce(generateQRCode, 400);

qrTextInput.addEventListener('input', debouncedGenerate);
colorDarkInput.addEventListener('input', debouncedGenerate);
colorLightInput.addEventListener('input', debouncedGenerate);
qrSizeSelect.addEventListener('change', generateQRCode); 

btnDownload.addEventListener('click', () => {
    if (!qrTextInput.value.trim()) {
        alert("Please enter a URL or text to generate the code first!");
        return;
    }

    const canvas = qrcodeDiv.querySelector('canvas');
    if (canvas) {
        const imageUrl = canvas.toDataURL("image/png");
        
        const downloadLink = document.createElement('a');
        downloadLink.href = imageUrl;
        downloadLink.download = 'QR_Code.png';
        
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    } else {
        alert("Image could not be exported right now.");
    }
});

function clearQRAll() {
    qrTextInput.value = '';
    colorDarkInput.value = '#000000';
    colorLightInput.value = '#ffffff';
    qrSizeSelect.value = '256';
    
    clearQRStatesOnly();
}

function clearQRStatesOnly() {
    qrcodeDiv.innerHTML = '';
    placeholder.style.display = 'block';
    setTimeout(() => {
        placeholder.style.opacity = '1';
    }, 10);
    qrContainer.classList.remove('loading');
    qrcode = null;
}

btnClear.addEventListener('click', clearQRAll);
