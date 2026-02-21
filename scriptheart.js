const heartContainer = document.getElementById('heart-container');

function createHeart() {
    // เช็กก่อนว่ามี container ไหม กัน Error
    if (!heartContainer) return;

    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    
    const heartTypes = ['❤️', '💖', '💗', '💕', '🌸'];
    heart.innerHTML = heartTypes[Math.floor(Math.random() * heartTypes.length)];
    
    heart.style.left = Math.random() * 100 + 'vw';
    
    const size = Math.random() * 20 + 10 + 'px';
    heart.style.fontSize = size;
    
    const duration = Math.random() * 4 + 4 + 's';
    heart.style.animationDuration = duration;
    
    heart.style.opacity = Math.random() * 0.5 + 0.5;

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// เริ่มสร้างหัวใจ
setInterval(createHeart, 200);