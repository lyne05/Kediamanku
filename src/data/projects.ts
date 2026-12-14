type ProjectStoryBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'image'; src: string; alt: string };

type Project = {
  slug: string;
  title: string;
  tags: string[];
  meta: string;
  location: string;
  image: string;
  story: ProjectStoryBlock[];
  architecture: string;
};

export const projects: Project[] = [
  {
    slug: 'the-villas-moi',
    title: 'The Villas (MOI)',
    tags: ['interior', 'apartemen'],
    meta: 'Interior · Apartemen',
    location: 'Apartemen Kelapa Gading Square',
    image: 'projects/the-villas/the-villas-07.jpg',
    story: [
      { type: 'paragraph', text: 'Di The Villas, Apartemen Kelapa Gading Square, klien meminta pembuatan dapur dan kamar mandi yang selaras dengan karakter hunian. Penataan kedua area ini dirancang agar nyaman digunakan sehari-hari, dengan pilihan material dan detail yang terasa menyatu.' },
      { type: 'paragraph', text: 'Proses pengerjaan dimulai dari persiapan area dan pemasangan lantai, kemudian berlanjut pada pemotongan serta pemasangan countertop batu. Setelah itu, tim merapikan detail permukaan dan memasang kabinet dapur hingga komposisi ruang mulai terbentuk.' },
      { type: 'image', src: '/images/projects/the-villas/the-villas-05.jpg', alt: 'Persiapan area interior The Villas sebelum pemasangan' },
      { type: 'image', src: '/images/projects/the-villas/the-villas-02.jpg', alt: 'Pemasangan dan perataan lantai kamar mandi The Villas' },
      { type: 'image', src: '/images/projects/the-villas/the-villas-03.jpg', alt: 'Pengerjaan countertop batu untuk dapur The Villas' },
      { type: 'image', src: '/images/projects/the-villas/the-villas-06.jpg', alt: 'Pemeriksaan detail finishing permukaan batu' },
      { type: 'image', src: '/images/projects/the-villas/the-villas-04.jpg', alt: 'Perakitan kabinet dan island dapur The Villas' },
      { type: 'paragraph', text: 'Hasil akhirnya menghadirkan dapur dengan kabinet hitam, peralatan tanam, dan countertop batu berpola tegas sebagai pusat perhatian. Kamar mandi tampil dengan permukaan abu-abu, bidang kaca, serta detail metal yang bersih; pilihan material tersebut menjaga kedua area terasa modern dan serasi.' }
    ],
    architecture: ''
  },
  {
    slug: 'lexington-residence',
    title: 'Lexington Residence',
    tags: ['interior', 'apartemen'],
    meta: 'Interior · Apartemen',
    location: 'Jl. Deplu Raya, Bintaro, Kec. Pesanggrahan, Jakarta Selatan',
    image: 'projects/lexington/lexington-05.jpg',
    story: [
      { type: 'paragraph', text: 'Di Lexington Residence, Jl. Deplu Raya, Bintaro, fokus pengerjaan yang terlihat adalah penataan wardrobe dan kabinet built-in. Komposisi ini menghadirkan area gantung, rak, dan laci dalam susunan yang terpadu, sehingga kebutuhan penyimpanan sehari-hari lebih teratur.' },
      { type: 'paragraph', text: 'Perpaduan panel bernuansa kayu dengan kabinet biru keabuan memberi kontras yang lembut pada tampilan lemari. Rekaman memperlihatkan proses pemasangan hingga tampilan akhir, termasuk kabinet tinggi yang menjadi bagian utama interior.' }
    ],
    architecture: 'Dokumentasi berfokus pada pekerjaan interior; fasad atau desain arsitektur bangunan tidak terlihat.'
  },
  {
    slug: 'kingland-avenue',
    title: 'Kingland Avenue',
    tags: ['interior', 'apartemen'],
    meta: 'Interior · Apartemen',
    location: 'Kingland Avenue',
    image: 'projects/kingland-avenue/photo-1.jpeg',
    story: [
      { type: 'paragraph', text: 'Pembaruan interior di Kingland Avenue berangkat dari kondisi apartemen sebelum penataan. Area utama dirancang agar kegiatan makan, bersantai, dan beristirahat dapat terhubung dengan lebih nyaman dalam satu alur ruang.' },
      { type: 'paragraph', text: 'Panel dinding, console rendah, bangku built-in, serta area makan membentuk komposisi ruang yang lebih utuh. Tangga dan mezzanine memanfaatkan ruang vertikal, sementara dokumentasi before–after memperlihatkan perubahan suasana apartemen setelah pengerjaan.' }
    ],
    architecture: 'Video tidak menampilkan fasad atau eksterior; tangga dan mezzanine terlihat sebagai elemen interior.'
  },
  {
    slug: 'kemang-village-the-cosmopolitan',
    title: 'Kemang Village — The Cosmopolitan',
    tags: ['interior', 'apartemen'],
    meta: 'Interior · Apartemen',
    location: 'Kemang Village Residences, The Cosmopolitan',
    image: 'projects/kemang-village/photo-19.jpeg',
    story: [
      { type: 'paragraph', text: 'Berlokasi di Kemang Village Residences, The Cosmopolitan, proyek ini menyatukan rencana dan pelaksanaan beberapa area apartemen. Dapur, kamar mandi, dan kamar anak ditata dengan mempertimbangkan kebutuhan aktivitas yang berbeda di setiap ruang.' },
      { type: 'paragraph', text: 'Kitchen set berwarna biru tua menjadi aksen yang kuat, dilengkapi permukaan kerja dan rak terbuka. Dokumentasi juga memperlihatkan vanity dan kamar mandi, serta wallpaper pada kamar anak yang memberi sentuhan lebih personal.' }
    ],
    architecture: 'Video berfokus pada desain dan pengerjaan interior; pekerjaan eksterior tidak terlihat.'
  },
  {
    slug: 'pondok-indah-residence',
    title: 'Pondok Indah Residence',
    tags: ['interior', 'apartemen'],
    meta: 'Interior · Apartemen',
    location: 'Apartemen Pondok Indah Residence',
    image: 'projects/pondok-indah/photo-1.jpeg',
    story: [
      { type: 'paragraph', text: 'Di Apartemen Pondok Indah Residence, proses yang terekam mencakup pemilihan warna dinding dan penataan dapur serta area makan. Arah desainnya menjaga kedua area terasa padu, dengan nuansa yang ringan dan nyaman dipandang.' },
      { type: 'paragraph', text: 'Kabinet putih dan countertop membentuk dapur yang bersih secara visual, sedangkan meja makan dan lampu gantung memberi penanda suasana tersendiri pada area berkumpul. Rekaman menunjukkan tahapan pengerjaan hingga tampilan ruang yang telah ditata.' }
    ],
    architecture: 'Dokumentasi berfokus pada interior apartemen; pekerjaan eksterior atau desain bangunan tidak terlihat.'
  },
  {
    slug: 'lyndon-navapark-bsd',
    title: 'Lyndon Navapark BSD',
    tags: ['arsitektur', 'rumah'],
    meta: 'Arsitektur · Rumah',
    location: 'Lyndon Navapark BSD',
    image: 'projects/lyndon-navapark/photo-3.jpeg',
    story: [
      { type: 'paragraph', text: 'Pekerjaan di Lyndon Navapark BSD memperlihatkan proses rumah sejak pembahasan gambar di lokasi. Tahap perencanaan dan koordinasi lapangan membantu menyelaraskan detail pekerjaan sebelum elemen-elemen ruang dipasang.' },
      { type: 'paragraph', text: 'Rekaman menunjukkan pembuatan jendela, instalasi plumbing, pengerjaan plafon, dan pemasangan lantai. Rangkaian pekerjaan ini mencakup elemen bangunan sekaligus finishing interior yang membentuk kesiapan ruang.' }
    ],
    architecture: 'Pembuatan jendela dan pembahasan gambar di lokasi terlihat; pekerjaan plafon, lantai, dan plumbing juga terekam.'
  },
  {
    slug: 'apartemen-wesling-kedoya',
    title: 'Apartemen Wesling Kedoya',
    tags: ['interior', 'apartemen'],
    meta: 'Interior · Apartemen',
    location: 'Apartemen Wesling Kedoya',
    image: 'projects/wesling/photo-7.jpeg',
    story: [
      { type: 'paragraph', text: 'Kitchen set menjadi fokus pengerjaan di Apartemen Wesling Kedoya. Rencana dan pembahasan di lokasi diterjemahkan menjadi dapur yang terang dengan alur kerja yang terpusat pada countertop dan island.' },
      { type: 'paragraph', text: 'Kabinet putih, backsplash bermotif batu, serta rak terbuka menyusun tampilan dapur dengan kontras material yang halus. Video juga memperlihatkan instalasi listrik dan proses pemasangan sebelum hasil akhirnya ditampilkan.' }
    ],
    architecture: 'Pekerjaan interior dan instalasi listrik terlihat; pekerjaan eksterior tidak tampak dalam video.'
  },
  {
    slug: 'dpr-ri',
    title: 'DPR-RI',
    tags: ['interior'],
    meta: 'Interior · Institusi',
    location: 'Komisi IV DPR-RI, Jakarta',
    image: 'projects/dpr-ri/thumbnail.jpg',
    story: [
      { type: 'paragraph', text: 'Proyek interior Komisi IV DPR-RI memadukan panel kayu vertikal, permukaan bermotif batu, dan pencahayaan hangat. Dokumentasi memperlihatkan proses pemasangan serta penyempurnaan detail dinding di lapangan.' },
      { type: 'paragraph', text: 'Panel bercahaya dan aksen material membentuk karakter ruang yang rapi dan berwibawa. Foto-foto menampilkan pekerjaan yang masih berlangsung, dari pemasangan panel hingga penataan detail pencahayaan.' }
    ],
    architecture: 'Video hanya menunjukkan pekerjaan interior; pekerjaan eksterior atau desain arsitektur tidak terlihat.'
  }
];
