// PRELOADER
window.addEventListener("load",function(){
            document.getElementById("preloader").style.display='none';
        })

// 1ST API: BOOK SECTION
let book = {
    fetchBook: function(bookName) {

        let slug = bookName.trim().toLowerCase().replace(/\s+/g, '-');

        fetch('https://greenlitbooks.com/api/v1/books/' + encodeURIComponent(slug))
            .then((response) => {
                if (!response.ok) {
                    throw new Error("No book found");
                }
                return response.json();
            })
            .then((data) => {
                this.displayBook(data);
            })
            .catch((error) => {
                console.error(error);
                alert('No book found');
            });
    },

    displayBook: function(data) {

        const { title, author, descriptions, coverImage } = data.book;

        document.querySelector('#book-title').textContent = title;
        document.querySelector('#book-author').textContent = author;
        document.querySelector('#book-description').textContent = descriptions.hook;
        document.querySelector('#book-image').src = coverImage;
    },

    search: function() {
        this.fetchBook(document.querySelector('#search-input').value);
    }
};

const searchBtn = document.querySelector('#search-btn');

if (searchBtn) {

    searchBtn.addEventListener('click', function() {
        book.search();
    });

    book.fetchBook('Tie It Out');
}


// CART SECTION

let items = JSON.parse(localStorage.getItem('items')) || [];

const addbtn = document.getElementById('topsale-btn');

if (addbtn) {

    addbtn.addEventListener('click', (e) => {

        const item = {
            name: document.querySelector('#book-title').textContent,
            image: document.querySelector('#book-image').src
        };

        items.push(item);

        localStorage.setItem('items', JSON.stringify(items));

        alert('Item added to cart!');

        displayCart();
    });
}


function displayCart() {

    const cartlist = document.querySelector('#cart-list');

    if (!cartlist) {
        return;
    }

    cartlist.innerHTML = '';

    items.forEach((item) => {

        const bigitem = document.createElement('div');
        const itemname = document.createElement('p');
        const itemimage = document.createElement('img');
        const removebtn = document.createElement('button');

        removebtn.classList.add('remove');
        bigitem.classList.add('bigitem');
        itemimage.classList.add('itemimage');
        itemname.classList.add('itemname');

        removebtn.innerHTML = 'Remove';

        itemname.textContent = item.name;
        itemimage.src = item.image;

        cartlist.appendChild(bigitem);

        bigitem.appendChild(itemname);
        bigitem.appendChild(itemimage);
        bigitem.appendChild(removebtn);

        removebtn.addEventListener("click", (e) => {

            items = items.filter((i) => i != item);

            localStorage.setItem('items', JSON.stringify(items));

            displayCart();
        });
    });
}

// Display previously saved items when the page loads
displayCart();


// DARK MODE SECTION

const button = document.getElementById("darkmode-btn");
const body = document.querySelector("body");

if (button) {

    button.addEventListener("click", (e) => {
        body.classList.toggle('dark');
    });
}

//2ND API: QUOTES
let quote={
     fetchQuote:function(quotetext){
        fetch('https://api.adviceslip.com/advice')
    .then((response)=>{
        return(response.json());
    })
    .then((data)=>{
        this.displayQuote(data)
    });

    },
    displayQuote: function(data){
        const {advice}=data.slip;
        document.querySelector("#quote-text").innerHTML=advice;
    },
    refreshQuote: function(){
        this.fetchQuote(document.querySelector("#quote-text").innerHTML);
    }
}
document.querySelector("#new-quote-btn").addEventListener("click", function(){
     quote.refreshQuote();
});
quote.fetchQuote("Do not check work email on your days off.");

