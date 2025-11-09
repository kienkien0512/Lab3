// Bài tập 1: Chuyển đổi hàm

const multiplyArrow = (a, b) => a * b;
console.log(multiplyArrow(3, 4));

const isPositiveArrow = (number) => number >= 0;
console.log(isPositiveArrow(5));

const getRandomNumberArrow = () => Math.random();
console.log(getRandomNumberArrow());

document.addEventListener("click", () => {
  console.log("Clicked!");
});

// Bài tập 2: Sử dụng Default Parameters

function createUser(name = "Anonymous", age = 18, isAdmin = false) {
  return {
    name,
    age,
    isAdmin,
  };
}
console.log(createUser());

// Bài tập 3: Rest và Spread

// 1. mergeArrays
function mergeArrays(...arrays) {
  return [].concat(...arrays);
}

// 2. sumAll
function sumAll(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

// 3. createProduct
function createProduct(info) {
  const defaultProduct = {
    name: "Sản phẩm chưa có tên",
    price: 0,
    quantity: 0,
    category: "Chưa phân loại"
  };

  return { ...defaultProduct, ...info };
}

// Test
console.log(mergeArrays([1, 2], [3, 4], [5]));
console.log(sumAll(1, 2, 3, 4, 5));
console.log(createProduct({ name: "Laptop", price: 15000 }));




