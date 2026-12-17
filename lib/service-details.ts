import type { ServiceDetail } from '@/components/service-detail'

// Detail & harga tiap layanan, dipakai halaman /layanan/[slug] dan llms-full.txt.
export const serviceDetails: Record<string, ServiceDetail> = {
  'hairdo-wedding-tarutung': {
    "name": "Hairdo",
    "title": "Hairdo",
    "script": "Wedding & Pesta",
    "description": "Sanggul dan tatanan rambut artistik yang rapi dari pagi sampai malam, serasi dengan busana dan bentuk wajahmu.",
    "heroImage": "/poster/foto/hairdo.jpg",
    "heroPos": "60% center",
    "from": "200K",
    "highlights": [
      "Tahan hingga 12 jam",
      "Bisa home service",
      "Trial session"
    ],
    "packages": [
      {
        "name": "Hairdo Pesta",
        "price": "200K",
        "items": [
          "Glamor",
          "Modern",
          "Elegan"
        ]
      },
      {
        "name": "Hairdo Pengantin",
        "price": "800K",
        "featured": true,
        "tag": "Favorit ♥",
        "items": [
          "Tahan lama",
          "Aksesoris",
          "Trial session"
        ]
      },
      {
        "name": "Hairdo Bridesmaid",
        "price": "250K",
        "items": [
          "Serasi dengan pengantin",
          "Natural",
          "Cepat"
        ]
      }
    ],
    "features": [
      {
        "title": "Tahan Seharian",
        "text": "Tetap rapi dari akad hingga resepsi."
      },
      {
        "title": "Sesuai Wajah",
        "text": "Tatanan dibuat custom sesuai karakter dan busana."
      },
      {
        "title": "Produk Premium",
        "text": "Produk styling yang aman untuk rambut."
      },
      {
        "title": "Home Service",
        "text": "Bisa datang ke rumah untuk kenyamanan ekstra."
      }
    ],
    "gallery": [
      "/poster/foto/hairdo.jpg",
      "/rambut/rambut (3).jpeg",
      "/pengantin/pengantin (4).jpg",
      "/rambut/rambut (1).jpeg",
      "/pengantin/pengantin (3).jpg",
      "/rambut/rambut (4).jpeg"
    ],
    "poster": "/poster/pricelist-hairdo-wedding.png",
    "testimonials": [
      {
        "name": "Sarah, Tarutung",
        "text": "Hairdo pengantinnya tahan lama dari pagi sampai selesai resepsi. Stylish banget!"
      },
      {
        "name": "Linda, Sibolga",
        "text": "Ramah dan ngerti banget sama yang saya mau. Hasilnya elegan."
      },
      {
        "name": "Putri, Tarutung",
        "text": "Home servicenya sangat membantu. Datang tepat waktu dan hasilnya rapi."
      }
    ],
    "promo": [
      "Hairdo pesta mulai 200K",
      "Sanggul cantik tahan seharian",
      "Bisa home service ke rumahmu",
      "Trial session sebelum hari H"
    ]
  },
  'makeup-wisuda-tarutung': {
    "name": "Makeup Wisuda",
    "title": "Graduation",
    "script": "Makeup Wisuda",
    "description": "Tampil segar dan percaya diri di hari kelulusan. Riasan natural atau glam yang tahan lama dan cantik di kamera.",
    "heroImage": "/wisuda/wisuda.jpg",
    "heroPos": "center 25%",
    "highlights": [
      "Tahan 8–10 jam",
      "Foto friendly",
      "Konsultasi gratis"
    ],
    "packages": [
      {
        "name": "Makeup Natural",
        "note": "Fresh Look",
        "items": [
          "Makeup tahan lama",
          "Free bulu mata",
          "Hairdo toga",
          "Touch up kit"
        ]
      },
      {
        "name": "Makeup Full Glam",
        "note": "Glamour Look",
        "featured": true,
        "tag": "Favorit ♥",
        "items": [
          "Softlens premium",
          "Contouring",
          "Setting spray",
          "False lashes"
        ]
      }
    ],
    "packagesNote": "Harga paket wisuda bisa ditanyakan langsung lewat WhatsApp.",
    "features": [
      {
        "title": "Tahan Lama",
        "text": "Riasan awet 8–10 jam dari prosesi sampai foto keluarga."
      },
      {
        "title": "Foto Friendly",
        "text": "Hasil flawless dan tetap natural di kamera HD."
      },
      {
        "title": "Higienis",
        "text": "Produk dan alat yang bersih dan berkualitas."
      },
      {
        "title": "Konsultasi Gratis",
        "text": "Diskusikan look impianmu sebelum hari H."
      }
    ],
    "gallery": [
      "/wisuda/wisuda.jpg",
      "/wisuda/wisudamakeup.webp",
      "/wisuda/wisuda.webp"
    ],
    "promo": [
      "Makeup wisuda natural & glam",
      "Tahan 8–10 jam, cantik di foto",
      "Booking lebih awal di musim wisuda",
      "Konsultasi gratis via WhatsApp"
    ]
  },
  'mua-pengantin-tarutung': {
    "name": "Makeup Pengantin",
    "title": "Bridal Makeup",
    "script": "Pengantin Tarutung",
    "description": "Riasan pengantin yang elegan, tahan lama, dan tetap menonjolkan kecantikan alamimu. Untuk lamaran, pemberkatan, hingga pesta adat Batak.",
    "heroImage": "/poster/foto/makeup.jpg",
    "heroPos": "center 35%",
    "from": "500K",
    "highlights": [
      "Tahan seharian",
      "Adat & modern",
      "Konsultasi look gratis"
    ],
    "packages": [
      {
        "name": "Makeup Lamaran",
        "price": "500K",
        "items": [
          "Rias wajah natural",
          "Setting rambut",
          "Touch up",
          "Konsultasi look"
        ]
      },
      {
        "name": "Makeup Adat Batak",
        "price": "2JT",
        "featured": true,
        "tag": "Paling Diminati ♥",
        "items": [
          "Rias wajah adat",
          "Sanggul adat lengkap",
          "Aksesoris tradisional",
          "Touch up kit premium"
        ]
      },
      {
        "name": "Makeup Pengantin",
        "price": "1,5JT",
        "items": [
          "Rias wajah pengantin",
          "Sanggul modern / tradisional",
          "Touch up kit",
          "Konsultasi gratis"
        ]
      }
    ],
    "packagesNote": "Butuh paket khusus atau MUA panggilan? Tanyakan lewat WhatsApp.",
    "features": [
      {
        "title": "Tahan Lama",
        "text": "Riasan awet dari akad hingga resepsi selesai."
      },
      {
        "title": "Produk Premium",
        "text": "Brand ternama yang aman untuk kulit."
      },
      {
        "title": "Paham Adat",
        "text": "Berpengalaman dengan konsep pernikahan adat Batak."
      },
      {
        "title": "Personal",
        "text": "Dikerjakan langsung oleh Melda, sesuai karakter wajahmu."
      }
    ],
    "gallery": [
      "/pengantin/pengantin (2).jpg",
      "/album/Pengantin.jpg",
      "/pengantin/pengantin (5).jpg",
      "/pengantin/pengantin (1).jpg",
      "/album/Pengantin2.jpg",
      "/pengantin/mua.jpg"
    ],
    "poster": "/poster/pricelist-mua-pengantin.png",
    "promo": [
      "Makeup lamaran mulai 500K",
      "Makeup adat Batak lengkap dengan sanggul",
      "Booking tanggal pernikahanmu dari sekarang",
      "Konsultasi look gratis via WhatsApp"
    ]
  },
  'nail-art-tarutung': {
    "name": "Nail Art",
    "title": "Nail Art",
    "script": "& Extension",
    "description": "Cantik sampai ujung jari. Polos, cat eye, hingga motif, di kuku asli maupun extension soft gel tips, untuk tangan dan kaki.",
    "heroImage": "/poster/foto/nailart.jpg",
    "heroPos": "center 65%",
    "from": "40K",
    "highlights": [
      "Tangan & kaki",
      "Soft gel tips",
      "Motif custom"
    ],
    "packages": [
      {
        "name": "Kuku Asli",
        "note": "Tangan",
        "rows": [
          [
            "Polos",
            "40K"
          ],
          [
            "Cat Eye",
            "50K"
          ],
          [
            "Motif",
            "60K"
          ]
        ]
      },
      {
        "name": "Extension",
        "note": "Soft Gel Tips",
        "featured": true,
        "tag": "Favorit ♥",
        "rows": [
          [
            "Polos",
            "50K"
          ],
          [
            "Cat Eye",
            "65K"
          ],
          [
            "Motif",
            "70–90K"
          ]
        ]
      },
      {
        "name": "Nail Art Kaki",
        "note": "Kuku Asli",
        "rows": [
          [
            "Polos",
            "40K"
          ],
          [
            "Cat Eye",
            "50K"
          ],
          [
            "Motif",
            "60K"
          ]
        ]
      },
      {
        "name": "Remove",
        "note": "Lepas Kuku",
        "rows": [
          [
            "Nail Gel",
            "10K"
          ],
          [
            "Extension",
            "10K"
          ]
        ]
      }
    ],
    "packagesNote": "Harga motif bisa berbeda untuk desain yang rumit. Konsultasikan dulu via WhatsApp.",
    "features": [
      {
        "title": "Rapi & Detail",
        "text": "Dikerjakan teliti sampai ke setiap sudut kuku."
      },
      {
        "title": "Tahan Lama",
        "text": "Gel berkualitas yang tidak mudah terkelupas."
      },
      {
        "title": "Motif Custom",
        "text": "Bawa inspirasimu, kita wujudkan bersama."
      },
      {
        "title": "Higienis",
        "text": "Alat bersih dan steril setiap pelanggan."
      }
    ],
    "gallery": [
      "/poster/foto/nailart.jpg"
    ],
    "poster": "/poster/pricelist-nailart.png",
    "promo": [
      "Nail art mulai 40K",
      "Soft gel extension mulai 50K",
      "Cat eye & motif custom",
      "Tangan & kaki, cantik sampai ujung jari"
    ]
  },
  'potong-styling-rambut-tarutung': {
    "name": "Hair Care",
    "title": "Hair Care",
    "script": "Potong & Styling",
    "description": "Rambut sehat, lurus berkilau, atau warna baru yang memikat. Dirawat dengan telaten supaya kamu makin percaya diri.",
    "heroImage": "/poster/foto/haircare.jpg",
    "heroPos": "center 30%",
    "from": "15K",
    "highlights": [
      "Alat steril",
      "Tanpa antre lama",
      "Harga bersahabat"
    ],
    "packages": [
      {
        "name": "Potong & Perawatan",
        "note": "Hair Care",
        "rows": [
          [
            "Hair Cut & Styling",
            "15–30K"
          ],
          [
            "Creambath & Hair Spa",
            "50–100K"
          ]
        ]
      },
      {
        "name": "Smoothing / Rebonding",
        "note": "Lurus Berkilau",
        "featured": true,
        "tag": "Best Seller ♥",
        "rows": [
          [
            "Mulai dari",
            "150–500K"
          ]
        ],
        "items": [
          "Lurus natural",
          "Berkilau",
          "Tahan lama"
        ]
      },
      {
        "name": "Warna Rambut",
        "note": "Coloring",
        "rows": [
          [
            "Hair Coloring",
            "50–100K"
          ],
          [
            "Ombre / Highlight",
            "100–200K"
          ]
        ]
      }
    ],
    "packagesNote": "Harga menyesuaikan panjang dan ketebalan rambut.",
    "features": [
      {
        "title": "Sesuai Wajah",
        "text": "Potongan dipilih sesuai bentuk wajah dan gaya hidupmu."
      },
      {
        "title": "Alat Steril",
        "text": "Peralatan bersih dan higienis setiap pemakaian."
      },
      {
        "title": "Rambut Sehat",
        "text": "Produk yang menjaga kesehatan rambut dan kulit kepala."
      },
      {
        "title": "Harga Bersahabat",
        "text": "Kualitas salon dengan harga yang ramah."
      }
    ],
    "gallery": [
      "/poster/foto/haircare.jpg",
      "/potong/cut2.jpg",
      "/potong/cut1.webp",
      "/potong/cut3.jpeg"
    ],
    "poster": "/poster/pricelist-potong-styling.png",
    "promo": [
      "Potong & styling mulai 15K",
      "Smoothing lurus berkilau mulai 150K",
      "Creambath & hair spa untuk rambut sehat",
      "Datang langsung atau booking via WhatsApp"
    ]
  },
}
