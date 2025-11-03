const f=document.querySelectorAll('.f')
const g=document.querySelectorAll('.g')
const dis=document.querySelector('#dis')
const t=document.querySelectorAll('.t')

let num='' 

f.forEach((cur)=>{
    cur.addEventListener('click',()=>{
        console.log(cur.textContent)
        num=num+cur.textContent
        dis.value=num
        
    })
})

g.forEach((cur)=>{
    cur.addEventListener('click',()=>{
        num=num+cur.textContent
        dis.value=num
        
    })
})

t.forEach((cur)=>{
    cur.addEventListener('click',()=>{
        if(cur.textContent == '='){
        const a=eval(num)
        dis.value=a
    }
    if(cur.textContent == 'c'){
        dis.value=""
        num=""
    }
    })
})