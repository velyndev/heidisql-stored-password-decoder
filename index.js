function heidiDecoder(hex) {
    if (hex === '') {
        alert('Please enter a password');
        return;
    }

    const shift = parseInt(hex.slice(-1), 10);
    const body = hex.slice(0, -1);
    let decoded = '';

    for (let i = 0; i < body.length; i += 2) {
        decoded += String.fromCharCode(parseInt(body.slice(i, i + 2), 16) - shift);
    }

    document.getElementById('output').textContent = 'Decoded password: ' + decoded;
}
