/* =========================================================
   PETOGRAPH 추가 기능
   - 오늘의 사진 미션 / 가족 공유 / 공유 카드 이미지 저장
   - 이번 달 베스트 · 월간 리포트
   - 반려동물 찾기 (실종 신고 + 전단 + 목격 제보 카메라) / 안심 인식표(준비)
   - 사진 자동 검사 (브라우저 AI) + 관리자 승인 대기
   - 로그인(준비) / 연·월·일 선택
   ========================================================= */

Object.assign(D.ko, {
  pendingShort:'검토 중', pending:'관리자 확인 중', byWho:n=>`${n}가 올림`, missionDone:'미션 참여',
  todayMission:'오늘의 사진 미션', bonusMission:'보너스 미션', missionAll:'미션 모아보기', missionShoot:'이 미션으로 찍기', missionDoneToday:'오늘 미션 완료!', missionCount:n=>`지금까지 ${n}개 미션 참여`,
  missionsTitle:'사진 미션', missionsDesc:'매일 바뀌는 미션으로 우리 아이의 새로운 모습을 기록해요', missionJoin:'오늘의 미션으로 참여하기',
  report:'이번 달 리포트', missions:'미션', reportTitle:(n,m)=>`${n}의 ${m+1}월 리포트`, best:'이번 달 베스트', bestChange:'베스트 바꾸기', bestPick:'베스트 사진 고르기',
  rDays:'기록한 날', rPhotos:'올린 사진', rStreak:'최장 연속', rMission:'미션 참여', rTag:'가장 많이 쓴 태그', rTime:'주로 찍은 시간', times:['아침','오후','저녁','밤'],
  vsLast:(d)=> d>0?`지난달보다 ${d}일 더 기록했어요`: d<0?`지난달보다 ${-d}일 적게 기록했어요`:'지난달과 같은 날수만큼 기록했어요', rSave:'리포트 카드 저장', noPhotosMonth:'이번 달에는 아직 사진이 없어요',
  family:'가족 공유', familyDesc:'가족이 찍은 사진도 같은 달력에 모여요', roles:{owner:'관리자',edit:'함께 기록',view:'보기만'}, invitePending:'초대 수락 대기', inviteMake:'초대 링크 보내기', inviteNote:'초대 링크는 24시간 동안 쓸 수 있어요 · 시안에서는 링크만 만들어져요',
  showWho:'누가 올렸는지 사진에 표시', removeMember:'내보내기', removed:'가족에서 내보냈어요', inviteSent:'초대 링크를 만들었어요', inviteText:n=>`${n}의 PETOGRAPH 가족이 되어 주세요`, inviteOpened:'가족 초대 링크로 들어왔어요 (시안에서는 미리보기만 돼요)',
  account:'계정', guest:'지금은 둘러보기 모드예요', guestDesc:'로그인하면 사진과 기록이 서버에 안전하게 저장되고, 다른 기기와 가족에게도 보여요', login:'로그인 · 회원가입',
  loginTitle:'PETOGRAPH 시작하기', loginWith:n=>`${n}로 계속하기`, email:'이메일', loginSoon:'서버를 연결하면 로그인할 수 있어요', loginTerms:'계속하면 이용약관과 개인정보 처리방침에 동의하게 돼요',
  lostBtn:'우리 아이를 잃어버렸어요', lostTitle:'실종 신고', lostRecent:t=>t?`가장 최근 사진 · 오늘 ${t}`:'가장 최근 사진', lostFeat:'특징 (눌러서 고르기)', lostFeats:['갈색 털','흰 털','검은 털','목줄 있음','옷 입음','중성화','겁이 많아요','사람을 좋아해요','이름 부르면 와요','마이크로칩 있음'],
  lostPlace:'마지막으로 본 곳', lostPlacePh:'예: 망원한강공원 2번 출입구 근처', lostWhen:'마지막으로 본 시간', lostWhens:['방금','30분 전','1시간 전','3시간 전','오늘 오전','어제'],
  lostContact:'앱 안 메시지로만 받기', lostContactDesc:'전화번호는 공개되지 않아요', lostScam:'사례금을 먼저 요구하는 연락은 사기일 수 있어요. 사례금은 아이를 만난 뒤에 주세요.',
  lostSend:n=>`근처 ${n.toLocaleString()}명에게 실종 알림 보내기`, lostSendSub:'반경 3km · 전단이 자동으로 만들어져요', lostNeedPlace:'마지막으로 본 곳을 적어 주세요', lostSent:'실종 알림을 보냈어요',
  poster:'전단 미리보기', posterHead:type=>type==='cat'?'고양이를 찾습니다':'강아지를 찾습니다', posterSub:type=>type==='cat'?'LOST CAT':'LOST DOG', posterLost:p=>`${p} 근처에서 잃어버렸어요`, posterFoot:'PETOGRAPH 앱 \'찾아요\'에서 제보해 주세요 · 연락처 공개 없이 전달돼요',
  saveImg:'이미지 저장', shareImg:'이미지 공유', imgReady:'이미지가 만들어졌어요', longPress:'휴대폰에서는 이미지를 길게 눌러 저장할 수도 있어요', imgFail:'이미지를 만들지 못했어요. 잠시 뒤 다시 해 주세요',
  lostBanner:(n,t)=>`${n}를 찾고 있어요 · ${t}`, lostNear:(n,km)=>`근처 ${km}km에서 ${n}를 찾고 있어요`, lostSince:m=>m<60?`${m}분째`:`${Math.floor(m/60)}시간째`,
  lostDetail:'찾고 있어요', sightings:'목격 제보', noSightings:'아직 제보가 없어요. 알림을 받은 이웃들이 제보하면 여기에 모여요', iSaw:'나도 봤어요', found:'찾았어요', foundMsg:'다행이에요! 실종 알림을 내렸어요', posterAgain:'전단 다시 보기', exampleTag:'예시',
  sightTitle:'목격 제보', sightHint:n=>`근처 실종: ${n} · 이 아이와 닮았는지 확인해요`, sightNoGallery:'갤러리 사진은 제보할 수 없어요', sightKinds:['지금 여기 있어요','지나갔어요','데리고 있어요'],
  sightPlace:'본 곳 (동네까지만 보여요)', sightPlacePh:'예: 망원시장 북쪽 입구', sightNote:'한 줄 설명 (선택)', sightSend:'제보 보내기', sightSent:'제보를 보냈어요. 보호자에게 바로 전달돼요', sightPhoto:'사진 있음',
  tag:'안심 인식표', tagSoon:'출시 준비 중', tagDesc:'목걸이에 다는 QR 인식표예요. 발견한 사람이 앱 없이 QR만 찍어도 번호 노출 없이 보호자에게 알릴 수 있어요.', tagNotify:'출시 알림 받기', tagNotified:'출시되면 알려 드릴게요', tagLostMode:'잃어버림 모드', tagLostModeDesc:'켜면 QR 페이지가 \'찾고 있어요\'로 바뀌어요', tagShow:'발견한 사람에게 보여줄 정보', tagExample:'QR은 예시예요',
  ckTitle:'사진 자동 검사', ckTime:'촬영 후 5분 안에 올리기', ckPet:'강아지·고양이 인식', ckSafe:'부적절한 사진 검사', ckDup:'중복 사진 검사', ckServer:'서버 최종 확인 (서버 연결 후)',
  ckLoading:'AI 검사를 준비하는 중… (처음 한 번은 조금 걸려요)', ckRunning:'검사 중…', left:(m,s)=>`${m}분 ${String(s).padStart(2,'0')}초 남음`, expired:'5분이 지나서 다시 찍어야 해요',
  vPass:'통과! 바로 달력에 올라가요', vReview:'관리자가 확인한 뒤 올라가요', vBlock:'이 사진은 올릴 수 없어요', vAiFail:'AI 검사를 불러오지 못해서 관리자가 확인할게요',
  rsNoPet:'강아지나 고양이가 잘 보이지 않아요', rsMaybePet:'반려동물인지 확실하지 않아요', rsNsfw:'부적절한 사진으로 보여요', rsNsfwMaybe:'부적절한 사진일 수 있어요', rsDup:'이전에 올린 사진과 거의 같아요', rsTime:'촬영한 지 5분이 지났어요',
  askReview:'반려동물이 맞아요, 확인 요청하기', retakeBtn:'다시 찍기', recordPending:'확인 요청을 보냈어요. 확인되면 달력에 보여요', adminLink:'관리자 화면 보기 (시안)',
  dateY:'년', dateM:'월', dateD:'일', datePh:'선택'
});
Object.assign(D.en, {
  pendingShort:'In review', pending:'Waiting for admin review', byWho:n=>`Posted by ${n}`, missionDone:'Mission',
  todayMission:"Today's photo mission", bonusMission:'Bonus mission', missionAll:'All missions', missionShoot:'Shoot this mission', missionDoneToday:'Mission done today!', missionCount:n=>`${n} missions completed so far`,
  missionsTitle:'Photo missions', missionsDesc:'Daily missions help you capture new sides of your pet', missionJoin:"Join today's mission",
  report:'Monthly report', missions:'Missions', reportTitle:(n,m)=>`${n}'s ${MONTH_EN[m]} report`, best:'Best of the month', bestChange:'Change best', bestPick:'Pick the best photo',
  rDays:'Days logged', rPhotos:'Photos', rStreak:'Longest streak', rMission:'Missions', rTag:'Top tag', rTime:'Usual time', times:['Morning','Afternoon','Evening','Night'],
  vsLast:d=> d>0?`${d} more days than last month`: d<0?`${-d} fewer days than last month`:'Same number of days as last month', rSave:'Save report card', noPhotosMonth:'No photos this month yet',
  family:'Family sharing', familyDesc:'Photos from your family gather in the same calendar', roles:{owner:'Admin',edit:'Can post',view:'View only'}, invitePending:'Invite pending', inviteMake:'Send invite link', inviteNote:'Invite links work for 24 hours · In this prototype only the link is created',
  showWho:'Show who posted each photo', removeMember:'Remove', removed:'Removed from family', inviteSent:'Invite link created', inviteText:n=>`Join ${n}'s family on PETOGRAPH`, inviteOpened:'Opened from a family invite link (preview only in this prototype)',
  account:'Account', guest:"You're browsing as a guest", guestDesc:'Sign in to keep your photos safe on the server and share them with family and other devices', login:'Sign in · Sign up',
  loginTitle:'Get started with PETOGRAPH', loginWith:n=>`Continue with ${n}`, email:'Email', loginSoon:'Sign-in will work once the server is connected', loginTerms:'By continuing you agree to the Terms and Privacy Policy',
  lostBtn:'My pet is lost', lostTitle:'Report lost pet', lostRecent:t=>t?`Most recent photo · today ${t}`:'Most recent photo', lostFeat:'Features (tap to select)', lostFeats:['Brown fur','White fur','Black fur','Wearing a collar','Wearing clothes','Neutered','Very shy','Friendly with people','Comes when called','Microchipped'],
  lostPlace:'Last seen at', lostPlacePh:'e.g. near Gate 2 of the riverside park', lostWhen:'Last seen', lostWhens:['Just now','30 min ago','1 hour ago','3 hours ago','This morning','Yesterday'],
  lostContact:'Messages in the app only', lostContactDesc:'Your phone number stays private', lostScam:'Anyone asking for a reward up front may be a scammer. Only give a reward after you are reunited.',
  lostSend:n=>`Alert ${n.toLocaleString()} people nearby`, lostSendSub:'3 km radius · A poster is created automatically', lostNeedPlace:'Please enter where you last saw them', lostSent:'Lost pet alert sent',
  poster:'Poster preview', posterHead:type=>type==='cat'?'LOST CAT':'LOST DOG', posterSub:()=>'PLEASE HELP US FIND', posterLost:p=>`Last seen near ${p}`, posterFoot:"Report sightings in the PETOGRAPH app · Contact details stay private",
  saveImg:'Save image', shareImg:'Share image', imgReady:'Image ready', longPress:'On a phone you can also press and hold the image to save it', imgFail:"Couldn't create the image. Please try again",
  lostBanner:(n,t)=>`Looking for ${n} · ${t}`, lostNear:(n,km)=>`${n} is missing ${km} km away`, lostSince:m=>m<60?`${m} min`:`${Math.floor(m/60)} hr`,
  lostDetail:'Missing', sightings:'Sightings', noSightings:'No sightings yet. Reports from neighbors will appear here', iSaw:'I saw them', found:'Found!', foundMsg:'So glad! The alert has been closed', posterAgain:'View poster', exampleTag:'Example',
  sightTitle:'Report a sighting', sightHint:n=>`Missing nearby: ${n} · Compare with your photo`, sightNoGallery:'Gallery photos cannot be reported', sightKinds:["They're here now",'Passed by','I have them'],
  sightPlace:'Where (neighborhood only)', sightPlacePh:'e.g. north entrance of the market', sightNote:'Short note (optional)', sightSend:'Send report', sightSent:'Report sent to the owner', sightPhoto:'With photo',
  tag:'Safety ID tag', tagSoon:'Coming soon', tagDesc:'A QR tag for the collar. Anyone who finds your pet can scan it without the app and notify you without seeing your number.', tagNotify:'Notify me at launch', tagNotified:"We'll let you know when it launches", tagLostMode:'Lost mode', tagLostModeDesc:"Turns the QR page into a 'we're searching' page", tagShow:'Info shown to finders', tagExample:'Sample QR',
  ckTitle:'Automatic photo check', ckTime:'Post within 5 min of capture', ckPet:'Dog/cat detection', ckSafe:'Inappropriate content check', ckDup:'Duplicate photo check', ckServer:'Final server check (after server setup)',
  ckLoading:'Preparing the AI check… (first time takes a moment)', ckRunning:'Checking…', left:(m,s)=>`${m}:${String(s).padStart(2,'0')} left`, expired:'More than 5 minutes passed. Please retake',
  vPass:'Passed! Added to your calendar right away', vReview:'An admin will review it before it appears', vBlock:"This photo can't be posted", vAiFail:"The AI check couldn't load, so an admin will review it",
  rsNoPet:"We can't clearly see a dog or cat", rsMaybePet:"We're not sure this is a pet", rsNsfw:'This looks inappropriate', rsNsfwMaybe:'This may be inappropriate', rsDup:'Almost the same as a photo you already posted', rsTime:'More than 5 minutes since capture',
  askReview:"It's my pet, request a review", retakeBtn:'Retake', recordPending:'Review requested. It will appear once approved', adminLink:'Open admin screen (prototype)',
  dateY:'', dateM:'', dateD:'', datePh:'Select'
});

/* ---------- 저장 도우미 ---------- */
function lsGet(k, d){ try{ const v=JSON.parse(localStorage.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } }
function lsSet(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }

/* =========================================================
   연 · 월 · 일 선택
   ========================================================= */
function dateSel(id, val){
  const d = parseD(val); const y0 = TODAY.y;
  const yo = ['<option value="">'+t('datePh')+'</option>'].concat(Array.from({length:31},(_,i)=>y0-i).map(y=>`<option value="${y}" ${d&&d.getFullYear()===y?'selected':''}>${y}${t('dateY')}</option>`)).join('');
  const mo = ['<option value="">'+t('datePh')+'</option>'].concat(Array.from({length:12},(_,i)=>`<option value="${i+1}" ${d&&d.getMonth()===i?'selected':''}>${LANG==='ko'?(i+1)+t('dateM'):MON_EN[i]}</option>`)).join('');
  const dd = ['<option value="">'+t('datePh')+'</option>'].concat(Array.from({length:31},(_,i)=>`<option value="${i+1}" ${d&&d.getDate()===i+1?'selected':''}>${i+1}${t('dateD')}</option>`)).join('');
  const order = LANG==='ko' ? ['y','m','d'] : ['m','d','y'];
  const parts = {y:`<select class="inp dsel" id="${id}-y" aria-label="year" style="flex:1.3">${yo}</select>`, m:`<select class="inp dsel" id="${id}-m" aria-label="month" style="flex:1">${mo}</select>`, d:`<select class="inp dsel" id="${id}-d" aria-label="day" style="flex:1">${dd}</select>`};
  return `<div style="display:flex;gap:4px">${order.map(k=>parts[k]).join('')}</div>`;
}
function getDateSel(id){
  const g=k=>(document.getElementById(id+'-'+k)||{}).value||''; const y=+g('y'), m=+g('m'); let d=+g('d');
  if(!y||!m||!d) return ''; const last=new Date(y,m,0).getDate(); if(d>last) d=last;
  const dt=new Date(y,m-1,d); if(dt>T0) return `${TODAY.y}-${String(TODAY.m+1).padStart(2,'0')}-${String(TODAY.d).padStart(2,'0')}`;
  return `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
}

/* =========================================================
   오늘의 사진 미션
   ========================================================= */
const MISSION_CATS = { face:{ko:'얼굴',en:'Face'}, body:{ko:'몸',en:'Body'}, daily:{ko:'일상',en:'Daily life'}, play:{ko:'놀이',en:'Play'}, out:{ko:'외출',en:'Outdoors'}, together:{ko:'함께',en:'Together'}, art:{ko:'연출',en:'Creative'}, special:{ko:'특별한 날',en:'Special'} };
const MISSIONS = `face|expr|오늘의 표정|Today's face;face|idphoto|정면 증명사진|Straight-on ID photo;face|profile|옆모습 실루엣|Side profile;face|nose|촉촉한 코 클로즈업|Wet nose close-up;face|eyes|눈동자 클로즈업|Eye close-up;face|tongue|메롱 순간|Tongue out;face|yawn|하품하는 순간|Mid-yawn;face|smile|웃는 얼굴|Smiling face;face|tilt|갸우뚱|Head tilt;face|wink|한쪽 눈 감기|One eye closed;body|paw|귀여운 발바닥|Cute paw pads;body|tail|꼬리 한 컷|Tail shot;body|back|뒷모습|From behind;body|belly|배 보이고 발라당|Belly up;body|ears|귀 클로즈업|Ear close-up;body|whiskers|수염 클로즈업|Whisker close-up;body|butt|동글동글 엉덩이|Round little bottom;body|stretch|기지개 켜기|Big stretch;daily|nap|낮잠 자는 모습|Nap time;daily|eat|밥 먹는 순간|Mealtime;daily|drink|물 마시는 모습|Drinking water;daily|window|창밖 구경|Watching the window;daily|spot|가장 좋아하는 자리|Favorite spot;daily|bed|침대 차지|Stealing the bed;daily|wait|집사 기다리는 모습|Waiting for you;daily|door|현관 마중|Welcome at the door;daily|groom|그루밍 중|Grooming;daily|box|박스 안에 쏙|Inside a box;daily|blanket|이불 속|Under the blanket;play|toy|가장 좋아하는 장난감|Favorite toy;play|holdtoy|장난감 물고 있기|Toy in mouth;play|jump|점프!|Jump!;play|zoomies|우다다 순간|Zoomies;play|hide|숨바꼭질|Hide and seek;play|ball|공 쫓기|Chasing a ball;play|tug|터그놀이|Tug of war;play|hunt|사냥 놀이|Hunting play;play|trick|개인기 보여주기|Show off a trick;out|walk|산책하는 모습|On a walk;out|sniff|산책 중 냄새 맡기|Sniffing on a walk;out|sky|하늘과 함께|With the sky;out|flower|꽃이랑 한 컷|With flowers;out|leaves|낙엽이나 눈 위에서|On leaves or snow;out|drive|드라이브|Car ride;out|cafe|펫카페 나들이|Pet café trip;out|grass|잔디밭 위에서|On the grass;together|hand|집사 손 위에 발|Paw on your hand;together|family|가족과 함께|With the family;together|friend|친구와 함께|With a friend;together|shoes|내 신발 옆에서|Next to my shoes;together|lap|무릎 위에서|On my lap;together|shake|손! 악수|Shake hands;together|selfie|함께 셀카|Selfie together;art|outfit|옷이나 모자 입은 모습|Wearing an outfit;art|above|위에서 내려다본 한 컷|Shot from above;art|eyelevel|눈높이에 맞춰 찍기|At eye level;art|mono|흑백 감성|Black and white mood;art|shadow|그림자와 함께|With a shadow;art|sunlight|햇살이 비치는 순간|In the sunlight;art|red|빨간 물건과 함께|With something red;art|frame|문틈이나 창틀 프레임|Framed by a door or window;special|cake|생일 케이크|Birthday cake;special|first|처음 해본 것|A first time;special|mess|오늘의 사고 현장|Today's little mess;special|sorry|반성하는 표정|Guilty face;special|sameposeas|1년 전과 같은 자세|Same pose as a year ago;special|holiday|명절·기념일 한 컷|Holiday shot`
  .split(';').map(x=>{ const [cat,id,ko,en]=x.split('|'); return {cat,id,name:{ko,en}}; });
const MISSION_BY_ID = Object.fromEntries(MISSIONS.map(m=>[m.id,m]));
const WEEKDAY_MAIN = ['spot','expr','paw','nap','toy','walk','family']; // 일~토
function missionFor(date){
  const main = MISSION_BY_ID[WEEKDAY_MAIN[date.getDay()]];
  const pool = MISSIONS.filter(m=>!WEEKDAY_MAIN.includes(m.id));
  const n = Math.floor(date.getTime()/86400000);
  return { main, bonus: pool[(n*7+3)%pool.length] };
}
function missionName(id){ const m=MISSION_BY_ID[id]; return m?tr(m.name):''; }
function myMissionIds(){ return new Set(mine.filter(e=>e.mission && e.status!=='rejected').map(e=>e.mission)); }
function missionDoneToday(){ const mt=missionFor(T0); return mine.some(e=>e.y===TODAY.y&&e.m===TODAY.m&&e.d===TODAY.d&&(e.mission===mt.main.id||e.mission===mt.bonus.id)); }

function missionCard(){
  const mt = missionFor(T0), done = missionDoneToday();
  return `<div class="mcard">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span class="pill" style="background:#3B2A20;color:#FFFBF5">${t('todayMission')}</span>${done?`<span class="pill" style="background:#DDEFE3;color:#1F5C38">✓ ${t('missionDoneToday')}</span>`:''}</div>
    <div style="display:flex;align-items:center;gap:10px">
      <div style="flex:1;min-width:0"><div class="serif" style="font-size:20px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(tr(mt.main.name))}</div>
        <div class="sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t('bonusMission')} · ${esc(tr(mt.bonus.name))}</div></div>
      <button class="btn pri" style="height:42px;flex:none;padding:0 14px" onclick="S.camMission=${jsArg(mt.main.id)};openCam()">${t('missionShoot')}</button>
    </div>
    <button style="border:0;background:none;padding:6px 0 0;font-size:12px;color:#7A6352;text-decoration:underline" onclick="openMissions()">${t('missionAll')} (${MISSIONS.length})</button>
  </div>`;
}
function openMissions(){
  const doneSet = myMissionIds(), mt = missionFor(T0);
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('missionsTitle')}">
    <div style="display:flex;justify-content:space-between;align-items:center"><h3>${t('missionsTitle')}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <p class="sub" style="margin:6px 0 4px">${t('missionsDesc')}</p><p class="sub" style="margin:0 0 10px;font-weight:700">${t('missionCount',doneSet.size)}</p>
    ${Object.keys(MISSION_CATS).map(c=>`<h4 style="margin:14px 0 6px;font-size:13px">${tr(MISSION_CATS[c])}</h4><div class="tagwrap">${MISSIONS.filter(m=>m.cat===c).map(m=>{
      const today = m.id===mt.main.id||m.id===mt.bonus.id, dn = doneSet.has(m.id);
      return `<button class="tg ${today?'on':''}" style="${dn&&!today?'background:#DDEFE3;border-color:#BFDCC9;color:#1F5C38':''}" onclick="S.camMission=${jsArg(m.id)};closeLayer();openCam()">${dn?'✓ ':''}${esc(tr(m.name))}</button>`; }).join('')}</div>`).join('')}
  </div></div>`);
}

/* =========================================================
   가족 공유
   ========================================================= */
let FAMILY = lsGet('petograph_family', [
  {id:'me', name:{ko:'나',en:'Me'}, role:'owner'},
  {id:'mom', name:{ko:'엄마',en:'Mom'}, role:'edit'},
  {id:'sis', name:{ko:'동생',en:'Sister'}, role:'view', pending:true}
]);
let SHOW_WHO = lsGet('petograph_showwho', true);
function saveFamily(){ lsSet('petograph_family', FAMILY); }
function familyBy(petKey, d){ if(!SHOW_WHO || petKey!=='kongi' || d%3!==0) return null; const m=FAMILY.find(x=>x.id==='mom' && !x.pending); return m?tr(m.name):null; }
function openFamily(){
  const R = t('roles');
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('family')}">
    <div style="display:flex;justify-content:space-between;align-items:center"><h3>${t('family')}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <p class="sub" style="margin:6px 0 12px">${t('familyDesc')}</p>
    ${FAMILY.map((f,i)=>`<div class="fam">
      <div class="famav">${esc(tr(f.name)).slice(0,1)}</div>
      <div style="flex:1;min-width:0"><b style="font-size:15px">${esc(tr(f.name))}</b>${f.pending?` <span class="pill" style="background:#FCEFC7;color:#6B4A00">${t('invitePending')}</span>`:''}
        <div class="seg" style="margin-top:6px">${['owner','edit','view'].map(r=>`<button type="button" style="height:34px;font-size:12px" class="${f.role===r?'on':''}" ${f.id==='me'?'disabled':''} onclick="FAMILY[${i}].role='${r}';saveFamily();openFamily()">${R[r]}</button>`).join('')}</div></div>
      ${f.id!=='me'?`<button class="ic" aria-label="${t('removeMember')}" onclick="FAMILY.splice(${i},1);saveFamily();openFamily();toast(${jsArg(t('removed'))})"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7A6352" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`:''}
    </div>`).join('')}
    <label class="fam" style="cursor:pointer;justify-content:space-between"><span style="font-size:14px">${t('showWho')}</span><input type="checkbox" ${SHOW_WHO?'checked':''} onchange="SHOW_WHO=this.checked;lsSet('petograph_showwho',SHOW_WHO);render()" style="width:22px;height:22px;accent-color:#B4532E"></label>
    <button class="btn pri" style="width:100%;margin-top:12px" onclick="inviteFamily()">${t('inviteMake')}</button>
    <p class="sub" style="font-size:11px;margin:8px 0 0;text-align:center">${t('inviteNote')}</p>
  </div></div>`);
}
async function inviteFamily(){
  const code = Math.random().toString(36).slice(2,8).toUpperCase();
  const url = location.origin + location.pathname + '?family=' + code;
  const nm = pName(PETS[S.pet]);
  try{ if(navigator.share){ await navigator.share({title:'PETOGRAPH', text:t('inviteText',nm), url}); return; } }catch(e){ return; }
  try{ await navigator.clipboard.writeText(url); toast(t('copied')); }catch(e){ toast(url); }
}

/* =========================================================
   계정 (로그인 준비)
   ========================================================= */
function accountCard(){
  return `<button class="acct" onclick="openLogin()"><div style="flex:1;min-width:0;text-align:left"><b style="font-size:14px">${t('guest')}</b><div class="sub" style="font-size:11.5px;line-height:1.45;margin-top:2px">${t('guestDesc')}</div></div><span class="pill" style="background:#3B2A20;color:#FFFBF5;flex:none">${t('login')}</span></button>`;
}
function openLogin(){
  const P = [['kakao','카카오','Kakao','#FEE500','#191919'],['naver','네이버','Naver','#03C75A','#fff'],['apple','Apple','Apple','#000','#fff'],['google','Google','Google','#fff','#3B2A20']];
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('loginTitle')}">
    <div style="display:flex;justify-content:flex-end"><button class="ic" aria-label="${t('close')}" onclick="closeLayer()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B2A20" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="center" style="gap:6px;margin-bottom:18px">${WORDMARK(30)}<h3 style="margin-top:8px">${t('loginTitle')}</h3><p class="sub" style="margin:0;text-align:center">${t('guestDesc')}</p></div>
    ${P.map(([id,ko,en,bg,fg])=>`<button class="btn" style="width:100%;margin-bottom:8px;background:${bg};color:${fg};${id==='google'?'border:1.5px solid #D8CBB8':''}" onclick="toast(${jsArg(t('loginSoon'))})">${t('loginWith', LANG==='ko'?ko:en)}</button>`).join('')}
    <button class="btn sec" style="width:100%" onclick="toast(${jsArg(t('loginSoon'))})">${t('loginWith', t('email'))}</button>
    <p class="sub" style="font-size:11px;text-align:center;margin:12px 0 0">${t('loginTerms')}</p>
  </div></div>`);
}

/* =========================================================
   이미지 만들기 (공유 카드 · 리포트 · 실종 전단)
   ========================================================= */
function loadImg(src){
  return new Promise(res=>{ if(!src){ res(null); return; } const im=new Image(); im.crossOrigin='anonymous'; im.onload=()=>res(im); im.onerror=()=>res(null);
    im.src = src.startsWith('data:') ? src : PH(IMG[src]||src, 1000); });
}
function cover(ctx, im, x, y, w, h, r){
  ctx.save(); if(r){ ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.clip(); }
  if(im){ const s=Math.max(w/im.width, h/im.height); const iw=im.width*s, ih=im.height*s; ctx.drawImage(im, x+(w-iw)/2, y+(h-ih)/2, iw, ih); }
  else { ctx.fillStyle='#E8D3B8'; ctx.fillRect(x,y,w,h); }
  ctx.restore();
}
function wrapText(ctx, text, x, y, maxW, lh, maxLines){
  const words = String(text).split(LANG==='ko'?'':' '); let line='', n=0; const sep = LANG==='ko'?'':' ';
  for(let i=0;i<words.length;i++){ const test=line?line+sep+words[i]:words[i];
    if(ctx.measureText(test).width>maxW && line){ ctx.fillText(line,x,y); y+=lh; n++; line=words[i]; if(maxLines && n>=maxLines-1){ line = words.slice(i).join(sep); while(ctx.measureText(line+'…').width>maxW && line.length) line=line.slice(0,-1); ctx.fillText(line+(i<words.length-1?'…':''),x,y); return y+lh; } }
    else line=test; }
  ctx.fillText(line,x,y); return y+lh;
}
function drawWordmark(ctx, x, y, size, color){
  ctx.save(); ctx.font=`900 ${size}px 'Noto Sans KR', sans-serif`; ctx.fillStyle=color||'#3B2A20'; ctx.textBaseline='alphabetic';
  const w1=ctx.measureText('PET').width, w2=ctx.measureText('GRAPH').width, cw=size*1.05, gap=size*0.06;
  const total=w1+cw+w2+gap*2; let cx=x-total;
  ctx.fillText('PET', cx, y); cx+=w1+gap;
  const top=y-size*0.82; ctx.fillStyle='#B4532E';
  ctx.beginPath(); ctx.roundRect(cx, top+cw*0.2, cw, cw*0.7, cw*0.2); ctx.fill();
  ctx.beginPath(); ctx.roundRect(cx+cw*0.3, top+cw*0.08, cw*0.35, cw*0.2, cw*0.08); ctx.fill();
  ctx.fillStyle='#FFFBF5'; ctx.beginPath(); ctx.arc(cx+cw/2, top+cw*0.55, cw*0.22, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle=color||'#3B2A20'; ctx.fillText('GRAPH', cx+cw+gap, y); ctx.restore();
}
async function fontsReady(){ try{ await Promise.all([document.fonts.load("700 60px 'Gowun Batang'"), document.fonts.load("900 40px 'Noto Sans KR'"), document.fonts.load("500 30px 'Noto Sans KR'")]); }catch(e){} }

async function buildCardCanvas(k, kind){
  await fontsReady();
  const p = PETS[k], nm = pName(p)||t('ourPet'); const W=1080, H=1920;
  const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  const BG = {0:'#F3E6D6',1:'#F6E3D3',2:'#EFDCCB',3:'#F4E4CF',report:'#F3E6D6'};
  x.fillStyle=BG[kind]||'#F3E6D6'; x.fillRect(0,0,W,H);
  const P=90; let y=150;
  const kick=(s)=>{ x.fillStyle='#8F3F22'; x.font="700 34px 'Noto Sans KR', sans-serif"; x.fillText(s,P,y); y+=110; };
  const title=(s)=>{ x.fillStyle='#3B2A20'; x.font="700 84px 'Gowun Batang', serif"; y=wrapText(x,s,P,y,W-P*2,100,2)+20; };
  const ph = recentPhotos(k, 6);
  if(kind===0){
    kick(`${TODAY.y} · ${String(TODAY.m+1).padStart(2,'0')}`); title(t('cardMonth',nm,TODAY.m));
    const first=new Date(TODAY.y,TODAY.m,1).getDay(), days=new Date(TODAY.y,TODAY.m+1,0).getDate(); const g=12, cs=(W-P*2-g*6)/7;
    const cells=[]; for(let d=1;d<=days;d++){ const e=entriesFor(k,TODAY.y,TODAY.m,d); cells.push(e[0]?e[0].src:null); }
    const imgs = await Promise.all(cells.map(s=>s?loadImg(s):null));
    for(let d=1; d<=days; d++){ const i=first+d-1, cx=P+(i%7)*(cs+g), cy=y+Math.floor(i/7)*(cs+g);
      if(cells[d-1]) cover(x, imgs[d-1], cx, cy, cs, cs, 16); else { x.fillStyle='rgba(255,255,255,.6)'; x.beginPath(); x.roundRect(cx,cy,cs,cs,16); x.fill(); }
      x.fillStyle = cells[d-1]?'#fff':'#7A6352'; x.font="700 26px 'Noto Sans KR'"; x.fillText(String(d), cx+12, cy+36); }
    y += Math.ceil((first+days)/7)*(cs+g)+40; const ms=monthStats(k,TODAY.y,TODAY.m);
    x.fillStyle='#7A6352'; x.font="500 40px 'Noto Sans KR'"; x.fillText(t('cardMonthStat',ms.dd,ms.c), P, y);
  } else if(kind===1){
    kick('ONE YEAR AGO'); title(t('cardAgo'));
    const [a,b]=await Promise.all([loadImg(ph[3%Math.max(ph.length,1)]), loadImg(ph[0])]); const h=(H-y-330)/2;
    cover(x,a,P,y,W-P*2,h,28); cover(x,b,P,y+h+30,W-P*2,h,28); y+=h*2+100;
    x.fillStyle='#3B2A20'; x.font="400 48px 'Gowun Batang'"; x.fillText(t('cardGrew'), P, y);
  } else if(kind===2){
    kick(`${TODAY.y} RECAP`); title(t('cardYear',nm,TODAY.y));
    cover(x, await loadImg(ph[1%Math.max(ph.length,1)]), P, y, W-P*2, 760, 28); y+=800;
    const yt=yearTotals(k), L=t('cardStats'); const vals=[t('unitDay',yt.dd),t('unitPhoto',yt.c),t('unitDay',streak(k)),t('unitFriend',37)];
    const bw=(W-P*2-30)/2; vals.forEach((v,i)=>{ const bx=P+(i%2)*(bw+30), by=y+Math.floor(i/2)*230; x.fillStyle='#FFFBF5'; x.beginPath(); x.roundRect(bx,by,bw,200,24); x.fill();
      x.fillStyle='#3B2A20'; x.font="700 64px 'Gowun Batang'"; x.fillText(v,bx+36,by+100); x.fillStyle='#7A6352'; x.font="500 32px 'Noto Sans KR'"; x.fillText(L[i],bx+36,by+160); });
  } else if(kind===3){
    const td=togetherDays(p); kick('TOGETHER'); title(td!=null?t('together',td):t('cardTogether'));
    cover(x, await loadImg(ph[2%Math.max(ph.length,1)]), P, y, W-P*2, H-y-330, 32);
    if(td!=null){ x.save(); x.translate(W-P-120, y+120); x.rotate(0.17); x.fillStyle='#B4532E'; x.beginPath(); x.arc(0,0,120,0,Math.PI*2); x.fill(); x.fillStyle='#FFFBF5'; x.font="900 54px 'Noto Sans KR'"; x.textAlign='center'; x.fillText('D+'+td,0,18); x.restore(); }
    x.fillStyle='#3B2A20'; x.font="400 48px 'Gowun Batang'"; x.fillText(t('cardThanks',nm), P, H-250);
  } else if(kind==='report'){
    const r = reportData(k, S.y, S.m); kick(`${S.y} · ${String(S.m+1).padStart(2,'0')} REPORT`); title(t('reportTitle',nm,S.m));
    cover(x, await loadImg(r.best), P, y, W-P*2, 820, 28);
    x.fillStyle='#B4532E'; x.beginPath(); x.roundRect(P+30,y+30,330,70,35); x.fill(); x.fillStyle='#fff'; x.font="700 34px 'Noto Sans KR'"; x.fillText(t('best'),P+60,y+78); y+=870;
    const items=[[t('rDays'),`${r.days}/${r.total}`],[t('rPhotos'),String(r.photos)],[t('rStreak'),t('unitDay',r.longest)],[t('rMission'),String(r.missions)],[t('rTag'),r.topTag?'#'+r.topTag:'-'],[t('rTime'),r.topTime]];
    const bw=(W-P*2-30)/2; items.forEach(([l,v],i)=>{ const bx=P+(i%2)*(bw+30), by=y+Math.floor(i/2)*190; x.fillStyle='#FFFBF5'; x.beginPath(); x.roundRect(bx,by,bw,165,22); x.fill();
      x.fillStyle='#7A6352'; x.font="500 30px 'Noto Sans KR'"; x.fillText(l,bx+30,by+52); x.fillStyle='#3B2A20'; x.font="700 56px 'Gowun Batang'"; x.fillText(v,bx+30,by+126); });
  }
  x.fillStyle='#3B2A20'; x.font="700 36px 'Noto Sans KR'"; x.fillText(nm, P, H-100);
  drawWordmark(x, W-P, H-98, 46);
  return c;
}
async function buildPosterCanvas(L){
  await fontsReady();
  const p = PETS[L.pet]; const W=1080, H=1500; const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  x.fillStyle='#FFFBF5'; x.fillRect(0,0,W,H);
  x.fillStyle='#C2410C'; x.fillRect(0,0,W,250); x.fillStyle='#fff'; x.textAlign='center';
  x.font="900 100px 'Noto Sans KR'"; x.fillText(t('posterHead',p.type), W/2, 135);
  x.font="500 36px 'Noto Sans KR'"; x.fillText(`${t('posterSub',p.type)} · ${fmtDate(L.date)}`, W/2, 205); x.textAlign='left';
  cover(x, await loadImg(avatarOf(L.pet) || L.photo), 0, 250, W, 700, 0);
  let y=1060; x.fillStyle='#3B2A20'; x.font="700 88px 'Gowun Batang'"; x.fillText(pName(p), 70, y);
  x.font="500 38px 'Noto Sans KR'"; x.fillStyle='#7A6352'; x.textAlign='right'; x.fillText(kindText(p), W-70, y); x.textAlign='left';
  y+=70; x.fillStyle='#3B2A20'; x.font="500 40px 'Noto Sans KR'"; y=wrapText(x, (L.feats||[]).join(' · ')||'-', 70, y, W-140, 54, 2);
  x.font="700 44px 'Noto Sans KR'"; y=wrapText(x, t('posterLost', L.place)+` · ${L.when}`, 70, y+10, W-140, 58, 2);
  x.fillStyle='#E8DCCB'; x.fillRect(70, H-170, W-140, 3);
  x.fillStyle='#7A6352'; x.font="500 30px 'Noto Sans KR'"; wrapText(x, t('posterFoot'), 70, H-110, W-420, 40, 2);
  drawWordmark(x, W-70, H-80, 44);
  return c;
}
async function showImage(canvas, name){
  const url = canvas.toDataURL('image/png');
  let blob=null; try{ blob = await new Promise(r=>canvas.toBlob(r,'image/png')); }catch(e){}
  const file = blob ? new File([blob], name, {type:'image/png'}) : null;
  const canShare = !!(file && navigator.canShare && navigator.canShare({files:[file]}));
  window.__lastImg = {file, url, name};
  layer(`<div class="dim" style="z-index:40" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('imgReady')}">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>${t('imgReady')}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <img src="${url}" alt="" style="width:100%;border-radius:14px;box-shadow:0 6px 18px rgba(59,42,32,.15);display:block">
    <div style="display:flex;gap:8px;margin-top:12px">${canShare?`<button class="btn pri" style="flex:1" onclick="shareLastImg()">${t('shareImg')}</button>`:''}<a class="btn ${canShare?'sec':'pri'}" style="flex:1;display:flex;align-items:center;justify-content:center;text-decoration:none;${canShare?'color:#3B2A20':''}" href="${url}" download="${name}">${t('saveImg')}</a></div>
    <p class="sub" style="font-size:11px;text-align:center;margin:8px 0 0">${t('longPress')}</p>
  </div></div>`);
}
async function shareLastImg(){ const L=window.__lastImg; if(!L||!L.file) return; try{ await navigator.share({files:[L.file], title:'PETOGRAPH'}); }catch(e){} }
async function saveCard(k, kind){
  toast(LANG==='ko'?'이미지를 만드는 중…':'Creating image…');
  try{ const c = await buildCardCanvas(k, kind==null?S.cardT:kind); await showImage(c, `petograph-${kind==null?S.cardT:kind}.png`); }
  catch(e){ toast(t('imgFail')); }
}

/* =========================================================
   이번 달 베스트 · 월간 리포트
   ========================================================= */
let BEST = lsGet('petograph_best', {});
function reportData(k, y, m){
  const days = new Date(y,m+1,0).getDate(); const lastDay = (y===TODAY.y&&m===TODAY.m)?TODAY.d:days;
  let dd=0, photos=0, run=0, longest=0, missions=0; const tagC={}, timeC=[0,0,0,0]; const all=[];
  for(let d=1; d<=days; d++){ const e=entriesFor(k,y,m,d);
    if(e.length){ dd++; run++; longest=Math.max(longest,run); } else if(d<=lastDay) run=0;
    e.forEach(x=>{ photos++; all.push(x); (x.tags||[]).forEach(g=>tagC[g]=(tagC[g]||0)+1); if(x.mission) missions++;
      const mn = x.min!=null ? x.min : 720; timeC[mn<11*60?0:mn<17*60?1:mn<21*60?2:3]++; }); }
  const topTag = Object.keys(tagC).sort((a,b)=>tagC[b]-tagC[a])[0]||'';
  const topTime = photos ? t('times')[timeC.indexOf(Math.max(...timeC))] : '-';
  const pm = new Date(y,m-1,1); const prev = monthStats(k,pm.getFullYear(),pm.getMonth());
  const key=`${k}-${y}-${m}`; const srcs=[...new Set(all.map(x=>x.src))];
  const best = (BEST[key] && srcs.includes(BEST[key])) ? BEST[key] : (srcs[Math.floor(seed(petSeed(k)+y+m)*srcs.length)] || null);
  return {days:dd, total:lastDay, photos, longest, missions, topTag, topTime, diff:dd-prev.dd, best, srcs, key};
}
function monthBar(){
  return `<div style="display:flex;gap:8px;padding:0 12px 10px 18px"><button class="chip" onclick="openReport()">${t('report')}</button><button class="chip" onclick="openMissions()">${t('missions')}</button></div>`;
}
function openReport(pick){
  const k=S.pet, r=reportData(k,S.y,S.m), nm=pName(PETS[k]);
  const stat=(l,v)=>`<div class="fact"><small>${l}</small><b>${esc(v)}</b></div>`;
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('report')}">
    <div style="display:flex;justify-content:space-between;align-items:center"><h3>${esc(t('reportTitle',nm,S.m))}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    ${r.photos?`
    <div class="polar" style="margin-top:14px;transform:rotate(-1deg)"><div class="img zin" onclick="zoom(${jsArg(r.best)})">${img(r.best,'',800)}<span class="pill" style="position:absolute;left:10px;top:10px;background:#B4532E;color:#fff">${t('best')}</span></div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 4px 0"><span class="serif" style="font-size:15px">${esc(nm)} · ${t('month',S.y,S.m)}</span><button class="chip" style="height:34px" onclick="openReport(true)">${t('bestChange')}</button></div></div>
    ${pick?`<p class="sub" style="font-weight:700;margin:12px 0 6px">${t('bestPick')}</p><div class="picks">${r.srcs.slice(0,16).map(src=>`<button type="button" class="${src===r.best?'on':''}" onclick="BEST[${jsArg(r.key)}]=${jsArg(src)};lsSet('petograph_best',BEST);openReport()">${img(src,'',160)}</button>`).join('')}</div>`:''}
    <div class="facts" style="margin-top:14px">${stat(t('rDays'),`${r.days} / ${r.total}`)}${stat(t('rPhotos'),t('unitPhoto',r.photos))}${stat(t('rStreak'),t('unitDay',r.longest))}${stat(t('rMission'),String(r.missions))}${stat(t('rTag'),r.topTag?'#'+r.topTag:'-')}${stat(t('rTime'),r.topTime)}</div>
    <p class="pill" style="background:#F1D9CC;color:#8F3F22;margin:12px 0 0;white-space:normal">${t('vsLast',r.diff)}</p>
    <button class="btn pri" style="width:100%;margin-top:14px" onclick="saveCard(${jsArg(k)},'report')">${t('rSave')}</button>`
    :`<p class="sub" style="margin:20px 0">${t('noPhotosMonth')}</p>`}
  </div></div>`);
}

/* =========================================================
   반려동물 찾기 — 실종 신고(A) + 목격 제보 카메라(B)
   ========================================================= */
let LOST = lsGet('petograph_lost', null);
function saveLost(){ lsSet('petograph_lost', LOST); }
const EX_LOST = { id:'ex', name:{ko:'호두',en:'Hodu'}, type:'dog', breed:{ko:'코카푸',en:'Cockapoo'}, photo:'k4', km:1.2, mins:95,
  place:{ko:'성산동 성미산 입구',en:'Seongmisan entrance, Seongsan-dong'}, feats:{ko:['갈색 털','옷 입음','겁이 많아요'],en:['Brown fur','Wearing clothes','Very shy']},
  sightings:[{kind:1, place:{ko:'성산초등학교 앞',en:'In front of Seongsan Elementary'}, note:{ko:'갈색 강아지가 혼자 걸어감',en:'A brown dog walking alone'}, mins:40, photo:'k2'},{kind:1, place:{ko:'성미산 둘레길',en:'Seongmisan trail'}, note:{ko:'빨간 옷 입은 강아지',en:'Dog in a red outfit'}, mins:70}] };
let EX_SIGHT = lsGet('petograph_exsight', []);
function minsSince(ts){ return Math.max(1, Math.round((Date.now()-ts)/60000)); }
function homeTop(){
  let h='';
  if(LOST && PETS[LOST.pet]){ const p=PETS[LOST.pet];
    h += `<button class="lostbar" onclick="openLostDetail('mine')"><div class="lav">${img(avatarOf(LOST.pet),'',100)}</div><span style="flex:1;min-width:0;text-align:left"><b>${esc(t('lostBanner',pName(p),t('lostSince',minsSince(LOST.since))))}</b><br><span style="opacity:.9;font-size:12px">${esc(LOST.place)}</span></span><span style="font-size:18px">›</span></button>`; }
  h += `<button class="lostbar soft" onclick="openLostDetail('ex')"><div class="lav">${img(EX_LOST.photo,'',100)}</div><span style="flex:1;min-width:0;text-align:left"><b>${esc(t('lostNear',tr(EX_LOST.name),EX_LOST.km))}</b> <span class="pill" style="background:#fff;color:#8F2D07;padding:2px 6px">${t('exampleTag')}</span><br><span style="font-size:12px">${esc(tr(EX_LOST.place))} · ${t('lostSince',EX_LOST.mins)}</span></span><span style="font-size:18px">›</span></button>`;
  return h + missionCard();
}
let LF = null;
function openLostForm(k){
  const p=PETS[k]; LF = LF && LF.pet===k ? LF : {pet:k, feats:[], when:0, place:''};
  const latest = entriesFor(k,TODAY.y,TODAY.m,TODAY.d)[0] || null;
  const latestTime = latest ? latest.time : '';
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('lostTitle')}">
    <div style="display:flex;justify-content:space-between;align-items:center"><h3>${t('lostTitle')}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <div class="box" style="margin:12px 0 0;display:flex;gap:12px;align-items:center;padding:12px"><div style="width:76px;height:76px;border-radius:14px;overflow:hidden;flex:none">${img(avatarOf(k),'',200)}</div>
      <div style="min-width:0"><b class="serif" style="font-size:19px">${esc(pName(p))}</b><div class="sub">${esc(kindText(p))}</div><span class="pill" style="background:#FBE3D6;color:#8F2D07;margin-top:6px">${esc(t('lostRecent',latestTime))}</span></div></div>
    <div class="fld" style="margin-top:12px"><label>${t('lostFeat')}</label><div class="tagwrap" id="lf-feats">${t('lostFeats').map((f,i)=>`<button type="button" class="tg ${LF.feats.includes(f)?'on':''}" onclick="lfToggle(${i})">${esc(f)}</button>`).join('')}</div></div>
    <div class="fld"><label for="lf-place">${t('lostPlace')}</label><input id="lf-place" class="inp" maxlength="40" value="${esc(LF.place)}" placeholder="${esc(t('lostPlacePh'))}" oninput="LF.place=this.value"></div>
    <div class="fld"><label>${t('lostWhen')}</label><div class="tagwrap">${t('lostWhens').map((w,i)=>`<button type="button" class="tg ${LF.when===i?'on':''}" onclick="LF.when=${i};openLostForm(${jsArg(k)})">${w}</button>`).join('')}</div></div>
    <div class="fact" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span><b style="font-size:13px">${t('lostContact')}</b><small>${t('lostContactDesc')}</small></span><span class="pill" style="background:#DDEFE3;color:#1F5C38">ON</span></div>
    <div class="fact" style="background:#FCEFC7;color:#6B4A00;font-size:12px;line-height:1.5">${t('lostScam')}</div>
    <button class="btn" style="width:100%;margin-top:14px;background:#C2410C;color:#fff" onclick="submitLost()">${t('lostSend',2140)}</button>
    <p class="sub" style="text-align:center;font-size:11px;margin:6px 0 0">${t('lostSendSub')}</p>
  </div></div>`);
}
function lfToggle(i){ const f=t('lostFeats')[i]; const j=LF.feats.indexOf(f); if(j>=0) LF.feats.splice(j,1); else LF.feats.push(f); document.querySelectorAll('#lf-feats .tg').forEach((b,n)=>b.classList.toggle('on', LF.feats.includes(t('lostFeats')[n]))); }
async function submitLost(){
  const place=(document.getElementById('lf-place')||{}).value||''; if(!place.trim()){ toast(t('lostNeedPlace')); return; }
  LOST = {pet:LF.pet, feats:LF.feats.slice(), place:place.trim(), when:t('lostWhens')[LF.when], since:Date.now(), date:`${TODAY.y}-${String(TODAY.m+1).padStart(2,'0')}-${String(TODAY.d).padStart(2,'0')}`, sightings:[]};
  saveLost(); LF=null; S.tab='feed'; render(); toast(t('lostSent'));
  try{ const c=await buildPosterCanvas(LOST); await showImage(c,'petograph-lost.png'); }catch(e){ toast(t('imgFail')); }
}
async function showPoster(){ try{ const c=await buildPosterCanvas(LOST); await showImage(c,'petograph-lost.png'); }catch(e){ toast(t('imgFail')); } }
function openLostDetail(which){
  const ex = which==='ex';
  const name = ex ? tr(EX_LOST.name) : pName(PETS[LOST.pet]);
  const photo = ex ? EX_LOST.photo : avatarOf(LOST.pet);
  const place = ex ? tr(EX_LOST.place) : LOST.place;
  const feats = ex ? tr(EX_LOST.feats) : LOST.feats;
  const mins = ex ? EX_LOST.mins : minsSince(LOST.since);
  const sights = ex ? EX_SIGHT.concat(EX_LOST.sightings.map(s=>({kind:s.kind, place:tr(s.place), note:tr(s.note), mins:s.mins, photo:s.photo}))) : LOST.sightings;
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('lostDetail')}">
    <div style="display:flex;justify-content:space-between;align-items:center"><span class="pill" style="background:#C2410C;color:#fff;font-size:12px;padding:6px 10px">${t('lostDetail')} · ${t('lostSince',mins)}${ex?' · '+t('exampleTag'):''}</span><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <div style="display:flex;gap:12px;align-items:center;margin-top:12px"><div class="zin" style="width:96px;height:96px;border-radius:16px;overflow:hidden;flex:none" onclick="zoom(${jsArg(photo)})">${img(photo,'',300)}</div>
      <div style="min-width:0"><b class="serif" style="font-size:22px">${esc(name)}</b><div class="sub">${esc(place)}</div><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px">${(feats||[]).map(f=>`<span class="pill" style="background:#FBE3D6;color:#8F2D07">${esc(f)}</span>`).join('')}</div></div></div>
    <h4 style="margin:16px 0 8px;font-size:15px" class="serif">${t('sightings')} (${sights.length})</h4>
    ${sights.length?sights.map((s,i)=>`<div class="sight"><span class="pill" style="background:#9A6700;color:#fff">${sights.length-i}</span>${s.photo?`<div class="zin" style="width:48px;height:48px;border-radius:10px;overflow:hidden;flex:none" onclick="zoom(${jsArg(s.photo)})">${img(s.photo,'',120)}</div>`:''}<div style="min-width:0;flex:1"><b style="font-size:13px">${esc(s.place)}</b><div class="sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t('lostSince',s.mins||minsSince(s.ts))} · ${esc(t('sightKinds')[s.kind]||'')}${s.note?' · '+esc(s.note):''}</div></div></div>`).join(''):`<p class="sub">${t('noSightings')}</p>`}
    <div style="display:flex;gap:8px;margin-top:14px"><button class="btn" style="flex:1;background:#C2410C;color:#fff" onclick="openCam('sight',${jsArg(which)})">${t('iSaw')}</button>
      ${ex?'':`<button class="btn sec" style="flex:1" onclick="LOST=null;saveLost();closeLayer();render();toast(${jsArg(t('foundMsg'))})">${t('found')}</button>`}</div>
    ${ex?'':`<button class="btn sec" style="width:100%;margin-top:8px" onclick="showPoster()">${t('posterAgain')}</button>`}
  </div></div>`);
}

/* ---------- 안심 인식표 (출시 준비) ---------- */
function openTag(k){
  const p=PETS[k];
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('tag')}">
    <div style="display:flex;justify-content:space-between;align-items:center"><h3>${t('tag')} <span class="pill" style="background:#FCEFC7;color:#6B4A00;vertical-align:middle">${t('tagSoon')}</span></h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <div class="center" style="padding:24px 0 14px"><div class="qrtag"><span class="ring"></span>
      <svg width="78" height="78" viewBox="0 0 29 29" role="img" aria-label="${t('tagExample')}"><rect width="29" height="29" fill="#fff"/><g fill="#3B2A20"><path d="M1 1h7v7H1zM21 1h7v7h-7zM1 21h7v7H1z"/><path d="M3 3h3v3H3zM23 3h3v3h-3zM3 23h3v3H3z" fill="#fff"/><path d="M4 4h1v1H4zM24 4h1v1h-1zM4 24h1v1H4zM10 1h2v2h-2zM13 2h2v3h-2zM10 5h3v2h-3zM16 1h3v2h-3zM15 6h2v3h-2zM10 9h2v2h-2zM13 10h3v2h-3zM18 9h2v3h-2zM21 10h3v2h-3zM25 10h3v2h-3zM1 10h2v3H1zM4 11h3v2H4zM2 15h3v2H2zM7 14h2v3H7zM10 14h3v2h-3zM14 14h2v2h-2zM17 13h2v4h-2zM20 15h3v2h-3zM25 14h3v3h-3zM10 18h2v3h-2zM13 19h3v2h-3zM18 19h2v2h-2zM21 18h3v2h-3zM10 23h3v2h-3zM14 22h2v3h-2zM17 23h4v2h-4zM22 22h2v2h-2zM25 21h3v3h-3zM12 26h3v2h-3zM18 26h2v2h-2zM22 25h3v3h-3z"/></g></svg>
      <b class="serif" style="font-size:17px">${esc(pName(p))}</b><span style="font-size:9px;color:#7A6352">${t('tagExample')}</span></div></div>
    <p class="sub" style="line-height:1.6;margin:0 0 12px">${t('tagDesc')}</p>
    <div class="fact" style="display:flex;justify-content:space-between;align-items:center"><span><b style="font-size:13px">${t('tagLostMode')}</b><small>${t('tagLostModeDesc')}</small></span><span class="pill" style="background:#EFE6D8;color:#7A6352">OFF</span></div>
    <button class="btn dark" style="width:100%;margin-top:14px" onclick="lsSet('petograph_tagnotify',true);toast(${jsArg(t('tagNotified'))})">${t('tagNotify')}</button>
  </div></div>`);
}

/* ---------- 프로필 추가 영역 ---------- */
function meExtras(k){
  return `<div class="box"><h3>${t('family')}</h3>
    <div style="display:flex;align-items:center;gap:8px">${FAMILY.map(f=>`<div class="famav" title="${esc(tr(f.name))}" style="${f.pending?'opacity:.45':''}">${esc(tr(f.name)).slice(0,1)}</div>`).join('')}<span class="sub" style="flex:1;margin-left:4px">${t('familyDesc')}</span></div>
    <button class="btn sec" style="width:100%;margin-top:12px;height:44px" onclick="openFamily()">${t('family')}</button></div>
  <div class="box" style="border-color:#F2C6AE"><h3 style="color:#8F2D07">${t('lostDetail')}</h3>
    <button class="btn" style="width:100%;background:#C2410C;color:#fff;margin-bottom:8px" onclick="${LOST&&LOST.pet===k?`openLostDetail('mine')`:`openLostForm(${jsArg(k)})`}">${LOST&&LOST.pet===k?esc(t('lostBanner',pName(PETS[k]),t('lostSince',minsSince(LOST.since)))):t('lostBtn')}</button>
    <button class="btn sec" style="width:100%;height:44px" onclick="openTag(${jsArg(k)})">${t('tag')} · ${t('tagSoon')}</button></div>`;
}

/* ---------- 기록 배지 ---------- */
function entryBadges(x){
  let h=''; if(x.status==='pending') h+=`<span class="pill" style="background:#FCEFC7;color:#6B4A00">${t('pending')}</span>`;
  if(x.mission) h+=`<span class="pill" style="background:#3B2A20;color:#FFFBF5">${t('missionDone')} · ${esc(missionName(x.mission))}</span>`;
  if(x.by) h+=`<span class="pill" style="background:#EFE6D8;color:#3B2A20">${esc(t('byWho',x.by))}</span>`;
  return h;
}

/* =========================================================
   사진 자동 검사 — 브라우저 AI
   ========================================================= */
const AI = {state:'idle', coco:null, nsfw:null, p:null};
function loadScript(u){ return new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=u; s.async=true; s.onload=res; s.onerror=()=>rej(new Error(u)); document.head.appendChild(s); }); }
function loadAI(){
  if(AI.p) return AI.p;
  AI.state='loading';
  const NS='https://cdn.jsdelivr.net/npm/nsfwjs@4.4.0/dist/';
  AI.p = (async()=>{
    await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');
    await Promise.all([loadScript('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js'), loadScript(NS+'browser/nsfwjs.min.js')]);
    await loadScript(NS+'models/mobilenet_v2/group1-shard1of1.min.js'); await loadScript(NS+'models/mobilenet_v2/model.min.js');
    const [coco, nsfw] = await Promise.all([cocoSsd.load({base:'lite_mobilenet_v2'}), nsfwjs.load('MobileNetV2')]);
    AI.coco=coco; AI.nsfw=nsfw; AI.state='ready';
  })().catch(e=>{ AI.state='error'; AI.p=null; throw e; });
  return AI.p;
}
function withTimeout(p, ms){ return Promise.race([p, new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))]); }
async function imgEl(src){ const im=new Image(); im.crossOrigin='anonymous'; im.src = src.startsWith('data:')?src:PH(IMG[src]||src,640); await im.decode(); return im; }
function dHash(im){ const c=document.createElement('canvas'); c.width=9; c.height=8; const x=c.getContext('2d'); x.drawImage(im,0,0,9,8); const d=x.getImageData(0,0,9,8).data; let bits='';
  for(let r=0;r<8;r++) for(let col=0;col<8;col++){ const i=(r*9+col)*4, j=(r*9+col+1)*4; const a=d[i]*.3+d[i+1]*.59+d[i+2]*.11, b=d[j]*.3+d[j+1]*.59+d[j+2]*.11; bits+= a>b?'1':'0'; } return bits; }
function hamming(a,b){ let n=0; for(let i=0;i<a.length;i++) if(a[i]!==b[i]) n++; return n; }
let HASHES = lsGet('petograph_hashes', []);

/* ---------- 카메라 (일반 / 목격 제보) ---------- */
window.openCam = function(mode, lostId){
  shot = null; camPet = PETS[S.pet] ? S.pet : Object.keys(PETS)[0]; camTags = [];
  S.camMode = mode==='sight' ? 'sight' : 'post'; S.sightFor = lostId || null;
  if(S.camMode==='post' && !S.camMission) S.camMission = null;
  const sight = S.camMode==='sight';
  const target = sight ? (lostId && lostId!=='mine' ? (()=>{ const X=((typeof EX_LOSTS!=='undefined')&&EX_LOSTS.find(e=>e.id===lostId))||EX_LOST; return {n:tr(X.name), ph:X.photo}; })() : {n:pName(PETS[LOST.pet]), ph:avatarOf(LOST.pet)}) : null;
  loadAI().catch(()=>{});
  layer(`<div class="cam" role="dialog" aria-label="${sight?t('sightTitle'):t('shoot')}">
    <div class="bar"><button class="ic" aria-label="${t('close')}" onclick="S.camMission=null;closeCam()" style="background:#2B211B;flex:none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFBF5" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
      ${sight?`<b style="font-size:15px">${t('sightTitle')}</b>`:`<div style="display:flex;background:#2B211B;border-radius:20px;padding:3px;max-width:240px;overflow-x:auto;scrollbar-width:none">${Object.keys(PETS).map(k=>`<button id="cp-${k}" onclick="pickCamPet(${jsArg(k)})" style="flex:none;height:36px;padding:0 12px;border-radius:18px;border:0;font-size:13px;font-weight:700;white-space:nowrap;${k===camPet?'background:#FFFBF5;color:#3B2A20':'background:none;color:#FFFBF5'}">${esc(pName(PETS[k]))}</button>`).join('')}</div>`}
      <div class="live" style="flex:none;${sight?'background:#C2410C':''}"><i></i>${t('camLive')}</div></div>
    <div class="vf" id="vf"><div class="msg">${t('camStarting')}</div></div>
    ${sight?`<div class="sightcard"><div style="width:40px;height:40px;border-radius:20px;overflow:hidden;flex:none;border:2px solid #C2410C">${img(target.ph,'',100)}</div><span>${esc(t('sightHint',target.n))}</span></div>`:
      (S.camMission?`<div class="sightcard" style="background:rgba(59,42,32,.9)"><span class="pill" style="background:#B4532E;color:#fff">${t('todayMission')}</span><span>${esc(missionName(S.camMission))}</span></div>`:'')}
    <div class="camfoot"><button class="shutter" id="shutter" style="${sight?'background:#C2410C':''}" aria-label="${t('capture')}" onclick="takeShot()" disabled></button><small>${sight?t('sightNoGallery'):t('camNoGallery')}</small></div>
  </div>`);
  startStream();
};
window.takeShot = function(){
  const v = document.getElementById('vid'); if(!v || !v.videoWidth) return;
  const W = 900, ratio = 5/4, vw=v.videoWidth, vh=v.videoHeight; let sw=vw, sh=vw*ratio; if(sh>vh){ sh=vh; sw=vh/ratio; }
  const c=document.createElement('canvas'); c.width=W; c.height=Math.round(W*ratio);
  c.getContext('2d').drawImage(v,(vw-sw)/2,(vh-sh)/2,sw,sh,0,0,c.width,c.height);
  shot = c.toDataURL('image/jpeg',0.82); S.shotAt = Date.now(); stopStream(); S.camMode==='sight' ? sightReview(false) : review(false);
};
window.demoShot = function(){
  const p=PETS[camPet]; const n=mine.filter(e=>e.pet===camPet).length; const pics=(p.pics&&p.pics.length)?p.pics:(p.type==='cat'?['n3','n2','n4','n1']:['k1','k3','k2','k4']); shot = S.camMode==='sight' ? 'k2' : pics[n % pics.length];
  S.shotAt = Date.now(); stopStream(); S.camMode==='sight' ? sightReview(true) : review(true);
};

/* ---------- 검사 화면 ---------- */
let CK = null, ckTimer = null;
function ckRow(id, label){ return `<div class="chk"><span class="dot" id="ck-${id}">·</span><span style="flex:1">${label}</span><span class="sub" id="ckd-${id}" style="font-size:11px;text-align:right"></span></div>`; }
function setCk(id, state, detail){ const d=document.getElementById('ck-'+id); if(!d) return; d.className='dot '+(state==='ok'?'ok':state==='warn'?'warn':state==='fail'?'fail':state==='run'?'run':''); d.textContent= state==='ok'?'✓':state==='warn'?'!':state==='fail'?'✕':state==='run'?'…':'·'; const e=document.getElementById('ckd-'+id); if(e && detail!=null) e.textContent=detail; }
function startTimer(){
  clearInterval(ckTimer);
  ckTimer = setInterval(()=>{ const el=document.getElementById('ckd-time'); if(!el){ clearInterval(ckTimer); return; }
    const left = Math.max(0, AICFG().mins*60 - Math.floor((Date.now()-S.shotAt)/1000));
    el.textContent = t('left', Math.floor(left/60), left%60);
    if(left<=0){ clearInterval(ckTimer); setCk('time','fail'); if(CK){ CK.time=false; verdict(); } } }, 1000);
}
async function runChecks(src){
  CK = {time:true, pet:null, safe:null, dup:null, ai:true, reasons:[], level:'run', hash:null, scores:{}};
  setCk('time','ok'); startTimer(); setCk('server','', LANG==='ko'?'준비 중':'pending');
  ['pet','safe','dup'].forEach(id=>setCk(id,'run'));
  let im; try{ im = await imgEl(src); }catch(e){ im=null; }
  if(!im){ CK.dup=true; setCk('dup','warn','—'); }
  if(im){ try{ CK.hash = dHash(im); const near = HASHES.find(h=>hamming(h,CK.hash)<=AICFG().dup); CK.dup = !near; setCk('dup', near?'fail':'ok'); }catch(e){ CK.dup=true; setCk('dup','ok'); } }
  const note=document.getElementById('ck-note'); if(note && AI.state!=='ready') note.textContent=t('ckLoading');
  try{
    await withTimeout(loadAI(), 60000); if(note) note.textContent='';
    if(!im) throw new Error('img');
    const det = await AI.coco.detect(im, 10, 0.15);
    let pet = det.filter(d=>d.class==='dog'||d.class==='cat').reduce((m,d)=>Math.max(m,d.score),0);
    const teddy = det.filter(d=>d.class==='teddy bear').reduce((m,d)=>Math.max(m,d.score),0);
    if(pet<AICFG().petOk/100 && teddy>=0.5) pet = Math.max(pet, Math.max(AICFG().petReview/100, AICFG().petOk/100-0.05)); // 털이 복슬한 강아지를 곰인형으로 보는 경우 → 관리자 확인
    CK.scores.pet = pet; CK.pet = pet>=AICFG().petOk/100 ? 'ok' : pet>=AICFG().petReview/100 ? 'warn' : 'fail';
    setCk('pet', CK.pet, (pet*100).toFixed(0)+'%');
    const cls = await AI.nsfw.classify(im); const P = n=>(cls.find(c=>c.className===n)||{}).probability||0;
    const bad = Math.max(P('Porn')+P('Hentai'), P('Sexy'));
    CK.scores.nsfw = bad; CK.safe = bad>=AICFG().nsfwBlock/100 ? 'fail' : bad>=AICFG().nsfwReview/100 ? 'warn' : 'ok';
    setCk('safe', CK.safe, (bad*100).toFixed(0)+'%');
  }catch(e){ CK.ai=false; setCk('pet','warn','—'); setCk('safe','warn','—'); if(note) note.textContent=''; }
  verdict();
}
function verdict(){
  if(!CK) return; const R=[]; let level='pass';
  if(!CK.time){ level='block'; R.push(t('rsTime')); }
  if(CK.dup===false){ level='block'; R.push(t('rsDup')); }
  if(CK.safe==='fail'){ level='block'; R.push(t('rsNsfw')); }
  if(level!=='block'){
    if(CK.pet==='fail'){ level='nopet'; R.push(t('rsNoPet')); }
    else { if(CK.pet==='warn'){ level='review'; R.push(t('rsMaybePet')); } if(CK.safe==='warn'){ level='review'; R.push(t('rsNsfwMaybe')); } if(!CK.ai){ level='review'; R.push(t('vAiFail')); } }
  }
  CK.level=level; CK.reasons=R;
  const box=document.getElementById('verdict'), btn=document.getElementById('postBtn'), alt=document.getElementById('altBtn');
  if(!box) return;
  const sty = {pass:'background:#DDEFE3;color:#1F5C38', review:'background:#FCEFC7;color:#6B4A00', block:'background:#FBE3D6;color:#8F2D07', nopet:'background:#FBE3D6;color:#8F2D07'}[level];
  const head = {pass:t('vPass'), review:t('vReview'), block:t('vBlock'), nopet:t('vBlock')}[level];
  box.style.cssText = 'border-radius:14px;padding:10px 12px;font-size:13px;line-height:1.5;'+sty; box.innerHTML = `<b>${head}</b>${R.length?'<br>'+R.map(esc).join('<br>'):''}`;
  if(btn){ btn.disabled = level==='block' || level==='nopet'; }
  if(alt){ alt.style.display = level==='nopet' ? 'flex' : 'none'; }
}
window.review = function(isDemo){
  const tm = new Date(S.shotAt||Date.now()).toLocaleTimeString(LANG==='ko'?'ko-KR':'en-US',{hour:'numeric',minute:'2-digit'}); const nm = esc(pName(PETS[camPet]));
  const mt = missionFor(T0); const mission = S.camMission || null;
  layer(`<div class="review" role="dialog" aria-label="${t('oneShot')}">
    <div style="display:flex;align-items:center;justify-content:space-between"><button class="ic" aria-label="${t('retake')}" onclick="openCam()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3B2A20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><b class="serif" style="font-size:18px">${t('oneShot')}</b><span style="width:44px"></span></div>
    <div class="polar"><div class="img zin" onclick="zoom(shot)">${img(shot,'',800)}<span class="stampdate">${dateStamp()}</span></div><div class="serif" style="padding:10px 4px 0;font-size:15px">${nm} · ${t('md',TODAY.m,TODAY.d)} ${tm}</div></div>
    <b style="font-size:13px">${t('ckTitle')}</b>
    <div class="checks">${ckRow('time',t('ckTime'))}${ckRow('pet',t('ckPet'))}${ckRow('safe',t('ckSafe'))}${ckRow('dup',t('ckDup'))}${ckRow('server',t('ckServer'))}</div>
    <span class="sub" id="ck-note" style="font-size:11px">${isDemo?t('demoNote').trim():''}</span>
    <div id="verdict" style="border-radius:14px;padding:10px 12px;font-size:13px;background:#EFE6D8">${t('ckRunning')}</div>
    <label class="fact" style="display:flex;align-items:center;gap:10px;cursor:pointer"><input type="checkbox" id="mjoin" ${mission?'checked':''} style="width:22px;height:22px;accent-color:#B4532E;flex:none"><span style="min-width:0"><b style="font-size:13px">${t('missionJoin')}</b><small style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(missionName(mission||mt.main.id))}</small></span></label>
    <label for="memo" style="font-size:13px;font-weight:700">${t('memo')} <span style="font-weight:400;color:#7A6352">${t('optional',LIM('memo'))}</span></label>
    <input id="memo" class="inp" maxlength="${LIM('memo')}" placeholder="${esc(t('memoPh',pName(PETS[camPet])))}" oninput="document.getElementById('mCnt').textContent=this.value.length+'/${LIM('memo')}'">
    <div class="cnt" id="mCnt">0/${LIM('memo')}</div>
    <div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-size:13px;font-weight:700">${t('tagsLabel')} <span style="font-weight:400;color:#7A6352">${t('tagsHint',LIM('tag'))}</span></span><span class="cnt" id="tagCnt">0/3</span></div>
    <div id="tagbox" class="tagwrap"></div>
    <div style="display:flex;gap:8px"><div style="flex:1;position:relative"><span style="position:absolute;left:14px;top:13px;color:#7A6352;font-size:15px">#</span><input id="tagIn" class="inp" style="padding-left:28px" maxlength="${LIM('tag')}" placeholder="${esc(t('tagPh'))}" oninput="this.value=cleanTag(this.value);document.getElementById('tagInCnt').textContent=this.value.length+'/${LIM('tag')}'" onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomTag()}"></div><button class="btn sec" style="height:48px;flex:none" onclick="addCustomTag()">${t('tagAdd')}</button></div>
    <div class="cnt" id="tagInCnt">0/${LIM('tag')}</div>
    <div style="position:sticky;bottom:0;display:flex;flex-direction:column;gap:6px;background:#F7F1E8;padding-top:6px;box-shadow:0 -10px 14px #F7F1E8">
      <button class="btn sec" id="altBtn" style="display:none;align-items:center;justify-content:center" onclick="postShot(${jsArg(tm)}, true)">${t('askReview')}</button>
      <button class="btn pri" id="postBtn" disabled onclick="postShot(${jsArg(tm)})">${t('record')}</button>
    </div>
  </div>`);
  drawTags(); runChecks(shot);
};
window.postShot = function(tm, forceReview){
  if(!CK || CK.level==='run') return;
  if(!forceReview && (CK.level==='block'||CK.level==='nopet')) return;
  const memo = ((document.getElementById('memo')||{}).value || '').trim().slice(0,LIM('memo'));
  const joined = (document.getElementById('mjoin')||{}).checked;
  const status = (forceReview || CK.level==='review') ? 'pending' : 'ok';
  const now = new Date(S.shotAt||Date.now());
  mine.push({pet:camPet, y:TODAY.y, m:TODAY.m, d:TODAY.d, src:shot, memo, tags:camTags.slice(), time:tm, min:now.getHours()*60+now.getMinutes(), ts:Date.now(),
    status, mission: joined ? (S.camMission || missionFor(T0, camPet).main.id) : null, check:{level:forceReview?'nopet':CK.level, reasons:CK.reasons, scores:CK.scores}});
  if(CK.hash){ HASHES.push(CK.hash); HASHES=HASHES.slice(-60); lsSet('petograph_hashes', HASHES); }
  saveMine(); clearInterval(ckTimer); S.camMission=null; closeLayer(); S.pet=camPet; S.y=TODAY.y; S.m=TODAY.m; go('cal');
  toast(status==='pending' ? t('recordPending') : t('recorded'));
};
function sightReview(isDemo){
  const kinds=t('sightKinds'); S.sightKind = S.sightKind||0;
  layer(`<div class="review" role="dialog" aria-label="${t('sightTitle')}">
    <div style="display:flex;align-items:center;justify-content:space-between"><button class="ic" aria-label="${t('retake')}" onclick="openCam('sight',${jsArg(S.sightFor)})"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3B2A20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><b style="font-size:17px;color:#C2410C">${t('sightTitle')}</b><span style="width:44px"></span></div>
    <div class="polar"><div class="img zin" onclick="zoom(shot)">${img(shot,'',800)}</div></div>
    <div class="checks">${ckRow('time',t('ckTime'))}${ckRow('pet',t('ckPet'))}${ckRow('safe',t('ckSafe'))}${ckRow('dup',t('ckDup'))}${ckRow('server',t('ckServer'))}</div>
    <span class="sub" id="ck-note" style="font-size:11px">${isDemo?t('demoNote').trim():''}</span>
    <div id="verdict" style="border-radius:14px;padding:10px 12px;font-size:13px;background:#EFE6D8">${t('ckRunning')}</div>
    <div class="tagwrap">${kinds.map((k,i)=>`<button type="button" class="tg ${S.sightKind===i?'on':''}" onclick="S.sightKind=${i};document.querySelectorAll('.review .tagwrap .tg').forEach((b,n)=>b.classList.toggle('on',n===${i}))">${esc(k)}</button>`).join('')}</div>
    <div class="fld"><label for="sp">${t('sightPlace')}</label><input id="sp" class="inp" maxlength="30" placeholder="${esc(t('sightPlacePh'))}"></div>
    <div class="fld"><label for="sn">${t('sightNote')}</label><input id="sn" class="inp" maxlength="${LIM('comment')}"></div>
    <div style="position:sticky;bottom:0;background:#F7F1E8;padding-top:6px;box-shadow:0 -10px 14px #F7F1E8;display:flex;flex-direction:column;gap:6px"><button class="btn sec" id="altBtn" style="display:none" onclick="sendSight(true)">${t('askReview')}</button><button class="btn" id="postBtn" style="background:#C2410C;color:#fff" disabled onclick="sendSight()">${t('sightSend')}</button></div>
  </div>`);
  runChecks(shot);
}
function sendSight(force){
  if(!CK || CK.level==='run') return; if(!force && (CK.level==='block'||CK.level==='nopet')) return;
  const place=((document.getElementById('sp')||{}).value||'').trim(); if(!place){ toast(t('lostNeedPlace')); return; }
  const s={kind:S.sightKind||0, place, note:((document.getElementById('sn')||{}).value||'').trim(), ts:Date.now(), photo:shot};
  if(S.sightFor==='ex'){ EX_SIGHT.unshift({...s, mins:1}); lsSet('petograph_exsight', EX_SIGHT.map(x=>({...x, photo: x.photo && x.photo.startsWith('data:') ? null : x.photo}))); }
  else if(LOST){ LOST.sightings.unshift(s); try{ saveLost(); }catch(e){} }
  clearInterval(ckTimer); const which=S.sightFor; closeLayer(); toast(t('sightSent')); openLostDetail(which==='ex'?'ex':'mine');
}


/* =========================================================
   v9 — 미션 1일 1개(유저별 랜덤), 실종 알림 슬라이드, 전단 3종, 언어 즉시 전환
   ========================================================= */
Object.assign(D.ko, {
  myMission:n=>`오늘 ${n}의 미션`, missionReroll:'다른 미션으로 바꾸기 (하루 1번)', missionRerolled:'오늘은 이미 한 번 바꿨어요', missionLog:'지난 미션 기록', missionLogDesc:'미션은 매일 사람마다 다르게 하나씩 정해져요. 반려동물 종류에 맞는 미션만 나와요.', missionNone:'아직 참여한 미션이 없어요',
  posterStyle:'전단 디자인', posterStyles:['또렷하게','인쇄용 고대비','필름 감성'], pLastPlace:'마지막으로 본 곳', pLastTime:'잃어버린 때', pFooter:'보셨다면 PETOGRAPH 앱 \'찾아요\'에서 알려 주세요',
  posterPreview:'전단 시안 미리보기', langToggle:'English'
});
Object.assign(D.en, {
  myMission:n=>`${n}'s mission today`, missionReroll:'Swap for another mission (once a day)', missionRerolled:'You already swapped today', missionLog:'Mission history', missionLogDesc:'Each person gets one random mission a day, matched to their pet type.', missionNone:'No missions completed yet',
  posterStyle:'Poster style', posterStyles:['Clear','High contrast','Film'], pLastPlace:'Last seen at', pLastTime:'Went missing', pFooter:'Seen this pet? Let us know in the PETOGRAPH app',
  posterPreview:'Poster preview', langToggle:'한국어'
});

/* ---------- 미션: 유저별 · 날짜별 랜덤 1개 ---------- */
const DOG_ONLY = new Set(['walk','sniff','shake','tug','ball','trick','drive','cafe']);
const CAT_ONLY = new Set(['whiskers','box','hunt','groom']);
let UID = lsGet('petograph_uid', null); if(!UID){ UID = Math.random().toString(36).slice(2,10); lsSet('petograph_uid', UID); }
let REROLL = lsGet('petograph_reroll', {});
function hstr(s){ let h=2166136261; for(const c of String(s)){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return h>>>0; }
function dayKey(d){ return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`; }
function missionPool(petKey){
  const p = PETS[petKey] || {type:'dog'}; const bd = parseD(p.birth);
  return MISSIONS.filter(m => !(p.type==='cat' && DOG_ONLY.has(m.id)) && !(p.type!=='cat' && CAT_ONLY.has(m.id)) && m.id!=='holiday' && (m.id!=='cake' || (bd && bd.getMonth()===T0.getMonth() && bd.getDate()===T0.getDate())));
}
function missionPick(petKey, date, salt){
  const pool = missionPool(petKey); let i = hstr(UID+'|'+petKey+'|'+dayKey(date)+'|'+(salt||'')) % pool.length;
  const y = new Date(date); y.setDate(y.getDate()-1); const yi = hstr(UID+'|'+petKey+'|'+dayKey(y)+'|') % pool.length;
  if(!salt && i===yi) i=(i+1)%pool.length;
  return pool[i];
}
function missionFor(date, petKey){
  petKey = petKey || S.pet; const key = petKey+'|'+dayKey(date);
  const m = REROLL[key] ? MISSION_BY_ID[REROLL[key]] : missionPick(petKey, date);
  return { main:m, bonus:m };
}
function rerollMission(){
  const key = S.pet+'|'+dayKey(T0);
  if(REROLL[key]){ toast(t('missionRerolled')); return; }
  const cur = missionFor(T0).main; let m = missionPick(S.pet, T0, 'r'); let n=0; while(m.id===cur.id && n<5){ m = missionPick(S.pet, T0, 'r'+(++n)); }
  REROLL[key] = m.id; lsSet('petograph_reroll', REROLL); render();
}
function missionDoneToday(){ const id=missionFor(T0).main.id; return mine.some(e=>e.pet===S.pet&&e.y===TODAY.y&&e.m===TODAY.m&&e.d===TODAY.d&&e.mission===id); }
function missionCard(){
  const m = missionFor(T0).main, done = missionDoneToday(), rer = !!REROLL[S.pet+'|'+dayKey(T0)];
  return `<div class="mcard">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px"><span class="pill" style="background:#3B2A20;color:#FFFBF5;min-width:0;overflow:hidden;text-overflow:ellipsis">${esc(t('myMission',pName(PETS[S.pet])))}</span>${done?`<span class="pill" style="background:#DDEFE3;color:#1F5C38;flex:none">✓ ${t('missionDoneToday')}</span>`:''}</div>
    <div style="display:flex;align-items:center;gap:10px">
      <div class="serif" style="flex:1;min-width:0;font-size:21px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(tr(m.name))}</div>
      <button class="btn pri" style="height:42px;flex:none;padding:0 14px" onclick="S.camMission=${jsArg(m.id)};openCam()">${t('missionShoot')}</button>
    </div>
    <div style="display:flex;gap:12px;margin-top:6px">${rer?'':`<button style="border:0;background:none;padding:0;font-size:12px;color:#7A6352;text-decoration:underline;min-height:32px" onclick="rerollMission()">${t('missionReroll')}</button>`}<button style="border:0;background:none;padding:0;font-size:12px;color:#7A6352;text-decoration:underline;min-height:32px" onclick="openMissions()">${t('missionLog')}</button></div>
  </div>`;
}
function openMissions(){
  const done = mine.filter(e=>e.mission && e.status!=='rejected').slice().reverse();
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('missionLog')}">
    <div style="display:flex;justify-content:space-between;align-items:center"><h3>${t('missionLog')}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <p class="sub" style="margin:6px 0 12px;line-height:1.5">${t('missionLogDesc')}</p>
    ${done.length?`<div class="picks">${done.map(e=>`<button type="button" onclick="zoom(${jsArg(e.src)})" style="position:relative">${img(e.src,'',200)}<span style="position:absolute;left:3px;right:3px;bottom:3px;background:rgba(59,42,32,.85);color:#fff;font-size:9px;border-radius:6px;padding:2px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(missionName(e.mission))}</span></button>`).join('')}</div>`:`<p class="sub">${t('missionNone')}</p>`}
  </div></div>`);
}

/* ---------- 실종 알림: 여러 개면 5초마다 자동 넘김 + 손으로 밀기 ---------- */
const EX_LOSTS = [EX_LOST, { id:'ex2', name:{ko:'레오',en:'Leo'}, type:'cat', breed:{ko:'치즈태비',en:'Orange tabby'}, photo:'n2', km:2.4, mins:210,
  place:{ko:'연남동 경의선숲길',en:'Gyeongui Line Forest Park, Yeonnam-dong'}, feats:{ko:['치즈 털','방울 목걸이','사람을 좋아해요'],en:['Orange fur','Bell collar','Friendly with people']}, sightings:[] }];
let EX_SIGHTS = lsGet('petograph_exsights', {});
function homeTop(){
  const slides = [];
  if(LOST && PETS[LOST.pet]){ const p=PETS[LOST.pet];
    slides.push(`<button class="lostbar" onclick="openLostDetail('mine')"><div class="lav">${img(avatarOf(LOST.pet),'',100)}</div><span style="flex:1;min-width:0;text-align:left"><b class="one">${esc(t('lostBanner',pName(p),t('lostSince',minsSince(LOST.since))))}</b><span class="one" style="opacity:.9;font-size:12px">${esc(LOST.place)}</span></span><span style="font-size:18px">›</span></button>`); }
  EX_LOSTS.forEach(x=>slides.push(`<button class="lostbar soft" onclick="openLostDetail(${jsArg(x.id)})"><div class="lav">${img(x.photo,'',100)}</div><span style="flex:1;min-width:0;text-align:left"><b class="one">${esc(t('lostNear',tr(x.name),x.km))}</b><span class="one" style="font-size:12px">${t('exampleTag')} · ${esc(tr(x.place))} · ${t('lostSince',x.mins)}</span></span><span style="font-size:18px">›</span></button>`));
  const car = `<div class="lostcar"><div class="lc-track" id="lctrack">${slides.map(s=>`<div class="lc-slide">${s}</div>`).join('')}</div>${slides.length>1?`<div class="lc-dots" id="lcdots">${slides.map((_,i)=>`<span class="${i===0?'on':''}"></span>`).join('')}</div>`:''}</div>`;
  return car + missionCard();
}
let LC = {timer:null, pauseUntil:0};
function initCarousel(){
  clearInterval(LC.timer); const tr_=document.getElementById('lctrack'); if(!tr_) return;
  const n = tr_.children.length; if(n<2) return;
  const idx = ()=>Math.round(tr_.scrollLeft / tr_.clientWidth);
  const dots = ()=>{ const d=document.getElementById('lcdots'); if(d) [...d.children].forEach((s,i)=>s.classList.toggle('on', i===idx())); };
  tr_.addEventListener('scroll', ()=>{ clearTimeout(tr_._t); tr_._t=setTimeout(dots,80); }, {passive:true});
  ['pointerdown','touchstart','wheel'].forEach(ev=>tr_.addEventListener(ev, ()=>{ LC.pauseUntil = Date.now()+8000; }, {passive:true}));
  LC.timer = setInterval(()=>{ if(!document.body.contains(tr_)){ clearInterval(LC.timer); return; } if(Date.now()<LC.pauseUntil || document.hidden) return;
    const next = (idx()+1)%n; tr_.scrollTo({left: next*tr_.clientWidth, behavior:'smooth'}); }, 5000);
}
const __render = render;
window.render = function(){ __render(); initCarousel(); };
function openLostDetail(which){
  const ex = which!=='mine'; const X = ex ? (EX_LOSTS.find(e=>e.id===which)||EX_LOST) : null;
  if(!ex && !LOST) return;
  const name = ex ? tr(X.name) : pName(PETS[LOST.pet]);
  const photo = ex ? X.photo : avatarOf(LOST.pet);
  const place = ex ? tr(X.place) : LOST.place;
  const feats = ex ? tr(X.feats) : LOST.feats;
  const mins = ex ? X.mins : minsSince(LOST.since);
  const sights = ex ? (EX_SIGHTS[X.id]||[]).concat((X.sightings||[]).map(s=>({kind:s.kind, place:tr(s.place), note:tr(s.note), mins:s.mins, photo:s.photo}))) : LOST.sightings;
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('lostDetail')}">
    <div style="display:flex;justify-content:space-between;align-items:center"><span class="pill" style="background:#C2410C;color:#fff;font-size:12px;padding:6px 10px">${t('lostDetail')} · ${t('lostSince',mins)}${ex?' · '+t('exampleTag'):''}</span><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <div style="display:flex;gap:12px;align-items:center;margin-top:12px"><div class="zin" style="width:96px;height:96px;border-radius:16px;overflow:hidden;flex:none" onclick="zoom(${jsArg(photo)})">${img(photo,'',300)}</div>
      <div style="min-width:0"><b class="serif" style="font-size:22px">${esc(name)}</b><div class="sub">${esc(place)}</div><div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px">${(feats||[]).map(f=>`<span class="pill" style="background:#FBE3D6;color:#8F2D07">${esc(f)}</span>`).join('')}</div></div></div>
    <h4 style="margin:16px 0 8px;font-size:15px" class="serif">${t('sightings')} (${sights.length})</h4>
    ${sights.length?sights.map((s,i)=>`<div class="sight"><span class="pill" style="background:#9A6700;color:#fff">${sights.length-i}</span>${s.photo?`<div class="zin" style="width:48px;height:48px;border-radius:10px;overflow:hidden;flex:none" onclick="zoom(${jsArg(s.photo)})">${img(s.photo,'',120)}</div>`:''}<div style="min-width:0;flex:1"><b style="font-size:13px">${esc(s.place)}</b><div class="sub one">${t('lostSince',s.mins||minsSince(s.ts))} · ${esc(t('sightKinds')[s.kind]||'')}${s.note?' · '+esc(s.note):''}</div></div>${s.lat!=null?`<a class="kmini" href="${kakaoLink(s.place, s.lat, s.lng)}" target="_blank" rel="noopener" aria-label="${esc(s.place)} ${t('openKakao')}">${KAKAO_ICON}</a>`:''}</div>`).join(''):`<p class="sub">${t('noSightings')}</p>`}
    <div style="display:flex;gap:8px;margin-top:14px"><button class="btn" style="flex:1;background:#C2410C;color:#fff" onclick="openCam('sight',${jsArg(which)})">${t('iSaw')}</button>
      ${ex?'':`<button class="btn sec" style="flex:1" onclick="LOST=null;saveLost();closeLayer();render();toast(${jsArg(t('foundMsg'))})">${t('found')}</button>`}</div>
    ${ex?'':`<button class="btn sec" style="width:100%;margin-top:8px" onclick="showPoster()">${t('posterAgain')}</button>`}
  </div></div>`);
}

function sendSight(force){
  if(!CK || CK.level==='run') return; if(!force && (CK.level==='block'||CK.level==='nopet')) return;
  const place=((document.getElementById('sp')||{}).value||'').trim(); if(!place){ toast(t('lostNeedPlace')); return; }
  const s={kind:S.sightKind||0, place, note:((document.getElementById('sn')||{}).value||'').trim(), ts:Date.now(), photo:shot, lat:S.sightLL?S.sightLL.lat:null, lng:S.sightLL?S.sightLL.lng:null};
  const which=S.sightFor;
  if(which && which!=='mine'){ const id = which; (EX_SIGHTS[id]=EX_SIGHTS[id]||[]).unshift({...s, mins:1}); lsSet('petograph_exsights', Object.fromEntries(Object.entries(EX_SIGHTS).map(([k,v])=>[k, v.map(x=>({...x, photo: x.photo && x.photo.startsWith('data:') ? null : x.photo}))]))); }
  else if(LOST){ LOST.sightings.unshift(s); try{ saveLost(); }catch(e){} }
  clearInterval(ckTimer); closeLayer(); toast(t('sightSent')); openLostDetail(which && which!=='mine' ? which : 'mine');
}

/* ---------- 프로필: 안심 인식표는 숨김(코드는 보관) ---------- */
function meExtras(k){
  return `<div class="box"><h3>${t('family')}</h3>
    <div style="display:flex;align-items:center;gap:8px">${FAMILY.map(f=>`<div class="famav" title="${esc(tr(f.name))}" style="${f.pending?'opacity:.45':''}">${esc(tr(f.name)).slice(0,1)}</div>`).join('')}<span class="sub" style="flex:1;margin-left:4px">${t('familyDesc')}</span></div>
    <button class="btn sec" style="width:100%;margin-top:12px;height:44px" onclick="openFamily()">${t('family')}</button></div>
  <div class="box" style="border-color:#F2C6AE"><h3 style="color:#8F2D07">${t('lostDetail')}</h3>
    <button class="btn" style="width:100%;background:#C2410C;color:#fff" onclick="${LOST&&LOST.pet===k?`openLostDetail('mine')`:`openLostForm(${jsArg(k)})`}">${LOST&&LOST.pet===k?esc(t('lostBanner',pName(PETS[k]),t('lostSince',minsSince(LOST.since)))):t('lostBtn')}</button></div>`;
}

/* ---------- 전단: 글자가 또렷하게 · 디자인 3종 ---------- */
async function ensureFonts(pairs){
  try{ await Promise.all(pairs.map(([f,txt])=>document.fonts.load(f, txt||'가'))); await document.fonts.ready; }catch(e){}
}
function chip(x, text, cx, cy, h, fg, bg, border){
  x.font = `700 ${Math.round(h*0.48)}px 'Noto Sans KR', sans-serif`; const w = x.measureText(text).width + h*0.9;
  x.fillStyle=bg; x.beginPath(); x.roundRect(cx,cy,w,h,h/2); x.fill(); if(border){ x.strokeStyle=border; x.lineWidth=3; x.stroke(); }
  x.fillStyle=fg; x.textBaseline='middle'; x.fillText(text, cx+h*0.45, cy+h/2+1); x.textBaseline='alphabetic'; return w;
}
function fitText(x, text, maxW, font, size, min){ let s=size; x.font=font.replace('{s}',s); while(x.measureText(text).width>maxW && s>min){ s-=2; x.font=font.replace('{s}',s); } let tx=text; if(x.measureText(tx).width>maxW){ while(tx.length && x.measureText(tx+'…').width>maxW) tx=tx.slice(0,-1); tx+='…'; } return tx; }
async function buildPosterCanvas(L, tpl){
  tpl = tpl||0; const p = PETS[L.pet]; const nm = pName(p); const head = t('posterHead',p.type);
  const feats = (L.feats||[]).slice(0,3); const when = `${fmtDate(L.date)} · ${L.when}`;
  const allText = [head, nm, kindText(p), L.place, when, feats.join(''), t('pLastPlace'), t('pLastTime'), t('pFooter'), 'PETGRAPH'].join('');
  await ensureFonts([["900 100px 'Noto Sans KR'", allText],["700 60px 'Noto Sans KR'", allText],["500 40px 'Noto Sans KR'", allText],["700 90px 'Gowun Batang'", allText]]);
  const W=1080, H=1500; const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  const photo = await loadImg(avatarOf(L.pet) || L.photo); const M=70;
  const infoRows = (y, labelC, valC)=>{ [[t('pLastPlace'),L.place],[t('pLastTime'),when]].forEach(([l,v],i)=>{ const yy=y+i*118;
      x.fillStyle=labelC; x.font="500 32px 'Noto Sans KR', sans-serif"; x.fillText(l, M, yy);
      x.fillStyle=valC; const tv = fitText(x, v, W-M*2, "700 {s}px 'Noto Sans KR', sans-serif", 54, 40); x.fillText(tv, M, yy+62); }); };
  if(tpl===0){ // 또렷하게
    x.fillStyle='#FFFFFF'; x.fillRect(0,0,W,H);
    x.fillStyle='#C2410C'; x.fillRect(0,0,W,210); x.fillStyle='#fff'; x.textAlign='center'; x.font="900 108px 'Noto Sans KR', sans-serif"; x.fillText(head, W/2, 145); x.textAlign='left';
    cover(x, photo, 0, 210, W, 640, 0);
    x.fillStyle='#1E1611'; const tn = fitText(x, nm, 560, "900 {s}px 'Noto Sans KR', sans-serif", 104, 60); x.fillText(tn, M, 965);
    x.fillStyle='#6B5444'; x.font="500 38px 'Noto Sans KR', sans-serif"; x.textAlign='right'; x.fillText(fitText(x, kindText(p), 380, "500 {s}px 'Noto Sans KR', sans-serif", 38, 28), W-M, 955); x.textAlign='left';
    let cx=M; feats.forEach(f=>{ cx += chip(x, f, cx, 1000, 64, '#8F2D07', '#FBE3D6') + 14; });
    infoRows(feats.length?1130:1060, '#6B5444', '#1E1611');
    x.fillStyle='#F3ECE3'; x.fillRect(0,H-130,W,130); x.fillStyle='#3B2A20'; x.font="700 34px 'Noto Sans KR', sans-serif"; x.fillText(fitText(x,t('pFooter'),W-M*2-330,"700 {s}px 'Noto Sans KR', sans-serif",34,24), M, H-52);
    drawWordmark(x, W-M, H-50, 40);
  } else if(tpl===1){ // 인쇄용 고대비
    x.fillStyle='#FFFFFF'; x.fillRect(0,0,W,H);
    x.fillStyle='#FFD400'; x.fillRect(0,0,W,230); x.fillStyle='#000'; x.textAlign='center'; x.font="900 116px 'Noto Sans KR', sans-serif"; x.fillText(head, W/2, 158); x.textAlign='left';
    x.fillStyle='#000'; x.fillRect(0,230,W,8); cover(x, photo, 0, 238, W, 620, 0); x.fillRect(0,858,W,8);
    x.fillStyle='#000'; x.font="900 110px 'Noto Sans KR', sans-serif"; x.fillText(fitText(x,nm,600,"900 {s}px 'Noto Sans KR', sans-serif",110,60), M, 990);
    x.font="700 40px 'Noto Sans KR', sans-serif"; x.textAlign='right'; x.fillText(fitText(x,kindText(p),360,"700 {s}px 'Noto Sans KR', sans-serif",40,28), W-M, 975); x.textAlign='left';
    let cx=M; feats.forEach(f=>{ cx += chip(x, f, cx, 1025, 64, '#000', '#fff', '#000') + 14; });
    infoRows(feats.length?1150:1080, '#333', '#000');
    x.fillStyle='#000'; x.fillRect(0,H-130,W,130); x.fillStyle='#FFD400'; x.font="700 34px 'Noto Sans KR', sans-serif"; x.fillText(fitText(x,t('pFooter'),W-M*2-330,"700 {s}px 'Noto Sans KR', sans-serif",34,24), M, H-52);
    drawWordmark(x, W-M, H-50, 40, '#fff');
  } else { // 필름 감성 (읽기 쉬운 굵은 글씨 유지)
    x.fillStyle='#F7F1E8'; x.fillRect(0,0,W,H);
    x.fillStyle='#C2410C'; x.textAlign='center'; x.font="900 96px 'Noto Sans KR', sans-serif"; x.fillText(head, W/2, 140); x.textAlign='left';
    x.save(); x.translate(W/2, 560); x.rotate(-0.025); x.fillStyle='#fff'; x.shadowColor='rgba(59,42,32,.25)'; x.shadowBlur=30; x.fillRect(-420,-350,840,780); x.shadowBlur=0; cover(x, photo, -390, -320, 780, 640, 0);
    x.fillStyle='#3B2A20'; x.font="700 72px 'Gowun Batang', serif"; x.textAlign='center'; x.fillText(fitText(x,nm,700,"700 {s}px 'Gowun Batang', serif",72,48), 0, 400); x.restore(); x.textAlign='left';
    x.fillStyle='#6B5444'; x.font="500 38px 'Noto Sans KR', sans-serif"; x.textAlign='center'; x.fillText(fitText(x,kindText(p),W-M*2,"500 {s}px 'Noto Sans KR', sans-serif",38,28), W/2, 1050); x.textAlign='left';
    if(feats.length){ x.font="700 31px 'Noto Sans KR'"; const ws=feats.map(f=>x.measureText(f).width+58+14); let cx=(W-ws.reduce((a,b)=>a+b,0)+14)/2; feats.forEach((f,i)=>{ chip(x, f, cx, 1080, 64, '#fff', '#B4532E'); cx+=ws[i]; }); }
    infoRows(1215, '#7A6352', '#3B2A20');
    x.fillStyle='#E8DCCB'; x.fillRect(M, H-120, W-M*2, 3); x.fillStyle='#7A6352'; x.font="500 30px 'Noto Sans KR', sans-serif"; x.fillText(fitText(x,t('pFooter'),W-M*2-330,"500 {s}px 'Noto Sans KR', sans-serif",30,22), M, H-55);
    drawWordmark(x, W-M, H-52, 40);
  }
  return c;
}
let POSTER_TPL = 0, POSTER_L = null;
async function showPoster(L){
  POSTER_L = L || POSTER_L || LOST; if(!POSTER_L) return;
  try{
    const c = await buildPosterCanvas(POSTER_L, POSTER_TPL); const url=c.toDataURL('image/png');
    let blob=null; try{ blob=await new Promise(r=>c.toBlob(r,'image/png')); }catch(e){}
    const file = blob ? new File([blob],'petograph-lost.png',{type:'image/png'}) : null; window.__lastImg={file,url,name:'petograph-lost.png'};
    const canShare = !!(file && navigator.canShare && navigator.canShare({files:[file]}));
    layer(`<div class="dim" style="z-index:40" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('poster')}">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>${t('poster')}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
      <div style="display:flex;gap:6px;margin-bottom:10px">${t('posterStyles').map((s,i)=>`<button class="chip ${POSTER_TPL===i?'on':''}" onclick="POSTER_TPL=${i};showPoster()">${s}</button>`).join('')}</div>
      <img src="${url}" alt="" class="zin" onclick="zoom(${jsArg('')}||window.__lastImg.url)" style="width:100%;border-radius:12px;box-shadow:0 6px 18px rgba(59,42,32,.15);display:block">
      <div style="display:flex;gap:8px;margin-top:12px">${canShare?`<button class="btn pri" style="flex:1" onclick="shareLastImg()">${t('shareImg')}</button>`:''}<a class="btn ${canShare?'sec':'pri'}" style="flex:1;display:flex;align-items:center;justify-content:center;text-decoration:none;${canShare?'color:#3B2A20':''}" href="${url}" download="petograph-lost.png">${t('saveImg')}</a></div>
      <p class="sub" style="font-size:11px;text-align:center;margin:8px 0 0">${t('longPress')}</p>
    </div></div>`);
  }catch(e){ toast(t('imgFail')); }
}
async function submitLost(){
  const place=(document.getElementById('lf-place')||{}).value||''; if(!place.trim()){ toast(t('lostNeedPlace')); return; }
  LOST = {pet:LF.pet, feats:LF.feats.slice(), place:place.trim(), when:t('lostWhens')[LF.when], since:Date.now(), date:`${TODAY.y}-${String(TODAY.m+1).padStart(2,'0')}-${String(TODAY.d).padStart(2,'0')}`, sightings:[]};
  saveLost(); LF=null; S.tab='feed'; render(); toast(t('lostSent')); showPoster(LOST);
}
const __zoom = zoom;
window.zoom = function(src){ if(!src && window.__lastImg) src = window.__lastImg.url; return __zoom(src); };

/* ---------- 언어: 누르면 바로 다시 그려서 전부 바뀌게 ---------- */
function setLang(l){
  try{ localStorage.setItem('petograph_lang', l); sessionStorage.setItem('petograph_tab', S.tab); }catch(e){}
  const u = new URL(location.href); u.searchParams.delete('lang'); location.replace(u.toString());
}
const __applyStatic = applyStatic;
window.applyStatic = function(){ __applyStatic(); const b=document.getElementById('hb-lang'); if(b){ b.textContent = LANG==='ko'?'EN':'한'; b.setAttribute('aria-label', t('langToggle')); } };

/* ---------- 시작 ---------- */
try{ const tb=sessionStorage.getItem('petograph_tab'); if(tb){ S.tab=tb; sessionStorage.removeItem('petograph_tab'); } }catch(e){}
try{ const q=new URLSearchParams(location.search);
  if(q.get('family')) setTimeout(()=>toast(t('inviteOpened')), 600);
  if(q.get('poster')) setTimeout(()=>showPoster({pet:'kongi', feats:t('lostFeats').filter((_,i)=>[0,3,6].includes(i)), place:LANG==='ko'?'망원한강공원 2번 출입구':'Gate 2, Mangwon Hangang Park', when:t('lostWhens')[2], since:Date.now(), date:`${TODAY.y}-${String(TODAY.m+1).padStart(2,'0')}-${String(TODAY.d).padStart(2,'0')}`, sightings:[]}), 300);
}catch(e){}

/* =========================================================
   v10 — PC 3단 화면, 전단 1종 정리, 휴대폰으로 찍기 QR
   ========================================================= */
Object.assign(D.ko, { shootLbl:'지금 찍기', shootPhone:'휴대폰으로 찍기', shootPhoneDesc:'QR을 휴대폰 카메라로 비추면 바로 촬영 화면이 열려요. 반려동물 사진은 휴대폰으로 찍는 게 가장 잘 나와요.', shootHere:'이 컴퓨터 카메라로 찍기', calBig:'달력 크게 보기', nearLost:'근처 실종 소식', qrFail:'QR을 불러오지 못했어요. 휴대폰에서 아래 주소로 들어와 주세요.' });
Object.assign(D.en, { shootLbl:'Take a photo', shootPhone:'Shoot with your phone', shootPhoneDesc:'Point your phone camera at the QR code to open the camera screen. Pet photos come out best on a phone.', shootHere:'Use this computer’s camera', calBig:'Open full calendar', nearLost:'Missing pets nearby', qrFail:"Couldn't load the QR code. Open this address on your phone." });

const isDesk = ()=> window.matchMedia && window.matchMedia('(min-width:1100px)').matches;

/* 홈 상단: PC에서는 오른쪽 패널로 옮기니 가운데에서는 빼요 */
const __homeTop = homeTop;
window.homeTop = function(){ return isDesk() ? '' : __homeTop(); };

/* 왼쪽: 내 아이 + 이번 달 달력 */
function deskLeft(){
  const k=S.pet, p=PETS[k]; const y=TODAY.y, m=TODAY.m;
  const first=new Date(y,m,1).getDay(), days=new Date(y,m+1,0).getDate(); let g='';
  for(let i=0;i<first;i++) g+='<div class="cell blank"></div>';
  for(let d=1; d<=days; d++){ const e=entriesFor(k,y,m,d); const td=d===TODAY.d, fut=d>TODAY.d;
    g += e.length ? `<button class="cell has ${td?'today':''} ${e.some(x=>x.mission)?'mis':''}" onclick="S.y=${y};S.m=${m};openDay(${d})" aria-label="${t('cellLabel',m,d,e.length)}">${img(e[0].src,'',120)}<span class="d">${d}</span>${e.length>1?`<span class="n">${e.length}</span>`:''}</button>`
                  : `<div class="cell ${fut?'future':''} ${td?'today':''}"><span class="d">${d}</span></div>`; }
  const sk=streak(k), td=togetherDays(p), ms=monthStats(k,y,m);
  return `<div class="box" style="margin:0 0 14px">
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${Object.keys(PETS).map(x=>`<button class="chip ${S.pet===x?'on':''}" style="height:34px" onclick="S.pet=${jsArg(x)};render()">${esc(pName(PETS[x]))}</button>`).join('')}</div>
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px"><div style="width:54px;height:54px;border-radius:27px;overflow:hidden;flex:none;box-shadow:0 0 0 2px #B4532E">${img(avatarOf(k),'',160)}</div>
      <div style="min-width:0"><b class="serif" style="font-size:19px">${esc(pName(p))}</b><div class="sub one">${td!=null?t('together',td)+' · ':''}${t('streakNow',sk)}</div></div></div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px"><b class="serif" style="font-size:16px">${t('month',y,m)}</b><span class="sub">${t('monthStat',ms.c,ms.dd)}</span></div>
    <div class="wk" style="padding:0">${t('wk').map((w,i)=>`<span ${i===0?'style="color:#B4532E"':''}>${w}</span>`).join('')}</div>
    <div class="grid" style="padding:0;gap:3px">${g}</div>
    <div class="cal-legend" style="padding:8px 0 0"><i></i>${LANG==='ko'?'미션으로 찍은 사진':'Mission photo'}</div>
    <div style="display:flex;gap:6px;margin-top:12px"><button class="btn sec" style="flex:1;height:40px;font-size:13px" onclick="S.y=TODAY.y;S.m=TODAY.m;go('cal')">${t('calBig')}</button><button class="btn sec" style="flex:1;height:40px;font-size:13px" onclick="S.y=TODAY.y;S.m=TODAY.m;openReport()">${t('report')}</button></div>
  </div>`;
}
/* 오른쪽: 오늘의 미션 + 실종 소식 */
function deskRight(){
  const items=[];
  if(LOST && PETS[LOST.pet]) items.push(`<button class="lostbar" style="width:100%;margin:0 0 8px" onclick="openLostDetail('mine')"><div class="lav">${img(avatarOf(LOST.pet),'',100)}</div><span style="flex:1;min-width:0;text-align:left"><b class="one">${esc(t('lostBanner',pName(PETS[LOST.pet]),t('lostSince',minsSince(LOST.since))))}</b><span class="one" style="font-size:12px;opacity:.9">${esc(LOST.place)}</span></span></button>`);
  EX_LOSTS.forEach(x=>items.push(`<button class="lostbar soft" style="width:100%;margin:0 0 8px" onclick="openLostDetail(${jsArg(x.id)})"><div class="lav">${img(x.photo,'',100)}</div><span style="flex:1;min-width:0;text-align:left"><b class="one">${esc(t('lostNear',tr(x.name),x.km))}</b><span class="one" style="font-size:12px">${t('exampleTag')} · ${esc(tr(x.place))}</span></span></button>`));
  return `${missionCard()}
    <div class="box" style="margin:0 0 14px"><h3 style="margin:0 0 10px;font:700 16px 'Gowun Batang',serif">${t('nearLost')}</h3>${items.join('')}</div>`;
}
const __render2 = window.render;
window.render = function(){
  __render2();
  const dl=document.getElementById('dl'), dr=document.getElementById('dr');
  if(isDesk()){ if(dl) dl.innerHTML=deskLeft(); if(dr) dr.innerHTML=deskRight(); }
  else { if(dl) dl.innerHTML=''; if(dr) dr.innerHTML=''; }
};
let __wasDesk = isDesk();
window.addEventListener('resize', ()=>{ const d=isDesk(); if(d!==__wasDesk){ __wasDesk=d; render(); } });

/* 찍기 버튼: 휴대폰은 바로 카메라, PC는 휴대폰 QR 먼저 */
function shootTap(){ if(isDesk()) openShootChoice(); else openCam(); }
async function openShootChoice(){
  const url = location.origin + location.pathname;
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('shootPhone')}">
    <div style="display:flex;justify-content:space-between;align-items:center"><h3>${t('shootPhone')}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <div class="center" style="padding:18px 0 10px"><div id="qrbox" style="width:200px;height:200px;background:#fff;border-radius:16px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(59,42,32,.12)"><span class="sub">…</span></div></div>
    <p class="sub" style="text-align:center;line-height:1.6;margin:0 0 6px">${t('shootPhoneDesc')}</p>
    <p class="sub" style="text-align:center;font-size:11px;margin:0 0 14px;word-break:break-all">${esc(url)}</p>
    <button class="btn sec" style="width:100%" onclick="closeLayer();openCam()">${t('shootHere')}</button>
  </div></div>`);
  try{
    if(!window.qrcode) await loadScript('https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js');
    const q = qrcode(0,'M'); q.addData(url); q.make();
    const box=document.getElementById('qrbox'); if(box) box.innerHTML = q.createSvgTag({cellSize:5, margin:2, scalable:true}).replace('<svg ','<svg role="img" aria-label="QR" style="width:176px;height:176px" ');
  }catch(e){ const box=document.getElementById('qrbox'); if(box) box.innerHTML=`<span class="sub" style="padding:14px;text-align:center">${t('qrFail')}</span>`; }
}
const __applyStatic2 = window.applyStatic;
window.applyStatic = function(){ __applyStatic2(); const s=document.getElementById('shoot-l'); if(s) s.setAttribute('data-l', isDesk()?t('shootLbl'):''); };

/* ---------- 실종 전단: 주황 띠 + 흰 바탕 1종, 구역을 나눠 겹치지 않게 ---------- */
async function buildPosterCanvas(L){
  const p = PETS[L.pet]; const nm = pName(p); const head = t('posterHead',p.type);
  const feats = (L.feats||[]).slice(0,3); const when = `${fmtDate(L.date)} · ${L.when}`;
  const all = [head, nm, kindText(p), L.place, when, feats.join(''), t('pLastPlace'), t('pLastTime'), t('pFooter'), 'PETGRAPH 0123456789·'].join('');
  await ensureFonts([["900 100px 'Noto Sans KR'", all],["700 50px 'Noto Sans KR'", all],["500 32px 'Noto Sans KR'", all]]);
  const W=1080, H=1520, M=72; const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  const F = (w,s)=>`${w} ${s}px 'Noto Sans KR', sans-serif`;
  x.fillStyle='#FFFFFF'; x.fillRect(0,0,W,H);
  // 1) 제목 띠 (0~200): 가로·세로 가운데
  x.fillStyle='#C2410C'; x.fillRect(0,0,W,200);
  x.fillStyle='#FFFFFF'; x.textAlign='center'; x.textBaseline='middle';
  x.fillText(fitText(x, head, W-M*2, "900 {s}px 'Noto Sans KR', sans-serif", 96, 60), W/2, 104);
  // 2) 사진 (200~820): 글씨가 들어가지 않는 독립 구역
  cover(x, await loadImg(avatarOf(L.pet) || L.photo), 0, 200, W, 620, 0);
  // 3) 이름 줄 (860~950): 이름 왼쪽, 품종·나이 오른쪽, 세로 가운데 맞춤
  x.textBaseline='middle'; x.textAlign='left'; x.fillStyle='#1E1611';
  x.fillText(fitText(x, nm, 560, "900 {s}px 'Noto Sans KR', sans-serif", 84, 52), M, 905);
  x.textAlign='right'; x.fillStyle='#6B5444'; x.fillText(fitText(x, kindText(p), 380, "500 {s}px 'Noto Sans KR', sans-serif", 36, 26), W-M, 908);
  // 4) 특징 칩 (985~1045)
  x.textAlign='left'; let cx=M; const ch=60;
  feats.forEach(f=>{ x.font=F(700,28); const w=x.measureText(f).width+44; if(cx+w>W-M) return;
    x.fillStyle='#FBE3D6'; x.beginPath(); x.roundRect(cx,985,w,ch,ch/2); x.fill(); x.fillStyle='#8F2D07'; x.textBaseline='middle'; x.fillText(f, cx+22, 985+ch/2+1); cx+=w+12; });
  // 5) 구분선 + 정보 2줄 (1090~1330)
  const top = feats.length ? 1080 : 990;
  x.fillStyle='#EFE6D8'; x.fillRect(M, top, W-M*2, 3);
  [[t('pLastPlace'), L.place],[t('pLastTime'), when]].forEach(([l,v],i)=>{ const yy = top+40+i*120;
    x.textBaseline='top'; x.fillStyle='#7A6352'; x.font=F(500,30); x.fillText(l, M, yy);
    x.fillStyle='#1E1611'; x.fillText(fitText(x, v, W-M*2, "700 {s}px 'Noto Sans KR', sans-serif", 48, 34), M, yy+42); });
  // 6) 하단 띠 (1400~1520)
  x.fillStyle='#F7F1E8'; x.fillRect(0,H-120,W,120);
  x.textBaseline='middle'; x.fillStyle='#3B2A20'; x.fillText(fitText(x, t('pFooter'), W-M*2-320, "700 {s}px 'Noto Sans KR', sans-serif", 30, 22), M, H-60);
  x.textBaseline='alphabetic'; drawWordmark(x, W-M, H-46, 38);
  return c;
}
async function showPoster(L){
  POSTER_L = L || POSTER_L || LOST; if(!POSTER_L) return;
  try{
    const c = await buildPosterCanvas(POSTER_L); const url=c.toDataURL('image/png');
    let blob=null; try{ blob=await new Promise(r=>c.toBlob(r,'image/png')); }catch(e){}
    const file = blob ? new File([blob],'petograph-lost.png',{type:'image/png'}) : null; window.__lastImg={file,url,name:'petograph-lost.png'};
    const canShare = !!(file && navigator.canShare && navigator.canShare({files:[file]}));
    layer(`<div class="dim" style="z-index:40" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('poster')}">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><h3>${t('poster')}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
      <img src="${url}" alt="" class="zin" onclick="zoom(window.__lastImg.url)" style="width:100%;border-radius:12px;box-shadow:0 6px 18px rgba(59,42,32,.15);display:block">
      <div style="display:flex;gap:8px;margin-top:12px">${canShare?`<button class="btn pri" style="flex:1" onclick="shareLastImg()">${t('shareImg')}</button>`:''}<a class="btn ${canShare?'sec':'pri'}" style="flex:1;display:flex;align-items:center;justify-content:center;text-decoration:none;${canShare?'color:#3B2A20':''}" href="${url}" download="petograph-lost.png">${t('saveImg')}</a></div>
      <p class="sub" style="font-size:11px;text-align:center;margin:8px 0 0">${t('longPress')}</p>
    </div></div>`);
  }catch(e){ toast(t('imgFail')); }
}

/* =========================================================
   v11 — 미션 중복 없음, 실종 위치 지도(핀) + 카카오맵 열기, PC 실종 슬라이드 + 광고 자리
   ========================================================= */
Object.assign(D.ko, { mapPick:'지도를 눌러 마지막으로 본 곳을 찍어 주세요', myLoc:'내 위치', mapLoading:'지도를 불러오는 중…', mapFail:'지도를 불러오지 못했어요', openKakao:'카카오맵에서 보기', routeKakao:'카카오맵 길찾기', mapTitle:'마지막으로 본 곳', mapTap:'지도를 누르면 크게 볼 수 있어요', pinNote:'집 주소가 아닌, 마지막으로 본 곳에 핀을 꽂아 주세요', adSlot:'광고 배너 자리 (예정)' });
Object.assign(D.en, { mapPick:'Tap the map where you last saw your pet', myLoc:'My location', mapLoading:'Loading map…', mapFail:"Couldn't load the map", openKakao:'Open in Kakao Map', routeKakao:'Directions in Kakao Map', mapTitle:'Last seen here', mapTap:'Tap the map to enlarge', pinNote:'Pin where your pet was last seen, not your home address', adSlot:'Ad banner (planned)' });

/* ---------- 미션: 한 바퀴 돌 때까지 같은 미션이 다시 나오지 않게 ---------- */
let MHIST = lsGet('petograph_mhist', {});
function saveMHist(){ lsSet('petograph_mhist', MHIST); }
function rng(seed){ let a = hstr(seed); return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t2=Math.imul(a^a>>>15,1|a); t2=t2+Math.imul(t2^t2>>>7,61|t2)^t2; return ((t2^t2>>>14)>>>0)/4294967296; }; }
function missionOrder(petKey, cycle){
  const pool = missionPool(petKey).filter(m=>m.id!=='cake' && m.id!=='holiday').map(m=>m.id);
  const r = rng(UID+'|'+petKey+'|cycle'+cycle); for(let i=pool.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
  return pool;
}
function mh(petKey){ return MHIST[petKey] || (MHIST[petKey] = {cycle:0, used:[], days:{}, rer:{}}); }
function nextUnused(petKey, avoid){
  const h = mh(petKey);
  let order = missionOrder(petKey, h.cycle).filter(id=>!h.used.includes(id) && id!==avoid);
  if(!order.length){ h.cycle++; h.used=[]; order = missionOrder(petKey, h.cycle).filter(id=>id!==avoid); }
  return order[0];
}
function todayMissionId(petKey){
  const h = mh(petKey), key = dayKey(T0);
  if(h.days[key]) return h.days[key];
  const id = nextUnused(petKey); h.days[key]=id; h.used.push(id); saveMHist(); return id;
}
function missionFor(date, petKey){
  petKey = petKey || S.pet; const key = dayKey(date);
  if(key===dayKey(T0)) return {main:MISSION_BY_ID[todayMissionId(petKey)], bonus:null};
  const h = MHIST[petKey]; if(h && h.days[key]) return {main:MISSION_BY_ID[h.days[key]], bonus:null};
  const ord = missionOrder(petKey, 9999); const n = Math.floor(date.getTime()/86400000);
  return {main:MISSION_BY_ID[ord[((n%ord.length)+ord.length)%ord.length]], bonus:null};
}
function rerollMission(){
  const h = mh(S.pet), key = dayKey(T0);
  if(h.rer[key]){ toast(t('missionRerolled')); return; }
  const cur = todayMissionId(S.pet); const id = nextUnused(S.pet, cur);
  h.days[key]=id; h.used.push(id); h.rer[key]=1; saveMHist(); render();
}
function missionDoneToday(){ const id=missionFor(T0).main.id; return mine.some(e=>e.pet===S.pet&&e.y===TODAY.y&&e.m===TODAY.m&&e.d===TODAY.d&&e.mission===id); }
function missionCard(){
  const m = missionFor(T0).main, done = missionDoneToday(), rer = !!mh(S.pet).rer[dayKey(T0)];
  return `<div class="mcard">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px"><span class="pill" style="background:#3B2A20;color:#FFFBF5;min-width:0;overflow:hidden;text-overflow:ellipsis">${esc(t('myMission',pName(PETS[S.pet])))}</span>${done?`<span class="pill" style="background:#DDEFE3;color:#1F5C38;flex:none">✓ ${t('missionDoneToday')}</span>`:''}</div>
    <div style="display:flex;align-items:center;gap:10px">
      <div class="serif" style="flex:1;min-width:0;font-size:21px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(tr(m.name))}</div>
      <button class="btn pri" style="height:42px;flex:none;padding:0 14px" onclick="S.camMission=${jsArg(m.id)};openCam()">${t('missionShoot')}</button>
    </div>
    <div style="display:flex;gap:12px;margin-top:6px">${rer?'':`<button style="border:0;background:none;padding:0;font-size:12px;color:#7A6352;text-decoration:underline;min-height:32px" onclick="rerollMission()">${t('missionReroll')}</button>`}<button style="border:0;background:none;padding:0;font-size:12px;color:#7A6352;text-decoration:underline;min-height:32px" onclick="openMissions()">${t('missionLog')}</button></div>
  </div>`;
}

/* ---------- 지도 (지금은 OpenStreetMap, 카카오맵 키를 받으면 교체) ---------- */
const MAP_DEFAULT = {lat:37.5560, lng:126.9100};
let LEAF = null;
function loadLeaflet(){
  if(LEAF) return LEAF;
  LEAF = new Promise((res,rej)=>{ if(window.L){ res(); return; }
    const l=document.createElement('link'); l.rel='stylesheet'; l.href='https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(l);
    loadScript('https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js').then(res, rej); }).catch(e=>{ LEAF=null; throw e; });
  return LEAF;
}
function pinIcon(){ return L.divIcon({className:'', html:'<div class="mpin"><span></span></div>', iconSize:[30,40], iconAnchor:[15,38]}); }
async function makeMap(el, lat, lng, opt){
  await loadLeaflet(); if(!document.body.contains(el)) return null;
  el.innerHTML=''; const m = L.map(el, {zoomControl: !!opt.zoom, attributionControl:true, dragging: opt.interactive!==false, scrollWheelZoom:false, doubleClickZoom: opt.interactive!==false, touchZoom: opt.interactive!==false, tap:false}).setView([lat,lng], opt.z||16);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'© OpenStreetMap'}).addTo(m);
  const mk = L.marker([lat,lng], {icon:pinIcon(), draggable: !!opt.drag}).addTo(m);
  setTimeout(()=>m.invalidateSize(), 120);
  return {m, mk};
}
const KAKAO_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5a7 7 0 0 0-7 7c0 5.2 7 12 7 12s7-6.8 7-12a7 7 0 0 0-7-7zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z"/></svg>';
function kakaoLink(name, lat, lng, route){ const n = encodeURIComponent(String(name||'위치').replace(/,/g,' ')); return `https://map.kakao.com/link/${route?'to':'map'}/${n},${lat},${lng}`; }
let geoT=null;
function reverseGeo(lat, lng){
  clearTimeout(geoT); geoT=setTimeout(async()=>{
    try{ const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat=${lat}&lon=${lng}&accept-language=${LANG}`); const j = await r.json(); const a=j.address||{};
      const label = LANG==='ko' ? [a.suburb||a.quarter||a.neighbourhood||a.city_district, a.road, a.amenity||a.leisure||a.building].filter(Boolean).join(' ') : (j.display_name||'').split(',').slice(0,3).join(',');
      const inp=document.getElementById('lf-place'); if(inp && label && (!inp.value || inp.dataset.auto==='1')){ inp.value=label.slice(0,40); inp.dataset.auto='1'; LF.place=inp.value; }
    }catch(e){} }, 700);
}

/* ---------- 실종 신고: 지도 핀으로 마지막 본 곳 ---------- */
function openLostForm(k){
  const p=PETS[k]; LF = LF && LF.pet===k ? LF : {pet:k, feats:[], when:0, place:'', lat:null, lng:null};
  const latest = entriesFor(k,TODAY.y,TODAY.m,TODAY.d)[0] || null;
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('lostTitle')}">
    <div style="display:flex;justify-content:space-between;align-items:center"><h3>${t('lostTitle')}</h3><button class="btn sec" style="height:40px" onclick="closeLayer()">${t('close')}</button></div>
    <div class="box" style="margin:12px 0 0;display:flex;gap:12px;align-items:center;padding:12px"><div style="width:76px;height:76px;border-radius:14px;overflow:hidden;flex:none">${img(avatarOf(k),'',200)}</div>
      <div style="min-width:0"><b class="serif" style="font-size:19px">${esc(pName(p))}</b><div class="sub">${esc(kindText(p))}</div><span class="pill" style="background:#FBE3D6;color:#8F2D07;margin-top:6px">${esc(t('lostRecent',latest?latest.time:''))}</span></div></div>
    <div class="fld" style="margin-top:12px"><label>${t('lostFeat')}</label><div class="tagwrap" id="lf-feats">${t('lostFeats').map((f,i)=>`<button type="button" class="tg ${LF.feats.includes(f)?'on':''}" onclick="lfToggle(${i})">${esc(f)}</button>`).join('')}</div></div>
    <div class="fld"><label>${t('lostPlace')}</label>
      <div style="position:relative"><div id="lf-map" class="mapbox" style="height:220px"><span class="sub">${t('mapLoading')}</span></div>
        <button type="button" class="btn sec" style="position:absolute;right:8px;top:8px;height:36px;font-size:12px;z-index:500" onclick="lfMyLoc()">${t('myLoc')}</button></div>
      <span class="sub one" style="font-size:11px">${t('mapPick')}</span>
      <input id="lf-place" class="inp" maxlength="40" value="${esc(LF.place)}" placeholder="${esc(t('lostPlacePh'))}" oninput="LF.place=this.value;this.dataset.auto='0'"></div>
    <div class="fld"><label>${t('lostWhen')}</label><div class="tagwrap" id="lf-when">${t('lostWhens').map((w,i)=>`<button type="button" class="tg ${LF.when===i?'on':''}" onclick="LF.when=${i};document.querySelectorAll('#lf-when .tg').forEach((b,n)=>b.classList.toggle('on',n===${i}))">${w}</button>`).join('')}</div></div>
    <div class="fact" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span><b style="font-size:13px">${t('lostContact')}</b><small>${t('lostContactDesc')}</small></span><span class="pill" style="background:#DDEFE3;color:#1F5C38">ON</span></div>
    <div class="fact" style="background:#FCEFC7;color:#6B4A00;font-size:12px;line-height:1.5">${t('pinNote')}<br>${t('lostScam')}</div>
    <button class="btn" style="width:100%;margin-top:14px;background:#C2410C;color:#fff" onclick="submitLost()">${t('lostSend',2140)}</button>
    <p class="sub" style="text-align:center;font-size:11px;margin:6px 0 0">${t('lostSendSub')}</p>
  </div></div>`);
  const start = (lat,lng)=>{ LF.lat=lat; LF.lng=lng; const el=document.getElementById('lf-map'); if(!el) return;
    makeMap(el, lat, lng, {zoom:true, drag:true}).then(r=>{ if(!r) return; LF._map=r;
      const set=(ll)=>{ r.mk.setLatLng(ll); LF.lat=+ll.lat.toFixed(5); LF.lng=+ll.lng.toFixed(5); reverseGeo(LF.lat, LF.lng); };
      r.m.on('click', e=>set(e.latlng)); r.mk.on('dragend', ()=>set(r.mk.getLatLng()));
      if(!LF.place) reverseGeo(lat,lng);
    }).catch(()=>{ el.innerHTML=`<span class="sub">${t('mapFail')}</span>`; }); };
  if(LF.lat!=null) start(LF.lat, LF.lng); else start(MAP_DEFAULT.lat, MAP_DEFAULT.lng);
}
function lfMyLoc(){
  if(!navigator.geolocation){ toast(t('mapFail')); return; }
  navigator.geolocation.getCurrentPosition(pos=>{ const lat=+pos.coords.latitude.toFixed(5), lng=+pos.coords.longitude.toFixed(5); LF.lat=lat; LF.lng=lng;
    if(LF._map){ LF._map.m.setView([lat,lng],17); LF._map.mk.setLatLng([lat,lng]); } reverseGeo(lat,lng); }, ()=>toast(t('mapFail')), {enableHighAccuracy:true, timeout:8000});
}
async function submitLost(){
  const place=(document.getElementById('lf-place')||{}).value||''; if(!place.trim()){ toast(t('lostNeedPlace')); return; }
  LOST = {pet:LF.pet, feats:LF.feats.slice(), place:place.trim(), lat:LF.lat, lng:LF.lng, when:t('lostWhens')[LF.when], since:Date.now(), date:`${TODAY.y}-${String(TODAY.m+1).padStart(2,'0')}-${String(TODAY.d).padStart(2,'0')}`, sightings:[]};
  saveLost(); LF=null; S.tab='feed'; render(); toast(t('lostSent')); showPoster(LOST);
}

/* ---------- 실종 상세: 지도 + 카카오맵 ---------- */
EX_LOSTS[0].lat=37.5676; EX_LOSTS[0].lng=126.9103;
EX_LOSTS[1].lat=37.5618; EX_LOSTS[1].lng=126.9236;
const __openLostDetail = openLostDetail;
window.openLostDetail = function(which){
  __openLostDetail(which);
  const X = which==='mine' ? LOST : EX_LOSTS.find(e=>e.id===which);
  if(!X || X.lat==null) return;
  const name = which==='mine' ? pName(PETS[LOST.pet]) : tr(X.name);
  const place = which==='mine' ? LOST.place : tr(X.place);
  const sheet = document.querySelector('.sheet'); if(!sheet) return;
  const box = document.createElement('div');
  box.innerHTML = `<h4 class="serif" style="margin:14px 0 8px;font-size:15px">${t('mapTitle')}</h4>
    <div id="ld-map" class="mapbox zin" style="height:170px" onclick="openMapModal(${jsArg(name)},${jsArg(place)},${X.lat},${X.lng})"><span class="sub">${t('mapLoading')}</span></div>
    <p class="sub one" style="font-size:11px;margin:6px 0 8px;text-align:center">${t('mapTap')}</p>
    <a class="kbtn" href="${kakaoLink(name+' '+place, X.lat, X.lng)}" target="_blank" rel="noopener">${KAKAO_ICON}${t('openKakao')}</a>`;
  const anchor = sheet.querySelector('h4'); sheet.insertBefore(box, anchor);
  makeMap(document.getElementById('ld-map'), X.lat, X.lng, {interactive:false, z:16}).then(r=>addSightPins(r, which)).catch(()=>{ const el=document.getElementById('ld-map'); if(el) el.innerHTML=`<span class="sub">${t('mapFail')}</span>`; });
};
function openMapModal(name, place, lat, lng){
  const el = document.createElement('div'); el.className='dim'; el.style.zIndex='55';
  el.innerHTML = `<div class="sheet" role="dialog" aria-label="${esc(t('mapTitle'))}"><div style="display:flex;justify-content:space-between;align-items:center"><h3 class="one" style="min-width:0">${esc(name)} · ${esc(t('mapTitle'))}</h3><button class="btn sec" style="height:40px;flex:none" onclick="this.closest('.dim').remove()">${t('close')}</button></div>
    <p class="sub" style="margin:6px 0 10px">${esc(place)}</p><div id="mm-map" class="mapbox" style="height:min(58vh,460px)"></div>
    <div style="display:flex;gap:8px;margin-top:12px"><a class="kbtn" style="flex:1" href="${kakaoLink(name+' '+place,lat,lng)}" target="_blank" rel="noopener">${KAKAO_ICON}${t('openKakao')}</a><a class="kbtn dark" style="flex:1" href="${kakaoLink(name+' '+place,lat,lng,true)}" target="_blank" rel="noopener">${t('routeKakao')}</a></div></div>`;
  el.addEventListener('click', e=>{ if(e.target===el) el.remove(); });
  document.getElementById('phone').appendChild(el);
  makeMap(document.getElementById('mm-map'), lat, lng, {zoom:true, z:17}).then(r=>addSightPins(r, S.lostOpen)).catch(()=>{});
}

/* ---------- 홈 실종 슬라이드 분리 · PC 오른쪽에도 같은 슬라이드 + 광고 자리 ---------- */
function lostCarousel(){
  const slides = [];
  if(LOST && PETS[LOST.pet]){ const p=PETS[LOST.pet];
    slides.push(`<button class="lostbar" onclick="openLostDetail('mine')"><div class="lav">${img(avatarOf(LOST.pet),'',100)}</div><span style="flex:1;min-width:0;text-align:left"><b class="one">${esc(t('lostBanner',pName(p),t('lostSince',minsSince(LOST.since))))}</b><span class="one" style="opacity:.9;font-size:12px">${esc(LOST.place)}</span></span><span style="font-size:18px">›</span></button>`); }
  EX_LOSTS.forEach(x=>slides.push(`<button class="lostbar soft" onclick="openLostDetail(${jsArg(x.id)})"><div class="lav">${img(x.photo,'',100)}</div><span style="flex:1;min-width:0;text-align:left"><b class="one">${esc(t('lostNear',tr(x.name),x.km))}</b><span class="one" style="font-size:12px">${t('exampleTag')} · ${esc(tr(x.place))} · ${t('lostSince',x.mins)}</span></span><span style="font-size:18px">›</span></button>`));
  return `<div class="lostcar"><div class="lc-track" id="lctrack">${slides.map(s=>`<div class="lc-slide">${s}</div>`).join('')}</div>${slides.length>1?`<div class="lc-dots" id="lcdots">${slides.map((_,i)=>`<span class="${i===0?'on':''}"></span>`).join('')}</div>`:''}</div>`;
}
function deskRight(){
  return `${missionCard()}
    <div class="box" style="margin:0 0 14px;padding:14px 0 12px"><h3 style="margin:0 16px 10px;font:700 16px 'Gowun Batang',serif">${t('nearLost')}</h3>${lostCarousel()}</div>
    <div class="adslot" role="complementary" aria-label="${t('adSlot')}">${t('adSlot')}<small>320 × 100</small></div>`;
}
const __render3 = window.render;
window.render = function(){ __render3(); initCarousel(); };

/* =========================================================
   v14 — 지금 찍기 안의 미션(셔터 옆 별 버튼) · 찍기 버튼 배지
         근처 친구 사진 교환 · 관리자 설정(AI 기준값 · 미션 끄기 · 광고) 연동
   ========================================================= */
function AICFG(){ return Object.assign({petOk:50, petReview:20, nsfwBlock:85, nsfwReview:60, dup:6, mins:5}, lsGet('petograph_aicfg', {})); }
Object.assign(D.ko, {
  camMissionOn:'이대로 찍으면 미션으로 기록돼요', camMissionDone:'오늘 미션 완료', camMissionDoneSub:'이 사진은 일반 사진으로 올라가요',
  camMissionBtn:'오늘 미션으로 찍기', missionChange:'다른 미션으로 바꾸기', missionDoneInfo:'오늘 미션은 이미 완료했어요',
  swapDesc:'사진을 올리면 근처 친구에게 전달되며,<br>근처에 있는 친구의 사진이 도착해요', swapArrived:'근처 친구의 사진이 도착했어요', swapWho:'얼마나 가까이 사는 친구일까요?',
  swapUseLoc:'내 위치로 찾기', swapLocOn:'내 위치 기준 · 가까운 친구부터 연결', swapLocDefault:'기본 위치(마포구) 기준',
  swapKm:km=> km<1 ? '1km 이내' : `약 ${km<10?Math.round(km):Math.round(km/10)*10}km`,
  swapSafety:'모르는 사람과는 정해진 스티커로만 답장해요 · 위치는 대략적인 거리와 시/구까지만 보여요', locFail:'위치를 가져오지 못했어요'
});
Object.assign(D.en, {
  camMissionOn:'Shoot now to log it as your mission', camMissionDone:'Mission done today', camMissionDoneSub:'This photo will post as a regular photo',
  camMissionBtn:"Shoot today's mission", missionChange:'Swap for another mission', missionDoneInfo:"You've already finished today's mission",
  swapDesc:"Post a photo and it goes to a friend nearby,<br>and a nearby friend's photo arrives for you", swapArrived:"A nearby friend's photo has arrived", swapWho:'How close does this friend live?',
  swapUseLoc:'Use my location', swapLocOn:'Closest friends to you first', swapLocDefault:'Default area (Mapo-gu)',
  swapKm:km=> km<1 ? 'within 1 km' : `about ${km<10?Math.round(km):Math.round(km/10)*10} km`,
  swapSafety:'Strangers can only reply with stickers · Only rough distance and city/district are shown', locFail:"Couldn't get your location"
});
const ICON_STAR = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7L2 9.5l7.1-.6z"/></svg>';
const ICON_CHK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';

/* ---------- 관리자에서 끈 미션은 나오지 않게 ---------- */
const __missionOrder = missionOrder;
window.missionOrder = function(petKey, cycle){
  const off = lsGet('petograph_mission_off', []); const all = __missionOrder(petKey, cycle);
  const on = all.filter(id=>!off.includes(id)); return on.length ? on : all;
};

/* ---------- 오늘 미션 완료 여부 (반려동물별) ---------- */
function missionDoneFor(k){
  const id = todayMissionId(k);
  return mine.some(e=>e.pet===k && e.y===TODAY.y && e.m===TODAY.m && e.d===TODAY.d && e.mission===id && e.status!=='rejected');
}
window.missionDoneToday = function(){ return missionDoneFor(S.pet); };

/* ---------- 카메라: 셔터 왼쪽 별 버튼 (B안) ---------- */
const __openCam14 = window.openCam;
window.openCam = function(mode, lostId){
  const k = PETS[S.pet] ? S.pet : Object.keys(PETS)[0];
  if(mode!=='sight' && S.camMission && missionDoneFor(k) && S.camMission===todayMissionId(k)) S.camMission = null;
  S.camDoneCue = false;
  __openCam14(mode, lostId);
  if(S.camMode!=='post') return;
  const cam = document.querySelector('#layer .cam'); if(!cam) return;
  cam.querySelectorAll('.sightcard').forEach(n=>n.remove());
  const sh = document.getElementById('shutter'); if(!sh) return;
  const row = document.createElement('div'); row.className='camrow';
  row.innerHTML = `<button class="mbtn" id="mbtn" onclick="tapMissionBtn()"></button>`;
  sh.parentNode.insertBefore(row, sh); row.appendChild(sh);
  const sp = document.createElement('span'); sp.className='mbtn-sp'; row.appendChild(sp);
  const cue = document.createElement('div'); cue.id='mcue'; cue.style.display='none';
  cam.insertBefore(cue, cam.querySelector('.camfoot'));
  camMissionUI();
};
function camMissionUI(){
  const b = document.getElementById('mbtn'), c = document.getElementById('mcue'); if(!b || !c) return;
  const k = camPet, mid = todayMissionId(k), done = missionDoneFor(k), rer = !!mh(k).rer[dayKey(T0)];
  if(done){
    b.className='mbtn done'; b.innerHTML=ICON_CHK; b.setAttribute('aria-label', t('camMissionDone')); b.setAttribute('aria-pressed','false');
    c.className='mcue ok'; c.style.display = S.camDoneCue ? 'block' : 'none';
    c.innerHTML = `<b>✓ ${t('camMissionDone')}</b><div class="nm">${esc(missionName(mid))}</div><span style="opacity:.85">${t('camMissionDoneSub')}</span>`;
    return;
  }
  const on = !!S.camMission;
  b.className = 'mbtn'+(on?' on':''); b.innerHTML = ICON_STAR; b.setAttribute('aria-label', t('camMissionBtn')); b.setAttribute('aria-pressed', on?'true':'false');
  c.className='mcue'; c.style.display = on ? 'block' : 'none';
  c.innerHTML = on ? `<b>★ ${t('todayMission')}</b><div class="nm">${esc(missionName(S.camMission))}</div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="one" style="opacity:.85;min-width:0">${t('camMissionOn')}</span>${!rer && S.camMission===mid?`<button onclick="camReroll()" style="flex:none;border:0;background:none;color:#F2B27A;font:700 12px 'Noto Sans KR',sans-serif;text-decoration:underline;padding:6px 0;min-height:32px">${t('missionChange')}</button>`:''}</div>` : '';
}
function tapMissionBtn(){
  const k = camPet;
  if(missionDoneFor(k)){ S.camDoneCue = !S.camDoneCue; camMissionUI(); return; }
  S.camMission = S.camMission ? null : todayMissionId(k); camMissionUI();
}
function camReroll(){
  const prev = S.pet; S.pet = camPet; rerollMission(); S.pet = prev;
  S.camMission = todayMissionId(camPet); camMissionUI();
}
const __pickCamPet14 = window.pickCamPet;
window.pickCamPet = function(k){
  __pickCamPet14(k);
  if(S.camMission) S.camMission = missionDoneFor(k) ? null : todayMissionId(k);
  S.camDoneCue = false; camMissionUI();
};
/* 확인 화면: 미션 체크는 찍기 전에 고른 대로, 완료한 날은 완료 표시만 */
const __review14 = window.review;
window.review = function(isDemo){
  __review14(isDemo);
  const mj = document.getElementById('mjoin'); if(!mj) return; const lab = mj.closest('label');
  if(missionDoneFor(camPet)){
    lab.outerHTML = `<div class="fact" style="display:flex;align-items:center;gap:10px;background:#DDEFE3;color:#1F5C38"><span style="width:26px;height:26px;border-radius:13px;background:#2F7D4F;color:#fff;display:flex;align-items:center;justify-content:center;flex:none">${ICON_CHK.replace('width="20" height="20"','width="14" height="14"')}</span><span style="min-width:0"><b style="font-size:13px">${t('missionDoneInfo')}</b><small class="one" style="display:block">${t('camMissionDoneSub')}</small></span></div>`;
  } else {
    const sm = lab.querySelector('small'); if(sm) sm.textContent = missionName(S.camMission || todayMissionId(camPet));
  }
};

/* ---------- 하단 찍기 버튼 배지: 미션 남음 ★ / 완료 ✓ ---------- */
function shootBadge(){
  const s = document.getElementById('shoot-l'); if(!s || !PETS[S.pet]) return;
  let b = s.querySelector('.mbadge'); if(!b){ b = document.createElement('i'); b.className='mbadge'; s.appendChild(b); }
  const done = missionDoneFor(S.pet);
  b.className = 'mbadge'+(done?' ok':''); b.innerHTML = done ? ICON_CHK.replace('width="20" height="20"','width="11" height="11"') : ICON_STAR.replace('width="22" height="22"','width="11" height="11"');
  s.parentNode.setAttribute('aria-label', t('shoot')+' · '+(done?t('camMissionDone'):t('todayMission')));
}

/* ---------- 모바일 홈: 미션 카드는 지금 찍기 안으로 옮김 ---------- */
window.homeTop = function(){ return isDesk() ? '' : lostCarousel(); };

/* ---------- 사진 교환: 가까운 친구부터 ---------- */
const SWAP_GEO = { bori:[37.5663,126.9019], seolgi:[37.2636,127.0286], mong:[37.4200,127.1267], cheese:[35.8693,128.6062], mango:[35.1455,129.1131] };
function myLoc(){ return lsGet('petograph_loc', null); }
function kmBetween(a, b){ const R=6371, r=x=>x*Math.PI/180; const dLa=r(b[0]-a[0]), dLo=r(b[1]-a[1]);
  const h=Math.sin(dLa/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }
function swapKmOf(id){ const L0 = myLoc() || MAP_DEFAULT; return kmBetween([L0.lat, L0.lng], SWAP_GEO[id]); }
function refreshSwapOrder(){
  const ids = Object.keys(SWAP_GEO).filter(id=>OTHERS[id]).sort((a,b)=>swapKmOf(a)-swapKmOf(b));
  SWAP_IDS.length = 0; ids.forEach(i=>SWAP_IDS.push(i));
}
function swapUseLoc(){
  if(!navigator.geolocation){ toast(t('locFail')); return; }
  navigator.geolocation.getCurrentPosition(p=>{
    lsSet('petograph_loc', {lat:+p.coords.latitude.toFixed(2), lng:+p.coords.longitude.toFixed(2)}); // 대략적인 위치만 저장
    S.swapIdx = 0; render(); toast(t('swapLocOn'));
  }, ()=>toast(t('locFail')), {timeout:10000, maximumAge:600000});
}
const __vSwap14 = window.vSwap;
window.vSwap = function(){
  refreshSwapOrder();
  let h = __vSwap14();
  const id = SWAP_IDS[S.swapIdx % SWAP_IDS.length], s = OTHERS[id];
  if(S.swapOpen){
    const reg = esc(tr(s.breed))+' · '+esc(tr(s.region));
    h = h.replace(reg, esc(tr(s.breed))+' · '+esc(t('swapKm', swapKmOf(id)))+' · '+esc(tr(s.region)));
  } else {
    const loc = `<div style="width:100%;margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;background:#FFFBF5;border-radius:14px;padding:8px 8px 8px 12px">
      <span class="sub one" style="font-size:12px;min-width:0;text-align:left">${myLoc()?t('swapLocOn'):t('swapLocDefault')}</span>
      ${myLoc()?'':`<button class="btn sec" style="height:36px;font-size:12px;flex:none;padding:0 12px" onclick="swapUseLoc()">${t('swapUseLoc')}</button>`}</div>`;
    h = h.replace('<p class="credit" style="margin-top:8px">', loc+'<p class="credit" style="margin-top:8px">');
  }
  return h;
};

/* ---------- 신고하면 관리자 화면 '신고 처리'에 쌓이게 ---------- */
const __toast14 = window.toast;
window.toast = function(msg){
  if(msg===t('reported')){
    const list = lsGet('petograph_reports', []);
    const target = S.tab==='swap' ? (SWAP_IDS[S.swapIdx % SWAP_IDS.length]||'') : (S.otherId||'');
    list.push({id:'r'+Date.now(), kind: S.tab==='swap'?'swap':'photo', target, reason:'', ts:Date.now(), status:'open'});
    lsSet('petograph_reports', list.slice(-200));
  }
  return __toast14.apply(this, arguments);
};

/* ---------- PC 광고 자리: 관리자에서 켠 배너가 있으면 보여 주기 ---------- */
const __deskRight14 = window.deskRight;
window.deskRight = function(){
  let h = __deskRight14();
  const all = lsGet('petograph_ads', []) || [], td = new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
  const pv = new URLSearchParams(location.search).get('adpreview');
  const ad = (pv && all.find(a=>a.id===pv)) || all.find(a=>a.on && a.place==='pc' && (!a.start||a.start<=td) && (!a.end||a.end>=td));
  if(ad){
    const href = /^https?:\/\//.test(ad.url||'') ? ad.url : '#';
    const tag = `<span style="position:absolute;left:8px;top:6px;font-size:10px;background:rgba(0,0,0,.45);color:#fff;border-radius:6px;padding:1px 5px">${LANG==='ko'?'광고':'Ad'}${pv?' · 미리 보기':''}</span>`;
    const inner = ad.img
      ? `<a href="${esc(href)}" target="_blank" rel="noopener sponsored" style="display:block;width:100%;height:100%;position:relative">${'<img src="'+esc(ad.img)+'" alt="'+esc(ad.title||'')+'" style="width:100%;height:100%;object-fit:cover;display:block">'}${tag}</a>`
      : `<a href="${esc(href)}" target="_blank" rel="noopener sponsored" style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;height:100%;text-decoration:none;color:#3B2A20;position:relative"><small>${LANG==='ko'?'광고':'Ad'}${pv?' · 미리 보기':''}</small><b class="one" style="max-width:280px">${esc(ad.title||'')}</b></a>`;
    h = h.replace(/(<div class="adslot"[^>]*)>[\s\S]*?(<\/div>)$/, `$1 style="${ad.img?'border:0;overflow:hidden;padding:0':''}${pv?';box-shadow:0 0 0 3px #B4532E':''}">${inner}$2`);
  }
  return h;
};

/* ---------- 관리자에서 추가한 품종도 자동완성에 ---------- */
(function(){ const ex = lsGet('petograph_breeds_extra', {dog:[], cat:[]});
  ['dog','cat'].forEach(k=>(ex[k]||[]).forEach(n=>{ if(n && !BREEDS[k].some(b=>b[0]===n)) BREEDS[k].splice(BREEDS[k].length-1, 0, [n, n]); })); })();
const __render14 = window.render;
window.render = function(){ __render14(); shootBadge(); };

/* =========================================================
   v15 — 관리자가 추가한 미션 반영 · PC 달력 B안(큰 달력 + 오른쪽 그날 사진)
   ========================================================= */
(function(){ lsGet('petograph_missions_extra', []).forEach(x=>{ if(!x || !x.id || MISSION_BY_ID[x.id]) return;
  const m = {cat:x.c||'daily', id:x.id, name:{ko:x.ko, en:x.en||x.ko}}; MISSIONS.push(m); MISSION_BY_ID[x.id]=m;
  if(x.for==='dog') DOG_ONLY.add(x.id); if(x.for==='cat') CAT_ONLY.add(x.id); }); })();

Object.assign(D.ko, { bcDays:'기록한 날', bcLongest:'최장 연속', bcMis:'미션 참여', bcNone:'이 달에는 아직 사진이 없어요', bcAll:'그날 사진 모두 보기', bcPick:'사진이 있는 날짜를 누르면 여기에 크게 보여요', bcTimes:n=>`${n}회`, bcDaysN:n=>`${n}일` });
Object.assign(D.en, { bcDays:'Days logged', bcLongest:'Longest streak', bcMis:'Missions', bcNone:'No photos this month yet', bcAll:'See all photos that day', bcPick:'Click a day with photos to see it here', bcTimes:n=>`${n}`, bcDaysN:n=>`${n} days` });
function calPick(d){ S.calDay={k:S.pet, y:S.y, m:S.m, d}; S.calPhoto=0; render(); }
function vCalDesk(){
  const k=S.pet, y=S.y, m=S.m, days=new Date(y,m+1,0).getDate(), first=new Date(y,m,1).getDay();
  const ms=monthStats(k,y,m), thisMonth = y===TODAY.y && m===TODAY.m;
  let sd = (S.calDay && S.calDay.k===k && S.calDay.y===y && S.calDay.m===m) ? S.calDay.d : null;
  if(!sd){ for(let d=(thisMonth?TODAY.d:days); d>=1; d--){ if(entriesFor(k,y,m,d).length){ sd=d; break; } } }
  let cells='';
  for(let i=0;i<first;i++) cells+='<div class="bc blank"></div>';
  for(let d=1; d<=days; d++){
    const e=entriesFor(k,y,m,d), isToday=thisMonth && d===TODAY.d;
    const future=(y>TODAY.y)||(thisMonth&&d>TODAY.d);
    if(e.length) cells+=`<button class="bc has ${isToday?'today':''} ${d===sd?'sel':''} ${e.some(x=>x.mission)?'mis':''}" onclick="calPick(${d})" aria-label="${t('cellLabel',m,d,e.length)}" aria-pressed="${d===sd}">${img(e[0].src,'',300)}<span class="d">${d}</span>${e.length>1?`<span class="n">${e.length}</span>`:''}${e.some(x=>x.status==='pending')?`<span class="pend">${t('pendingShort')}</span>`:''}</button>`;
    else cells+=`<div class="bc ${future?'future':''} ${isToday?'today':''}"><span class="d">${d}</span></div>`;
  }
  const es = sd ? entriesFor(k,y,m,sd) : [], i = Math.min(S.calPhoto||0, Math.max(0,es.length-1)), x = es[i];
  const day = x ? `<div class="bside-card"><div class="bphoto zin" onclick="zoom(${jsArg(x.src)})">${img(x.src,'',800)}<span class="stampdate">'${String(y).slice(2)} ${m+1} ${sd}</span></div>
      ${es.length>1?`<div class="bthumbs">${es.map((z,j)=>`<button class="${j===i?'on':''}" onclick="S.calPhoto=${j};render()" aria-label="${j+1}">${img(z.src,'',160)}</button>`).join('')}</div>`:''}
      <div style="padding:14px 16px 16px;display:flex;flex-direction:column;gap:8px"><b class="serif" style="font-size:19px">${t('dayTitle',m,sd,es.length)}</b>
      <span class="sub one">${esc(x.time||'')}${x.mine?t('byMe'):''}</span>
      ${x.memo?`<div class="serif" style="font-size:15px;line-height:1.6">${esc(x.memo)}</div>`:''}
      <div style="display:flex;gap:4px;flex-wrap:wrap">${entryBadges(x)}${(x.tags||[]).map(g=>`<span class="pill">#${esc(g)}</span>`).join('')}</div>
      <button class="btn sec" style="height:42px" onclick="openDay(${sd})">${t('bcAll')}</button></div></div>`
    : `<div class="bside-card" style="padding:28px 18px;text-align:center"><p class="sub" style="margin:0 0 12px">${ms.c?t('bcPick'):t('bcNone')}</p>${thisMonth?`<button class="btn pri" onclick="shootTap()">${t('shootLbl')}</button>`:''}</div>`;
  const r = reportData(k,y,m);
  const best = `<div class="bside-card" style="padding:14px 16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b class="serif" style="font-size:16px">${t('best')}</b><button class="chip" style="height:32px;font-size:12px" onclick="openReport(true)">${t('bestChange')}</button></div>
    <div style="display:flex;gap:12px;margin-top:10px;align-items:center">${r.best?`<div class="zin" style="width:92px;height:92px;border-radius:12px;overflow:hidden;flex:none" onclick="zoom(${jsArg(r.best)})">${img(r.best,'',200)}</div>`:''}
    <div style="font-size:13px;line-height:1.9;min-width:0">${t('bcDays')} <b>${r.days}/${r.total}</b><br>${t('bcLongest')} <b>${t('bcDaysN',r.longest)}</b><br>${t('bcMis')} <b>${t('bcTimes',r.missions)}</b></div></div></div>`;
  return `<div class="bcal"><div class="bmain">
    <div class="btool"><div style="flex:1;min-width:0">${petChips('S.calDay=null;render()').replace('class="chips"','class="chips" style="padding:0"')}</div>
      <div style="display:flex;align-items:center;gap:6px;flex:none"><button class="ic bnav" aria-label="${t('prev')}" onclick="S.calDay=null;mv(-1)">‹</button><b class="serif" style="font-size:24px;white-space:nowrap">${t('month',y,m)}</b><button class="ic bnav" aria-label="${t('next')}" onclick="S.calDay=null;mv(1)" ${thisMonth?'disabled style="opacity:.3"':''}>›</button></div>
      <div style="display:flex;gap:6px;flex:none"><button class="btn pri" style="height:40px" onclick="openReport()">${t('report')}</button><button class="btn sec" style="height:40px" onclick="openMissions()">${t('missions')}</button></div></div>
    <div class="bsub"><span class="sub">${t('monthStat',ms.c,ms.dd)}</span><span class="cal-legend" style="padding:0;margin:0"><i></i>${LANG==='ko'?'미션으로 찍은 사진':'Mission photo'}</span></div>
    <div class="bwk">${t('wk').map((w,i)=>`<span ${i===0?'style="color:#B4532E"':''}>${w}</span>`).join('')}</div>
    <div class="bgrid">${cells}</div></div>
    <aside class="bside">${day}${best}</aside></div>`;
}
const __vCal15 = window.vCal;
window.vCal = function(){ return isDesk() ? vCalDesk() : __vCal15(); };
const __render15 = window.render;
window.render = function(){ document.body.classList.toggle('calwide', isDesk() && S.tab==='cal'); __render15(); };
window.addEventListener('resize', ()=>{ const w = isDesk() && S.tab==='cal'; if(w !== document.body.classList.contains('calwide')) render(); });

/* =========================================================
   v16 — 로고 누르면 홈 · 아이폰 카메라 안정화
   ========================================================= */
function goHome(){ stopStream(); closeLayer(); S.tab='feed'; render(); const v=document.getElementById('view'); if(v) v.scrollTop=0; window.scrollTo(0,0); }
Object.assign(D.ko, { camInApp:'이 앱 안에서는 카메라를 쓸 수 없어요', camInAppDesc:'오른쪽 위 메뉴(⋯)에서<br><b>Safari로 열기</b> 또는 <b>다른 브라우저로 열기</b>를 눌러 주세요.', camDenied:'카메라 권한이 꺼져 있어요', camDeniedDesc:'아이폰: 설정 › Safari › 카메라 › <b>허용</b><br>또는 주소창 왼쪽 <b>가가</b> › 웹 사이트 설정 › 카메라 › 허용', camRetry:'다시 시도', copyLink:'주소 복사', copied:'주소를 복사했어요', camWait:'카메라 준비 중이에요. 잠시 후 다시 눌러 주세요' });
Object.assign(D.en, { camInApp:"The camera can't be used inside this app", camInAppDesc:'Tap the menu (⋯) at the top right and choose<br><b>Open in Safari</b> or <b>Open in browser</b>.', camDenied:'Camera access is turned off', camDeniedDesc:'iPhone: Settings › Safari › Camera › <b>Allow</b><br>or tap <b>AA</b> in the address bar › Website Settings › Camera › Allow', camRetry:'Try again', copyLink:'Copy link', copied:'Link copied', camWait:'Camera is getting ready. Try again in a moment' });
function inAppBrowser(){ return /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|Line\/|DaumApps|everytimeApp|Whale\/.*inapp/i.test(navigator.userAgent); }
function camMsg(title, desc, retry){
  const vf=document.getElementById('vf'); if(!vf) return;
  vf.innerHTML = `<div class="msg"><b style="font-size:16px;color:#FFFBF5">${title}</b><span>${desc}</span>
    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px">${retry?`<button class="btn sec" onclick="startStream()">${t('camRetry')}</button>`:`<button class="btn sec" onclick="copyHere()">${t('copyLink')}</button>`}<button class="btn pri" onclick="demoShot()">${t('camDemo')}</button></div></div>`;
}
function copyHere(){ const u=location.href; (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast(t('copied'))).catch(()=>{ prompt(t('copyLink'), u); }); }
let camReady = false;
window.startStream = async function(){
  camReady = false; stopStream();
  const sh = document.getElementById('shutter'); if(sh) sh.disabled = true;
  if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    if(inAppBrowser()) camMsg(t('camInApp'), t('camInAppDesc'), false); else camMsg(t('camNo'), t('camNoDesc'), true);
    return;
  }
  const tries = [
    {video:{facingMode:{ideal:'environment'}, width:{ideal:1920}, height:{ideal:1440}}, audio:false},
    {video:{facingMode:'environment'}, audio:false},
    {video:true, audio:false}];
  let err=null;
  for(const c of tries){ try{ stream = await navigator.mediaDevices.getUserMedia(c); break; }catch(e){ err=e; if(e && (e.name==='NotAllowedError'||e.name==='SecurityError')) break; } }
  const vf = document.getElementById('vf');
  if(!stream){ if(!vf) return;
    if(err && (err.name==='NotAllowedError'||err.name==='SecurityError')) camMsg(t('camDenied'), t('camDeniedDesc'), true);
    else if(inAppBrowser()) camMsg(t('camInApp'), t('camInAppDesc'), false);
    else camMsg(t('camNo'), t('camNoDesc'), true);
    return; }
  if(!vf){ stopStream(); return; }
  /* 아이폰 사파리: muted · playsinline 를 '속성'으로 먼저 주고 srcObject 를 붙여야 재생돼요 */
  const v = document.createElement('video'); v.id='vid';
  v.setAttribute('playsinline',''); v.setAttribute('webkit-playsinline',''); v.setAttribute('muted',''); v.setAttribute('autoplay','');
  v.muted = true; v.playsInline = true; v.autoplay = true;
  vf.innerHTML=''; vf.appendChild(v);
  v.srcObject = stream;
  const ready = ()=>{ if(v.videoWidth>0 && !camReady){ camReady=true; const b=document.getElementById('shutter'); if(b) b.disabled=false; } };
  ['loadedmetadata','loadeddata','canplay','playing','resize'].forEach(ev=>v.addEventListener(ev, ready));
  try{ await v.play(); }catch(e){ /* 자동 재생이 막히면 화면을 한 번 누르면 시작 */ vf.addEventListener('click', ()=>v.play().then(ready).catch(()=>{}), {once:true}); }
  let n=0; const poll=setInterval(()=>{ ready(); if(camReady || ++n>40 || !document.body.contains(v)) clearInterval(poll); }, 100);
  stream.getVideoTracks().forEach(tr=>tr.addEventListener('ended', ()=>{ if(document.body.contains(v)) startStream(); }));
};
/* 촬영: 영상 크기가 아직 0이면 잠깐 기다렸다가 찍기 (아이폰에서 처음 몇 프레임이 0×0인 경우) */
const __takeShot16 = window.takeShot;
window.takeShot = function(){
  const v = document.getElementById('vid'); if(!v) return;
  if(v.videoWidth>0 && v.readyState>=2){ __takeShot16(); return; }
  let n=0; const w=setInterval(()=>{ if(v.videoWidth>0 && v.readyState>=2){ clearInterval(w); __takeShot16(); } else if(++n>20){ clearInterval(w); toast(t('camWait')); } }, 100);
};
/* 앱을 잠깐 나갔다 오면(아이폰은 카메라가 꺼져요) 다시 켜기 */
document.addEventListener('visibilitychange', ()=>{
  if(document.visibilityState!=='visible') return;
  const v=document.getElementById('vid'); if(!v || !document.querySelector('#layer .cam')) return;
  const live = stream && stream.getVideoTracks().some(tr=>tr.readyState==='live');
  if(!live) startStream(); else v.play().catch(()=>{});
});

/* =========================================================
   v17 — 목격 제보 지도 선택 · 리포트 카드 하단 정렬 · 전체 화면 · 뒤로 가기 확인
   ========================================================= */
Object.assign(D.ko, { sightMapPick:'지도를 누르거나 핀을 옮겨 본 곳을 골라요', sightMyLoc:'지금 내 위치', exitQ:'정말 종료하시겠어요?', exitSub:'오늘의 사진은 언제든 다시 볼 수 있어요', exitStay:'계속 보기', exitGo:'종료', exitClose:'브라우저 탭을 닫으면 종료돼요',
  fsIOS:'<b>홈 화면에 추가</b>하면 전체 화면으로 써요<br>공유 버튼 <span aria-hidden="true">⬆︎</span> › 홈 화면에 추가', fsOk:'알겠어요' });
Object.assign(D.en, { sightMapPick:'Tap the map or drag the pin to where you saw them', sightMyLoc:'My location', exitQ:'Leave PETOGRAPH?', exitSub:"Today's photos will be here when you come back", exitStay:'Stay', exitGo:'Leave', exitClose:'Close the browser tab to leave',
  fsIOS:'<b>Add to Home Screen</b> for full screen<br>Share <span aria-hidden="true">⬆︎</span> › Add to Home Screen', fsOk:'Got it' });

/* ---------- 목격 제보: 지도로 본 곳 고르기 ---------- */
function geoLabel(lat, lng, inputId){
  clearTimeout(geoT); geoT=setTimeout(async()=>{
    try{ const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat=${lat}&lon=${lng}&accept-language=${LANG}`); const j = await r.json(); const a=j.address||{};
      const label = LANG==='ko' ? [a.suburb||a.quarter||a.neighbourhood||a.city_district, a.road, a.amenity||a.leisure||a.building].filter(Boolean).join(' ') : (j.display_name||'').split(',').slice(0,3).join(',');
      const inp=document.getElementById(inputId); if(inp && label && (!inp.value || inp.dataset.auto==='1')){ inp.value=label.slice(0,30); inp.dataset.auto='1'; }
    }catch(e){} }, 600);
}
const __sightReview17 = window.sightReview || sightReview;
window.sightReview = function(isDemo){
  __sightReview17(isDemo);
  const sp = document.getElementById('sp'); if(!sp) return; const fld = sp.closest('.fld');
  sp.dataset.auto='1'; sp.addEventListener('input', ()=>{ sp.dataset.auto='0'; });
  const box = document.createElement('div');
  box.innerHTML = `<div style="position:relative"><div id="sp-map" class="mapbox" style="height:200px"><span class="sub">${t('mapLoading')}</span></div>
    <button type="button" class="btn sec" style="position:absolute;right:8px;top:8px;height:36px;font-size:12px;z-index:500;display:flex" onclick="sightMyLoc()">${t('sightMyLoc')}</button></div>
    <span class="sub one" style="font-size:11px">${t('sightMapPick')}</span>`;
  fld.insertBefore(box, sp);
  const X = S.sightFor==='mine' ? LOST : EX_LOSTS.find(e=>e.id===S.sightFor);
  const lat = (S.sightLL&&S.sightLL.lat) || (X&&X.lat) || MAP_DEFAULT.lat, lng = (S.sightLL&&S.sightLL.lng) || (X&&X.lng) || MAP_DEFAULT.lng;
  S.sightLL = {lat, lng};
  makeMap(document.getElementById('sp-map'), lat, lng, {zoom:true, drag:true, z:16}).then(r=>{ if(!r) return; S._sightMap=r;
    const set = ll=>{ r.mk.setLatLng(ll); S.sightLL={lat:+ll.lat.toFixed(5), lng:+ll.lng.toFixed(5)}; geoLabel(S.sightLL.lat, S.sightLL.lng, 'sp'); };
    r.m.on('click', e=>set(e.latlng)); r.mk.on('dragend', ()=>set(r.mk.getLatLng()));
    geoLabel(lat, lng, 'sp');
    /* 처음에는 내 위치로 (허용했을 때만) */
    if(navigator.geolocation && navigator.permissions && navigator.permissions.query){ navigator.permissions.query({name:'geolocation'}).then(p=>{ if(p.state==='granted') sightMyLoc(true); }).catch(()=>{}); }
  }).catch(()=>{ const el=document.getElementById('sp-map'); if(el) el.innerHTML=`<span class="sub">${t('mapFail')}</span>`; });
};
function sightMyLoc(quiet){
  if(!navigator.geolocation){ if(!quiet) toast(t('mapFail')); return; }
  navigator.geolocation.getCurrentPosition(pos=>{ const lat=+pos.coords.latitude.toFixed(5), lng=+pos.coords.longitude.toFixed(5); S.sightLL={lat,lng};
    if(S._sightMap){ S._sightMap.m.setView([lat,lng],17); S._sightMap.mk.setLatLng([lat,lng]); } geoLabel(lat,lng,'sp'); }, ()=>{ if(!quiet) toast(t('mapFail')); }, {enableHighAccuracy:true, timeout:8000});
}
/* 새 목격 제보를 열 때마다 위치를 새로 고르게 */
const __openCam17 = window.openCam;
window.openCam = function(mode, lostId){ if(mode==='sight' && S.sightFor!==lostId) S.sightLL=null; return __openCam17(mode, lostId); };
/* 실종 지도에 목격 제보 핀(번호) */
function addSightPins(r, which){
  if(!r || !window.L) return;
  const list = which==='mine' ? ((LOST&&LOST.sightings)||[]) : (EX_SIGHTS[which]||[]);
  const pts = list.map((s,i)=>({s, n:list.length-i})).filter(x=>x.s.lat!=null);
  pts.forEach(({s,n})=>L.marker([s.lat,s.lng], {icon:L.divIcon({className:'', html:`<div class="mpin sight"><b>${n}</b></div>`, iconSize:[30,40], iconAnchor:[15,38]})}).addTo(r.m));
  if(pts.length){ const b = L.latLngBounds([r.mk.getLatLng()].concat(pts.map(p=>[p.s.lat,p.s.lng]))); r.m.fitBounds(b, {padding:[28,28], maxZoom:17}); }
}
const __openLostDetail17 = window.openLostDetail;
window.openLostDetail = function(which){ S.lostOpen = which; return __openLostDetail17(which); };

/* ---------- 카드 이미지: 아래쪽 이름 · 로고가 내용과 겹치지 않게 ---------- */
window.buildCardCanvas = async function(k, kind){
  const p = PETS[k], nm = pName(p)||t('ourPet'); const W=1080, H=1920, P=90, FOOT=190, BOTTOM=H-FOOT-36;
  const r0 = kind==='report' ? reportData(k, S.y, S.m) : null;
  const txt = [nm, t('cardMonth',nm,TODAY.m), t('cardAgo'), t('cardGrew'), t('cardYear',nm,TODAY.y), t('cardThanks',nm), t('reportTitle',nm,S.m), t('best'), t('cardStats').join(''), t('rDays'),t('rPhotos'),t('rStreak'),t('rMission'),t('rTag'),t('rTime'), r0&&r0.topTag||'', r0&&r0.topTime||'', 'PETOGRAPH0123456789·/#D+RECAPONEYEARAGOTOGETHERREPORT'].join('');
  try{ await ensureFonts([["700 84px 'Gowun Batang'", txt],["400 48px 'Gowun Batang'", txt],["700 56px 'Gowun Batang'", txt],["900 46px 'Noto Sans KR'", txt],["700 40px 'Noto Sans KR'", txt],["500 32px 'Noto Sans KR'", txt]]); }catch(e){ await fontsReady(); }
  const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  const BG = {0:'#F3E6D6',1:'#F6E3D3',2:'#EFDCCB',3:'#F4E4CF',report:'#F3E6D6'};
  x.fillStyle=BG[kind]||'#F3E6D6'; x.fillRect(0,0,W,H); x.textBaseline='alphabetic';
  let y=150;
  const kick=(s)=>{ x.fillStyle='#8F3F22'; x.font="700 34px 'Noto Sans KR', sans-serif"; x.fillText(s,P,y); y+=110; };
  const title=(s)=>{ x.fillStyle='#3B2A20'; x.font="700 84px 'Gowun Batang', serif"; y=wrapText(x,s,P,y,W-P*2,100,2)+20; };
  const ph = recentPhotos(k, 6); const pick=i=>ph.length?ph[i%ph.length]:null;
  if(kind===0){
    kick(`${TODAY.y} · ${String(TODAY.m+1).padStart(2,'0')}`); title(t('cardMonth',nm,TODAY.m));
    const first=new Date(TODAY.y,TODAY.m,1).getDay(), days=new Date(TODAY.y,TODAY.m+1,0).getDate(), rows=Math.ceil((first+days)/7), g=12;
    const cs=Math.min((W-P*2-g*6)/7, (BOTTOM-y-90-g*(rows-1))/rows), gx=P+((W-P*2)-(cs*7+g*6))/2;
    const cells=[]; for(let d=1;d<=days;d++){ const e=entriesFor(k,TODAY.y,TODAY.m,d); cells.push(e[0]?e[0].src:null); }
    const imgs = await Promise.all(cells.map(s=>s?loadImg(s):null));
    for(let d=1; d<=days; d++){ const i=first+d-1, cx=gx+(i%7)*(cs+g), cy=y+Math.floor(i/7)*(cs+g);
      if(cells[d-1]) cover(x, imgs[d-1], cx, cy, cs, cs, 16); else { x.fillStyle='rgba(255,255,255,.6)'; x.beginPath(); x.roundRect(cx,cy,cs,cs,16); x.fill(); }
      x.fillStyle = cells[d-1]?'#fff':'#7A6352'; x.font="700 26px 'Noto Sans KR'"; x.fillText(String(d), cx+12, cy+36); }
    y += rows*(cs+g)+50; const ms=monthStats(k,TODAY.y,TODAY.m);
    x.fillStyle='#7A6352'; x.font="500 40px 'Noto Sans KR'"; x.fillText(t('cardMonthStat',ms.dd,ms.c), P, Math.min(y, BOTTOM));
  } else if(kind===1){
    kick('ONE YEAR AGO'); title(t('cardAgo'));
    const [a,b]=await Promise.all([loadImg(pick(3)), loadImg(pick(0))]); const h=(BOTTOM-y-30-90)/2;
    cover(x,a,P,y,W-P*2,h,28); cover(x,b,P,y+h+30,W-P*2,h,28);
    x.fillStyle='#3B2A20'; x.font="400 48px 'Gowun Batang'"; x.fillText(t('cardGrew'), P, BOTTOM);
  } else if(kind===2){
    kick(`${TODAY.y} RECAP`); title(t('cardYear',nm,TODAY.y));
    const statsH=200*2+30, ih=Math.min(760, BOTTOM-y-statsH-40);
    cover(x, await loadImg(pick(1)), P, y, W-P*2, ih, 28); y+=ih+40;
    const yt=yearTotals(k), L=t('cardStats'); const vals=[t('unitDay',yt.dd),t('unitPhoto',yt.c),t('unitDay',streak(k)),t('unitFriend',37)];
    const bw=(W-P*2-30)/2; vals.forEach((v,i)=>{ const bx=P+(i%2)*(bw+30), by=y+Math.floor(i/2)*230; x.fillStyle='#FFFBF5'; x.beginPath(); x.roundRect(bx,by,bw,200,24); x.fill();
      x.fillStyle='#3B2A20'; x.font="700 64px 'Gowun Batang'"; x.fillText(v,bx+36,by+100); x.fillStyle='#7A6352'; x.font="500 32px 'Noto Sans KR'"; x.fillText(L[i],bx+36,by+160); });
  } else if(kind===3){
    const td=togetherDays(p); kick('TOGETHER'); title(td!=null?t('together',td):t('cardTogether'));
    const ih=BOTTOM-y-100; cover(x, await loadImg(pick(2)), P, y, W-P*2, ih, 32);
    if(td!=null){ x.save(); x.translate(W-P-120, y+120); x.rotate(0.17); x.fillStyle='#B4532E'; x.beginPath(); x.arc(0,0,120,0,Math.PI*2); x.fill(); x.fillStyle='#FFFBF5'; x.font="900 54px 'Noto Sans KR'"; x.textAlign='center'; x.fillText('D+'+td,0,18); x.restore(); }
    x.fillStyle='#3B2A20'; x.font="400 48px 'Gowun Batang'"; x.fillText(t('cardThanks',nm), P, BOTTOM);
  } else if(kind==='report'){
    const r = r0; kick(`${S.y} · ${String(S.m+1).padStart(2,'0')} REPORT`); title(t('reportTitle',nm,S.m));
    const itemsH=3*165+2*25, ih=Math.max(380, Math.min(820, BOTTOM-y-itemsH-40));
    cover(x, await loadImg(r.best), P, y, W-P*2, ih, 28);
    x.font="700 34px 'Noto Sans KR'"; const bwid=x.measureText(t('best')).width+64; x.fillStyle='#B4532E'; x.beginPath(); x.roundRect(P+30,y+30,bwid,70,35); x.fill(); x.fillStyle='#fff'; x.textAlign='center'; x.fillText(t('best'),P+30+bwid/2,y+77); x.textAlign='left'; y+=ih+40;
    const items=[[t('rDays'),`${r.days}/${r.total}`],[t('rPhotos'),String(r.photos)],[t('rStreak'),t('unitDay',r.longest)],[t('rMission'),String(r.missions)],[t('rTag'),r.topTag?'#'+r.topTag:'-'],[t('rTime'),r.topTime]];
    const bw=(W-P*2-30)/2; items.forEach(([l,v],i)=>{ const bx=P+(i%2)*(bw+30), by=y+Math.floor(i/2)*190; x.fillStyle='#FFFBF5'; x.beginPath(); x.roundRect(bx,by,bw,165,22); x.fill();
      x.fillStyle='#7A6352'; x.font="500 30px 'Noto Sans KR'"; x.fillText(l,bx+30,by+52); x.fillStyle='#3B2A20'; x.font="700 56px 'Gowun Batang'"; let vv=String(v); while(x.measureText(vv).width>bw-60 && vv.length>1) vv=vv.slice(0,-1); if(vv!==String(v)) vv=vv.slice(0,-1)+'…'; x.fillText(vv,bx+30,by+126); });
  }
  /* 하단 띠: 구분선 + 이름(왼쪽) · 로고(오른쪽), 띠 높이의 가운데에 같은 줄로 */
  const lineY=H-FOOT; x.fillStyle='rgba(59,42,32,.14)'; x.fillRect(P, lineY, W-P*2, 2);
  const base = lineY + FOOT/2 + 16;
  x.font="900 46px 'Noto Sans KR', sans-serif"; const wmW = x.measureText('PET').width+x.measureText('GRAPH').width+46*1.05+46*0.12;
  x.fillStyle='#3B2A20'; x.font="700 40px 'Noto Sans KR', sans-serif"; let nn=nm; const maxN=W-P*2-wmW-40; while(x.measureText(nn).width>maxN && nn.length>1) nn=nn.slice(0,-1); if(nn!==nm) nn=nn.slice(0,-1)+'…';
  x.fillText(nn, P, base);
  drawWordmark(x, W-P, base, 46);
  return c;
};

/* (v17 전체 화면 · 뒤로 가기는 v19 로 옮김) */

/* =========================================================
   v18 — 피드 꾹 C안(발바닥 퐁퐁) · 프로필 사진 바꾸기 · 프로필 상자 정리
   ========================================================= */
Object.assign(D.ko, { avTitle:'프로필 사진 바꾸기', avMine:'내가 찍은 사진에서 고르기', avAlbum:'앨범에서 가져오기', avSaved:'프로필 사진을 바꿨어요', avNone:'아직 찍은 사진이 없어요', avChange:'프로필 사진 바꾸기', avReset:'최근 사진으로 자동' });
Object.assign(D.en, { avTitle:'Change profile photo', avMine:'Pick from your photos', avAlbum:'Choose from album', avSaved:'Profile photo updated', avNone:'No photos yet', avChange:'Change profile photo', avReset:'Use latest photo automatically' });

/* ---------- 피드 꾹: 발바닥이 퐁퐁 튀고 숫자가 굴러 +1 ---------- */
function kkukTap(key){
  const on = !S.kkuk[key]; S.kkuk[key] = on; render();
  if(!on) return;
  const b = [...document.querySelectorAll('.kkuk[data-kk]')].find(x=>x.dataset.kk===key); if(!b) return;
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
  const burst = document.createElement('span'); burst.className='kburst';
  burst.innerHTML = [...Array(8)].map((_,j)=>{ const a=j/8*Math.PI*2; return `<i style="--dx:${Math.round(Math.cos(a)*44)}px;--dy:${Math.round(Math.sin(a)*44)}px;--r:${j*45}deg">${PAW}</i>`; }).join('');
  b.appendChild(burst); setTimeout(()=>burst.remove(), 900);
  if(navigator.vibrate) try{ navigator.vibrate(12); }catch(e){}
}

/* ---------- 프로필 사진 누르면 바꾸기 ---------- */
const CAM_MINI = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.5" r="3.6"/></svg>';
function avButton(html, k){
  return html.replace(/<div class="bigav"([^>]*)><div>([\s\S]*?)<\/div><\/div>/, (m, attrs, inner)=>`<button type="button" class="bigav avbtn"${attrs} onclick="avatarSheet(${jsArg(k)})" aria-label="${esc(t('avChange'))}"><div>${inner}</div><span class="avcam">${CAM_MINI}</span></button>`);
}
const __vCal18 = window.vCal;
window.vCal = function(){ const h = __vCal18(); return isDesk() ? h : avButton(h, S.pet); };
const __vMe18 = window.vMe;
window.vMe = function(){ const h = __vMe18(); return S.editing ? h : avButton(h, S.pet); };
function avatarSheet(k){
  const p = PETS[k]; const ph = recentPhotos(k, 12); const cur = p.avatar || null;
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('avTitle')}">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 class="one" style="min-width:0">${t('avTitle')}</h3><button class="btn sec" style="height:40px;flex:none;display:flex" onclick="closeLayer()">${t('close')}</button></div>
    <div style="display:flex;justify-content:center;margin:12px 0 14px"><div class="bigav" style="width:96px;height:96px;border-radius:48px"><div>${img(avatarOf(k),'',240)}</div></div></div>
    <b style="font-size:13px;display:block;margin-bottom:8px">${t('avMine')}</b>
    ${ph.length?`<div class="avpick">${ph.map(s=>`<button type="button" class="${cur===s?'on':''}" onclick="setAvatar(${jsArg(k)}, ${jsArg(s)})" aria-label="${t('pickAvatar')}">${img(s,'',200)}</button>`).join('')}</div>`:`<p class="sub" style="margin:0">${t('avNone')}</p>`}
    <label class="btn sec" style="width:100%;margin-top:14px;display:flex;cursor:pointer">${t('avAlbum')}<input type="file" accept="image/*" style="display:none" onchange="avatarFile(${jsArg(k)}, this)"></label>
    ${cur?`<button style="border:0;background:none;font-size:12px;color:#7A6352;height:40px;width:100%;margin-top:4px" onclick="setAvatar(${jsArg(k)}, null)">${t('avReset')}</button>`:''}
  </div></div>`);
}
function setAvatar(k, src){ const p=PETS[k]; if(src) p.avatar=src; else delete p.avatar; try{ savePets(); }catch(e){ toast(t('imgFail')); return; } closeLayer(); render(); toast(t('avSaved')); }
function avatarFile(k, inp){
  const f = inp.files && inp.files[0]; if(!f) return; if(!/^image\//.test(f.type)){ toast(t('imgFail')); return; }
  const r = new FileReader(); r.onload = ()=>{ const im = new Image(); im.onload = ()=>{
      const S2 = 480, c = document.createElement('canvas'); c.width=S2; c.height=S2; const x=c.getContext('2d');
      const s = Math.max(S2/im.width, S2/im.height), w=im.width*s, h=im.height*s; x.drawImage(im, (S2-w)/2, (S2-h)/2, w, h);
      setAvatar(k, c.toDataURL('image/jpeg', .85)); };
    im.onerror = ()=>toast(t('imgFail')); im.src = r.result; };
  r.readAsDataURL(f);
}

/* ---------- 프로필: '찾고 있어요'를 위로, 제목 없이 더 짧게 ---------- */
window.meExtras = function(k){
  const lostOn = LOST && LOST.pet===k;
  return `<div class="box" style="border-color:#F2C6AE;padding:12px">
    <button class="btn" style="width:100%;background:#C2410C;color:#fff;display:flex" onclick="${lostOn?`openLostDetail('mine')`:`openLostForm(${jsArg(k)})`}"><span class="one">${lostOn?esc(t('lostBanner',pName(PETS[k]),t('lostSince',minsSince(LOST.since)))):t('lostBtn')}</span></button></div>
  <div class="box" style="padding:12px 12px 12px 14px">
    <div style="display:flex;align-items:center;gap:8px"><div style="display:flex;gap:6px;flex:none">${FAMILY.map(f=>`<div class="famav" title="${esc(tr(f.name))}" style="${f.pending?'opacity:.45':''}">${esc(tr(f.name)).slice(0,1)}</div>`).join('')}</div>
      <span style="flex:1"></span>
      <button class="btn sec" style="height:40px;font-size:13px;padding:0 14px;flex:none;display:flex" onclick="openFamily()">${t('family')}</button></div>
    <div class="sub one" style="font-size:12px;margin-top:8px">${t('familyDesc')}</div></div>`;
};

/* =========================================================
   v19 — 뒤로 가기(사이트 밖으로 안 나가게) · 전체 화면 · 상대 프로필 꾹 B안
         실종 신고 중 전단 미리보기 · 날짜 선택 · 공유 카드 탭(영문)
   ========================================================= */
Object.assign(D.ko, { exitQ:'정말 종료하시겠어요?', exitSub:'오늘의 사진은 언제든 다시 볼 수 있어요', exitStay:'계속 보기', exitGo:'종료', exitClose:'브라우저 탭을 닫으면 종료돼요',
  fsIOS:'<b>홈 화면에 추가</b>하면 전체 화면으로 써요<br>공유 버튼 <span aria-hidden="true">⬆︎</span> › 홈 화면에 추가', fsOk:'알겠어요',
  kkukSentCheck:'✓ 꾹 보냈어요', kkukAlready:'오늘은 이미 꾹을 보냈어요', posterPrev:'전단 미리보기', posterPrevNote:'신고를 보내면 이 전단이 만들어져요',
  datePhY:'년', datePhM:'월', datePhD:'일', newPetChip:'새 반려동물' });
Object.assign(D.en, { exitQ:'Leave PETOGRAPH?', exitSub:"Today's photos will be here when you come back", exitStay:'Stay', exitGo:'Leave', exitClose:'Close the browser tab to leave',
  fsIOS:'<b>Add to Home Screen</b> for full screen<br>Share <span aria-hidden="true">⬆︎</span> › Add to Home Screen', fsOk:'Got it',
  kkukSentCheck:'✓ Boop sent', kkukAlready:'You already sent a boop today', posterPrev:'Preview poster', posterPrevNote:'This poster is created when you send the report',
  datePhY:'Year', datePhM:'Month', datePhD:'Day', newPetChip:'New pet', cardT:['This month','Year ago','Recap','Together'] });

/* ---------- 뒤로 가기 ----------
   크롬은 '사용자가 누르지 않은 상태에서 만든 기록'을 뒤로 가기에서 건너뛰어요.
   그래서 보호용 기록은 꼭 화면을 누를 때(탭 · 창 열기) 만들고, 창 · 메뉴마다 기록을 하나씩 쌓아요. */
const HS = {ignore:0, popping:false};
const hst = ()=> (history.state && history.state.pg) || 'none';
function hGuard(){ if(hst()==='root' || hst()==='none'){ try{ history.pushState({pg:'app'}, ''); }catch(e){} } }
try{ if(!['app','tab','layer'].includes(hst())) history.replaceState({pg:'root'}, ''); }catch(e){}
['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev, ()=>{ if(!EXITING) hGuard(); }, true));
const layerOpen = ()=>{ const l=document.getElementById('layer'); return !!(l && l.innerHTML.trim()); };
const __layer19 = window.layer;
window.layer = function(html){
  const was = layerOpen(); __layer19(html); const now = layerOpen();
  if(HS.popping) return;
  if(now && !was && hst()!=='layer'){ hGuard(); try{ history.pushState({pg:'layer'}, ''); }catch(e){} }
  else if(!now && was && hst()==='layer'){ HS.ignore++; history.back(); }
};
window.closeLayer = function(){ window.layer(''); };
const __go19 = window.go;
window.go = function(x){
  __go19(x); if(HS.popping || layerOpen()) return;
  if(x!=='feed'){ if(hst()==='tab') history.replaceState({pg:'tab'}, ''); else { hGuard(); history.pushState({pg:'tab'}, ''); } }
  else if(hst()==='tab'){ HS.ignore++; history.back(); }
};
window.goHome = function(){ stopStream(); if(layerOpen()) closeLayer(); go('feed'); const v=document.getElementById('view'); if(v) v.scrollTop=0; window.scrollTo(0,0); };
let EXITING=false;
function exitAsk(){
  if(document.querySelector('.exitw')) return;
  const w=document.createElement('div'); w.className='exitw'; w.setAttribute('role','alertdialog'); w.setAttribute('aria-label', t('exitQ'));
  w.innerHTML = `<div class="exitc"><b>${t('exitQ')}</b><span class="sub" style="font-size:13px">${t('exitSub')}</span><div class="row2"><button class="btn sec" onclick="this.closest('.exitw').remove()">${t('exitStay')}</button><button class="btn pri" onclick="exitGo()">${t('exitGo')}</button></div></div>`;
  w.addEventListener('click', e=>{ if(e.target===w) w.remove(); });
  document.body.appendChild(w); w.querySelector('.btn.sec').focus();
}
function exitGo(){
  EXITING=true; const w=document.querySelector('.exitw'); if(w) w.remove();
  try{ if(document.fullscreenElement) document.exitFullscreen().catch(()=>{}); }catch(e){}
  const n = hst()==='root' ? 1 : 2; history.go(-n);
  setTimeout(()=>{ if(document.visibilityState==='visible'){ try{ window.close(); }catch(e){} setTimeout(()=>{ if(document.visibilityState==='visible'){ EXITING=false; toast(t('exitClose')); } }, 300); } }, 600);
}
function closeTopOverlay(){
  const dlg=document.querySelector('.exitw'); if(dlg){ dlg.remove(); return true; }
  if(document.querySelector('.zv')){ closeZoom(); return true; }
  const top=document.querySelector('#phone > .dim'); if(top){ top.remove(); return true; }
  if(layerOpen()){ stopStream(); clearInterval(ckTimer); closeLayer(); return true; }
  return false;
}
window.addEventListener('popstate', ()=>{
  if(HS.ignore>0){ HS.ignore--; return; }
  if(EXITING) return;
  HS.popping=true;
  try{
    const st=hst();
    if(closeTopOverlay()) return;
    if(st!=='tab' && S.tab!=='feed'){ go('feed'); return; }
    if(st==='root' || st==='none') exitAsk();
  } finally { HS.popping=false; }
});

/* ---------- 전체 화면 (안드로이드 · PC 크롬) ----------
   브라우저는 화면을 누를 때만 전체 화면을 허락해요. 아직 전체 화면이 아니면 누를 때마다 다시 시도해요. */
const isStandalone = ()=> matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: standalone)').matches || navigator.standalone===true;
const isTouch = ()=> matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints>0;
const isIOS = ()=> /iP(hone|od|ad)/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const fsEl = ()=> document.fullscreenElement || document.webkitFullscreenElement;
function goFullscreen(){
  if(fsEl() || EXITING) return; const el=document.documentElement, fn = el.requestFullscreen || el.webkitRequestFullscreen;
  if(!fn) return;
  try{ const r = fn.call(el, {navigationUI:'hide'}); if(r && r.catch) r.catch(()=>{}); }catch(e){ try{ fn.call(el); }catch(_){} }
}
if(isTouch() && !isStandalone() && !inAppBrowser()){
  ['pointerup','touchend','click'].forEach(ev=>document.addEventListener(ev, goFullscreen, {capture:true, passive:true}));
  if(isIOS() && !lsGet('petograph_fs_hint', false)){
    setTimeout(()=>{ const b=document.createElement('div'); b.className='fsbar'; b.setAttribute('role','status');
      b.innerHTML = `<span style="flex:1;min-width:0">${t('fsIOS')}</span><button class="btn pri" style="height:38px;font-size:13px;display:flex;padding:0 14px" onclick="lsSet('petograph_fs_hint',true);this.closest('.fsbar').remove()">${t('fsOk')}</button>`;
      document.body.appendChild(b); }, 1500);
  }
}
const syncFs = ()=> document.body.classList.toggle('isfs', !!fsEl() || isStandalone());
document.addEventListener('fullscreenchange', syncFs); document.addEventListener('webkitfullscreenchange', syncFs); syncFs();

/* ---------- 상대 프로필 꾹 B안: 받은 꾹 숫자에 +1 ---------- */
function kkNum(s){ s=String(s||'').replace(/,/g,'').trim(); const n=parseFloat(s)||0;
  return Math.round(/만/.test(s)?n*10000:/천/.test(s)?n*1000:/k$/i.test(s)?n*1000:/m$/i.test(s)?n*1000000:n); }
const __openOther19 = window.openOther;
window.openOther = function(id){
  __openOther19(id); S.otherId = id; const o = OTHERS[id]; if(!o) return;
  const sheet = document.querySelector('#layer .sheet'); if(!sheet) return;
  const cell = sheet.querySelectorAll('.ostats > div')[2]; const sent = !!S.sent[id];
  if(cell){ cell.classList.add('kcell'); const b=cell.querySelector('b'); if(b) b.innerHTML = `<span class="kn">${sent ? (kkNum(tr(o.kkuk))+1).toLocaleString(LANG==='ko'?'ko-KR':'en-US') : esc(tr(o.kkuk))}</span>`; }
  const btn = [...sheet.querySelectorAll('button.btn')].find(b=>/S\.sent\[/.test(b.getAttribute('onclick')||''));
  if(btn){ btn.setAttribute('onclick', `sendOtherKkuk(${JSON.stringify(String(id))})`); btn.className = 'btn '+(sent?'dark':'sec'); btn.textContent = sent ? t('kkukSentCheck') : t('pSendKkuk'); btn.setAttribute('aria-pressed', sent); }
};
function sendOtherKkuk(id){
  if(S.sent[id]){ toast(t('kkukAlready')); return; }
  S.sent[id]=true; openOther(id);
  const sheet=document.querySelector('#layer .sheet'); if(!sheet) return;
  const cell=sheet.querySelector('.kcell'), btn=[...sheet.querySelectorAll('button.btn')].find(b=>(b.getAttribute('onclick')||'').includes('sendOtherKkuk'));
  [cell, btn].forEach(el=>{ if(el){ el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); } });
  if(navigator.vibrate) try{ navigator.vibrate(12); }catch(e){}
  toast(t('kkukSent'));
}

/* ---------- 실종 신고 쓰는 중에 전단 미리보기 (지금 쓰는 내용 그대로) ---------- */
const __openLostForm19 = window.openLostForm;
window.openLostForm = function(k){
  __openLostForm19(k);
  const send = [...document.querySelectorAll('#layer .sheet button.btn')].find(b=>(b.getAttribute('onclick')||'').includes('submitLost'));
  if(!send) return;
  const pv = document.createElement('button'); pv.type='button'; pv.className='btn sec'; pv.style.cssText='width:100%;margin-top:14px;display:flex'; pv.textContent=t('posterPrev');
  pv.onclick = previewPoster; send.parentNode.insertBefore(pv, send); send.style.marginTop='8px';
};
async function previewPoster(){
  if(!LF) return; const place=((document.getElementById('lf-place')||{}).value||'').trim();
  const L = {pet:LF.pet, feats:LF.feats.slice(), place: place || '—', when:t('lostWhens')[LF.when], whenIdx:LF.when, since:Date.now(), date:`${TODAY.y}-${String(TODAY.m+1).padStart(2,'0')}-${String(TODAY.d).padStart(2,'0')}`};
  let url=''; try{ url = (await buildPosterCanvas(L)).toDataURL('image/png'); }catch(e){ toast(t('imgFail')); return; }
  const el=document.createElement('div'); el.className='dim'; el.style.zIndex='55';
  el.innerHTML = `<div class="sheet" role="dialog" aria-label="${esc(t('posterPrev'))}"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px"><h3 class="one" style="min-width:0">${t('posterPrev')}</h3><button class="btn sec" style="height:40px;flex:none;display:flex" onclick="this.closest('.dim').remove()">${t('close')}</button></div>
    <img src="${url}" alt="" style="width:100%;border-radius:12px;box-shadow:0 6px 18px rgba(59,42,32,.15);display:block"><p class="sub" style="font-size:12px;text-align:center;margin:10px 0 0">${t('posterPrevNote')}</p></div>`;
  el.addEventListener('click', e=>{ if(e.target===el) el.remove(); });
  document.getElementById('phone').appendChild(el);
}

/* ---------- 날짜 고르기: '선택' 대신 년 · 월 · 일 ---------- */
const __dateSel19 = window.dateSel || dateSel;
window.dateSel = function(id, val){
  let h = __dateSel19(id, val); let i=0; const ph=LANG==='ko'?[t('datePhY'),t('datePhM'),t('datePhD')]:[t('datePhM'),t('datePhD'),t('datePhY')];
  h = h.replace(new RegExp(`<option value="">${t('datePh')}</option>`,'g'), ()=>`<option value="">${ph[i++]||t('datePh')}</option>`);
  return h;
};
/* 새로 만든 반려동물(이름 없음) 칩 이름 */
const __petChips19 = window.petChips;
window.petChips = function(onPick){
  return __petChips19(onPick).replace(/(<button class="chip[^"]*"[^>]*>)([^<]*?)<\/button>/g, (m, open, label)=> label.trim() && !/^\S+\s*$/.test(label.trim()) || label.trim()==='+' ? m : `${open}${t('newPetChip')}</button>`);
};

/* =========================================================
   v20 — 실종 전단: 글자 세로 가운데 정렬 · 잃어버린 때를 '몇 월 며칠 몇 시'로
   ========================================================= */
const WEEK_KO='일월화수목금토', WEEK_EN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function whenIndex(L){ if(L.whenIdx!=null) return L.whenIdx; const a=D.ko.lostWhens.indexOf(L.when), b=D.en.lostWhens.indexOf(L.when); return a>=0?a:b>=0?b:0; }
/* 잃어버린 때: 신고한 시각에서 고른 만큼 거슬러 올라가 실제 날짜·시각으로 */
function lostAtText(L){
  const idx = whenIndex(L), base = L.since || Date.now(); const MIN=60000;
  const back = [0,30,60,180][idx]; let d = new Date(back!=null ? base - back*MIN : base);
  if(idx===5) d = new Date(base - 86400000);
  const m=d.getMonth()+1, dd=d.getDate(), wk = LANG==='ko'?WEEK_KO[d.getDay()]:WEEK_EN[d.getDay()];
  let h=d.getHours(), mi=Math.round(d.getMinutes()/5)*5; if(mi===60){ mi=0; h=(h+1)%24; }
  const ko = LANG==='ko', approx = idx>=1 && idx<=3;
  const time = ko ? `${h<12?'오전':'오후'} ${(h%12)||12}:${String(mi).padStart(2,'0')}` : `${(h%12)||12}:${String(mi).padStart(2,'0')} ${h<12?'AM':'PM'}`;
  const day = ko ? `${m}월 ${dd}일 (${wk})` : `${wk}, ${MON_EN[m-1]} ${dd}`;
  if(idx===4) return ko ? `${day} 오전` : `${day} · morning`;
  if(idx===5) return ko ? `${day} · 어제` : `${day} · yesterday`;
  return ko ? `${day} ${time}${approx?'쯤':''}` : `${day} · ${approx?'around ':''}${time}`;
}
/* 글자를 실제 글자 높이 기준으로 세로 가운데에 놓기 */
function textMid(x, text, cxv, cy, align){
  x.textAlign = align||'left'; x.textBaseline='alphabetic';
  const m = x.measureText(text); const asc = m.actualBoundingBoxAscent||0, desc = m.actualBoundingBoxDescent||0;
  x.fillText(text, cxv, cy + (asc - desc)/2);
}
window.buildPosterCanvas = async function(L){
  const p = PETS[L.pet]; const nm = pName(p); const head = t('posterHead',p.type);
  const feats = (L.feats||[]).slice(0,3); const when = lostAtText(L);
  const all = [head, nm, kindText(p), L.place, when, feats.join(''), t('pLastPlace'), t('pLastTime'), t('pFooter'), 'PETGRAPH 0123456789·:()'].join('');
  await ensureFonts([["900 84px 'Noto Sans KR'", all],["700 44px 'Noto Sans KR'", all],["500 30px 'Noto Sans KR'", all]]);
  const W=1080, H=1520, M=72; const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  x.fillStyle='#FFFFFF'; x.fillRect(0,0,W,H);
  // 1) 제목 띠 0~180
  const BAND=180; x.fillStyle='#C2410C'; x.fillRect(0,0,W,BAND);
  x.fillStyle='#FFFFFF'; const hd = fitText(x, head, W-M*2, "900 {s}px 'Noto Sans KR', sans-serif", 80, 52); textMid(x, hd, W/2, BAND/2, 'center');
  // 2) 사진 180~800 (글씨 없음)
  const PH0=BAND, PH1=800; cover(x, await loadImg(avatarOf(L.pet) || L.photo), 0, PH0, W, PH1-PH0, 0);
  // 3) 이름 줄: 이름(왼쪽) · 품종(오른쪽)을 같은 가운데 높이에
  const FOOT=110, chipsH = feats.length ? 56+28 : 0, blockH = 100 + chipsH + 3 + 34 + 2*112 - 20;
  const top0 = PH1 + Math.max(24, ((H-FOOT) - PH1 - blockH)/2);
  const NY = top0 + 50; x.fillStyle='#1E1611'; const nmT = fitText(x, nm, 600, "900 {s}px 'Noto Sans KR', sans-serif", 68, 44); textMid(x, nmT, M, NY, 'left');
  x.fillStyle='#6B5444'; const kd = fitText(x, kindText(p), W-M*2-x.measureText(nmT).width-40, "500 {s}px 'Noto Sans KR', sans-serif", 32, 24); textMid(x, kd, W-M, NY, 'right');
  // 4) 특징 칩
  let y = NY + 50;
  if(feats.length){ let cxp=M; const ch=56;
    feats.forEach(f=>{ x.font="700 26px 'Noto Sans KR', sans-serif"; const w=x.measureText(f).width+44; if(cxp+w>W-M) return;
      x.fillStyle='#FBE3D6'; x.beginPath(); x.roundRect(cxp,y,w,ch,ch/2); x.fill(); x.fillStyle='#8F2D07'; textMid(x, f, cxp+22, y+ch/2, 'left'); cxp+=w+12; });
    y += ch + 28; }
  // 5) 구분선 + 정보 두 줄 (라벨 · 값)
  x.fillStyle='#EFE6D8'; x.fillRect(M, y, W-M*2, 3); y += 34;
  const rowH = 112;
  [[t('pLastPlace'), L.place||'—'],[t('pLastTime'), when]].forEach(([l,v],i)=>{ const ry = y + i*rowH;
    x.fillStyle='#7A6352'; x.font="500 28px 'Noto Sans KR', sans-serif"; textMid(x, l, M, ry+18, 'left');
    x.fillStyle='#1E1611'; const vv = fitText(x, v, W-M*2, "700 {s}px 'Noto Sans KR', sans-serif", 44, 30); textMid(x, vv, M, ry+70, 'left'); });
  // 6) 하단 띠: 안내(왼쪽) · 로고(오른쪽) 같은 가운데 높이
  x.fillStyle='#F7F1E8'; x.fillRect(0,H-FOOT,W,FOOT); const FY=H-FOOT/2;
  x.fillStyle='#3B2A20'; const ft = fitText(x, t('pFooter'), W-M*2-330, "700 {s}px 'Noto Sans KR', sans-serif", 28, 20); textMid(x, ft, M, FY, 'left');
  x.font="900 36px 'Noto Sans KR', sans-serif"; const wm = x.measureText('PETGRAPH'); drawWordmark(x, W-M, FY + ((wm.actualBoundingBoxAscent||0)-(wm.actualBoundingBoxDescent||0))/2, 36);
  return c;
};
/* 신고할 때 고른 '언제'를 숫자로도 저장 */
const __submitLost20 = window.submitLost;
window.submitLost = function(){ const idx = LF ? LF.when : null; const fix=()=>{ if(LOST && idx!=null && LOST.whenIdx==null){ LOST.whenIdx = idx; try{ saveLost(); }catch(e){} } }; const r = __submitLost20.apply(this, arguments); fix(); if(r && r.then) r.then(fix); return r; };

/* =========================================================
   v21 — 상단 설정 버튼(로그인 · 로그아웃 · 언어 · 관리자 모드)
         실종 신고: 특징 직접 쓰기 · 마지막으로 본 날짜와 시각 직접 고르기 · 전단 제목 가운데 정렬
   ========================================================= */
Object.assign(D.ko, { settings:'설정', setAccount:'계정', setLogin:'로그인 · 회원가입', setLogout:'로그아웃', setLoggedOut:'로그아웃했어요', setLoggedIn:n=>`${n}님, 반가워요`,
  setLoginSub:'사진과 기록을 안전하게 보관해요', setLang:'언어', setAdmin:'관리자 모드', setAdminDesc:'사진 검수 · 신고 · 실종 관리', setShare:'PETOGRAPH 링크 공유하기', setHome:'홈 화면에 추가하기', setHomeDesc:'전체 화면으로 앱처럼 써요',
  setHomeIOS:'사파리 아래쪽 공유 버튼 ⬆︎ › 홈 화면에 추가', setHomeAnd:'크롬 오른쪽 위 ⋮ › 홈 화면에 추가', setVersion:'버전', setMock:'시안: 실제 로그인은 서버를 연결하면 동작해요', loginAsAdmin:'관리자 계정으로 로그인 (시안)', setSignedWith:p=>`${p}로 로그인함`,
  lostFeat:'특징 (직접 적어 주세요 · 최대 3개)', lostFeatPh:['예) 갈색 털, 오른쪽 귀만 접힘','예) 빨간 목줄','예) 겁이 많아요'],
  lostWhen:'마지막으로 본 날짜와 시각', lostQuick:['지금','30분 전','1시간 전','3시간 전'], lostWhenFuture:'아직 오지 않은 시각이에요', lostWhenOld:'30일 이내만 고를 수 있어요' });
Object.assign(D.en, { settings:'Settings', setAccount:'Account', setLogin:'Sign in · Sign up', setLogout:'Sign out', setLoggedOut:'Signed out', setLoggedIn:n=>`Welcome, ${n}`,
  setLoginSub:'Keep photos and records safe', setLang:'Language', setAdmin:'Admin mode', setAdminDesc:'Photo review · reports · lost pets', setShare:'Share PETOGRAPH link', setHome:'Add to Home Screen', setHomeDesc:'Use it full screen like an app',
  setHomeIOS:'Safari Share ⬆︎ › Add to Home Screen', setHomeAnd:'Chrome ⋮ › Add to Home screen', setVersion:'Version', setMock:'Concept: real sign-in works once the server is connected', loginAsAdmin:'Sign in as admin (concept)', setSignedWith:p=>`Signed in with ${p}`,
  lostFeat:'Features (write your own · up to 3)', lostFeatPh:['e.g. Brown fur, one folded ear','e.g. Red collar','e.g. Very shy'],
  lostWhen:'Last seen date and time', lostQuick:['Now','30 min ago','1 hr ago','3 hr ago'], lostWhenFuture:"That time hasn't happened yet", lostWhenOld:'Pick a time within the last 30 days' });
const APP_VER = '0.9 · 2026.12';
const PROVIDERS = {kakao:['카카오','Kakao'], naver:['네이버','Naver'], apple:['Apple','Apple'], google:['Google','Google'], email:['이메일','Email']};
const ADMIN_FALLBACK = [{id:'u1',name:'김대표',email:'owner@petograph.app',role:'super'},{id:'u2',name:'이운영',email:'ops@petograph.app',role:'super'}];
function account(){ return lsGet('petograph_account', null); }
function adminOf(acc){ if(!acc || !acc.email) return null; const list = lsGet('petograph_admin_users', null) || ADMIN_FALLBACK; return list.find(a=>a.email===acc.email) || null; }

/* ---------- 상단 공유 버튼 → 설정 버튼 ---------- */
(function(){ const b=document.getElementById('hb-share'); if(!b) return; b.id='hb-set'; b.setAttribute('onclick','openSettings()'); b.setAttribute('aria-label', t('settings'));
  b.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B2A20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
})();
const __applyStatic21 = window.applyStatic;
window.applyStatic = function(){ __applyStatic21(); const b=document.getElementById('hb-set'); if(b) b.setAttribute('aria-label', t('settings')); };

const SROW = (icon, title, sub, onclick, right, extra)=>`<button type="button" class="srow" onclick="${onclick}" ${extra||''}><span class="sic">${icon}</span><span style="flex:1;min-width:0;text-align:left"><b class="one" style="display:block;font-size:14px">${title}</b>${sub?`<span class="sub one" style="display:block;font-size:12px">${sub}</span>`:''}</span>${right||'<span style="color:#7A6352;flex:none">›</span>'}</button>`;
function openSettings(){
  const acc = account(), adm = adminOf(acc);
  const ios = /iP(hone|od|ad)/.test(navigator.userAgent);
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('settings')}">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3>${t('settings')}</h3><button class="btn sec" style="height:40px;flex:none;display:flex" onclick="closeLayer()">${t('close')}</button></div>
    <div class="sgrp">${t('setAccount')}</div>
    <div class="sbox">${acc ? `<div class="srow" style="cursor:default"><span class="sic" style="background:#3B2A20;color:#fff;font-weight:900">${esc((acc.name||'?').slice(0,1))}</span><span style="flex:1;min-width:0"><b class="one" style="display:block;font-size:14px">${esc(acc.name)}</b><span class="sub one" style="display:block;font-size:12px">${esc(t('setSignedWith', (PROVIDERS[acc.provider]||['',''])[LANG==='ko'?0:1]))}${adm?' · '+(LANG==='ko'?'관리자':'Admin'):''}</span></span></div>
        ${SROW('<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/></svg>', t('setLogout'), '', 'doLogout()')}`
      : SROW('<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>', t('setLogin'), t('setLoginSub'), 'openLogin()')}</div>
    ${adm ? `<div class="sgrp">${t('setAdmin')}</div><div class="sbox">${SROW('<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>', t('setAdmin'), t('setAdminDesc'), 'goAdmin()', '', 'style="background:#FBE3D6"')}</div>` : ''}
    <div class="sgrp">${t('setLang')}</div>
    <div class="sbox" style="padding:10px"><div class="seg2">${[['ko','한국어'],['en','English']].map(([l,n])=>`<button type="button" class="${LANG===l?'on':''}" aria-pressed="${LANG===l}" onclick="${LANG===l?'':`setLang('${l}')`}">${n}</button>`).join('')}</div></div>
    <div class="sgrp">PETOGRAPH</div>
    <div class="sbox">${SROW('<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>', t('setShare'), '', 'shareLink()')}
      ${isStandalone()?'':SROW('<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M12 9v6M9 12h6"/></svg>', t('setHome'), ios?t('setHomeIOS'):t('setHomeAnd'), `toast(${jsArg(ios?t('setHomeIOS'):t('setHomeAnd'))})`)}
      <div class="srow" style="cursor:default"><span class="sic">i</span><span style="flex:1"><b style="font-size:14px">${t('setVersion')}</b></span><span class="sub" style="flex:none">${APP_VER}</span></div></div>
  </div></div>`);
}
function goAdmin(){ const adm = adminOf(account()); if(!adm){ toast(t('loginSoon')); return; } lsSet('petograph_admin_me', adm.id); location.href = 'admin.html'; }
function doLogout(){ lsSet('petograph_account', null); try{ localStorage.removeItem('petograph_account'); }catch(e){} closeLayer(); render(); toast(t('setLoggedOut')); }
function mockLogin(provider, asAdmin){
  const acc = asAdmin ? {provider:'kakao', name:'김대표', email:'owner@petograph.app'} : {provider, name: LANG==='ko'?'콩이 보호자':'Kongi parent', email:''};
  lsSet('petograph_account', acc); closeLayer(); render(); toast(t('setLoggedIn', acc.name)); setTimeout(openSettings, 300);
}
/* 로그인 창: 시안이라 눌러도 '로그인한 것처럼' 바뀌어요 */
window.openLogin = function(){
  const P = [['kakao','#FEE500','#191919'],['naver','#03C75A','#fff'],['apple','#000','#fff'],['google','#fff','#3B2A20']];
  layer(`<div class="dim" onclick="if(event.target===this)closeLayer()"><div class="sheet" role="dialog" aria-label="${t('loginTitle')}">
    <div style="display:flex;justify-content:flex-end"><button class="ic" aria-label="${t('close')}" onclick="closeLayer()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B2A20" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="center" style="gap:6px;margin-bottom:18px">${WORDMARK(30)}<h3 style="margin-top:8px">${t('loginTitle')}</h3><p class="sub" style="margin:0;text-align:center">${t('guestDesc')}</p></div>
    ${P.map(([id,bg,fg])=>`<button class="btn" style="width:100%;margin-bottom:8px;display:flex;background:${bg};color:${fg};${id==='google'?'border:1.5px solid #D8CBB8':''}" onclick="mockLogin('${id}')">${t('loginWith', PROVIDERS[id][LANG==='ko'?0:1])}</button>`).join('')}
    <button class="btn sec" style="width:100%;display:flex" onclick="mockLogin('email')">${t('loginWith', t('email'))}</button>
    <p class="sub" style="font-size:11px;text-align:center;margin:12px 0 0">${t('loginTerms')}</p>
    <p class="sub" style="font-size:11px;text-align:center;margin:6px 0 0">${t('setMock')}</p>
    <button style="border:0;background:none;color:#7A6352;font-size:12px;text-decoration:underline;width:100%;height:40px" onclick="mockLogin('kakao', true)">${t('loginAsAdmin')}</button>
  </div></div>`);
};
/* 프로필의 계정 카드도 로그인 상태를 따라가요 */
const __accountCard21 = window.accountCard;
window.accountCard = function(){ const acc=account(); if(!acc) return __accountCard21();
  return `<button class="acct" onclick="openSettings()"><div style="flex:1;min-width:0;text-align:left"><b class="one" style="font-size:14px;display:block">${esc(acc.name)}</b><div class="sub one" style="font-size:11.5px;margin-top:2px">${esc(t('setSignedWith', (PROVIDERS[acc.provider]||['',''])[LANG==='ko'?0:1]))}</div></div><span class="pill" style="background:#EFE6D8;color:#3B2A20;flex:none">${t('settings')}</span></button>`; };

/* ---------- 실종 신고: 특징은 직접 쓰고, 날짜 · 시각은 직접 고르기 ---------- */
const pad2 = n=>String(n).padStart(2,'0');
const ymdL = d=>`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`, hmL = d=>`${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
function lfReadAt(){ const dv=(document.getElementById('lf-date')||{}).value, tv=(document.getElementById('lf-time')||{}).value;
  if(!dv) return null; const [y,m,d]=dv.split('-').map(Number), [h,mi]=(tv||'00:00').split(':').map(Number); return new Date(y,m-1,d,h||0,mi||0).getTime(); }
function lfSetAt(ms){ const d=new Date(ms); d.setSeconds(0,0); const di=document.getElementById('lf-date'), ti=document.getElementById('lf-time'); if(di) di.value=ymdL(d); if(ti) ti.value=hmL(d); if(LF) LF.at=d.getTime(); }
function lfFeatsRead(){ return [...document.querySelectorAll('.lf-feat')].map(i=>i.value.trim()).filter(Boolean).slice(0,3); }
const __openLostForm21 = window.openLostForm;
window.openLostForm = function(k){
  if(LF && LF.pet===k && !Array.isArray(LF.free)) LF.free = []; 
  __openLostForm21(k);
  if(!LF.free) LF.free = [];
  const feats = document.getElementById('lf-feats');
  if(feats){ const fld = feats.closest('.fld'); fld.innerHTML = `<label>${t('lostFeat')}</label>${[0,1,2].map(i=>`<input class="inp lf-feat" maxlength="30" value="${esc(LF.free[i]||'')}" placeholder="${esc(t('lostFeatPh')[i])}" oninput="LF.free[${i}]=this.value" style="margin-bottom:6px">`).join('')}`; }
  const when = document.getElementById('lf-when');
  if(when){ const fld = when.closest('.fld'); const now = new Date(); const min = new Date(Date.now()-30*86400000);
    fld.innerHTML = `<label>${t('lostWhen')}</label>
      <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:8px"><input id="lf-date" class="inp" type="date" max="${ymdL(now)}" min="${ymdL(min)}" aria-label="${LANG==='ko'?'날짜':'Date'}" onchange="LF.at=lfReadAt()"><input id="lf-time" class="inp" type="time" step="300" aria-label="${LANG==='ko'?'시각':'Time'}" onchange="LF.at=lfReadAt()"></div>
      <div class="tagwrap" style="margin-top:8px">${t('lostQuick').map((q,i)=>`<button type="button" class="tg" onclick="lfSetAt(Date.now()-${[0,30,60,180][i]}*60000)">${q}</button>`).join('')}</div>`;
    lfSetAt(LF.at || Date.now()); }
};
window.submitLost = async function(){
  const place=(document.getElementById('lf-place')||{}).value||''; if(!place.trim()){ toast(t('lostNeedPlace')); return; }
  const at = lfReadAt() || Date.now();
  if(at > Date.now()+60000){ toast(t('lostWhenFuture')); return; }
  if(at < Date.now()-30*86400000){ toast(t('lostWhenOld')); return; }
  const d = new Date(at);
  LOST = {pet:LF.pet, feats:lfFeatsRead(), place:place.trim(), lat:LF.lat, lng:LF.lng, lostAt:at, when:'', since:at, reportedAt:Date.now(),
    date:ymdL(d), sightings:[]};
  LOST.when = lostAtText(LOST);
  saveLost(); LF=null; S.tab='feed'; render(); toast(t('lostSent')); showPoster(LOST);
};
/* 전단 미리보기도 지금 쓴 특징 · 시각 그대로 */
window.previewPoster = async function(){
  if(!LF) return; const place=((document.getElementById('lf-place')||{}).value||'').trim(); const at = lfReadAt() || Date.now();
  const L = {pet:LF.pet, feats:lfFeatsRead(), place: place || '—', lostAt:at, since:at, date:ymdL(new Date(at))};
  let url=''; try{ url = (await buildPosterCanvas(L)).toDataURL('image/png'); }catch(e){ toast(t('imgFail')); return; }
  const el=document.createElement('div'); el.className='dim'; el.style.zIndex='55';
  el.innerHTML = `<div class="sheet" role="dialog" aria-label="${esc(t('posterPrev'))}"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px"><h3 class="one" style="min-width:0">${t('posterPrev')}</h3><button class="btn sec" style="height:40px;flex:none;display:flex" onclick="this.closest('.dim').remove()">${t('close')}</button></div>
    <img src="${url}" alt="" style="width:100%;border-radius:12px;box-shadow:0 6px 18px rgba(59,42,32,.15);display:block"><p class="sub" style="font-size:12px;text-align:center;margin:10px 0 0">${t('posterPrevNote')}</p></div>`;
  el.addEventListener('click', e=>{ if(e.target===el) el.remove(); });
  document.getElementById('phone').appendChild(el);
};
/* 잃어버린 때: 직접 고른 시각이 있으면 그대로 (쯤 없이) */
const __lostAtText21 = window.lostAtText;
window.lostAtText = function(L){
  if(!L || L.lostAt==null) return __lostAtText21(L);
  const d=new Date(L.lostAt), m=d.getMonth()+1, dd=d.getDate(), wk = LANG==='ko'?WEEK_KO[d.getDay()]:WEEK_EN[d.getDay()], h=d.getHours(), mi=d.getMinutes();
  return LANG==='ko' ? `${m}월 ${dd}일 (${wk}) ${h<12?'오전':'오후'} ${(h%12)||12}:${pad2(mi)}` : `${wk}, ${MON_EN[m-1]} ${dd} · ${(h%12)||12}:${pad2(mi)} ${h<12?'AM':'PM'}`;
};

/* ---------- 전단 제목: 글자 폭을 직접 재서 정확히 가운데에 ---------- */
function textCenterBox(x, text, cx, cy){
  x.textAlign='left'; x.textBaseline='alphabetic';
  const m = x.measureText(text); const w = (m.actualBoundingBoxLeft!=null && m.actualBoundingBoxRight!=null) ? (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) : m.width;
  const left = (m.actualBoundingBoxLeft!=null ? m.actualBoundingBoxLeft : 0);
  const asc = m.actualBoundingBoxAscent!=null ? m.actualBoundingBoxAscent : parseFloat(x.font)*0.8, desc = m.actualBoundingBoxDescent!=null ? m.actualBoundingBoxDescent : parseFloat(x.font)*0.12;
  x.fillText(text, cx - w/2 + left, cy + (asc - desc)/2);
}
const __buildPoster21 = window.buildPosterCanvas;
window.buildPosterCanvas = async function(L){
  const c = await __buildPoster21(L); const x = c.getContext('2d'); const W=c.width, BAND=180, M=72;
  const head = t('posterHead', PETS[L.pet].type);
  x.fillStyle='#C2410C'; x.fillRect(0,0,W,BAND); x.fillStyle='#FFFFFF';
  const hd = fitText(x, head, W-M*2, "900 {s}px 'Noto Sans KR', sans-serif", 76, 48); textCenterBox(x, hd, W/2, BAND/2);
  return c;
};

/* ---------- 시작 ---------- */
applyStatic(); render();
