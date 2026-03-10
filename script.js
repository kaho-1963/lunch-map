// スムーズスクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ページロード時のアニメーション
window.addEventListener('load', () => {
    const cards = document.querySelectorAll('.restaurant-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// 現在時刻に基づいて営業中かどうかを表示する機能（拡張可能）
function checkOpenStatus() {
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();

    // この機能は将来的に各レストランカードに営業状態を表示するために使用できます
    console.log(`現在時刻: ${hour}時, 曜日: ${day}`);
}

checkOpenStatus();
