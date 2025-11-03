document.addEventListener('DOMContentLoaded', () => {
    const mysteryBox = document.getElementById('mysteryBox');
    const hiddenMessage = document.getElementById('hiddenMessage');
    const finalReveal = document.getElementById('finalReveal');

    // 1. Logika Klik Tombol Misteri
    mysteryBox.addEventListener('click', () => {
        // Hilangkan tombol awal
        mysteryBox.style.display = 'none';
        
        // Tampilkan pesan tersembunyi
        hiddenMessage.style.display = 'block';

        // Ganti judul untuk memberi kesan penasaran lanjutan
        document.querySelector('.elegant-text').textContent = "Kamu Sudah Sangat Dekat...";

        // Opsional: Scroll sedikit ke bawah agar pesan terlihat
        window.scrollTo({ top: hiddenMessage.offsetTop - 50, behavior: 'smooth' });
    });

    // 2. Logika Klik Tombol Kejutan Terakhir
    finalReveal.addEventListener('click', () => {
        // Pesan yang sangat manis dan romantis, muncul sebagai pop-up
        const finalMessage = "Latifa, Jawabannya Adalah: 'Selamanya bersamaku?' Aku mencintaimu lebih dari kata-kata. Kamu adalah istriku, sahabatku, dan cinta abadiku. ❤️";
        
        // Menambahkan sedikit drama sebelum alert
        finalReveal.textContent = 'Membuka Jawaban...';
        finalReveal.disabled = true;

        setTimeout(() => {
            alert(finalMessage);
            finalReveal.textContent = 'Jawaban Terbuka!';
        }, 800); // Penundaan 0.8 detik
    });
});