let message = "welcome to my portfolio website";
alert(message);
document.getElementById('btn').onclick = function () {
  let  text = 
  document.getElementById("backend").innerText;
  if (text === 'Backend'){
  document.getElementById('backend').innerText = 'Frontend';
    document.getElementById('backend') .style.color= 'black';
      document.getElementById('backend') .style.fontSize = '20px';
    
    
  }
  else {
    document.getElementById('backend') .innerText = 'Backend';
      document.getElementById('backend') .style.color = 'purple';
      document.getElementById('backend') .style.fontSize = '10px';
    
  }
}
document.getElementById('btnn').onclick = function () {
  if (document.body.style.backgroundColor === 'white') {
    document.body.style.backgroundColor = 'black';
    document.body.style.color = 'white';
  }
  else {
    document.body.style.backgroundColor = 'white';
    document.body.style.color = 'black';
  }
}