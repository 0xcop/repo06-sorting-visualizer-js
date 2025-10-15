const bars = document.getElementById('bars');
let arr = Array.from({length: 20}, () => Math.floor(Math.random()*100)+10);
function render(){
  bars.innerHTML = '';
  arr.forEach(v => {
    const d = document.createElement('div');
    d.style.display='inline-block';
    d.style.width='10px';
    d.style.margin='0 1px';
    d.style.height = v + 'px';
    d.style.background = 'black';
    bars.appendChild(d);
  });
}
function shuffle(){ arr.sort(()=>Math.random()-0.5); render(); }
async function sort(){
  for(let i=0;i<arr.length;i++){
    for(let j=0;j<arr.length-i-1;j++){
      if(arr[j]>arr[j+1]) [arr[j],arr[j+1]] = [arr[j+1],arr[j]];
      render();
      await new Promise(r=>setTimeout(r,20));
    }
  }
}
render();
