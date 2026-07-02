document.addEventListener('DOMContentLoaded', () => {

    const modal = document.querySelector('.quick-view-modal');
    const body = document.querySelector('.quick-view-body');

    let variants = [];
    let selects = [];

    // ==========================
    // Open Quick View
    // ==========================

    document.addEventListener('click', async (event) => {
        const button = event.target.closest('.quick-view-btn');
        if (!button) return;
        const variantId = button.dataset.variantId;
        const sectionId = button.dataset.sectionId;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        body.innerHTML = '<p class="loading">Loading...</p>';
        console.log('Variant ID:', variantId);
        console.log('URL:', `${button.dataset.url}?variant=${variantId}&section_id=${sectionId}`);
        try {

            const response = await fetch(
                `${button.dataset.url}?variant=${variantId}&section_id=${sectionId}`
            );

            const html = await response.text();

            body.innerHTML = html;

            initializeQuickView();

        } catch (error) {

            console.error(error);

            body.innerHTML = `
                <p>Unable to load product.</p>
            `;

        }

    });

    // ==========================
    // Close Modal
    // ==========================

    function closeModal() {

        modal.classList.remove('active');
        document.body.style.overflow = '';

        body.innerHTML = '';

    }

    document.querySelector('.quick-view-close')
        .addEventListener('click', closeModal);

    document.querySelector('.quick-view-overlay')
        .addEventListener('click', closeModal);

    // ==========================
    // Initialize Product
    // ==========================

    function initializeQuickView() {

        const json = body.querySelector('.product-variants-json');

        if (!json) return;

        variants = JSON.parse(json.textContent);

        selects = body.querySelectorAll('.variant-option');

        selects.forEach(select => {

            select.addEventListener('change', updateVariant);

        });

    }

    // ==========================
    // Variant Change
    // ==========================

    function updateVariant() {

        const options = [];

        selects.forEach(select => {

            options.push(select.value);

        });

        const variant = variants.find(v => {

            return JSON.stringify(v.options) === JSON.stringify(options);

        });

        if (!variant) return;

        // Variant ID

        const variantInput = body.querySelector('.variant-id');

        if (variantInput) {

            variantInput.value = variant.id;

        }

        // Price

        const price = body.querySelector('.quick-view-price');
        console.log(price);
        if (price) {
            price.innerHTML = `$${(variant.price / 100).toFixed(2)}`;
        }

        // Image

        const image = body.querySelector('.quick-view-image');

        if (image && variant.featured_image) {

            image.src = variant.featured_image.src;

        }

        // Button

        const addToCart = body.querySelector('.quick-view-add-to-cart');

        if (addToCart) {

            if (variant.available) {

                addToCart.disabled = false;
                addToCart.textContent = 'Add to Cart';

            } else {

                addToCart.disabled = true;
                addToCart.textContent = 'Sold Out';

            }

        }

        // URL

        history.replaceState(
            {},
            '',
            `${location.pathname}?variant=${variant.id}`
        );

    }

    

    

});