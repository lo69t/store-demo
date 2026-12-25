/* بيانات سوبر ماركت الحي — أسعار بالقروش */
window.SITE = {
  key: 'store',
  mode: 'shop',
  name: 'سوبر ماركت الحي',
  tagline: 'بقالة وطلبات البيت كلها',
  mark: 'ح',
  currency: 'ج.م',
  prefix: 'SMK',
  deliveryFee: 1500,
  freeDeliveryOver: 30000
};

window.DATA = {
  categories: [
    { id: 'grocery', icon: 'bag', name: 'بقالة' },
    { id: 'dairy', icon: 'carton', name: 'ألبان وبيض' },
    { id: 'drinks', icon: 'bottle', name: 'مشروبات' },
    { id: 'cleaning', icon: 'spray', name: 'منظفات' },
    { id: 'bakery', icon: 'bread', name: 'مخبوزات' }
  ],
  items: [
    { id: 's01', cat: 'grocery', icon: 'bag', name: 'أرز مصري', desc: 'أرز حبة قصيرة، 1 كجم', price: 3200, emoji: '🌾', unit: '1 كجم' },
    { id: 's02', cat: 'grocery', icon: 'bag', name: 'سكر أبيض', desc: 'سكر معتمد، 1 كجم', price: 2800, emoji: '🍬', unit: '1 كجم' },
    { id: 's03', cat: 'grocery', icon: 'bottle', name: 'زيت عافية', desc: 'زيت ذرة 1 لتر', price: 9500, emoji: '🫗', unit: '1 لتر' },
    { id: 's04', cat: 'grocery', icon: 'box', name: 'مكرونة اسباجتي', desc: '400 جم', price: 1400, emoji: '🍝', unit: '400 جم' },
    { id: 's05', cat: 'grocery', icon: 'bag', name: 'عدس أصفر', desc: 'عدس مجروش، 500 جم', price: 3000, emoji: '🥣', unit: '500 جم' },
    { id: 's06', cat: 'grocery', icon: 'box', name: 'شاي العروسة', desc: 'شاي ناعم 250 جم', price: 5500, emoji: '🫖', unit: '250 جم' },
    { id: 's07', cat: 'grocery', icon: 'jar', name: 'صلصة طماطم', desc: 'معجون طماطم 320 جم', price: 2200, emoji: '🍅', unit: '320 جم' },

    { id: 's08', cat: 'dairy', icon: 'carton', name: 'لبن جهينة', desc: 'لبن كامل الدسم 1 لتر', price: 3800, emoji: '🥛', unit: '1 لتر' },
    { id: 's09', cat: 'dairy', icon: 'cheese', name: 'جبنة بيضاء', desc: 'جبنة بيضاء مملحة 500 جم', price: 6500, emoji: '🧀', unit: '500 جم' },
    { id: 's10', cat: 'dairy', icon: 'jar', name: 'زبادي', desc: '4 علب زبادي طبيعي', price: 2400, emoji: '🥣', unit: '4 علب' },
    { id: 's11', cat: 'dairy', icon: 'egg', name: 'بيض', desc: 'طبق 30 بيضة', price: 14500, emoji: '🥚', unit: '30 بيضة' },
    { id: 's12', cat: 'dairy', icon: 'butter', name: 'زبدة', desc: 'زبدة طبيعية 250 جم', price: 8500, emoji: '🧈', unit: '250 جم' },

    { id: 's13', cat: 'drinks', icon: 'bottle', name: 'مياه معدنية', desc: '1.5 لتر', price: 700, emoji: '💧', unit: '1.5 لتر' },
    { id: 's14', cat: 'drinks', icon: 'carton', name: 'عصير برتقال', desc: 'عصير 1 لتر', price: 2800, emoji: '🍊', unit: '1 لتر' },
    { id: 's15', cat: 'drinks', icon: 'bottle', name: 'بيبسي', desc: '1 لتر', price: 2200, emoji: '🥤', unit: '1 لتر' },
    { id: 's16', cat: 'drinks', icon: 'jar', name: 'نسكافيه', desc: 'قهوة سريعة الذوبان 100 جم', price: 12000, emoji: '☕', unit: '100 جم' },
    { id: 's17', cat: 'drinks', icon: 'box', name: 'شاي أخضر', desc: 'أكياس شاي أخضر 25 كيس', price: 4500, emoji: '🍵', unit: '25 كيس' },

    { id: 's18', cat: 'cleaning', icon: 'box', name: 'صابون غسيل', desc: 'مسحوق غسيل 2 كجم', price: 7500, emoji: '🧼', unit: '2 كجم' },
    { id: 's19', cat: 'cleaning', icon: 'spray', name: 'كلور', desc: 'مطهر 1 لتر', price: 1800, emoji: '🧴', unit: '1 لتر' },
    { id: 's20', cat: 'cleaning', icon: 'spray', name: 'سائل أطباق', desc: 'سائل غسيل أطباق 750 مل', price: 3500, emoji: '🫧', unit: '750 مل' },
    { id: 's21', cat: 'cleaning', icon: 'spray', name: 'معطر أرضيات', desc: 'معطر 1 لتر', price: 4200, emoji: '🌸', unit: '1 لتر' },
    { id: 's22', cat: 'cleaning', icon: 'box', name: 'مناديل مطبخ', desc: '2 رول مناديل', price: 3000, emoji: '🧻', unit: '2 رول' },

    { id: 's23', cat: 'bakery', icon: 'bread', name: 'عيش فينو', desc: '5 قطع فينو طازة', price: 1200, emoji: '🥖', unit: '5 قطع' },
    { id: 's24', cat: 'bakery', icon: 'bread', name: 'توست', desc: 'توست أبيض 600 جم', price: 2500, emoji: '🍞', unit: '600 جم' },
    { id: 's25', cat: 'bakery', icon: 'bread', name: 'كرواسون', desc: '4 قطع كرواسون بالزبدة', price: 3000, emoji: '🥐', unit: '4 قطع' }
  ]
};
