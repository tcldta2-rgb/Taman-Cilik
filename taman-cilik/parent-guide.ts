import { CategoryId } from "@/types/curriculum";

/**
 * Panduan untuk orang tua: tujuan belajar tiap kategori dan kegiatan sederhana
 * yang bisa dilakukan bersama anak di luar layar.
 * Bukan penilaian perkembangan klinis; hanya ide bermain bersama.
 */
export interface ParentGuideEntry {
  objective: string;
  offlineActivities: string[];
}

export const PARENT_GUIDE: Record<CategoryId, ParentGuideEntry> = {
  numbers: {
    objective: "Mengenal angka, menghitung benda satu per satu, dan membandingkan jumlah.",
    offlineActivities: [
      "Hitung tiga buah di dapur sambil menyentuhnya satu per satu.",
      "Bagi camilan sama banyak untuk dua boneka.",
      "Cari dua sendok dan tiga piring di meja makan.",
    ],
  },
  literacy: {
    objective:
      "Menyimak, menambah kosakata, mengenal bunyi dan huruf lewat cerita. Anak tidak perlu menghafal semua huruf.",
    offlineActivities: [
      "Sebutkan tiga nama hewan lalu tirukan suaranya bersama.",
      "Baca buku bergambar sambil menunjuk gambar dan menanyakan isinya.",
      "Cari benda di rumah yang namanya berawalan huruf A.",
    ],
  },
  "shapes-colors": {
    objective: "Mengenal warna, bentuk, ukuran, dan posisi benda.",
    offlineActivities: [
      "Cari dua benda berbentuk lingkaran di rumah.",
      "Pilah mainan menurut warnanya ke dalam kotak.",
      "Bandingkan sendok besar dan sendok kecil.",
    ],
  },
  logic: {
    objective: "Berpikir visual, mencocokkan, memilah, dan memecahkan masalah sederhana.",
    offlineActivities: [
      "Sembunyikan satu dari tiga mainan, lalu tanya mana yang hilang.",
      "Susun puzzle sederhana bersama-sama.",
      "Tanyakan, Apa yang kita bawa kalau hujan turun?",
    ],
  },
  patterns: {
    objective: "Mengenali pola berulang, urutan kegiatan, dan konsep waktu sederhana.",
    offlineActivities: [
      "Buat pola tepuk, tepuk, hentak bersama.",
      "Susun manik atau balok dengan pola merah, biru, merah, biru.",
      "Ceritakan urutan kegiatan pagi hari dari bangun tidur.",
    ],
  },
  "fine-motor": {
    objective: "Melatih koordinasi mata dan tangan, kekuatan jari, dan gerakan menggambar dasar.",
    offlineActivities: [
      "Gambar lingkaran bersama di kertas atau di atas pasir.",
      "Jepit pom-pom atau kacang besar ke dalam mangkuk dengan jari.",
      "Susun balok warna menjadi menara.",
    ],
  },
  "my-world": {
    objective: "Mengenal diri, lingkungan sekitar, kebiasaan sehat, dan keselamatan.",
    offlineActivities: [
      "Latih cuci tangan dengan sabun sambil menyanyikan lagu pendek.",
      "Sebutkan tiga pekerjaan yang kalian lihat hari ini.",
      "Tanam biji kacang di gelas bening dan amati tiap hari.",
    ],
  },
  emotions: {
    objective:
      "Mengenali dan mengungkapkan perasaan, belajar empati, berbagi, dan bergiliran. Semua perasaan boleh dirasakan.",
    offlineActivities: [
      "Tanyakan, Kamu merasa apa sekarang? Terima jawabannya dengan tenang.",
      "Main gulirkan bola bergiliran dengan anak.",
      "Latih tarik napas pelan bersama saat suasana tenang.",
    ],
  },
};
