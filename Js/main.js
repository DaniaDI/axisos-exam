let btn = document.querySelector("button");
let text = document.querySelector(".text-change");
let headline = document.querySelector(".head-change");
let img = document.getElementById("image");
let add = document.querySelector(".add");
let changeBtn = document.querySelector(".change-btn");
let row = document.querySelector(".row");
let col = document.createElement("div");
function over(elem) {
    elem.style.backgroundColor = "#3b4598";
}

function out(elem) {
    elem.style.backgroundColor = "blue";
}

function changeContent() {
    headline.innerText = "  What are do"
    text.innerHTML = `<p>
        At our company , innovation drives everything we do, we
          speciolize in leveroging cutting-edge technoloages and strategic expretise to wmplower bussiness ro grow
          smarter and faster. From wnchancing digitial expreiences and optimizing internal workflows to unlocking new
          revenue opportunities. bussiness ro grow smarter and faster. From wnchancing digitial expreiences and
          optimizing internal workflows to unlocking new revenue opportunities.
    </p>
     `;
     
    img.style.backgroundImage = "url('../img/alt-features.png')";
    img.style.backgroundSize = "cover";
    changeBtn.innerText="change Back";
}

function remove(elem){
    headline.innerText = "what We are";
    text.innerHTML = `<p>
         we are aforward-thanking company at our company , innovation drives everything we do, we
          speciolize in leveroging cutting-edge technoloages and strategic expretise to wmplower bussiness ro grow
          smarter and faster. From wnchancing digitial expreiences and optimizing internal workflows to unlocking new
          revenue opportunities. bussiness ro grow smarter and faster. From wnchancing digitial expreiences and
          optimizing internal workflows to unlocking new revenue opportunities.
    </p>
     `;
     
    img.style.backgroundImage = "url('../img/hero-img.png')";
    
}

function addService() {

    col.className = "col";

    col.innerHTML = `
        <div class="card h-100">
            <img src="img/values-1.png" class="card-img-top" alt="New Service">
            <div class="card-body">
                   <p class="card-text"> 
                   Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, obcaecati eum repellendus quod ut, repellat accusantium non dolorum pariatur corporis nobis quae maiores consequatur. Ex eaque labore porro enim cumque
                    </p>
            </div>
        </div>
    `;
 
    row.appendChild(col);
}