//registration

document.addEventListener('DOMContentLoaded',() =>{ //arrow function is a nameless function.
    const btn =document.getElementById('registerbtn');
    if(btn)
    {
        btn.addEventListener('click',function(){
            const name = document.querySelector('input[type="text"]').value.trim();
            const age =document.querySelector('input[type ="number"]').value.trim();
            const email=document.querySelector('input[type="email"]').value.trim(); 

            let errors=[];                                     //error to show in login page
            if(name.trim()===""){
                errors.push("Name is required.");
            }
            if(email.trim()===""){
                errors.push("Email is required");
            }
            if(!age || age<12){
                errors.push("age must be atleast 12.");
            }

            if(errors.length>0)                  
            {
                document.getElementById("errorbox").innerHTML=errors.join("<br>");
                return;
            }
            else{
                document.getElementById("errorbox").innerHTML="";
            }
            
            localStorage.setItem('quizName',name);     
            localStorage.setItem('quizAge',age);
            localStorage.setItem('quizEmail',email);
       
        alert('LOGIN SUCCESSFULLY!')
            window.location.href='quizquestions.html';
        });
    }
});

document.addEventListener("DOMContentLoaded", () =>{
   
    const nextbtn1=document.getElementById("nextbtn1");
    if(nextbtn1){
        nextbtn1.addEventListener("click",() =>{
            const selected= document.querySelector(`input[name="option"]:checked`);
            if(!selected){
             alert("please select an option!");
             return;
            }
            localStorage.setItem("answer1",selected.value);
            window.location.href="q2.html";
        });
    }
    const nextbtn2=document.getElementById("nextbtn2");
    if(nextbtn2){
        nextbtn2.addEventListener("click",() =>{
            const selected= document.querySelector(`input[name="option"]:checked`);
            if(!selected){
             alert("please select an option!");
             return;
            }
            localStorage.setItem("answer2",selected.value);
            window.location.href="q3.html";
        });
        }
         const nextbtn3=document.getElementById("nextbtn3");
    if(nextbtn3){
        nextbtn3.addEventListener("click",() =>{
            const selected= document.querySelector(`input[name="option"]:checked`);
            if(!selected){
             alert("please select an option!");
             return;
            }
            localStorage.setItem("answer3",selected.value);
            window.location.href="final.html";
        });
        }
    
});
function delay(ms){
    return new Promise(resolve => setTimeout(resolve,ms));}
document.addEventListener('DOMContentLoaded',() =>{
     if 
    (window.location.pathname.includes("final.html")){
    const name=localStorage.getItem('quizName') || 'N/A';
    const age=localStorage.getItem('quizAge') || 'N/A';
    const email=localStorage.getItem('quizEmail') || 'N/A';

    const ans1 =localStorage.getItem('answer1');
    const ans2 =localStorage.getItem('answer2');
    const ans3 =localStorage.getItem('answer3');

    const correct ={
        answer1:'B',
        answer2:'C',
        answer3:'B',
    };

    let score =0;
    if(ans1=== correct.answer1) score++;
    if(ans2=== correct.answer2) score++;
    if(ans3=== correct.answer3) score++;

     const totalquestion=3;
     const percentage=((score/totalquestion)*100).toFixed(2);

     let grade;
     if(percentage>=80) grade ='A';
     else if(percentage>=60) grade='B';
     else grade ='C';

     const timestamp =new Date().toDateString();


     const result={
        name,
        age,
        email,
        percentage:percentage+"%",
        score:`${score}/${totalquestion}`,
        grade,
        timestamp,
     };
    const box=
    document.querySelector('.box');
    const box2=
    document.querySelector('.box2');
    const box3=
    document.querySelector('.box3');
    const box4=
    document.querySelector('.box4');

      if(box) box.innerHTML= `<h1>TIME STAMP</h1><p>${timestamp}</p>`;
      if(box2) box2.innerHTML= `<h1>TOTAL MARK</h1><p>${score}/${totalquestion}</p>`;
      if(box3) box3.innerHTML= `<h1>PERCENTAGE</h1><p>${percentage}</p>`;
      if(box4) box4.innerHTML= `<h1>GRADE</h1><p>${grade}</p>`;
      
      console.log(`Answers stored: ans1${ans1}, ans2=${ans2}, ans3=${ans3}`);
     
      delay(3000).then(() => {
       const pre =document.createElement('pre');
     pre.textContent=JSON.stringify(result,null,2);
     document.body.appendChild(pre);
     

      });

      localStorage.removeItem(`answer1`);
      localStorage.removeItem(`answer2`);
      localStorage.removeItem(`answer3`);

     


    }

    
});



