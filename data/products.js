        const categoryData = [
            {
                title: "Veteriner İlaçları",
                icon: "fa-solid fa-capsules",
                description: "Büyükbaş ve küçükbaş operasyonlarına uygun ilaç grupları için düzenli ve profesyonel tedarik yaklaşımı.",
                tags: ["Tedavi odaklı", "Sahaya uygun", "Kurumsal tedarik"],
                group: "ilac"
            },
            {
                title: "Aşı ve Biyolojik Ürünler",
                icon: "fa-solid fa-syringe",
                description: "Koruyucu sağlık uygulamaları ve biyolojik ürün süreçlerinde kontrollü erişim ve hızlı iletişim.",
                tags: ["Soğuk zincir", "Aşı programları", "Hızlı erişim"],
                group: "asi"
            },
            {
                title: "Spermalar ve Islah Materyalleri",
                icon: "fa-solid fa-dna",
                description: "Damızlık, verimlilik ve yetiştiricilik hedeflerine uygun temsili genetik ürün grupları.",
                tags: ["Islah desteği", "Temsili katalog", "Genişletilebilir yapı"],
                group: "genetik"
            },
            {
                title: "Veteriner Medikal Ürünler",
                icon: "fa-solid fa-stethoscope",
                description: "Muayene, bakım, tedavi ve saha uygulamalarında ihtiyaç duyulan medikal sarf ürünleri.",
                tags: ["Medikal sarf", "Klinik kullanım", "Saha desteği"],
                group: "medikal"
            },
            {
                title: "Cerrahi İplikler",
                icon: "fa-solid fa-scissors",
                description: "Operasyon süreçlerinde kalite beklentisini karşılayacak cerrahi iplik ve yardımcı ürün grupları.",
                tags: ["Operasyon", "Cerrahi sarf", "Profesyonel kullanım"],
                group: "medikal"
            },
            {
                title: "Cihazlar, Mikroçip ve Okuyucular",
                icon: "fa-solid fa-microchip",
                description: "Kimliklendirme, takip ve saha operasyonları için teknik cihazlar ve destekleyici ekipmanlar.",
                tags: ["Takip çözümleri", "Okuyucu sistemleri", "Teknik ürünler"],
                group: "ekipman"
            },
            {
                title: "Yakalama Aparatları",
                icon: "fa-solid fa-toolbox",
                description: "Saha güvenliği ve pratik uygulama ihtiyaçları için tamamlayıcı yakalama ve yönlendirme ekipmanları.",
                tags: ["Saha ekipmanı", "Operasyon desteği", "Dayanıklı yapı"],
                group: "ekipman"
            },
            {
                title: "Tırnak Bakım ve Hayvancılık Ekipmanları",
                icon: "fa-solid fa-cow",
                description: "Bakım, hijyen ve günlük işletme operasyonlarına destek olan ekipman çözümleri.",
                tags: ["Bakım ürünleri", "İşletme desteği", "Genişleyen katalog"],
                group: "ekipman"
            }
        ];

        const filterData = [
            { key: "all", label: "Tümü" },
            { key: "ilac", label: "İlaçlar" },
            { key: "asi", label: "Aşılar" },
            { key: "genetik", label: "Spermalar" },
            { key: "medikal", label: "Medikal" },
            { key: "ekipman", label: "Ekipman" }
        ];

        const featuredProducts = [
            {
                category: "ilac",
                badge: "Temsili Grup",
                title: "Geniş Kullanım Alanlı Veteriner İlaç Serileri",
                note: "Katalog güncellenebilir",
                summary: "Farklı operasyon ihtiyaçları için gruplandırılabilecek veteriner ilaç portföyü.",
                bullets: [
                    "Büyükbaş ve küçükbaş uygulamalarına göre ayrıştırılabilir yapı",
                    "Yeni marka ve ürünler veri dizisi ile kolayca eklenebilir",
                    "Teklif ve bilgi talepleri için hızlı iletişim CTA'sı hazır"
                ],
                icon: "fa-solid fa-capsules"
            },
            {
                category: "asi",
                badge: "Soğuk Zincir",
                title: "Aşı ve Biyolojik Ürün Kümeleri",
                note: "Koruyucu sağlık odaklı",
                summary: "Aşı grupları, dönemsel programlar ve biyolojik ürün akışı için profesyonel görünümde kart altyapısı.",
                bullets: [
                    "Aşı özelinde ayrı içerik ve etiketleme yapılabilir",
                    "Saklama ve sevk hassasiyetini vurgulayan anlatım dili hazır",
                    "Gerçek katalog geldiğinde alt ürünlerle genişleyebilir"
                ],
                icon: "fa-solid fa-syringe"
            },
            {
                category: "genetik",
                badge: "Islah Çözümleri",
                title: "Spermalar ve Damızlık Destek Ürünleri",
                note: "Temsili örnek kart",
                summary: "Spermalar için özel anlatım dili ve uzmanlık vurgusu taşıyan, sektöre uygun kart yapısı.",
                bullets: [
                    "Irk, menşei ve verim bilgileri eklenmeye uygun modüler tasarım",
                    "Talep yönlendirmesi ve danışma CTA'ları öne çıkarılmış yapı",
                    "Farklı sperma serileri aynı sistemle çoğaltılabilir"
                ],
                icon: "fa-solid fa-dna"
            },
            {
                category: "medikal",
                badge: "Sarf ve Uygulama",
                title: "Veteriner Medikal Sarf Ürünleri",
                note: "Klinik ve saha kullanımı",
                summary: "Muayene, uygulama ve bakım süreçlerini destekleyen sarf ürün grupları için modern görünüm.",
                bullets: [
                    "Ürün bazlı kısa açıklama ve detay isteme akışı hazır",
                    "Klinik ve saha kullanımına göre etiketleme yapılabilir",
                    "Geniş katalog yapısına uygun tekrar kullanılabilir kart sistemi"
                ],
                icon: "fa-solid fa-stethoscope"
            },
            {
                category: "medikal",
                badge: "Operasyon",
                title: "Cerrahi İplik ve Operasyon Yardımcıları",
                note: "Profesyonel segment",
                summary: "Cerrahi odaklı ürünler için daha premium ve teknik algı oluşturan içerik yapısı.",
                bullets: [
                    "Ölçü, kullanım alanı ve ürün varyantı eklemeye uygun",
                    "Operasyon güveni ve kalite beklentisini destekleyen sunum",
                    "B2B müşteri görüşmeleri için güçlü kart dili"
                ],
                icon: "fa-solid fa-scissors"
            },
            {
                category: "ekipman",
                badge: "Kimliklendirme",
                title: "Mikroçipler ve Okuyucu Sistemleri",
                note: "Teknik ürün grubu",
                summary: "Mikroçip ve okuyucu çözümlerini kurumsal bir çizgide sergileyen modern kart yapısı.",
                bullets: [
                    "Teknik özellik, kullanım alanı ve uyumluluk verileri eklenebilir",
                    "Takip ve kimliklendirme ihtiyacına göre detaylandırılabilir",
                    "Kurumsal müşterilere uygun sade ama güçlü görünüm"
                ],
                icon: "fa-solid fa-microchip"
            }
        ];

window.VIPSiteData = { categoryData, filterData, featuredProducts };
