// Army Fitness Club — merkezi içerik kaynağı (CMS dostu tek kaynak).
// Her bölümün metnini, fiyatlarını, kişilerini veya bağlantılarını buradan düzenleyin.

export const club = {
  name: "Army Fitness Club",
  tagline: "Asker Gibi Antrenman Yap.",
  city: "Mersin, Türkiye",
  phone: "+90 324 555 00 00",
  phoneHref: "tel:+903245550000",
  whatsapp: "+90 532 555 00 00",
  whatsappHref: "https://wa.me/905325550000",
  email: "info@armyfitnessclub.com",
  address: "Kıbrıs Caddesi No:120, Mezitli, Mersin, Türkiye",
  addressShort: "Mezitli, Mersin",
  instagram: "https://instagram.com/armyfitnessclub",
  instagramHandle: "@armyfitnessclub",
  facebook: "https://facebook.com/armyfitnessclub",
  youtube: "https://youtube.com/@armyfitnessclub",
  tiktok: "https://tiktok.com/@armyfitnessclub",
  mapsEmbed:
    "https://www.google.com/maps?q=Mezitli,Mersin,Turkey&output=embed",
  hours: [
    { day: "Pazartesi - Cuma", time: "06:00 - 24:00" },
    { day: "Cumartesi", time: "07:00 - 23:00" },
    { day: "Pazar", time: "08:00 - 22:00" },
  ],
} as const;

export const nav = [
  { label: "Anasayfa", to: "/" },
  { label: "Hakkımızda", to: "/about" },
  { label: "Üyelik", to: "/membership" },
  { label: "Dersler", to: "/classes" },
  { label: "Antrenörler", to: "/trainers" },
  { label: "Galeri", to: "/gallery" },
  { label: "Yorumlar", to: "/reviews" },
  { label: "Blog", to: "/blog" },
  { label: "İletişim", to: "/contact" },
] as const;

export const stats = [
  { value: 500, suffix: "+", label: "Aktif Üye" },
  { value: 20, suffix: "+", label: "Premium Makine" },
  { value: 7, suffix: "", label: "Açık Gün" },
  { value: 100, suffix: "%", label: "Motivasyon" },
] as const;

export const whyChoose = [
  { icon: "Clock", title: "7/24 Motivasyon", desc: "Asla durmayan bir koçluk kültürü. Sizi her gün, her saat sorumlu tutarız." },
  { icon: "Medal", title: "Profesyonel Antrenörler", desc: "Kuvvet, kondisyon ve rehabilitasyon alanında rekabetçi geçmişe sahip sertifikalı uzmanlar." },
  { icon: "Dumbbell", title: "Premium Ekipman", desc: "Technogym sınıfı makineler ve serbest ağırlıklar, ticari standartta bakımlı." },
  { icon: "Sparkles", title: "Temiz Ortam", desc: "Her bölgede misafirperverlik seviyesinde hijyen ve havalandırma, tüm gün." },
  { icon: "Target", title: "Kişisel Koçluk", desc: "Vücudunuza, hedeflerinize ve toparlanmanıza göre hazırlanan birebir programlar." },
  { icon: "Activity", title: "Vücut Analizi", desc: "Çabayı ölçülebilir ilerlemeye dönüştüren InBody vücut kompozisyonu taramaları." },
  { icon: "Apple", title: "Beslenme Desteği", desc: "Türk mutfağı ve hedefleriniz etrafında kurulan özel beslenme planları." },
  { icon: "Users", title: "Grup Dersleri", desc: "Sizi motive bir topluluk içinde çalıştıran HIIT, spinning ve kuvvet dersleri." },
] as const;

export const equipment = [
  { name: "Kuvvet", desc: "Ciddi yükleme için squat rackları, benchler ve plate yüklü sistemler.", image: "/assets/equipment-strength.jpg" },
  { name: "Kardiyo", desc: "Salon manzaralı koşu bantları, assault bike ve kürek makineleri.", image: "/assets/equipment-cardio.jpg" },
  { name: "Fonksiyonel", desc: "Atletik hareket için halatlar, kettlebell'ler, ringler ve box'lar.", image: "/assets/equipment-functional.jpg" },
  { name: "Serbest Ağırlıklar", desc: "Tam krom dumbbell seti ve plate kütüphanesi, sıra yok.", image: "/assets/equipment-free-weights.jpg" },
  { name: "Makineler", desc: "Her kas grubunu izole eden cable ve selectorize istasyonlar.", image: "/assets/equipment-machines.jpg" },
] as const;

export const plans = [
  {
    name: "Aylık",
    price: "1.750",
    period: "/ ay",
    popular: false,
    features: ["Tüm salon erişimi", "Dolap ve duşlar", "1 vücut analizi", "Grup dersine katılım"],
    note: "Esnek, istediğin zaman iptal.",
  },
  {
    name: "3 Aylık",
    price: "4.500",
    period: "/ 3 ay",
    popular: true,
    features: ["Aylık plandaki her şey", "2 kişisel antrenman seansı", "Aylık vücut analizi", "Başlangıç beslenme planı", "Öncelikli ders rezervasyonu"],
    note: "Motivasyonu artırmak için en iyisi.",
  },
  {
    name: "Yıllık",
    price: "15.000",
    period: "/ yıl",
    popular: false,
    features: ["3 Aylık plandaki her şey", "8 kişisel antrenman seansı", "Üç aylık InBody taraması", "Özel beslenme planı", "Misafir geçişleri", "Sabit fiyat garantisi"],
    note: "Aylığa göre %28 tasarruf.",
  },
] as const;

export const trainers = [
  { name: "Serkan Yıldırım", role: "Kuvvet ve Kondisyon", exp: "12 yıl", certs: "NSCA-CSCS · Precision L1", specialties: ["Powerlifting", "Atletik Performans"], image: "/assets/trainer-1.jpg" },
  { name: "Defne Aksoy", role: "Fonksiyonel ve HIIT", exp: "8 yıl", certs: "CrossFit L2 · ACE", specialties: ["MetCon", "Hareketlilik"], image: "/assets/trainer-2.jpg" },
  { name: "Emre Tan", role: "Vücut Geliştirme", exp: "10 yıl", certs: "IFBB Pro Card", specialties: ["Hipertrofi", "Yarışma Hazırlığı"], image: "/assets/trainer-3.jpg" },
  { name: "Merve Korkmaz", role: "Kadın Fitness", exp: "9 yıl", certs: "NASM-CPT · Pilates", specialties: ["Kalça ve Merkez", "Doğum Sonrası"], image: "/assets/trainer-4.jpg" },
] as const;

export const programs = [
  { name: "Kilo Verme", desc: "Akıllı kondisyon ile yağ yakın ve metabolizmanızı yeniden inşa edin.", icon: "Flame", tag: "Popüler" },
  { name: "Kas Geliştirme", desc: "Yağsız kütle için tasarlanmış progresif hipertrofi blokları.", icon: "Dumbbell", tag: "" },
  { name: "Cross Training", desc: "Gerçek dünya kuvveti kullanan karma modelli devreler.", icon: "Activity", tag: "" },
  { name: "HIIT", desc: "Saatlerce kalori yakan kısa ve yoğun interval antrenmanları.", icon: "Zap", tag: "Popüler" },
  { name: "Kuvvet", desc: "Powerlifting temelleri: squat, bench press, deadlift.", icon: "Trophy", tag: "" },
  { name: "Kadın Fitness", desc: "Özel ve rahat bir bölgede hedeflenmiş koçluk.", icon: "Heart", tag: "" },
  { name: "Öğrenci Programı", desc: "Öğrenci bütçesine ve programına uygun antrenman.", icon: "GraduationCap", tag: "Ekonomik" },
  { name: "İleri Yaş Fitness", desc: "Uzun ömür ve hareketlilik için eklem dostu antrenman.", icon: "ShieldCheck", tag: "" },
] as const;

export const transformations = [
  { name: "Can Öztürk", weeks: 16, lost: "18 kg", fat: "−9%", muscle: "+5 kg", image: "/assets/transformation-after.jpg", quote: "Fazla kilolu ve kararsız başladım. On altı hafta sonra gurur duyduğum bir vücudum var." },
  { name: "Elif Demir", weeks: 20, lost: "12 kg", fat: "−11%", muscle: "+3 kg", image: "/assets/trainer-2.jpg", quote: "Koçluk ve beslenme planı, yemeğe ve antrenmana bakışımı sonsuza dek değiştirdi." },
  { name: "Burak Şahin", weeks: 24, lost: "22 kg", fat: "−14%", muscle: "+7 kg", image: "/assets/trainer-3.jpg", quote: "İnceden güçlüye. Antrenörler beni sandığımdan daha ileri taşıdı." },
] as const;

export const reviews = [
  { name: "Ahmet Yılmaz", role: "Üye · 1 yıl", rating: 5, text: "Mersin'in en iyi spor salonu, tartışmasız. Ekipman kusursuz ve antrenörler gerçekten ilerlemenizle ilgileniyor." },
  { name: "Zeynep Kaya", role: "Üye · 8 ay", rating: 5, text: "Temiz, premium ve motive edici. Kadınlar bölgesi beni ilk günden rahat hissettirdi." },
  { name: "Mehmet Çelik", role: "Üye · 2 yıl", rating: 5, text: "Altı ayda deadlift'e 40 kg ekledim. Kuvvet koçluğu bambaşka bir seviyede." },
  { name: "Ayşe Aydın", role: "Üye · 6 ay", rating: 5, text: "14 kilo verdim. Antrenmanla birlikte beslenme desteği işe yaramasını sağladı." },
  { name: "Deniz Arslan", role: "Üye · 1 yıl", rating: 5, text: "İçinde dünya standartlarında bir spor salonu bulunan beş yıldızlı bir otel gibi." },
  { name: "Selin Korkut", role: "Üye · 1 yıl", rating: 4, text: "HIIT derslerini ve atmosferi seviyorum. Keşke Pazar günleri daha erken açılsa." },
  { name: "Onur Yıldız", role: "Üye · 3 ay", rating: 5, text: "Her ay yapılan vücut analizi beni dürüst tutuyor. Gerçek rakamlar, gerçek ilerleme." },
  { name: "Buse Acar", role: "Üye · 10 ay", rating: 5, text: "Antrenörler sizi tam olarak gerektiği kadar zorluyor. Spora gitmeyi sonunda seviyorum." },
] as const;

export const reviewSummary = { average: 4.9, count: 480 };

export const instagram = [
  { image: "/assets/equipment-strength.jpg", likes: 1240 },
  { image: "/assets/equipment-functional.jpg", likes: 980 },
  { image: "/assets/gallery-boxing.jpg", likes: 2100 },
  { image: "/assets/trainer-1.jpg", likes: 1560 },
  { image: "/assets/equipment-free-weights.jpg", likes: 870 },
  { image: "/assets/gallery-kettlebell.jpg", likes: 1430 },
] as const;

export const gallery = [
  { image: "/assets/equipment-strength.jpg", title: "Kuvvet Bölgesi" },
  { image: "/assets/gallery-boxing.jpg", title: "Boks Bölgesi" },
  { image: "/assets/equipment-cardio.jpg", title: "Kardiyo Alanı" },
  { image: "/assets/gallery-running.jpg", title: "Kondisyon" },
  { image: "/assets/equipment-functional.jpg", title: "Fonksiyonel Rig" },
  { image: "/assets/gallery-kettlebell.jpg", title: "Serbest Ağırlıklar" },
  { image: "/assets/equipment-machines.jpg", title: "Makine Sırası" },
  { image: "/assets/gallery-pullup.jpg", title: "Rig Çalışması" },
] as const;

export const faqs = [
  { q: "Üye olmadan önce deneyebilir miyim?", a: "Evet. İlk seansınız bizden. Ücretsiz deneme randevusu alın; bir antrenör sizi salonda gezdirir, hedeflerinizi değerlendirir ve başlangıç planı oluşturur." },
  { q: "Kişisel antrenman veriyor musunuz?", a: "Her üyelik paketi PT seansları içerir. Kuvvet, yağ kaybı veya spor için özel birebir koçluk paketleri de ekleyebilirsiniz." },
  { q: "Sadece kadınlar için alan var mı?", a: "Evet. Kendi ekipmanına sahip özel bir kadın antrenman bölgesi ve koçluk için kadın antrenörlerimiz mevcut." },
  { q: "Çalışma saatleriniz neler?", a: "Hafta yedi gün açığız. Hafta içi 06:00 - 24:00, Cumartesi 07:00 - 23:00, Pazar 08:00 - 22:00." },
  { q: "Üyeliğimi dondurabilir miyim?", a: "Yıllık ve 3 aylık üyeler, seyahat, hastalık veya sakatlık için yılda 30 güne kadar üyeliklerini dondurabilir; soru sorulmaz." },
  { q: "Beslenme planı veriyor musunuz?", a: "Evet. Aylık paketin üzerindeki her plan beslenme desteği içerir. Yıllık üyeler, yaşam tarzınıza ve hedeflerinize göre tamamen özel plan alır." },
  { q: "Otopark var mı?", a: "Tüm üyeler için çalışma saatleri boyunca ücretsiz otopark mevcuttur." },
  { q: "Nasıl iptal ederim?", a: "Aylık üyelikler 15 gün önceden bildirimle istediğin zaman iptal edilir. Uzun süreli planlar süresinin sonuna kadar çalışır ve iptal yerine dondurulabilir." },
] as const;

export const blogPosts = [
  { slug: "deadlift-setup", title: "Her Üyeye Öğrettiğimiz Beş Adımlı Deadlift Kurulumu", excerpt: "Kavrama, pozisyon, boşluk, çekiş, kilit. Bu kontrol listesi neden hızla kilo ekler.", date: "2026-06-28", read: "6 dk", image: "/assets/equipment-strength.jpg" },
  { slug: "protein-myths", title: "Türk Sporcuları Yavaşlatan Protein Efsaneleri", excerpt: "Gerçekte ne kadar protein gerekiyor ve bunu sağlayan yerel besinler.", date: "2026-06-10", read: "5 dk", image: "/assets/gallery-kettlebell.jpg" },
  { slug: "hiit-science", title: "HIIT Neden Salondan Ayrıldıktan Sonra da Kalori Yaktırır", excerpt: "Egzersiz sonrası oksijen tüketimi etkisi, pazarlama lafı olmadan açıklanıyor.", date: "2026-05-22", read: "7 dk", image: "/assets/equipment-cardio.jpg" },
  { slug: "beginner-strength", title: "İlk Kuvvet Antrenman Ayınız, Hafta Hafta", excerpt: "Boş barbardan kendinden emun bir sporcuya gerçekçi bir yol haritası.", date: "2026-05-04", read: "8 dk", image: "/assets/equipment-free-weights.jpg" },
] as const;
