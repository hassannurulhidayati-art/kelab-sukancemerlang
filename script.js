// Fungsi utama untuk menukar paparan halaman secara dinamik
function tukarHalaman(idHalaman, elemenMenu) {
    // Sorokkan semua bahagian halaman
    var semuaBahagian = document.querySelectorAll('.page-section');
    semuaBahagian.forEach(function(bahagian) {
        bahagian.classList.remove('active-page');
    });

    // Tunjukkan bahagian halaman yang dipilih sahaja
    document.getElementById('page-' + idHalaman).classList.add('active-page');

    // Kemas kini status aktif pada menu navigasi
    if (elemenMenu) {
        var semuaMenu = document.querySelectorAll('nav a');
        semuaMenu.forEach(function(menu) {
            menu.classList.remove('active');
        });
        elemenMenu.classList.add('active');
    } else {
        // Jika dipanggil dari butang luaran (cth: Sertai Sekarang), cari menu yang sepadan
        var semuaMenu = document.querySelectorAll('nav a');
        semuaMenu.forEach(function(menu) {
            menu.classList.remove('active');
            if(menu.innerText.toLowerCase() === idHalaman) {
                menu.classList.add('active');
            }
        });
    }
    // Automatik skrol ke atas setiap kali halaman bertukar
    window.scrollTo(0,0);
}

// Fungsi untuk menukar mod gelap / terang
function toggleDarkMode(){
    document.body.classList.toggle("dark-mode");
}

// Tetapan masa untuk Countdown Kejohanan Sukan (31 Disember 2026)
var eventDate = new Date("December 31, 2026 08:00:00").getTime();

// Kemas kini countdown setiap 1 saat
setInterval(function(){
    var now = new Date().getTime();
    var distance = eventDate - now;

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Paparkan keputusan dalam elemen id="countdown"
    document.getElementById("countdown").innerHTML =
    days + " Hari " + hours + " Jam " + minutes + " Minit " + seconds + " Saat";
}, 1000);