let input = document.querySelector('#input-Box');
let buttons = document.querySelectorAll('button');

let string = '';
let arr = Array.from(buttons);
arr.forEach(button => {
  // console.log("check", button);
  button.addEventListener('click', (e) =>{
    if(e.target.innerHTML == '='){
            console.log('string',string);
      console.log('eval string',eval(string));

      string = eval(string);

      console.log('string',string);
      console.log('eval string',eval(string));
      
      input.value = string;
    } else if (e.target.innerHTML == 'AC'){
      string = '';
      input.value = string;
    } else if (e.target.innerHTML == 'DEL'){
      string = string.substring(0, string.length-1);
      input.value = string;
    } else {
      string = string + e.target.innerHTML
      input.value = string;
    }   
    
  })  

})


