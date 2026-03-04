/* Esti Part - PC Parts Value Estimator */

var checkedParts = {};

/* ===== PARTS DATABASE ===== */

var partsDatabase = {

    /* CPU */
    "i9-13900k": { ebay: 389, newegg: 410, amazon: 399 },
    "i9-12900k": { ebay: 265, newegg: 280, amazon: 275 },
    "i7-13700k": { ebay: 275, newegg: 290, amazon: 280 },
    "i7-12700k": { ebay: 195, newegg: 210, amazon: 205 },
    "i7-12700": { ebay: 175, newegg: 190, amazon: 185 },
    "i5-13600k": { ebay: 195, newegg: 210, amazon: 200 },
    "i5-12600k": { ebay: 140, newegg: 155, amazon: 148 },
    "i5-12400": { ebay: 105, newegg: 115, amazon: 110 },
    "i3-12100": { ebay: 70, newegg: 80, amazon: 75 },
    "ryzen 9 7950x": { ebay: 395, newegg: 420, amazon: 410 },
    "ryzen 9 5950x": { ebay: 290, newegg: 310, amazon: 300 },
    "ryzen 9 5900x": { ebay: 215, newegg: 230, amazon: 225 },
    "ryzen 7 7700x": { ebay: 225, newegg: 240, amazon: 230 },
    "ryzen 7 5800x": { ebay: 155, newegg: 170, amazon: 165 },
    "ryzen 7 5800x3d": { ebay: 235, newegg: 250, amazon: 245 },
    "ryzen 5 7600x": { ebay: 160, newegg: 175, amazon: 168 },
    "ryzen 5 5600x": { ebay: 110, newegg: 125, amazon: 118 },
    "ryzen 5 5600": { ebay: 95, newegg: 105, amazon: 100 },
    "ryzen 5 3600": { ebay: 65, newegg: 72, amazon: 68 },

    /* GPU */
    "rtx 4090": { ebay: 1350, newegg: 1400, amazon: 1380 },
    "rtx 4080": { ebay: 820, newegg: 860, amazon: 840 },
    "rtx 4070 ti": { ebay: 560, newegg: 590, amazon: 575 },
    "rtx 4070": { ebay: 420, newegg: 445, amazon: 435 },
    "rtx 4060 ti": { ebay: 295, newegg: 315, amazon: 305 },
    "rtx 4060": { ebay: 235, newegg: 250, amazon: 245 },
    "rtx 3090": { ebay: 650, newegg: 690, amazon: 670 },
    "rtx 3080": { ebay: 420, newegg: 450, amazon: 435 },
    "rtx 3070": { ebay: 270, newegg: 290, amazon: 280 },
    "rtx 3060 ti": { ebay: 220, newegg: 240, amazon: 230 },
    "rtx 3060": { ebay: 175, newegg: 190, amazon: 185 },
    "rtx 2080 ti": { ebay: 280, newegg: 300, amazon: 290 },
    "rtx 2070 super": { ebay: 175, newegg: 190, amazon: 185 },
    "rtx 2060": { ebay: 120, newegg: 135, amazon: 128 },
    "rx 7900 xtx": { ebay: 680, newegg: 720, amazon: 700 },
    "rx 7900 xt": { ebay: 540, newegg: 570, amazon: 555 },
    "rx 6800 xt": { ebay: 310, newegg: 330, amazon: 320 },
    "rx 6700 xt": { ebay: 195, newegg: 210, amazon: 200 },
    "rx 6600 xt": { ebay: 145, newegg: 160, amazon: 153 },
    "gtx 1080 ti": { ebay: 165, newegg: 180, amazon: 175 },
    "gtx 1070": { ebay: 90, newegg: 100, amazon: 95 },
    "gtx 1660 super": { ebay: 95, newegg: 108, amazon: 100 },

    /* RAM */
    "corsair vengeance 16gb ddr4": { ebay: 28, newegg: 35, amazon: 32 },
    "corsair vengeance 32gb ddr4": { ebay: 52, newegg: 60, amazon: 55 },
    "corsair vengeance 16gb ddr5": { ebay: 38, newegg: 45, amazon: 42 },
    "corsair vengeance 32gb ddr5": { ebay: 65, newegg: 75, amazon: 70 },
    "g.skill trident z 16gb ddr4": { ebay: 32, newegg: 38, amazon: 35 },
    "g.skill trident z 32gb ddr4": { ebay: 55, newegg: 65, amazon: 60 },
    "g.skill trident z5 32gb ddr5": { ebay: 72, newegg: 82, amazon: 78 },
    "kingston fury 16gb ddr4": { ebay: 25, newegg: 30, amazon: 28 },
    "kingston fury 32gb ddr4": { ebay: 48, newegg: 55, amazon: 52 },
    "crucial ballistix 16gb ddr4": { ebay: 26, newegg: 32, amazon: 30 },
    "teamgroup t-force 16gb ddr4": { ebay: 24, newegg: 28, amazon: 26 },

    /* Storage */
    "samsung 970 evo 1tb": { ebay: 55, newegg: 65, amazon: 60 },
    "samsung 980 pro 1tb": { ebay: 62, newegg: 72, amazon: 68 },
    "samsung 990 pro 1tb": { ebay: 80, newegg: 90, amazon: 85 },
    "samsung 870 evo 1tb": { ebay: 52, newegg: 60, amazon: 55 },
    "wd black sn850x 1tb": { ebay: 60, newegg: 70, amazon: 65 },
    "wd black sn770 1tb": { ebay: 45, newegg: 52, amazon: 48 },
    "crucial p5 plus 1tb": { ebay: 48, newegg: 55, amazon: 52 },
    "seagate barracuda 2tb": { ebay: 28, newegg: 35, amazon: 32 },
    "wd blue 1tb hdd": { ebay: 18, newegg: 22, amazon: 20 },

    /* PSU */
    "evga 750w gold": { ebay: 55, newegg: 65, amazon: 60 },
    "evga 850w gold": { ebay: 65, newegg: 75, amazon: 70 },
    "corsair rm750": { ebay: 52, newegg: 62, amazon: 58 },
    "corsair rm850x": { ebay: 68, newegg: 78, amazon: 72 },
    "corsair rm1000x": { ebay: 90, newegg: 105, amazon: 98 },
    "seasonic focus 750w": { ebay: 58, newegg: 68, amazon: 62 },
    "seasonic focus 850w": { ebay: 70, newegg: 80, amazon: 75 },
    "thermaltake toughpower 750w": { ebay: 45, newegg: 55, amazon: 50 },

    /* Cooler */
    "noctua nh-d15": { ebay: 55, newegg: 65, amazon: 60 },
    "noctua nh-u12s": { ebay: 35, newegg: 42, amazon: 38 },
    "be quiet dark rock pro 4": { ebay: 45, newegg: 55, amazon: 50 },
    "corsair h100i": { ebay: 55, newegg: 65, amazon: 60 },
    "corsair h150i elite": { ebay: 80, newegg: 92, amazon: 85 },
    "nzxt kraken x63": { ebay: 65, newegg: 75, amazon: 70 },
    "arctic freezer 34": { ebay: 18, newegg: 24, amazon: 22 },
    "cooler master hyper 212": { ebay: 15, newegg: 22, amazon: 18 },
    "deepcool ak620": { ebay: 30, newegg: 38, amazon: 35 },

    /* Case */
    "nzxt h510": { ebay: 38, newegg: 48, amazon: 42 },
    "nzxt h7 flow": { ebay: 68, newegg: 78, amazon: 72 },
    "corsair 4000d airflow": { ebay: 52, newegg: 62, amazon: 58 },
    "corsair 5000d airflow": { ebay: 75, newegg: 85, amazon: 80 },
    "lian li o11 dynamic": { ebay: 75, newegg: 88, amazon: 82 },
    "lian li lancool ii mesh": { ebay: 45, newegg: 55, amazon: 50 },
    "fractal design meshify c": { ebay: 42, newegg: 52, amazon: 48 },
    "phanteks p400a": { ebay: 40, newegg: 48, amazon: 44 },
    "be quiet pure base 500dx": { ebay: 50, newegg: 60, amazon: 55 },

    /* Fan */
    "corsair ll120": { ebay: 18, newegg: 24, amazon: 22 },
    "corsair sp120": { ebay: 10, newegg: 14, amazon: 12 },
    "noctua nf-a12x25": { ebay: 22, newegg: 28, amazon: 25 },
    "noctua nf-f12": { ebay: 15, newegg: 20, amazon: 18 },
    "arctic p12": { ebay: 5, newegg: 8, amazon: 7 },
    "be quiet silent wings 3": { ebay: 14, newegg: 18, amazon: 16 },
    "lian li uni fan sl120": { ebay: 18, newegg: 22, amazon: 20 },
    "thermaltake riing 12": { ebay: 8, newegg: 12, amazon: 10 },

    /* Motherboard */
    "asus rog strix b550-f": { ebay: 85, newegg: 98, amazon: 92 },
    "asus rog strix b660-a": { ebay: 80, newegg: 92, amazon: 88 },
    "asus rog strix z690-a": { ebay: 140, newegg: 160, amazon: 150 },
    "msi b550 tomahawk": { ebay: 72, newegg: 82, amazon: 78 },
    "msi mag b660 tomahawk": { ebay: 75, newegg: 85, amazon: 80 },
    "msi mpg z690 edge": { ebay: 110, newegg: 125, amazon: 118 },
    "gigabyte b550 aorus elite": { ebay: 68, newegg: 78, amazon: 72 },
    "gigabyte z690 gaming x": { ebay: 90, newegg: 105, amazon: 98 },
    "asrock b550 phantom gaming": { ebay: 55, newegg: 65, amazon: 60 }
};

/* ===== PREBUILT DATABASE (Dell models only) ===== */

var prebuiltsDatabase = {

    "dell xps 8940": {
        ebay: 520, newegg: 560, amazon: 540,
        components: [
            { name: "Intel i7-11700", price: 155 },
            { name: "NVIDIA GTX 1660 Ti", price: 140 },
            { name: "16GB DDR4 RAM", price: 28 },
            { name: "512GB NVMe SSD", price: 32 },
            { name: "1TB HDD", price: 18 },
            { name: "500W PSU", price: 25 },
            { name: "Dell Case", price: 20 },
            { name: "Intel Stock Cooler", price: 8 }
        ]
    },

    "dell xps 8950": {
        ebay: 720, newegg: 760, amazon: 740,
        components: [
            { name: "Intel i7-12700", price: 175 },
            { name: "NVIDIA RTX 3060 Ti", price: 220 },
            { name: "16GB DDR5 RAM", price: 38 },
            { name: "512GB NVMe SSD", price: 32 },
            { name: "1TB HDD", price: 18 },
            { name: "500W PSU", price: 25 },
            { name: "Dell Case", price: 22 },
            { name: "Intel Stock Cooler", price: 8 }
        ]
    },

    "dell g5 5090": {
        ebay: 580, newegg: 620, amazon: 600,
        components: [
            { name: "Intel i7-10700", price: 155 },
            { name: "NVIDIA GTX 1660 Super", price: 130 },
            { name: "16GB DDR4 RAM", price: 28 },
            { name: "512GB SSD", price: 30 },
            { name: "1TB HDD", price: 18 },
            { name: "460W Dell PSU", price: 20 },
            { name: "Dell G5 Case", price: 25 }
        ]
    },

    "dell inspiron 3910": {
        ebay: 320, newegg: 350, amazon: 335,
        components: [
            { name: "Intel i5-12400", price: 105 },
            { name: "Intel UHD 730 (iGPU)", price: 0 },
            { name: "8GB DDR4 RAM", price: 15 },
            { name: "256GB NVMe SSD", price: 20 },
            { name: "300W Dell PSU", price: 15 },
            { name: "Dell Inspiron Case", price: 18 },
            { name: "Intel Stock Cooler", price: 8 }
        ]
    },

    "dell optiplex 7090": {
        ebay: 380, newegg: 410, amazon: 395,
        components: [
            { name: "Intel i7-11700", price: 155 },
            { name: "Intel UHD 750 (iGPU)", price: 0 },
            { name: "16GB DDR4 RAM", price: 28 },
            { name: "256GB NVMe SSD", price: 20 },
            { name: "260W Dell PSU", price: 15 },
            { name: "Dell OptiPlex Case", price: 18 }
        ]
    },

    "dell vostro 3910": {
        ebay: 290, newegg: 315, amazon: 300,
        components: [
            { name: "Intel i5-12400", price: 105 },
            { name: "Intel UHD 730 (iGPU)", price: 0 },
            { name: "8GB DDR4 RAM", price: 15 },
            { name: "256GB SSD", price: 18 },
            { name: "300W Dell PSU", price: 15 },
            { name: "Dell Vostro Case", price: 16 }
        ]
    },

    "dell alienware aurora r13": {
        ebay: 880, newegg: 940, amazon: 910,
        components: [
            { name: "Intel i7-12700KF", price: 195 },
            { name: "NVIDIA RTX 3080", price: 420 },
            { name: "16GB DDR5 RAM", price: 38 },
            { name: "512GB NVMe SSD", price: 32 },
            { name: "1TB HDD", price: 18 },
            { name: "750W Alienware PSU", price: 50 },
            { name: "Alienware Aurora Case", price: 45 },
            { name: "Alienware 120mm AIO", price: 42 }
        ]
    },

    "dell alienware aurora r15": {
        ebay: 1100, newegg: 1160, amazon: 1130,
        components: [
            { name: "Intel i9-13900KF", price: 389 },
            { name: "NVIDIA RTX 4080", price: 820 },
            { name: "32GB DDR5 RAM", price: 65 },
            { name: "1TB NVMe SSD", price: 55 },
            { name: "1000W PSU", price: 90 },
            { name: "Alienware Case", price: 50 },
            { name: "Alienware 240mm AIO", price: 65 }
        ]
    }
};

/* ===== DIRECT LOOKUP ===== */

function lookupPart(input) {
    var key = input.toLowerCase().trim();
    return partsDatabase[key] || null;
}

function lookupPrebuilt(input) {
    var key = input.toLowerCase().trim();
    return prebuiltsDatabase[key] || null;
}

function formatPrice(num) {
    return "$" + num.toFixed(2);
}

/* ===== PART-BY-PART PRICE CHECK ===== */

function checkPartPrice(category) {
    var inputEl = document.getElementById("input-" + category);
    var resultEl = document.getElementById("result-" + category);
    var userInput = inputEl.value.trim();

    if (userInput.length === 0) {
        resultEl.innerHTML = '<span class="result-not-found">Please enter a part name first.</span>';
        return;
    }

    resultEl.innerHTML = '<div class="loading-dots"><span></span><span></span><span></span></div>';

    setTimeout(function () {
        var data = lookupPart(userInput);

        if (!data) {
            resultEl.innerHTML = '<span class="result-not-found">No match found for "' + escapeHtml(userInput) + '".</span>';
            delete checkedParts[category];
            updateTotal();
            return;
        }

        var avg = (data.ebay + data.newegg + data.amazon) / 3;
        checkedParts[category] = avg;

        var html = '<div class="result-content">';
        html += '<span class="result-price">' + formatPrice(avg) + '</span>';
        html += '<div class="result-breakdown">';
        html += '<span><span class="retailer-dot ebay"></span> eBay ' + formatPrice(data.ebay) + '</span>';
        html += '<span><span class="retailer-dot newegg"></span> Newegg ' + formatPrice(data.newegg) + '</span>';
        html += '<span><span class="retailer-dot amazon"></span> Amazon ' + formatPrice(data.amazon) + '</span>';
        html += '</div>';
        html += '</div>';

        resultEl.innerHTML = html;
        updateTotal();
    }, 500);
}

/* ===== TOTAL CALCULATION ===== */

function updateTotal() {
    var totalEl = document.getElementById("totalValue");
    if (!totalEl) return;
    var total = 0;
    var keys = Object.keys(checkedParts);
    for (var i = 0; i < keys.length; i++) {
        total += checkedParts[keys[i]];
    }
    totalEl.textContent = formatPrice(total);
}

/* ===== PREBUILT PRICE CHECK ===== */

function checkPrebuiltPrice() {
    var inputEl = document.getElementById("prebuiltInput");
    var resultEl = document.getElementById("prebuiltResult");
    var userInput = inputEl.value.trim();

    if (userInput.length === 0) {
        resultEl.innerHTML = '<div class="not-found-card"><div class="nf-icon">🔍</div><h4>Enter a Model Name</h4><p>Type a Dell model name above and click Check Price.</p></div>';
        return;
    }

    resultEl.innerHTML =
        '<div style="text-align:center;padding:32px;">' +
        '<div class="loading-dots"><span></span><span></span><span></span></div>' +
        '<p style="color:var(--text-muted);margin-top:10px;font-size:0.85rem;">Looking up model...</p>' +
        '</div>';

    setTimeout(function () {
        var data = lookupPrebuilt(userInput);

        if (!data) {
            resultEl.innerHTML =
                '<div class="not-found-card"><div class="nf-icon">😕</div>' +
                '<h4>No Match Found</h4>' +
                '<p>"' + escapeHtml(userInput) + '" was not found. Make sure you entered an exact Dell model name.</p></div>';
            return;
        }

        var avg = (data.ebay + data.newegg + data.amazon) / 3;

        var html = '<div class="prebuilt-result-card">';
        html += '<div class="prebuilt-total-price">' + formatPrice(avg) + '</div>';
        html += '<div class="prebuilt-subtitle">Estimated Used Market Value</div>';

        html += '<div class="prebuilt-breakdown-grid">';
        html += '<div class="prebuilt-retailer"><div class="retailer-name">eBay</div><div class="retailer-price">' + formatPrice(data.ebay) + '</div></div>';
        html += '<div class="prebuilt-retailer"><div class="retailer-name">Newegg</div><div class="retailer-price">' + formatPrice(data.newegg) + '</div></div>';
        html += '<div class="prebuilt-retailer"><div class="retailer-name">Amazon</div><div class="retailer-price">' + formatPrice(data.amazon) + '</div></div>';
        html += '</div>';

        if (data.components && data.components.length > 0) {
            html += '<div class="prebuilt-parts-title">Estimated Part Values</div>';
            html += '<div class="prebuilt-parts-list">';
            for (var i = 0; i < data.components.length; i++) {
                var comp = data.components[i];
                html += '<div class="prebuilt-part-item">';
                html += '<span class="part-name">' + comp.name + '</span>';
                html += '<span class="part-price">' + (comp.price > 0 ? formatPrice(comp.price) : "—") + '</span>';
                html += '</div>';
            }
            html += '</div>';
        }

        html += '</div>';
        resultEl.innerHTML = html;
    }, 600);
}

/* ===== UTILITY ===== */

function escapeHtml(text) {
    var div = document.createElement("div");
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}

/* ===== ENTER KEY SUPPORT ===== */

document.addEventListener("DOMContentLoaded", function () {
    var cats = ["cpu", "gpu", "ram", "storage", "psu", "cooler", "case", "fan", "motherboard"];
    for (var i = 0; i < cats.length; i++) {
        (function (cat) {
            var el = document.getElementById("input-" + cat);
            if (el) el.addEventListener("keydown", function (e) { if (e.key === "Enter") checkPartPrice(cat); });
        })(cats[i]);
    }
    var pb = document.getElementById("prebuiltInput");
    if (pb) pb.addEventListener("keydown", function (e) { if (e.key === "Enter") checkPrebuiltPrice(); });
});
