// Every sentence on the page, in three languages.
const TEXTS = {
  en: {
    demo: 'Demo shop: nothing here is really for sale.',
    headline: 'Simple things for a warm home',
    search: 'Search', cart: 'Cart', close: 'Close', add: 'Add to cart',
    empty: 'Your cart is empty.', total: 'Total', noResults: 'No product matches your search.',
    name: 'Name', phone: 'Phone', city: 'City', order: 'Order, pay on delivery',
    less: 'One less', more: 'One more',
    errorName: 'Enter your name.', errorPhone: 'Enter a phone number with 10 digits.', errorCity: 'Enter your city.',
    thanks: 'Thank you, {name}. In a real shop, your order of {total} would now be sent.',
    categories: { all: 'All', kitchen: 'Kitchen', light: 'Light', living: 'Living room' }
  },
  fr: {
    demo: 'Boutique de démonstration : rien n’est réellement en vente.',
    headline: 'Des objets simples pour une maison chaleureuse',
    search: 'Rechercher', cart: 'Panier', close: 'Fermer', add: 'Ajouter au panier',
    empty: 'Votre panier est vide.', total: 'Total', noResults: 'Aucun produit ne correspond à votre recherche.',
    name: 'Nom', phone: 'Téléphone', city: 'Ville', order: 'Commander, paiement à la livraison',
    less: 'Un de moins', more: 'Un de plus',
    errorName: 'Entrez votre nom.', errorPhone: 'Entrez un numéro de téléphone à 10 chiffres.', errorCity: 'Entrez votre ville.',
    thanks: 'Merci, {name}. Dans une vraie boutique, votre commande de {total} serait maintenant envoyée.',
    categories: { all: 'Tout', kitchen: 'Cuisine', light: 'Lumière', living: 'Salon' }
  },
  ar: {
    demo: 'متجر تجريبي: لا يوجد شيء للبيع فعليًا.',
    headline: 'أشياء بسيطة لبيت دافئ',
    search: 'بحث', cart: 'السلة', close: 'إغلاق', add: 'أضف إلى السلة',
    empty: 'سلتك فارغة.', total: 'المجموع', noResults: 'لا يوجد منتج يطابق بحثك.',
    name: 'الاسم', phone: 'الهاتف', city: 'المدينة', order: 'اطلب وادفع عند الاستلام',
    less: 'إنقاص واحد', more: 'زيادة واحد',
    errorName: 'أدخل اسمك.', errorPhone: 'أدخل رقم هاتف من 10 أرقام.', errorCity: 'أدخل مدينتك.',
    thanks: 'شكرًا {name}. في متجر حقيقي، كان سيتم الآن إرسال طلبك بقيمة {total}.',
    categories: { all: 'الكل', kitchen: 'المطبخ', light: 'الإضاءة', living: 'غرفة الجلوس' }
  }
};
