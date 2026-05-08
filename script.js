document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-btn');
    const page1 = document.getElementById('page-1');
    const page2 = document.getElementById('page-2');
    const card = document.getElementById('card');
    const messageContainer = document.getElementById('message-container');
    const nextBtn = document.getElementById('next-btn');
    const nextBtnText = document.getElementById('next-btn-text');
    const cardPhoto = document.getElementById('card-photo');

    const pagesData = [
        {
            text: "Hai Vanesya Putri Febriani ✨\n\nSemoga harimu selalu seru dan penuh hal baik yaa ✨\nJangan lupa istirahat kalau capek, dan tetap jadi orang asik yang bikin suasana jadi rame 😆 ",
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

    openBtn.addEventListener('click', () => {
        if (isEnvelopeOpened) return;
        isEnvelopeOpened = true;
        
        // Animasi buka surat
        openBtn.classList.add('open');
        
        // Tunggu animasi surat selesai, baru ganti halaman
        setTimeout(() => {
            // Sembunyikan Halaman 1
            page1.classList.remove('active');
            page1.classList.add('hidden');

            // Tampilkan Halaman 2
            setTimeout(() => {
                page2.classList.remove('hidden');
                page2.classList.add('active');
                
                // Trigger animasi kartu
                setTimeout(() => {
                    card.classList.add('open');
                    
                    // Mulai ngetik setelah kartu terbuka
                    setTimeout(() => {
                        startTyping();
                    }, 800);
                }, 300);
            }, 800);
        }, 1200); // Waktu tunggu envelope terbuka
    });

    function startTyping() {
        if (isTyping) return;
        isTyping = true;
        
        messageContainer.innerHTML = '';
        
        // Set the image for current page
        cardPhoto.src = pagesData[currentPageIndex].img;
        
        let i = 0;
        let message = pagesData[currentPageIndex].text;
        
        const typeWriter = setInterval(() => {
            if (i < message.length) {
                // Tambah karakter
                let char = message.charAt(i);
                
                if (char === '\n') {
                    messageContainer.innerHTML += '<br>';
                } else {
                    messageContainer.innerHTML += char;
                }
                
                // Auto scroll ke bawah
                card.scrollTop = card.scrollHeight;
                
                i++;
            } else {
                clearInterval(typeWriter);
                isTyping = false;
                
                // Ubah teks tombol jika pesan sudah habis
                if (currentPageIndex === pagesData.length - 1) {
                    nextBtnText.innerText = "Baca Ulang 🌷";
                } else {
                    nextBtnText.innerText = "Halaman Selanjutnya ➡";
                }
                
                // Tampilkan tombol setelah ngetik selesai
                setTimeout(() => {
                    nextBtn.classList.add('show');
                }, 500);
            }
        }, 50); // Kecepatan ngetik
    }

    nextBtn.addEventListener('click', () => {
        if (isTyping) return;
        
        // Sembunyikan tombol
        nextBtn.classList.remove('show');
        
        // Tambahkan animasi fade out untuk foto
        cardPhoto.style.opacity = '0';
        
        setTimeout(() => {
            if (currentPageIndex < pagesData.length - 1) {
                currentPageIndex++;
            } else {
                // Ulangi dari awal
                currentPageIndex = 0;
            }
            
            cardPhoto.style.opacity = '1';
            
            // Mulai ngetik pesan
            setTimeout(() => {
                startTyping();
            }, 300);
        }, 400); // Wait for image fade out
    });
});
