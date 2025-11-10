// Variabel untuk menyimpan referensi ke elemen display (layar kalkulator)
const display = document.getElementById('display');

// Fungsi untuk menambahkan nilai atau operator ke layar
function appendToDisplay(input) {
    // Menambahkan input ke nilai saat ini di display
    display.value += input;
}

// Fungsi untuk membersihkan (mengosongkan) layar
function clearDisplay() {
    display.value = '';
}

// Fungsi untuk menghitung ekspresi yang ada di layar
function calculate() {
    try {
        // eval() adalah fungsi JavaScript yang mengevaluasi string sebagai kode.
        // Hati-hati: Dalam aplikasi nyata, eval() jarang digunakan karena masalah keamanan.
        // Namun, untuk proyek kalkulator sederhana, ini adalah cara tercepat.
        // String di display akan dievaluasi (misal: "10+5*2" akan dihitung)
        display.value = eval(display.value);
        
    } catch (error) {
        // Jika ada kesalahan perhitungan (misal: membagi dengan 0, atau format yang salah)
        display.value = 'Error';
    }
}