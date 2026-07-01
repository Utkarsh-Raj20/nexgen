export interface Product {
  id: string;
  category: 'fdm3dprinter' | 'dlp3dprinter' | '3dscanner' | 'Jewellery' | '3dfilament';
  name: string;
  tagline: string;
  description: string;
  image: string;
  zoomImage?: string;
  longDescription: string;
  benefits: {
    title: string;
    description: string;
  }[];
  keyPoints: {
    title: string;
    details: string[];
  }[];
}

export const products: Product[] = [
  {
    id: 'pratham-mini',
    category: 'fdm3dprinter',
    name: 'Pratham MINI',
    tagline: 'Pratham MINI - Entry Level 3D Printer',
    description: 'Best Entry Level 3D Printer for Students, Educational Institutes, Personal use. Print Volume of 170x170x170 mm Available in 3 Colors. Proudly Made in India!',
    image: 'images/icons/product-2.png',
    zoomImage: 'https://www.make3d.in/wp-content/uploads/2021/05/pratham-mini-big.png',
    longDescription: 'Pratham MINI is specially designed and made for students. MINI is highly affordable Plug & Play 3D Printer which can be used in Educational Institutes for STEM Education. Even suitable for personal hobbiest use. MINI comes with same Legacy of our other Industrial Grade 3D Printers like Pratham 3.0 & Pratham 5.0.',
    benefits: [
      {
        title: 'Entry Level',
        description: 'Pratham MINI Will gives you a look and feel of Entry Level 3d Printer. Proudly Made in Indian 3D Printer'
      },
      {
        title: 'Perfect Bed Size',
        description: 'Make Anything up to 170x170x170 mm with Precision and Accuracy.'
      },
      {
        title: 'Plug and Play FDM 3D Printer',
        description: 'Powered by reliable Mechanical & Electronics makes Pratham MINI the best FDM 3D Printer for educational applications.'
      }
    ],
    keyPoints: [
      {
        title: 'Filament Diameter',
        details: ['Pratham MINI Supports Any Thermoplastic material with 1.75 mm of Diameter.']
      },
      {
        title: 'Printing Speed',
        details: ['Get your 3D Prints with an amazing Print speed of 40 to 100 mm/sec.']
      },
      {
        title: 'Connectivity',
        details: ['Operate Pratham MINI with SD Card, USB.']
      }
    ]
  },
  {
    id: 'pratham-desktop',
    category: 'fdm3dprinter',
    name: 'Pratham Desktop',
    tagline: 'Pratham Desktop 3D Printer',
    description: 'Perfect for desktop use and small scale prototyping. Comes with reliable print quality.',
    image: 'images/icons/product-18.png',
    zoomImage: 'images/icons/pratham-desktop.png',
    longDescription: 'Pratham Desktop is built for professionals and hobbyists looking for a reliable, compact, and precise 3D printing solution.',
    benefits: [],
    keyPoints: []
  },
  {
    id: 'pratham-3.0',
    category: 'fdm3dprinter',
    name: 'Pratham 3.0',
    tagline: 'Heavy Duty FDM 3D Printer',
    description: 'Best for Industrial work & long-term application uses. Pratham 3.0 made for heavy duty work where you don\'t want any loopfalls to complete your Product Development Work. Best choice by Industrial Users. Available on GEM for Government Buyers.',
    image: 'images/icons/product-3.png',
    zoomImage: 'images/icons/pratham-desktop.png',
    longDescription: 'Pratham 3.0 is specially designed and made for students and industries. It is highly affordable Plug & Play 3D Printer. Pratham 3.0 comes with the Legacy of our other Industrial Grade 3D Printers.',
    benefits: [
      {
        title: 'Industrial Grade',
        description: 'Pratham 3.0 Will gives you a look and feel of Industrial Grade 3d Printer. Proudly Made in Indian 3D Printer'
      },
      {
        title: 'Bigger Bed Size',
        description: 'Make Anything up to 300x300x300 mm with Same Precision and Accuracy. Tested for Continuous Print of 157 Hours.'
      },
      {
        title: 'Heavy Duty FDM 3D Printer',
        description: 'Powered by Heavy Duty Mechanical & Electronics makes Pratham 3.0 best Heavy Duty FDM 3D Printer for Long run Applications.'
      }
    ],
    keyPoints: [
      {
        title: 'Filament Diameter',
        details: ['Pratham 3.0 Supports Any Thermoplastic material with 1.75 mm of Diameter.']
      },
      {
        title: 'Printing Speed',
        details: ['Get your 3D Prints with an amazing Print speed of 120 to 150 mm/sec.']
      },
      {
        title: 'Connectivity',
        details: ['Operate Pratham 3.0 with Wi-Fi, SD Card, USB.']
      },
      {
        title: 'Layer Resolution',
        details: ['Print anything with Layer resolution of 80 to 600 Micron.']
      },
      {
        title: 'Filament Support',
        details: ['Pratham 3.0 supports multi material like PLA, ABS, Flexible TPU, PETG, Composites']
      }
    ]
  },
  {
    id: 'pratham-5.0',
    category: 'fdm3dprinter',
    name: 'Pratham 5.0',
    tagline: 'Large Scale Heavy Duty FDM 3D Printer',
    description: 'Best for Industrial work & long-term application uses. Large bed size for bigger components.',
    image: 'images/icons/product-4.png',
    longDescription: 'Pratham 5.0 is an industrial powerhouse designed for printing massive components with high precision and reliability.',
    benefits: [],
    keyPoints: []
  },
  {
    id: 'pratham-6.0',
    category: 'fdm3dprinter',
    name: 'Pratham 6.0',
    tagline: 'Advanced Industrial 3D Printer',
    description: 'The pinnacle of FDM 3D printing technology for professional and industrial workflows.',
    image: 'images/icons/product-5.png',
    longDescription: 'Equipped with the latest electronics and heavy-duty mechanics, Pratham 6.0 stands out in continuous manufacturing tasks.',
    benefits: [],
    keyPoints: []
  },
  {
    id: 'eka-dlp',
    category: 'dlp3dprinter',
    name: 'EKA - DLP 3D Printer',
    tagline: 'Precision Resin 3D Printing',
    description: 'High accuracy and intricate detail for jewelry, dental, and miniature prototyping.',
    image: 'images/icons/product-7.png',
    longDescription: 'The EKA DLP uses advanced light projection to cure resin with micron-level precision.',
    benefits: [],
    keyPoints: []
  },
  {
    id: 'eka-star',
    category: 'dlp3dprinter',
    name: 'EKA Star',
    tagline: 'Professional DLP Solution',
    description: 'Fast, reliable, and precise resin 3D printing for professional applications.',
    image: 'images/icons/product-8.png',
    longDescription: 'Built to streamline your professional resin workflow with robust hardware and software.',
    benefits: [],
    keyPoints: []
  },
  {
    id: 'einscan-pro-2x',
    category: '3dscanner',
    name: 'Einscan PRO 2X',
    tagline: 'Portable 3D Scanner',
    description: 'Versatile and professional handheld 3D scanner for rapid reverse engineering.',
    image: 'images/icons/product-9.png',
    longDescription: 'Einscan PRO 2X offers a great balance of resolution and speed in a portable form factor.',
    benefits: [],
    keyPoints: []
  },
  {
    id: 'einscan-pro-2x-plus',
    category: '3dscanner',
    name: 'Einscan PRO 2X +',
    tagline: 'Advanced Handheld 3D Scanner',
    description: 'Enhanced scanning range and faster processing for large objects.',
    image: 'images/icons/product-10.png',
    longDescription: 'Einscan PRO 2X + expands the capability of 3D scanning with wider capture areas and increased speed.',
    benefits: [],
    keyPoints: []
  },
  {
    id: '3d-printer-filament',
    category: '3dfilament',
    name: '3D Printer Filament',
    tagline: 'High Quality Materials',
    description: 'PLA, ABS, PETG, TPU, and more for all your 3D printing needs.',
    image: 'images/icons/filament.png',
    longDescription: 'Our filaments are manufactured to exact tolerances to ensure smooth, jam-free printing every time.',
    benefits: [],
    keyPoints: []
  }
];
