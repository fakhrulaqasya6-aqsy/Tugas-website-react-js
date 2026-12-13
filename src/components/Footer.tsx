export interface FooterProps {
  brandName: string;
  year: number;
  instagramHandle: string;
}

export function Footer({ brandName, year, instagramHandle }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>{brandName}</h4>
            <p>
              Merangkai cita rasa kopi Nusantara dan gula aren organik menjadi
              minuman favorit harian seluruh Indonesia.
            </p>
          </div>

          <div>
            <h4>Navigasi</h4>
            <a href="#beranda">Beranda</a>
            <a href="#menu">Daftar Menu</a>
            <a href="#cerita">Cerita Kami</a>
            <a href="#outlet">Lokasi Outlet</a>
          </div>

          <div>
            <h4>Hubungi Kami</h4>
            <p>Instagram: {instagramHandle}</p>
            <p>Email: halo@kopikenangan-cafe.id</p>
            <p>Jam Layanan: 07.00 – 22.00 WIB</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {brandName}. Dibuat dengan React + TypeScript.
          </span>
          <span>100% Biji Kopi Lokal Indonesia</span>
        </div>
      </div>
    </footer>
  );
}
