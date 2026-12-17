// =========================================================
// CONFIG.JS - PENGHUBUNG GITHUB PAGES KE GOOGLE APPS SCRIPT
// =========================================================

// GANTI URL DI BAWAH INI DENGAN URL WEB APP (/exec) DARI TAHAP 1
const GAS_API_URL = "https://script.google.com/macros/s/AKfycbwxoR0nMk2xqi35BvZVbPi5UDxkiVXJyhUveCyMjL_5ltsilAVfF8siC1v6ur5m1yls/exec";

/**
 * Fungsi penghubung standar dari GitHub Pages ke Kode.gs
 * Menggunakan text/plain agar bebas blokir CORS browser.
 */
async function callGasApi(action, payload = {}) {
  if (!GAS_API_URL || GAS_API_URL.includes("https://script.google.com/macros/s/AKfycbwxoR0nMk2xqi35BvZVbPi5UDxkiVXJyhUveCyMjL_5ltsilAVfF8siC1v6ur5m1yls/exec")) {
    throw new Error("URL Web App GAS belum diisi pada file config.js.");
  }

  let response;
  try {
    response = await fetch(GAS_API_URL, {
      method: "POST",
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: action,
        payload: payload
      })
    });
  } catch (networkErr) {
    throw new Error("Gagal terhubung ke server. Periksa koneksi internet Anda atau pastikan Deployment GAS diatur ke 'Siapa saja (Anyone)'.");
  }

  if (!response.ok) {
    throw new Error("Server mengembalikan status error (HTTP " + response.status + ").");
  }

  let json;
  try {
    json = await response.json();
  } catch (parseErr) {
    throw new Error("Respons server tidak valid. Pastikan URL di config.js berakhiran /exec dan akses Deployment diatur ke 'Siapa saja'.");
  }

  if (!json.ok) {
    throw new Error(json.message || "Terjadi kesalahan saat memproses permintaan di server.");
  }

  return json.result;
}
