let products=[
    [1,"Apple",100,100], //Product ID, Name, Cost, Quantity
    [2,"Banana",80,100],
    [3,"Chocolate",120,100],
    [4,"Door",1000,100],
    [5,"Egg",20,100]
];

let cart=[]; //The empty cart

function main()
{  
    let choice=4;
    console.log("What do you want to do today?\n Press the corresponding number \n1. View Products \n2.Add to Cart \n3.Remove from Cart \n4.Checkout \n5.Exit");
    switch(choice) //switch case for when we implement input from users
    {
        case 1:
            viewProduct();
            break;
        case 2:
            addToCart();
            break;
        case 3:
            removeFromCart();
            break;
        case 4:
            viewCart();
            break;
        case 5: 
            checkOut();
            break;
        case 6:
            console.log("Bye byee");
            break;
        default:
            console.log("Invalid");
            main();
    }
}



main();

function viewProduct()
{
    for(let i=0;i<products.length;i++) //simply lists the products
    {
        console.log(products[i]);
    }
}

function addToCart()
{
    let productID=3, quantity=0; //user puts in the id when input is implemented
    let product=products[productID-1]; //gets the specific product user chooses according to id
    product[3]--; //decrease the stock quantity by 1
    quantity++; //increase the quantity in cart
    cart.push([product[0],product[1],product[2],quantity]);
    viewCart();
}

function viewCart()
{
    console.log("Cart Items");
    for(let i=0;i<cart.length;i++)
    {
        console.log(cart[i]);
    }
}

function removeFromCart()
{
    // let id = cart.length-1; //get the id of the product
    // let product2=products[id]; 
    // product2[0]++; // incremented the stock quantity
    console.log(cart.pop()); //the popped array
    viewCart();
}

function checkOut()
{
    let j=0;
    let total=0, grandtotal=0;
    for(j=0;j<cart.length;j++)
    {
        let product=cart[i];
        for(i=0;i<product.length;i++)
        {
            total=product[2]*product[3];
        }
        grandtotal=grandtotal+total;
    }
    console.log("Your total is");
    console.log(grandtotal);

}