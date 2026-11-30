"use strict";
const museumSource = 'https://blog.naver.com/bucheon-city/223615394685';
// 사용자 제공 일러스트: 카드 앞면과 완료 화면에서 동일한 이미지 사용.
const artifacts = [
  {id:'gongryeol',name:'공렬토기',image:'assets/HolePottery.png',description:'입구 아래에 작은 구멍무늬가 줄지어 있는 토기예요. 그래서 구멍무늬토기라고도 불러요.',tip:'입구 아래의 동그란 무늬를 찾아보세요!',source:'https://encykorea.aks.ac.kr/Article/E0005758',credit:'사용자 제공 유물 일러스트'},
  {id:'ritual',name:'제기형토기',image:'assets/JegiPottery.png',description:'넓은 접시 같은 윗부분 아래에 높은 굽이 있어요. 그릇을 받치는 다리 모양을 살펴보세요.',tip:'위는 넓고, 가운데는 잘록해요.',source:museumSource,credit:'사용자 제공 유물 일러스트'},
  {id:'plain',name:'민무늬토기',image:'assets/PlainPottery.png',description:'표면에 무늬가 적은 흙그릇이에요. 청동기시대에 많이 사용했어요. 몸통과 바닥의 모양을 살펴보세요.',tip:'공렬토기와 표면을 비교해 볼까요?',source:'https://encykorea.aks.ac.kr/Article/E0059162',credit:'사용자 제공 유물 일러스트'},
  {id:'knife',name:'반달돌칼',image:'assets/StoneKnife.png',description:'반달처럼 생긴 돌로 만든 칼이에요. 곡식의 이삭을 거둘 때 사용했어요. 가운데에는 끈을 꿰는 구멍이 있어요.',tip:'반달 모양과 두 개의 구멍을 기억해요!',source:museumSource,credit:'사용자 제공 유물 일러스트'},
  {id:'jade',name:'곱은옥',image:'assets/Jade.png',description:'구부러진 모양의 작은 장신구예요. 구멍에 끈을 꿰어 몸을 꾸미는 데 사용했어요.',tip:'작은 옥의 굽은 모양을 살펴보세요.',source:museumSource,credit:'사용자 제공 유물 일러스트'},
  {id:'arrow',name:'석촉',image:'assets/StoneArrowhead.png',description:'돌로 만든 화살촉이에요. 끝이 뾰족해서 화살대 끝에 붙여 사용했어요.',tip:'뾰족한 끝과 길쭉한 몸을 기억해요!',source:museumSource,credit:'사용자 제공 유물 일러스트'}
];
const app=document.querySelector('#app'), discovery=document.querySelector('#discovery'), confirmation=document.querySelector('#confirm');
let deck=[], selected=[], pairs=0, attempts=0, locked=false, screen='welcome', timers=new Set(), pendingAction=null;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const flipDuration=()=>reduced.matches?0:320;
function later(fn,delay){const id=setTimeout(()=>{timers.delete(id);fn();},delay);timers.add(id);}
function cancelTimers(){timers.forEach(clearTimeout);timers.clear();}
function announce(text){document.querySelector('#announce').textContent=text;const status=document.querySelector('#status');if(status)status.textContent=text;}
function photo(a){return a.view?`<svg class="artifact-photo" role="img" aria-label="${a.name}" viewBox="${a.view}"><image href="${a.image}" width="800" height="600" preserveAspectRatio="none"/></svg>`:`<img class="artifact-photo" src="${a.image}" alt="${a.name}" draggable="false">`;}
function focusApp(){app.focus({preventScroll:true});}
function welcome(){cancelTimers();discovery.close();confirmation.close();screen='welcome';locked=false;app.innerHTML=`<section class="panel welcome-panel"><h1>선사유적<br><span>그림 짝 맞추기</span></h1><p class="intro">카드를 두 장씩 뒤집어 같은 유물을 찾아보세요! 모든 유물의 짝을 맞추면 성공!</p><button class="primary start" data-action="start">시 작</button></section>`;focusApp();}
function shuffle(items){for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}return items;}
function start(){cancelTimers();discovery.close();confirmation.close();deck=shuffle(artifacts.flatMap(a=>[a,a]));selected=[];pairs=0;attempts=0;locked=false;screen='game';app.innerHTML=`<button class="nav-button home" data-action="home" aria-label="처음으로"><svg viewBox="20 10 140 115" aria-hidden="true"><image href="assets/layout.png" width="1672" height="941"/></svg></button><div class="stats" aria-label="게임 진행 상황"><div class="stat"><span class="sr-only">맞춘 짝</span><svg class="stat-icon" viewBox="0 0 90 80" aria-hidden="true"><g stroke="#fff0cc" stroke-width="3" stroke-linejoin="round"><rect x="13" y="18" width="37" height="53" rx="6" fill="#87502b" transform="rotate(-13 31 44)"/><rect x="40" y="8" width="37" height="53" rx="6" fill="#643b22" transform="rotate(10 58 34)"/></g><path d="M47 15 67 18" stroke="#ad7647" stroke-width="2" stroke-linecap="round"/></svg><strong><span id="pairs">0</span> / 6</strong></div><span class="divider"></span><div class="stat"><span class="sr-only">시도</span><svg class="stat-icon" viewBox="0 0 90 80" aria-hidden="true"><g fill="#704327"><g transform="rotate(-24 27 48)"><ellipse cx="27" cy="45" rx="12" ry="17"/><ellipse cx="27" cy="68" rx="9" ry="7"/><ellipse cx="17" cy="23" rx="5" ry="7"/><ellipse cx="28" cy="20" rx="4" ry="6"/><ellipse cx="37" cy="23" rx="3.5" ry="5"/><ellipse cx="43" cy="29" rx="3" ry="4"/></g><g transform="translate(40 -13) rotate(24 27 48)"><ellipse cx="27" cy="45" rx="12" ry="17"/><ellipse cx="27" cy="68" rx="9" ry="7"/><ellipse cx="17" cy="23" rx="5" ry="7"/><ellipse cx="28" cy="20" rx="4" ry="6"/><ellipse cx="37" cy="23" rx="3.5" ry="5"/><ellipse cx="43" cy="29" rx="3" ry="4"/></g></g></svg><strong><span id="attempts">0</span><small> 회</small></strong></div></div><button class="nav-button restart" data-action="restart" aria-label="다시하기"><svg viewBox="1510 10 145 115" aria-hidden="true"><image href="assets/layout.png" width="1672" height="941"/></svg></button><section class="board" aria-label="4열 3행 유물 카드">${deck.map((a,i)=>`<button class="card" data-index="${i}" aria-label="${i+1}번 카드, 뒤집기"><span class="card-inner"><span class="face back" aria-hidden="true"><svg class="back-characters" viewBox="250 365 800 400" preserveAspectRatio="xMidYMid meet"><image href="assets/card-back.png" width="1310" height="1200"/></svg></span><span class="face front" aria-hidden="true">${photo(a)}<strong class="artifact-name" data-artifact-name="${a.id}">${a.name}</strong></span></span></button>`).join('')}</section>`;focusApp();announce('12장의 카드가 준비되었어요. 같은 유물을 찾아보세요.');}
function card(i){return app.querySelector(`[data-index="${i}"]`);}
function choose(index){if(screen!=='game'||locked||selected.includes(index)||card(index).disabled)return;const button=card(index);button.classList.add('revealed');button.setAttribute('aria-label',`${index+1}번 카드, ${deck[index].name}`);button.querySelector('.front').setAttribute('aria-hidden','false');selected.push(index);if(selected.length===1){announce(`${deck[index].name}. 다른 카드 한 장을 골라보세요.`);return;}attempts++;document.querySelector('#attempts').textContent=attempts;locked=true;const [a,b]=selected;
  if(deck[a].id===deck[b].id){later(()=>{pairs++;document.querySelector('#pairs').textContent=pairs;for(const i of selected){card(i).classList.add('matched');card(i).disabled=true;card(i).setAttribute('aria-label',`${deck[i].name}, 짝 맞춤`);}announce(`정답이에요! ${deck[a].name}, ${pairs}쌍을 찾았어요.`);later(()=>{selected=[];locked=false;if(pairs===6)finish();},350);},flipDuration());}
  else{announce('두 유물을 기억해 두세요. 다시 찾아볼까요?');later(()=>{selected.forEach(i=>card(i).classList.add('mismatch'));later(()=>{selected.forEach(i=>{const el=card(i);el.classList.remove('revealed','mismatch');el.setAttribute('aria-label',`${i+1}번 카드, 뒤집기`);el.querySelector('.front').setAttribute('aria-hidden','true');});later(()=>{selected=[];locked=false;announce('괜찮아요! 다른 카드를 찾아보세요.');},flipDuration());},500);},flipDuration());}
}
function showDiscovery(a){discovery.innerHTML=`<p class="eyebrow">오늘 만난 유물</p><h2 id="discovery-title">${a.name}</h2>${photo(a)}<p id="discovery-description">${a.description}</p><p class="tip">${a.tip}</p><button class="primary" data-action="continue">닫기</button>`;discovery.showModal();discovery.querySelector('button').focus();}
function continueGame(){discovery.close();}
function finish(){screen='complete';app.innerHTML=`<section class="panel"><h2>축하합니다!<br>모든 유물을 맞췄습니다!</h2><p class="total">총 <strong>${attempts}회</strong> 시도했어요</p><div class="collection">${artifacts.map(a=>`<figure><button class="collection-item" data-artifact="${a.id}" aria-label="${a.name} 설명 보기">${photo(a)}<span>${a.name}</span></button></figure>`).join('')}</div><div id="artifact-description" class="inline-description" aria-live="polite"><p>유물을 눌러 설명을 보세요!</p></div><div class="actions"><button class="primary" data-action="start">↻ 다시하기</button><button class="secondary" data-action="home">처음으로</button></div></section>`;focusApp();announce('축하합니다! 모든 유물을 맞췄습니다!');}
function ask(action){pendingAction=action;confirmation.innerHTML=`<h2 id="confirm-title">${action==='home'?'처음으로 돌아갈까요?':'새로 시작할까요?'}</h2><p>지금까지 맞춘 짝과 시도 횟수가 초기화돼요.</p><div class="actions"><button class="secondary" data-action="cancel">계속 놀기</button><button class="primary" data-action="confirm">${action==='home'?'처음으로':'다시하기'}</button></div>`;confirmation.showModal();confirmation.querySelector('button').focus();}
document.addEventListener('click',event=>{const button=event.target.closest('button');if(!button||button.disabled)return;if(button.dataset.artifact){showInlineDescription(artifacts.find(a=>a.id===button.dataset.artifact));return;}if(button.dataset.index!==undefined){choose(Number(button.dataset.index));return;}switch(button.dataset.action){case 'start':start();break;case 'home':if(screen==='game')ask('home');else welcome();break;case 'restart':ask('restart');break;case 'continue':continueGame();break;case 'cancel':confirmation.close();break;case 'confirm':confirmation.close();pendingAction==='home'?welcome():start();break;}});
discovery.addEventListener('cancel',event=>{event.preventDefault();continueGame();});
// 초기화 확인창과 유물 설명창이 동시에 열리지 않도록 기다립니다.
const originalShowDiscovery=showDiscovery;
showDiscovery=function(a){if(confirmation.open){later(()=>showDiscovery(a),100);return;}originalShowDiscovery(a);};
welcome();




function showInlineDescription(a){
  if(screen!=='complete')return;
  const region=document.querySelector('#artifact-description');
  const collapse=region.dataset.selected===a.id;
  region.dataset.selected=collapse?'':a.id;
  region.hidden=collapse;
  if(collapse){
    region.innerHTML='';
    app.querySelectorAll('[data-artifact]').forEach(button=>{button.classList.remove('active');button.setAttribute('aria-pressed','false');});
    return;
  }
  region.innerHTML=`<h3>${a.name}</h3><p>${a.description}</p><p class="inline-tip">${a.tip}</p>`;
  app.querySelectorAll('[data-artifact]').forEach(button=>{const active=button.dataset.artifact===a.id;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
  region.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'nearest'});
}
