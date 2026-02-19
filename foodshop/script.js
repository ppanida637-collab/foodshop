/* =========================
   โหลดเมนู
========================= */
let foods = JSON.parse(localStorage.getItem("foods")) || [
    { name: "ข้าวผัด", price: 50, category: "food", image: "https://via.placeholder.com/150" },
    { name: "ส้มตำ", price: 40, category: "food", image: "https://via.placeholder.com/150" },
    { name: "ชาไทย", price: 30, category: "drink", image: "https://via.placeholder.com/150" }
];

function saveFoods() {
    localStorage.setItem("foods", JSON.stringify(foods));
}

/* =========================
   แสดงเมนู
========================= */
function showMenu(category, isAdmin = false) {
    let menuDiv = document.getElementById("menu");
    if (!menuDiv) return;

    menuDiv.innerHTML = "";

    foods.forEach((item, index) => {
        if (!category || item.category === category) {
            menuDiv.innerHTML += `
                <div class="card">
                    <img src="${item.image}" 
                         style="width:100%; height:150px; object-fit:cover; border-radius:10px;">
                    <h3>${item.name}</h3>
                    <p>${item.price} บาท</p>
                    ${
                        isAdmin
                        ? `<button onclick="deleteFood(${index})">ลบเมนู</button>`
                        : `<button onclick="addToCart('${item.name}', ${item.price})">เพิ่มลงตะกร้า</button>`
                    }
                </div>
            `;
        }
    });
}

/* =========================
   เพิ่มเมนู (Admin)
========================= */
function addFood() {
    let name = document.getElementById("foodName").value;
    let price = document.getElementById("foodPrice").value;
    let category = document.getElementById("foodCategory").value;
    let image = document.getElementById("foodImage").value;

    if (name && price && image) {
        foods.push({
            name: name,
            price: parseInt(price),
            category: category,
            image: image
        });

        saveFoods();
        alert("เพิ่มเมนูเรียบร้อย");
        location.reload();
    } else {
        alert("กรอกข้อมูลให้ครบ");
    }
}

/* =========================
   ลบเมนู
========================= */
function deleteFood(index) {
    if (confirm("ต้องการลบเมนูนี้ใช่หรือไม่?")) {
        foods.splice(index, 1);
        saveFoods();
        location.reload();
    }
}

/* =========================
   ระบบตะกร้า
========================= */
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("เพิ่มลงตะกร้าแล้ว");
}

function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartDiv = document.getElementById("cart");
    let total = 0;

    if (!cartDiv) return;

    cartDiv.innerHTML = "";

    cart.forEach((item) => {
        total += item.price;
        cartDiv.innerHTML += `
            <p>${item.name} - ${item.price} บาท</p>
        `;
    });

    document.getElementById("total").innerText = total;
}

function checkout() {
    alert("ชำระเงินสำเร็จ 🎉");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}
