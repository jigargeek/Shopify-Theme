document.addEventListener('DOMContentLoaded', () => {

    const slider = document.querySelector('.featured-collection-slider');

        if (!slider) return;

        new Swiper('.featured-swiper', {
            slidesPerView: Number(slider.dataset.mobile),

            spaceBetween: 20,

            loop: slider.dataset.loop === 'true',

            navigation: slider.dataset.navigation === 'true'
            ? {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev'
                }
            : false,

            pagination: slider.dataset.pagination === 'true'
            ? {
                el: '.swiper-pagination',
                clickable: true
                }
            : false,
            breakpoints: {

            768: {
                slidesPerView: Number(slider.dataset.tablet)
            },

            1024: {
                slidesPerView: Number(slider.dataset.desktop)
            }

            },
            autoplay: slider.dataset.autoplay === 'true'
            ? {
                delay: Number(slider.dataset.speed) * 1000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
                }
            : false,

        });
    // new Swiper('.featured-swiper', {

    //     slidesPerView: 1,

    //     spaceBetween: 20,

    //     navigation: {
    //         nextEl: '.swiper-button-next',
    //         prevEl: '.swiper-button-prev'
    //     },

    //     breakpoints: {

    //         768: {

    //             slidesPerView: 2

    //         },

    //         990: {

    //             slidesPerView: 3

    //         },

    //         1200: {

    //             slidesPerView: 4

    //         }

    //     }

    // });

    document.addEventListener('submit', async (event) => {

        if (!event.target.matches('.quick-add-form')) return;

        event.preventDefault();

        const formData = new FormData(event.target);

        await fetch('/cart/add.js', {

            method: 'POST',

            body: formData

        });

        document.dispatchEvent(
            new CustomEvent('cart:refresh')
        );

    });

    document.addEventListener('click', (event) => {

        const button = event.target.closest('.wishlist-btn');

        if (!button) return;

        button.classList.toggle('active');

    });

    document.querySelectorAll('.product-card').forEach(card => {
        const variants = JSON.parse(card.querySelector('.product-json').textContent);
        const selects  = card.querySelectorAll('.variant-option');
        
        selects.forEach(select => {

            select.addEventListener('change', () => {

                updateProductCard(card, variants);

            });

        });

    });
    

});

function updateProductCard(card, variants) {
    
    const selected = [];

    card.querySelectorAll('.variant-option').forEach(select => {

        selected.push(select.value);

    });

    const variant = variants.find(v =>
        JSON.stringify(v.options) === JSON.stringify(selected)
    );
    

    if (!variant) return;

    // Update image
    const image = card.querySelector('.product-image');
    
    if (variant.featured_image) {
        image.src = variant.featured_image.src;
    }

    // Update price
    card.querySelector('.product-price').innerHTML = `$${(variant.price / 100).toFixed(2)}`;

    // Store selected variant ID
    card.querySelector('.quick-view-btn').dataset.variantId = variant.id;

}