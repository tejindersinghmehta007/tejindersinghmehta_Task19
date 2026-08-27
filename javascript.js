let cart = [];
let total = 0;
function goToServices() {
    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });
}
// service add up
function addItem(name, price) {

    cart.push({
        name: name,
        price: price
    });

    total = total + price;

    displayCart();
}
// service to be deleted
function removeItem(name) {

    let index = cart.findIndex(function(item) {
        return item.name === name;
    });

    if (index !== -1) {

        total = total - cart[index].price;

        cart.splice(index, 1);

        displayCart();

    } else {

        alert("This item is not in your cart.");

    }
}
// showing cart
function displayCart() {

    let cartList = document.getElementById("cartList");

    cartList.innerHTML = "";

    if (cart.length === 0) {

        cartList.innerHTML = "<p>No items added yet.</p>";

    } else {

        cart.forEach(function(item) {

            let p = document.createElement("p");

            p.innerText = item.name + " - ₹" + item.price;

            cartList.appendChild(p);

        });

    }

    document.getElementById("total").innerText = total;
}
// in order to Book service
function bookService() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    if (name === "" || email === "" || phone === "") {

        alert("Please fill all the fields.");

        return;
    }

    if (cart.length === 0) {

        alert("Please add at least one service.");

        return;
    }
    let orderDetails = "";

    cart.forEach(function(item) {

        orderDetails += item.name + " - ₹" + item.price + "\n";

    });


    let templateParams = {

        customer_name: name,

        customer_email: email,

        customer_phone: phone,

        services: orderDetails,

        total_amount: total

    };


    emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        templateParams
    )
    .then(function() {

        document.getElementById("message").innerText =
            "Thank you For Booking the Service We will get back to you soon!";

    })
    .catch(function(error) {

        console.log(error);

        alert("Email could not be sent.");

    });
}