const BIRTH_DATE = "2006-01-05"; // GANTI TANGGAL DI SINI
const items = ['🐱', '🪷', '🎈', '✨', '🌟', '🌼', '💛', '🎁', '🧸'];

function createFloatingItems() {
    const container = document.getElementById('floating-container');
    if(!container) return;
    for (let i = 0; i < 50; i++) {
        const item = document.createElement('div');
        item.className = 'floating-item';
        item.innerHTML = items[Math.floor(Math.random() * items.length)];
        item.style.left = Math.random() * 100 + 'vw';
        const duration = 8 + Math.random() * 10;
        item.style.animation = `float-up ${duration}s linear infinite`;
        item.style.animationDelay = Math.random() * 5 + 's';
        const size = 1 + Math.random() * 2;
        item.style.fontSize = size + 'rem';
        if (size > 2) { item.style.filter = 'blur(1px)'; item.style.opacity = '0.3'; }
        container.appendChild(item);
    }
}

function validateAccess() {
    const input = document.getElementById('birthdate').value;
    if (input === BIRTH_DATE) {
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#ffc107', '#ffffff'] });
        setTimeout(() => { window.location.href = "chat.html"; }, 1200);
    } else {
        Swal.fire({ icon: 'error', title: 'Oops!', text: 'Salah tanggal sayang... 🥺', confirmButtonColor: '#ffc107' });
    }
}

window.onload = createFloatingItems;