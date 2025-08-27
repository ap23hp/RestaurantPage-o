export function showMenu(){
     const content = document.querySelector('#content');
content.textContent=""
        // Headline
    const headline = document.createElement('h1');
    headline.textContent = "Our Menu";
    content.appendChild(headline);

    // Description
    const description = document.createElement('p');
    description.textContent = "Explore our wide range of dishes, from classic comfort food to chef’s specials.";
    content.appendChild(description);

      // Menu items list
    const menuList = document.createElement('ul');

    const items = [
        { name: "Spaghetti Bolognese", price: "$12" },
        { name: "Grilled Chicken Salad", price: "$10" },
        { name: "Vegan Burger", price: "$11" },
        { name: "Chocolate Lava Cake", price: "$6" },
    ];
    items.forEach((ele)=>{
const listItem=document.createElement("li")
listItem.textContent=`${ele.name}: ${ele.price}`
menuList.appendChild(listItem)

    })

 content.appendChild(menuList);
}
