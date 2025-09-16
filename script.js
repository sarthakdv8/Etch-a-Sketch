
const container=document.getElementById("con");
const resize=document.getElementById("inpo");
const sliderValue = document.getElementById("sliderValue");
const maxsize=100;
const defsize=16;
const containersize=960;

function randomRGB() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function gridSquare(size){
    container.innerHTML='';
    const ssize = containersize/size;
    for(let i=0;i<size*size;i++)
    {
        const sqr=document.createElement("div");
        sqr.classList.add("grid");
        sqr.style.width=`${ssize}px`;
        sqr.style.height=`${ssize}px`;  

        sqr.addEventListener("mouseenter",()=>{
            sqr.style.backgroundColor=randomRGB();
            setTimeout(()=>{sqr.style.backgroundColor='';},500)
        });
        container.appendChild(sqr);
    }
}
resize.addEventListener('input', () => {
    const size = parseInt(resize.value);
    sliderValue.textContent = size;
    gridSquare(size);
});

sliderValue.textContent = defsize;
gridSquare(defsize);


