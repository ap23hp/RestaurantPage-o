
export function showContact(){
  const content = document.querySelector('#content');
content.textContent=""

      // Headline
    const headline = document.createElement('h1');
    headline.textContent = "Contact Us";
    content.appendChild(headline);

    
    // Description
    const description = document.createElement('p');
    description.textContent = "We’d love to hear from you! Reach out to make a reservation or just say hello.";
    content.appendChild(description);

        // Contact details list
    const contactList = document.createElement('ul');

    const details = [
        { label: "Address", value: "123 Flavor Street, Foodtown" },
        { label: "Phone", value: "(123) 456-7890" },
        { label: "Email", value: "info@savorydelight.com" },
    ];

    details.forEach(detail => {
        const li = document.createElement('li');
        li.textContent = `${detail.label}: ${detail.value}`;
        contactList.appendChild(li);
    });

    content.appendChild(contactList);
}