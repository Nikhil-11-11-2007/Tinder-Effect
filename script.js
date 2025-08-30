// get the data 

let users = [
    {
        profilePic:"https://i.pinimg.com/1200x/ca/cd/39/cacd3968b2c2d64ed14c10e5285ed832.jpg",
        displayPic:"https://i.pinimg.com/736x/ae/d2/35/aed2359dbcb365c3a867a6d143212638.jpg",
        pendingMessage:4,
        location:"Deamon slayer, japan",
        name:"tanjiro",
        age:15,
        interests:[{
            icon:`<i class="ri-sword-line"></i>`,
            intrest:"fighting"
        },{
            icon:`<i class="ri-fire-fill"></i>`,
            intrest:"hardworking"
        }],
        bio:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium asperiores dignissimos ratione! corporis?",
        isFriend:true
    },
    {
        profilePic:"https://i.pinimg.com/1200x/77/39/56/7739564ea250cb1334f902fbc1388409.jpg",
        displayPic:"https://i.pinimg.com/736x/5e/10/f3/5e10f336d996a454a5eb1bf0812a4278.jpg",
        pendingMessage:10,
        location:"Onepice, japan",
        name:"zoro",
        age:22,
        interests:[{
            icon:`<i class="ri-sword-line"></i>`,
            intrest:"fighting"
        },{
            icon:`<i class="ri-fire-fill"></i>`,
            intrest:"hardworking"
        }],
        bio:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium asperiores dignissimos ratione! corporis?",
        isFriend:null
    },
    {
        profilePic:"https://i.pinimg.com/1200x/bc/90/f6/bc90f621b44e079f1c3add4bec19ce11.jpg",
        displayPic:"https://i.pinimg.com/736x/5f/64/37/5f64373cd1c9527504070f516d4386be.jpg",
        pendingMessage:8,
        location:"tokyo, japan",
        name:"goku",
        age:19,
        interests:[{
            icon:`<i class="ri-sword-line"></i>`,
            intrest:"fighting"
        },{
            icon:`<i class="ri-fire-fill"></i>`,
            intrest:"hardworking"
        }],
        bio:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium asperiores dignissimos ratione! corporis?",
        isFriend:null
    },
    {
        profilePic:"https://i.pinimg.com/736x/97/96/8a/97968a9053a2d96cc773e82ed6b368fc.jpg",
        displayPic:"https://i.pinimg.com/1200x/5d/37/72/5d3772f118add9c866e3aaf8167cb597.jpg",
        pendingMessage:9,
        location:"tokyo, japan",
        name:"ichiko",
        age:19,
        interests:[{
            icon:`<i class="ri-sword-line"></i>`,
            intrest:"fighting"
        },{
            icon:`<i class="ri-fire-fill"></i>`,
            intrest:"hardworking"
        }],
        bio:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium asperiores dignissimos ratione! corporis?",
        isFriend:null
    },
]

function select(elem){
    return document.querySelector(elem)
}

let curr = 0;
let isAnimating = false;

function setData(index){
    select(".prflimg img").src = users[index]?.profilePic;
    select(".badge h5").textContent = users[index].pendingMessage;
    select(".location h3").textContent = users[index].location;
    select(".name h1:nth-child(1)").textContent = users[index].name;
    select(".name h1:nth-child(2)").textContent = users[index].age;

    let clutter = "";
    users[index].interests.forEach(function(interest){
        clutter += `<div class="tag flex items-center gap-4 bg-white/40 px-1 py-1 rounded-full">
                        ${interest.icon}
                        <h3 class="text-sm tracking-tight capitalize">${interest.intrest}</h3>
                    </div>`
    })
    select(".tags").innerHTML = clutter;

    select(".bio p").textContent = users[index].bio;
}

(function setInitial(){
    select(".maincard img").src = users[curr]?.displayPic;
    select(".incomingcard img").src = users[curr+1]?.displayPic;

    setData(curr)

    curr = 2
})();

function imageChange(){
    if(!isAnimating){
        isAnimating= true
        let tl = gsap.timeline({
        onComplete:function(){
            isAnimating = false
            let main = select(".maincard")
            let incoming = select(".incomingcard")

            incoming.classList.remove("z-[2]");
            incoming.classList.add("z-[3]");
            incoming.classList.remove("incomingcard")

            main.classList.remove("z-[3]");
            main.classList.add("z-[2]");
            gsap.set(main,{
                scale:1,
                opacity:1
            })
            // here i can change
            if(curr === users.length) curr = 0
            select(".maincard img").src = users[curr].displayPic;
            curr++;
            main.classList.remove("maincard")
            //is class transform maincard to incomingcard and incomingcard to maincard
            main.classList.add("incomingcard");
            incoming.classList.add("maincard")
        }
    })
    tl.to(".maincard",{
        scale:1.1,
        opacity:0,
        ease:Circ,
        duration:.9
    },"a")
    tl.from(".incomingcard",{
        scale:.9,
        opacity:0,
        ease:Circ,
        duration:1.1
    },"a")
    }
};

let deny = select(".deny")
let accept = select(".accept")
    
deny?.addEventListener("click", function(){
        imageChange();
        setData(curr-1)
        gsap.from(".details .element",{
            y:"100%",
            stagger:.2,
            ease:Power4.easeINOut,
            duration:.5
        })
});

accept?.addEventListener("click", function(){
        imageChange();
        setData(curr-1)
        gsap.from(".details .element",{
            y:"100%",
            stagger:.2,
            ease:Power4.easeINOut,
            duration:.5
        })
});

(function containerCreator(){
    document.querySelectorAll(".element")
    .forEach(function(element){
        let div = document.createElement("div")
        div.classList.add(`${element.classList[1]}container`,'overflow-hidden')
        div.appendChild(element)
        select(".details").appendChild(div)
    })
})(); 
