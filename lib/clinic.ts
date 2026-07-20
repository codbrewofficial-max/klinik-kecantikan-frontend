import type {
  BeforeAfterEntry,
  FaqItem,
  Testimonial,
  Treatment,
  WhyBenefit,
} from "./types";

export const treatments: Treatment[] = [
  {
    slug: "konsultasi-kulit",
    category: "Konsultasi",
    title: "Konsultasi Kulit Personal",
    summary:
      "Sesi awal untuk memahami kondisi kulit Anda sebelum penentuan treatment. Dilakukan langsung dengan dokter.",
    price_from: 50000,
    duration: "30 - 45 menit",
    detail:
      "Setiap perjalanan perawatan di Radia Aesthetic dimulai dari sini. Dokter meninjau riwayat kulit, kebiasaan harian, dan concern yang Anda rasakan, lalu menyusun rekomendasi yang disesuaikan — bukan paket baku. Hasil konsultasi dicatat sebagai titik awal progress Anda.",
  },
  {
    slug: "facial-treatment",
    category: "Facial",
    title: "Facial Treatment Dasar & Hydrating",
    summary:
      "Pembersihan pori, eksfoliasi ringan, dan hidrasi untuk kulit yang terasa lelah atau dehidrasi.",
    price_from: 150000,
    duration: "60 menit",
    detail:
      "Treatment facial yang tenang dan terukur: pembersihan mendalam, pengelupasan sel kulit mati secara lembut, serta masker hidrasi. Cocok sebagai perawatan rutin pemeliharaan kulit. Rekomendasi jenis facial disesuaikan setelah konsultasi.",
  },
  {
    slug: "acne-therapy",
    category: "Acne Therapy",
    title: "Acne & Scar Therapy",
    summary:
      "Penanganan jerawat aktif dan bantuan perbaikan tampilan bekas jerawat secara bertahap.",
    price_from: 200000,
    duration: "60 - 90 menit",
    detail:
      "Pendekatan bertahap untuk jerawat dan bekasnya: dari penanganan komedonal hingga perawatan yang membantu memperbaiki tampilan tekstur kulit. Kami menghindari janji hasil instan; progress dicatat tiap kunjungan agar perubahan terlihat terukur.",
  },
  {
    slug: "chemical-peel-ringan",
    category: "Chemical Peel",
    title: "Chemical Peel Ringan",
    summary:
      "Pengelupasan lapisan kulit terluar dengan asam buah/ringan untuk membantu meremajakan tampilan kulit.",
    price_from: 300000,
    duration: "45 - 60 menit",
    detail:
      "Chemical peel dengan konsentrasi ringan (AHA/BHA) yang membantu mengangkat sel kulit mati dan meratakan tampilan warna kulit. Dilakukan oleh tenaga medis dengan protokol keamanan. Estimasi harga tergantung jenis dan kebutuhan kulit setelah konsultasi.",
  },
  {
    slug: "glow-treatment",
    category: "Glow Treatment",
    title: "Glow & Brightening Treatment",
    summary:
      "Perawatan untuk membantu kulit tampak lebih segar dan merata, mengatasi kesan kusam.",
    price_from: 250000,
    duration: "60 menit",
    detail:
      "Rangkaian perawatan yang membantu mengurangi kesan kusam dan meratakan tone kulit. Hasil bervariasi tiap individu; bukan proses pemutihan agresif, melainkan pencerahan tampilan alami yang dijaga dengan rutin.",
  },
  {
    slug: "paket-bulanan",
    category: "Paket",
    title: "Paket Bulanan (4x Kunjungan)",
    summary:
      "Program perawatan rutin 4x kunjungan dalam sebulan dengan pantauan progress dokter.",
    price_from: 1000000,
    duration: "4x kunjungan",
    detail:
      "Untuk Anda yang ingin hasil lebih konsisten, paket bulanan mencakup empat kunjungan dengan kombinasi treatment yang disesuaikan kondisi kulit dari waktu ke waktu. Harga mulai dari Rp1.000.000, tergantung susunan treatment.",
  },
];

export const treatmentCategories: string[] = [
  "Konsultasi",
  "Facial",
  "Acne Therapy",
  "Chemical Peel",
  "Glow Treatment",
  "Paket",
];

export const faqs: FaqItem[] = [
  {
    q: "Apakah treatment di Radia Aesthetic aman untuk semua jenis kulit?",
    a: "Kami selalu memulai dengan konsultasi untuk menyesuaikan treatment dengan kondisi kulit Anda. Beberapa treatment mungkin tidak direkomendasikan untuk kondisi tertentu (misal kulit sangat sensitif atau sedang iritasi aktif). Rekomendasi diberikan setelah pemeriksaan, bukan asumsi.",
  },
  {
    q: "Bagaimana proses konsultasinya berlangsung?",
    a: "Konsultasi berlangsung 30–45 menit bersama dokter. Kami menanyakan riwayat kulit, rutinitas harian, dan concern Anda, lalu menjelaskan opsi treatment dalam bahasa yang mudah dipahami. Tidak ada hard-selling — keputusan sepenuhnya ada di tangan Anda.",
  },
  {
    q: "Apakah ada masa pemulihan (downtime) setelah treatment?",
    a: "Sebagian besar treatment wajah dasar tidak membutuhkan downtime signifikan. Untuk chemical peel ringan, Anda mungkin merasakan kemerahan ringan selama beberapa jam. Kami selalu menjelaskan estimasi recovery sebelum treatment dimulai.",
  },
  {
    q: "Berapa kisaran biayanya?",
    a: "Konsultasi awal mulai Rp50.000, facial Rp150.000–350.000, chemical peel Rp300.000–600.000, dan paket bulanan mulai Rp1.000.000. Angka di atas adalah estimasi; harga final disesuaikan setelah konsultasi.",
  },
  {
    q: "Bagaimana cara membuat janji?",
    a: "Anda dapat mengisi formulir konsultasi di halaman Kontak, lalu kami akan meneruskan ke WhatsApp untuk konfirmasi jadwal. Klinik buka Selasa–Minggu, 10:00–19:00 WIB.",
  },
  {
    q: "Di mana lokasi klinik dan apakah mudah dijangkau?",
    a: "Kami berada di Jl. Gejayan (Affandi) No. 12, Sleman, Yogyakarta — area yang mudah dijangkau dengan kendaraan umum maupun pribadi. Tim kami akan mengirimkan detail arah saat Anda melakukan booking.",
  },
];

export const beforeAfter: BeforeAfterEntry[] = [
  {
    slug: "ba-jerawat",
    concern: "Jerawat & Bekas Jerawat",
    note: "Ilustrasi perbaikan tampilan tekstur kulit melalui acne therapy bertahap selama beberapa kunjungan.",
    before: "/images/ba-acne-before.jpg",
    after: "/images/ba-acne-after.jpg",
  },
  {
    slug: "ba-kusam",
    concern: "Kulit Kusam",
    note: "Ilustrasi tampilan lebih segar setelah glow & brightening treatment rutin.",
    before: "/images/ba-dull-before.jpg",
    after: "/images/ba-dull-after.jpg",
  },
  {
    slug: "ba-penuaan",
    concern: "Tanda Penuaan Dini",
    note: "Ilustrasi perbaikan tampilan garis halus melalui perawatan hidrasi dan peel ringan.",
    before: "/images/ba-aging-before.jpg",
    after: "/images/ba-aging-after.jpg",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Laras",
    role: "Mahasiswi, Yogyakarta",
    quote:
      "Awalnya ragu karena banyak klinik yang langsung tawarin paket mahal. Di Radia saya malah diajak paham dulu kondisi kulit saya. Tenang banget suasannya.",
  },
  {
    name: "Bima",
    role: "Profesional muda",
    quote:
      "Dokter jelasin tiap step pakai bahasa yang gampang dimengerti. Saya nggak merasa diburu-buru beli treatment.",
  },
  {
    name: "Sinta",
    role: "Ibu rumah tangga",
    quote:
      "Progress saya dicatat tiap kunjungan, jadi saya bisa lihat sendiri perubahannya. Rasanya diperlakukan sebagai pasien, bukan target penjualan.",
  },
];

export const whyBenefits: WhyBenefit[] = [
  {
    title: "Tampil di pencarian Google",
    body: "Website ini ramah SEO sehingga calon klien yang mencari layanan serupa di Yogyakarta bisa menemukan Anda secara organik, bukan cuma dari stories.",
  },
  {
    title: "Kesan profesional & terpercaya",
    body: "Tampilan yang rapi dan terstruktur memberi kesan klinik etstetika yang kredibel — membangun kepercayaan sebelum klien langkah ke dalam.",
  },
  {
    title: "Lead WhatsApp otomatis",
    body: "Setiap tombol dan formulir mengarah ke WhatsApp dengan pesan yang sudah terisi. Calon klien tinggal kirim, Anda tinggal balas.",
  },
  {
    title: "Mobile-friendly",
    body: "Mayoritas calon klien mencari lewat HP. Tampilan dioptimalkan untuk layar kecil dengan navigasi yang nyaman satu tangan.",
  },
  {
    title: "Dasar analytics",
    body: "Siap terhubung dengan Google Analytics & Tag Manager untuk memahami dari mana pengunjung datang dan halaman apa yang menarik.",
  },
  {
    title: "Jalur upgrade",
    body: "Website ini adalah fondasi. Kebutuhan seperti booking online, blog, hingga panel admin bisa ditambahkan seiring usaha berkembang.",
  },
];
