

var btn = document.querySelector('#new-quote');
var quote = document.querySelector('#quote');
var person = document.querySelector('.person');

const quotes = [
    {
        quote: 'Be yourself everyone else is already taken.',
        person: 'Oscar Wilde'
    },
    {
        quote: 'So many books, so little time.',
        person: 'Frank Zappa'
    },
    {
        quote: "You've gotta dance like there's nobody watching, love like you'll never be hurt, sing like there's nobody listening, and live like it's heaven on earth.",
        person: 'William W. Purkey'
    },
    {
        quote: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
        person: 'Dr. Seuss'
    },
    {
        quote: "You only live once, but if you do it right, once is enough.",
        person: 'Mae West'
    },
    {
        quote: "Be the change that you wish to see in the world.",
        person: 'Mahatma Gandhi'
    },
    {
        quote: "In three words I can sum up everything I've learned about life: it goes on.",
        person: 'Robert Frost'
    }
];

btn.addEventListener('click',function(){
    var random= Math.floor(Math.random() * quotes.length);
    quote.innerHTML= quotes[random].quote;
    person.innerHTML = quotes[random].person;
})

