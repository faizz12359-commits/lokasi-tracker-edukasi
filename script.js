document.addEventListener('DOMContentLoaded', () => {
    // Elemen DOM
    const ipAddressElem = document.getElementById('ipAddress');
    const ipLocationElem = document.getElementById('ipLocation');
    const getGeoLocationButton = document.getElementById('getGeoLocationButton');
    const geoResults = document.getElementById('geoResults');
    const latitudeElem = document.getElementById('latitude');
    const longitudeElem = document.getElementById('longitude');
    const permissionStatusElem = document.getElementById('permissionStatus');
    const errorMessageElem = document.getElementById('errorMessage');

    // --- 1. Fungsi Pelacakan IP (Otomatis) ---
    const trackIP = async () => {
        // Menggunakan API publik ip-api.com
        const apiUrl = `http://ip-api.com/json/`;

        try {
            const response = await fetch(apiUrl);
            const data = await response.json();

            if (data.status === 'success') {
                ipAddressElem.textContent = data.query;
                ipLocationElem.textContent = `${data.city}, ${data.regionName}, ${data.country}`;
            } else {
                ipAddressElem.textContent = 'Gagal mengambil IP.';
                ipLocationElem.textContent = 'Gagal mengambil lokasi umum.';
            }
        } catch (error) {
            ipAddressElem.textContent = 'Kesalahan jaringan.';
            ipLocationElem.textContent = 'Kesalahan jaringan.';
            console.error('Error fetching IP data:', error);
        }
    };

    // --- 2. Fungsi Geolocation Browser (Membutuhkan Izin) ---
    const getBrowserLocation = () => {
        geoResults.classList.remove('hidden');
        permissionStatusElem.textContent = 'Meminta izin...';

        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                // Sukses
                (position) => {
                    latitudeElem.textContent = position.coords.latitude;
                    longitudeElem.textContent = position.coords.longitude;
                    
                    permissionStatusElem.textContent = 'Diizinkan (SUCCESS)';
                    permissionStatusElem.className = 'status-success';
                    errorMessageElem.classList.add('hidden');
                },
                // Gagal (Error)
                (error) => {
                    let message = '';
                    if (error.code === error.PERMISSION_DENIED) {
                        message = 'Izin ditolak oleh pengguna.';
                        permissionStatusElem.textContent = 'Ditolak (DENIED)';
                        permissionStatusElem.className = 'status-denied';
                    } else if (error.code === error.POSITION_UNAVAILABLE) {
                        message = 'Informasi lokasi tidak tersedia.';
                    } else if (error.code === error.TIMEOUT) {
                        message = 'Waktu permintaan lokasi habis.';
                    } else {
                        message = `Terjadi kesalahan tidak dikenal: ${error.message}`;
                    }

                    errorMessageElem.textContent = `❌ Gagal mendapatkan lokasi GPS: ${message}`;
                    errorMessageElem.classList.remove('hidden');
                    latitudeElem.textContent = 'N/A';
                    longitudeElem.textContent = 'N/A';
                }
            );
        } else {
            errorMessageElem.textContent = '❌ Browser Anda tidak mendukung Geolocation API.';
            errorMessageElem.classList.remove('hidden');
        }
    };

    // Panggil fungsi IP saat halaman dimuat
    trackIP();

    // Event listener untuk tombol GPS
    getGeoLocationButton.addEventListener('click', getBrowserLocation);
});=