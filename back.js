let operator=document.getElementById('operator')
let inputUp=document.getElementById('inputUp');
let inputDown=document.getElementById('inputDown')

let one =document.getElementById('one');
let two =document.getElementById('two');
let three =document.getElementById('three');
let four =document.getElementById('four');
let five =document.getElementById('five');
let six =document.getElementById('six');
let seven =document.getElementById('seven');
let eight =document.getElementById('eight');
let nine =document.getElementById('nine');
let zero =document.getElementById('zero');

let add=document.getElementById('add');
let substract=document.getElementById('substract');
let multiple=document.getElementById('multiply');
let division=document.getElementById('division');
let deleteData=document.getElementById('delete');
let result=document.getElementById('result');

// function to add value 

function Enter(e,a){
    e.preventDefault();
    inputDown.innerText+=a;
}

one.addEventListener('click',(e)=>Enter(e,1));
two.addEventListener('click',(e)=>Enter(e,2));
three.addEventListener('click',(e)=>Enter(e,3));
four.addEventListener('click',(e)=>Enter(e,4));
five.addEventListener('click',(e)=>Enter(e,5));
six.addEventListener('click',(e)=>Enter(e,6));
seven.addEventListener('click',(e)=>Enter(e,7));
eight.addEventListener('click',(e)=>Enter(e,8));
nine.addEventListener('click',(e)=>Enter(e,9));
zero.addEventListener('click',(e)=>Enter(e,0));


// delete function
deleteData.addEventListener('click',(e)=>{
    e.preventDefault();
    inputDown.innerText=inputDown.innerText.slice(0,-1);
});


// function for add , substract, division multiple

function Calculation(e ,o){
    e.preventDefault();
    operator.innerText=o;
    inputUp.innerText=inputDown.innerText;
    inputDown.innerText="";
}

add.addEventListener('click',(e)=>Calculation(e ,'+'));
substract.addEventListener('click',(e)=>Calculation(e,'-'));
multiple.addEventListener('click',(e)=>Calculation(e,'*'));
division.addEventListener('click',(e)=>Calculation(e,'/'));

result.addEventListener('click',(e)=>{
    e.preventDefault();
    let a=parseInt(inputUp.innerText);
    let b=parseInt(inputDown.innerText);
    if(operator.innerText==='+') inputDown.innerText=a+b;
    if(operator.innerText==='-') inputDown.innerText=a-b;
    if(operator.innerText==='*') inputDown.innerText=a*b;
    if(operator.innerText==='/') inputDown.innerText=a/b;

    reset();
});



// function for reset all values

function reset(){
    operator.innerText='';
    inputUp.innerText='';
}