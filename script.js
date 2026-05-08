document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-btn');
    const page1 = document.getElementById('page-1');
    const page2 = document.getElementById('page-2');
    const card = document.getElementById('card');
    const messageContainer = document.getElementById('message-container');
    const nextBtn = document.getElementById('next-btn');
    const nextBtnText = document.getElementById('next-btn-text');
    const cardPhoto = document.getElementById('card-photo');
    const canvas = document.getElementById('sparkle-canvas');
    const ctx = canvas.getContext('2d');

    const pagesData = [
        {
            text: "Hai Vanesya Putri Febriani ✨\n\nSemoga harimu selalu seru dan penuh hal baik yaa ✨\nJangan lupa istirahat kalau capek, dan tetap jadi orang asik yang bikin suasana jadi rame 😆",
            img: "assets/vanes1.jpg"
        },
        {
            text: "Makasih udah jadi teman yang baik dan seru diajak ngobrol.\nPokoknya semangat terus ya!\n\nSemoga apa yang kamu pengenin bisa tercapai satu-satu 🌸\nHave a great day, Vanesya! 😊",
            img: "assets/vanes2.png"
        }
    ];
    
    let currentPageIndex = 0;
    let isTyping = false;
    let isEnvelopeOpened = false;

    // --- Particle Engine ---
    let particles = [];
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor(x, y, color, size, velocityX, velocityY) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.size = size;
            this.velocityX = velocityX;
            this.velocityY = velocityY;
            this.alpha = 1;
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        update() {
            this.x += this.velocityX;
            this.y += this.velocityY;
            this.alpha -= 0.01;
        }
    }

    function createBurst(x, y) {
        for (let i = 0; i < 30; i++) {
            const size = Math.random() * 3 + 1;
            const velocityX = (Math.random() - 0.5) * 10;
            const velocityY = (Math.random() - 0.5) * 10;
            const colors = ['#ff9a9e', '#fecfef', '#ffb6c1', '#ffffff'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            particles.push(new Particle(x, y, color, size, velocityX, velocityY));
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            if (particles[i].alpha <= 0) {
                particles.splice(i, 1);
                i--;
            }
        }
        // Subtle background sparkles
        if (Math.random() < 0.1) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            particles.push(new Particle(x, y, '#ffffff', Math.random() * 2, 0, -0.5));
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    window.addEventListener('mousemove', (e) => {
        if (Math.random() < 0.2) {
            particles.push(new Particle(e.clientX, e.clientY, '#ffffff', Math.random() * 2, (Math.random() - 0.5), (Math.random() - 0.5)));
        }
    });

    // --- Envelope & Navigation ---
    openBtn.addEventListener('click', (e) => {
        if (isEnvelopeOpened) return;
        isEnvelopeOpened = true;
        
        // Burst effect on click
        createBurst(e.clientX, e.clientY);
        
        // Animasi buka surat
        openBtn.classList.add('open');
        
        // Tunggu animasi surat selesai, baru ganti halaman
        setTimeout(() => {
            page1.classList.remove('active');
            page1.classList.add('hidden');

            setTimeout(() => {
                page2.classList.remove('hidden');
                page2.classList.add('active');
                
                setTimeout(() => {
                    card.classList.add('open');
                    setTimeout(() => {
                        startTyping();
                    }, 800);
                }, 300);
            }, 800);
        }, 1200);
    });

    function startTyping() {
        if (isTyping) return;
        isTyping = true;
        
        messageContainer.innerHTML = '';
        cardPhoto.src = pagesData[currentPageIndex].img;
        
        let i = 0;
        let message = pagesData[currentPageIndex].text;
        
        const typeWriter = setInterval(() => {
            if (i < message.length) {
                let char = message.charAt(i);
                if (char === '\n') {
                    messageContainer.innerHTML += '<br>';
                } else {
                    messageContainer.innerHTML += char;
                }
                card.scrollTop = card.scrollHeight;
                i++;
            } else {
                clearInterval(typeWriter);
                isTyping = false;
                
                if (currentPageIndex === pagesData.length - 1) {
                    nextBtnText.innerText = "Baca Ulang 🌷";
                } else {
                    nextBtnText.innerText = "Halaman Selanjutnya ➡";
                }
                
                setTimeout(() => {
                    nextBtn.classList.add('show');
                }, 500);
            }
        }, 50);
    }

    nextBtn.addEventListener('click', () => {
        if (isTyping) return;
        nextBtn.classList.remove('show');
        cardPhoto.style.opacity = '0';
        
        setTimeout(() => {
            if (currentPageIndex < pagesData.length - 1) {
                currentPageIndex++;
            } else {
                currentPageIndex = 0;
            }
            cardPhoto.style.opacity = '1';
            setTimeout(() => {
                startTyping();
            }, 300);
        }, 400);
    });
});
