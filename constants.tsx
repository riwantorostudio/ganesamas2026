
import { Book, Testimonial } from './types';

export const LOGO_URL = "https://i.imgur.com/e2VIuxo.png";

export const BOOKS: Book[] = [
  {
    id: '1',
    title: 'Mengenal Diri',
    author: 'Nyoman Lisnawa',
    category: 'Literasi',
    price: 85000,
    rating: 5.0,
    // Fix: Changed cover_image to coverImage to match Book interface definition
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400&h=600',
    description: 'Buku ini merupakan kumpulan tulisan tentang pengalaman, perjalanan, dan rasa yang didapat penulis dalam proses mengenal diri.',
    publisher: 'PT. Percetakan Bali',
    // Fix: Changed published_date to publishedDate to match Book interface definition
    publishedDate: '2024',
    pages: 121,
    isbn: '978-623-0000-00-0',
    type: 'Paperback'
  },
  {
    id: '2',
    title: 'Filosofi Teras',
    author: 'Henry Manampiring',
    category: 'Self-Help',
    price: 98000,
    rating: 4.9,
    // Fix: Changed cover_image to coverImage to match Book interface definition
    coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400&h=600',
    description: 'Sebuah buku yang memperkenalkan Stoisisme kepada pembaca Indonesia.',
    publisher: 'Kompas Penerbit Buku',
    // Fix: Changed published_date to publishedDate to match Book interface definition
    publishedDate: '2019',
    pages: 320,
    isbn: '978-602-412-518-9',
    type: 'Paperback'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Budi Santoso',
    role: 'Mitra Sekolah',
    content: 'Ganesa Mas sebagai distributor menyediakan kebutuhan buku pengadaan kami dengan sangat profesional dan tepat waktu.',
    avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 't2',
    name: 'Ni Luh Putu',
    role: 'Guru SD di Bali',
    content: 'Sangat terbantu dengan koleksi alat tulis dan buku pegangan guru yang lengkap. Pengiriman ke sekolah kami selalu lancar.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 't3',
    name: 'Ahmad Fauzi',
    role: 'Pemilik Toko Buku',
    content: 'Sudah bertahun-tahun berlangganan di Ganesa Mas. Harga distributornya sangat kompetitif dan pelayanannya luar biasa.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 't4',
    name: 'Siti Aminah',
    role: 'Kepala Perpustakaan',
    content: 'Buku-buku terbitan Ganesa Mas memiliki kualitas cetak yang premium dan konten literasi yang sangat mendidik untuk siswa.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 't5',
    name: 'I Made Wiguna',
    role: 'Penulis Lokal',
    content: 'Sebagai penulis, saya merasa sangat dihargai. Proses penerbitan buku saya dilakukan secara profesional dan transparan.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 't6',
    name: 'Dewa Ayu',
    role: 'Orang Tua Siswa',
    content: 'Belanja perlengkapan sekolah anak jadi praktis lewat katalog online. Barangnya asli, kualitas bagus, dan harganya jujur.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

export const SEO_DEFAULTS = {
  title: 'Ganesa Mas - Distributor & Penerbit Buku Premium',
  description: 'Layanan distribusi buku terpercaya dan penerbitan karya literasi berkualitas hanya di Ganesa Mas.',
  siteName: 'Ganesa Mas'
};
