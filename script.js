// Fungsi untuk mengganti tema
function gantiTema() {
    document.body.classList.toggle('dark-mode');
    
    // Simpan preferensi tema di localStorage
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('tema', 'gelap');
    } else {
        localStorage.setItem('tema', 'terang');
    }
}

// Fungsi untuk menangani login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simulasi login berhasil
    if (username && password) {
        alert('Login berhasil! Selamat datang, ' + username + '!');
        // Reset form
        document.getElementById('formLogin').reset();
        // Di sini biasanya akan ada logika untuk mengirim data ke server
    } else {
        alert('Silakan isi username dan password!');
    }
}

// Cek preferensi tema saat halaman dimuat
function initTema() {
    const temaTersimpan = localStorage.getItem('tema');
    
    if (temaTersimpan === 'gelap') {
        document.body.classList.add('dark-mode');
    }
}

// Inisialisasi event listeners saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi tema
    initTema();
    
    // Event listener untuk tombol tema (jika ada di halaman)
    const tombolTema = document.getElementById('tombolTema');
    if (tombolTema) {
        tombolTema.addEventListener('click', gantiTema);
    }
    
    // Event listener untuk form login (jika ada di halaman)
    const formLogin = document.getElementById('formLogin');
    if (formLogin) {
        formLogin.addEventListener('submit', handleLogin);
    }
});