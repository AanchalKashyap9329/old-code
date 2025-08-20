document.addEventListener("DOMContentLoaded", function () {
    let items = document.querySelectorAll('.item');

    if (items.length === 0) {
        console.error("No items found! Check your HTML.");
    } else {
        console.log("Items found:", items);
    }

    items.forEach(item => {
        item.addEventListener('click', function () {
            console.log('Clicked:', this.textContent);
            this.style.backgroundColor = "lightblue";
        });
    });
});
