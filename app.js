/* =========================================================
   PETOGRAPH 시안 — 한국어 / English
   ========================================================= */

/* ---------- 언어: 주소의 ?lang= > 저장된 선택 > 브라우저 언어(한국어면 ko, 아니면 en) ---------- */
function detectLang(){
  try{ const q = new URLSearchParams(location.search).get('lang'); if(q==='ko'||q==='en') return q; }catch(e){}
  try{ const s = localStorage.getItem('petograph_lang'); if(s==='ko'||s==='en') return s; }catch(e){}
  const langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language||''];
  return langs.some(l=>String(l).toLowerCase().startsWith('ko')) ? 'ko' : 'en';
}
let LANG = detectLang();
const tr = o => (o && typeof o==='object' && ('ko' in o)) ? o[LANG] : o;

const MON_EN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTH_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const D = {
 ko:{
  pageTitle:'PETOGRAPH 페토그래프 — 반려동물 사진 달력 시안', cap:'<b>PETOGRAPH 페토그래프</b> 모바일 시안 · 휴대폰으로 열면 카메라로 직접 찍어 달력에 올려볼 수 있어요',
  navHome:'홈', navCal:'달력', navSwap:'교환', navMe:'프로필', shoot:'지금 찍기', kkukInbox:'받은 꾹', share:'이 페이지 공유하기',
  soonKkuk:'받은 꾹 알림은 준비 중이에요',
  dayN:n=>`${n}일째 기록`, today:'오늘', kkuk:'꾹', comment:'댓글', commentsAll:n=>`댓글 ${n}개 모두 보기`, firstComment:'첫 댓글을 남겨 보세요',
  credit:'시안용 사진: <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> 무료 라이선스', my:n=>`내 ${n}`, me:'나', oneShot:'오늘의 한 장',
  cmTitle:'댓글', close:'닫기', cmNone:'아직 댓글이 없어요', cmPh:n=>`${n}에게 짧게 한마디`, post:'등록', cmNote:n=>`댓글은 ${n}자까지 짧게 남겨요 · 시안에서는 내 화면에만 보여요`,
  addPet:'반려동물 추가', together:n=>`함께한 지 ${n.toLocaleString()}일`, streakNow:n=>`${n}일 연속 기록 중`, sPhotos:'사진', sDays:'기록한 날', sStreak:'연속',
  month:(y,m)=>`${y}년 ${m+1}월`, monthStat:(c,d)=>`사진 ${c}장 · 기록한 날 ${d}일`, prev:'이전 달', next:'다음 달', wk:['일','월','화','수','목','금','토'],
  oneYearAgo:'1년 전 오늘', tapHint:'사진이 있는 날짜를 누르면 그날 사진을 모아볼 수 있어요',
  md:(m,d)=>`${m+1}월 ${d}일`, dayTitle:(m,d,n)=>`${m+1}월 ${d}일 · ${n}장`, cellLabel:(m,d,n)=>`${m+1}월 ${d}일 사진 ${n}장`, shotAt:x=>`${x} 촬영 · 지금 찍은 사진`, byMe:' · 내가 올림',
  swapTitle:'사진 교환', swapDesc:'오늘 사진을 올리면, 어딘가에 사는 낯선 친구의<br>오늘 사진 한 장이 편지처럼 도착해요',
  swapArrived:'낯선 친구의 사진이 도착했어요', swapWaiting:'편지 한 통이 기다리고 있어요', swapWho:'어디에서 온 친구일까요?', swapNeed:'오늘 우리 아이 사진을 올리면 열 수 있어요',
  swapOpen:'편지 열어보기', swapShootFirst:'오늘 사진 먼저 찍기', swapJustOpen:'시안이니까 그냥 열어보기', metFriends:'만난 친구', regions:'지역', neighborsMade:'이웃이 된 친구',
  swapSafety:'모르는 사람과는 정해진 스티커로만 답장해요 · 위치는 시/구 단위까지만',
  stickerReply:'스티커로 답장하기', stickers:['너무 귀여워요','우리 애랑 닮았어요','햇살 최고','내일도 보고 싶어요'], stickerSent:n=>`${n}에게 스티커를 보냈어요`,
  sendKkuk:'꾹 보내기', kkukSent:'꾹 보냈어요', reqNeighbor:'이웃 신청', reqSent:'이웃 신청을 보냈어요', reqDone:'신청 보냄', otherLetter:'다른 편지 열어보기 (시안용)', report:'신고하기', reported:'신고가 접수되었어요',
  editInfo:'정보 수정', infoOf:n=>`${n} 정보`, ourPet:'우리 아이', noName:'이름 없음', bioPh:'한 줄 소개를 적어 주세요',
  fType:'종류', fBreed:'품종', fSex:'성별', fAge:'나이', fBirth:'생일', fAdopt:'가족이 된 날', fName:'이름', fBio:'한 줄 소개', fAvatar:'대표 사진',
  dog:'강아지', cat:'고양이', sexes:['남아','여아','모름'], years:n=>`${n}살`, months:n=>`${n}개월`,
  toN:(n,d)=>`${n.toLocaleString()}일까지 D-${d}`, bdayToday:'오늘 생일!', bdayIn:d=>`생일 D-${d}`, adoptToday:'오늘 가족이 된 날!', adoptIn:d=>`가족이 된 날 D-${d}`,
  newPet:'새 반려동물 등록', phName:'예: 콩이', phBreed:'예: 말티푸 · 초성 검색도 돼요 (ㅁㅌㅍ)', phBio:'예: 산책을 제일 좋아해요', pickAvatar:'대표 사진으로 고르기',
  avatarNote:'대표 사진도 PETOGRAPH로 찍은 사진 중에서만 고를 수 있어요', shootFirst:' · 먼저 사진을 찍어 주세요',
  cancel:'취소', save:'저장하기', del:'이 반려동물 삭제', needName:'이름을 입력해 주세요', saved:'저장했어요', deleted:'삭제했어요', needOne:'반려동물은 한 마리 이상 있어야 해요',
  more:'더 보기', invite:'가족 초대하기', inviteSoon:'가족 초대 링크는 준비 중이에요', logos:'PETOGRAPH 로고 시안 보기', finder:'반려동물 찾기 시안 보기', localNote:'입력한 정보와 찍은 사진은 이 휴대폰 브라우저에만 저장돼요',
  language:'언어', cardTitle:'공유 카드 만들기', cardT:['이번 달 달력','1년 전 오늘','올해 결산','함께한 날'], cardMonth:(n,m)=>`${n}의 ${m+1}월`, cardMonthStat:(d,c)=>`${d}일 기록 · 사진 ${c}장`,
  cardAgo:'작년 오늘, 그리고 오늘', cardGrew:'일 년 사이 이만큼 컸어요', cardYear:(n,y)=>`${n}와 함께한 ${y}`, cardStats:['기록한 날','올린 사진','연속 기록','교환한 친구'],
  unitDay:n=>`${n}일`, unitPhoto:n=>`${n}장`, unitFriend:n=>`${n}마리`, cardTogether:'함께한 날', cardThanks:n=>`고마워, ${n}야`,
  shareLinkBtn:'PETOGRAPH 링크 공유하기', saveStory:'스토리 이미지로 저장', saveStorySoon:'스토리 이미지 저장은 준비 중이에요',
  camLive:'LIVE', camStarting:'카메라를 켜는 중이에요…', camNo:'카메라를 쓸 수 없어요', camNoDesc:'휴대폰에서 열고 카메라 권한을 허용하면<br>실제로 찍어서 달력에 올려볼 수 있어요.', camDemo:'예시 사진으로 체험하기',
  camNoGallery:'갤러리 사진은 올릴 수 없어요 · 지금 찍은 사진만 기록돼요', capture:'촬영', retake:'다시 찍기',
  checks:['촬영 후 바로 올리는 사진','촬영 시간 확인','중복 사진 검사','강아지·고양이 인식','부적절한 사진 검사'],
  checkNote:'시안에서는 검사 과정을 보여주기만 해요. 실제 검사는 서버를 연결한 뒤 동작해요.', demoNote:' (예시 사진으로 체험 중)',
  memo:'한 줄 메모', optional:n=>`(선택 · ${n}자)`, memoPh:n=>`오늘 ${n}는 어땠나요?`, tagsLabel:'태그', tagsHint:n=>`(최대 3개 · 직접 입력 ${n}자)`,
  tagPh:'직접 입력 (예: 첫눈)', tagAdd:'추가', tagMax:'태그는 3개까지 고를 수 있어요', record:'달력에 기록하기', recorded:'오늘 달력에 기록했어요',
  shareTitle:'PETOGRAPH 페토그래프', shareText:'지금 찍은 반려동물 사진만 쌓이는 사진 달력, PETOGRAPH 시안이에요', copied:'링크를 복사했어요',
  pTodayPosted:'오늘 사진 올림', pNotYet:'오늘은 아직', pDays:'기록한 날', pStreak:'연속 기록', pKkuk:'받은 꾹', pNeighbors:'이웃', pRecent:'최근 사진',
  pLocked:'이웃이 되면 달력 전체를 볼 수 있어요', pLockedShort:'이웃 공개', pMore:'더보기', pBlock:'차단하기', pBlocked:'차단했어요', pRegionNote:'위치는 시/구 단위까지만 보여요', pSendKkuk:'꾹 보내기'
 },
 en:{
  pageTitle:'PETOGRAPH — Daily pet photo calendar (prototype)', cap:'<b>PETOGRAPH</b> mobile prototype · Open it on your phone to snap your pet and add it to the calendar',
  navHome:'Home', navCal:'Calendar', navSwap:'Swap', navMe:'Profile', shoot:'Take a photo', kkukInbox:'Boops received', share:'Share this page',
  soonKkuk:'Boop notifications are coming soon',
  dayN:n=>`Day ${n}`, today:'Today', kkuk:'Boop', comment:'Comments', commentsAll:n=>`View all ${n} comment${n>1?'s':''}`, firstComment:'Be the first to comment',
  credit:'Sample photos: <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> (free license)', my:n=>`My ${n}`, me:'Me', oneShot:"Today's shot",
  cmTitle:'Comments', close:'Close', cmNone:'No comments yet', cmPh:n=>`Say something short to ${n}`, post:'Post', cmNote:n=>`Keep it short: up to ${n} characters · In this prototype only you can see it`,
  addPet:'Add a pet', together:n=>`${n.toLocaleString()} days together`, streakNow:n=>`${n}-day streak`, sPhotos:'Photos', sDays:'Days', sStreak:'Streak',
  month:(y,m)=>`${MONTH_EN[m]} ${y}`, monthStat:(c,d)=>`${c} photos · ${d} days logged`, prev:'Previous month', next:'Next month', wk:['S','M','T','W','T','F','S'],
  oneYearAgo:'1 year ago today', tapHint:'Tap a day with a photo to see all of that day’s shots',
  md:(m,d)=>`${MON_EN[m]} ${d}`, dayTitle:(m,d,n)=>`${MON_EN[m]} ${d} · ${n} photo${n>1?'s':''}`, cellLabel:(m,d,n)=>`${MON_EN[m]} ${d}, ${n} photo${n>1?'s':''}`, shotAt:x=>`Taken at ${x} · live photo`, byMe:' · posted by me',
  swapTitle:'Photo Swap', swapDesc:"Post today's photo and a stranger's photo<br>from somewhere far away arrives like a letter",
  swapArrived:"A stranger's photo has arrived", swapWaiting:'A letter is waiting for you', swapWho:'Where could this friend be from?', swapNeed:"Post today's photo of your pet to open it",
  swapOpen:'Open the letter', swapShootFirst:"Take today's photo first", swapJustOpen:"It's a prototype, just open it", metFriends:'Friends met', regions:'Places', neighborsMade:'Neighbors',
  swapSafety:'Strangers can only reply with stickers · Locations show city/district only',
  stickerReply:'Reply with a sticker', stickers:['So cute!','Looks like mine','Love the sunlight','See you tomorrow'], stickerSent:n=>`Sticker sent to ${n}`,
  sendKkuk:'Send a boop', kkukSent:'Boop sent', reqNeighbor:'Add neighbor', reqSent:'Neighbor request sent', reqDone:'Requested', otherLetter:'Open another letter (prototype)', report:'Report', reported:'Report received',
  editInfo:'Edit info', infoOf:n=>`About ${n}`, ourPet:'my pet', noName:'No name', bioPh:'Add a one-line intro',
  fType:'Type', fBreed:'Breed', fSex:'Sex', fAge:'Age', fBirth:'Birthday', fAdopt:'Gotcha day', fName:'Name', fBio:'One-line intro', fAvatar:'Profile photo',
  dog:'Dog', cat:'Cat', sexes:['Boy','Girl','Unknown'], years:n=>`${n} yr${n>1?'s':''}`, months:n=>`${n} mo`,
  toN:(n,d)=>`${d} days to day ${n.toLocaleString()}`, bdayToday:'Birthday today!', bdayIn:d=>`Birthday in ${d} days`, adoptToday:'Gotcha day today!', adoptIn:d=>`Gotcha day in ${d} days`,
  newPet:'Add a new pet', phName:'e.g. Kongi', phBreed:'Start typing, e.g. Maltipoo', phBio:'e.g. Walks are my favorite', pickAvatar:'Use as profile photo',
  avatarNote:'Profile photos can only be chosen from photos taken in PETOGRAPH', shootFirst:' · Take a photo first',
  cancel:'Cancel', save:'Save', del:'Delete this pet', needName:'Please enter a name', saved:'Saved', deleted:'Deleted', needOne:'You need at least one pet',
  more:'More', invite:'Invite family', inviteSoon:'Family invites are coming soon', logos:'See PETOGRAPH logo options', finder:'Lost pet finder concepts (Korean)', localNote:'Your info and photos are saved only in this phone’s browser',
  language:'Language', cardTitle:'Make a share card', cardT:['This month','1 year ago','Year recap','Days together'], cardMonth:(n,m)=>`${n}'s ${MONTH_EN[m]}`, cardMonthStat:(d,c)=>`${d} days · ${c} photos`,
  cardAgo:'A year ago, and today', cardGrew:'Look how much you’ve grown', cardYear:(n,y)=>`${y} with ${n}`, cardStats:['Days logged','Photos','Streak','Swap friends'],
  unitDay:n=>`${n} days`, unitPhoto:n=>`${n} photos`, unitFriend:n=>`${n} pets`, cardTogether:'Days together', cardThanks:n=>`Thank you, ${n}`,
  shareLinkBtn:'Share PETOGRAPH link', saveStory:'Save as story image', saveStorySoon:'Saving story images is coming soon',
  camLive:'LIVE', camStarting:'Turning on the camera…', camNo:'Camera not available', camNoDesc:'Open this on your phone and allow camera access<br>to snap a real photo and add it to the calendar.', camDemo:'Try with a sample photo',
  camNoGallery:'No gallery uploads · Only photos taken right now are saved', capture:'Capture', retake:'Retake',
  checks:['Posted right after capture','Capture time verified','Duplicate photo check','Dog/cat detected','Inappropriate content check'],
  checkNote:'This prototype only shows the checks. Real checks will run once a server is connected.', demoNote:' (trying with a sample photo)',
  memo:'One-line note', optional:n=>`(optional · ${n} chars)`, memoPh:n=>`How was ${n} today?`, tagsLabel:'Tags', tagsHint:n=>`(up to 3 · custom ${n} chars)`,
  tagPh:'Type your own (e.g. firstsnow)', tagAdd:'Add', tagMax:'You can pick up to 3 tags', record:'Add to calendar', recorded:"Added to today's calendar",
  shareTitle:'PETOGRAPH', shareText:'A photo calendar that only keeps pet photos taken in the moment. Check out the PETOGRAPH prototype', copied:'Link copied',
  pTodayPosted:'Posted today', pNotYet:'Not yet today', pDays:'Days', pStreak:'Streak', pKkuk:'Boops', pNeighbors:'Neighbors', pRecent:'Recent photos',
  pLocked:'Become neighbors to see the full calendar', pLockedShort:'Neighbors only', pMore:'More', pBlock:'Block', pBlocked:'Blocked', pRegionNote:'Locations show city/district only', pSendKkuk:'Send a boop'
 }
};
function t(k, ...a){ const v = (D[LANG]||D.ko)[k]; return typeof v==='function' ? v(...a) : (v==null ? k : v); }

/* ---------- 사진 (Unsplash 무료 라이선스) ---------- */
const PH = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;
const IMG = {
  k1:'1736102764192-14a41c66301d', k2:'1562176546-95420556c872', k3:'1737472461913-8c5daa91942d', k4:'1577175825592-199971058239', k5:'1576457664307-dcb8e6216616',
  n1:'1659627486747-cd6d95bca782', n2:'1583120513418-c078286682f4', n3:'1557162368-e650b8e267ea', n4:'1534262822984-60dc28435e56',
  bori:'1681541017501-d7c06092f3bb', mong:'1735956841141-476e898e8a14', seolgi:'1757617941756-8ff50cdc2ee1', cheese:'1767740667991-6f707b1db78f', mango:'1718133461272-2a13c58db912'
};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function imgErr(el){ if(!el.dataset.r && !el.src.startsWith('data:')){ el.dataset.r='1'; setTimeout(()=>{ el.src = el.src + (el.src.includes('?')?'&':'?') + 'retry=1'; }, 600); } else { el.outerHTML='<div class="ph-fb">PHOTO</div>'; } }
function jsArg(s){ return esc(JSON.stringify(String(s))); }
function img(src, alt, w, extra){
  if(!src) return `<div class="ph-fb">PHOTO</div>`;
  const url = src.startsWith('data:') ? src : PH(IMG[src] || src, w || 600);
  return `<img class="ph" src="${url}" alt="${esc(alt||'')}" decoding="async" draggable="false" ${extra||''} onerror="imgErr(this)">`;
}

/* ---------- 글자 수 제한 (영어는 글자 폭이 좁아 더 길게) ---------- */
const LIMITS = { ko:{memo:24, comment:40, name:10, breed:15, bio:24, tag:8}, en:{memo:40, comment:80, name:16, breed:24, bio:40, tag:14} };
const LIM = k => LIMITS[LANG][k];

/* ---------- 태그: 많이 쓸 태그 5개 + 직접 입력 (최대 3개) ---------- */
const PRESET_TAGS = { ko:['행복','산책','낮잠','간식','장난'], en:['happy','walk','nap','treats','play'] };
function cleanTag(s){ return String(s||'').replace(/^#+/,'').replace(/[^\p{L}\p{N}_]/gu,'').slice(0, LIM('tag')); }

/* ---------- 반려동물 (예시 2마리, 내 정보는 이 브라우저에만 저장) ---------- */
const DEFAULT_PETS = {
  kongi:{name:{ko:'콩이',en:'Kongi'}, type:'dog', breed:{ko:'말티푸',en:'Maltipoo'}, sex:0, birth:'2023-03-14', adopt:'2025-10-19', bio:{ko:'매일 오후 세 시, 산책을 기다려요',en:'Waiting for my 3 pm walk, every day'}, avatar:null, pics:['k1','k2','k3','k4','k5'],
    memos:[{ko:'산책 가자고 현관에서 대기 중',en:'Waiting at the door for a walk'},{ko:'간식 앞에서 얌전히 기다리기',en:'Sitting nicely for a treat'},{ko:'햇살 맞으며 꾸벅꾸벅',en:'Dozing off in the sun'},{ko:'새 장난감 첫 개시',en:'First day with a new toy'},{ko:'목욕 후 뽀송뽀송',en:'Fluffy after a bath'},{ko:'이불 속에서 안 나오는 중',en:'Refusing to leave the blanket'}],
    tags:[[0,1],[3],[2],[4],[0],[2]]},
  nabi:{name:{ko:'나비',en:'Nabi'}, type:'cat', breed:{ko:'치즈냥',en:'Orange tabby'}, sex:1, birth:'2021-06-01', adopt:'2023-12-01', bio:{ko:'창가 자리는 내 자리',en:'The window seat is mine'}, avatar:null, pics:['n1','n2','n3','n4'],
    memos:[{ko:'창가 햇살 독차지',en:'Hogging the window sunlight'},{ko:'박스는 언제나 옳다',en:'A box is always the answer'},{ko:'사냥 놀이 삼매경',en:'Deep in hunting mode'},{ko:'낮잠 세 번째 타임',en:'Nap number three'},{ko:'츄르 앞 초집중',en:'Total focus on a treat'}],
    tags:[[2],[4],[4,0],[2],[3]]}
};
let PETS = JSON.parse(JSON.stringify(DEFAULT_PETS));
try { const saved = JSON.parse(localStorage.getItem('petograph_pets2')||'null'); if(saved && typeof saved==='object' && Object.keys(saved).length) PETS = saved; } catch(e) {}
function savePets(){ try{ localStorage.setItem('petograph_pets2', JSON.stringify(PETS)); }catch(e){} }
const pName = p => tr(p.name) || '';
const pBreed = p => tr(p.breed) || '';
const pBio = p => tr(p.bio) || '';

const TIME_MIN = [8*60+12, 13*60+40, 15*60+12, 18*60+5, 21*60+30];
function fmtTime(min){ return new Date(2000,0,1,Math.floor(min/60),min%60).toLocaleTimeString(LANG==='ko'?'ko-KR':'en-US',{hour:'numeric',minute:'2-digit'}); }
const now = new Date();
const TODAY = {y:now.getFullYear(), m:now.getMonth(), d:now.getDate()};
const T0 = new Date(TODAY.y, TODAY.m, TODAY.d);
let S = { tab:'feed', pet:Object.keys(PETS)[0], y:TODAY.y, m:TODAY.m, kkuk:{}, swapOpen:false, swapIdx:0, sticker:-1, swapStamped:false, cardT:0, editing:false, comments:{}, req:{}, sent:{} };

let mine = [];
try { mine = JSON.parse(localStorage.getItem('petograph_mine')||'[]'); } catch(e) { mine = []; }
function saveMine(){ try{ localStorage.setItem('petograph_mine', JSON.stringify(mine.slice(-12))); }catch(e){ mine = mine.slice(-6); try{ localStorage.setItem('petograph_mine', JSON.stringify(mine)); }catch(e2){} } }

/* ---------- 날짜 ---------- */
function parseD(s){ if(!s) return null; const [y,m,d]=String(s).split('-').map(Number); if(!y||!m||!d) return null; return new Date(y,m-1,d); }
function daysBetween(a,b){ return Math.round((b-a)/86400000); }
function fmtDate(s){ const d=parseD(s); if(!d) return '-'; return LANG==='ko' ? `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}` : `${MON_EN[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`; }
function ageText(p){
  const b = parseD(p.birth); if(!b) return '';
  let months = (T0.getFullYear()-b.getFullYear())*12 + (T0.getMonth()-b.getMonth()); if(T0.getDate()<b.getDate()) months--;
  if(months<0) return ''; return months<12 ? t('months',months) : t('years',Math.floor(months/12));
}
function togetherDays(p){ const a=parseD(p.adopt); return a ? daysBetween(a,T0)+1 : null; }
function nextYearly(s){ const d=parseD(s); if(!d) return null; let n=new Date(T0.getFullYear(), d.getMonth(), d.getDate()); if(n<T0) n=new Date(T0.getFullYear()+1, d.getMonth(), d.getDate()); return daysBetween(T0,n); }
function typeLabel(p){ return p.type==='cat'?t('cat'):t('dog'); }
function kindText(p){ return [pBreed(p) || typeLabel(p), ageText(p)].filter(Boolean).join(' · '); }
function ddays(p){
  const out=[]; const td=togetherDays(p);
  if(td!=null){ out.push(t('together',td)); const nx=Math.ceil((td+1)/100)*100; out.push(t('toN',nx,nx-td)); }
  const bd=nextYearly(p.birth); if(bd!=null) out.push(bd===0?t('bdayToday'):t('bdayIn',bd));
  const ad=nextYearly(p.adopt); if(ad!=null && td>1) out.push(ad===0?t('adoptToday'):t('adoptIn',ad));
  return out;
}

/* ---------- 기록 데이터 ---------- */
function seed(n){ let x = Math.sin(n*9301+49297)*233280; return x - Math.floor(x); }
function petSeed(k){ let h=0; for(const c of k) h=(h*31+c.charCodeAt(0))%997; return h; }
function tagsOf(e){ return e.tags || (e.tag ? [e.tag] : []); }
function entriesFor(petKey, y, m, d){
  const p = PETS[petKey]; if(!p) return [];
  const own = mine.filter(e=>e.pet===petKey && e.y===y && e.m===m && e.d===d && e.status!=='rejected').map(e=>({src:e.src, memo:e.memo||'', tags:tagsOf(e), time:e.time, mine:true, status:e.status||'ok', mission:e.mission||null, min:e.min!=null?e.min:(e.ts?new Date(e.ts).getHours()*60+new Date(e.ts).getMinutes():null)})).reverse();
  const isPast = (y<TODAY.y) || (y===TODAY.y && m<TODAY.m) || (y===TODAY.y && m===TODAY.m && d<TODAY.d);
  const adopt = parseD(p.adopt); let sample = [];
  if (isPast && p.pics && p.pics.length && (!adopt || new Date(y,m,d)>=adopt)){
    const r = seed(petSeed(petKey)*1000 + y*40 + m*31 + d);
    const n = r < .28 ? 0 : r < .72 ? 1 : r < .9 ? 2 : 3;
    for (let k=0;k<n;k++){ const i=(d*3+k+m)%p.pics.length; const j=(d+k)%p.memos.length;
      const mi=TIME_MIN[(k*2+d)%TIME_MIN.length]; sample.push({src:p.pics[i], memo:tr(p.memos[j]), tags:(p.tags[j]||[]).map(x=>PRESET_TAGS[LANG][x]), time:fmtTime(mi), min:mi, mission:(k===0&&d%4===0&&typeof missionFor==='function')?missionFor(new Date(y,m,d)).main.id:null, by:(k===0&&typeof familyBy==='function')?familyBy(petKey,d):null}); }
  }
  return own.concat(sample);
}
function monthStats(petKey,y,m){ const days=new Date(y,m+1,0).getDate(); let c=0,dd=0; for(let d=1;d<=days;d++){ const e=entriesFor(petKey,y,m,d); if(e.length){dd++; c+=e.length;} } return {c,dd}; }
function streak(petKey){
  let s=0; const x=new Date(T0);
  if(!entriesFor(petKey,TODAY.y,TODAY.m,TODAY.d).length) x.setDate(x.getDate()-1);
  while(s<400){ if(entriesFor(petKey,x.getFullYear(),x.getMonth(),x.getDate()).length){s++; x.setDate(x.getDate()-1);} else break; }
  return s;
}
function yearTotals(petKey){ let c=0,dd=0; for(let i=0;i<12;i++){ const dt=new Date(TODAY.y,TODAY.m-i,1); const s=monthStats(petKey,dt.getFullYear(),dt.getMonth()); c+=s.c; dd+=s.dd; } return {c,dd}; }
function recentPhotos(petKey, n){
  const out=[]; const x=new Date(T0);
  for(let i=0;i<120 && out.length<n;i++){ entriesFor(petKey,x.getFullYear(),x.getMonth(),x.getDate()).forEach(e=>{ if(out.length<n && !out.includes(e.src)) out.push(e.src); }); x.setDate(x.getDate()-1); }
  return out;
}
function avatarOf(petKey){ const p=PETS[petKey]; return p.avatar || recentPhotos(petKey,1)[0] || null; }

/* ---------- 아이콘 ---------- */
const PAW = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><ellipse cx="12" cy="15" rx="5" ry="4.2"/><circle cx="5.8" cy="9.5" r="2"/><circle cx="9.6" cy="6.4" r="2"/><circle cx="14.4" cy="6.4" r="2"/><circle cx="18.2" cy="9.5" r="2"/></g></svg>';
const PAW_O = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="12" cy="15" rx="5" ry="4.2"/><circle cx="5.8" cy="9.5" r="2"/><circle cx="9.6" cy="6.4" r="2"/><circle cx="14.4" cy="6.4" r="2"/><circle cx="18.2" cy="9.5" r="2"/></svg>';
const LOCK = s=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="vertical-align:-2px"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
const WORDMARK = size=>`<span style="display:inline-flex;align-items:center;font:900 ${size}px 'Noto Sans KR',sans-serif;letter-spacing:-.04em;color:#3B2A20">PET<svg width="${Math.round(size*1.05)}" height="${Math.round(size*1.05)}" viewBox="0 0 40 40" aria-hidden="true" style="margin:0 1px"><rect x="2" y="8" width="36" height="28" rx="8" fill="#B4532E"/><rect x="12" y="3" width="14" height="8" rx="3" fill="#B4532E"/><circle cx="20" cy="22" r="9" fill="#FFFBF5"/></svg>GRAPH</span>`;
function dateStamp(){ const y=String(TODAY.y).slice(2), m=String(TODAY.m+1).padStart(2,' '), d=String(TODAY.d).padStart(2,' '); return `'${y} ${m} ${d}`; }
function tagLine(arr){ return (arr||[]).map(x=>'#'+x).join(' '); }

/* ---------- 다른 사람들 (시안용 예시) ---------- */
const OTHERS = {
  bori:{photo:'bori', name:{ko:'보리와 콩떡',en:'Bori & Ddeok'}, short:{ko:'보리',en:'Bori'}, breed:{ko:'포메 남매',en:'Pomeranian siblings'}, age:{ko:'4살 · 2살',en:'4 yrs · 2 yrs'}, region:{ko:'서울 마포구',en:'Mapo-gu, Seoul'},
    bio:{ko:'하루 종일 붙어 다니는 남매',en:'Siblings who are never apart'}, days:214, streak:12, kkuk:{ko:'2.1천',en:'2.1k'}, nb:58, posted:true, ago:{ko:'14분 전',en:'14m ago'},
    cap:{ko:'오늘도 레슬링 한 판, 승자는 동생',en:'Daily wrestling match. Little sis wins again'}, tags:{ko:['장난','산책'],en:['play','walk']}, k:128,
    cm:[[{ko:'몽이네',en:"Mong's"},{ko:'둘이 너무 사이좋아요',en:'They are the best of friends'}],[{ko:'치즈집사',en:"Cheese's human"},{ko:'동생 표정 최고',en:'Little sis has the best face'}],[{ko:'설기맘',en:"Seolgi's mom"},{ko:'저도 끼고 싶다',en:'I want to join in'}]]},
  seolgi:{photo:'seolgi', name:{ko:'설기',en:'Seolgi'}, short:{ko:'설기',en:'Seolgi'}, breed:{ko:'터키시 앙고라',en:'Turkish Angora'}, age:{ko:'6살',en:'6 yrs'}, region:{ko:'경기 수원시',en:'Suwon, Gyeonggi'},
    bio:{ko:'햇살 따라 자리를 옮기는 고양이',en:'I move wherever the sun goes'}, days:87, streak:9, kkuk:{ko:'5.4천',en:'5.4k'}, nb:132, posted:true, ago:{ko:'38분 전',en:'38m ago'},
    cap:{ko:'블라인드 사이 햇살 줄무늬',en:'Sunlight stripes through the blinds'}, tags:{ko:['낮잠'],en:['nap']}, k:342,
    cm:[[{ko:'보리네',en:"Bori's"},{ko:'털이 반짝반짝해요',en:'Such shiny fur'}],[{ko:'콩이네',en:"Kongi's"},{ko:'줄무늬 고양이 됐네요',en:'A striped cat now!'}]]},
  mong:{photo:'mong', name:{ko:'몽이',en:'Mong'}, short:{ko:'몽이',en:'Mong'}, breed:{ko:'버니두들',en:'Bernedoodle'}, age:{ko:'5개월',en:'5 mo'}, region:{ko:'경기 성남시',en:'Seongnam, Gyeonggi'},
    bio:{ko:'세상 모든 게 처음인 아기',en:'A puppy discovering everything'}, days:31, streak:31, kkuk:{ko:'860',en:'860'}, nb:14, posted:true, ago:{ko:'1시간 전',en:'1h ago'},
    cap:{ko:'처음 맞는 겨울, 바닥이 제일 따뜻해',en:'First winter. The floor is the warmest'}, tags:{ko:['행복'],en:['happy']}, k:96,
    cm:[[{ko:'나비집사',en:"Nabi's human"},{ko:'아기 시절 너무 귀여워요',en:'Puppy days are the cutest'}]]},
  cheese:{photo:'cheese', name:{ko:'치즈',en:'Cheese'}, short:{ko:'치즈',en:'Cheese'}, breed:{ko:'코리안숏헤어',en:'Korean Shorthair'}, age:{ko:'8살',en:'8 yrs'}, region:{ko:'대구 중구',en:'Jung-gu, Daegu'},
    bio:{ko:'밥, 낮잠, 그리고 또 낮잠',en:'Food, nap, then another nap'}, days:502, streak:0, kkuk:{ko:'1.2만',en:'12k'}, nb:301, posted:false, ago:{ko:'2시간 전',en:'2h ago'},
    cap:{ko:'오후 세 시의 일광욕 루틴',en:'My 3 pm sunbathing routine'}, tags:{ko:['낮잠','행복'],en:['nap','happy']}, k:211,
    cm:[[{ko:'설기맘',en:"Seolgi's mom"},{ko:'루틴 지키는 고양이 멋져요',en:'Love a cat with a routine'}]]},
  mango:{photo:'mango', name:{ko:'망고',en:'Mango'}, short:{ko:'망고',en:'Mango'}, breed:{ko:'치즈냥',en:'Orange tabby'}, age:{ko:'3살',en:'3 yrs'}, region:{ko:'부산 수영구',en:'Suyeong-gu, Busan'},
    bio:{ko:'바다가 보이는 창가 담당',en:'In charge of the ocean-view window'}, days:146, streak:20, kkuk:{ko:'3.3천',en:'3.3k'}, nb:41, posted:true, ago:{ko:'오늘 오후 2:47',en:'Today 2:47 PM'},
    cap:{ko:'창가 햇살 독차지 중',en:'Hogging the window sunlight'}, tags:{ko:['낮잠'],en:['nap']}, k:0, cm:[]}
};
const FEED_IDS = ['bori','seolgi','mong','cheese'];
const SWAP_IDS = ['mango','cheese','mong'];
function commentsOf(key){ const o=OTHERS[key]; const base=o?o.cm.map(([w,x])=>({who:tr(w),text:tr(x)})):[]; return base.concat(S.comments[key]||[]); }

/* ---------- 홈 피드 ---------- */
function vFeed(){
  const st = Object.keys(PETS).map(k=>({k, n:t('my',pName(PETS[k])), src:avatarOf(k), on:!!entriesFor(k,TODAY.y,TODAY.m,TODAY.d).length, mine:true}))
    .concat(FEED_IDS.map(id=>({k:id, n:tr(OTHERS[id].short), src:OTHERS[id].photo, on:OTHERS[id].posted, mine:false})));
  let h = `<div class="stories">${st.map(s=>`<button class="story" onclick="${s.mine?`S.pet=${jsArg(s.k)};go('cal')`:`openOther(${jsArg(s.k)})`}"><div class="ring ${s.on?'':'off'}"><div>${img(s.src,s.n,160)}</div></div><span>${esc(s.n)}</span></button>`).join('')}</div>`;
  h += (typeof homeTop==='function'?homeTop():'');
  const myPosts = mine.filter(e=>PETS[e.pet] && (!e.status||e.status==='ok')).slice().reverse().slice(0,3).map(e=>({own:true, src:e.src, name:pName(PETS[e.pet]), who:kindText(PETS[e.pet])+' · '+t('me'), ago:t('today'), days:streak(e.pet), cap:e.memo||t('oneShot'), tags:tagsOf(e), k:0, key:'m'+e.ts, pet:e.pet}));
  const list = myPosts.concat(FEED_IDS.map(id=>{ const o=OTHERS[id]; return {src:o.photo, name:tr(o.name), who:`${tr(o.breed)} · ${tr(o.region)}`, ago:tr(o.ago), days:o.days, cap:tr(o.cap), tags:tr(o.tags), k:o.k, key:id}; }));
  h += list.map(p=>{
    const on = !!S.kkuk[p.key]; const nc = commentsOf(p.key).length;
    const openP = p.own ? `S.pet=${jsArg(p.pet)};go('me')` : `openOther(${jsArg(p.key)})`;
    return `<article class="post">
      <div class="phead"><button class="av" style="border:0;padding:0" onclick="${openP}" aria-label="${esc(p.name)}">${img(p.src,p.name,100)}</button><button class="pmeta" style="border:0;background:none;padding:0;text-align:left" onclick="${openP}"><b>${esc(p.name)}</b><small>${esc(p.who)} · ${esc(p.ago)}</small></button><span class="badge">${t('dayN',p.days)}</span></div>
      <div class="pimg zin" onclick="zoom(${jsArg(p.src)})">${img(p.src,p.name,800)}<span class="stampdate">${dateStamp()}</span></div>
      <div class="acts"><button class="kkuk ${on?'on':''}" data-kk="${esc(p.key)}" onclick="kkukTap(${jsArg(p.key)})" aria-pressed="${on}"><span class="kpaw">${on?PAW:PAW_O}</span> ${t('kkuk')} <span class="kn">${p.k+(on?1:0)}</span></button>
        <button class="ic" aria-label="${t('comment')}" onclick="openComments(${jsArg(p.key)},${jsArg(p.name)})"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B2A20" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg></button>
        <button class="ic" aria-label="${t('share')}" onclick="shareLink()"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B2A20" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></svg></button></div>
      <div class="ptext"><span><b>${esc(p.name)}</b> ${esc(p.cap)}</span>${p.tags&&p.tags.length?`<span class="tags">${esc(tagLine(p.tags))}</span>`:''}
        <button style="border:0;background:none;padding:0;text-align:left;font-size:12px;color:#7A6352;height:28px" onclick="openComments(${jsArg(p.key)},${jsArg(p.name)})">${nc?t('commentsAll',nc):t('firstComment')}</button></div>
    </article>`;}).join('');
  return h + `<p class="credit">${t('credit')}</p>`;
}

/* ---------- 상대방 프로필 창 ---------- */
function openOther(id){
  const o = OTHERS[id]; if(!o) return;
  const nm = tr(o.name), req = !!S.req[id], sent = !!S.sent[id];
  const tiles = [`<div class="otile zin" onclick="zoom(${jsArg(o.photo)})">${img(o.photo,nm,300)}<span class="otag">${t('today')}</span></div>`]
    .concat([0,1,2,3,4].map(()=>`<div class="otile lock">${img(o.photo,'',120,'style="filter:blur(10px) saturate(.6);transform:scale(1.25)"')}<span class="olock">${LOCK(20)}</span></div>`)).join('');
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${esc(nm)}" style="padding-top:12px">
    <div style="width:40px;height:4px;border-radius:2px;background:#D8CBB8;margin:0 auto 12px"></div>
    <div style="display:flex;align-items:center;gap:14px">
      <div class="bigav" style="${o.posted?'':'background:#D8CBB8'}"><div>${img(o.photo,nm,200)}</div></div>
      <div style="flex:1;min-width:0">
        <div style="font:700 22px 'Gowun Batang',serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(nm)}</div>
        <div class="sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(tr(o.breed))} · ${esc(tr(o.age))}</div>
        <div class="sub" style="display:flex;align-items:center;gap:4px;margin-top:2px;white-space:nowrap"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>${esc(tr(o.region))}</div>
      </div>
      <button class="ic" aria-label="${t('close')}" onclick="closeLayer()" style="flex:none"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B2A20" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <div class="serif" style="font-size:15px;margin:12px 0 10px">${esc(tr(o.bio))}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px"><span class="pill">${o.posted?t('pTodayPosted'):t('pNotYet')}</span><span class="pill" style="background:#EFE6D8;color:#3B2A20">${t('dayN',o.days)}</span></div>
    <div class="ostats"><div><b>${o.days}</b><small>${t('pDays')}</small></div><div><b>${o.streak}</b><small>${t('pStreak')}</small></div><div><b>${esc(tr(o.kkuk))}</b><small>${t('pKkuk')}</small></div><div><b>${o.nb}</b><small>${t('pNeighbors')}</small></div></div>
    <div style="display:flex;gap:8px;margin:14px 0">
      <button class="btn ${req?'dark':'pri'}" style="flex:1;height:46px" onclick="S.req[${jsArg(id)}]=!S.req[${jsArg(id)}];openOther(${jsArg(id)})${req?'':`;toast(${jsArg(t('reqSent'))})`}">${req?t('reqDone'):t('reqNeighbor')}</button>
      <button class="btn sec" style="flex:1;height:46px" onclick="S.sent[${jsArg(id)}]=true;openOther(${jsArg(id)});toast(${jsArg(t('kkukSent'))})">${sent?t('kkukSent'):t('pSendKkuk')}</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px"><b class="serif" style="font-size:16px">${t('pRecent')}</b><span class="sub" style="font-size:11px">${LOCK(11)} ${t('pLockedShort')}</span></div>
    <div class="ogrid">${tiles}</div>
    <p class="sub" style="font-size:12px;text-align:center;margin:10px 0 4px">${t('pLocked')}</p>
    <div style="display:flex;justify-content:center;gap:4px;margin-top:6px">
      <button style="border:0;background:none;font-size:12px;color:#7A6352;height:40px;padding:0 10px" onclick="toast(${jsArg(t('reported'))})">${t('report')}</button>
      <span class="sub" style="line-height:40px">·</span>
      <button style="border:0;background:none;font-size:12px;color:#7A6352;height:40px;padding:0 10px" onclick="toast(${jsArg(t('pBlocked'))})">${t('pBlock')}</button>
    </div>
    <p class="credit" style="padding-bottom:0">${t('pRegionNote')}</p>
  </div></div>`);
}

/* ---------- 댓글 ---------- */
function openComments(key, name){
  const list = commentsOf(key), L = LIM('comment');
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('cmTitle')}">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><h3>${t('cmTitle')}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <div>${list.length?list.map(c=>`<div class="cm"><b>${esc(c.who)}</b><span>${esc(c.text)}</span></div>`).join(''):`<p class="sub">${t('cmNone')}</p>`}</div>
    <div style="display:flex;gap:8px;margin-top:14px"><input id="cmIn" class="inp" maxlength="${L}" placeholder="${esc(t('cmPh',name))}" oninput="document.getElementById('cmCnt').textContent=this.value.length+'/${L}'" onkeydown="if(event.key==='Enter')addComment(${jsArg(key)},${jsArg(name)})"><button class="btn pri" style="height:48px;flex:none" onclick="addComment(${jsArg(key)},${jsArg(name)})">${t('post')}</button></div>
    <div class="cnt" id="cmCnt" style="margin-top:6px">0/${L}</div>
    <p class="sub" style="font-size:11px;margin:4px 0 0">${t('cmNote',L)}</p>
  </div></div>`);
}
function addComment(key, name){
  const el=document.getElementById('cmIn'); const v=(el&&el.value||'').trim().slice(0,LIM('comment')); if(!v) return;
  (S.comments[key] = S.comments[key]||[]).push({who:t('me'), text:v}); render(); openComments(key, name);
}

/* ---------- 달력 ---------- */
function petChips(onPick){
  return `<div class="chips" style="overflow-x:auto;scrollbar-width:none">${Object.keys(PETS).map(k=>`<button class="chip ${S.pet===k?'on':''}" onclick="S.pet=${jsArg(k)};${onPick}">${typeLabel(PETS[k])} ${esc(pName(PETS[k]))}</button>`).join('')}<button class="chip" aria-label="${t('addPet')}" onclick="addPet()">+</button></div>`;
}
function vCal(){
  const p = PETS[S.pet], y=S.y, m=S.m;
  const first = new Date(y,m,1).getDay(), days = new Date(y,m+1,0).getDate();
  const ms = monthStats(S.pet,y,m), yt = yearTotals(S.pet), sk = streak(S.pet), td = togetherDays(p);
  let cells = '';
  for(let i=0;i<first;i++) cells += '<div class="cell blank"></div>';
  for(let d=1; d<=days; d++){
    const e = entriesFor(S.pet,y,m,d);
    const isToday = y===TODAY.y && m===TODAY.m && d===TODAY.d;
    const future = (y>TODAY.y)||(y===TODAY.y&&m>TODAY.m)||(y===TODAY.y&&m===TODAY.m&&d>TODAY.d);
    if(e.length) cells += `<button class="cell has ${isToday?'today':''} ${e.some(x=>x.mission)?'mis':''}" onclick="openDay(${d})" aria-label="${t('cellLabel',m,d,e.length)}">${img(e[0].src,'',200)}<span class="d">${d}</span>${e.length>1?`<span class="n">${e.length}</span>`:''}${e.some(x=>x.status==='pending')?`<span class="pend">${t('pendingShort')}</span>`:''}</button>`;
    else cells += `<div class="cell ${future?'future':''} ${isToday?'today':''}"><span class="d">${d}</span></div>`;
  }
  const lastYear = entriesFor(S.pet,TODAY.y-1,TODAY.m,TODAY.d)[0];
  const thisMonth = y===TODAY.y && m===TODAY.m;
  return petChips('render()') + `
  <div class="pethead"><div class="bigav"><div>${img(avatarOf(S.pet),pName(p),200)}</div></div>
    <div style="flex:1;min-width:0"><div style="font:700 22px 'Gowun Batang',serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(pName(p))} <span style="font:400 12px 'Noto Sans KR',sans-serif;color:#7A6352">${esc(kindText(p))}</span></div><div class="sub" style="margin:2px 0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${td!=null?t('together',td)+' · ':''}${t('streakNow',sk)}</div>
    <div class="stats"><div><b>${yt.c}</b><small>${t('sPhotos')}</small></div><div><b>${yt.dd}</b><small>${t('sDays')}</small></div><div><b>${sk}</b><small>${t('sStreak')}</small></div></div></div></div>
  <div class="mhead"><div><h2>${t('month',y,m)}</h2><small>${t('monthStat',ms.c,ms.dd)}</small></div>
    <div style="display:flex;gap:4px"><button class="ic" aria-label="${t('prev')}" onclick="mv(-1)">‹</button><button class="ic" aria-label="${t('next')}" onclick="mv(1)" ${thisMonth?'disabled style="opacity:.3"':''}>›</button></div></div>
  ${typeof monthBar==='function'?monthBar():''}<div class="wk">${t('wk').map((w,i)=>`<span ${i===0?'style="color:#B4532E"':''}>${w}</span>`).join('')}</div>
  <div class="grid">${cells}</div>
  <div class="cal-legend"><i></i>${LANG==='ko'?'미션으로 찍은 사진':'Mission photo'}</div>
  ${lastYear?`<div class="note"><div class="th">${img(lastYear.src,'',160)}</div><div style="flex:1;min-width:0"><div class="pill" style="margin-bottom:4px">${t('oneYearAgo')}</div><div style="font:400 14px 'Gowun Batang',serif">${esc(lastYear.memo)}</div></div></div>`:''}
  <p class="credit">${t('tapHint')}</p>`;
}
function mv(k){ const d=new Date(S.y,S.m+k,1); if(d>new Date(TODAY.y,TODAY.m,1)) return; S.y=d.getFullYear(); S.m=d.getMonth(); render(); }
function openDay(d){
  const e = entriesFor(S.pet,S.y,S.m,d);
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('dayTitle',S.m,d,e.length)}">
    <div style="display:flex;justify-content:space-between;align-items:center"><h3>${t('dayTitle',S.m,d,e.length)}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    ${e.map(x=>`<div class="dayphoto"><div class="img zin" onclick="zoom(${jsArg(x.src)})">${img(x.src,'',800)}</div><div class="cap"><span class="sub">${t('shotAt',x.time)}${x.mine?t('byMe'):''}</span>${x.memo?`<span class="serif" style="font-size:15px">${esc(x.memo)}</span>`:''}<span style="display:flex;gap:4px;flex-wrap:wrap">${typeof entryBadges==='function'?entryBadges(x):''}${(x.tags||[]).map(g=>`<span class="pill">#${esc(g)}</span>`).join('')}</span></div></div>`).join('')}
  </div></div>`);
}

/* ---------- 사진 교환 ---------- */
function vSwap(){
  const posted = mine.some(e=>e.y===TODAY.y && e.m===TODAY.m && e.d===TODAY.d);
  const id = SWAP_IDS[S.swapIdx % SWAP_IDS.length], s = OTHERS[id], nm = tr(s.name);
  if(!S.swapOpen){
    return `<div class="center" style="padding:8px 24px 24px">
      <h2 class="serif" style="margin:6px 0 6px;font-size:22px">${t('swapTitle')}</h2>
      <p class="sub" style="margin:0;line-height:1.6;font-size:13px">${t('swapDesc')}</p>
      <div class="env"><div class="seal"><span style="color:#FFFBF5;display:flex">${PAW}</span></div></div>
      <div class="serif" style="font-size:20px;font-weight:700;margin-bottom:4px">${posted?t('swapArrived'):t('swapWaiting')}</div>
      <p class="sub" style="margin:0 0 18px">${posted?t('swapWho'):t('swapNeed')}</p>
      ${posted?`<button class="btn pri" style="width:100%" onclick="S.swapOpen=true;render()">${t('swapOpen')}</button>`
              :`<button class="btn pri" style="width:100%" onclick="openCam()">${t('swapShootFirst')}</button><button class="btn sec" style="width:100%;margin-top:8px" onclick="S.swapOpen=true;render()">${t('swapJustOpen')}</button>`}
      <div style="width:100%;margin-top:18px;background:#FFFBF5;border-radius:18px;padding:14px;display:flex;justify-content:space-around">
        <div><b class="serif" style="font-size:20px">37</b><div class="sub" style="font-size:11px">${t('metFriends')}</div></div>
        <div><b class="serif" style="font-size:20px">12</b><div class="sub" style="font-size:11px">${t('regions')}</div></div>
        <div><b class="serif" style="font-size:20px">5</b><div class="sub" style="font-size:11px">${t('neighborsMade')}</div></div></div>
      <p class="credit" style="margin-top:8px">${t('swapSafety')}</p>
    </div>`;
  }
  return `<div style="padding:6px 18px 24px;display:flex;flex-direction:column;gap:12px">
    <div class="polar"><div class="img zin" onclick="zoom(${jsArg(s.photo)})">${img(s.photo,nm,800)}${S.swapStamped?`<span style="position:absolute;right:12px;bottom:12px;width:66px;height:66px;border-radius:33px;border:3px solid #B4532E;color:#B4532E;display:flex;align-items:center;justify-content:center;transform:rotate(-12deg);background:rgba(255,251,245,.85)">${PAW}</span>`:''}</div>
      <button onclick="openOther(${jsArg(id)})" style="width:100%;border:0;background:none;display:flex;justify-content:space-between;align-items:baseline;padding:10px 4px 2px;text-align:left;gap:8px"><span class="serif" style="font-size:18px;font-weight:700;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(nm)} <span style="font:400 12px 'Noto Sans KR',sans-serif;color:#7A6352">${esc(tr(s.breed))} · ${esc(tr(s.region))}</span></span><span class="sub" style="font-size:16px">›</span></button>
      <div class="serif" style="padding:0 4px;font-size:15px">${esc(tr(s.cap))}</div></div>
    <span class="sub" style="font-weight:700">${t('stickerReply')}</span>
    <div style="display:flex;flex-wrap:wrap;gap:6px">${t('stickers').map((l,i)=>`<button class="stick ${S.sticker===i?'on':''}" onclick="S.sticker=${i};render();toast(${jsArg(t('stickerSent',nm))})">${l}</button>`).join('')}</div>
    <div style="display:flex;gap:8px"><button class="btn ${S.swapStamped?'dark':'pri'}" style="flex:1" onclick="S.swapStamped=!S.swapStamped;render()">${S.swapStamped?t('kkukSent'):t('sendKkuk')}</button><button class="btn sec" style="flex:1" onclick="openOther(${jsArg(id)})">${t('reqNeighbor')}</button></div>
    <button class="btn sec" onclick="S.swapIdx++;S.swapStamped=false;S.sticker=-1;render()">${t('otherLetter')}</button>
    <button style="border:0;background:none;font-size:12px;color:#7A6352;height:36px" onclick="toast(${jsArg(t('reported'))})">${t('report')}</button>
  </div>`;
}

/* ---------- 내 프로필 ---------- */
function addPet(){
  const k = 'p'+Date.now();
  PETS[k] = {name:'', type:'dog', breed:'', sex:-1, birth:'', adopt:'', bio:'', avatar:null, pics:[], memos:[], tags:[]};
  S.pet = k; S.editing = true; S.newPet = k; S.tab='me'; render(); document.getElementById('view').scrollTop=0;
}
function vMe(){
  const k = S.pet, p = PETS[k];
  if(S.editing) return petChips('leaveEdit()') + vEdit(k,p);
  const yt = yearTotals(k), sk = streak(k), nm = pName(p);
  const sex = (typeof p.sex==='number' && p.sex>=0) ? t('sexes')[p.sex] : '-';
  const info = [[t('fType'), typeLabel(p)],[t('fBreed'), pBreed(p)||'-'],[t('fSex'), sex],[t('fAge'), ageText(p)||'-'],[t('fBirth'), fmtDate(p.birth)],[t('fAdopt'), fmtDate(p.adopt)]];
  const dd = ddays(p);
  return petChips('render()') + `
  ${typeof accountCard==='function'?accountCard():''}<div class="pethead" style="padding-top:2px"><div class="bigav"><div>${img(avatarOf(k),nm,200)}</div></div>
    <div style="flex:1;min-width:0"><div style="font:700 22px 'Gowun Batang',serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(nm)||t('noName')}</div>
    <div class="serif" style="font-size:14px;margin:2px 0 8px">${pBio(p)?esc(pBio(p)):`<span class="sub">${t('bioPh')}</span>`}</div>
    <div class="stats"><div><b>${yt.c}</b><small>${t('sPhotos')}</small></div><div><b>${yt.dd}</b><small>${t('sDays')}</small></div><div><b>${sk}</b><small>${t('sStreak')}</small></div></div></div></div>
  ${dd.length?`<div class="dday" style="padding:0 16px 12px">${dd.map(x=>`<span>${x}</span>`).join('')}</div>`:''}
  <div style="display:flex;gap:8px;padding:0 16px 14px"><button class="btn sec" style="flex:1;height:44px" onclick="S.editing=true;render()">${t('editInfo')}</button><button class="btn sec" style="flex:1;height:44px" onclick="addPet()">${t('addPet')}</button></div>
  <div class="box"><h3>${esc(t('infoOf', nm||t('ourPet')))}</h3><div class="facts">${info.map(([a,b])=>`<div class="fact"><small>${a}</small><b>${esc(b)}</b></div>`).join('')}</div></div>
  ${typeof meExtras==='function'?meExtras(k):''}
  ${vShareCard(k)}
  <div class="box"><h3>${t('more')}</h3>
    <div class="fld"><label>${LANG==='ko'?'언어 · Language':'Language · 언어'}</label><div class="seg">${[['ko','한국어'],['en','English']].map(([v,l])=>`<button type="button" class="${LANG===v?'on':''}" onclick="setLang('${v}')">${l}</button>`).join('')}</div></div>
    <button class="btn sec" style="width:100%;margin-bottom:8px" onclick="toast(${jsArg(t('inviteSoon'))})">${t('invite')}</button>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="finder.html">${t('finder')}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="mission-cal.html">${LANG==='ko'?'달력 미션 표시 시안 보기':'Mission marker concepts (Korean)'}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="pc.html">${LANG==='ko'?'PC 화면 시안 보기':'Desktop concepts (Korean)'}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="mission-bar.html">${LANG==='ko'?'미션 바 시안 보기':'Mission bar concepts (Korean)'}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="cal-head-concepts.html">${LANG==='ko'?'달력 위쪽 정리 시안 보기':'Calendar header concepts (Korean)'}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="profile-kkuk-concepts.html">${LANG==='ko'?'프로필 꾹 보내기 시안 보기':'Profile boop concepts (Korean)'}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="fs-back-concepts.html">${LANG==='ko'?'전체 화면 뒤로 가기 시안 보기':'Full-screen back button concepts (Korean)'}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="kkuk-concepts.html">${LANG==='ko'?'꾹 보내기 연출 시안 보기':'Boop animation concepts (Korean)'}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="shoot-mission.html">${LANG==='ko'?'지금 찍기 + 미션 시안 보기':'Shoot + mission concepts (Korean)'}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="admin-concepts.html">${LANG==='ko'?'관리자 화면 시안 보기':'Admin concepts (Korean)'}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20;margin-bottom:8px" href="./?poster=1">${LANG==='ko'?'실종 전단 미리 보기':'Lost poster preview'}</a>
    <a class="btn sec" style="width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none;color:#3B2A20" href="logos.html">${t('logos')}</a></div>
  <p class="credit">${t('localNote')}</p>`;
}
function vEdit(k,p){
  const photos = recentPhotos(k, 8);
  const cntJs = (id,lim)=>`oninput="document.getElementById('${id}').textContent=this.value.length+'/${lim}'"`;
  const today = `${TODAY.y}-${String(TODAY.m+1).padStart(2,'0')}-${String(TODAY.d).padStart(2,'0')}`;
  const nm=pName(p), br=pBreed(p), bi=pBio(p);
  return `<div class="box">
    <h3>${S.newPet===k?t('newPet'):t('editInfo')}</h3>
    <div class="fld"><label for="f-name">${t('fName')}</label><input id="f-name" class="inp" maxlength="${LIM('name')}" value="${esc(nm)}" placeholder="${esc(t('phName'))}" ${cntJs('c-name',LIM('name'))}><div class="cnt" id="c-name">${nm.length}/${LIM('name')}</div></div>
    <div class="fld"><label>${t('fType')}</label><div class="seg" id="f-type">${[['dog',t('dog')],['cat',t('cat')]].map(([v,l])=>`<button type="button" data-v="${v}" class="${p.type===v?'on':''}" onclick="segPick('f-type','${v}');breedInput(document.getElementById('f-breed'))">${l}</button>`).join('')}</div></div>
    <div class="fld"><label for="f-breed">${t('fBreed')}</label><div style="position:relative"><input id="f-breed" class="inp" autocomplete="off" maxlength="${LIM('breed')}" value="${esc(br)}" placeholder="${esc(t('phBreed'))}" oninput="document.getElementById('c-breed').textContent=this.value.length+'/${LIM('breed')}';breedInput(this)" onfocus="breedInput(this)" onblur="hideBreeds()"><div id="bsug" class="bsug" role="listbox"></div></div><div class="cnt" id="c-breed">${br.length}/${LIM('breed')}</div></div>
    <div class="fld"><label>${t('fSex')}</label><div class="seg" id="f-sex">${t('sexes').map((l,i)=>`<button type="button" data-v="${i}" class="${p.sex===i?'on':''}" onclick="segPick('f-sex','${i}')">${l}</button>`).join('')}</div></div>
    <div>
      <div class="fld"><label for="f-birth-y">${t('fBirth')}</label>${dateSel('f-birth',p.birth)}</div>
      <div class="fld"><label for="f-adopt-y">${t('fAdopt')}</label>${dateSel('f-adopt',p.adopt)}</div>
    </div>
    <div class="fld"><label for="f-bio">${t('fBio')}</label><input id="f-bio" class="inp" maxlength="${LIM('bio')}" value="${esc(bi)}" placeholder="${esc(t('phBio'))}" ${cntJs('c-bio',LIM('bio'))}><div class="cnt" id="c-bio">${bi.length}/${LIM('bio')}</div></div>
    <div class="fld"><label>${t('fAvatar')}</label>${photos.length?`<div class="picks" id="f-av">${photos.map(src=>`<button type="button" data-v="${esc(src)}" class="${(p.avatar||avatarOf(k))===src?'on':''}" onclick="segPick('f-av',this.dataset.v)" aria-label="${t('pickAvatar')}">${img(src,'',160)}</button>`).join('')}</div>`:''}
      <span class="sub" style="font-size:11px">${t('avatarNote')}${photos.length?'':t('shootFirst')}</span></div>
    <div style="display:flex;gap:8px;margin-top:4px"><button class="btn sec" style="flex:1" onclick="cancelEdit()">${t('cancel')}</button><button class="btn pri" style="flex:2" onclick="savePet()">${t('save')}</button></div>
    ${S.newPet!==k && !DEFAULT_PETS[k]?`<button style="border:0;background:none;font-size:12px;color:#7A6352;height:40px;width:100%;margin-top:6px" onclick="removePet()">${t('del')}</button>`:''}
  </div>`;
}
function leaveEdit(){ if(S.newPet && PETS[S.newPet] && !pName(PETS[S.newPet])){ delete PETS[S.newPet]; if(!PETS[S.pet]) S.pet=Object.keys(PETS)[0]; } S.newPet=null; S.editing=false; render(); }
function segPick(id,v){ document.querySelectorAll('#'+id+' button').forEach(b=>b.classList.toggle('on', b.dataset.v===String(v))); }
function segVal(id){ const b=document.querySelector('#'+id+' button.on'); return b?b.dataset.v:''; }
function cancelEdit(){ if(S.newPet && S.newPet===S.pet){ delete PETS[S.pet]; S.pet=Object.keys(PETS)[0]; } S.newPet=null; S.editing=false; render(); }
function savePet(){
  const p = PETS[S.pet]; const v = id=>(document.getElementById(id)||{}).value||'';
  const name = v('f-name').trim().slice(0,LIM('name'));
  if(!name){ toast(t('needName')); return; }
  p.name=name; p.type=segVal('f-type')||'dog'; p.breed=v('f-breed').trim().slice(0,LIM('breed'));
  const sx=segVal('f-sex'); p.sex = sx===''?-1:Number(sx);
  p.birth=getDateSel('f-birth'); p.adopt=getDateSel('f-adopt'); p.bio=v('f-bio').trim().slice(0,LIM('bio'));
  const av=segVal('f-av'); if(av) p.avatar=av;
  savePets(); S.newPet=null; S.editing=false; render(); toast(t('saved'));
}
function removePet(){
  if(Object.keys(PETS).length<2){ toast(t('needOne')); return; }
  delete PETS[S.pet]; mine = mine.filter(e=>e.pet!==S.pet); saveMine(); savePets(); S.pet=Object.keys(PETS)[0]; S.editing=false; render(); toast(t('deleted'));
}
function vShareCard(k){
  const p = PETS[k], ct = S.cardT, nm = esc(pName(p))||t('ourPet');
  const ph = recentPhotos(k, 6); const pick = i => ph[i % Math.max(ph.length,1)] || null;
  const BG = ['#F3E6D6','#F6E3D3','#EFDCCB','#F4E4CF'];
  let body='';
  if(ct===0){
    const first=new Date(TODAY.y,TODAY.m,1).getDay(), days=new Date(TODAY.y,TODAY.m+1,0).getDate(); let g='';
    for(let i=0;i<first;i++) g+='<div></div>';
    for(let d=1;d<=days;d++){ const e=entriesFor(k,TODAY.y,TODAY.m,d); g+=`<div style="aspect-ratio:1/1;border-radius:4px;overflow:hidden;background:${e.length?'#E8D3B8':'rgba(255,255,255,.6)'}">${e.length?img(e[0].src,'',120):''}</div>`; }
    const ms=monthStats(k,TODAY.y,TODAY.m);
    body=`<div style="font-size:10px;font-weight:700;color:#8F3F22;letter-spacing:.12em">${TODAY.y} · ${String(TODAY.m+1).padStart(2,'0')}</div><div class="serif" style="font-size:21px;font-weight:700">${t('cardMonth',nm,TODAY.m)}</div><div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px">${g}</div><div class="sub" style="font-size:11px">${t('cardMonthStat',ms.dd,ms.c)}</div>`;
  } else if(ct===1){
    body=`<div style="font-size:10px;font-weight:700;color:#8F3F22;letter-spacing:.12em">ONE YEAR AGO</div><div class="serif" style="font-size:21px;font-weight:700">${t('cardAgo')}</div><div style="display:flex;flex-direction:column;gap:8px;flex:1"><div style="flex:1;border-radius:12px;overflow:hidden">${img(pick(3),'',500)}</div><div style="flex:1;border-radius:12px;overflow:hidden">${img(pick(0),'',500)}</div></div><div class="serif" style="font-size:13px">${t('cardGrew')}</div>`;
  } else if(ct===2){
    const yt=yearTotals(k), L=t('cardStats');
    body=`<div style="font-size:10px;font-weight:700;color:#8F3F22;letter-spacing:.12em">${TODAY.y} RECAP</div><div class="serif" style="font-size:21px;font-weight:700">${t('cardYear',nm,TODAY.y)}</div><div style="height:150px;border-radius:12px;overflow:hidden">${img(pick(1),'',500)}</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px">${[[t('unitDay',yt.dd),L[0]],[t('unitPhoto',yt.c),L[1]],[t('unitDay',streak(k)),L[2]],[t('unitFriend',37),L[3]]].map(([a,b])=>`<div style="background:#FFFBF5;border-radius:10px;padding:8px"><b class="serif" style="font-size:15px;white-space:nowrap">${a}</b><div class="sub" style="font-size:10px;white-space:nowrap">${b}</div></div>`).join('')}</div>`;
  } else {
    const td=togetherDays(p);
    body=`<div style="font-size:10px;font-weight:700;color:#8F3F22;letter-spacing:.12em">TOGETHER</div><div class="serif" style="font-size:21px;font-weight:700">${td!=null?t('together',td):t('cardTogether')}</div><div style="flex:1;border-radius:14px;overflow:hidden;position:relative">${img(pick(2),'',600)}${td!=null?`<span style="position:absolute;right:8px;top:8px;min-width:62px;height:62px;padding:0 8px;border-radius:31px;background:#B4532E;color:#FFFBF5;font:900 14px 'Noto Sans KR',sans-serif;display:flex;align-items:center;justify-content:center;transform:rotate(10deg)">D+${td}</span>`:''}</div><div class="serif" style="font-size:13px">${t('cardThanks',nm)}</div>`;
  }
  return `<div class="box"><h3>${t('cardTitle')}</h3><div class="center" style="gap:12px">
    <div class="sc" style="background:${BG[ct]}">${body}<div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;font-size:10px;font-weight:700"><span>${nm}</span>${WORDMARK(11)}</div></div>
    <div class="ctabs">${t('cardT').map((x,i)=>`<button class="chip ${ct===i?'on':''}" onclick="S.cardT=${i};render()">${x}</button>`).join('')}</div>
    <button class="btn pri" style="width:100%" onclick="shareLink()">${t('shareLinkBtn')}</button>
    <button class="btn sec" style="width:100%" onclick="saveCard(${jsArg(k)})">${t('saveStory')}</button></div></div>`;
}

/* ---------- 카메라 (갤러리 업로드 없이 촬영만) ---------- */
let stream = null, shot = null, camPet = null, camTags = [];
function openCam(){
  shot = null; camPet = PETS[S.pet] ? S.pet : Object.keys(PETS)[0]; camTags = [];
  layer(`<div class="cam" role="dialog" aria-label="${t('shoot')}">
    <div class="bar"><button class="ic" aria-label="${t('close')}" onclick="closeCam()" style="background:#2B211B;flex:none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFBF5" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
      <div style="display:flex;background:#2B211B;border-radius:20px;padding:3px;max-width:240px;overflow-x:auto;scrollbar-width:none">${Object.keys(PETS).map(k=>`<button id="cp-${k}" onclick="pickCamPet(${jsArg(k)})" style="flex:none;height:36px;padding:0 12px;border-radius:18px;border:0;font-size:13px;font-weight:700;white-space:nowrap;${k===camPet?'background:#FFFBF5;color:#3B2A20':'background:none;color:#FFFBF5'}">${esc(pName(PETS[k]))}</button>`).join('')}</div>
      <div class="live" style="flex:none"><i></i>${t('camLive')}</div></div>
    <div class="vf" id="vf"><div class="msg">${t('camStarting')}</div></div>
    <div class="camfoot"><button class="shutter" id="shutter" aria-label="${t('capture')}" onclick="takeShot()" disabled></button><small>${t('camNoGallery')}</small></div>
  </div>`);
  startStream();
}
async function startStream(){
  try{
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('no-cam');
    stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}, width:{ideal:1440}, height:{ideal:1800}}, audio:false});
    const vf = document.getElementById('vf'); if(!vf){ stopStream(); return; }
    vf.innerHTML = '<video id="vid" autoplay playsinline muted></video>';
    const v = document.getElementById('vid'); v.srcObject = stream; await v.play().catch(()=>{});
    document.getElementById('shutter').disabled = false;
  }catch(e){
    const vf = document.getElementById('vf'); if(!vf) return;
    vf.innerHTML = `<div class="msg"><b style="font-size:16px;color:#FFFBF5">${t('camNo')}</b>${t('camNoDesc')}<button class="btn pri" style="margin-top:6px" onclick="demoShot()">${t('camDemo')}</button></div>`;
  }
}
function pickCamPet(k){ camPet=k; Object.keys(PETS).forEach(p=>{ const b=document.getElementById('cp-'+p); if(b){ b.style.background = p===k?'#FFFBF5':'none'; b.style.color = p===k?'#3B2A20':'#FFFBF5'; } }); }
function stopStream(){ if(stream){ stream.getTracks().forEach(x=>x.stop()); stream=null; } }
function closeCam(){ stopStream(); closeLayer(); }
function takeShot(){
  const v = document.getElementById('vid'); if(!v || !v.videoWidth) return;
  const W = 900, ratio = 5/4, vw=v.videoWidth, vh=v.videoHeight; let sw=vw, sh=vw*ratio; if(sh>vh){ sh=vh; sw=vh/ratio; }
  const c=document.createElement('canvas'); c.width=W; c.height=Math.round(W*ratio);
  c.getContext('2d').drawImage(v,(vw-sw)/2,(vh-sh)/2,sw,sh,0,0,c.width,c.height);
  shot = c.toDataURL('image/jpeg',0.82); stopStream(); review(false);
}
function demoShot(){ const p=PETS[camPet]; shot = (p.pics&&p.pics.length) ? p.pics[p.pics.length-1] : (p.type==='cat'?'n3':'k5'); stopStream(); review(true); }
function drawTags(){
  const box = document.getElementById('tagbox'); if(!box) return;
  const all = PRESET_TAGS[LANG].concat(camTags.filter(x=>!PRESET_TAGS[LANG].includes(x)));
  box.innerHTML = all.map(x=>`<button type="button" class="tg ${camTags.includes(x)?'on':''}" onclick="toggleTag(${jsArg(x)})">#${esc(x)}</button>`).join('');
  const c = document.getElementById('tagCnt'); if(c) c.textContent = `${camTags.length}/3`;
}
function toggleTag(x){
  const i = camTags.indexOf(x);
  if(i>=0) camTags.splice(i,1); else { if(camTags.length>=3){ toast(t('tagMax')); return; } camTags.push(x); }
  drawTags();
}
function addCustomTag(){
  const el = document.getElementById('tagIn'); const v = cleanTag(el && el.value); if(!v) return;
  if(!camTags.includes(v)){ if(camTags.length>=3){ toast(t('tagMax')); return; } camTags.push(v); }
  el.value=''; document.getElementById('tagInCnt').textContent=`0/${LIM('tag')}`; drawTags();
}
function review(isDemo){
  const tm = new Date().toLocaleTimeString(LANG==='ko'?'ko-KR':'en-US',{hour:'numeric',minute:'2-digit'}); const nm = esc(pName(PETS[camPet]));
  layer(`<div class="review" role="dialog" aria-label="${t('oneShot')}">
    <div style="display:flex;align-items:center;justify-content:space-between"><button class="ic" aria-label="${t('retake')}" onclick="openCam()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3B2A20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><b class="serif" style="font-size:18px">${t('oneShot')}</b><span style="width:44px"></span></div>
    <div class="polar"><div class="img zin" onclick="zoom(shot)">${img(shot,'',800)}<span class="stampdate">${dateStamp()}</span></div><div class="serif" style="padding:10px 4px 0;font-size:15px">${nm} · ${t('md',TODAY.m,TODAY.d)} ${tm}</div></div>
    <div class="checks">${t('checks').map((l,i)=>`<div class="chk"><span class="dot" id="ck${i}">·</span>${l}</div>`).join('')}</div>
    <span class="sub" style="font-size:11px">${t('checkNote')}${isDemo?t('demoNote'):''}</span>
    <label for="memo" style="font-size:13px;font-weight:700">${t('memo')} <span style="font-weight:400;color:#7A6352">${t('optional',LIM('memo'))}</span></label>
    <input id="memo" class="inp" maxlength="${LIM('memo')}" placeholder="${esc(t('memoPh',pName(PETS[camPet])))}" oninput="document.getElementById('mCnt').textContent=this.value.length+'/${LIM('memo')}'">
    <div class="cnt" id="mCnt">0/${LIM('memo')}</div>
    <div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-size:13px;font-weight:700">${t('tagsLabel')} <span style="font-weight:400;color:#7A6352">${t('tagsHint',LIM('tag'))}</span></span><span class="cnt" id="tagCnt">0/3</span></div>
    <div id="tagbox" class="tagwrap"></div>
    <div style="display:flex;gap:8px"><div style="flex:1;position:relative"><span style="position:absolute;left:14px;top:13px;color:#7A6352;font-size:15px">#</span><input id="tagIn" class="inp" style="padding-left:28px" maxlength="${LIM('tag')}" placeholder="${esc(t('tagPh'))}" oninput="this.value=cleanTag(this.value);document.getElementById('tagInCnt').textContent=this.value.length+'/${LIM('tag')}'" onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomTag()}"></div><button class="btn sec" style="height:48px;flex:none" onclick="addCustomTag()">${t('tagAdd')}</button></div>
    <div class="cnt" id="tagInCnt">0/${LIM('tag')}</div>
    <button class="btn pri" id="postBtn" style="margin-top:8px;position:sticky;bottom:0;box-shadow:0 -10px 14px #F7F1E8" disabled onclick="postShot(${jsArg(tm)})">${t('record')}</button>
  </div>`);
  drawTags();
  [0,1,2,3,4].forEach(i=>setTimeout(()=>{ const d=document.getElementById('ck'+i); if(d){ d.classList.add('ok'); d.textContent='✓'; } if(i===4){ const b=document.getElementById('postBtn'); if(b) b.disabled=false; } }, 350+i*320));
}
function postShot(tm){
  const memo = ((document.getElementById('memo')||{}).value || '').trim().slice(0,LIM('memo'));
  mine.push({pet:camPet, y:TODAY.y, m:TODAY.m, d:TODAY.d, src:shot, memo, tags:camTags.slice(), time:tm, ts:Date.now()});
  saveMine(); closeLayer(); S.pet=camPet; S.y=TODAY.y; S.m=TODAY.m; go('cal'); toast(t('recorded'));
}

/* ---------- 공통 ---------- */
function layer(html){ document.getElementById('layer').innerHTML = html; }
function closeLayer(){ layer(''); }
function go(x){ if(x!=='me' && S.editing){ cancelEdit(); } S.tab=x; render(); document.getElementById('view').scrollTop=0; }
let tt=null; function toast(m){ const el=document.getElementById('toast'); el.textContent=m; el.classList.add('show'); clearTimeout(tt); tt=setTimeout(()=>el.classList.remove('show'),1800); }
async function shareLink(){
  const url = location.origin + location.pathname.replace(/logos\.html$/,'');
  try{ if(navigator.share){ await navigator.share({title:t('shareTitle'), text:t('shareText'), url}); return; } }catch(e){ return; }
  try{ await navigator.clipboard.writeText(url); toast(t('copied')); }catch(e){ toast(url); }
}
function setLang(l){ LANG=l; try{ localStorage.setItem('petograph_lang', l); }catch(e){} try{ const u=new URL(location.href); if(u.searchParams.has('lang')){ u.searchParams.delete('lang'); history.replaceState(null,'',u); } }catch(e){} 
/* =========================================================
   품종 목록 (한국어 · English) — 자동완성용
   ========================================================= */
const DOG_BREEDS = `말티즈|Maltese;푸들|Poodle;토이 푸들|Toy Poodle;미니어처 푸들|Miniature Poodle;스탠다드 푸들|Standard Poodle;포메라니안|Pomeranian;치와와|Chihuahua;시츄|Shih Tzu;비숑 프리제|Bichon Frise;요크셔 테리어|Yorkshire Terrier;닥스훈트|Dachshund;미니어처 닥스훈트|Miniature Dachshund;웰시 코기|Pembroke Welsh Corgi;카디건 웰시 코기|Cardigan Welsh Corgi;진돗개|Jindo;풍산개|Pungsan;삽살개|Sapsali;동경이|Donggyeongi;제주개|Jeju Dog;시바견|Shiba Inu;아키타|Akita;아메리칸 아키타|American Akita;기슈견|Kishu Ken;홋카이도견|Hokkaido;카이견|Kai Ken;시코쿠견|Shikoku;재패니즈 스피츠|Japanese Spitz;재패니즈 친|Japanese Chin;도사견|Tosa;골든 리트리버|Golden Retriever;래브라도 리트리버|Labrador Retriever;플랫코티드 리트리버|Flat-Coated Retriever;체서피크 베이 리트리버|Chesapeake Bay Retriever;컬리코티드 리트리버|Curly-Coated Retriever;노바스코샤 덕 톨링 리트리버|Nova Scotia Duck Tolling Retriever;프렌치 불도그|French Bulldog;잉글리시 불도그|English Bulldog;아메리칸 불도그|American Bulldog;퍼그|Pug;비글|Beagle;보더 콜리|Border Collie;러프 콜리|Rough Collie;스무스 콜리|Smooth Collie;비어디드 콜리|Bearded Collie;셰틀랜드 쉽독|Shetland Sheepdog;올드 잉글리시 쉽독|Old English Sheepdog;오스트레일리안 셰퍼드|Australian Shepherd;미니어처 아메리칸 셰퍼드|Miniature American Shepherd;오스트레일리안 캐틀 독|Australian Cattle Dog;오스트레일리안 켈피|Australian Kelpie;저먼 셰퍼드|German Shepherd;벨지안 말리노이즈|Belgian Malinois;벨지안 셰퍼드|Belgian Shepherd;더치 셰퍼드|Dutch Shepherd;화이트 스위스 셰퍼드|White Swiss Shepherd;브리아드|Briard;풀리|Puli;코몬도르|Komondor;쿠바츠|Kuvasz;무디|Mudi;사모예드|Samoyed;시베리안 허스키|Siberian Husky;알래스칸 말라뮤트|Alaskan Malamute;알래스칸 클리 카이|Alaskan Klee Kai;아메리칸 에스키모 독|American Eskimo Dog;저먼 스피츠|German Spitz;키스혼드|Keeshond;핀란드 스피츠|Finnish Spitz;노르웨이 엘크하운드|Norwegian Elkhound;스키퍼키|Schipperke;도베르만|Dobermann;로트와일러|Rottweiler;복서|Boxer;그레이트 데인|Great Dane;버니즈 마운틴 독|Bernese Mountain Dog;그레이터 스위스 마운틴 독|Greater Swiss Mountain Dog;세인트 버나드|Saint Bernard;뉴펀들랜드|Newfoundland;그레이트 피레니즈|Great Pyrenees;레온베르거|Leonberger;호바와트|Hovawart;마스티프|Mastiff;불마스티프|Bullmastiff;나폴리탄 마스티프|Neapolitan Mastiff;티베탄 마스티프|Tibetan Mastiff;케인 코르소|Cane Corso;도그 드 보르도|Dogue de Bordeaux;도고 아르헨티노|Dogo Argentino;아나톨리안 셰퍼드|Anatolian Shepherd;캉갈|Kangal;미니어처 슈나우저|Miniature Schnauzer;스탠다드 슈나우저|Standard Schnauzer;자이언트 슈나우저|Giant Schnauzer;미니어처 핀셔|Miniature Pinscher;저먼 핀셔|German Pinscher;아펜핀셔|Affenpinscher;브뤼셀 그리펀|Brussels Griffon;잭 러셀 테리어|Jack Russell Terrier;파슨 러셀 테리어|Parson Russell Terrier;웨스트 하이랜드 화이트 테리어|West Highland White Terrier;스코티시 테리어|Scottish Terrier;케언 테리어|Cairn Terrier;에어데일 테리어|Airedale Terrier;와이어 폭스 테리어|Wire Fox Terrier;스무스 폭스 테리어|Smooth Fox Terrier;토이 폭스 테리어|Toy Fox Terrier;베들링턴 테리어|Bedlington Terrier;보더 테리어|Border Terrier;노퍽 테리어|Norfolk Terrier;노리치 테리어|Norwich Terrier;실키 테리어|Silky Terrier;오스트레일리안 테리어|Australian Terrier;맨체스터 테리어|Manchester Terrier;래트 테리어|Rat Terrier;웰시 테리어|Welsh Terrier;레이크랜드 테리어|Lakeland Terrier;아이리시 테리어|Irish Terrier;소프트 코티드 휘튼 테리어|Soft Coated Wheaten Terrier;케리 블루 테리어|Kerry Blue Terrier;댄디 딘몬트 테리어|Dandie Dinmont Terrier;실리햄 테리어|Sealyham Terrier;스카이 테리어|Skye Terrier;불 테리어|Bull Terrier;미니어처 불 테리어|Miniature Bull Terrier;스태퍼드셔 불 테리어|Staffordshire Bull Terrier;아메리칸 스태퍼드셔 테리어|American Staffordshire Terrier;아메리칸 핏불 테리어|American Pit Bull Terrier;아메리칸 불리|American Bully;보스턴 테리어|Boston Terrier;티베탄 테리어|Tibetan Terrier;티베탄 스패니얼|Tibetan Spaniel;라사 압소|Lhasa Apso;페키니즈|Pekingese;파피용|Papillon;팔렌|Phalène;캐벌리어 킹 찰스 스패니얼|Cavalier King Charles Spaniel;킹 찰스 스패니얼|King Charles Spaniel;아메리칸 코커 스패니얼|American Cocker Spaniel;잉글리시 코커 스패니얼|English Cocker Spaniel;잉글리시 스프링어 스패니얼|English Springer Spaniel;웰시 스프링어 스패니얼|Welsh Springer Spaniel;브리타니|Brittany;클럼버 스패니얼|Clumber Spaniel;필드 스패니얼|Field Spaniel;서식스 스패니얼|Sussex Spaniel;보이킨 스패니얼|Boykin Spaniel;아이리시 워터 스패니얼|Irish Water Spaniel;포르투갈 워터 독|Portuguese Water Dog;스패니시 워터 독|Spanish Water Dog;라고토 로마뇰로|Lagotto Romagnolo;볼로네즈|Bolognese;코통 드 튤레아|Coton de Tuléar;하바니즈|Havanese;로첸|Löwchen;차이니즈 크레스티드|Chinese Crested;숄로이츠퀸틀리|Xoloitzcuintli;페루비안 헤어리스 독|Peruvian Hairless Dog;아메리칸 헤어리스 테리어|American Hairless Terrier;이탈리안 그레이하운드|Italian Greyhound;그레이하운드|Greyhound;휘핏|Whippet;살루키|Saluki;아프간 하운드|Afghan Hound;보르조이|Borzoi;아이리시 울프하운드|Irish Wolfhound;스코티시 디어하운드|Scottish Deerhound;슬루기|Sloughi;아자와크|Azawakh;바센지|Basenji;파라오 하운드|Pharaoh Hound;이비전 하운드|Ibizan Hound;로디지안 리지백|Rhodesian Ridgeback;바셋 하운드|Basset Hound;블러드하운드|Bloodhound;비글 해리어|Beagle-Harrier;해리어|Harrier;잉글리시 폭스하운드|English Foxhound;아메리칸 폭스하운드|American Foxhound;블랙 앤 탄 쿤하운드|Black and Tan Coonhound;플롯 하운드|Plott Hound;프티 바세 그리퐁 방댕|Petit Basset Griffon Vendéen;달마시안|Dalmatian;차우차우|Chow Chow;샤페이|Shar Pei;포인터|Pointer;저먼 쇼트헤어드 포인터|German Shorthaired Pointer;저먼 와이어헤어드 포인터|German Wirehaired Pointer;바이마라너|Weimaraner;비즐라|Vizsla;아이리시 세터|Irish Setter;잉글리시 세터|English Setter;고든 세터|Gordon Setter;스피노네 이탈리아노|Spinone Italiano;뮌스터랜더|Münsterländer;말티푸|Maltipoo;푸숑|Poochon;코카푸|Cockapoo;골든두들|Goldendoodle;래브라두들|Labradoodle;버니두들|Bernedoodle;시츄푸|Shih-poo;요키푸|Yorkipoo;폼피츠|Pom-Spitz mix;폼스키|Pomsky;치와푸|Chipoo;캐버푸|Cavapoo;슈나우푸|Schnoodle;믹스견|Mixed breed dog;기타|Other`;
const CAT_BREEDS = `코리안숏헤어|Korean Shorthair;코리안숏헤어 치즈태비|Korean Shorthair (orange tabby);코리안숏헤어 고등어태비|Korean Shorthair (mackerel tabby);코리안숏헤어 삼색이|Korean Shorthair (calico);코리안숏헤어 턱시도|Korean Shorthair (tuxedo);코리안숏헤어 젖소|Korean Shorthair (black and white);코리안숏헤어 올블랙|Korean Shorthair (black);코리안숏헤어 올화이트|Korean Shorthair (white);코리안숏헤어 카오스|Korean Shorthair (tortoiseshell);페르시안|Persian;친칠라 페르시안|Chinchilla Persian;히말라얀|Himalayan;엑조틱 숏헤어|Exotic Shorthair;러시안 블루|Russian Blue;브리티시 숏헤어|British Shorthair;브리티시 롱헤어|British Longhair;스코티시 폴드|Scottish Fold;스코티시 스트레이트|Scottish Straight;하이랜드 폴드|Highland Fold;먼치킨|Munchkin;먼치킨 롱헤어|Munchkin Longhair;랙돌|Ragdoll;라가머핀|Ragamuffin;메인쿤|Maine Coon;노르웨이숲|Norwegian Forest Cat;시베리안|Siberian;네바 마스커레이드|Neva Masquerade;샴|Siamese;발리니즈|Balinese;오리엔탈 숏헤어|Oriental Shorthair;오리엔탈 롱헤어|Oriental Longhair;아비시니안|Abyssinian;소말리|Somali;벵갈|Bengal;사바나|Savannah;토이거|Toyger;이집션 마우|Egyptian Mau;오시캣|Ocicat;세렝게티|Serengeti;스핑크스|Sphynx;돈스코이|Donskoy;피터볼드|Peterbald;밤비노|Bambino;데본 렉스|Devon Rex;코니시 렉스|Cornish Rex;셀커크 렉스|Selkirk Rex;라펌|LaPerm;저먼 렉스|German Rex;아메리칸 숏헤어|American Shorthair;아메리칸 와이어헤어|American Wirehair;아메리칸 컬|American Curl;아메리칸 밥테일|American Bobtail;재패니즈 밥테일|Japanese Bobtail;쿠릴리안 밥테일|Kurilian Bobtail;픽시밥|Pixie-bob;맹크스|Manx;킴릭|Cymric;버만|Birman;버미즈|Burmese;버밀라|Burmilla;봄베이|Bombay;통키니즈|Tonkinese;싱가퓨라|Singapura;코랏|Korat;샤르트뢰|Chartreux;네벨룽|Nebelung;하바나 브라운|Havana Brown;터키시 앙고라|Turkish Angora;터키시 반|Turkish Van;아라비안 마우|Arabian Mau;소코케|Sokoke;스노우슈|Snowshoe;유러피안 숏헤어|European Shorthair;미뉴엣|Minuet;라이코이|Lykoi;셀커크|Selkirk;믹스묘|Mixed breed cat;기타|Other`;
const BREEDS = { dog: DOG_BREEDS.split(';').map(x=>x.split('|')), cat: CAT_BREEDS.split(';').map(x=>x.split('|')) };

/* 초성 검색: "ㅁㅌㅍ" → 말티푸 */
const CHO = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
function chosung(s){ return [...s].map(c=>{ const k=c.charCodeAt(0)-0xAC00; return (k>=0&&k<11172) ? CHO[Math.floor(k/588)] : c; }).join(''); }
const norm = s => String(s||'').toLowerCase().replace(/[\s\-·()']/g,'');
function breedMatches(type, q){
  const list = BREEDS[type==='cat'?'cat':'dog']; const nq = norm(q); if(!nq) return [];
  const isCho = /^[ㄱ-ㅎ]+$/.test(nq);
  const scored = [];
  list.forEach(([ko,en])=>{
    const a=norm(ko), b=norm(en), c=chosung(a);
    let s = -1;
    if(isCho){ if(c.startsWith(nq)) s=3; else if(c.includes(nq)) s=1; }
    else if(a.startsWith(nq)||b.startsWith(nq)) s=3; else if(a.includes(nq)||b.includes(nq)) s=2;
    if(s>=0) scored.push([s,ko,en]);
  });
  return scored.sort((x,y)=>y[0]-x[0]).slice(0,8);
}
function breedInput(el){
  const box = document.getElementById('bsug'); if(!box) return;
  const type = segVal('f-type') || 'dog';
  const m = breedMatches(type, el.value);
  if(!m.length){ box.innerHTML=''; box.style.display='none'; return; }
  box.innerHTML = m.map(([,ko,en])=>{ const main = LANG==='ko'?ko:en, sub = LANG==='ko'?en:ko;
    return `<button type="button" onmousedown="event.preventDefault()" onclick="pickBreed(${jsArg(main)})"><b>${esc(main)}</b><small>${esc(sub)}</small></button>`; }).join('');
  box.style.display='block';
}
function pickBreed(v){ const el=document.getElementById('f-breed'); el.value=v.slice(0,LIM('breed')); document.getElementById('c-breed').textContent=el.value.length+'/'+LIM('breed'); const box=document.getElementById('bsug'); box.innerHTML=''; box.style.display='none'; }
function hideBreeds(){ setTimeout(()=>{ const box=document.getElementById('bsug'); if(box){ box.style.display='none'; } },150); }

/* =========================================================
   사진 확대 보기 — 두 손가락 확대, 두 번 탭, 드래그, 휠
   ========================================================= */
let ZV = null;
function zoom(src){
  const url = src.startsWith('data:') ? src : PH(IMG[src]||src, 1600);
  const el = document.createElement('div'); el.className='zv'; el.setAttribute('role','dialog'); el.setAttribute('aria-label', LANG==='ko'?'사진 크게 보기':'Photo viewer');
  el.innerHTML = `<img src="${url}" alt="" draggable="false"><div class="zbar"><button type="button" aria-label="${LANG==='ko'?'축소':'Zoom out'}" data-z="-1">−</button><button type="button" aria-label="${LANG==='ko'?'원래 크기':'Reset'}" data-z="0">1:1</button><button type="button" aria-label="${LANG==='ko'?'확대':'Zoom in'}" data-z="1">+</button></div><button type="button" class="zclose" aria-label="${t('close')}">✕</button><p class="zhint">${LANG==='ko'?'두 손가락으로 벌리거나 두 번 탭해서 확대':'Pinch or double-tap to zoom'}</p>`;
  document.getElementById('phone').appendChild(el);
  const im = el.querySelector('img');
  ZV = {el, im, s:1, x:0, y:0, pts:new Map(), start:null, lastTap:0};
  const apply = ()=>{ const z=ZV; const r=el.getBoundingClientRect(); const maxX=(z.s-1)*r.width/2, maxY=(z.s-1)*r.height/2; z.x=Math.max(-maxX,Math.min(maxX,z.x)); z.y=Math.max(-maxY,Math.min(maxY,z.y)); im.style.transform=`translate(${z.x}px,${z.y}px) scale(${z.s})`; };
  const setS = (s)=>{ ZV.s=Math.max(1,Math.min(5,s)); if(ZV.s===1){ZV.x=0;ZV.y=0;} apply(); };
  ZV.apply=apply; ZV.setS=setS;
  el.querySelector('.zclose').onclick = closeZoom;
  el.querySelectorAll('[data-z]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const d=+b.dataset.z; im.style.transition='transform .2s'; setS(d===0?1:ZV.s*(d>0?1.6:1/1.6)); setTimeout(()=>im.style.transition='',220); });
  el.addEventListener('pointerdown', e=>{
    if(e.target.closest('button')) return;
    el.setPointerCapture(e.pointerId); ZV.pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ZV.pts.size===2){ const [a,b]=[...ZV.pts.values()]; ZV.start={d:Math.hypot(a.x-b.x,a.y-b.y), s:ZV.s}; }
    else if(ZV.pts.size===1){
      const now=Date.now();
      if(now-ZV.lastTap<300){ im.style.transition='transform .2s'; setS(ZV.s>1?1:2.5); setTimeout(()=>im.style.transition='',220); ZV.lastTap=0; }
      else ZV.lastTap=now;
      ZV.pan={x:e.clientX,y:e.clientY,ox:ZV.x,oy:ZV.y};
    }
  });
  el.addEventListener('pointermove', e=>{
    if(!ZV.pts.has(e.pointerId)) return; ZV.pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ZV.pts.size===2 && ZV.start){ const [a,b]=[...ZV.pts.values()]; setS(ZV.start.s*Math.hypot(a.x-b.x,a.y-b.y)/ZV.start.d); }
    else if(ZV.pts.size===1 && ZV.pan && ZV.s>1){ ZV.x=ZV.pan.ox+(e.clientX-ZV.pan.x); ZV.y=ZV.pan.oy+(e.clientY-ZV.pan.y); apply(); }
  });
  const up = e=>{ ZV.pts.delete(e.pointerId); if(ZV.pts.size<2) ZV.start=null; if(ZV.pts.size===1){ const p=[...ZV.pts.values()][0]; ZV.pan={x:p.x,y:p.y,ox:ZV.x,oy:ZV.y}; } };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', e=>{ e.preventDefault(); setS(ZV.s*(e.deltaY<0?1.12:1/1.12)); }, {passive:false});
  document.addEventListener('keydown', zoomKey);
}
function zoomKey(e){ if(e.key==='Escape') closeZoom(); }
function closeZoom(){ if(ZV){ ZV.el.remove(); ZV=null; } document.removeEventListener('keydown', zoomKey); }

/* 시작은 features.js 끝에서 */ }
function applyStatic(){
  document.documentElement.lang = LANG; document.title = t('pageTitle');
  const cap=document.getElementById('cap'); if(cap) cap.innerHTML = t('cap');
  document.querySelectorAll('.lb').forEach(el=>el.textContent=t(el.dataset.k));
  const set=(id,k)=>{ const el=document.getElementById(id); if(el) el.setAttribute('aria-label',t(k)); };
  set('hb-kkuk','kkukInbox'); set('hb-share','share'); set('nav-shoot','shoot');
}
function render(){
  if(!PETS[S.pet]) S.pet = Object.keys(PETS)[0];
  const V = {feed:vFeed, cal:vCal, swap:vSwap, me:vMe}[S.tab]();
  document.getElementById('view').innerHTML = V;
  document.querySelectorAll('.nv').forEach(b=>b.classList.toggle('on', b.dataset.t===S.tab));
}

/* =========================================================
   품종 목록 (한국어 · English) — 자동완성용
   ========================================================= */
const DOG_BREEDS = `말티즈|Maltese;푸들|Poodle;토이 푸들|Toy Poodle;미니어처 푸들|Miniature Poodle;스탠다드 푸들|Standard Poodle;포메라니안|Pomeranian;치와와|Chihuahua;시츄|Shih Tzu;비숑 프리제|Bichon Frise;요크셔 테리어|Yorkshire Terrier;닥스훈트|Dachshund;미니어처 닥스훈트|Miniature Dachshund;웰시 코기|Pembroke Welsh Corgi;카디건 웰시 코기|Cardigan Welsh Corgi;진돗개|Jindo;풍산개|Pungsan;삽살개|Sapsali;동경이|Donggyeongi;제주개|Jeju Dog;시바견|Shiba Inu;아키타|Akita;아메리칸 아키타|American Akita;기슈견|Kishu Ken;홋카이도견|Hokkaido;카이견|Kai Ken;시코쿠견|Shikoku;재패니즈 스피츠|Japanese Spitz;재패니즈 친|Japanese Chin;도사견|Tosa;골든 리트리버|Golden Retriever;래브라도 리트리버|Labrador Retriever;플랫코티드 리트리버|Flat-Coated Retriever;체서피크 베이 리트리버|Chesapeake Bay Retriever;컬리코티드 리트리버|Curly-Coated Retriever;노바스코샤 덕 톨링 리트리버|Nova Scotia Duck Tolling Retriever;프렌치 불도그|French Bulldog;잉글리시 불도그|English Bulldog;아메리칸 불도그|American Bulldog;퍼그|Pug;비글|Beagle;보더 콜리|Border Collie;러프 콜리|Rough Collie;스무스 콜리|Smooth Collie;비어디드 콜리|Bearded Collie;셰틀랜드 쉽독|Shetland Sheepdog;올드 잉글리시 쉽독|Old English Sheepdog;오스트레일리안 셰퍼드|Australian Shepherd;미니어처 아메리칸 셰퍼드|Miniature American Shepherd;오스트레일리안 캐틀 독|Australian Cattle Dog;오스트레일리안 켈피|Australian Kelpie;저먼 셰퍼드|German Shepherd;벨지안 말리노이즈|Belgian Malinois;벨지안 셰퍼드|Belgian Shepherd;더치 셰퍼드|Dutch Shepherd;화이트 스위스 셰퍼드|White Swiss Shepherd;브리아드|Briard;풀리|Puli;코몬도르|Komondor;쿠바츠|Kuvasz;무디|Mudi;사모예드|Samoyed;시베리안 허스키|Siberian Husky;알래스칸 말라뮤트|Alaskan Malamute;알래스칸 클리 카이|Alaskan Klee Kai;아메리칸 에스키모 독|American Eskimo Dog;저먼 스피츠|German Spitz;키스혼드|Keeshond;핀란드 스피츠|Finnish Spitz;노르웨이 엘크하운드|Norwegian Elkhound;스키퍼키|Schipperke;도베르만|Dobermann;로트와일러|Rottweiler;복서|Boxer;그레이트 데인|Great Dane;버니즈 마운틴 독|Bernese Mountain Dog;그레이터 스위스 마운틴 독|Greater Swiss Mountain Dog;세인트 버나드|Saint Bernard;뉴펀들랜드|Newfoundland;그레이트 피레니즈|Great Pyrenees;레온베르거|Leonberger;호바와트|Hovawart;마스티프|Mastiff;불마스티프|Bullmastiff;나폴리탄 마스티프|Neapolitan Mastiff;티베탄 마스티프|Tibetan Mastiff;케인 코르소|Cane Corso;도그 드 보르도|Dogue de Bordeaux;도고 아르헨티노|Dogo Argentino;아나톨리안 셰퍼드|Anatolian Shepherd;캉갈|Kangal;미니어처 슈나우저|Miniature Schnauzer;스탠다드 슈나우저|Standard Schnauzer;자이언트 슈나우저|Giant Schnauzer;미니어처 핀셔|Miniature Pinscher;저먼 핀셔|German Pinscher;아펜핀셔|Affenpinscher;브뤼셀 그리펀|Brussels Griffon;잭 러셀 테리어|Jack Russell Terrier;파슨 러셀 테리어|Parson Russell Terrier;웨스트 하이랜드 화이트 테리어|West Highland White Terrier;스코티시 테리어|Scottish Terrier;케언 테리어|Cairn Terrier;에어데일 테리어|Airedale Terrier;와이어 폭스 테리어|Wire Fox Terrier;스무스 폭스 테리어|Smooth Fox Terrier;토이 폭스 테리어|Toy Fox Terrier;베들링턴 테리어|Bedlington Terrier;보더 테리어|Border Terrier;노퍽 테리어|Norfolk Terrier;노리치 테리어|Norwich Terrier;실키 테리어|Silky Terrier;오스트레일리안 테리어|Australian Terrier;맨체스터 테리어|Manchester Terrier;래트 테리어|Rat Terrier;웰시 테리어|Welsh Terrier;레이크랜드 테리어|Lakeland Terrier;아이리시 테리어|Irish Terrier;소프트 코티드 휘튼 테리어|Soft Coated Wheaten Terrier;케리 블루 테리어|Kerry Blue Terrier;댄디 딘몬트 테리어|Dandie Dinmont Terrier;실리햄 테리어|Sealyham Terrier;스카이 테리어|Skye Terrier;불 테리어|Bull Terrier;미니어처 불 테리어|Miniature Bull Terrier;스태퍼드셔 불 테리어|Staffordshire Bull Terrier;아메리칸 스태퍼드셔 테리어|American Staffordshire Terrier;아메리칸 핏불 테리어|American Pit Bull Terrier;아메리칸 불리|American Bully;보스턴 테리어|Boston Terrier;티베탄 테리어|Tibetan Terrier;티베탄 스패니얼|Tibetan Spaniel;라사 압소|Lhasa Apso;페키니즈|Pekingese;파피용|Papillon;팔렌|Phalène;캐벌리어 킹 찰스 스패니얼|Cavalier King Charles Spaniel;킹 찰스 스패니얼|King Charles Spaniel;아메리칸 코커 스패니얼|American Cocker Spaniel;잉글리시 코커 스패니얼|English Cocker Spaniel;잉글리시 스프링어 스패니얼|English Springer Spaniel;웰시 스프링어 스패니얼|Welsh Springer Spaniel;브리타니|Brittany;클럼버 스패니얼|Clumber Spaniel;필드 스패니얼|Field Spaniel;서식스 스패니얼|Sussex Spaniel;보이킨 스패니얼|Boykin Spaniel;아이리시 워터 스패니얼|Irish Water Spaniel;포르투갈 워터 독|Portuguese Water Dog;스패니시 워터 독|Spanish Water Dog;라고토 로마뇰로|Lagotto Romagnolo;볼로네즈|Bolognese;코통 드 튤레아|Coton de Tuléar;하바니즈|Havanese;로첸|Löwchen;차이니즈 크레스티드|Chinese Crested;숄로이츠퀸틀리|Xoloitzcuintli;페루비안 헤어리스 독|Peruvian Hairless Dog;아메리칸 헤어리스 테리어|American Hairless Terrier;이탈리안 그레이하운드|Italian Greyhound;그레이하운드|Greyhound;휘핏|Whippet;살루키|Saluki;아프간 하운드|Afghan Hound;보르조이|Borzoi;아이리시 울프하운드|Irish Wolfhound;스코티시 디어하운드|Scottish Deerhound;슬루기|Sloughi;아자와크|Azawakh;바센지|Basenji;파라오 하운드|Pharaoh Hound;이비전 하운드|Ibizan Hound;로디지안 리지백|Rhodesian Ridgeback;바셋 하운드|Basset Hound;블러드하운드|Bloodhound;비글 해리어|Beagle-Harrier;해리어|Harrier;잉글리시 폭스하운드|English Foxhound;아메리칸 폭스하운드|American Foxhound;블랙 앤 탄 쿤하운드|Black and Tan Coonhound;플롯 하운드|Plott Hound;프티 바세 그리퐁 방댕|Petit Basset Griffon Vendéen;달마시안|Dalmatian;차우차우|Chow Chow;샤페이|Shar Pei;포인터|Pointer;저먼 쇼트헤어드 포인터|German Shorthaired Pointer;저먼 와이어헤어드 포인터|German Wirehaired Pointer;바이마라너|Weimaraner;비즐라|Vizsla;아이리시 세터|Irish Setter;잉글리시 세터|English Setter;고든 세터|Gordon Setter;스피노네 이탈리아노|Spinone Italiano;뮌스터랜더|Münsterländer;말티푸|Maltipoo;푸숑|Poochon;코카푸|Cockapoo;골든두들|Goldendoodle;래브라두들|Labradoodle;버니두들|Bernedoodle;시츄푸|Shih-poo;요키푸|Yorkipoo;폼피츠|Pom-Spitz mix;폼스키|Pomsky;치와푸|Chipoo;캐버푸|Cavapoo;슈나우푸|Schnoodle;믹스견|Mixed breed dog;기타|Other`;
const CAT_BREEDS = `코리안숏헤어|Korean Shorthair;코리안숏헤어 치즈태비|Korean Shorthair (orange tabby);코리안숏헤어 고등어태비|Korean Shorthair (mackerel tabby);코리안숏헤어 삼색이|Korean Shorthair (calico);코리안숏헤어 턱시도|Korean Shorthair (tuxedo);코리안숏헤어 젖소|Korean Shorthair (black and white);코리안숏헤어 올블랙|Korean Shorthair (black);코리안숏헤어 올화이트|Korean Shorthair (white);코리안숏헤어 카오스|Korean Shorthair (tortoiseshell);페르시안|Persian;친칠라 페르시안|Chinchilla Persian;히말라얀|Himalayan;엑조틱 숏헤어|Exotic Shorthair;러시안 블루|Russian Blue;브리티시 숏헤어|British Shorthair;브리티시 롱헤어|British Longhair;스코티시 폴드|Scottish Fold;스코티시 스트레이트|Scottish Straight;하이랜드 폴드|Highland Fold;먼치킨|Munchkin;먼치킨 롱헤어|Munchkin Longhair;랙돌|Ragdoll;라가머핀|Ragamuffin;메인쿤|Maine Coon;노르웨이숲|Norwegian Forest Cat;시베리안|Siberian;네바 마스커레이드|Neva Masquerade;샴|Siamese;발리니즈|Balinese;오리엔탈 숏헤어|Oriental Shorthair;오리엔탈 롱헤어|Oriental Longhair;아비시니안|Abyssinian;소말리|Somali;벵갈|Bengal;사바나|Savannah;토이거|Toyger;이집션 마우|Egyptian Mau;오시캣|Ocicat;세렝게티|Serengeti;스핑크스|Sphynx;돈스코이|Donskoy;피터볼드|Peterbald;밤비노|Bambino;데본 렉스|Devon Rex;코니시 렉스|Cornish Rex;셀커크 렉스|Selkirk Rex;라펌|LaPerm;저먼 렉스|German Rex;아메리칸 숏헤어|American Shorthair;아메리칸 와이어헤어|American Wirehair;아메리칸 컬|American Curl;아메리칸 밥테일|American Bobtail;재패니즈 밥테일|Japanese Bobtail;쿠릴리안 밥테일|Kurilian Bobtail;픽시밥|Pixie-bob;맹크스|Manx;킴릭|Cymric;버만|Birman;버미즈|Burmese;버밀라|Burmilla;봄베이|Bombay;통키니즈|Tonkinese;싱가퓨라|Singapura;코랏|Korat;샤르트뢰|Chartreux;네벨룽|Nebelung;하바나 브라운|Havana Brown;터키시 앙고라|Turkish Angora;터키시 반|Turkish Van;아라비안 마우|Arabian Mau;소코케|Sokoke;스노우슈|Snowshoe;유러피안 숏헤어|European Shorthair;미뉴엣|Minuet;라이코이|Lykoi;셀커크|Selkirk;믹스묘|Mixed breed cat;기타|Other`;
const BREEDS = { dog: DOG_BREEDS.split(';').map(x=>x.split('|')), cat: CAT_BREEDS.split(';').map(x=>x.split('|')) };

/* 초성 검색: "ㅁㅌㅍ" → 말티푸 */
const CHO = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
function chosung(s){ return [...s].map(c=>{ const k=c.charCodeAt(0)-0xAC00; return (k>=0&&k<11172) ? CHO[Math.floor(k/588)] : c; }).join(''); }
const norm = s => String(s||'').toLowerCase().replace(/[\s\-·()']/g,'');
function breedMatches(type, q){
  const list = BREEDS[type==='cat'?'cat':'dog']; const nq = norm(q); if(!nq) return [];
  const isCho = /^[ㄱ-ㅎ]+$/.test(nq);
  const scored = [];
  list.forEach(([ko,en])=>{
    const a=norm(ko), b=norm(en), c=chosung(a);
    let s = -1;
    if(isCho){ if(c.startsWith(nq)) s=3; else if(c.includes(nq)) s=1; }
    else if(a.startsWith(nq)||b.startsWith(nq)) s=3; else if(a.includes(nq)||b.includes(nq)) s=2;
    if(s>=0) scored.push([s,ko,en]);
  });
  return scored.sort((x,y)=>y[0]-x[0]).slice(0,8);
}
function breedInput(el){
  const box = document.getElementById('bsug'); if(!box) return;
  const type = segVal('f-type') || 'dog';
  const m = breedMatches(type, el.value);
  if(!m.length){ box.innerHTML=''; box.style.display='none'; return; }
  box.innerHTML = m.map(([,ko,en])=>{ const main = LANG==='ko'?ko:en, sub = LANG==='ko'?en:ko;
    return `<button type="button" onmousedown="event.preventDefault()" onclick="pickBreed(${jsArg(main)})"><b>${esc(main)}</b><small>${esc(sub)}</small></button>`; }).join('');
  box.style.display='block';
}
function pickBreed(v){ const el=document.getElementById('f-breed'); el.value=v.slice(0,LIM('breed')); document.getElementById('c-breed').textContent=el.value.length+'/'+LIM('breed'); const box=document.getElementById('bsug'); box.innerHTML=''; box.style.display='none'; }
function hideBreeds(){ setTimeout(()=>{ const box=document.getElementById('bsug'); if(box){ box.style.display='none'; } },150); }

/* =========================================================
   사진 확대 보기 — 두 손가락 확대, 두 번 탭, 드래그, 휠
   ========================================================= */
let ZV = null;
function zoom(src){
  const url = src.startsWith('data:') ? src : PH(IMG[src]||src, 1600);
  const el = document.createElement('div'); el.className='zv'; el.setAttribute('role','dialog'); el.setAttribute('aria-label', LANG==='ko'?'사진 크게 보기':'Photo viewer');
  el.innerHTML = `<img src="${url}" alt="" draggable="false"><div class="zbar"><button type="button" aria-label="${LANG==='ko'?'축소':'Zoom out'}" data-z="-1">−</button><button type="button" aria-label="${LANG==='ko'?'원래 크기':'Reset'}" data-z="0">1:1</button><button type="button" aria-label="${LANG==='ko'?'확대':'Zoom in'}" data-z="1">+</button></div><button type="button" class="zclose" aria-label="${t('close')}">✕</button><p class="zhint">${LANG==='ko'?'두 손가락으로 벌리거나 두 번 탭해서 확대':'Pinch or double-tap to zoom'}</p>`;
  document.getElementById('phone').appendChild(el);
  const im = el.querySelector('img');
  ZV = {el, im, s:1, x:0, y:0, pts:new Map(), start:null, lastTap:0};
  const apply = ()=>{ const z=ZV; const r=el.getBoundingClientRect(); const maxX=(z.s-1)*r.width/2, maxY=(z.s-1)*r.height/2; z.x=Math.max(-maxX,Math.min(maxX,z.x)); z.y=Math.max(-maxY,Math.min(maxY,z.y)); im.style.transform=`translate(${z.x}px,${z.y}px) scale(${z.s})`; };
  const setS = (s)=>{ ZV.s=Math.max(1,Math.min(5,s)); if(ZV.s===1){ZV.x=0;ZV.y=0;} apply(); };
  ZV.apply=apply; ZV.setS=setS;
  el.querySelector('.zclose').onclick = closeZoom;
  el.querySelectorAll('[data-z]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const d=+b.dataset.z; im.style.transition='transform .2s'; setS(d===0?1:ZV.s*(d>0?1.6:1/1.6)); setTimeout(()=>im.style.transition='',220); });
  el.addEventListener('pointerdown', e=>{
    if(e.target.closest('button')) return;
    el.setPointerCapture(e.pointerId); ZV.pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ZV.pts.size===2){ const [a,b]=[...ZV.pts.values()]; ZV.start={d:Math.hypot(a.x-b.x,a.y-b.y), s:ZV.s}; }
    else if(ZV.pts.size===1){
      const now=Date.now();
      if(now-ZV.lastTap<300){ im.style.transition='transform .2s'; setS(ZV.s>1?1:2.5); setTimeout(()=>im.style.transition='',220); ZV.lastTap=0; }
      else ZV.lastTap=now;
      ZV.pan={x:e.clientX,y:e.clientY,ox:ZV.x,oy:ZV.y};
    }
  });
  el.addEventListener('pointermove', e=>{
    if(!ZV.pts.has(e.pointerId)) return; ZV.pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ZV.pts.size===2 && ZV.start){ const [a,b]=[...ZV.pts.values()]; setS(ZV.start.s*Math.hypot(a.x-b.x,a.y-b.y)/ZV.start.d); }
    else if(ZV.pts.size===1 && ZV.pan && ZV.s>1){ ZV.x=ZV.pan.ox+(e.clientX-ZV.pan.x); ZV.y=ZV.pan.oy+(e.clientY-ZV.pan.y); apply(); }
  });
  const up = e=>{ ZV.pts.delete(e.pointerId); if(ZV.pts.size<2) ZV.start=null; if(ZV.pts.size===1){ const p=[...ZV.pts.values()][0]; ZV.pan={x:p.x,y:p.y,ox:ZV.x,oy:ZV.y}; } };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', e=>{ e.preventDefault(); setS(ZV.s*(e.deltaY<0?1.12:1/1.12)); }, {passive:false});
  document.addEventListener('keydown', zoomKey);
}
function zoomKey(e){ if(e.key==='Escape') closeZoom(); }
function closeZoom(){ if(ZV){ ZV.el.remove(); ZV=null; } document.removeEventListener('keydown', zoomKey); }

/* 시작은 features.js 끝에서 */
