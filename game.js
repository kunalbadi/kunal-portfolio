(() => {
 const board=document.getElementById('board'), status=document.getElementById('game-status');
 const names=['Resistor','Capacitor','Diode','Transistor','Inductor','LED'];
 let first=null, second=null, moves=0, pairs=0, locked=false, timer;
 function reset(){
  clearTimeout(timer); first=second=null; moves=pairs=0; locked=false;
  document.getElementById('moves').textContent='0';document.getElementById('pairs').textContent='0';
  status.textContent='Choose a card to begin.';board.replaceChildren();
  const deck=[...names,...names];
  for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
  deck.forEach((name,i)=>{
   const card=document.createElement('button');card.type='button';card.className='tile';card.textContent='?';card.setAttribute('aria-label','Card '+(i+1)+', hidden');
   card.addEventListener('click',()=>{
    if(locked||card===first||card.classList.contains('matched'))return;
    card.textContent=name;card.classList.add('revealed');card.setAttribute('aria-label',name);
    if(!first){first=card;return}
    second=card; moves++;document.getElementById('moves').textContent=moves;locked=true;
    if(first.textContent===second.textContent){
     [first,second].forEach(c=>{c.classList.add('matched');c.disabled=true;c.classList.remove('revealed')});
     pairs++;document.getElementById('pairs').textContent=pairs;first=second=null;locked=false;
     status.textContent=pairs===6?'You won in '+moves+' moves! Play again?':'Match found!';
    }else{
     status.textContent='Try another pair.';
     timer=setTimeout(()=>{[first,second].forEach(c=>{c.textContent='?';c.classList.remove('revealed');c.setAttribute('aria-label','Hidden card')});first=second=null;locked=false},900);
    }
   });board.append(card);
  });
 }
 document.getElementById('restart').addEventListener('click',reset);reset();
})();
