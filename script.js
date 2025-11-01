let knopka=document.getElementById("knopka")
let cash1=document.getElementById("cash1")
let ryba=document.getElementById("ryba")
let miaso=document.getElementById("miaso")
let moloko=document.getElementById("moloko")
let t=document.getElementById("time")
let shkala=document.getElementById("shkala1")
let time=0
let money=0
let witsotok=50
knopka.addEventListener("click",function(){
    money=money+10
    cash1.textContent=money
})
ryba.addEventListener("click",function(){
    if(money>=50){
        money=money-50
        cash1.textContent=money
        witsotok=witsotok+20

    }
    
})
miaso.addEventListener("click",function(){
    if(money>=100){
        money=money-100
        cash1.textContent=money
        witsotok=witsotok+40

    }
    
})
moloko.addEventListener("click",function(){
    if(money>=200){
        money=money-200
        cash1.textContent=money
        witsotok=witsotok+90

    }
    
})
setInterval(function(){
    time++
    t.textContent=time


},1000)
setInterval(function(){
    witsotok--
    if(witsotok>100){
        witsotok=100
    }
    else if(witsotok<0){
        alert("wy prograly.Wasz geroj prozyw "+time+" sekund")
        witsotok=0
    }
    shkala.style.width=witsotok+"%"
    shkala.textContent=witsotok+"%"
},1000)