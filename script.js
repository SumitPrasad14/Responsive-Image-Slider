const next1=document.querySelector(".next");
const prev1=document.querySelector(".prev");
const img34=document.querySelector(".image");
const img2=document.querySelectorAll("img");
console.log(img2)
let currentImg=1
next1.addEventListener("click", ()=>{
    currentImg++;
    updateImg();

})
prev1.addEventListener("click", ()=>{
    currentImg--;
    updateImg();

})
function updateImg(){
    if(currentImg>img2.length){
        currentImg=1;
    } else if(
        currentImg<1){
            currentImg=img2.length
        }
    
    img34.style.transform =`translateX(-${(currentImg - 1)*500}px)`;


setTimeout(() => {
    currentImg++
    updateImg()
    
},3000);}