let Main =document.getElementById('main');
let SearchInput=document.getElementById("searchinput");
function display(data)
{
    Main.innerHTML=" ";

    for(let n of data)
    {
    Main.innerHTML +=`
     <div class="container">
        <img src="${n.urlToImage}">
        <h1 >${n.title}</h1>
        <p>${n.content}</p>
        <button>Read More</button>
     </div>
     `
    }
}
async function getnews(topic) {
    let Res= await fetch(`https://newsapi.org/v2/everything?q=${topic}&from=2024-11-03&sortBy=publishedAt&apiKey=c1af4cb5755e444dbe82a440352ddc0a


    `);
   let News = await Res.json();
   console.log(News);
   display(News.articles);

}
getnews();

function searchnews()
{
let topic=SearchInput.value;
getnews(topic);
}