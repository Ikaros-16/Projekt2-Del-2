const buttons = document.querySelectorAll(".buy-btn");
const cartList = document.getElementById("cartList");
const cartCount = document.getElementById("cartCount");

let itemCount = 0;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const productName = button.dataset.name;
    const productPrice = button.dataset.price;
    const emptyText = cartList.querySelector(".empty");

    if (emptyText) {
      emptyText.remove();
    }

    const newItem = document.createElement("li");
    newItem.textContent = productName + " - " + productPrice + " kr";
    cartList.appendChild(newItem);

    itemCount += 1;
    cartCount.textContent = itemCount;
  });
});
