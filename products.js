// The product list. To add a product, copy one block and change it.
// Prices are in Algerian dinars. "drawing" is the inside of a 200 x 200 SVG picture.
const PRODUCTS = [
  {
    id: 'mug', category: 'kitchen', price: 950, background: '#dfe8fb',
    name: { en: 'Blue ceramic mug', fr: 'Tasse en céramique bleue', ar: 'كوب خزفي أزرق' },
    drawing: '<path d="M138 82h14a24 24 0 0 1 0 48h-14" fill="none" stroke="#1d3fa8" stroke-width="12"/><path d="M56 62h84v66a28 28 0 0 1-28 28H84a28 28 0 0 1-28-28z" fill="#1d3fa8"/><path d="M56 96h84" stroke="#fff" stroke-width="7"/>'
  },
  {
    id: 'bowl', category: 'kitchen', price: 1400, background: '#f7d64a',
    name: { en: 'Large salad bowl', fr: 'Grand saladier', ar: 'وعاء سلطة كبير' },
    drawing: '<path d="M34 92h132a66 66 0 0 1-132 0z" fill="#fff"/><path d="M47 118l15-14 15 14 15-14 15 14 15-14 15 14 15-14" fill="none" stroke="#1d3fa8" stroke-width="6"/><path d="M78 156h44v10H78z" fill="#14204a"/>'
  },
  {
    id: 'spoon', category: 'kitchen', price: 700, background: '#cfe8dc',
    name: { en: 'Olive wood spoon', fr: 'Cuillère en bois d’olivier', ar: 'ملعقة من خشب الزيتون' },
    drawing: '<g transform="rotate(38 100 100)"><rect x="93" y="82" width="14" height="96" rx="7" fill="#9a6232"/><ellipse cx="100" cy="56" rx="26" ry="36" fill="#9a6232"/><ellipse cx="100" cy="54" rx="15" ry="24" fill="#7c4b22"/></g>'
  },
  {
    id: 'lamp', category: 'light', price: 4200, background: '#14204a',
    name: { en: 'Small table lamp', fr: 'Petite lampe de table', ar: 'مصباح طاولة صغير' },
    drawing: '<path d="M72 44h56l24 60H48z" fill="#f7d64a"/><path d="M94 104h12v48H94z" fill="#fff"/><path d="M68 150h64v12H68z" fill="#fff"/>'
  },
  {
    id: 'candle', category: 'light', price: 850, background: '#f3cfc8',
    name: { en: 'Orange blossom candle', fr: 'Bougie à la fleur d’oranger', ar: 'شمعة بزهر البرتقال' },
    drawing: '<path d="M62 92h76v66H62z" fill="#fff"/><path d="M62 112h76v24H62z" fill="#e8743b"/><path d="M100 92V76" stroke="#14204a" stroke-width="5"/><path d="M100 36c14 18 16 26 0 40-16-14-14-22 0-40z" fill="#f2a71b"/>'
  },
  {
    id: 'cushion', category: 'living', price: 2300, background: '#e8743b',
    name: { en: 'Striped cushion', fr: 'Coussin rayé', ar: 'وسادة مخططة' },
    drawing: '<path d="M44 50q56 14 112 0-14 50 0 100-56-14-112 0 14-50 0-100z" fill="#fff"/><path d="M72 58v84M100 60v80M128 58v84" stroke="#14204a" stroke-width="9"/>'
  },
  {
    id: 'basket', category: 'living', price: 1900, background: '#dfe8fb',
    name: { en: 'Woven basket', fr: 'Panier tressé', ar: 'سلة منسوجة' },
    drawing: '<path d="M66 84c0-54 68-54 68 0" fill="none" stroke="#9a6232" stroke-width="9"/><path d="M42 82h116l-14 76H56z" fill="#c98f4e"/><path d="M46 104h108M50 128h100" stroke="#7c4b22" stroke-width="6" stroke-dasharray="14 8"/>'
  },
  {
    id: 'vase', category: 'living', price: 2600, background: '#cfe8dc',
    name: { en: 'Tall vase with branch', fr: 'Grand vase avec branche', ar: 'مزهرية طويلة مع غصن' },
    drawing: '<path d="M100 92C98 62 112 44 128 28" fill="none" stroke="#2c6e4f" stroke-width="5"/><g fill="#2c6e4f"><ellipse cx="92" cy="60" rx="17" ry="8" transform="rotate(28 92 60)"/><ellipse cx="126" cy="62" rx="17" ry="8" transform="rotate(-24 126 62)"/><ellipse cx="132" cy="30" rx="17" ry="8" transform="rotate(-40 132 30)"/></g><path d="M86 88h28v16c26 20 22 62 0 66H86c-22-4-26-46 0-66z" fill="#1d3fa8"/>'
  }
];
