// Shopping Cart interactions for the provided HTML/CSS

(function () {
    const productsContainer = document.querySelector('.list-products');
    const totalEl = document.querySelector('.total');

    if (!productsContainer || !totalEl) return;

    const parsePrice = (str) => {
        // accepts formats like "100 $" or "$100" or "100$
        if (!str) return 0;
        return Number(String(str).replace(/[^0-9.\-]/g, '')) || 0;
    };

    const formatPrice = (num) => `${num} $`;

    const getCardElements = (anyChildEl) => {
        // find the closest card and its useful bits
        const card = anyChildEl.closest('.card');
        if (!card) return {};
        return {
            card,
            unitPriceEl: card.querySelector('.unit-price'),
            qtyEl: card.querySelector('.quantity'),
            heartEl: card.querySelector('.fa-heart'),
        };
    };

    const updateTotal = () => {
        let total = 0;
        // Sum across existing cards (those not deleted)
        productsContainer.querySelectorAll('.card').forEach((card) => {
            const price = parsePrice(card.querySelector('.unit-price')?.textContent);
            const qty = Number(card.querySelector('.quantity')?.textContent || 0);
            total += price * qty;
        });
        totalEl.textContent = formatPrice(total);
    };

    // Event delegation for all icons +/-/trash/heart
    productsContainer.addEventListener('click', (e) => {
        const target = e.target;
        if (!(target instanceof Element)) return;

        // PLUS
        if (target.classList.contains('fa-plus-circle')) {
            const { qtyEl } = getCardElements(target);
            if (!qtyEl) return;
            qtyEl.textContent = String(Number(qtyEl.textContent || 0) + 1);
            updateTotal();
            return;
        }

        // MINUS (no negative quantities)
        if (target.classList.contains('fa-minus-circle')) {
            const { qtyEl } = getCardElements(target);
            if (!qtyEl) return;
            const current = Math.max(0, Number(qtyEl.textContent || 0) - 1);
            qtyEl.textContent = String(current);
            updateTotal();
            return;
        }

        // TRASH (remove the product card entirely)
        if (target.classList.contains('fa-trash-alt')) {
            const card = target.closest('.card');
            if (!card) return;
            // In your markup, each .card is inside a wrapper .card-body (outer), remove that wrapper if present
            const wrapper = card.parentElement?.classList.contains('card-body')
                ? card.parentElement
                : card;
            wrapper?.remove();
            updateTotal();
            return;
        }

        // HEART (toggle like color)
        if (target.classList.contains('fa-heart')) {
            // Toggle a simple inline color (so we don't have to edit CSS)
            const isLiked = target.getAttribute('data-liked') === 'true';
            target.setAttribute('data-liked', String(!isLiked));
            target.style.color = isLiked ? 'black' : 'crimson';
            target.style.transition = 'color 150ms ease-in-out';
            return;
        }
    });

    // Initialize: ensure totals are correct on load (in case of preset quantities)
    document.addEventListener('DOMContentLoaded', updateTotal);
    // Also run immediately in case this script is placed at the end of body
    updateTotal();
})();
