document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("awards-container");
    try {
        const str = window.BACKUP_DATA.letopis.data.nominations_json_srp_kids;
        const categoryOrder = ['mvp сезона', 'железная воля', 'открытие сезона', 'прогресс года'];
        const rank = title => {
            const index = categoryOrder.indexOf(String(title).trim().toLowerCase());
            return index < 0 ? categoryOrder.length : index;
        };
        const nominations = JSON.parse(str).sort((a, b) =>
            Number(b.year) - Number(a.year) ||
            rank(a.title) - rank(b.title) ||
            String(a.title).localeCompare(String(b.title), 'ru')
        );
        
        container.innerHTML = "";

        if (nominations.length === 0) {
            container.innerHTML = "<p>Пока нет номинаций.</p>";
            return;
        }

        // Функция подбора картинки под название номинации
        function getTrophyImage(title) {
            const t = title.toLowerCase();
            // Жесткое распределение наших 4 картинок
            if (t.includes('mvp')) return 'assets/award-mvp.webp'; // Золотой мяч на подставке
            if (t.includes('воля')) return 'assets/award-globe.webp'; // Мяч на ножках
            if (t.includes('прогресс')) return 'assets/award-boot.webp'; // Золотая бутса
            if (t.includes('открытие')) return 'assets/award-wreath.webp'; // Лавровый венок
            
            // Если появится номинация "Бомбардир", дадим ей бутсу
            if (t.includes('бомбардир')) return 'assets/award-boot.webp';

            return 'assets/award-mvp.webp'; // Картинка по умолчанию
        }

        nominations.forEach(n => {
            const desc = n.description ? n.description.replace(/\n/g, '<br>') : '';
            const imgSrc = getTrophyImage(n.title);

            const card = document.createElement("div");
            card.className = "award-card";
            card.innerHTML = `
                <div class="award-image" style="padding: 0; overflow: hidden;">
                    <img src="${imgSrc}" alt="${n.title}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.style.display='none'">
                </div>
                <div class="award-content">
                    <div class="award-title">${n.title} (${n.year})</div>
                    <div class="award-subtitle">Номинация сезона</div>
                    <div class="award-player">${n.player || 'Команда'}</div>
                    <div class="award-desc">${desc}</div>
                </div>
            `;
            container.appendChild(card);
        });
    } catch (e) {
        container.innerHTML = `<p>Ошибка: ${e.message}</p>`;
    }
});


