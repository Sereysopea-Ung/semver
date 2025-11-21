/* v1.1.1 decimal fix + keyboard */
function press(value){
  const d=document.getElementById('display');
  if(value==='.') {
    const lastOp=Math.max(d.value.lastIndexOf('+'),d.value.lastIndexOf('-'),d.value.lastIndexOf('*'),d.value.lastIndexOf('/'));
    const seg=d.value.slice(lastOp+1);
    if(seg.includes('.')) return;
  }
  d.value+=value;
}
function calculate(){try{const r=eval(document.getElementById('display').value);document.getElementById('display').value=r;}catch{document.getElementById('display').value='Error';}}
function clearDisplay(){document.getElementById('display').value='';}
document.addEventListener('keydown',function(e){const k=e.key;if(!isNaN(k)||['+','-','*','/','.'].includes(k)) press(k);else if(k==='Enter') calculate();else if(k==='Backspace'){const d=document.getElementById('display');d.value=d.value.slice(0,-1);}});