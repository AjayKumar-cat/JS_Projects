const body = document.getElementsByTagName('body')[0]
function setcolor(colorname){
    body.style.backgroundColor = colorname;

}
function randomcolor(){
    const randomcolor= Math.round(Math.random() * 255)
    const randomcolor1= Math.round(Math.random() * 255)
    const randomcolor2= Math.round(Math.random() * 255)
    
    const color = `rgb(${randomcolor},${randomcolor1},${randomcolor2})`
    body.style.backgroundColor = color;
}


