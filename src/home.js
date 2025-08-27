export function showHome() {
 const content = document.querySelector('#content');
content.textContent=""
  const headingFirst = document.createElement("h1");
  headingFirst.textContent = "Welcome to Savory Delights";
  const homeInfo = document.createElement("p");
  homeInfo.textContent =
    "At The Savory Delights, we serve fresh, delicious meals made with love. Come enjoy a cozy dining experience with a menu crafted to delight every taste.”";
  const imageHome = document.createElement("img");
  imageHome.src =
    "https://t3.ftcdn.net/jpg/03/24/73/92/360_F_324739203_keeq8udvv0P2h1MLYJ0GLSlTBagoXS48.jpg";
  imageHome.alt = "Restaurant Image";
  content.appendChild(headingFirst)
  content.appendChild(homeInfo)
  content.appendChild(imageHome)
}
