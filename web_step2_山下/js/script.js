document.addEventListener('DOMContentLoaded', () => {
    initKvCarousel();
    initProductSlider();
});


/**
 * キービジュアルの背景画像を一定間隔でフェード切り替えする
 */
function initKvCarousel() {
    const FADE_INTERVAL = 4000;

    const images = document.querySelectorAll('.p-kv__image');
    if (images.length === 0) return;

    let currentIndex = 0;

    const showNextImage = () => {
        images[currentIndex].classList.remove('is-active');
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].classList.add('is-active');
    };

    setInterval(showNextImage, FADE_INTERVAL);
}


/**
 * 商品スライダー。中央の商品に is-active を付け、横スクロール位置を同期させる
 */
function initProductSlider() {
    const SLIDE_INTERVAL = 5000;

    const track = document.querySelector('.p-product__track');
    const units = document.querySelectorAll('.p-product__unit');
    const prevButton = document.querySelector('.p-product__button--prev');
    const nextButton = document.querySelector('.p-product__button--next');

    if (!track || units.length === 0) return;

    // HTML で is-active が付いている商品を初期位置にする（無ければ先頭）
    const initialIndex = [...units].findIndex(unit => unit.classList.contains('is-active'));
    let currentIndex = initialIndex === -1 ? 0 : initialIndex;

    /** 要素を track の中央に置くための scrollLeft を返す（計算のみ） */
    const centerOf = (element) =>
        element.offsetLeft - track.clientWidth / 2 + element.clientWidth / 2;

    /** 指定インデックスの商品をアクティブにし、中央へスクロールする */
    const moveToSlide = (index, behavior = 'smooth') => {
        currentIndex = index;

        units.forEach((unit, i) => {
            unit.classList.toggle('is-active', i === index);
        });

        track.scrollTo({ left: centerOf(units[index]), behavior });
    };

    const nextSlide = () => moveToSlide((currentIndex + 1) % units.length);
    const prevSlide = () => moveToSlide((currentIndex - 1 + units.length) % units.length);

    // 初回だけアニメーションなしで配置する
    moveToSlide(currentIndex, 'instant');

    setInterval(nextSlide, SLIDE_INTERVAL);

    if (!prevButton || !nextButton) {
        console.warn('スライダーのボタンが見つかりません。クラス名を確認してください。');
        return;
    }

    nextButton.addEventListener('click', nextSlide);
    prevButton.addEventListener('click', prevSlide);
}
