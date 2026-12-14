export type ServicePage = {path:string;category:string;label:string;heading:string;accent:string;description:string;image:string;scope:[string,string,string][];examples:{slug:string;work:string;detail:string}[];related:string[];note:string;projectIntro:string};
export const servicePages:Record<string,ServicePage> = {
  "jasa-interior-rumah": {
    "path": "/interior/jasa-interior-rumah",
    "category": "interior",
    "label": "Interior Rumah",
    "heading": "Dari ruang kosong,",
    "accent": "menjadi rumah Anda.",
    "description": "Desain dan pengerjaan interior yang menyatukan kebutuhan, karakter, dan kenyamanan rumah Anda.",
    "image": "hero-living-wide-hd.jpeg",
    "scope": [
      [
        "Tata ruang & desain",
        "Menata fungsi ruang, alur aktivitas, dan arah visual interior.",
        "living-detail.jpeg"
      ],
      [
        "Furnitur custom",
        "Kitchen set, wardrobe, kabinet TV, dan penyimpanan sesuai ukuran ruang.",
        "wardrobe-full-hd.jpeg"
      ],
      [
        "Produksi & pemasangan",
        "Menerjemahkan detail desain menjadi interior yang siap digunakan.",
        "craft-detail.jpeg"
      ]
    ],
    "examples": [
      {
        "slug": "apartemen-wesling-kedoya",
        "work": "Kitchen set & island",
        "detail": "Kabinet putih, countertop, dan rak terbuka untuk area dapur."
      },
      {
        "slug": "lexington-residence",
        "work": "Wardrobe & kabinet built-in",
        "detail": "Area gantung, rak, dan laci dalam satu susunan penyimpanan."
      },
      {
        "slug": "kingland-avenue",
        "work": "Area makan & furnitur built-in",
        "detail": "Panel dinding, console rendah, dan bangku built-in."
      }
    ],
    "related": [
      "jasa-kitchen-set",
      "jasa-wardrobe",
      "jasa-interior-kamar-tidur"
    ],
    "note": "Interior yang mengikuti cara Anda tinggal.",
    "projectIntro": "Contoh pekerjaan interior dari proyek apartemen Kediamanku."
  },
  "jasa-interior-apartemen": {
    "path": "/interior/jasa-interior-apartemen",
    "category": "interior",
    "label": "Interior Apartemen",
    "heading": "Ruang yang terbatas,",
    "accent": "kemungkinan yang luas.",
    "description": "Interior apartemen dengan tata letak dan furnitur custom untuk memanfaatkan setiap sudut.",
    "image": "living-wide-hd.jpeg",
    "scope": [
      [
        "Tata ruang efisien",
        "Menghubungkan area makan, bersantai, dan beristirahat dalam alur yang nyaman.",
        "living-sage.jpeg"
      ],
      [
        "Penyimpanan terintegrasi",
        "Kabinet dan furnitur built-in disesuaikan dengan ukuran serta aktivitas penghuni.",
        "wardrobe-full-hd.jpeg"
      ],
      [
        "Pengerjaan interior",
        "Detail material, produksi, dan pemasangan dibahas sesuai lingkup pekerjaan.",
        "craft-detail.jpeg"
      ]
    ],
    "examples": [
      {
        "slug": "kingland-avenue",
        "work": "Area makan & furnitur built-in",
        "detail": "Panel dinding, console rendah, dan bangku built-in."
      },
      {
        "slug": "lexington-residence",
        "work": "Wardrobe & kabinet built-in",
        "detail": "Area gantung, rak, dan laci dalam satu susunan penyimpanan."
      },
      {
        "slug": "kemang-village-the-cosmopolitan",
        "work": "Dapur, kamar mandi & kamar anak",
        "detail": "Penataan beberapa area apartemen dengan kebutuhan yang berbeda."
      }
    ],
    "related": [
      "jasa-kitchen-set",
      "jasa-wardrobe",
      "jasa-interior-kamar-tidur"
    ],
    "note": "Maksimalkan setiap sudut apartemen.",
    "projectIntro": "Contoh pekerjaan yang terdokumentasi dalam proyek Kediamanku."
  },
  "jasa-kitchen-set": {
    "path": "/interior/jasa-kitchen-set",
    "category": "interior",
    "label": "Kitchen Set",
    "heading": "Dapur yang tertata,",
    "accent": "untuk keseharian Anda.",
    "description": "Kitchen set custom yang menyatukan alur memasak, kebutuhan penyimpanan, dan karakter rumah.",
    "image": "kitchen-wide-hd.jpeg",
    "scope": [
      [
        "Layout dapur",
        "Penempatan area cuci, persiapan, dan memasak mengikuti kondisi ruang.",
        "kitchen-natural.jpeg"
      ],
      [
        "Kabinet & material",
        "Susunan kabinet, countertop, dan finishing dibahas sesuai kebutuhan.",
        "kitchen-marble-hd.jpeg"
      ],
      [
        "Produksi & instalasi",
        "Pembuatan serta pemasangan kabinet mengacu pada detail yang disepakati.",
        "craft-detail.jpeg"
      ]
    ],
    "examples": [
      {
        "slug": "apartemen-wesling-kedoya",
        "work": "Kitchen set & island",
        "detail": "Kabinet putih, countertop, dan rak terbuka untuk area dapur."
      },
      {
        "slug": "the-villas-moi",
        "work": "Kabinet dapur & countertop",
        "detail": "Kabinet hitam dan pengerjaan countertop batu untuk dapur."
      },
      {
        "slug": "pondok-indah-residence",
        "work": "Dapur & area makan",
        "detail": "Kabinet putih, countertop, dan penataan area makan."
      }
    ],
    "related": [
      "jasa-wardrobe",
      "jasa-interior-kamar-tidur"
    ],
    "note": "Dapur yang mengikuti cara Anda memasak.",
    "projectIntro": "Contoh pekerjaan yang terdokumentasi dalam proyek Kediamanku."
  },
  "jasa-wardrobe": {
    "path": "/interior/jasa-wardrobe",
    "category": "interior",
    "label": "Wardrobe",
    "heading": "Semua punya tempat.",
    "accent": "Semuanya terasa rapi.",
    "description": "Lemari pakaian custom dengan susunan gantung, rak, dan laci sesuai kebiasaan Anda.",
    "image": "wardrobe-full-hd.jpeg",
    "scope": [
      [
        "Susunan penyimpanan",
        "Proporsi area gantung, rak, dan laci mengikuti barang yang Anda simpan.",
        "wardrobe-detail.jpeg"
      ],
      [
        "Ukuran & tampilan",
        "Dimensi, pintu, dan finishing lemari diselaraskan dengan interior ruang.",
        "wardrobe-rattan.jpeg"
      ],
      [
        "Pembuatan & pemasangan",
        "Wardrobe diproduksi dan dipasang berdasarkan ukuran serta detail desain.",
        "craft-detail.jpeg"
      ]
    ],
    "examples": [
      {
        "slug": "lexington-residence",
        "work": "Wardrobe & kabinet built-in",
        "detail": "Area gantung, rak, dan laci dalam satu susunan penyimpanan."
      }
    ],
    "related": [
      "jasa-kitchen-set",
      "jasa-interior-kamar-tidur"
    ],
    "note": "Penyimpanan yang pas untuk kebutuhan Anda.",
    "projectIntro": "Contoh pekerjaan yang terdokumentasi dalam proyek Kediamanku."
  },
  "jasa-interior-kamar-tidur": {
    "path": "/interior/jasa-interior-kamar-tidur",
    "category": "interior",
    "label": "Kamar Tidur",
    "heading": "Tempat beristirahat,",
    "accent": "dengan sentuhan Anda.",
    "description": "Interior kamar tidur yang memadukan kenyamanan, furnitur, dan penyimpanan dalam satu ruang.",
    "image": "bedroom-classic-hd.jpeg",
    "scope": [
      [
        "Tata letak kamar",
        "Menata posisi tempat tidur dan furnitur agar ruang nyaman digunakan.",
        "bedroom-suite.jpeg"
      ],
      [
        "Furnitur personal",
        "Headboard, nakas, dan meja rias dirancang sesuai kebutuhan ruang.",
        "hero-bedroom.jpeg"
      ],
      [
        "Detail & suasana",
        "Warna, panel, dan pencahayaan diselaraskan dengan karakter penghuni.",
        "kids-room.jpeg"
      ]
    ],
    "examples": [
      {
        "slug": "kemang-village-the-cosmopolitan",
        "work": "Penataan kamar anak",
        "detail": "Wallpaper pada kamar anak memberi sentuhan personal pada interior apartemen."
      }
    ],
    "related": [
      "jasa-kitchen-set",
      "jasa-wardrobe"
    ],
    "note": "Ruang istirahat dengan detail personal.",
    "projectIntro": "Contoh pekerjaan yang terdokumentasi dalam proyek Kediamanku."
  },
  "jasa-arsitek-rumah": {
    "path": "/arsitektur/jasa-arsitek-rumah",
    "category": "arsitektur",
    "label": "Arsitek & Desain Rumah",
    "heading": "Berawal dari kebutuhan,",
    "accent": "menjadi sebuah kediaman.",
    "description": "Perencanaan rumah yang mempertimbangkan fungsi, bentuk bangunan, dan kenyamanan sehari-hari.",
    "image": "service-architecture-hd.jpeg",
    "scope": [
      [
        "Tata ruang rumah",
        "Menyusun hubungan antar-ruang sesuai aktivitas dan kebutuhan penghuni.",
        "studio-wide-hd.jpeg"
      ],
      [
        "Bentuk & bukaan",
        "Mempelajari proporsi bangunan, arah cahaya, dan hubungan ruang dalam dengan luar.",
        "residence.jpg"
      ],
      [
        "Detail perencanaan",
        "Gambar dan pilihan material menjadi bahan koordinasi sebelum pelaksanaan.",
        "studio-desk.jpeg"
      ]
    ],
    "examples": [
      {
        "slug": "lyndon-navapark-bsd",
        "work": "Koordinasi & pekerjaan rumah",
        "detail": "Pembahasan gambar di lokasi, pembuatan jendela, plumbing, plafon, dan lantai."
      }
    ],
    "related": [
      "jasa-renovasi-rumah",
      "jasa-desain-fasad-rumah"
    ],
    "note": "Perencanaan rumah dari ruang hingga bentuk.",
    "projectIntro": "Contoh pekerjaan yang terdokumentasi dalam proyek Kediamanku."
  },
  "jasa-renovasi-rumah": {
    "path": "/arsitektur/jasa-renovasi-rumah",
    "category": "arsitektur",
    "label": "Renovasi Rumah",
    "heading": "Rumah yang Anda kenal,",
    "accent": "untuk kebutuhan yang baru.",
    "description": "Penataan kembali hunian dimulai dari kondisi yang ada, prioritas ruang, dan lingkup pekerjaan.",
    "image": "service-renovation.jpeg",
    "scope": [
      [
        "Tinjau kondisi ruang",
        "Kondisi bangunan dan kebutuhan perubahan dibahas sebelum menentukan pekerjaan.",
        "service-space.jpeg"
      ],
      [
        "Rencana perubahan",
        "Tata ruang dan material disesuaikan dengan prioritas serta anggaran.",
        "studio-desk.jpeg"
      ],
      [
        "Pengerjaan & finishing",
        "Koordinasi pekerjaan dan penyelesaian detail mengikuti lingkup yang disepakati.",
        "craft-detail.jpeg"
      ]
    ],
    "examples": [],
    "related": [
      "jasa-arsitek-rumah",
      "jasa-desain-fasad-rumah"
    ],
    "note": "Menyesuaikan rumah dengan kebutuhan baru.",
    "projectIntro": "Contoh pekerjaan yang terdokumentasi dalam proyek Kediamanku."
  },
  "jasa-desain-fasad-rumah": {
    "path": "/arsitektur/jasa-desain-fasad-rumah",
    "category": "arsitektur",
    "label": "Desain Fasad Rumah",
    "heading": "Karakter rumah,",
    "accent": "sejak pandangan pertama.",
    "description": "Desain tampak depan yang menyelaraskan proporsi, bukaan, dan material dengan karakter hunian.",
    "image": "residence.jpg",
    "scope": [
      [
        "Komposisi fasad",
        "Mengolah bidang dan proporsi agar tampilan rumah terasa selaras.",
        "service-architecture-hd.jpeg"
      ],
      [
        "Bukaan & cahaya",
        "Mempelajari posisi jendela, privasi, dan hubungan ruang dengan lingkungan.",
        "residence.jpg"
      ],
      [
        "Material & detail",
        "Pilihan material dan finishing direncanakan bersama detail tampilan bangunan.",
        "studio-wide-hd.jpeg"
      ]
    ],
    "examples": [],
    "related": [
      "jasa-arsitek-rumah",
      "jasa-renovasi-rumah"
    ],
    "note": "Karakter hunian dari tampak depan.",
    "projectIntro": "Contoh pekerjaan yang terdokumentasi dalam proyek Kediamanku."
  },
  "interior": {
    "path": "/interior",
    "category": "interior",
    "label": "Layanan Interior",
    "heading": "Ruang yang dirancang,",
    "accent": "untuk kehidupan Anda.",
    "description": "Desain, furnitur custom, dan pengerjaan interior untuk rumah maupun apartemen.",
    "image": "hero-living-wide-hd.jpeg",
    "scope": [
      [
        "Tata ruang & desain",
        "Menata fungsi ruang, alur aktivitas, dan arah visual interior.",
        "living-detail.jpeg"
      ],
      [
        "Furnitur custom",
        "Kitchen set, wardrobe, kabinet TV, dan penyimpanan sesuai ukuran ruang.",
        "wardrobe-full-hd.jpeg"
      ],
      [
        "Produksi & pemasangan",
        "Menerjemahkan detail desain menjadi interior yang siap digunakan.",
        "craft-detail.jpeg"
      ]
    ],
    "examples": [
      {
        "slug": "apartemen-wesling-kedoya",
        "work": "Kitchen set & island",
        "detail": "Kabinet putih, countertop, dan rak terbuka untuk area dapur."
      },
      {
        "slug": "lexington-residence",
        "work": "Wardrobe & kabinet built-in",
        "detail": "Area gantung, rak, dan laci dalam satu susunan penyimpanan."
      },
      {
        "slug": "kingland-avenue",
        "work": "Area makan & furnitur built-in",
        "detail": "Panel dinding, console rendah, dan bangku built-in."
      }
    ],
    "related": [
      "jasa-interior-rumah",
      "jasa-interior-apartemen",
      "jasa-kitchen-set"
    ],
    "note": "Layanan interior untuk berbagai kebutuhan ruang.",
    "projectIntro": "Contoh pekerjaan yang terdokumentasi dalam proyek Kediamanku."
  },
  "arsitektur": {
    "path": "/arsitektur",
    "category": "arsitektur",
    "label": "Layanan Arsitektur",
    "heading": "Dari ide pertama,",
    "accent": "ke rumah yang utuh.",
    "description": "Perencanaan arsitektur, fasad, dan renovasi yang berangkat dari kebutuhan hunian Anda.",
    "image": "service-architecture-hd.jpeg",
    "scope": [
      [
        "Tata ruang rumah",
        "Menyusun hubungan antar-ruang sesuai aktivitas dan kebutuhan penghuni.",
        "studio-wide-hd.jpeg"
      ],
      [
        "Bentuk & bukaan",
        "Mempelajari proporsi bangunan, arah cahaya, dan hubungan ruang dalam dengan luar.",
        "residence.jpg"
      ],
      [
        "Detail perencanaan",
        "Gambar dan pilihan material menjadi bahan koordinasi sebelum pelaksanaan.",
        "studio-desk.jpeg"
      ]
    ],
    "examples": [
      {
        "slug": "lyndon-navapark-bsd",
        "work": "Koordinasi & pekerjaan rumah",
        "detail": "Pembahasan gambar di lokasi, pembuatan jendela, plumbing, plafon, dan lantai."
      }
    ],
    "related": [
      "jasa-arsitek-rumah",
      "jasa-renovasi-rumah",
      "jasa-desain-fasad-rumah"
    ],
    "note": "Perencanaan dan pengembangan hunian Anda.",
    "projectIntro": "Contoh pekerjaan yang terdokumentasi dalam proyek Kediamanku."
  }
};
