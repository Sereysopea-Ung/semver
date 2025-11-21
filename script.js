function press(value){document.getElementById('display').value+=value;}
function calculate(){try{const r=eval(document.getElementById('display').value);document.getElementById('display').value=r;}catch{document.getElementById('display').value='Error';}}
function clearDisplay(){document.getElementById('display').value='';}
