document.getElementById("form").addEventListener("submit",function(e){
  e.preventDefault();

  let n=document.getElementById("name").value;
  let e1=document.getElementById("email").value;
  let m=document.getElementById("msg").value;

  if(n==""||e1==""||m==""){
    document.getElementById("error").innerText="All fields are required!";
  }else{
    alert("Message Sent!");
    document.getElementById("error").innerText="";
  }
});

function toggleDark(){
  document.body.classList.toggle("dark");
}
