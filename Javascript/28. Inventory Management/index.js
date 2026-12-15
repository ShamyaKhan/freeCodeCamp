const inventory = [];

function findProductIndex(productName) {
  return inventory.findIndex(
    (product) => product.name === productName.toLowerCase(),
  );
}

function addProduct(product) {
  const productName = product.name.toLowerCase();
  const index = findProductIndex(productName);

  if (index !== -1) {
    inventory[index].quantity += product.quantity;
    console.log(`${productName} quantity updated`);
  } else {
    inventory.push({
      name: productName,
      quantity: product.quantity,
    });
    console.log(`${productName} added to inventory`);
  }
}

function removeProduct(productName, quantity) {
  const name = productName.toLowerCase();
  const index = findProductIndex(name);

  if (index === -1) {
    console.log(`${name} not found`);
    return;
  }

  const product = inventory[index];

  if (product.quantity < quantity) {
    console.log(
      `Not enough ${name} available, remaining pieces: ${product.quantity}`,
    );
    return;
  }

  product.quantity -= quantity;

  console.log(`Remaining ${name} pieces: ${product.quantity}`);

  if (product.quantity === 0) {
    inventory.splice(index, 1);
  }
}
