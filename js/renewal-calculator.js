/**
 * ESET Renewal Calculator Logic
 * Handles pricing tables and dynamic updates for renewal pages
 */

const RENEWAL_PRICING = {
    // HOME SOLUTIONS
    'home-essential': {
        name: 'ESET HOME Security Essential 2026',
        type: 'home',
        image: '../images/products/img_5182_fr.png',
        url: 'detail-eset-home-security-essential-2026.html',
        pricing: {
            1: [20.16, 40.32, 60.48],
            2: [24.36, 48.72, 73.08],
            3: [28.56, 57.12, 85.68],
            4: [32.76, 66.52, 98.28],
            5: [36.96, 73.95, 110.90],
            6: [41.16, 82.32, 123.48],
            7: [45.36, 92.72, 136.99],
            8: [49.36, 99.20, 148.80],
            9: [53.91, 107.91, 176.55],
            10: [74.00, 148.00, 221.99]
        }
    },
    'home-premium': {
        name: 'ESET HOME Security Premium 2026',
        type: 'home',
        image: '../images/products/img_5180_fr.png',
        url: 'detail-eset-home-security-premium-2026.html',
        pricing: {
            1: [32.76, 65.53, 98.30],
            2: [36.96, 73.94, 110.90],
            3: [41.16, 82.35, 123.51],
            4: [45.36, 90.76, 136.12],
            5: [49.55, 99.15, 148.70],
            6: [53.76, 107.58, 161.34],
            7: [57.96, 115.92, 173.95],
            8: [62.16, 124.32, 186.56],
            9: [66.42, 132.75, 199.17],
            10: [70.60, 141.20, 211.80]
        }
    },
    'nod32': {
        name: 'ESET NOD32 Antivirus 2026',
        type: 'home',
        image: '../images/products/img_3157_1700641302_fr.png',
        url: 'detail-eset-nod32-2026.html',
        pricing: {
            1: [15.96, 31.92, 47.88],
            2: [20.16, 40.32, 60.48],
            3: [24.36, 48.72, 73.08],
            4: [28.56, 57.12, 85.68]
        }
    },
    'small-business': {
        name: 'ESET Small Business Security 2026',
        type: 'business',
        image: '../images/products/img_5200_fr.png',
        url: 'detail-eset-small.html',
        tiers: [
            { min: 5, max: 10, prices: [33.90, 61.00, 91.50] },
            { min: 11, max: 25, prices: [28.80, 51.80, 77.80] },
            { min: 26, max: 49, prices: [24.60, 44.30, 66.40] },
            { min: 50, max: 99, prices: [22.50, 40.50, 60.80] },
            { min: 100, max: 249, prices: [21.50, 38.70, 58.10] },
            { min: 250, max: 499, prices: [19.40, 34.90, 52.40] },
            { min: 500, max: 999, prices: [16.30, 29.30, 44.00] }
        ]
    },
    'mobile-security': {
        name: 'ESET Mobile Security',
        type: 'home',
        image: '../images/products/img_4978_1618324048_fr.png',
        url: 'detail-eset-mobile-security.html',
        pricing: {
            1: [5.03, 10.06, 15.09]
        }
    },
    'cyber-security': {
        name: 'ESET Cyber Security (Mac)',
        type: 'home',
        image: '../images/products/img_4978_1618324048_fr.png',
        url: 'detail-eset-cybersecurity.html',
        pricing: {
            1: [15.96, 31.92, 47.88],
            2: [20.16, 40.32, 60.48],
            3: [24.36, 48.72, 73.08],
            4: [28.56, 57.12, 85.68]
        }
    },
    'cyber-security-pro': {
        name: 'ESET Cyber Security Pro (Mac)',
        type: 'home',
        image: '../images/products/img_3705_1481288498_fr.png',
        url: 'detail-eset-cyber-security-pro.html',
        pricing: {
            1: [20.16, 40.32, 60.48],
            2: [24.36, 48.72, 73.08],
            3: [28.56, 57.12, 85.68],
            4: [32.76, 66.52, 98.28]
        }
    },

    // BUSINESS SOLUTIONS
    'protect-entry': {
        name: 'ESET PROTECT Entry',
        type: 'business',
        image: '../images/products/img_2422_1573216308_fr.png',
        url: 'detail-protect-entry.html',
        tiers: [
            { min: 5, max: 10, prices: [33.90, 61.00, 91.50] },
            { min: 11, max: 25, prices: [28.80, 51.80, 77.80] },
            { min: 26, max: 49, prices: [24.60, 44.30, 66.40] },
            { min: 50, max: 99, prices: [22.50, 40.50, 60.80] },
            { min: 100, max: 249, prices: [21.50, 38.70, 58.10] },
            { min: 250, max: 499, prices: [19.40, 34.90, 52.40] },
            { min: 500, max: 999, prices: [16.30, 29.30, 44.00] }
        ]
    },
    'protect-advanced': {
        name: 'ESET PROTECT Advanced',
        type: 'business',
        image: '../images/products/img_2422_1573216308_fr.png',
        url: 'detail-protect-advanced.html',
        tiers: [
            { min: 5, max: 10, prices: [38.00, 68.40, 102.60] },
            { min: 11, max: 25, prices: [32.20, 58.00, 86.90] },
            { min: 26, max: 49, prices: [28.50, 51.30, 77.00] },
            { min: 50, max: 99, prices: [26.60, 47.90, 71.80] },
            { min: 100, max: 249, prices: [24.60, 44.30, 66.40] },
            { min: 250, max: 499, prices: [22.80, 41.00, 61.60] },
            { min: 500, max: 999, prices: [20.90, 37.60, 56.40] }
        ]
    },
    'protect-complete': {
        name: 'ESET PROTECT Complete',
        type: 'business',
        image: '../images/products/img_2422_1573216308_fr.png',
        url: 'detail-protect-completed.html',
        tiers: [
            { min: 5, max: 10, prices: [46.70, 84.10, 126.10] },
            { min: 11, max: 25, prices: [39.70, 71.50, 107.20] },
            { min: 26, max: 49, prices: [35.00, 63.00, 94.50] },
            { min: 50, max: 99, prices: [32.80, 59.00, 88.60] },
            { min: 100, max: 249, prices: [30.30, 54.50, 81.80] },
            { min: 250, max: 499, prices: [28.00, 50.40, 75.60] },
            { min: 500, max: 999, prices: [25.70, 46.20, 69.30] }
        ]
    }
};

document.addEventListener("DOMContentLoaded", function () {
    const productSelect = document.getElementById("renewal-product");
    const postesInput = document.getElementById("renewal-postes");
    const durationSelect = document.getElementById("renewal-duration");

    const resProduct = document.getElementById("res-product-name");
    const resImage = document.getElementById("res-product-image");
    const resPrice = document.getElementById("res-calculated-price");
    const resUnit = document.getElementById("res-unit-price");
    const resLink = document.getElementById("res-product-link");
    const resButton = document.getElementById("res-buy-button");

    if (!productSelect) return;

    function updateCalculator() {
        const productId = productSelect.value;
        const postes = parseInt(postesInput.value) || 1;
        const duration = parseInt(durationSelect.value) || 1; // 1, 2, 3 years

        const product = RENEWAL_PRICING[productId];
        if (!product) return;

        let unitPrice = 0;
        let totalPrice = 0;

        if (product.pricing) {
            // Fixed postes pricing
            const availablePostes = Object.keys(product.pricing).map(Number).sort((a, b) => a - b);
            let closestPoste = availablePostes.find(p => p >= postes) || availablePostes[availablePostes.length - 1];

            // Limit input if needed
            if (postes > availablePostes[availablePostes.length - 1]) {
                postesInput.value = availablePostes[availablePostes.length - 1];
                closestPoste = availablePostes[availablePostes.length - 1];
            }

            totalPrice = product.pricing[closestPoste][duration - 1];
            unitPrice = totalPrice / closestPoste;
        } else if (product.tiers) {
            // Tiered pricing
            let tier = product.tiers.find(t => postes >= t.min && postes <= t.max);
            if (!tier) {
                if (postes < product.tiers[0].min) {
                    postesInput.value = product.tiers[0].min;
                    tier = product.tiers[0];
                } else {
                    tier = product.tiers[product.tiers.length - 1];
                }
            }
            unitPrice = tier.prices[duration - 1];
            totalPrice = unitPrice * postes;
        }

        // Update UI
        if (resProduct) resProduct.textContent = product.name;
        if (resImage) resImage.src = product.image;
        if (resPrice) resPrice.textContent = totalPrice.toFixed(2) + " € TTC";
        if (resUnit) resUnit.textContent = "Prix unitaire : " + unitPrice.toFixed(2) + " €";
        if (resLink) resLink.href = product.url;
        if (resButton) {
            const cleanDuration = (duration > 1) ? duration + ' ans' : duration + ' an';
            const cleanPostes = (postes > 1) ? postes + ' postes' : postes + ' poste';
            resButton.setAttribute("onclick", `addToCart('${productId}', '${product.name}', ${totalPrice.toFixed(2)}, '${cleanDuration}', '${cleanPostes}')`);
        }
    }

    productSelect.addEventListener("change", updateCalculator);
    postesInput.addEventListener("input", updateCalculator);
    durationSelect.addEventListener("change", updateCalculator);

    // Initial update
    updateCalculator();
});
