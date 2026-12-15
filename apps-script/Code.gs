/* ===== DYB Christmas Market — shared rules (used by the website preview AND the Google Apps Script) ===== */
var HEADERS = {
  items:  ['ID','카테고리','이름','가격','초기재고','현재고','당일판매수량','당일재고','1인최대','이미지','판매','설명'],
  users:  ['이름','비밀번호','포인트','학년','담임'],
  orders: ['지급완료','시간','주문번호','담임 선생님','이름','상품ID','상품명','수량','단가','금액','주문후포인트','학생코드','요청ID'],
  box:    ['등급','상품명','이미지','가중치','남은수량','처음수량'],
  roul:   ['칸','표시','상품명','이미지','확률','남은수량'],
  wins:   ['지급완료','시간','담임 선생님','이름','게임','등급','상품명','이미지','학생코드','요청ID'],
  letters:['선생님','학생 이름','내용','학년','시간','편지에 쓴 이름','명단 담임','지급포인트','학생코드','요청ID'],
  comments:['시간','학년','이름','내용','상태','지급포인트','학생코드','요청ID'],
  banned: ['금지어']
};
// 학생은 USER_TABS (학년별 탭) 에서 읽어요
var TAB_NAMES = {items:'물품',orders:'주문',box:'랜덤박스',roul:'룰렛',wins:'당첨기록',letters:'편지',comments:'댓글',banned:'금지어'};
var USER_TABS = [{tab:'학생 명단 [4-5학년]', grades:['4학년','5학년'], color:'#ff8a65'},
                 {tab:'학생 명단 [6학년]', grades:['6학년'], color:'#ba68c8'},
                 {tab:'테스트 학생', grades:null, color:'#9e9e9e', test:true}];
var U_HDR = ['학년','담임 선생님','학생 이름','초기 포인트','남은 포인트','비밀번호','추가 포인트','반영포인트'];
var POINT_CAP = 25000;      // 학생이 쓸 수 있는 최대 포인트 (넘는 부분은 '추가 포인트'로 표시만)
var LETTER_POINTS = 1000;   // 편지 한 번에 주는 포인트
var LETTER_MAX = 1;         // 포인트를 받을 수 있는 편지 수 (1인)
var COMMENT_MAX = 1;        // 1인 댓글 최대 개수
var COMMENT_POINTS = 500;   // 첫 댓글 포인트

var SEED_ITEM_COLS = ['ID','카테고리','이름','가격','재고','1인최대','이미지','판매','설명'];
var SEED = {
  items: [
    ['ticket_box','참가권','랜덤박스 참가권',1000,100,1,'ticket_box','Y'],
    ['ticket_roul','참가권','룰렛 게임 참가권',1000,100,1,'ticket_roul','Y'],
    ['ticket_rps','참가권','선생님과 가위바위보 참가권',500,100,1,'ticket_rps','Y','선생님과 가위바위보를 해서 이기면 특별 간식 제공!'],
    ['cp_word','쿠폰','단어커트 +5',2500,100,1,'cp_word','Y',''],
    ['cp_oral','쿠폰','구두 면제권',3000,100,1,'cp_oral','Y',''],
    ['cp_hw','쿠폰','한과목 숙제 면제권',4000,100,1,'cp_hw','숨김',''],
    ['cp_retest','쿠폰','재시험 면제권',4500,100,1,'cp_retest','Y',''],
    ['cp_all','쿠폰','전체 숙제 면제권',15000,100,1,'cp_all','Y',''],
    ['snack_b','간식','이브의 랜덤 짭짤 과자',1500,100,'','snack_b','Y','이브가 고른 짭짤한 과자 중 하나를 랜덤으로 받아요!'],
    ['snack_c','간식','와비의 랜덤 달콤 과자',1500,100,'','snack_c','Y','와비가 고른 달콤한 과자 중 하나를 랜덤으로 받아요!'],
    ['snack_a','간식','디비의 랜덤 젤리',500,100,'','snack_a','Y','디비가 고른 젤리 중 하나를 랜덤으로 받아요!'],
    ['charpen','문구','크리스마스 4색 볼펜',5000,100,'','charpen','Y',''],
    ['pencil_rand','문구','꼬미의 랜덤 연필',3000,100,'','pencil_rand','Y','꼬미가 고른 크리스마스 연필 or DYB 연필 중 하나를 랜덤으로 받아요!'],
    ['highlighter','문구','형광펜',3000,100,'','highlighter','Y',''],
    ['pouch','문구','수정테이프',4500,100,'','pouch','Y',''],
    ['pen','문구','3색 볼펜',3000,100,'','pen','Y',''],
    ['pen_dyb','문구','DYB 볼펜',3000,100,'','pen_dyb','Y',''],
    ['ring','굿즈','크리스마스 불빛 반지',5000,100,'','ring','Y',''],
    ['squishy','굿즈','크리스마스 스쿼시',4000,100,'','squishy','Y',''],
    ['keyring','굿즈','크리스마스 키링',2000,100,'','keyring','Y',''],
    ['xmas_candy','굿즈','크리스마스 사탕',1000,100,'','lollipop','Y',''],
    ['ic13t52','굿즈','DYB 그립톡',2000,180,'','griptok','Y',''],
    ['eraser_gacha','문구','포스의 랜덤 지우개',3000,100,'','eraser_gacha','Y','포스가 고른 치이카와 or DYB 지우개 중 하나를 랜덤으로 받아요!'],
    ['candy','간식','캔디 (담라)',0,100,'','damla','숨김','랜덤박스 7등 경품 (사이트 판매 X)']
  ],
  users: [
    ['김민준','1234',10000,'샘플',''],['이서연','1234',10000,'샘플',''],['박지호','1234',10000,'샘플',''],['최하은','1234',10000,'샘플',''],['정도윤','1234',10000,'샘플',''],
    ['강서윤','1234',10000,'샘플',''],['조예준','1234',10000,'샘플',''],['윤지우','1234',10000,'샘플',''],['장시우','1234',10000,'샘플',''],['임하린','1234',10000,'샘플','']
  ],
  // 가중치 = 확률(%)
  box: [
    ['1등','배달의 민족 3만원권','baemin',1,1,1],
    ['2등','춘식이 굿즈 (선풍기 or 보조배터리)','fan_battery',1,6,6],
    ['3등','한과목 숙제 면제권','cp_hw',9,100,100],
    ['4등','이브의 랜덤 짭짤 과자','snack_b',10,100,100],
    ['5등','크리스마스 사탕','lollipop',10,100,100],
    ['6등','재시험 면제권','cp_retest',10,100,100],
    ['7등','크리스마스 연필','xmas_pencil',10,100,100],
    ['8등','단어커트 +5','cp_word',20,100,100],
    ['9등','담라 젤리','damla',29,100,100]
  ],
  // 칸, 표시(룰렛 글자), 상품명(시트·당첨 기록), 이미지(비우면 글자만 + 작은 칸), 확률(%), 남은수량
  roul: [
    [1,'랜덤 연필','꼬미의 랜덤 연필','pencil_rand',10,100],
    [2,'랜덤 젤리','디비의 랜덤 젤리','snack_a',10,100],
    [3,'랜덤 달콤과자','와비의 랜덤 달콤 과자','snack_c',10,100],
    [4,'구두 면제권','구두 면제권','cp_oral',10,100],
    [5,'재시험 면제권','재시험 면제권','cp_retest',10,100],
    [6,'단어 커트 +5','단어커트 +5','cp_word',10,100],
    [7,'한번 더','한번 더','again',10,9999],
    [8,'랜덤 지우개','포스의 랜덤 지우개','eraser_gacha',10,100],
    [9,'담라 젤리','담라 젤리','damla',19,100],
    [10,'전체 숙제 면제권','전체 숙제 면제권','',1,100]
  ]
};

function E_num(v){ var n = Number(v); return isNaN(n) ? 0 : n; }
function E_str(v){ return v === null || v === undefined ? '' : String(v).trim(); }
function E_mark(o,k){ (o._dirty = o._dirty || []).indexOf(k) < 0 && o._dirty.push(k); }
// 참가권 3종만 '1인최대'대로, 나머지 모든 물품은 종류별 1개까지
// 1인 구매 제한 (시트 '1인최대' 값과 상관없이 고정): 전부 1개
var LIMIT_FIXED = {};   // 모든 물품(참가권 포함) 종류별 1개
function E_limit(i){ return LIMIT_FIXED[E_str(i['ID'])] || 1; }
function E_hidden(i){ return E_str(i['판매']) === '숨김'; }
function E_onSale(i){ var s = E_str(i['판매']).toUpperCase(); return s !== 'N' && s !== '숨김' && E_str(i['ID']) !== ''; }
var ROUL_AGAIN = '한번 더', ROUL_MISS = '꽝';
var PRIZE_FREE = {'꽝':1, '한번 더':1};   // 수량 제한 없는 칸
/** 게임 상품과 같은 이름의 [물품]을 찾아요. 있으면 그 물품 재고를 같이 써요 (따로 수량 X) */
function E_prizeItem(db, row){
  var nm = E_str(row['상품명']); if (!nm || PRIZE_FREE[nm]) return null;
  db._pi = db._pi || {};
  if (!(nm in db._pi)) db._pi[nm] = db.items.filter(function(i){ return E_str(i['ID']) && E_str(i['이름']) === nm; })[0] || null;
  return db._pi[nm];
}
function E_prizeLeft(db, row){
  if (PRIZE_FREE[E_str(row['상품명'])]) return { left: 9999, init: 9999, free: true };
  var it = E_prizeItem(db, row);
  if (it) { var st = E_stock(db, it); return { left: st.cur, init: Math.max(E_num(it['초기재고']), st.cur), item: it }; }
  var l = E_num(row['남은수량']); return { left: l, init: Math.max(E_num(row['처음수량']), l) };
}

function E_pw(v){ return E_str(v).replace(/\s/g,'').toUpperCase(); }
function E_key(u){ return E_str(u['이름']) + '|' + E_pw(u['비밀번호']); }
function E_isMe(row, u){ var c = E_str(row['학생코드']); return c ? c === E_key(u) : E_str(row['이름']) === E_str(u['이름']); }
/* ---------- 선생님 시연용 계정: 포인트·참가권 무제한, 기록은 하나도 안 남아요 ---------- */
var TEACHER = { name: 'DYB선생님', pw: 'DYB1004', points: 9999999 };
function E_isT(u){ return !!(u && u._teacher); }
/* ---------- 학부모 관전용 계정: 들어와서 구경만 (구매·뽑기·편지·댓글 모두 막힘, 기록 안 남음) ---------- */
var VIEWER = { name: 'DYB학부모', alias: ['DYB학무모'], pw: '1234' };
function E_isViewName(n){ n = E_str(n).replace(/\s/g,''); return n === VIEWER.name || VIEWER.alias.indexOf(n) >= 0; }
function E_isV(u){ return !!(u && u._viewer); }
function E_noView(u){ if (E_isV(u)) throw new Error('관전 모드예요 👀 학부모님 계정은 구경만 할 수 있어요!'); }
function E_findUser(db, name, pw){
  name = E_str(name); pw = E_pw(pw);
  if (!name) throw new Error('이름을 적어 줘!');
  if (E_isViewName(name)) {
    if (pw !== E_pw(VIEWER.pw)) throw new Error('초대장 번호가 틀렸어요!');
    return {'이름':VIEWER.name, '비밀번호':VIEWER.pw, '포인트':0, '학년':'학부모', '담임':'', _viewer:true};
  }
  if (name === TEACHER.name) {
    if (pw !== E_pw(TEACHER.pw)) throw new Error('초대장 번호가 틀렸어요!');
    return {'이름':TEACHER.name, '비밀번호':TEACHER.pw, '포인트':POINT_CAP, '학년':'선생님', '담임':'', _teacher:true};
  }
  var same = db.users.filter(function(x){ return E_str(x['이름']) === name; });
  if (!same.length) throw new Error('명단에 없는 이름이에요. 선생님께 확인해 주세요!');
  var u = same.filter(function(x){ return E_pw(x['비밀번호']) === pw; })[0];
  if (!u) throw new Error('초대장 번호가 틀렸어요!');
  return u;
}
function E_bought(db, u, id){
  return db.orders.reduce(function(s,o){ return (E_isMe(o,u) && E_str(o['상품ID'])===id) ? s + E_num(o['수량']) : s; }, 0);
}
function E_used(db, u, game){
  // '한번 더'는 참가권을 쓰지 않은 것으로 쳐요 (= 참가권 1장 돌려받기)
  return db.wins.filter(function(w){ return E_isMe(w,u) && E_str(w['게임'])===game && E_str(w['상품명'])!==ROUL_AGAIN; }).length;
}
function E_tickets(db, u){
  if (E_isV(u)) return { box: 0, roul: 0 };
  if (E_isT(u)) return { box: 1, roul: 1 };   // 시연: 학생 화면처럼 1장씩 (써도 안 줄어요)
  return { box: E_bought(db,u,'ticket_box') - E_used(db,u,'랜덤박스'),
           roul: E_bought(db,u,'ticket_roul') - E_used(db,u,'룰렛') };
}
function E_state(db, u){
  var name = E_str(u['이름']);
  return {
    user: { name: name, demo: E_isT(u), view: E_isV(u), points: E_num(u['포인트']), tickets: E_tickets(db,u), grade: E_str(u['학년']), teacher: E_str(u['담임']) },
    items: db.items.filter(function(i){ return E_str(i['ID']) !== '' && !E_hidden(i); }).map(function(i){ var id=E_str(i['ID']), st=E_stock(db,i); return { off: !E_onSale(i), prep: E_num(i['가격']) <= 0,
      id:id, cat:E_str(i['카테고리']), name:E_str(i['이름']), price:E_num(i['가격']), stock:st.day, base:st.base,
      limit:E_limit(i), img:E_str(i['이미지']), desc:E_str(i['설명']), mine:(E_isT(u)||E_isV(u)) ? 0 : E_bought(db,u,id) }; }),
    box: db.box.filter(function(b){ return E_str(b['상품명']); }).map(function(b){ var p = E_prizeLeft(db, b); return {grade:E_str(b['등급']), name:E_str(b['상품명']), img:E_str(b['이미지']), left:p.left, init:p.init}; }),
    roul: db.roul.filter(function(r){ return E_str(r['상품명']); }).map(function(r){ return {name:E_str(r['표시']) || E_str(r['상품명']), full:E_str(r['상품명']), img:E_str(r['이미지']), left:E_prizeLeft(db, r).left}; }),
    wins: (function(){ var m = function(w){ return {t:E_str(w['시간']), who:E_who(db,w), nm:E_mask(w['이름']), g:E_gradeOf(db,w), game:E_str(w['게임']), grade:E_str(w['등급']), prize:E_str(w['상품명']), img:E_str(w['이미지'])}; };
      var top = db.wins.filter(function(w){ return E_str(w['등급']) === '1등'; }), rest = db.wins.filter(function(w){ var n = E_str(w['상품명']); return n !== ROUL_MISS && n !== ROUL_AGAIN; }).slice(-60).filter(function(w){ return E_str(w['등급']) !== '1등'; });
      return top.reverse().map(m).concat(rest.reverse().map(m)); })(),
    popular: E_popular(db),
    pools: db.pools || {},
    comments: db.comments.filter(function(c){ var st = E_str(c['상태']); return st !== '숨김' && st !== '자동삭제' && !E_bad(E_str(c['내용']), E_bannedList(db)); })
      .slice(-60).reverse().map(function(c){ return {t:E_str(c['시간']), who:E_who(db,c), text:E_str(c['내용']), mine:E_isMe(c,u)}; }),
    letter: { sent: db.letters.filter(function(l){ return E_isMe(l,u); }).length, max: LETTER_MAX, points: LETTER_POINTS },
    comment: { mine: db.comments.filter(function(c){ return E_isMe(c,u) && E_str(c['상태']) !== '자동삭제'; }).length, max: COMMENT_MAX, points: COMMENT_POINTS },
    myWins: db.wins.filter(function(w){ var n = E_str(w['상품명']); return E_isMe(w,u) && !PRIZE_FREE[n]; }).slice(-30).reverse().map(function(w){ return {t:E_str(w['시간']), game:E_str(w['게임']), grade:E_str(w['등급']), prize:E_str(w['상품명']), img:E_str(w['이미지'])}; }),
    myOrders: db.orders.filter(function(o){ return E_isMe(o,u); }).slice(-30).reverse().map(function(o){ return {t:E_str(o['시간']), no:E_str(o['주문번호']), name:E_str(o['상품명']), qty:E_num(o['수량']), sum:E_num(o['금액'])}; })
  };
}
function E_order(db, req, now){
  var u = E_findUser(db, req.name, req.pw), name = E_str(u['이름']);
  E_noView(u);
  var cart = (req.cart || []).filter(function(c){ return c && E_num(c.qty) > 0; });
  if (!cart.length) throw new Error('장바구니가 비어 있어요!');
  var total = 0, lines = [], inCart = {};
  cart.forEach(function(c){
    var it = db.items.filter(function(i){ return E_str(i['ID']) === E_str(c.id) && E_onSale(i); })[0];
    if (!it) throw new Error('지금 팔지 않는 물건이 장바구니에 있어요.');
    if (E_isT(u)) { var tq = Math.max(1, Math.floor(E_num(c.qty))); total += E_num(it['가격']) * tq; lines.push({it:it, q:tq}); return; }
    if (E_num(it['가격']) <= 0) throw new Error(E_str(it['이름']) + '은(는) 아직 판매 준비 중이에요!');
    var q = Math.floor(E_num(c.qty)), stock = E_stock(db,it).day, lim = E_limit(it);
    if (stock < q) throw new Error(stock <= 0 ? E_str(it['이름']) + '은(는) 오늘 다 팔렸어요!' : E_str(it['이름']) + ' 수량이 부족해요! 조금만 줄여 주세요.');
    if (!(q >= 1)) throw new Error('수량을 다시 확인해 주세요.');
    inCart[E_str(it['ID'])] = (inCart[E_str(it['ID'])] || 0) + q;
    if (E_bought(db,u,E_str(it['ID'])) + inCart[E_str(it['ID'])] > lim) throw new Error(E_str(it['이름']) + '은(는) 한 사람당 ' + lim + '개까지만 살 수 있어요!');
    total += E_num(it['가격']) * q; lines.push({it:it, q:q});
  });
  if (E_isT(u)) return { orderNo: 'DEMO', total: total, demo: true, lines: lines.map(function(l){ return {name:E_str(l.it['이름']), qty:l.q, img:E_str(l.it['이미지'])}; }) };   // 시연용: 저장 안 함
  if (total > E_num(u['포인트'])) throw new Error('포인트가 부족해요! (필요 ' + total.toLocaleString() + ' / 내 포인트 ' + E_num(u['포인트']).toLocaleString() + ')');
  var no = 'D' + String(Date.now()).slice(-6) + Math.floor(Math.random()*90+10);
  u['포인트'] = E_num(u['포인트']) - total; E_mark(u,'포인트');
  lines.forEach(function(l){
    var o = {'시간':now,'주문번호':no,'담임 선생님':E_str(u['담임']),'이름':name,'상품ID':E_str(l.it['ID']),'상품명':E_str(l.it['이름']),'수량':l.q,'단가':E_num(l.it['가격']),'금액':E_num(l.it['가격'])*l.q,'주문후포인트':u['포인트'],'학생코드':E_key(u)};
    db.orders.push(o); (db.newOrders = db.newOrders || []).push(o);
  });
  return { orderNo: no, total: total, lines: lines.map(function(l){ return {name:E_str(l.it['이름']), qty:l.q, img:E_str(l.it['이미지'])}; }) };
}
function E_play(db, req, now, rand){
  var u = E_findUser(db, req.name, req.pw), name = E_str(u['이름']);
  E_noView(u);
  var isRoul = req.game === 'roul', game = isRoul ? '룰렛' : '랜덤박스';
  var t = E_tickets(db, u);
  if (!E_isT(u) && (isRoul ? t.roul : t.box) < 1) throw new Error(game + ' 참가권이 없어요! 마켓에서 참가권을 먼저 사 주세요 🎟️');
  var list = isRoul ? db.roul.filter(function(r){ return E_str(r['상품명']); }) : db.box.filter(function(b){ return E_str(b['상품명']); });
  var cand = [];
  var wk = isRoul ? '확률' : '가중치';
  var useW = !isRoul || list.some(function(r){ return E_str(r['확률']) !== ''; });
  var wt = function(r){ return useW ? E_num(r[wk]) : 1; };
  list.forEach(function(r,i){ if (E_prizeLeft(db, r).left > 0 && wt(r) > 0) cand.push(i); });
  if (!cand.length) throw new Error('상품이 모두 소진되었어요. 선생님께 알려 주세요!');
  var idx;
  var tw = cand.reduce(function(s,i){ return s + wt(list[i]); }, 0), x = rand() * tw;
  idx = cand[cand.length-1];
  for (var k = 0; k < cand.length; k++){ x -= wt(list[cand[k]]); if (x < 0){ idx = cand[k]; break; } }
  var row = list[idx];
  var pl = E_prizeLeft(db, row);
  if (E_isT(u)) return { index: idx, demo: true, prize: { grade: E_str(row['등급']), name: E_str(row['상품명']), img: E_str(row['이미지']) } };   // 시연용: 저장 안 함
  if (!pl.free && !pl.item) { row['남은수량'] = E_num(row['남은수량']) - 1; E_mark(row,'남은수량'); }   // 물품과 연결된 상품은 물품 재고에서 빠짐
  var w = {'시간':now,'담임 선생님':E_str(u['담임']),'이름':name,'게임':game,'등급':E_str(row['등급']),'상품명':E_str(row['상품명']),'이미지':E_str(row['이미지']),'학생코드':E_key(u)};
  db.wins.push(w); (db.newWins = db.newWins || []).push(w);
  return { index: idx, prize: { grade: E_str(row['등급']), name: E_str(row['상품명']), img: E_str(row['이미지']) } };
}

/* ---------- 이름 가리기 / 학년 ---------- */
function E_mask(name){
  var c = Array.from(E_str(name)); if (c.length <= 1) return c.join('');
  if (c.length === 2) return c[0] + '*';
  return c[0] + new Array(c.length - 1).join('*') + c[c.length-1];
}
function E_gradeOf(db, row){
  var code = E_str(row['학생코드']), g = E_str(row['학년']);
  if (!g) { var u = db.users.filter(function(x){ return code ? E_key(x) === code : E_str(x['이름']) === E_str(row['이름']); })[0]; g = u ? E_str(u['학년']) : ''; }
  return /학년/.test(g) ? g : '';
}
function E_who(db, row){ var g = E_gradeOf(db, row); return E_mask(row['이름']) + (g ? ' (' + g + ')' : ''); }

/* ---------- 비속어 필터 ---------- */
var BAD_KO = ['야르','밤티','아자스','쌰갈','샤갈','샤걀','샤발','쌰발','쉬발','쒸발','씌발','씨바','시바','씌바','시이발','씨이발','쉬바','쉬벌','슈벌','시벌탱','십새','씹새','니미럴','개씨','개시키','개쉑','개섹','쉑','좆밥','ㅈ밥','존맛','존잼','존귀','존버','개노잼','느그','니애비','앰창','엠생','병맛','븅딱','찐찌버거','응애','딱대','시발','씨발','씨팔','시팔','씨빨','시빨','쓰발','쓰벌','씨벌','시벌','십알','씹','ㅅㅂ','ㅆㅂ','ㅅㅃ','ㅆㅃ','ㅅ발','시ㅂ','씨ㅂ','슈발','수발럼',
  '병신','븅신','빙신','병쉰','ㅂㅅ','ㅄ','븅','존나','졸라','존내','졸래','ㅈㄴ','좆','좃','ㅈ같','지랄','ㅈㄹ','지럴','염병','옘병','ㅇㅂ',
  '개새','개색','개세','개쉐','개섀','개샛','새끼','색끼','섀끼','쌔끼','ㅅㄲ','개같','개년','개놈','개소리','개빡','개좆','개씹',
  '미친','미칀','미췬','ㅁㅊ','또라이','돌아이','도라이','ㄸㄹㅇ','꺼져','닥쳐','닥치','ㄲㅈ','ㄷㅊ','엿먹','엠창','니애미','니미','느금','니엄','애미','애비','에미','애자',
  '찐따','장애인','등신','멍청','바보','쪼다','머저리','빡대가리','대가리','돼지새','뒤져','뒤지','죽어','죽을래','죽여','자살','꺼지',
  '썅','쌍놈','쌍년','년아','놈아','니가뭔데','패드립','섹스','야동','젖꼭','sexy','엉덩이','변태','성기','일베','틀딱','한남','김치녀','메갈','급식충','맘충','충새끼',
  'tlqkf','tlqk','qudtls','whssk','wlfkf','rotoRl','rotori','ehfdk','ckwl','alcls','tq'];
var BAD_EN = ['sibal','ssibal','shibal','sibbal','byungsin','byeongsin','jonna','jonnna','gaesaekki','gaesaeki','michin','jiral','fuck','fuk','fck','phuck','fvck','shit','sh1t','bitch','biatch','b1tch','asshole','bastard','cunt','motherf','dickhead','nigg','whore','slut','pussy','retard','faggot','bullshit','jackass','wanker','twat','douche','stfu','wtf','porn','penis','vagina','boob'];
var BAD_EN_WORD = ['ass','dick','damn','hell','crap','sex','idiot','stupid','dumb','loser','ugly','shut up','kill','die','gay','fat','moron','suck','sucks','screw'];
function E_bannedList(db){ return (db.banned || []).map(function(b){ return E_str(b['금지어']); }).filter(String); }
function E_norm(t){
  return String(t || '').toLowerCase()
    .replace(/[@4]/g,'a').replace(/[$5]/g,'s').replace(/0/g,'o').replace(/[1!|]/g,'i').replace(/3/g,'e').replace(/7/g,'t')
    .replace(/[^a-z가-힣ㄱ-ㅎㅏ-ㅣ]/g,'');
}
// 띄어쓰기 단위로 나누되, 한 글자씩 띄워 쓴 건 다시 붙여요 ("씨 발" → "씨발", "5학년 아폴로"는 그대로 둘)
function E_toks(raw){
  var out = [], buf = '';
  String(raw).split(/\s+/).forEach(function(t){ var x = E_norm(t); if (!x) return;
    if (x.length === 1) { buf += x; return; }
    if (buf) { out.push(buf); buf = ''; } out.push(x); });
  if (buf) out.push(buf);
  return out;
}
function E_bad(text, extra){
  // '학년·작년·2026년' 같은 말의 '년'은 욕으로 보지 않아요 (예: "5학년 아폴로" → '년아' 오탐 방지)
  var raw = String(text || '').replace(/([0-9학작내소매일이삼사오육칠팔구십백천])년/g, '$1'),
      n = E_norm(raw), rawLower = raw.toLowerCase(), ko = n.replace(/[a-z]/g,''), toks = E_toks(raw);
  var list = BAD_KO.concat(BAD_EN).concat(extra || []);
  for (var i = 0; i < list.length; i++){ var w = E_norm(list[i]); if (!w) continue;
    if (w.length >= 3) { if (n.indexOf(w) >= 0 || ko.indexOf(w) >= 0) return true; continue; }
    // 두 글자 이하 금지어는 띄어쓰기를 넘어서 이어 붙여 찾지 않아요 ("한 개 같이" ≠ '개같')
    for (var k = 0; k < toks.length; k++){ var t = toks[k]; if (t.indexOf(w) >= 0 || t.replace(/[a-z]/g,'').indexOf(w) >= 0) return true; }
  }
  var words = rawLower.replace(/[@4]/g,'a').replace(/[$5]/g,'s').replace(/0/g,'o').replace(/[1!]/g,'i').replace(/3/g,'e').replace(/[^a-z\s]/g,' ');
  for (var j = 0; j < BAD_EN_WORD.length; j++){
    if (new RegExp('(^|\\s)' + BAD_EN_WORD[j] + '(\\s|$)').test(words)) return true;
  }
  return false;
}

/* ---------- 편지 / 댓글 ---------- */
function E_letter(db, req, now){
  var u = E_findUser(db, req.name, req.pw), text = E_str(req.text), writer = E_str(req.writer) || E_str(u['이름']), teacher = E_str(req.teacher);
  E_noView(u);
  if (!teacher) throw new Error('받는 선생님 이름을 써 줘! ✏️');
  if (Array.from(text).length < 10) throw new Error('편지를 조금만 더 길게 써 줄래? (10글자 이상) ✏️');
  if (Array.from(text).length > 600) throw new Error('편지가 너무 길어요! 600글자까지만 써 줘.');
  if (E_bad(text + ' ' + writer + ' ' + teacher, E_bannedList(db))) throw new Error('고운 말로 다시 써 줄래? 🙏');
  if (E_isT(u)) return { reward: LETTER_POINTS, writer: writer, teacher: teacher, demo: true };   // 시연용: 저장 안 함
  var sent = db.letters.filter(function(l){ return E_isMe(l,u); }).length;
  var reward = sent < LETTER_MAX ? LETTER_POINTS : 0;
  if (reward) { u['포인트'] = E_num(u['포인트']) + reward; E_mark(u,'포인트'); }
  var row = {'선생님':teacher,'학생 이름':E_str(u['이름']),'내용':text,'학년':E_str(u['학년']),'시간':now,'편지에 쓴 이름':writer,'명단 담임':E_str(u['담임']),'지급포인트':reward,'학생코드':E_key(u)};
  db.letters.push(row); (db.newLetters = db.newLetters || []).push(row);
  return { reward: reward, writer: writer, teacher: teacher };
}
function E_comment(db, req, now){
  var u = E_findUser(db, req.name, req.pw), text = E_str(req.text).replace(/\s+/g,' ');
  E_noView(u);
  if (Array.from(text).length < 2) throw new Error('댓글을 써 줘!');
  if (Array.from(text).length > 100) throw new Error('댓글은 100글자까지만 쓸 수 있어요!');
  var mine = db.comments.filter(function(c){ return E_isMe(c,u) && E_str(c['상태']) !== '자동삭제'; }).length;
  if (E_isT(u)) return E_bad(text, E_bannedList(db)) ? { bad: true, msg: '나쁜 말이 있어서 댓글이 바로 지워졌어요 🧹 고운 말로 다시 써 줘!' } : { bad: false, reward: COMMENT_POINTS, demo: true };   // 시연용: 저장 안 함
  var bad = E_bad(text, E_bannedList(db));
  if (!bad && mine >= COMMENT_MAX) throw new Error('댓글은 한 사람당 ' + COMMENT_MAX + '개까지 쓸 수 있어요!');
  var reward = (!bad && mine === 0) ? COMMENT_POINTS : 0;
  if (reward) { u['포인트'] = E_num(u['포인트']) + reward; E_mark(u,'포인트'); }
  var row = {'시간':now,'학년':E_str(u['학년']),'이름':E_str(u['이름']),'내용':text,'상태':bad ? '자동삭제' : '','지급포인트':reward,'학생코드':E_key(u)};
  db.comments.push(row); (db.newComments = db.newComments || []).push(row);
  return bad ? { bad: true, msg: '나쁜 말이 있어서 댓글이 바로 지워졌어요 🧹 고운 말로 다시 써 줘!' } : { bad: false, reward: reward };
}

/* ---------- 재고: 초기재고 / 현재고(자동) / 당일판매수량 / 당일재고(자동) ---------- */
function E_seedItems(){ return SEED.items.map(function(r){ var o = {}; SEED_ITEM_COLS.forEach(function(k,i){ o[k] = r[i] === undefined ? '' : r[i]; });
  o['초기재고'] = o['재고']; o['현재고'] = o['재고']; o['당일판매수량'] = ''; o['당일재고'] = o['재고'];
  return HEADERS.items.map(function(k){ return o[k] === undefined ? '' : o[k]; }); }); }
function E_day(t){ return E_str(t).slice(0,5); }   // '12/17 10:00:00' → '12/17'
function E_sold(db, id, today){
  var nKey = db.orders.length + '/' + (db.wins || []).length;
  if (!db._soldAll || db._soldN !== nKey) {
    db._soldAll = {}; db._soldDay = {}; db._soldN = nKey;
    var add = function(k, q, t){ db._soldAll[k] = (db._soldAll[k] || 0) + q; if (E_day(t) === db.today) db._soldDay[k] = (db._soldDay[k] || 0) + q; };
    db.orders.forEach(function(o){ add(E_str(o['상품ID']), E_num(o['수량']), o['시간']); });
    // 룰렛·랜덤박스에서 나간 상품도 같은 물품 재고에서 빠져요
    (db.wins || []).forEach(function(w){ var it = E_prizeItem(db, w); if (it) add(E_str(it['ID']), 1, w['시간']); });
  }
  return (today ? db._soldDay[id] : db._soldAll[id]) || 0;
}
function E_stock(db, i){
  var id = E_str(i['ID']), init = E_num(i['초기재고']), cur = Math.max(0, init - E_sold(db, id));
  var q = E_str(i['당일판매수량']);
  if (q === '') return { init: init, cur: cur, day: cur, base: init };
  var day = Math.max(0, Math.min(E_num(q) - E_sold(db, id, db.today), cur));
  return { init: init, cur: cur, day: day, base: E_num(q) };
}

/* ---------- 인기 상품 TOP 3 (참가권 제외, 팔린 수량 순) ---------- */
function E_popular(db){
  var cnt = {};
  db.orders.forEach(function(o){ var id = E_str(o['상품ID']); if (!id || id.indexOf('ticket_') === 0) return; cnt[id] = (cnt[id] || 0) + E_num(o['수량']); });
  return Object.keys(cnt).map(function(id){ var it = db.items.filter(function(i){ return E_str(i['ID']) === id; })[0];
      return it && E_onSale(it) ? {id:id, name:E_str(it['이름']), img:E_str(it['이미지']), sold:cnt[id]} : null; })
    .filter(Boolean).sort(function(a,b){ return b.sold - a.sold; }).slice(0,3);
}

/* ===== Google Apps Script 부분 (시트와 연결) ===== */

/** 처음 한 번만 실행: 탭과 샘플 데이터를 만들어요. 이미 내용이 있는 탭은 건드리지 않아요. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var seedFor = { items: E_seedItems(), users: SEED.users, orders: [], box: SEED.box, roul: SEED.roul, wins: [], letters: [], comments: [], banned: [] };
  var colors = { items:'#e5403a', users:'#1f7a4d', orders:'#b50005', box:'#ffc83d', roul:'#2fa36b', wins:'#7cc8ff', letters:'#ff8fab', comments:'#9575cd', banned:'#616161' };
  Object.keys(TAB_NAMES).forEach(function(k){
    if (k === 'items') return;   // 물품은 [물품 구매] 탭에서 관리해요
    var sh = ss.getSheetByName(TAB_NAMES[k]) || ss.insertSheet(TAB_NAMES[k]);
    if (sh.getLastRow() > 0) { if (k === 'items') migrateStock_(sh); if (k === 'letters' || k === 'items' || k === 'orders' || k === 'wins') reorderCols_(sh, HEADERS[k]); ensureCols_(sh, HEADERS[k]); return; }
    var h = HEADERS[k];
    sh.getRange(1,1,1,h.length).setValues([h]).setFontWeight('bold').setBackground(colors[k]).setFontColor(k==='box'?'#3a2420':'#ffffff');
    sh.setFrozenRows(1);
    if (k === 'users') sh.getRange('B:B').setNumberFormat('@');
    var rows = seedFor[k];
    if (rows.length) sh.getRange(2,1,rows.length,h.length).setValues(rows.map(function(r){ var o = r.slice(0, h.length); while (o.length < h.length) o.push(''); return o; }));
    sh.autoResizeColumns(1, h.length);
  });
  setupUserTabs_();
  migrate_(ss);
  if (!mkIsNew_(ss.getSheetByName(BUY_TAB))) 물품통합_();   // [물품] + [물품 구매] → [물품 구매] 하나로 (한 번만)
  var first = ss.getSheetByName('시트1') || ss.getSheetByName('Sheet1');
  if (first && first.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(first);
  SpreadsheetApp.getUi && SpreadsheetApp.flush();
}

function loadDB_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), db = { _sh:{}, _hdr:{}, newOrders:[], newWins:[], today: Utilities.formatDate(new Date(), 'Asia/Seoul', 'MM/dd') };
  Object.keys(TAB_NAMES).forEach(function(k){
    if (k === 'items') return;
    var sh = ss.getSheetByName(TAB_NAMES[k]);
    if (!sh) { setup(); sh = ss.getSheetByName(TAB_NAMES[k]); }
    if (!sh) throw new Error('"' + TAB_NAMES[k] + '" 탭이 없어요. setup을 먼저 실행해 주세요.');
    var vals = sh.getDataRange().getValues(), h = vals[0].map(function(x){ return String(x).trim(); });
    db._sh[k] = sh; db._hdr[k] = h;
    db[k] = vals.slice(1).map(function(r, i){
      var o = { _r: i + 2 }; h.forEach(function(name, j){ var v = r[j]; o[name] = (v instanceof Date) ? Utilities.formatDate(v, 'Asia/Seoul', 'MM/dd HH:mm:ss') : v; }); return o;
    }).filter(function(o){ return h.some(function(name){ return name !== '지급완료' && o[name] !== '' && o[name] !== null; }); });
  });
  loadItems_(ss, db);
  loadUsers_(ss, db);
  try { db.pools = mkPools_(ss) || loadPools_(ss); } catch (x) { db.pools = {}; }
  // 랜덤박스 '처음수량'이 비어 있으면 지금 남은수량으로 채워요 (재고 퍼센트 계산용)
  db.box.forEach(function(b){ if (E_str(b['처음수량']) === '' && E_str(b['상품명'])) { b['처음수량'] = E_num(b['남은수량']); var c = db._hdr.box.indexOf('처음수량') + 1; if (c > 0) db._sh.box.getRange(b._r, c).setValue(b['처음수량']); } });
  return db;
}

/** 학생: [학생 명단 [4-5학년]] [학생 명단 [6학년]] [테스트 학생] 탭에서 읽어요. 아직 안 바꾼 시트면 예전 [학생] 탭에서 읽어요. */
function loadUsers_(ss, db) {
  db.users = [];
  var found = false;
  USER_TABS.forEach(function(T){
    var sh = ss.getSheetByName(T.tab); if (!sh || sh.getLastRow() < 2) { if (sh) found = true; return; }
    found = true;
    var vals = sh.getRange(1,1,sh.getLastRow(),Math.max(sh.getLastColumn(),U_HDR.length)).getValues(), h = vals[0].map(function(x){ return String(x).trim(); });
    var c = function(n){ return h.indexOf(n); };
    if (c('학생 이름') < 0 || c('비밀번호') < 0 || c('남은 포인트') < 0) return;
    vals.slice(1).forEach(function(r, i){
      var name = E_str(r[c('학생 이름')]), pw = E_pw(r[c('비밀번호')]); if (!name || !pw || name === TEACHER.name || E_isViewName(name)) return;
      var g = E_str(r[c('학년')]) || (T.grades && T.grades.length === 1 ? T.grades[0] : '');
      db.users.push({'이름':name, '비밀번호':pw, '포인트':E_num(r[c('남은 포인트')]), '학년':g, '담임':E_str(r[c('담임 선생님')]), _r:i+2, _sh:sh, _pc:c('남은 포인트')+1});
    });
  });
  if (found) return;
  var old = ss.getSheetByName('학생');   // 예전 구조
  if (!old || old.getLastRow() < 2) return;
  var ov = old.getDataRange().getValues(), oh = ov[0].map(function(x){ return String(x).trim(); }), oc = function(n){ return oh.indexOf(n); };
  ov.slice(1).forEach(function(r, i){
    var name = E_str(r[oc('이름')]); if (!name) return;
    db.users.push({'이름':name, '비밀번호':E_pw(r[oc('비밀번호')]), '포인트':E_num(r[oc('포인트')]), '학년':E_str(r[oc('학년')]), '담임':E_str(r[oc('담임')]), _r:i+2, _sh:old, _pc:oc('포인트')+1});
  });
}

function saveDB_(db) {
  db.users.forEach(function(o){ if ((o._dirty || []).indexOf('포인트') >= 0 && o._sh && o._pc > 0) o._sh.getRange(o._r, o._pc).setValue(o['포인트']); });
  ['items','box','roul'].forEach(function(k){
    db[k].forEach(function(o){
      (o._dirty || []).forEach(function(name){
        var c = db._hdr[k].indexOf(name) + 1;
        if (c > 0) db._sh[k].getRange(o._r, c).setValue(o[name]);
      });
    });
  });
  [['orders', db.newOrders], ['wins', db.newWins], ['letters', db.newLetters], ['comments', db.newComments]].forEach(function(p){
    var k = p[0], rows = p[1] || [];
    if (!rows.length) return;
    var h = db._hdr[k], sh = db._sh[k], start = sh.getLastRow() + 1, tc = h.indexOf('시간') + 1;
    if (tc > 0) sh.getRange(start, tc, rows.length, 1).setNumberFormat('@');
    var pc = h.indexOf('지급완료') + 1;
    if (pc > 0) { var cb = sh.getRange(start, pc, rows.length, 1); cb.insertCheckboxes(); rows.forEach(function(o){ o['지급완료'] = false; }); }
    sh.getRange(start, 1, rows.length, h.length).setValues(rows.map(function(o){ return h.map(function(name){ return o[name] === undefined ? '' : o[name]; }); }));
  });
  SpreadsheetApp.flush();
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet() { return json_({ ok: true, msg: 'DYB Christmas Market 연결 성공! 🎄' }); }

/* 시스템 오류(시트 바쁨·시간 초과 등)는 retry:true 로 알려서 사이트가 같은 요청번호로 다시 보내요.
   같은 요청번호(rid)는 두 번 처리하지 않아요 → 다시 보내도 주문·당첨이 두 번 생기지 않아요. */
var RID_TABS = { order:'orders', play:'wins', letter:'letters', comment:'comments' };
function isSysErr_(msg) {
  return /Exception|Service|timed out|timeout|Too many|too many|limit|Lock|lock|Internal|unavailable|Unexpected|사용 한도|시간 초과|초과되었|서버 오류|일시적|잠시 후 다시|INTERNAL|Address|null|undefined|is not a function|Cannot read/i.test(String(msg));
}
function ridCol_(db, k) {
  var h = db._hdr[k]; if (h.indexOf('요청ID') >= 0) return;
  db._hdr[k] = ensureCols_(db._sh[k], ['요청ID']);
}
/** 이미 처리한 요청이면 그때 결과를 다시 만들어 줘요 */
function ridReplay_(db, req) {
  var k = RID_TABS[req.action], rid = String(req.rid || ''); if (!k || !rid) return null;
  var rows = db[k].filter(function(o){ return String(o['요청ID'] || '') === rid; }); if (!rows.length) return null;
  if (req.action === 'order') {
    var total = rows.reduce(function(s, o){ return s + E_num(o['금액']); }, 0);
    return { orderNo: E_str(rows[0]['주문번호']), total: total, lines: rows.map(function(o){
      var it = db.items.filter(function(i){ return E_str(i['ID']) === E_str(o['상품ID']); })[0];
      return { name: E_str(o['상품명']), qty: E_num(o['수량']), img: it ? E_str(it['이미지']) : '' }; }) };
  }
  if (req.action === 'play') {
    var w = rows[0], isRoul = E_str(w['게임']) === '룰렛';
    var list = isRoul ? db.roul.filter(function(r){ return E_str(r['상품명']); }) : db.box.filter(function(b){ return E_str(b['상품명']); });
    var idx = -1; list.forEach(function(r, i){ if (idx < 0 && E_str(r['상품명']) === E_str(w['상품명'])) idx = i; });
    return { index: Math.max(idx, 0), prize: { grade: E_str(w['등급']), name: E_str(w['상품명']), img: E_str(w['이미지']) } };
  }
  if (req.action === 'letter') return { reward: E_num(rows[0]['지급포인트']), writer: E_str(rows[0]['편지에 쓴 이름']), teacher: E_str(rows[0]['선생님']) };
  var c = rows[0]; return E_str(c['상태']) === '자동삭제' ? { bad: true, msg: '나쁜 말이 있어서 댓글이 바로 지워졌어요 🧹 고운 말로 다시 써 줘!' } : { bad: false, reward: E_num(c['지급포인트']) };
}

function doPost(e) {
  var req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return json_({ ok:false, err:'잘못된 요청이에요.' }); }
  var write = !!RID_TABS[req.action], locked = false;
  var lock = LockService.getScriptLock();
  try {
    if (write) {
      locked = lock.tryLock(30000);
      if (!locked) return json_({ ok:false, retry:true, err:'지금 친구들이 많이 몰렸어요! 잠깐만 기다려 줘요 🙏' });
    }
    var db = loadDB_(), now = Utilities.formatDate(new Date(), 'Asia/Seoul', 'MM/dd HH:mm:ss'), res = { ok: true };
    try { var P = PropertiesService.getScriptProperties(); if (P.getProperty('stockDay') !== db.today) { writeStock_(db); P.setProperty('stockDay', db.today); } } catch (x) {}
    if (req.action === 'login' || req.action === 'state') {
      res.state = E_state(db, E_findUser(db, req.name, req.pw));
      return json_(res);
    }
    if (!write) throw new Error('알 수 없는 요청이에요.');
    var k = RID_TABS[req.action];
    try { ridCol_(db, k); } catch (x) {}
    var again = ridReplay_(db, req);
    if (again) { res.result = again; res.replay = true; }
    else {
      var fn = { order: E_order, play: function(d, r, n){ return E_play(d, r, n, Math.random); }, letter: E_letter, comment: E_comment }[req.action];
      res.result = fn(db, req, now);
      if (!res.result.demo) {
        var nk = { orders:'newOrders', wins:'newWins', letters:'newLetters', comments:'newComments' }[k];
        (db[nk] || []).forEach(function(o){ o['요청ID'] = String(req.rid || ''); });
        saveDB_(db);
        // 저장 뒤 정리 작업은 실패해도 학생 결과에는 영향 없게
        if (req.action === 'order' || req.action === 'play') { try { writeStock_(db); } catch (x) {} }
      }
    }
    try { res.state = E_state(db, E_findUser(db, req.name, req.pw)); } catch (x) { res.state = null; }
    return json_(res);
  } catch (err) {
    var msg = String(err && err.message || err);
    return json_({ ok:false, retry: isSysErr_(msg), err: isSysErr_(msg) ? '시트가 잠깐 바빠요. 다시 시도할게요!' : msg });
  } finally {
    if (locked) { try { lock.releaseLock(); } catch (x) {} }
  }
}

/** 기존 탭에 새 제목 칸이 없으면 맨 오른쪽에 추가해요 (데이터는 그대로). */
function ensureCols_(sh, want) {
  var lc = Math.max(sh.getLastColumn(), 1);
  var h = sh.getRange(1,1,1,lc).getValues()[0].map(function(x){ return String(x).trim(); });
  want.forEach(function(name){
    if (h.indexOf(name) < 0) { h.push(name); sh.getRange(1, h.length).setValue(name).setFontWeight('bold'); }
  });
  return h;
}

/** 탭의 칸 순서를 원하는 제목 순서로 바꿔요 (데이터는 제목을 따라 함께 옮겨져요). */
function reorderCols_(sh, want) {
  var lr = sh.getLastRow(), lc = sh.getLastColumn(); if (lr < 1 || lc < 1) return;
  var v = sh.getRange(1,1,lr,lc).getValues(), h = v[0].map(function(x){ return String(x).trim(); });
  if (h['이름'] === undefined && h.indexOf('이름') >= 0 && want.indexOf('학생 이름') >= 0) h[h.indexOf('이름')] = '학생 이름';
  if (h.indexOf('담임') >= 0 && want.indexOf('명단 담임') >= 0) h[h.indexOf('담임')] = '명단 담임';
  var order = want.concat(h.filter(function(x){ return x && want.indexOf(x) < 0; }));
  if (order.join('|') === h.join('|')) return;
  var out = [order].concat(v.slice(1).map(function(r){ return order.map(function(name){ var i = h.indexOf(name); return i >= 0 ? r[i] : ''; }); }));
  sh.getRange(1,1,lr,Math.max(lc, order.length)).clearContent();
  sh.getRange(1,1,out.length,order.length).setValues(out);
}

/** 이미 쓰던 시트를 새 규칙에 맞게 고쳐요 (여러 번 실행해도 안전해요). */
function migrate_(ss) {
  // 1) 스페셜 메뉴(떡볶이·돌려돌려 랜덤 룰렛) 물품 삭제
  var it = ss.getSheetByName(TAB_NAMES.items);
  if (it && it.getLastRow() > 1) {
    var h = it.getRange(1,1,1,it.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var ic = h.indexOf('ID'), cc = h.indexOf('카테고리');
    var v = it.getRange(2,1,it.getLastRow()-1,h.length).getValues();
    for (var i = v.length - 1; i >= 0; i--) {
      var id = String(v[i][ic]).trim();
      if (id === 'tteok' || id === 'roulette' || String(v[i][cc]).trim() === '스페셜') it.deleteRow(i + 2);
    }
    // 2) 가위바위보 참가권 추가 (없을 때만), 룰렛 참가권 바로 아래에
    v = it.getLastRow() > 1 ? it.getRange(2,1,it.getLastRow()-1,h.length).getValues() : [];
    var ids = v.map(function(r){ return String(r[ic]).trim(); });
    if (ids.indexOf('ticket_rps') < 0) {
      var seed = E_seedItems().filter(function(r){ return r[0] === 'ticket_rps'; })[0];
      var row = h.map(function(name){ var j = HEADERS.items.indexOf(name); return j >= 0 && seed[j] !== undefined ? seed[j] : ''; });
      var at = ids.indexOf('ticket_roul'); at = at >= 0 ? at + 2 : 1;
      it.insertRowAfter(at); it.getRange(at + 1, 1, 1, h.length).setValues([row]);
    }
  }
  try { renameBuyPool_(ss); } catch (x) {}
  // 2-1) 랜덤 간식 이름 변경 (ID 기준)
  var NEWNM = {'snack_a':'디비의 랜덤 젤리','snack_b':'이브의 랜덤 짭짤 과자','snack_c':'와비의 랜덤 달콤 과자','eraser_gacha':'포스의 랜덤 지우개'};
  var OLDNM = {'랜덤 사탕 or 젤리':'snack_a','디비의 랜덤 사탕과 젤리':'snack_a','추억의 옛날과자 (짭짤)':'snack_b','추억의 옛날과자 (달콤)':'snack_c','랜덤 지우개 뽑기':'eraser_gacha'};
  [TAB_NAMES.items, TAB_NAMES.box, TAB_NAMES.roul].forEach(function(tn){
    var t = ss.getSheetByName(tn); if (!t || t.getLastRow() < 2) return;
    var th = t.getRange(1,1,1,t.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var col = th.indexOf(tn === TAB_NAMES.items ? '이름' : '상품명'); if (col < 0) return;
    var v = t.getRange(2, col+1, t.getLastRow()-1, 1).getValues();
    v.forEach(function(r, i){ var id = OLDNM[String(r[0]).trim()]; if (id) t.getRange(i+2, col+1).setValue(NEWNM[id]); });
  });
  // 2-4) 룰렛 표시 '랜덤 사탕' → '랜덤 젤리', 물품 1인최대는 모두 1 (사이트도 1개만 팔아요)
  (function(){
    var t = ss.getSheetByName(TAB_NAMES.roul);
    if (t && t.getLastRow() > 1) {
      var th = t.getRange(1,1,1,t.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
      var dc = th.indexOf('표시');
      if (dc >= 0) t.getRange(2, dc+1, t.getLastRow()-1, 1).getValues().forEach(function(r, i){ if (String(r[0]).trim() === '랜덤 사탕') t.getRange(i+2, dc+1).setValue('랜덤 젤리'); });
    }
    var it = ss.getSheetByName(TAB_NAMES.items);
    if (it && it.getLastRow() > 1) {
      var ih = it.getRange(1,1,1,it.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
      var lc = ih.indexOf('1인최대'), idc = ih.indexOf('ID');
      if (lc >= 0 && idc >= 0) {
        var n = it.getLastRow()-1, ids = it.getRange(2, idc+1, n, 1).getValues(), cur = it.getRange(2, lc+1, n, 1).getValues();
        var out = ids.map(function(r, i){ return [String(r[0]).trim() ? 1 : cur[i][0]]; });
        if (out.some(function(r, i){ return String(r[0]) !== String(cur[i][0]); })) it.getRange(2, lc+1, n, 1).setValues(out);
      }
    }
  })();
  // 2-3) 랜덤박스 6등: 랜덤 필기구 → 크리스마스 연필
  (function(){
    var t = ss.getSheetByName(TAB_NAMES.box); if (!t || t.getLastRow() < 2) return;
    var th = t.getRange(1,1,1,t.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var nc = th.indexOf('상품명'), mc = th.indexOf('이미지'); if (nc < 0) return;
    t.getRange(2, 1, t.getLastRow()-1, th.length).getValues().forEach(function(r, i){
      if (String(r[nc]).trim() === '랜덤 필기구') { t.getRange(i+2, nc+1).setValue('크리스마스 연필'); if (mc >= 0) t.getRange(i+2, mc+1).setValue('xmas_pencil'); }
    });
  })();
  // 2-2) 지우개 설명에서 짱구 빼기
  (function(){
    var t = ss.getSheetByName(TAB_NAMES.items); if (!t || t.getLastRow() < 2) return;
    var th = t.getRange(1,1,1,t.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var dc = th.indexOf('설명'); if (dc < 0) return;
    t.getRange(2, dc+1, t.getLastRow()-1, 1).getValues().forEach(function(r, i){
      var d = String(r[0]), d2 = d.replace(/\s*or 짱구/g, '').replace(/짱구\s*or\s*/g, '').replace('사탕 또는 젤리 중 하나를', '젤리 중 하나를'); if (d2 !== d) t.getRange(i+2, dc+1).setValue(d2);
    });
  })();
  // 3) 룰렛 칸의 떡볶이 → 감자알칩
  var ro = ss.getSheetByName(TAB_NAMES.roul);
  if (ro && ro.getLastRow() > 1) {
    var rh = ro.getRange(1,1,1,ro.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var nc = rh.indexOf('상품명'), mc = rh.indexOf('이미지');
    var rv = ro.getRange(2,1,ro.getLastRow()-1,rh.length).getValues();
    rv.forEach(function(r, i){ if (String(r[nc]).trim() === '떡볶이') { ro.getRange(i+2, nc+1).setValue('감자알칩'); if (mc >= 0) ro.getRange(i+2, mc+1).setValue('potato'); } });
  }
}

/** 물품 탭의 현재고·당일재고 칸을 계산해서 채워요 (바뀐 칸만 씀). */
function writeStock_(db) {
  if (db._itemsNew) mkWriteStock_(db); else writeOldStock_(db);
  syncPrizeStock_(db);
}
function writeOldStock_(db) {
  if (!db._sh.items || !db._hdr.items) return;
  var h = db._hdr.items, sh = db._sh.items, cc = h.indexOf('현재고') + 1, dc = h.indexOf('당일재고') + 1;
  if (!cc || !dc) return;
  db.items.forEach(function(i){
    if (!E_str(i['ID'])) return;
    var st = E_stock(db, i);
    if (E_num(i['현재고']) !== st.cur || E_str(i['현재고']) === '') { sh.getRange(i._r, cc).setValue(st.cur); i['현재고'] = st.cur; }
    if (E_num(i['당일재고']) !== st.day || E_str(i['당일재고']) === '') { sh.getRange(i._r, dc).setValue(st.day); i['당일재고'] = st.day; }
  });
}
function syncPrizeStock_(db) {
  // 랜덤박스·룰렛: 물품과 이름이 같은 경품은 남은수량 = 그 물품의 남은 재고
  ['box','roul'].forEach(function(k){
    var h2 = db._hdr[k], s2 = db._sh[k]; if (!h2 || !s2) return;
    var lc = h2.indexOf('남은수량') + 1, ic = h2.indexOf('처음수량') + 1; if (!lc) return;
    db[k].forEach(function(r){
      var it = E_prizeItem(db, r); if (!it) return;
      var st = E_stock(db, it), init = Math.max(E_num(it['초기재고']), st.cur);
      if (E_num(r['남은수량']) !== st.cur || E_str(r['남은수량']) === '') { s2.getRange(r._r, lc).setValue(st.cur); r['남은수량'] = st.cur; }
      if (ic && (E_num(r['처음수량']) !== init || E_str(r['처음수량']) === '')) { s2.getRange(r._r, ic).setValue(init); r['처음수량'] = init; }
    });
  });
}
/** ★ 이번 수정 한 번에 적용: 탭 구조·이름 변경 → 학생 명단 반영 → 재고(경품 포함) 새로고침 */
function 이번수정적용() {
  setup();          // 학생 명단 탭 · 이름 변경 · [물품]+[물품 구매] 합치기
  학생명단반영();
  물품구매시트();    // 물품 구매 탭 서식 + 재고
  안내탭_();
  탭순서정리_();
  try { SpreadsheetApp.getActiveSpreadsheet().toast('물품 구매 탭 합치기 · 학생 명단 · 탭 순서까지 모두 적용했어요!', '✅ 완료', 8); } catch (x) {}
}
/** 메뉴/편집 시 재고 다시 계산 */
function 재고반영() { var db = loadDB_(); writeStock_(db); SpreadsheetApp.flush(); }

/** 예전 '재고' 칸 → 초기재고(100)·현재고·당일판매수량·당일재고 칸으로 나눠요 (한 번만). */
function migrateStock_(sh) {
  var lc = sh.getLastColumn(); if (lc < 1) return;
  var h = sh.getRange(1,1,1,lc).getValues()[0].map(function(x){ return String(x).trim(); });
  if (h.indexOf('초기재고') >= 0) return;
  if (sh.getMaxRows() > 1) sh.getRange(2, 1, sh.getMaxRows() - 1, sh.getMaxColumns()).clearDataValidations();
  var oc = h.indexOf('재고');
  if (oc >= 0) sh.getRange(1, oc + 1).setValue('현재고');
  ['초기재고','당일판매수량','당일재고'].forEach(function(name){ lc++; sh.getRange(1, lc).setValue(name); });
  var n = sh.getLastRow() - 1;
  if (n > 0) {
    var ic = h.indexOf('ID') + 1, ids = sh.getRange(2, ic, n, 1).getValues();
    var initCol = lc - 2;
    sh.getRange(2, initCol, n, 1).setValues(ids.map(function(r){ return [String(r[0]).trim() ? 100 : '']; }));
  }
}

/** [물품 구매] 탭에서 랜덤 지급 물품의 구성(무엇이 들어있는지)을 읽어요. */
function loadPools_(ss) {
  var sh = ss.getSheetByName(BUY_TAB), out = {};
  if (!sh || sh.getLastRow() < 4) return out;
  var h = sh.getRange(3,1,1,Math.max(sh.getLastColumn(),2)).getValues()[0].map(function(x){ return String(x).trim(); });
  var nc = h.indexOf('물품'), cc = h.indexOf('카테고리'); if (nc < 0 || cc < 0) return out;
  sh.getRange(4,1,sh.getLastRow()-3,h.length).getValues().forEach(function(r){
    var nm = String(r[nc]).trim(), cat = String(r[cc]).trim(), target = BUY_POOL[cat];
    if (!nm || !target) return;
    var label = poolLabel_(nm, cat);
    out[target] = out[target] || [];
    if (out[target].indexOf(label) < 0) out[target].push(label);
  });
  return out;
}

/** '추억의 옛날과자 (짭짤) - 차카니' → '차카니', '랜덤 사탕 or 젤리 (하리보)' → '하리보' */
function poolLabel_(nm, cat) {
  if (/미정/.test(nm) && /과자/.test(cat)) return cat;
  var m = nm.match(/-\s*(.+)$/); if (m) return m[1].trim();
  m = nm.match(/\(([^()]+)\)\s*$/); if (m && !/짭짤|달콤/.test(m[1])) return m[1].trim();
  return nm;
}
/** [물품 구매] 탭의 임시 과자 이름을 실제 이름으로 바꿔요 (한 번만) */
function renameBuyPool_(ss) { 물품구매목록정리_(ss); }

/** [물품 구매] 탭 초기 재고 → [물품] 탭 초기재고 (판매 여부 Y만, 랜덤 묶음은 합계) */
function 초기재고반영() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), buy = ss.getSheetByName(BUY_TAB), it = ss.getSheetByName(TAB_NAMES.items);
  if (!buy || !it || buy.getLastRow() < 4 || it.getLastRow() < 2) return;
  var bh = buy.getRange(3,1,1,buy.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
  var b = function(n){ return bh.indexOf(n); };
  if (b('물품') < 0 || b('구매량') < 0) return;
  var sum = {}, pools = {};
  buy.getRange(4,1,buy.getLastRow()-3,bh.length).getValues().forEach(function(r){
    var nm = String(r[b('물품')]).trim(), cat = String(r[b('카테고리')]).trim(), q = r[b('구매량')];
    var sq = b('판매 수량') >= 0 ? r[b('판매 수량')] : '';
    if (sq !== '' && sq !== null && !isNaN(Number(sq))) q = sq;   // 판매 수량을 따로 적었으면 그걸로
    if (!nm) return;
    // 판매 여부 N이어도 [물품] 탭에 같은 이름(숨김 등)이 있으면 재고는 맞춰 둠
    var target = BUY_POOL[cat] || nm;
    if (q === '' || isNaN(Number(q))) return;
    sum[target] = (sum[target] || 0) + Number(q);
    if (BUY_POOL[cat]) (pools[target] = pools[target] || []).push(poolLabel_(nm, cat));
  });
  var ih = it.getRange(1,1,1,it.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
  var nc = ih.indexOf('이름'), ic = ih.indexOf('초기재고'), dc = ih.indexOf('설명'); if (nc < 0 || ic < 0) return;
  var v = it.getRange(2,1,it.getLastRow()-1,ih.length).getValues();
  v.forEach(function(r, i){
    var nm = String(r[nc]).trim();
    if (sum[nm] !== undefined && Number(r[ic]) !== sum[nm]) it.getRange(i+2, ic+1).setValue(sum[nm]);
    if (pools[nm] && dc >= 0) {
      var who = (nm.match(/^(이브|와비|디비|꼬미|포스)/) || [])[1];
      var desc = (who ? who + '가 고른 ' : '') + pools[nm].join(' or ') + ' 중 하나를 랜덤으로 받아요!';
      if (String(r[dc]) !== desc) it.getRange(i+2, dc+1).setValue(desc);
    }
  });
  it.getRange(1, ic+1).setNote('자동: [물품 구매] 탭 판매 수량(비어 있으면 구매량)에서 가져옴 (랜덤 묶음은 합계)');
  재고반영();
}

/* ===== 학생 명단 탭 (선생님이 학년·담임·이름·초기 포인트 입력 → 비밀번호·남은 포인트 자동) ===== */
// USER_TABS · U_HDR · POINT_CAP 은 shared.js 에 있어요
var U_IN = 4;   // A~D: 선생님이 입력하는 칸
var OLD_USER_TAB = '학생';
var OLD_ROSTER_TABS = ['4-5학년 명단', '6학년 명단', '4학년 명단', '5학년 명단'];

function hdrOf_(sh) { return sh.getLastColumn() ? sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); }) : []; }
function newCode_(used) {
  var c;
  do { c = 'DYB' + ('0000' + Math.floor(Math.random() * 100000)).slice(-5); } while (used[c]);
  used[c] = true; return c;
}
function capPts_(v) { return Math.min(E_num(v), POINT_CAP); }

/** 예전 [학생] 탭 + [4-5학년 명단][6학년 명단]을 새 학생 명단 탭으로 옮겨요. 이미 옮겼으면 아무것도 안 해요. */
function 학생탭변경_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var old = ss.getSheetByName(OLD_USER_TAB);
  if (!old || ss.getSheetByName(USER_TABS[0].tab)) return false;
  var stamp = Utilities.formatDate(new Date(), 'Asia/Seoul', 'MMdd_HHmm');
  // 1) 예전 학생 탭 (남은 포인트의 기준)
  var oh = hdrOf_(old), oc = function(n){ return oh.indexOf(n); };
  var users = old.getLastRow() >= 2 ? old.getRange(2,1,old.getLastRow()-1,oh.length).getValues() : [];
  var byCode = {};
  users.forEach(function(r){ var code = E_pw(r[oc('비밀번호')]); if (E_str(r[oc('이름')]) && code) byCode[code] = r; });
  // 2) 명단 탭들 → 학년별 새 줄
  var out = {}; USER_TABS.forEach(function(T){ out[T.tab] = []; });
  var placed = {};
  OLD_ROSTER_TABS.forEach(function(tn){
    var sh = ss.getSheetByName(tn); if (!sh || sh.getLastRow() < 2) return;
    var h = hdrOf_(sh), c = function(n){ return h.indexOf(n); };
    var gFix = /^(\d)학년 명단$/.test(tn) ? tn.replace(' 명단','') : '';
    sh.getRange(2,1,sh.getLastRow()-1,h.length).getValues().forEach(function(r){
      var name = E_str(r[c('이름')]); if (!name) return;
      var grade = c('학년') >= 0 ? E_str(r[c('학년')]) : gFix;
      var code = E_pw(r[c('초대장 번호')]), u = code ? byCode[code] : null;
      if (code && placed[code]) return;
      var tab = grade === '6학년' ? USER_TABS[1].tab : USER_TABS[0].tab;
      var applied = r[c('반영포인트')];
      out[tab].push([grade, E_str(r[c('담임선생님')]), name, r[c('포인트')], u ? E_num(u[oc('포인트')]) : (code ? E_num(r[c('남은 포인트')]) : ''), code, '', applied === '' ? '' : E_num(applied)]);
      if (code) placed[code] = true;
    });
  });
  // 3) 명단에 없던 학생(샘플·테스트 계정) → 테스트 학생 탭
  users.forEach(function(r){
    var code = E_pw(r[oc('비밀번호')]), name = E_str(r[oc('이름')]);
    if (!name || !code || placed[code]) return;
    out[USER_TABS[2].tab].push([E_str(r[oc('학년')]) || '테스트', E_str(r[oc('담임')]), name, '', E_num(r[oc('포인트')]), code, '', '']);
  });
  // 4) 새 탭 만들고 채우기
  USER_TABS.forEach(function(T){
    var sh = ss.getSheetByName(T.tab) || ss.insertSheet(T.tab);
    sh.getRange(1,1,1,U_HDR.length).setValues([U_HDR]);
    var rows = out[T.tab];
    if (rows.length) {
      if (sh.getMaxRows() < rows.length + 1) sh.insertRowsAfter(sh.getMaxRows(), rows.length + 1 - sh.getMaxRows());
      sh.getRange(2,6,rows.length,1).setNumberFormat('@');
      sh.getRange(2,1,rows.length,U_HDR.length).setValues(rows);
    }
  });
  // 5) 예전 탭은 이름 바꿔서 숨김 (필요 없으면 지워도 돼요)
  [OLD_USER_TAB].concat(OLD_ROSTER_TABS).forEach(function(tn){
    var sh = ss.getSheetByName(tn); if (!sh) return;
    if (sh.getFilter()) sh.getFilter().remove();
    sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(function(p){ p.remove(); });
    sh.setName(tn + '_백업_' + stamp); sh.hideSheet();
  });
  return true;
}

function setupUserTabs_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  학생탭변경_();
  USER_TABS.forEach(function(T){
    var sh = ss.getSheetByName(T.tab);
    if (!sh) {
      sh = ss.insertSheet(T.tab); sh.getRange(1,1,1,U_HDR.length).setValues([U_HDR]);
      if (T.test) { var rows = SEED.users.map(function(r){ return ['테스트','',r[0],'',E_num(r[2]),String(r[1]),'','']; });
        sh.getRange(2,6,rows.length,1).setNumberFormat('@'); sh.getRange(2,1,rows.length,U_HDR.length).setValues(rows); }
    }
    styleUserTab_(sh, T);
    if (T.test) sh.hideSheet();
  });
}
// 예전 이름으로 부르는 곳이 있어도 동작하게
function setupRosters_() { setupUserTabs_(); }

function styleUserTab_(sh, T) {
  if (sh.getMaxRows() < 301) sh.insertRowsAfter(sh.getMaxRows(), 301 - sh.getMaxRows());
  if (sh.getMaxColumns() < 13) sh.insertColumnsAfter(sh.getMaxColumns(), 13 - sh.getMaxColumns());
  var rows = sh.getMaxRows() - 1, N = U_HDR.length, MR = sh.getMaxRows();
  if (sh.getFilter()) sh.getFilter().remove();
  sh.getRange(1,1,1,N).setValues([U_HDR]);
  sh.setTabColor(T.color); sh.setFrozenRows(1);
  sh.getRange(1,1,1,U_IN).setBackground(T.color).setFontColor('#ffffff');
  sh.getRange(1,U_IN+1,1,N-U_IN).setBackground('#9e9e9e').setFontColor('#ffffff');
  sh.getRange(1,1,1,N).setFontWeight('bold').setHorizontalAlignment('center').setVerticalAlignment('middle');
  sh.setRowHeight(1, 34);
  [80,120,120,110,110,110,110,90,24].forEach(function(w,i){ sh.setColumnWidth(i+1, w); });
  sh.getRange(2,1,rows,N).setHorizontalAlignment('center').setVerticalAlignment('middle');
  sh.getRange(2,1,rows,U_IN).setBackground(null).setFontColor('#000000');
  sh.getRange(2,U_IN+1,rows,N-U_IN).setBackground('#f3f3f3').setFontColor('#555555');
  sh.getRange(2,1,rows,N).clearDataValidations();
  if (T.grades) sh.getRange(2,1,rows,1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(T.grades, true).setAllowInvalid(true).build());
  sh.getRange(2,4,rows,1).setNumberFormat('#,##0').setDataValidation(
    SpreadsheetApp.newDataValidation().requireNumberGreaterThanOrEqualTo(0).setAllowInvalid(false).setHelpText('포인트는 숫자만 넣어 주세요').build());
  sh.getRange(2,5,rows,1).setNumberFormat('#,##0').setFontWeight('bold').setFontColor('#1b5e20');
  sh.getRange(2,6,rows,1).setNumberFormat('@').setFontWeight('bold').setFontColor('#b50005');
  sh.getRange(2,7,rows,1).setNumberFormat('#,##0;-#,##0;""').setFontColor('#e65100').setFontWeight('bold');
  var notes = [T.grades ? (T.grades.length > 1 ? '학년 골라 주세요 (' + T.grades.join(' / ') + ')' : T.grades[0] + ' (비워 두면 자동)') : '테스트용 계정 (집계에 안 들어가요)',
    '담임 선생님 이름', '학생 이름 (같은 반에 같은 이름이 있으면 김민준A 처럼 구분해 주세요)',
    '부자되기 포인트. 최대 ' + POINT_CAP.toLocaleString() + '까지 쓸 수 있고, 넘는 부분은 [추가 포인트]에 표시돼요. 나중에 숫자를 올리면 그만큼 추가 지급 (내리면 빠짐)',
    '학생이 지금 쓸 수 있는 포인트 (자동). 주문하면 줄고, 편지·댓글로 늘어요',
    '입장 비밀번호 (자동, DYB+숫자 5자리). 학생에게 알려 주세요!',
    '초기 포인트 중 ' + POINT_CAP.toLocaleString() + '을 넘은 부분 (자동, 사이트에서는 못 씀)', '자동 (건드리지 마세요)'];
  notes.forEach(function(n,i){ sh.getRange(1,i+1).setNote(n); });
  sh.showColumns(1, N); sh.hideColumns(N);
  // 오른쪽 위: 총 학생 / 마켓 참여 / 미참여
  var C = 'C2:C' + MR, F = 'F2:F' + MR;
  sh.getRange('J1:L2').breakApart();
  sh.getRange('J1:L1').setValues([['👦 총 학생','🛍️ 마켓 참여 학생','😴 미참여 학생']])
    .setFontWeight('bold').setFontColor('#ffffff').setBackground('#2e7d32').setHorizontalAlignment('center').setVerticalAlignment('middle');
  sh.getRange('J2:L2').setFormulas([[
    '=COUNTA(' + C + ')',
    '=IFERROR(SUMPRODUCT((' + C + '<>"")*(COUNTIF(INDEX(\'주문\'!$A:$Z,0,MATCH("학생코드",\'주문\'!$1:$1,0)),' + C + '&"|"&' + F + ')>0)),0)',
    '=J2-K2']]).setFontSize(13).setFontWeight('bold').setFontColor('#c62828').setBackground('#e8f5e9').setHorizontalAlignment('center').setNumberFormat('#,##0"명"');
  sh.getRange('J1:L2').setBorder(true,true,true,true,true,true,'#2e7d32',SpreadsheetApp.BorderStyle.SOLID);
  [110,130,120].forEach(function(w,i){ sh.setColumnWidth(10+i, w); });
  sh.getRange('K1').setNote('마켓에서 한 번이라도 주문(포인트 사용)한 학생 수');
  sh.getRange('L1').setNote('아직 아무것도 사지 않은 학생 수');
  // 정렬 버튼: 숨은 칸까지 한 줄로 같이 움직이게 A~H 전체에 필터
  sh.getRange(1,1,MR,N).createFilter();
  sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(function(p){ if (p.getDescription()==='자동 칸') p.remove(); });
  sh.getRange(1,U_IN+1,MR,N-U_IN).protect().setDescription('자동 칸').setWarningOnly(true);
  sh.getRange(1,1,1,U_IN).protect().setDescription('자동 칸').setWarningOnly(true);
}

/** 학생 명단 탭: 새 학생에게 비밀번호를 만들고, 초기 포인트가 바뀌면 남은 포인트에 반영해요. 명단을 고치면 자동으로 실행돼요. */
function 학생명단반영(waitMs) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(typeof waitMs === 'number' ? waitMs : 5000)) {   // 사이트 주문·게임이 기다리지 않게 짧게만 기다려요
    명단재시도예약_();   // 바빠서 못 했으면 1분 뒤 저절로 다시 해요 (비밀번호가 안 생기는 일 방지)
    try { SpreadsheetApp.getActiveSpreadsheet().toast('지금 주문이 몰려서 1분 뒤에 자동으로 반영할게요.', '⏳ 명단 반영 예약', 6); } catch (x) {}
    return;
  }
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    학생탭변경_();
    var tabs = USER_TABS.map(function(T){ var sh = ss.getSheetByName(T.tab); return sh && hdrOf_(sh).slice(0, U_HDR.length).join('|') === U_HDR.join('|') ? {T:T, sh:sh} : null; }).filter(Boolean);
    var used = {};
    tabs.forEach(function(x){
      x.n = Math.max(x.sh.getLastRow() - 1, 0);
      x.v = x.n ? x.sh.getRange(2,1,x.n,U_HDR.length).getValues() : [];
      x.v.forEach(function(r){ var c = E_pw(r[5]); if (c) used[c] = true; });
    });
    tabs.forEach(function(x){
      if (!x.n) return;
      var out = [], gOut = [], changed = false;
      x.v.forEach(function(r){
        var grade = E_str(r[0]), name = E_str(r[2]), raw = r[3], remain = r[4], code = E_pw(r[5]), applied = r[7];
        if (name === TEACHER.name) { out.push([r[4], r[5], r[6], r[7]]); gOut.push([r[0]]); return; }   // 선생님 시연 계정은 그대로
        var g2 = grade;
        if (!g2 && x.T.grades && x.T.grades.length === 1 && name) g2 = x.T.grades[0];
        var has = raw !== '' && raw !== null && !isNaN(Number(raw));
        var extra = has ? Math.max(0, E_num(raw) - POINT_CAP) : '';
        if (name && has) {
          var eff = capPts_(raw);
          if (!code) { code = newCode_(used); remain = eff; applied = eff; }
          else if (applied === '' || applied === null) { applied = eff; }
          else if (E_num(applied) !== eff) { remain = Math.max(0, E_num(remain) + eff - E_num(applied)); applied = eff; }
        }
        var row = [remain === '' || remain === null ? '' : E_num(remain), code, extra, applied === '' || applied === null ? '' : E_num(applied)];
        if (E_str(row[0]) !== E_str(r[4]) || row[1] !== E_pw(r[5]) || E_str(row[2]) !== E_str(r[6]) || E_str(row[3]) !== E_str(r[7])) changed = true;
        out.push(row); gOut.push([g2]);
        if (g2 !== grade) changed = true;
      });
      if (changed) {
        x.sh.getRange(2,6,x.n,1).setNumberFormat('@');
        x.sh.getRange(2,U_IN+1,x.n,4).setValues(out);
        x.sh.getRange(2,1,x.n,1).setValues(gOut);
      }
    });
  } finally { lock.releaseLock(); }
}
/** 바쁠 때 건너뛴 명단 반영을 1분 뒤 다시 (예약은 하나만) */
function 명단재시도예약_() {
  try {
    if (ScriptApp.getProjectTriggers().some(function(t){ return t.getHandlerFunction() === '명단재시도'; })) return;
    ScriptApp.newTrigger('명단재시도').timeBased().after(60 * 1000).create();
  } catch (x) {}
}
function 명단재시도() {
  try { ScriptApp.getProjectTriggers().forEach(function(t){ if (t.getHandlerFunction() === '명단재시도') ScriptApp.deleteTrigger(t); }); } catch (x) {}
  학생명단반영(30000);   // 뒤에서 도는 거라 조금 더 길게 기다려요 (그래도 못 하면 또 1분 뒤 예약)
}
// 예전 메뉴·트리거 이름 호환
function 명단반영() { 학생명단반영(); }

/** 줄 삭제처럼 onEdit이 못 잡는 변화도 반영 (꾸미기 실행 시 자동 설치) */
function onChangeSync(e) {
  // 학생 명단 탭에서 줄을 지웠을 때만 (서식 바꾸기 등으로 계속 실행되면 사이트가 느려져요)
  if (!e || e.changeType !== 'REMOVE_ROW') return;
  try { var n = e.source.getActiveSheet().getName(); if (!USER_TABS.some(function(T){ return T.tab === n; })) return; } catch (x) { return; }
  try { 명단반영(); } catch (x) {}
}
function installTriggers_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var ts = ScriptApp.getProjectTriggers();
  if (!ts.some(function(t){ return t.getHandlerFunction() === 'onChangeSync'; })) ScriptApp.newTrigger('onChangeSync').forSpreadsheet(ss).onChange().create();
  // 시트 주인 권한으로 실행돼서, 잠긴 탭이 있어도 다른 선생님이 명단을 고치면 반영돼요
  if (!ts.some(function(t){ return t.getHandlerFunction() === 'onEditSync'; })) ScriptApp.newTrigger('onEditSync').forSpreadsheet(ss).onEdit().create();
}

/** 명단 탭에서 이름·포인트를 고치면 자동 반영 */
function onEditSync(e) {
  try {
    var sh = e && e.range && e.range.getSheet(); if (!sh) return;
    var isUser = USER_TABS.some(function(T){ return T.tab === sh.getName(); });
    if (isUser && e.range.getColumn() <= U_IN) 학생명단반영();
    if (sh.getName() === BUY_TAB && e.range.getRow() >= MK_FIRST) 재고반영();
  } catch (x) {}
}

/** 시트를 열면 위쪽에 '🎄 마켓 관리' 메뉴가 생겨요 */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('🎄 마켓 관리')
    .addItem('학생 명단 반영하기 (비밀번호·남은 포인트 새로고침)', '학생명단반영')
    .addItem('재고 다시 계산하기', '재고반영')
    .addItem('물품 구매 탭 서식 다시 정리하기', '물품구매시트')
    .addItem('👩‍🏫 주문·당첨기록에 담임 선생님 칸 넣기 (기록은 그대로)', '담임칸추가')
    .addItem('💾 지금 백업하기', '자동백업')
    .addItem('💾 자동 백업 켜기 (6시간마다)', '자동백업켜기')
    .addSeparator()
    .addItem('💰 포인트 조사 탭 만들기', '포인트조사탭만들기')
    .addItem('💰 포인트 조사: 학년·담임 순 정렬', '포인트정렬_학년반')
    .addItem('💰 포인트 조사: 포인트 높은 순', '포인트정렬_높은순')
    .addItem('💰 포인트 조사: 포인트 낮은 순', '포인트정렬_낮은순')
    .addSeparator()
    .addItem('지금 탭: 이름순 정렬 (가나다)', '이름순정렬')
    .addItem('지금 탭: 선생님 → 이름순 정렬 (명단·편지)', '담임순정렬')
    .addItem('지금 탭: 포인트 많은 순 정렬', '포인트순정렬')
    .addSeparator()
    .addItem('시트 꾸미기', '꾸미기')
    .addToUi();
}
function sortActive_(spec) {
  var sh = SpreadsheetApp.getActiveSheet(), name = sh.getName();
  var h = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
  if (sh.getLastRow() < 3) return;
  var cols = spec.map(function(s){ var c = h.indexOf(s[0]) + 1; return c ? {column:c, ascending:s[1]} : null; }).filter(Boolean);
  if (!cols.length) { SpreadsheetApp.getUi().alert('"' + name + '" 탭에는 정렬할 칸이 없어요.'); return; }
  var w = h.indexOf(''); if (w < 0) w = h.length;   // 오른쪽 통계 상자는 빼고 표만
  sh.getRange(2,1,sh.getLastRow()-1,w).sort(cols);
}
function 이름순정렬() { sortActive_([['학생 이름',true],['이름',true]]); }
function 담임순정렬() { sortActive_([['담임 선생님',true],['담임선생님',true],['선생님',true],['담임',true],['학생 이름',true],['이름',true]]); }
function 포인트순정렬() { sortActive_([['남은 포인트',false],['포인트',false]]); }

/** ★ 학생 명단 탭으로 바꾸기: [학생] + [4-5학년 명단] + [6학년 명단] → [학생 명단 [4-5학년]] [학생 명단 [6학년]]. 여러 번 실행해도 안전 */
function 학생탭바꾸기() {
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try { setupUserTabs_(); } finally { lock.releaseLock(); }
  학생명단반영();
  Logger.log('학생 명단 탭 변경 완료');
  try { SpreadsheetApp.getActiveSpreadsheet().toast('학생 명단 탭으로 바꿨어요. 예전 탭은 _백업_ 이름으로 숨겨 뒀어요.', '완료됨', 8); } catch (x) {}
}
function 명단탭바꾸기() { 학생탭바꾸기(); }

/* ===== 시트 꾸미기: 데이터는 그대로 두고 모양·입력 규칙만 정리해요. 여러 번 실행해도 괜찮아요. ===== */
function 꾸미기() {
  setup();
  try { installTriggers_(); } catch (x) {}
  명단반영();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var NOTES = {
    items: {'ID':'사이트가 물건을 구분하는 이름표예요. 이미 팔린 물건은 바꾸지 마세요!','카테고리':'참가권 / 쿠폰 / 간식 / 문구 / 굿즈 중 하나','설명':'적어 두면 사이트 물건 이름 옆에 ? 버튼이 생기고, 누르면 이 설명이 보여요','초기재고':'처음 준비한 전체 수량 (직접 입력)','현재고':'자동: 초기재고 − 지금까지 팔린 수량','당일판매수량':'오늘 팔 수량 (직접 입력). 비워 두면 현재고만큼 팔아요','당일재고':'자동: 당일판매수량 − 오늘 팔린 수량. 사이트에는 이 숫자로 남은 정도가 보여요','이름':'사이트에 보이는 물건 이름','가격':'숫자만 (예: 3000)','1인최대':'참고용. 실제 제한은 코드에 고정: 룰렛·랜덤박스 참가권 2개, 나머지 전부 1개','이미지':'사진 파일 이름 (보통 ID와 같아요)','판매':'Y = 판매 / N = 사이트에 회색 매진 카드로 보임 / 숨김 = 사이트 목록에서 아예 안 보임 (뽑기·룰렛 전용 상품)'},
    users: {'이름':'학생이 입장할 때 쓰는 이름. 같은 이름 두 명은 안 돼요!','비밀번호':'초대장 번호','포인트':'남은 포인트. 주문하면 자동으로 줄어요'},
    box:   {'등급':'1등, 2등 …','가중치':'숫자가 클수록 잘 나와요 (확률)','남은수량':'0이 되면 더 이상 안 나와요'},
    roul:  {'칸':'룰렛 칸 번호 (순서)','표시':'룰렛 판에 보이는 짧은 글자','상품명':'당첨 기록에 남는 원래 이름','이미지':'비워 두면 그림 없이 글자만, 작은 칸이 돼요','확률':'뽑힐 확률(%). 합이 100이 아니어도 비율대로 뽑아요. 칸 크기와는 상관없어요','남은수량':'0이 되면 회색 칸이 되고 안 나와요'},
    orders:{'주문번호':'학생이 선생님께 보여주는 번호'},
    wins:  {},
    letters: {'선생님':'학생이 직접 쓴 받는 선생님 이름 (▼ 필터로 내 이름만 골라 보세요)','학생 이름':'편지를 쓴 학생 (로그인 이름)','내용':'편지 내용','지급포인트':'편지로 받은 포인트'},
    comments: {'상태':'"숨김"이라고 쓰면 사이트에서 사라져요. "자동삭제"는 비속어로 자동으로 지워진 댓글이에요'},
    banned: {'금지어':'여기에 단어를 추가하면 그 단어가 들어간 댓글·편지는 막혀요 (한 칸에 한 단어)'}
  };
  var THEME = {
    items:{head:'#e5403a',band:'#fff1ef',tab:'#e5403a'}, users:{head:'#1f7a4d',band:'#eefbf2',tab:'#1f7a4d'},
    orders:{head:'#b50005',band:'#fff6f0',tab:'#b50005'}, box:{head:'#ffc83d',band:'#fff9e3',tab:'#ffc83d'},
    roul:{head:'#2fa36b',band:'#effaf3',tab:'#2fa36b'}, wins:{head:'#3a8dde',band:'#eef6ff',tab:'#3a8dde'},
    letters:{head:'#ff8fab',band:'#fff0f4',tab:'#ff8fab'}, comments:{head:'#9575cd',band:'#f4f0fb',tab:'#9575cd'}, banned:{head:'#616161',band:'#f5f5f5',tab:'#616161'}
  };
  var WIDTH = {'ID':110,'카테고리':80,'이름':170,'가격':90,'초기재고':80,'현재고':80,'당일판매수량':100,'당일재고':80,'1인최대':70,'이미지':100,'판매':60,'비밀번호':90,'포인트':100,
    '시간':120,'주문번호':100,'상품ID':100,'상품명':170,'수량':60,'단가':80,'금액':90,'주문후포인트':110,'등급':60,'가중치':70,'남은수량':80,'칸':50,'게임':80,'담임 선생님':100};
  var money = '#,##0"원"', count = '#,##0"개"';

  Object.keys(TAB_NAMES).forEach(function(k){
    if (k === 'items') return;
    var sh = ss.getSheetByName(TAB_NAMES[k]); if (!sh) return;
    var h = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var n = h.length, rows = Math.max(sh.getMaxRows()-1, 1), t = THEME[k] || {head:'#757575',band:'#f5f5f5',tab:'#757575'};
    var col = function(name){ return h.indexOf(name) + 1; };
    var body = function(name){ var c = col(name); return c ? sh.getRange(2, c, rows, 1) : null; };
    sh.getRange(2,1,rows,sh.getMaxColumns()).clearDataValidations();

    sh.setTabColor(t.tab);
    sh.setFrozenRows(1);
    if (k === 'users' || k === 'items') sh.setFrozenColumns(k === 'items' ? 3 : 1);
    var head = sh.getRange(1,1,1,n);
    head.setBackground(t.head).setFontColor(k==='box' ? '#3a2420' : '#ffffff').setFontWeight('bold')
        .setHorizontalAlignment('center').setVerticalAlignment('middle').setFontSize(11);
    sh.setRowHeight(1, 34);
    sh.getRange(2,1,rows,n).setVerticalAlignment('middle').setFontSize(11);
    h.forEach(function(name, i){
      if (WIDTH[name]) sh.setColumnWidth(i+1, WIDTH[name]);
      var note = (NOTES[k]||{})[name]; if (note) sh.getRange(1,i+1).setNote(note);
      if (['이름','상품명'].indexOf(name) < 0) sh.getRange(2,i+1,rows,1).setHorizontalAlignment('center');
    });

    // banding
    sh.getBandings().forEach(function(b){ b.remove(); });
    sh.getRange(1,1,sh.getMaxRows(),n).applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, true, false)
      .setHeaderRowColor(t.head).setFirstRowColor('#ffffff').setSecondRowColor(t.band);

    // number formats
    ['가격','포인트','단가','금액','주문후포인트'].forEach(function(nm){ var r = body(nm); if (r) r.setNumberFormat(money); });
    ['초기재고','현재고','당일판매수량','당일재고','남은수량','수량'].forEach(function(nm){ var r = body(nm); if (r) r.setNumberFormat(count); });
    if (k === 'items') ['현재고','당일재고'].forEach(function(nm){ var c = col(nm); if (c) { sh.getRange(1,c).setBackground('#9e9e9e'); sh.getRange(2,c,rows,1).setFontColor('#555555').setFontWeight('bold'); } });
    if (k === 'users') { var pw = body('비밀번호'); if (pw) pw.setNumberFormat('@'); }

    // input rules (stop text in number cells)
    var num = SpreadsheetApp.newDataValidation().requireNumberGreaterThanOrEqualTo(0).setAllowInvalid(false)
      .setHelpText('숫자만 넣어 주세요 (0 이상)').build();
    ['가격','초기재고','당일판매수량','1인최대','포인트','가중치','남은수량'].forEach(function(nm){
      if (k==='orders'||k==='wins') return; var r = body(nm); if (r) r.setDataValidation(num);
    });
    if (k === 'items') {
      var yn = body('판매'); if (yn) yn.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Y','N','숨김'], true).setAllowInvalid(false).build());
      var cat = body('카테고리'); if (cat) cat.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['참가권','쿠폰','간식','문구','굿즈','기타'], true).setAllowInvalid(true).build());
    }
    if (k === 'comments') {
      var stc = body('상태'); if (stc) stc.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['','숨김','자동삭제'], true).setAllowInvalid(true).build());
      var stl = col('상태'); if (stl) { var Lc = String.fromCharCode(64+stl);
        sh.setConditionalFormatRules([SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=OR($'+Lc+'2="숨김",$'+Lc+'2="자동삭제")').setFontColor('#aaaaaa').setStrikethrough(true).setRanges([sh.getRange(2,1,rows,n)]).build()]); }
    }
    if (k === 'letters') { var ct = body('내용'); if (ct) { ct.setWrap(true).setHorizontalAlignment('left'); sh.setColumnWidth(col('내용'), 360); }
      if (col('선생님')) sh.setColumnWidth(col('선생님'), 110); if (col('학생 이름')) sh.setColumnWidth(col('학생 이름'), 100);
      sh.setFrozenColumns(2); if (sh.getFilter()) sh.getFilter().remove(); sh.getRange(1,1,sh.getMaxRows(),n).createFilter(); }
    if (k === 'comments') { var cc = body('내용'); if (cc) { cc.setWrap(true).setHorizontalAlignment('left'); sh.setColumnWidth(col('내용'), 320); } }
    if (k === 'box') {
      var gr = body('등급'); if (gr) gr.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['1등','2등','3등','4등','5등','6등','7등','8등','9등'], true).setAllowInvalid(true).build());
    }

    // colour rules
    var rules = [];
    var stockCol = col('당일재고') || col('남은수량');
    if (stockCol && (k==='items'||k==='box'||k==='roul')) {
      var L = String.fromCharCode(64 + stockCol), whole = sh.getRange(2,1,rows,n);
      rules.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND($'+L+'2<>"",$'+L+'2<=0)').setBackground('#d9d9d9').setFontColor('#888888').setStrikethrough(true).setRanges([whole]).build());
      rules.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND($'+L+'2<>"",$'+L+'2<=10)').setBackground('#ffd6d3').setFontColor('#b50005').setBold(true).setRanges([sh.getRange(2,stockCol,rows,1)]).build());
    }
    if (k === 'items') {
      var sc = col('판매'); if (sc) { var Ls = String.fromCharCode(64+sc);
        rules.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$'+Ls+'2="N"').setFontColor('#aaaaaa').setItalic(true).setRanges([sh.getRange(2,1,rows,n)]).build()); }
    }
    if (k === 'users') {
      var pc = col('포인트'); if (pc) rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberLessThan(1000).setBackground('#fff3b0').setRanges([sh.getRange(2,pc,rows,1)]).build());
    }
    if (k === 'box' || k === 'wins') {
      var gc = col('등급'); if (gc) { var Lg = String.fromCharCode(64+gc);
        rules.push(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$'+Lg+'2="1등"').setBackground('#ffe066').setBold(true).setRanges([sh.getRange(2,1,rows,n)]).build()); }
    }
    var payC = col('지급완료');
    if (payC && (k === 'orders' || k === 'wins')) {
      if (sh.getLastRow() >= 2) sh.getRange(2, payC, sh.getLastRow() - 1, 1).insertCheckboxes();
      sh.getRange(1, payC).setNote('선생님이 물건을 주면 체크하세요. 체크하면 그 줄이 회색이 돼요.');
      sh.setColumnWidth(payC, 80); sh.setFrozenColumns(1);
      var Lp = String.fromCharCode(64 + payC);
      rules.unshift(SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$' + Lp + '2=TRUE').setBackground('#cfcfcf').setFontColor('#8a8a8a').setStrikethrough(true).setRanges([sh.getRange(2,1,rows,n)]).build());
      if (sh.getFilter()) sh.getFilter().remove(); sh.getRange(1,1,sh.getMaxRows(),n).createFilter();
    }
    if (k !== 'comments') sh.setConditionalFormatRules(rules);

    // warn before editing the header row
    sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(function(p){ if (p.getDescription()==='제목줄') p.remove(); });
    head.protect().setDescription('제목줄').setWarningOnly(true);
  });

  try { 물품구매시트(); } catch (x) {}
  안내탭_();
  탭순서정리_();
}

/** [안내] 탭 내용 */
function 안내탭_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var g = ss.getSheetByName('안내') || ss.insertSheet('안내', 0);
  g.clear(); g.setTabColor('#ffc83d'); g.setHiddenGridlines(true);
  var lines = [
    ['🎄 DYB 크리스마스 마켓 관리 시트'],[''],
    ['🛒 물품 구매','물품은 이 탭 하나로 관리해요. 주황 칸 = 산 물건(가격·구매량·링크), 파랑 칸 = 사이트 판매 정보(판매 가격·판매 여부·이미지·설명), 회색 칸 = 자동(판매됨·현 재고·추가 구매).'],
    ['','[사이트 상품]이 같은 줄은 사이트에서 1개 상품으로 묶여요 (예: 하리보·새콤짱 → 디비의 랜덤 젤리). 판매 정보는 묶음 첫 줄에만 적어요. 사이트 재고 = 판매 수량 합계 (비우면 구매량). 판매 여부: 판매 / 숨김 / 경품.'],
    ['🧒 학생 명단','[학생 명단 [4-5학년]] [학생 명단 [6학년]] 탭에 학년·담임 선생님·학생 이름·초기 포인트만 넣으면 비밀번호(DYB+숫자 5자리)와 남은 포인트가 자동으로 채워져요. 줄을 삭제하면 그 학생은 입장할 수 없어요.'],
    ['','초기 포인트는 최대 25,000까지 쓸 수 있고, 넘는 부분은 [추가 포인트]에 표시만 돼요. 숫자를 나중에 올리면 그만큼 추가 지급돼요. 정렬은 제목줄의 ▼(필터)에서! 오른쪽 위에 총 학생·참여·미참여 수가 나와요.'],
    ['👩‍🏫 시연 계정','DYB선생님 / DYB1004 : 포인트·참가권 무제한, 주문·당첨·편지·댓글 기록이 하나도 안 남아요. 학생들에게 보여 줄 때 쓰세요.'],
    ['🧾 주문','사이트에서 주문하면 자동으로 쌓여요. 학생이 보여주는 주문번호로 찾고(Ctrl+F), 물건을 준 뒤 맨 앞 [지급완료] 칸을 체크하면 그 줄이 회색이 돼요.'],
    ['🎁 랜덤박스','가중치 = 확률(%). [물품 구매]의 사이트 상품과 이름이 같은 경품은 그 재고에서 나가요 (남은수량 자동). 이름이 다른 경품(크리스마스 연필 등)만 남은수량 칸을 직접 써요.'],
    ['🎡 룰렛','칸을 추가·삭제하면 룰렛 칸 수가 자동으로 바뀌어요. 상품 재고는 랜덤박스와 같은 방식이에요 (꽝·한번 더는 무제한).'],
    ['🏆 당첨기록','룰렛·랜덤박스 결과가 자동으로 쌓여요. 상품을 준 뒤 맨 앞 [지급완료] 칸을 체크하세요.'],
    ['💌 편지 / 💬 댓글','편지는 [선생님 / 학생 이름 / 내용] 순서예요. 선생님 칸 ▼ 필터로 내 학생 편지만 볼 수 있어요. 댓글 상태 칸에 "숨김"을 쓰면 사이트에서 사라져요.'],
    ['🚫 금지어','여기에 단어를 추가하면 그 단어가 든 댓글·편지가 막혀요. (기본 비속어 필터는 이미 켜져 있어요)'],[''],
    ['⚠️ 주의','탭 이름과 제목 줄은 바꾸지 마세요. [물품 구매]의 사이트 상품 이름과 학생 이름은 행사 중에는 바꾸지 마세요.'],
    ['⚠️ 주의','주문·당첨기록 줄을 지우면 참가권이 되살아나고 재고가 다시 늘어요. 연습 기록 정리할 때만 지우세요.'],
    ['💡 팁','칸 위 제목에 마우스를 올리면 설명이 나와요. 행사 전에 [파일 → 사본 만들기]로 백업해 두세요.']
  ];
  lines.forEach(function(r,i){ g.getRange(i+1,1,1,r.length).setValues([r]); });
  g.getRange('A1').setFontSize(20).setFontWeight('bold').setFontColor('#b50005');
  g.getRange(3,1,lines.length-2,1).setFontWeight('bold').setFontSize(12);
  g.getRange(3,2,lines.length-2,1).setFontSize(12).setWrap(true);
  g.getRange('A3:B4').setBackground('#fff3e0'); g.getRange('A5:B6').setBackground('#eef6ff'); g.getRange('A7:B7').setBackground('#f3e5f5');
  g.getRange('A15:B16').setBackground('#ffe9e7'); g.getRange('A17:B17').setBackground('#fff6d6');
  g.setColumnWidth(1,120); g.setColumnWidth(2,720);
  ss.setActiveSheet(g); ss.moveActiveSheet(1);
  SpreadsheetApp.flush();
}


/* ===== [물품 구매] 탭: 선생님이 산 물건과 예산 관리 (사이트와는 연결되지 않아요) ===== */
var BUY_TAB = '물품 구매';
var BUY_H = ['물품','카테고리','묶음 수량 및 가격','개별 가격','구매량','총액','판매 수량','현 재고','구매 링크','판매 여부','판매됨','추가 구매','구매 완료'];
function 물품구매시트() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(BUY_TAB);
  var ROWS = 120, first = 4, last = first + ROWS - 1, carry = [], prevBudget = null;
  if (sh && sh.getLastRow() > 0) {
    // 이전에 적어 둔 총 예산 찾기
    [['J3','K3','전체 예산'],['J3','J4','총 예산'],['N4','N5','총 예산'],['O4','O5','총 예산']].forEach(function(p){
      try { if (prevBudget === null && String(sh.getRange(p[0]).getValue()).trim() === p[2]) prevBudget = Number(sh.getRange(p[1]).getValue()) || 0; } catch (x) {}
    });
    var lc = Math.max(sh.getLastColumn(), 13);
    var hdr = sh.getRange(3,1,1,lc).getValues()[0].map(function(x){ return String(x).trim(); });
    if (hdr.slice(0, BUY_H.length).join('|') !== BUY_H.join('|')) {
      // 예전 모양: 백업해 두고, 적어 둔 물건은 새 칸으로 옮김
      var bk = sh.copyTo(ss); bk.setName(BUY_TAB + '_백업_' + Utilities.formatDate(new Date(), 'Asia/Seoul', 'MMdd_HHmm'));
      if (sh.getLastRow() >= first) {
        var v = sh.getRange(first,1,sh.getLastRow()-first+1,lc).getValues(), h = function(n){ return hdr.indexOf(n); };
        v.forEach(function(r){
          var nm = String(r[Math.max(h('물품명'), h('물품'))] || '').trim(); if (!nm) return;
          var c0 = String(r[h('카테고리')] || '').trim(), cat = (BUY_CATS.indexOf(c0) >= 0 || ['간식','문구','면제권'].indexOf(c0) >= 0) ? c0 : (c0 ? '기타' : '');
          var bq = h('묶음 수량') >= 0 ? r[h('묶음 수량')] : '', bp = h('묶음 가격') >= 0 ? r[h('묶음 가격')] : '';
          var unit = h('개별 가격') >= 0 ? r[h('개별 가격')] : '', qty = h('수량') >= 0 ? r[h('수량')] : '';
          var bmix = h('묶음 수량 및 가격') >= 0 ? r[h('묶음 수량 및 가격')] : '';
          var buyq = h('구매량') >= 0 ? r[h('구매량')] : '';
          var sale = h('판매 여부') >= 0 ? String(r[h('판매 여부')]).trim().toUpperCase() : '';
          var bundle = bmix !== '' ? String(bmix) : (bq !== '' || bp !== '') ? (bq !== '' ? Number(bq).toLocaleString() + '개' : '') + (bq !== '' && bp !== '' ? ' / ' : '') + (bp !== '' ? Number(bp).toLocaleString() + '원' : '') : '';
          if (unit === '' && bq && bp) unit = Math.round(Number(bp) / Number(bq));
          var link = h('구매 링크') >= 0 ? r[h('구매 링크')] : '';
          var init = h('초기 재고') >= 0 ? r[h('초기 재고')] : qty;
          if (buyq === '') buyq = init;      // 예전 표는 초기 재고 = 구매 수량으로 봄
          var sq = h('판매 수량') >= 0 ? r[h('판매 수량')] : '';   // 예전 '초기 재고'는 구매량과 같았으므로 비워 둠 (= 구매량 따라감)
          var done = h('구매 완료') >= 0 ? r[h('구매 완료')] === true : false;
          carry.push([nm, cat, bundle, unit === '' ? '' : Number(unit), buyq === '' ? '' : Number(buyq), '', sq === '' ? '' : Number(sq), '', link, sale === 'N' ? 'N' : 'Y', '', '', done]);
        });
      }
      var all = sh.getRange(1,1,sh.getMaxRows(),sh.getMaxColumns());
      all.breakApart(); sh.clear(); sh.clearConditionalFormatRules(); all.clearDataValidations(); all.clearNote();
      sh.getBandings().forEach(function(b){ b.remove(); });
    }
  }
  if (!sh) sh = ss.insertSheet(BUY_TAB);
  if (sh.getMaxRows() < last + 2) sh.insertRowsAfter(sh.getMaxRows(), last + 2 - sh.getMaxRows());
  if (sh.getMaxColumns() < 19) sh.insertColumnsAfter(sh.getMaxColumns(), 19 - sh.getMaxColumns());
  sh.setTabColor('#ff9800');

  sh.getRange('A1').setValue('🛒 물품 구매 · 예산 관리').setFontSize(18).setFontWeight('bold').setFontColor('#b50005');
  sh.getRange('A2').setValue('흰 칸 직접 입력. 구매량 = 실제 산 개수 / 판매 수량 = 사이트에 걸 개수 (비우면 구매량과 같음). 판매됨이 구매량의 80% 넘으면 ⚠️, 넘어서면 🔴 추가 구매 필요. 구매 완료는 체크박스.').setFontColor('#777777').setFontSize(10);

  sh.getRange(3,1,1,BUY_H.length).setValues([BUY_H]).setFontWeight('bold').setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle');
  sh.getRange(3,1,1,13).setBackground('#ff9800'); [6,8,11,12].forEach(function(c){ sh.getRange(3,c).setBackground('#9e9e9e'); });
  sh.getRange(3,13).setBackground('#2e7d32');
  sh.setRowHeight(3, 32); sh.setFrozenRows(3);
  [170,80,150,90,80,100,80,80,200,80,80,130,80].forEach(function(w,i){ sh.setColumnWidth(i+1, w); });

  // 예전 수식 칸 정리 (함수 없이 직접 입력하도록)
  if (carry.length) { sh.getRange(first,1,ROWS,13).clearContent(); sh.getRange(first,1,carry.length,13).setValues(carry); }
  else {
    var fm = sh.getRange(first,3,ROWS,3).getFormulas();   // 직접 입력 칸에 남은 수식 정리
    fm.forEach(function(row, i){ row.forEach(function(f, j){ if (f) sh.getRange(first+i, 3+j).clearContent(); }); });
  }

  var POOL_SW = Object.keys(BUY_POOL).map(function(k){ return '"' + k + '","' + BUY_POOL[k] + '",'; }).join('');
  var fF = [], hF = [];
  for (var r = first; r <= last; r++) {
    fF.push(['=IF(OR($D' + r + '="",$E' + r + '=""),"",$D' + r + '*$E' + r + ')']);
    hF.push(['=IF($A' + r + '="","",IFERROR(INDEX(\'물품\'!$A:$Z, MATCH($A' + r + ', INDEX(\'물품\'!$A:$Z,0,MATCH("이름",\'물품\'!$1:$1,0)),0), MATCH("현재고",\'물품\'!$1:$1,0)),IFERROR(INDEX(\'물품\'!$A:$Z, MATCH(SWITCH($B' + r + ',' + POOL_SW + '""), INDEX(\'물품\'!$A:$Z,0,MATCH("이름",\'물품\'!$1:$1,0)),0), MATCH("현재고",\'물품\'!$1:$1,0)),"없음")))']);
  }
  sh.getRange(first,6,ROWS,1).setFormulas(fF);
  sh.getRange(first,6,ROWS,3).clearDataValidations();  // 예전 '숫자만' 규칙이 수식을 막지 않게 먼저 해제
  var g7 = sh.getRange(first,7,ROWS,1).getFormulas();   // 예전 '초기 재고' 수식(=구매량)은 지움 → 빈칸 = 구매량
  g7.forEach(function(row, i){ if (row[0]) sh.getRange(first+i, 7).clearContent(); });
  sh.getRange(first,8,ROWS,1).setFormulas(hF);
  // 판매됨(K) · 추가 구매(L)
  var SW = 'IFERROR(SWITCH($B{r},' + POOL_SW + '""),"")';
  var groups = {}; Object.keys(BUY_POOL).forEach(function(c){ (groups[BUY_POOL[c]] = groups[BUY_POOL[c]] || []).push(c); });
  var BR = '$B$' + first + ':$B$' + last, ER = '$E$' + first + ':$E$' + last;
  var ownPairs = Object.keys(BUY_POOL).map(function(c){
    return '"' + c + '",' + groups[BUY_POOL[c]].map(function(c2){ return 'SUMIF(' + BR + ',"' + c2 + '",' + ER + ')'; }).join('+');
  }).join(',');
  var kF = [], lF = [];
  for (var r3 = first; r3 <= last; r3++) {
    var sw = SW.replace(/\{r\}/g, r3);
    kF.push(['=IF($A' + r3 + '="","",IFERROR(LET(t,' + sw + ',tg,IF(t="",$A' + r3 + ',t),rr,MATCH(tg,INDEX(\'물품\'!$A:$Z,0,MATCH("이름",\'물품\'!$1:$1,0)),0),INDEX(\'물품\'!$A:$Z,rr,MATCH("초기재고",\'물품\'!$1:$1,0))-INDEX(\'물품\'!$A:$Z,rr,MATCH("현재고",\'물품\'!$1:$1,0))),""))']);
    lF.push(['=IF(OR($A' + r3 + '="",$K' + r3 + '=""),"",LET(o,SWITCH($B' + r3 + ',' + ownPairs + ',N($E' + r3 + ')),k,$K' + r3 + ',IF(o=0,IF(k>0,"🔴 추가 구매 필요","—"),IF(k>o,"🔴 추가 구매 필요",IF(k>=o*0.8,"⚠️ 곧 부족","✅ 여유")))))']);
  }
  sh.getRange(first,11,ROWS,2).clearDataValidations();
  sh.getRange(first,11,ROWS,1).setFormulas(kF);
  sh.getRange(first,12,ROWS,1).setFormulas(lF);
  sh.getRange(first,13,ROWS,1).clearDataValidations().insertCheckboxes();
  var sv = sh.getRange(first,1,ROWS,10).getValues();
  sv.forEach(function(row, i){ if (String(row[0]).trim() && String(row[9]).trim() === '') sh.getRange(first+i,10).setValue('Y'); });

  sh.getBandings().forEach(function(b){ b.remove(); });
  sh.getRange(3,1,ROWS+1,13).applyRowBanding(SpreadsheetApp.BandingTheme.ORANGE, true, false).setHeaderRowColor('#ff9800').setFirstRowColor('#ffffff').setSecondRowColor('#fff6e5');
  sh.getRange(first,1,ROWS,13).setVerticalAlignment('middle');
  sh.getRange(first,2,ROWS,12).setHorizontalAlignment('center').setFontColor('#000000').setFontWeight('normal');
  sh.getRange(first,3,ROWS,1).setNumberFormat('@');
  sh.getRange(first,4,ROWS,1).setNumberFormat('#,##0"원"');
  sh.getRange(first,5,ROWS,1).setNumberFormat('#,##0"개"');
  sh.getRange(first,6,ROWS,1).setNumberFormat('#,##0"원"').setBackground('#f3f3f3').setFontColor('#333333').setFontWeight('bold');
  sh.getRange(first,7,ROWS,1).setNumberFormat('#,##0"개"').setBackground(null).setFontColor('#000000');
  sh.getRange(first,11,ROWS,1).setNumberFormat('#,##0"개"').setBackground('#f3f3f3').setFontColor('#333333').setFontWeight('bold');
  sh.getRange(first,12,ROWS,1).setBackground('#f3f3f3').setFontWeight('bold');
  sh.getRange(first,8,ROWS,1).setNumberFormat('#,##0"개"').setBackground('#f3f3f3').setFontColor('#555555').setFontWeight('bold');
  sh.getRange(first,9,ROWS,1).setHorizontalAlignment('left').setFontColor('#1565c0').setNumberFormat('@');

  sh.getRange(first,1,ROWS,10).clearDataValidations();  // (K~M 수식·체크박스는 그대로)
  sh.getRange(first,2,ROWS,1).setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(BUY_CATS, true).setAllowInvalid(true).build());
  var it = ss.getSheetByName(TAB_NAMES.items);
  if (it) {
    var ih = it.getRange(1,1,1,it.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var nc = ih.indexOf('이름') + 1;
    if (nc > 0) sh.getRange(first,1,ROWS,1).setDataValidation(SpreadsheetApp.newDataValidation()
      .requireValueInRange(it.getRange(2, nc, Math.max(it.getMaxRows()-1,1), 1), true).setAllowInvalid(true)
      .setHelpText('[물품] 탭 이름과 동일하게 입력 시 현 재고 자동 표시됨. 다른 이름도 입력 가능함.').build());
  }
  var num = SpreadsheetApp.newDataValidation().requireNumberGreaterThanOrEqualTo(0).setAllowInvalid(false).setHelpText('숫자만 입력 가능함').build();
  sh.getRange(first,4,ROWS,2).setDataValidation(num);
  sh.getRange(first,7,ROWS,1).setDataValidation(SpreadsheetApp.newDataValidation().requireNumberGreaterThanOrEqualTo(0).setAllowInvalid(false).setHelpText('숫자만 입력 가능함 (비우면 구매량과 같음)').build());
  sh.getRange(first,10,ROWS,1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Y','N'], true).setAllowInvalid(false).build());
  sh.getRange(3,1,1,13).clearNote();
  sh.getRange(3,1).setNote('[물품] 탭의 "이름"과 동일하게 입력 시 현 재고 자동 연동됨');
  sh.getRange(3,3).setNote('자유 입력 (예: 100개 / 10,000원). 계산에는 쓰이지 않음');
  sh.getRange(3,4).setNote('1개당 가격 직접 입력');
  sh.getRange(3,5).setNote('실제로 구매한(보유한) 개수 직접 입력 (면제권은 재단한 매수). 예산 계산과 추가 구매 경고 기준. 추가로 사면 이 숫자를 늘리면 됨');
  sh.getRange(3,6).setNote('자동 계산: 개별 가격 × 구매량. 사용 예산은 이 칸의 합계임');
  sh.getRange(3,7).setNote('사이트에 걸 판매 개수 직접 입력. 비우면 구매량과 같음. [물품] 탭 초기재고로 자동 반영됨 (랜덤 묶음은 합계)');
  sh.getRange(3,11).setNote('자동: 지금까지 팔린 개수 (랜덤 묶음은 묶음 전체 판매 수)');
  sh.getRange(3,12).setNote('자동: 팔린 개수가 구매량의 80% 이상이면 ⚠️ 곧 부족, 구매량을 넘으면 🔴 추가 구매 필요 (줄 전체 빨간색). 랜덤 묶음은 같은 묶음 구매량 합계 기준');
  sh.getRange(3,13).setNote('물건을 실제로 샀으면 체크. 체크한 줄은 연두색으로 표시됨');
  sh.getRange(3,8).setNote('자동 연동: [물품] 탭의 현재고 (판매 시 차감됨). 랜덤 지급 묶음(사탕/젤리·짭짤/달콤과자·랜덤 연필·랜덤 지우개)은 사이트 판매 물품의 공통 재고로 표시됨. 사이트 미판매 물품은 "없음"');
  sh.getRange(3,9).setNote('구매처 주소 입력 (클릭 시 바로 열림)');
  sh.getRange(3,10).setNote('Y = 사이트 마켓에서 판매 / N = 사이트 미판매 (경품·현장 지급용). [물품 구매 목록 → 사이트 물품 맞추기] 실행 시 반영됨');

  // ---- 오른쪽: 큰 예산 박스 (N~R, 3행부터) ----
  var Fr = 'F' + first + ':F' + last;
  if (prevBudget === null) prevBudget = 0;
  var area = sh.getRange('O1:T25');
  area.breakApart(); area.clear(); area.clearDataValidations(); area.clearNote();
  sh.setColumnWidth(14, 24);
  for (var cn2 = 15; cn2 <= 19; cn2++) sh.setColumnWidth(cn2, 85);
  var L = function(a1, text, bg){ return sh.getRange(a1).merge().setValue(text).setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setVerticalAlignment('middle').setBackground(bg).setFontColor('#ffffff'); };
  var V = function(a1, bg, size){ return sh.getRange(a1).merge().setFontWeight('bold').setFontSize(size).setHorizontalAlignment('center').setVerticalAlignment('middle').setBackground(bg).setNumberFormat('#,##0"원"'); };
  sh.getRange('O3:S3').merge().setValue('💰 예산 현황').setFontSize(16).setFontWeight('bold').setHorizontalAlignment('center').setVerticalAlignment('middle').setBackground('#b50005').setFontColor('#ffffff');
  L('O4:S4', '총 예산 (직접 입력)', '#5c6bc0');
  V('O5:S6', '#ffffff', 26).setValue(prevBudget).setFontColor('#283593').setNote('총 예산 직접 입력');
  L('O7:S7', '사용 예산', '#ef6c00');
  V('O8:S9', '#fff3e0', 26).setFontColor('#e65100').setFormula('=SUM(' + Fr + ')')
    .setNote('자동 계산: 왼쪽 표 총액의 합계');
  L('O10:S10', '남은 예산', '#2e7d32');
  V('O11:S12', '#e8f5e9', 30).setFontColor('#1b5e20').setFormula('=O5-O8').setNote('자동 계산: 총 예산 − 사용 예산');
  sh.getRange('O14:P14').merge().setValue('총 인원').setFontWeight('bold').setHorizontalAlignment('center').setBackground('#fff3e0');
  sh.getRange('Q14:S14').merge().setFontWeight('bold').setHorizontalAlignment('center').setBackground('#f3f3f3').setNumberFormat('#,##0"명"')
    .setFormula('=IFERROR(COUNTA(\'학생 명단 [4-5학년]\'!C2:C),0)+IFERROR(COUNTA(\'학생 명단 [6학년]\'!C2:C),0)')
    .setNote('자동 집계: [학생 명단] 탭 학생 수 (테스트 학생 제외)');
  sh.getRange('O15:P15').merge().setValue('1인당 사용 금액').setFontWeight('bold').setHorizontalAlignment('center').setBackground('#fff3e0');
  sh.getRange('Q15:S15').merge().setFontWeight('bold').setHorizontalAlignment('center').setBackground('#f3f3f3').setNumberFormat('#,##0"원"')
    .setFormula('=IF(Q14>0,O8/Q14,"")');
  for (var rr = 4; rr <= 12; rr++) sh.setRowHeight(rr, 30);
  sh.getRange('O3:S12').setBorder(true,true,true,true,false,false,'#5c2b10',SpreadsheetApp.BorderStyle.SOLID_THICK);
  ['O4:S6','O7:S9','O10:S12'].forEach(function(a){ sh.getRange(a).setBorder(true,true,true,true,false,false,'#5c2b10',SpreadsheetApp.BorderStyle.SOLID_MEDIUM); });
  sh.getRange('O14:S15').setBorder(true,true,true,true,true,true,'#bdbdbd',SpreadsheetApp.BorderStyle.SOLID);
  sh.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$O$11<0').setBackground('#ffcdd2').setFontColor('#b50005').setRanges([sh.getRange('O11:S12')]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND($O$5>0,$O$11>=0,$O$11<=$O$5*0.1)').setBackground('#ffe0b2').setFontColor('#e65100').setRanges([sh.getRange('O11:S12')]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$H' + first + '="없음"').setFontColor('#bbbbbb').setRanges([sh.getRange(first,8,ROWS,1)]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND(ISNUMBER($H' + first + '),$H' + first + '<=10)').setBackground('#ffd6d3').setFontColor('#b50005').setRanges([sh.getRange(first,8,ROWS,1)]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=LEFT($L' + first + ',2)="🔴"').setBackground('#ffcdd2').setFontColor('#b50005').setRanges([sh.getRange(first,1,ROWS,13)]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=LEFT($L' + first + ',2)="⚠"').setBackground('#fff3c4').setRanges([sh.getRange(first,12,ROWS,1)]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$M' + first + '=TRUE').setBackground('#e6f4ea').setRanges([sh.getRange(first,1,ROWS,13)]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$J' + first + '="N"').setBackground('#eeeeee').setFontColor('#888888').setRanges([sh.getRange(first,1,ROWS,10)]).build()
  ]);
  SpreadsheetApp.flush();
}

/* ===== 2026 새 물품 목록 한 번에 적용 (물품 · 물품 구매 · 랜덤박스 · 룰렛) ===== */
var BUY_CATS = ['사탕/젤리','짭짤과자 A','짭짤과자 B','달콤과자 A','달콤과자 B','랜덤 연필','랜덤 지우개','문구','면제권','굿즈','경품','기타'];
// 물품 구매 카테고리 → 사이트 판매 물품 이름 (랜덤 지급 묶음)
var BUY_POOL = {'사탕/젤리':'디비의 랜덤 젤리','짭짤과자 A':'이브의 랜덤 짭짤 과자','짭짤과자 B':'이브의 랜덤 짭짤 과자',
  '달콤과자 A':'와비의 랜덤 달콤 과자','달콤과자 B':'와비의 랜덤 달콤 과자','랜덤 연필':'꼬미의 랜덤 연필','랜덤 지우개':'포스의 랜덤 지우개'};
var BUY_SEED = [
  ['단어커트 +5','면제권'],['구두 면제권','면제권'],['한과목 숙제 면제권','면제권','N'],['재시험 면제권','면제권'],['전체 숙제 면제권','면제권','Y'],
  ['랜덤 사탕 or 젤리 (하리보)','사탕/젤리'],['랜덤 사탕 or 젤리 (새콤짱)','사탕/젤리'],
  ['추억의 옛날과자 (짭짤) - 차카니','짭짤과자 A'],['추억의 옛날과자 (짭짤) - 꼬꼬스낵','짭짤과자 B'],
  ['추억의 옛날과자 (달콤) - 초코 팅촉','달콤과자 A'],['추억의 옛날과자 (달콤) - 꾀돌이','달콤과자 B'],
  ['크리스마스 4색 볼펜','문구'],['크리스마스 연필','랜덤 연필'],['DYB 연필','랜덤 연필'],['형광펜','문구'],['수정테이프','문구'],['3색 볼펜','문구'],['DYB 볼펜','문구'],
  ['크리스마스 불빛 반지','굿즈'],['크리스마스 스쿼시','굿즈'],['크리스마스 키링','굿즈'],['크리스마스 사탕','굿즈','Y'],['랜덤 지우개 (치이카와)','랜덤 지우개'],['랜덤 지우개 (DYB)','랜덤 지우개'],
  // 경품 (사이트 판매 X): [이름, 카테고리, 판매 여부, 개별 가격, 구매량]
  ['배달의 민족 3만원권','경품','N',30000,3],['캔디 (담라)','경품','N']
];
function 새물품목록적용() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), ui = null;
  try { ui = SpreadsheetApp.getUi(); ui.alert; } catch (x) { ui = null; }
  // Apps Script 편집기에서 실행하면 확인 창을 띄울 수 없어서 바로 진행함
  var ask = function(){ try { return ui.alert.apply(ui, arguments); } catch (x) { ui = null; return 'YES'; } };
  if (ui && ask('새 물품 목록 적용',
      '[물품] · [물품 구매] · [랜덤박스] · [룰렛] 탭의 물품 목록을 새 목록으로 교체함.\n' +
      '(게임 참가권 3종은 유지 · 기존 탭은 백업 탭으로 복사됨 · 물품 구매에 적어 둔 가격·수량·링크는 같은 이름이면 유지됨)\n\n진행하시겠습니까?',
      ui.ButtonSet.YES_NO) !== (ui ? ui.Button.YES : 'YES')) return;
  setup();
  var stamp = Utilities.formatDate(new Date(), 'Asia/Seoul', 'MMdd_HHmm');
  var bk = function(name){ var sh = ss.getSheetByName(name); if (sh && sh.getLastRow() > 0) sh.copyTo(ss).setName(name + '_백업_' + stamp); return sh; };

  // 1) 물품 탭
  var it = bk(TAB_NAMES.items);
  var ih = it.getRange(1,1,1,it.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
  var oldRows = it.getLastRow() > 1 ? it.getRange(2,1,it.getLastRow()-1,ih.length).getValues() : [];
  var keep = {};   // 참가권은 선생님이 바꾼 값 유지
  oldRows.forEach(function(r){ var id = String(r[ih.indexOf('ID')]).trim(); if (id.indexOf('ticket_') === 0) keep[id] = r; });
  var seed = E_seedItems();
  var rows = seed.map(function(sr){
    var o = {}; HEADERS.items.forEach(function(h,k){ o[h] = sr[k]; });
    if (keep[o['ID']]) return keep[o['ID']];
    return ih.map(function(h){ return o[h] === undefined ? '' : o[h]; });
  });
  if (oldRows.length) it.getRange(2,1,oldRows.length,ih.length).clearContent();
  if (it.getMaxRows() > rows.length + 1 && oldRows.length > rows.length) it.getRange(rows.length+2,1,oldRows.length-rows.length,ih.length).setBackground(null);
  it.getRange(2,1,rows.length,ih.length).setValues(rows).setBackground(null);

  // 2) 랜덤박스 · 룰렛 탭
  [['box', SEED.box], ['roul', SEED.roul]].forEach(function(p){
    var sh = bk(TAB_NAMES[p[0]]), h = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    if (sh.getLastRow() > 1) sh.getRange(2,1,sh.getLastRow()-1,h.length).clearContent();
    var rr = p[1].map(function(r){ var o = {}; HEADERS[p[0]].forEach(function(k,i){ o[k] = r[i]; }); return h.map(function(k){ return o[k] === undefined ? '' : o[k]; }); });
    sh.getRange(2,1,rr.length,h.length).setValues(rr);
  });

  // 3) 물품 구매 탭
  var buy = ss.getSheetByName(BUY_TAB);
  if (!buy || String(buy.getRange(3,1).getValue()).trim() !== '물품') { 물품구매시트(); buy = ss.getSheetByName(BUY_TAB); }
  else bk(BUY_TAB);
  var first = 4, bh = buy.getRange(3,1,1,BUY_H.length).getValues()[0].map(function(x){ return String(x).trim(); });
  var prev = {}, used = {};
  if (buy.getLastRow() >= first) buy.getRange(first,1,buy.getLastRow()-first+1,BUY_H.length).getValues().forEach(function(r){
    var k = String(r[0]).trim() + '|' + String(r[1]).trim(); if (String(r[0]).trim()) (prev[k] = prev[k] || []).push(r); });
  var out = BUY_SEED.map(function(sr){
    var k = sr[0] + '|' + sr[1], old = (prev[k] || []).shift();
    var get = function(name){ return old ? old[bh.indexOf(name)] : ''; };
    return [sr[0], sr[1], get('묶음 수량 및 가격'), get('개별 가격') === '' && sr[3] ? sr[3] : get('개별 가격'), get('구매량') === '' && sr[4] ? sr[4] : get('구매량'), null, get('판매 수량'), null, get('구매 링크'), sr[2] || 'Y'];
  });
  buy.getRange(first,1,120,5).clearContent(); buy.getRange(first,7,120,1).clearContent(); buy.getRange(first,9,120,2).clearContent();
  out.forEach(function(r, i){
    buy.getRange(first+i,1,1,5).setValues([r.slice(0,5)]);
    buy.getRange(first+i,7).setValue(r[6]);
    buy.getRange(first+i,9,1,2).setValues([[r[8], r[9]]]);
  });
  물품구매시트();      // 카테고리 목록·현 재고 수식 다시 적용
  초기재고반영();
  Logger.log('새 물품 목록 적용 완료');
  if (ui) ask('완료됨', '새 물품 목록 적용 완료.\n• 사이트 물품 ' + rows.length + '개 (참가권 포함)\n• 물품 구매 ' + out.length + '줄\n• 랜덤박스·룰렛 경품 교체\n\n가격(포인트)·경품 확률은 [물품]·[랜덤박스] 탭에서 확인 바람.', ui.ButtonSet.OK);
}

/** [물품 구매] 탭을 정해진 물품 목록(BUY_SEED)으로 정리함. 같은 물품의 입력값(가격·구매량·초기 재고·링크 등)은 유지,
 *  예전 이름(과자 미정·네모스낵·다믈라 등)은 새 이름으로 옮기고, 더 이상 안 파는 물품은 삭제. 직접 추가한 다른 물품은 아래에 유지. */
function 물품구매목록정리_(ss) {
  ss = ss || SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(BUY_TAB); if (!sh) return;
  var hdr = sh.getRange(3,1,1,BUY_H.length).getValues()[0].map(function(x){ return String(x).trim(); });
  if (hdr.join('|') !== BUY_H.join('|')) { 물품구매시트(); sh = ss.getSheetByName(BUY_TAB); }
  var first = 4, n = Math.max(sh.getLastRow() - first + 1, 0);
  var rows = n ? sh.getRange(first,1,n,BUY_H.length).getValues() : [];
  var ALIAS = function(nm, cat){
    if (/네모스낵/.test(nm)) return '추억의 옛날과자 (짭짤) - 꼬꼬스낵';
    var byCat = {'짭짤과자 A':'추억의 옛날과자 (짭짤) - 차카니','짭짤과자 B':'추억의 옛날과자 (짭짤) - 꼬꼬스낵',
      '달콤과자 A':'추억의 옛날과자 (달콤) - 초코 팅촉','달콤과자 B':'추억의 옛날과자 (달콤) - 꾀돌이'};
    if (/미정/.test(nm) && byCat[cat]) return byCat[cat];
    var m = {'차카니':'추억의 옛날과자 (짭짤) - 차카니','꼬꼬스낵':'추억의 옛날과자 (짭짤) - 꼬꼬스낵','초코 팅촉':'추억의 옛날과자 (달콤) - 초코 팅촉',
      '꾀돌이':'추억의 옛날과자 (달콤) - 꾀돌이','하리보':'랜덤 사탕 or 젤리 (하리보)','새콤짱':'랜덤 사탕 or 젤리 (새콤짱)',
      '치이카와 지우개':'랜덤 지우개 (치이카와)','볼펜':'3색 볼펜','배달의민족 3만원권':'배달의 민족 3만원권','배민 3만원권':'배달의 민족 3만원권','크리스마스 불빛반지':'크리스마스 불빛 반지'};
    if (/롤리팝/.test(nm)) return '크리스마스 사탕';
    if (/전체 숙제/.test(nm)) return '전체 숙제 면제권';
    return m[nm] || nm;
  };
  var DROP = /다믈라|젤리 \(미정\)|^과자 미정$|과수원|떡볶이|돌려돌려|재미스|네모스낵$|감자알칩|초코칩 미니|핫팩|노트|^키링|산타 문구|온라인 숙제|짱구/;
  var keep = {}, extra = [];
  var seedNames = {}; BUY_SEED.forEach(function(r){ seedNames[r[0]] = true; });
  rows.forEach(function(r){
    var nm = String(r[0]).trim(); if (!nm) return;
    var nn = ALIAS(nm, String(r[1]).trim());
    if (seedNames[nn]) { if (!keep[nn]) keep[nn] = r; return; }
    if (DROP.test(nm)) return;
    extra.push(r);
  });
  var out = BUY_SEED.map(function(sr){
    var o = keep[sr[0]];
    var v = o ? o.slice() : BUY_H.map(function(){ return ''; });
    v[0] = sr[0]; v[1] = sr[1]; if (sr[2]) v[9] = sr[2]; else if (String(v[9]).trim() === '') v[9] = 'Y';
    if (sr[3] && v[3] === '') v[3] = sr[3]; if (sr[4] && v[4] === '') v[4] = sr[4];
    return v;
  }).concat(extra);
  if (n) { sh.getRange(first,1,n,5).clearContent(); sh.getRange(first,7,n,1).clearContent(); sh.getRange(first,9,n,2).clearContent(); sh.getRange(first,13,n,1).clearContent(); }
  if (out.length) {
    sh.getRange(first,1,out.length,5).setValues(out.map(function(r){ return r.slice(0,5); }));
    sh.getRange(first,7,out.length,1).setValues(out.map(function(r){ var g = r[6]; return [g === '' || g === null || isNaN(Number(g)) || /^=/.test(String(g)) ? '' : Number(g)]; }));
    sh.getRange(first,9,out.length,2).setValues(out.map(function(r){ return [r[8], r[9]]; }));
    sh.getRange(first,13,out.length,1).setValues(out.map(function(r){ return [r[12] === true]; }));
  }
}
function 물품구매목록정리() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(BUY_TAB);
  if (sh) sh.copyTo(ss).setName(BUY_TAB + '_백업_' + Utilities.formatDate(new Date(), 'Asia/Seoul', 'MMdd_HHmm'));
  setup(); 물품구매목록정리_(ss); 물품구매시트(); 초기재고반영();
  Logger.log('물품 구매 목록 정리 완료');
  try { SpreadsheetApp.getActiveSpreadsheet().toast('[물품 구매] 탭 목록 정리 완료. (이전 내용은 백업 탭에 있음)', '완료됨', 8); } catch (x) {}
}

/** ★ 룰렛·랜덤박스 새 구성 적용: 룰렛 10칸(확률) · 랜덤박스 1~6등 · 한과목 숙제 면제권 사이트 숨김 · 물품 구매 경품 줄 추가 */
function 룰렛박스새구성적용() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var stamp = Utilities.formatDate(new Date(), 'Asia/Seoul', 'MMdd_HHmm');
  setup();
  // 1) 룰렛 · 랜덤박스 탭 (백업 후 새 구성으로)
  [['roul', SEED.roul], ['box', SEED.box]].forEach(function(p){
    var sh = ss.getSheetByName(TAB_NAMES[p[0]]); if (!sh) return;
    if (sh.getLastRow() > 0) sh.copyTo(ss).setName(TAB_NAMES[p[0]] + '_백업_' + stamp);
    sh.getRange(1,1,sh.getMaxRows(),sh.getMaxColumns()).clearDataValidations();  // 칸이 옮겨지면서 예전 '숫자만' 규칙에 걸리지 않게
    ensureCols_(sh, HEADERS[p[0]]); reorderCols_(sh, HEADERS[p[0]]);
    var h = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    if (sh.getLastRow() > 1) sh.getRange(2,1,sh.getLastRow()-1,h.length).clearContent();
    var rr = p[1].map(function(r){ var o = {}; HEADERS[p[0]].forEach(function(k,i){ o[k] = r[i]; }); return h.map(function(k){ return o[k] === undefined ? '' : o[k]; }); });
    sh.getRange(2,1,rr.length,h.length).setValues(rr);
  });
  // 2) 물품 탭: 한과목 숙제 면제권 → 숨김 (뽑기·룰렛 전용)
  var it = ss.getSheetByName(TAB_NAMES.items);
  if (it && it.getLastRow() > 1) {
    var ih = it.getRange(1,1,1,it.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var idc = ih.indexOf('ID'), sc = ih.indexOf('판매');
    if (idc >= 0 && sc >= 0) it.getRange(2,1,it.getLastRow()-1,ih.length).getValues().forEach(function(r, i){
      if (String(r[idc]).trim() === 'cp_hw') { it.getRange(i+2, sc+1).clearDataValidations().setValue('숨김'); }
    });
  }
  // 3) 물품 구매 탭: 경품 줄 추가 + 한과목/전체 숙제 면제권 판매 여부 N
  var buy = ss.getSheetByName(BUY_TAB); if (buy) buy.copyTo(ss).setName(BUY_TAB + '_백업_' + stamp);
  물품구매목록정리_(ss); 물품구매시트(); 초기재고반영();
  // 룰렛·랜덤박스 탭 간단 서식 (전체 꾸미기는 오래 걸려서 따로)
  [TAB_NAMES.roul, TAB_NAMES.box].forEach(function(tn){
    var sh = ss.getSheetByName(tn); if (!sh) return;
    var h = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var pc = h.indexOf(tn === TAB_NAMES.roul ? '확률' : '가중치') + 1;
    if (pc > 0) sh.getRange(1, pc).setNote(tn === TAB_NAMES.roul ? '뽑힐 확률(%). 칸 크기와 상관없음' : '뽑힐 확률(%)');
    var ic = h.indexOf('이미지') + 1; if (ic > 0 && tn === TAB_NAMES.roul) sh.getRange(1, ic).setNote('비워 두면 그림 없이 글자만, 작은 칸');
  });
  Logger.log('룰렛·랜덤박스 새 구성 적용 완료');
  try { SpreadsheetApp.getActiveSpreadsheet().toast('룰렛·랜덤박스 새 구성 적용 완료. (이전 내용은 _백업_ 탭에 있음)\n확률은 [룰렛] 탭 확률, [랜덤박스] 탭 가중치 칸에서 바꿀 수 있음.', '완료됨', 8); } catch (x) {}
}

/** ★ 랜덤박스 7등 캔디 추가: 1~7등 확률 갱신 · [물품] 탭 캔디 (담라) 숨김 줄 · [물품 구매] 캔디 줄. 여러 번 실행해도 안전 */
function 랜덤박스캔디추가() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  setup();
  // 1) 랜덤박스 탭: 등급별 확률(가중치) 갱신, 없는 등급은 추가 (남은수량은 그대로)
  var bx = ss.getSheetByName(TAB_NAMES.box);
  if (bx) {
    bx.getRange(1,1,bx.getMaxRows(),bx.getMaxColumns()).clearDataValidations();
    var h = bx.getRange(1,1,1,bx.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var gc = h.indexOf('등급'), wc = h.indexOf('가중치');
    var rows = bx.getLastRow() > 1 ? bx.getRange(2,1,bx.getLastRow()-1,h.length).getValues() : [];
    SEED.box.forEach(function(sr){
      var o = {}; HEADERS.box.forEach(function(k,i){ o[k] = sr[i]; });
      var at = -1; rows.forEach(function(r, i){ if (String(r[gc]).trim() === o['등급']) at = i; });
      if (at >= 0) bx.getRange(at+2, wc+1).setValue(o['가중치']);
      else { bx.getRange(bx.getLastRow()+1, 1, 1, h.length).setValues([h.map(function(k){ return o[k] === undefined ? '' : o[k]; })]); }
    });
  }
  // 2) 물품 탭: 캔디 (담라) 숨김 줄 추가
  var it = ss.getSheetByName(TAB_NAMES.items);
  if (it) {
    var ih = it.getRange(1,1,1,it.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var ids = it.getLastRow() > 1 ? it.getRange(2, ih.indexOf('ID')+1, it.getLastRow()-1, 1).getValues().map(function(r){ return String(r[0]).trim(); }) : [];
    if (ids.indexOf('candy') < 0) {
      var sr = E_seedItems().filter(function(r){ return r[0] === 'candy'; })[0], o = {};
      HEADERS.items.forEach(function(k,i){ o[k] = sr[i]; });
      var row = it.getLastRow() + 1;
      it.getRange(row,1,1,ih.length).clearDataValidations();
      it.getRange(row,1,1,ih.length).setValues([ih.map(function(k){ return o[k] === undefined ? '' : o[k]; })]);
    }
  }
  // 3) 물품 구매 탭: 캔디 줄 + 초기재고 연동
  var buy = ss.getSheetByName(BUY_TAB); if (buy) buy.copyTo(ss).setName(BUY_TAB + '_백업_' + Utilities.formatDate(new Date(), 'Asia/Seoul', 'MMdd_HHmm'));
  물품구매목록정리_(ss); 물품구매시트(); 초기재고반영();
  Logger.log('랜덤박스 캔디 추가 완료');
  try { SpreadsheetApp.getActiveSpreadsheet().toast('랜덤박스 7등 캔디 추가 및 확률 갱신 완료. 시간 될 때 [시트 꾸미기] 한 번 실행 권장.', '완료됨', 8); } catch (x) {}
}

/** ★ 랜덤 연필·지우개 이름 바꾸기: 꼬미의 랜덤 연필 · 포스의 랜덤 지우개 (물품·룰렛 탭). 여러 번 실행해도 안전 */
function 연필지우개이름변경() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var BYID = {pencil_rand:'꼬미의 랜덤 연필', eraser_gacha:'포스의 랜덤 지우개'};
  var BYNM = {'랜덤 연필':'꼬미의 랜덤 연필', '랜덤 지우개':'포스의 랜덤 지우개', '랜덤 지우개 뽑기':'포스의 랜덤 지우개'};
  var it = ss.getSheetByName(TAB_NAMES.items);
  if (it && it.getLastRow() > 1) {
    var ih = it.getRange(1,1,1,it.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var idc = ih.indexOf('ID'), nc = ih.indexOf('이름');
    if (idc >= 0 && nc >= 0) it.getRange(2,1,it.getLastRow()-1,ih.length).getValues().forEach(function(r, i){
      var nn = BYID[String(r[idc]).trim()]; if (nn && String(r[nc]).trim() !== nn) it.getRange(i+2, nc+1).setValue(nn);
    });
  }
  [TAB_NAMES.roul, TAB_NAMES.box].forEach(function(tn){
    var sh = ss.getSheetByName(tn); if (!sh || sh.getLastRow() < 2) return;
    var h = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    var c = h.indexOf('상품명'); if (c < 0) return;
    sh.getRange(2, c+1, sh.getLastRow()-1, 1).getValues().forEach(function(r, i){
      var nn = BYNM[String(r[0]).trim()]; if (nn) sh.getRange(i+2, c+1).setValue(nn);
    });
  });
  물품구매시트(); 초기재고반영();
  Logger.log('이름 변경 완료');
  try { SpreadsheetApp.getActiveSpreadsheet().toast('꼬미의 랜덤 연필 · 포스의 랜덤 지우개로 이름 변경 완료.', '완료됨', 8); } catch (x) {}
}

/** ★ 랜덤박스 1~8등 새 구성 적용 (이전 내용은 _백업_ 탭). 여러 번 실행해도 같은 결과 */
function 랜덤박스8등적용() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  setup();
  var sh = ss.getSheetByName(TAB_NAMES.box); if (!sh) throw new Error('랜덤박스 탭이 없어요');
  if (sh.getLastRow() > 0) sh.copyTo(ss).setName(TAB_NAMES.box + '_백업_' + Utilities.formatDate(new Date(), 'Asia/Seoul', 'MMdd_HHmm'));
  sh.getRange(1,1,sh.getMaxRows(),sh.getMaxColumns()).clearDataValidations();
  ensureCols_(sh, HEADERS.box); reorderCols_(sh, HEADERS.box);
  var h = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
  if (sh.getLastRow() > 1) sh.getRange(2,1,sh.getLastRow()-1,h.length).clearContent();
  var rr = SEED.box.map(function(r){ var o = {}; HEADERS.box.forEach(function(k,i){ o[k] = r[i]; }); return h.map(function(k){ return o[k] === undefined ? '' : o[k]; }); });
  sh.getRange(2,1,rr.length,h.length).setValues(rr);
  var wc = h.indexOf('가중치') + 1; if (wc > 0) sh.getRange(1, wc).setNote('뽑힐 확률(%)');
  Logger.log('랜덤박스 1~8등 적용 완료');
  try { SpreadsheetApp.getActiveSpreadsheet().toast('랜덤박스 1~8등 새 구성 적용 완료. (이전 내용은 _백업_ 탭)', '완료됨', 8); } catch (x) {}
}

/** ★ 볼펜·키링 적용: 3색 볼펜(이름 변경)·DYB 볼펜·크리스마스 키링 추가, 랜덤 지우개 → 문구. 여러 번 실행해도 안전 */
function 볼펜키링적용() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  setup();
  // 1) 물품 탭
  var it = ss.getSheetByName(TAB_NAMES.items);
  var ih = it.getRange(1,1,1,it.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
  var col = function(n){ return ih.indexOf(n); };
  var rows = it.getLastRow() > 1 ? it.getRange(2,1,it.getLastRow()-1,ih.length).getValues() : [];
  var ids = rows.map(function(r){ return String(r[col('ID')]).trim(); });
  var setv = function(id, name, v){ var i = ids.indexOf(id), c = col(name); if (i >= 0 && c >= 0 && rows[i][c] !== v) it.getRange(i+2, c+1).clearDataValidations().setValue(v); };
  setv('pen', '이름', '3색 볼펜'); setv('pen', '가격', 3000);
  setv('eraser_gacha', '카테고리', '문구');
  var seed = E_seedItems();
  ['pen_dyb','keyring','xmas_candy','cp_all'].forEach(function(id){
    if (ids.indexOf(id) >= 0) return;
    var sr = seed.filter(function(r){ return r[0] === id; })[0], o = {};
    HEADERS.items.forEach(function(k,i){ o[k] = sr[i]; });
    var row = it.getLastRow() + 1;
    it.getRange(row,1,1,ih.length).clearDataValidations();
    it.getRange(row,1,1,ih.length).setValues([ih.map(function(k){ return o[k] === undefined ? '' : o[k]; })]);
  });
  // 2) 물품 구매 탭: 줄 정리 후 개별 가격·구매량 넣기
  var buy = ss.getSheetByName(BUY_TAB); if (buy) buy.copyTo(ss).setName(BUY_TAB + '_백업_' + Utilities.formatDate(new Date(), 'Asia/Seoul', 'MMdd_HHmm'));
  물품구매목록정리_(ss); 물품구매시트();
  buy = ss.getSheetByName(BUY_TAB);
  var first = 4, last = buy.getLastRow();
  if (last >= first) {
    var names = buy.getRange(first,1,last-first+1,1).getValues().map(function(r){ return String(r[0]).trim(); });
    var SETQ = {'3색 볼펜':[0,220], 'DYB 볼펜':[0,50], '크리스마스 키링':[0,50]};
    names.forEach(function(nm, i){ if (SETQ[nm]) { buy.getRange(first+i, 4).setValue(SETQ[nm][0]); buy.getRange(first+i, 5).setValue(SETQ[nm][1]); } });
  }
  초기재고반영();
  Logger.log('볼펜·키링·사탕 적용 완료');
  try { SpreadsheetApp.getActiveSpreadsheet().toast('3색 볼펜 · DYB 볼펜 · 크리스마스 키링 · 크리스마스 사탕 · 전체 숙제 면제권 적용 완료.', '완료됨', 8); } catch (x) {}
}

/* ===== 포인트 조사 탭 (다른 곳에 복사해서 쓰는 용, 다른 탭과 연동 없음) ===== */
var PT_TAB = '포인트 조사';

/** ★ 포인트 조사 탭 만들기: 이미 있으면 적어 둔 학생 데이터는 그대로 두고 모양만 다시 잡음 */
function 포인트조사탭만들기() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(PT_TAB), keep = [];
  var FIRST = 6, ROWS = 300, LAST = FIRST + ROWS - 1;
  if (sh) {
    if (sh.getLastRow() >= FIRST) keep = sh.getRange(FIRST, 1, sh.getLastRow() - FIRST + 1, 4).getValues()
      .filter(function(r){ return r.some(function(v){ return v !== '' && v !== null; }); });
    if (sh.getFilter()) sh.getFilter().remove();
    sh.getBandings().forEach(function(b){ b.remove(); });
    sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns()).breakApart().clearDataValidations().clear();
  } else {
    sh = ss.insertSheet(PT_TAB);
  }
  if (sh.getMaxRows() < LAST) sh.insertRowsAfter(sh.getMaxRows(), LAST - sh.getMaxRows());
  if (sh.getMaxColumns() < 9) sh.insertColumnsAfter(sh.getMaxColumns(), 9 - sh.getMaxColumns());

  var RED = '#c62828', GREEN = '#2e7d32', CREAM = '#fff8e7', PINK = '#fdecea', MINT = '#e8f5e9', GOLD = '#ffd54f';
  sh.setHiddenGridlines(true);
  sh.getRange(1, 1, LAST, 9).setFontFamily('Noto Sans KR').setVerticalAlignment('middle');

  // 1행: 제목
  sh.getRange('A1:D1').merge().setValue('🎄 2026 DYB Christmas Market 포인트 조사 (부자되기 프로젝트) 🎁')
    .setFontSize(15).setFontWeight('bold').setFontColor('#ffffff').setBackground(RED).setHorizontalAlignment('center');
  sh.setRowHeight(1, 46);
  // 3행: 안내 문구
  sh.getRange('A3:D3').merge().setValue('⭐ 부자되기 프로젝트의 포인트를 합산하여 기입해주세요. 포인트는 500 단위로 끝나게끔 수정해주시고, 기입 마감일은 12월 8일 화요일 입니다. ⭐')
    .setWrap(true).setFontSize(11).setFontColor('#5d4037').setBackground(CREAM).setHorizontalAlignment('center')
    .setBorder(true, true, true, true, false, false, GOLD, SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
  sh.setRowHeight(3, 48);

  // 오른쪽 위: 통계 (함수)
  var R = 'D' + FIRST + ':D' + LAST, C = 'C' + FIRST + ':C' + LAST;
  sh.getRange('F1:I1').setValues([['👦 학생 수', '🏆 최고 포인트', '🧦 최저 포인트', '🎁 포인트 평균']])
    .setFontWeight('bold').setFontColor('#ffffff').setBackground(GREEN).setHorizontalAlignment('center');
  sh.getRange('F2:I2').setFormulas([[
    '=COUNTA(' + C + ')',
    '=IF(COUNT(' + R + ')=0,"",MAX(' + R + '))',
    '=IF(COUNT(' + R + ')=0,"",MIN(' + R + '))',
    '=IF(COUNT(' + R + ')=0,"",ROUND(AVERAGE(' + R + ')))'
  ]]).setFontSize(14).setFontWeight('bold').setFontColor(RED).setBackground(MINT).setHorizontalAlignment('center');
  sh.getRange('F2').setNumberFormat('#,##0"명"');
  sh.getRange('G2:I2').setNumberFormat('#,##0');
  sh.getRange('F1:I2').setBorder(true, true, true, true, true, true, GREEN, SpreadsheetApp.BorderStyle.SOLID);
  sh.setRowHeight(2, 34);
  sh.getRange('I1').setNote('평균은 일의 자리에서 반올림함');

  // 5행: 표 제목
  sh.getRange('A5:D5').setValues([['🎅 학년', '🦌 담임선생님', '⛄ 학생이름', '💰 포인트']])
    .setFontWeight('bold').setFontColor('#ffffff').setBackground(RED).setHorizontalAlignment('center');
  sh.setRowHeight(5, 32);
  sh.setFrozenRows(5);

  // 예전 데이터 되돌리기 (입력 규칙을 걸기 전에)
  if (keep.length) sh.getRange(FIRST, 1, keep.length, 4).setValues(keep);

  // 입력칸
  var body = sh.getRange(FIRST, 1, ROWS, 4);
  body.setHorizontalAlignment('center').setFontSize(11);
  body.applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, false, false)
    .setFirstRowColor('#ffffff').setSecondRowColor(PINK);
  body.setBorder(true, true, true, true, true, true, '#e0c8c8', SpreadsheetApp.BorderStyle.SOLID);
  sh.getRange(FIRST, 1, ROWS, 1).setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(['4학년', '5학년', '6학년'], true).setAllowInvalid(true).build());
  sh.getRange(FIRST, 4, ROWS, 1).setNumberFormat('#,##0').setDataValidation(SpreadsheetApp.newDataValidation()
    .requireFormulaSatisfied('=AND(ISNUMBER(D' + FIRST + '),D' + FIRST + '>=0,MOD(D' + FIRST + ',500)=0)')
    .setAllowInvalid(false).setHelpText('포인트는 500 단위로 입력해 주세요 (예: 12,500)').build());

  // 열 너비
  [130, 180, 170, 170, 24, 120, 130, 130, 130].forEach(function(w, i){ sh.setColumnWidth(i + 1, w); });

  // 정렬 버튼 (5행 제목 칸의 필터 버튼)
  sh.getRange(5, 1, ROWS + 1, 4).createFilter();
  sh.getRange('A5').setNote('제목 칸의 ▼ 버튼 → "A→Z 정렬" / "Z→A 정렬"로 원하는 순서로 정렬할 수 있음');

  ss.setActiveSheet(sh);
  Logger.log('포인트 조사 탭 완료');
  try { SpreadsheetApp.getActiveSpreadsheet().toast('[포인트 조사] 탭을 만들었어요. 제목 칸의 ▼ 버튼으로 정렬할 수 있어요.', '완료됨', 8); } catch (x) {}
}

/** 메뉴용 빠른 정렬 */
function 포인트정렬_(col, asc) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PT_TAB); if (!sh) return;
  var last = sh.getLastRow(); if (last < 6) return;
  var rg = sh.getRange(6, 1, last - 5, 4);
  if (col === 'grade') rg.sort([{column: 1, ascending: true}, {column: 2, ascending: true}, {column: 3, ascending: true}]);
  else rg.sort({column: 4, ascending: asc});
}
function 포인트정렬_학년반() { 포인트정렬_('grade'); }
function 포인트정렬_높은순() { 포인트정렬_('pt', false); }
function 포인트정렬_낮은순() { 포인트정렬_('pt', true); }

/* ====================== 실제 마켓 시작 전 초기화 ====================== */
/**
 * ★ 마켓 초기화 (학생 기록만): 예전 _백업_ 탭 삭제 → 지금 학생 기록을 '초기화전_' 탭에 한 번 백업 →
 * 학생 명단·테스트 학생·주문·당첨기록·편지·댓글 비우기 → 경품 남은수량 되돌리기 → 재고 새로고침.
 * [물품] [물품 구매] [랜덤박스]·[룰렛] 설정 [안내] [금지어] 는 그대로예요.
 */
function 마켓초기화() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  // 실제 운영 중 보호: 주문이나 당첨 기록이 하나라도 있으면 절대 지우지 않아요
  var guard = [TAB_NAMES.orders, TAB_NAMES.wins].some(function(tn){
    var sh = ss.getSheetByName(tn); if (!sh || sh.getLastRow() < 2) return false;
    return sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues().some(function(r){ return r.some(function(v){ return v !== '' && v !== false; }); });
  });
  if (guard) { try { ss.toast('실제 주문·당첨 기록이 있어서 초기화하지 않았어요. (운영 중 보호)', '🛑 초기화 막힘', 10); } catch (x) {} return; }
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    // 1) 예전 백업 탭 삭제
    ss.getSheets().forEach(function(sh){ var n = sh.getName(); if (/_백업_/.test(n)) ss.deleteSheet(sh); });
    // 2) 지금 기록 백업 (숨김)
    var dataTabs = [TAB_NAMES.orders, TAB_NAMES.wins, TAB_NAMES.letters, TAB_NAMES.comments];
    var userTabs = USER_TABS.map(function(T){ return T.tab; });
    dataTabs.concat(userTabs).forEach(function(tn){
      var sh = ss.getSheetByName(tn); if (!sh || sh.getLastRow() < 2 || ss.getSheetByName('초기화전_' + tn)) return;   // 두 번 실행해도 첫 백업은 지켜요
      var cp = sh.copyTo(ss); cp.setName('초기화전_' + tn); cp.hideSheet();
    });
    // 3) 기록 탭 비우기 (제목 줄은 그대로)
    dataTabs.forEach(function(tn){
      var sh = ss.getSheetByName(tn); if (!sh || sh.getMaxRows() < 2) return;
      sh.getRange(2, 1, sh.getMaxRows() - 1, Math.max(sh.getLastColumn(), 1)).clearContent();
    });
    // 4) 학생 명단 탭 비우기 (A~H만, 오른쪽 통계 칸은 그대로) + 테스트 학생 탭엔 선생님 시연 계정 안내만
    USER_TABS.forEach(function(T){
      var sh = ss.getSheetByName(T.tab); if (!sh || sh.getMaxRows() < 2) return;
      sh.getRange(2, 1, sh.getMaxRows() - 1, U_HDR.length).clearContent();
      if (T.test) sh.getRange(2, 1, 1, 7).setValues([['선생님', '', TEACHER.name, '', '무제한', TEACHER.pw, '시연용 · 기록 안 남음']]);
    });
    샘플댓글넣기_();   // 분위기용 샘플 댓글 10개 (실제 학생 아님)
    // 5) 물품과 연결 안 된 경품(배민 등) 남은수량 = 처음수량
    var bx = ss.getSheetByName(TAB_NAMES.box);
    if (bx && bx.getLastRow() > 1) {
      var h = bx.getRange(1,1,1,bx.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
      var lc = h.indexOf('남은수량'), ic = h.indexOf('처음수량');
      if (lc >= 0 && ic >= 0) {
        var n = bx.getLastRow() - 1, v = bx.getRange(2,1,n,h.length).getValues();
        bx.getRange(2, lc+1, n, 1).setValues(v.map(function(r){ return [String(r[ic]).trim() === '' ? r[lc] : r[ic]]; }));
      }
    }
    try { PropertiesService.getScriptProperties().deleteProperty('stockDay'); } catch (x) {}
  } finally { lock.releaseLock(); }
  재고반영();   // 현 재고·경품(물품 연결) 수량 새로고침
  탭순서정리_();
  SpreadsheetApp.flush();
  try { ss.toast('학생 기록을 모두 비웠어요. 이제 학생 명단 탭에 진짜 학생을 넣어 주세요! (지운 기록은 숨김 탭 초기화전_… 에 있어요)', '✅ 마켓 초기화 완료', 10); } catch (x) {}
}

/* ====================== [물품 구매] 탭 하나로 물품 관리 ======================
 * 한 줄 = 산 물건 하나. [사이트 상품] 이 같은 줄들은 사이트에서 물건 1개로 묶여요 (랜덤 젤리 = 하리보 + 새콤짱).
 * 판매 가격·판매 여부·이미지·설명은 묶음의 첫 줄(대표 줄)에만 적어요.
 * 사이트 재고 = 묶음의 판매 수량 합계 (판매 수량이 비어 있으면 구매량). */
var MK_H = ['물품','사이트 상품','카테고리','묶음 수량 및 가격','개별 가격','구매량','총액','판매 수량','구매 링크','구매 완료',
            '판매 가격','판매 여부','이미지','설명','판매됨','현 재고','추가 구매','ID'];
var MK_FIRST = 4, MK_ROWS = 150;
var MK_CATS = ['참가권','쿠폰','간식','문구','굿즈','경품'];
var MK_SALE = ['판매','숨김','경품'];
var MK_OLD_ITEMS = '물품';
var MK_C = {}; MK_H.forEach(function(h, i){ MK_C[h] = i; });

function mkIsNew_(sh) {
  if (!sh || sh.getLastRow() < 3 || sh.getLastColumn() < MK_H.length) return false;
  return sh.getRange(3,1,1,MK_H.length).getValues()[0].map(function(x){ return String(x).trim(); }).join('|') === MK_H.join('|');
}
function mkAutoId_(name) {
  var h = 0, s = String(name); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 2147483647;
  return 'i' + h.toString(36);
}
function mkNum_(v) { return v === '' || v === null || v === undefined || isNaN(Number(v)) ? null : Number(v); }

/** [물품 구매] 탭 → 사이트 물품 목록 (묶음별 1개) */
function mkGroups_(sh) {
  var last = sh.getLastRow(); if (last < MK_FIRST) return [];
  var vals = sh.getRange(MK_FIRST, 1, last - MK_FIRST + 1, MK_H.length).getValues();
  var order = [], G = {};
  vals.forEach(function(r, i){
    var nm = String(r[0]).trim(); if (!nm) return;
    var site = String(r[1]).trim() || nm;
    var g = G[site]; if (!g) { g = G[site] = { name: site, rows: [], vals: [], buy: 0, sale: 0 }; order.push(site); }
    var row = MK_FIRST + i; g.rows.push(row); g.vals.push(r);
    var hasSale = String(r[MK_C['판매 가격']]).trim() !== '' || String(r[MK_C['판매 여부']]).trim() !== '';
    if (g.rep === undefined || (hasSale && !g.repHasSale)) { g.rep = row; g.repHasSale = hasSale; }
    ['카테고리','판매 가격','판매 여부','이미지','설명','ID'].forEach(function(k){
      var v = r[MK_C[k]]; if ((g[k] === undefined || g[k] === '') && String(v).trim() !== '') g[k] = v;
    });
    var b = mkNum_(r[MK_C['구매량']]), s = mkNum_(r[MK_C['판매 수량']]);
    g.buy += b || 0; g.sale += (s !== null ? s : (b || 0));
  });
  return order.map(function(k){ return G[k]; });
}

/** 사이트·게임이 쓰는 물품 목록을 [물품 구매] 탭에서 만들어요 (예전 시트면 [물품] 탭에서 읽어요) */
function loadItems_(ss, db) {
  var sh = ss.getSheetByName(BUY_TAB);
  if (sh && mkIsNew_(sh)) {
    db._sh.items = sh; db._hdr.items = MK_H; db._itemsNew = true;
    db.items = mkGroups_(sh).map(function(g){
      var sale = String(g['판매 여부'] || '').trim();
      return { 'ID': String(g['ID'] || '').trim() || mkAutoId_(g.name), '카테고리': String(g['카테고리'] || '').trim(), '이름': g.name,
        '가격': mkNum_(g['판매 가격']) || 0, '초기재고': g.sale, '구매량합계': g.buy, '1인최대': 1,
        '판매': sale === '판매' ? 'Y' : '숨김', '판매여부': sale || '숨김', '이미지': String(g['이미지'] || '').trim(), '설명': String(g['설명'] || '').trim(),
        _rows: g.rows, _rep: g.rep, _vals: g.vals, _r: g.rep };
    });
    return;
  }
  var it = ss.getSheetByName(MK_OLD_ITEMS);   // 아직 합치기 전 시트
  db.items = [];
  if (!it || it.getLastRow() < 2) return;
  var vals = it.getDataRange().getValues(), h = vals[0].map(function(x){ return String(x).trim(); });
  db._sh.items = it; db._hdr.items = h;
  db.items = vals.slice(1).map(function(r, i){ var o = { _r: i + 2 }; h.forEach(function(name, j){ o[name] = r[j]; }); return o; })
    .filter(function(o){ return String(o['ID'] || '').trim() !== ''; });
}

/** 판매됨·현 재고·추가 구매·ID 칸을 채워요 (대표 줄에 숫자, 나머지 줄엔 〃) */
function mkWriteStock_(db) {
  var sh = db._sh.items; if (!sh || !db._itemsNew) return;
  var last = sh.getLastRow(); if (last < MK_FIRST) return;
  var n = last - MK_FIRST + 1, c0 = MK_C['판매됨'] + 1;
  var cur = sh.getRange(MK_FIRST, c0, n, 4).getValues();
  var out = cur.map(function(){ return ['', '', '', '']; });
  db.items.forEach(function(i){
    var st = E_stock(db, i), sold = Math.max(0, st.init - st.cur), own = i['구매량합계'];
    var warn = own <= 0 ? (sold > 0 ? '🔴 추가 구매 필요' : '—') : sold > own ? '🔴 추가 구매 필요' : sold >= own * 0.8 ? '⚠️ 곧 부족' : '✅ 여유';
    i['현재고'] = st.cur;
    i._rows.forEach(function(row){
      var k = row - MK_FIRST;
      out[k] = row === i._rep ? [sold, st.cur, warn, i['ID']] : ['〃', '〃', '〃', ''];
    });
  });
  var same = out.every(function(r, k){ return r.every(function(v, j){ return String(v) === String(cur[k][j]); }); });
  if (!same) sh.getRange(MK_FIRST, c0, n, 4).setValues(out);
}

/** 랜덤 묶음(여러 줄)의 구성 이름 → 사이트 '무엇이 들어있을까?' 팝업 */
function mkPools_(ss) {
  var sh = ss.getSheetByName(BUY_TAB), out = {};
  if (!sh || !mkIsNew_(sh)) return null;
  mkGroups_(sh).forEach(function(g){
    if (g.rows.length < 2) return;
    out[g.name] = g.vals.map(function(r){ return poolLabel_(String(r[0]).trim(), ''); })
      .filter(function(x, i, a){ return x && a.indexOf(x) === i; });
  });
  return out;
}

/* ---------- 합치기 (한 번만): 예전 [물품 구매] + [물품] → 새 [물품 구매] ---------- */
function 물품통합_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(BUY_TAB), it = ss.getSheetByName(MK_OLD_ITEMS);
  if (sh && mkIsNew_(sh)) return false;
  var stamp = Utilities.formatDate(new Date(), 'Asia/Seoul', 'MMdd_HHmm');
  // 1) 예전 [물품] 탭 읽기
  var items = [], byName = {};
  var ALIAS = {'디비의 랜덤 사탕과 젤리':'디비의 랜덤 젤리','랜덤 사탕 or 젤리':'디비의 랜덤 젤리','캔디 (담라)':'담라 젤리','랜덤 지우개 뽑기':'포스의 랜덤 지우개'};
  if (it && it.getLastRow() > 1) {
    var ih = it.getRange(1,1,1,it.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
    it.getRange(2,1,it.getLastRow()-1,ih.length).getValues().forEach(function(r){
      var o = {}; ih.forEach(function(h, j){ o[h] = r[j]; });
      if (!String(o['ID'] || '').trim()) return;
      o['이름'] = ALIAS[String(o['이름']).trim()] || String(o['이름']).trim();
      items.push(o); byName[o['이름']] = o;
    });
  } else {
    E_seedItems().forEach(function(r){ var o = {}; HEADERS.items.forEach(function(h, j){ o[h] = r[j]; }); o['이름'] = ALIAS[o['이름']] || o['이름']; items.push(o); byName[o['이름']] = o; });
  }
  // 2) 예전 [물품 구매] 탭 읽기
  var oldRows = [], budget = 0;
  if (sh && sh.getLastRow() >= 3) {
    var lc = Math.max(sh.getLastColumn(), 13);
    var bh = sh.getRange(3,1,1,lc).getValues()[0].map(function(x){ return String(x).trim(); });
    var b = function(n){ return bh.indexOf(n); };
    if (sh.getLastRow() >= 4 && b('물품') >= 0) sh.getRange(4,1,sh.getLastRow()-3,lc).getValues().forEach(function(r){
      var nm = String(r[b('물품')]).trim(); if (!nm) return;
      var g = function(n){ return b(n) >= 0 ? r[b(n)] : ''; };
      oldRows.push({ nm: nm, cat: String(g('카테고리')).trim(), bundle: g('묶음 수량 및 가격'), unit: g('개별 가격'), buy: g('구매량'),
        sale: g('판매 수량'), link: g('구매 링크'), yn: String(g('판매 여부')).trim().toUpperCase(), done: g('구매 완료') === true });
    });
    [['O4','O5'],['T4','T5'],['N4','N5']].forEach(function(p){
      try { if (!budget && /총 예산/.test(String(sh.getRange(p[0]).getValue()))) budget = Number(sh.getRange(p[1]).getValue()) || 0; } catch (x) {}
    });
    sh.copyTo(ss).setName(BUY_TAB + '_백업_통합전_' + stamp).hideSheet();
  }
  // 3) 새 줄 만들기
  var CATMAP = {'면제권':'쿠폰'};
  var used = {}, rows = [];
  oldRows.forEach(function(o){
    var site = BUY_POOL[o.cat] || ALIAS[o.nm] || o.nm;
    var item = byName[site];
    var first = !used[site]; used[site] = true;
    var cat = item ? String(item['카테고리']).trim() : (o.cat === '경품' ? '경품' : (CATMAP[o.cat] || o.cat));
    if (o.cat === '경품') cat = '경품';
    var row = [o.nm, site === o.nm ? '' : site, cat, o.bundle, mkNum_(o.unit) === null ? '' : Number(o.unit), mkNum_(o.buy) === null ? '' : Number(o.buy), '',
      mkNum_(o.sale) === null ? '' : Number(o.sale), o.link, o.done, '', '', '', '', '', '', '', ''];
    if (first) {
      var sv = item ? String(item['판매']).trim().toUpperCase() : '';
      var sale = o.cat === '경품' ? '경품' : item ? (sv === '숨김' || sv === 'N' ? '숨김' : '판매') : (o.yn === 'N' ? '숨김' : '숨김');
      row[MK_C['판매 가격']] = item ? (mkNum_(item['가격']) || 0) : '';
      row[MK_C['판매 여부']] = sale;
      row[MK_C['이미지']] = item ? String(item['이미지'] || '') : '';
      row[MK_C['설명']] = item ? String(item['설명'] || '') : '';
      row[MK_C['ID']] = item ? String(item['ID']) : mkAutoId_(site);
    }
    rows.push(row);
  });
  // [물품]에만 있던 사이트 상품은 아래에 추가
  items.forEach(function(item){
    var site = item['이름']; if (used[site]) return; used[site] = true;
    var sv = String(item['판매']).trim().toUpperCase(), q = mkNum_(item['초기재고']);
    var row = MK_H.map(function(){ return ''; });
    row[0] = site; row[MK_C['카테고리']] = String(item['카테고리']).trim(); row[MK_C['구매량']] = q === null ? '' : q; row[MK_C['판매 수량']] = q === null ? '' : q;
    row[MK_C['구매 완료']] = false;
    row[MK_C['판매 가격']] = mkNum_(item['가격']) || 0; row[MK_C['판매 여부']] = (sv === '숨김' || sv === 'N') ? '숨김' : '판매';
    row[MK_C['이미지']] = String(item['이미지'] || ''); row[MK_C['설명']] = String(item['설명'] || ''); row[MK_C['ID']] = String(item['ID']);
    rows.push(row);
  });
  // 사이트 순서대로 (참가권 → 쿠폰 → 간식 → 문구 → 굿즈 → 경품), 묶음은 붙여서
  var catRank = function(c){ var k = MK_CATS.indexOf(c); return k < 0 ? 99 : k; };
  var siteOf = function(r){ return String(r[1]).trim() || String(r[0]).trim(); };
  var firstIdx = {}; rows.forEach(function(r, i){ var s = siteOf(r); if (firstIdx[s] === undefined) firstIdx[s] = i; });
  var catOf = {}; rows.forEach(function(r){ var s = siteOf(r); if (!catOf[s] && r[2]) catOf[s] = r[2]; });
  rows = rows.map(function(r, i){ return {r:r, i:i}; }).sort(function(a, b){
    var sa = siteOf(a.r), sb = siteOf(b.r);
    return (catRank(catOf[sa]) - catRank(catOf[sb])) || (firstIdx[sa] - firstIdx[sb]) || (a.i - b.i);
  }).map(function(x){ return x.r; });
  // 4) 탭 다시 만들기
  if (!sh) sh = ss.insertSheet(BUY_TAB);
  var all = sh.getRange(1,1,sh.getMaxRows(),sh.getMaxColumns());
  try { if (sh.getFilter()) sh.getFilter().remove(); } catch (x) {}
  all.breakApart(); all.clearDataValidations(); sh.clear(); sh.clearConditionalFormatRules(); all.clearNote();
  sh.getBandings().forEach(function(bd){ bd.remove(); });
  sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(function(p){ p.remove(); });
  if (sh.getMaxRows() < MK_FIRST + MK_ROWS) sh.insertRowsAfter(sh.getMaxRows(), MK_FIRST + MK_ROWS - sh.getMaxRows());
  if (sh.getMaxColumns() < 24) sh.insertColumnsAfter(sh.getMaxColumns(), 24 - sh.getMaxColumns());
  sh.showColumns(1, sh.getMaxColumns());
  sh.getRange(3,1,1,MK_H.length).setValues([MK_H]);
  if (rows.length) {
    sh.getRange(MK_FIRST, MK_C['묶음 수량 및 가격'] + 1, rows.length, 1).setNumberFormat('@');
    sh.getRange(MK_FIRST, 1, rows.length, MK_H.length).setValues(rows);
  }
  sh.getRange('T5').setValue(budget);
  // 5) 예전 [물품] 탭은 숨겨서 보관
  if (it) { try { if (it.getFilter()) it.getFilter().remove(); } catch (x) {} it.setName(MK_OLD_ITEMS + '_백업_통합전_' + stamp); it.hideSheet(); }
  물품구매탭꾸미기_(sh);
  return true;
}

/** [물품 구매] 탭 서식·검사 규칙·예산 박스 (데이터는 그대로) */
function 물품구매탭꾸미기_(sh) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(); sh = sh || ss.getSheetByName(BUY_TAB);
  var R = MK_ROWS, F = MK_FIRST, L = F + R - 1, N = MK_H.length;
  if (sh.getMaxRows() < L + 1) sh.insertRowsAfter(sh.getMaxRows(), L + 1 - sh.getMaxRows());
  if (sh.getMaxColumns() < 24) sh.insertColumnsAfter(sh.getMaxColumns(), 24 - sh.getMaxColumns());
  try { if (sh.getFilter()) sh.getFilter().remove(); } catch (x) {}
  sh.setTabColor('#ff9800');
  sh.getRange('A1:N1').breakApart(); sh.getRange('A2:N2').breakApart();
  sh.getRange('A1').setValue('🛒 물품 구매 · 판매 관리').setFontSize(18).setFontWeight('bold').setFontColor('#b50005');
  sh.getRange('A2').setValue('주황 = 산 물건 정보 / 파랑 = 사이트 판매 정보 (묶음의 첫 줄에만) / 회색 = 자동. ' +
    '[사이트 상품]이 같은 줄은 사이트에서 물건 1개로 묶여요 (예: 하리보·새콤짱 → 디비의 랜덤 젤리). 사이트 재고 = 판매 수량 합계 (비우면 구매량).')
    .setFontColor('#666666').setFontSize(10);
  // 제목 줄
  var hdr = sh.getRange(3,1,1,N);
  hdr.setValues([MK_H]).setFontWeight('bold').setFontColor('#ffffff').setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true);
  sh.getRange(3,1,1,10).setBackground('#ff9800');
  sh.getRange(3,11,1,4).setBackground('#1e88e5');
  [7,15,16,17,18].forEach(function(c){ sh.getRange(3,c).setBackground('#9e9e9e'); });
  sh.getRange(3,10).setBackground('#2e7d32');
  sh.setRowHeight(3, 36); sh.setFrozenRows(3); sh.setFrozenColumns(1);
  [190,140,70,130,80,75,95,75,150,70, 85,75,110,230, 70,75,120,80].forEach(function(w,i){ sh.setColumnWidth(i+1, w); });
  // 칸 서식
  var body = sh.getRange(F,1,R,N);
  body.clearDataValidations().setVerticalAlignment('middle').setFontWeight('normal').setFontColor('#000000').setBackground(null);
  sh.getRange(F,2,R,N-1).setHorizontalAlignment('center');
  sh.getRange(F,1,R,1).setFontWeight('bold');
  sh.getRange(F,MK_C['설명']+1,R,1).setHorizontalAlignment('left').setWrap(true);
  sh.getRange(F,MK_C['구매 링크']+1,R,1).setHorizontalAlignment('left').setFontColor('#1565c0').setNumberFormat('@');
  sh.getRange(F,MK_C['묶음 수량 및 가격']+1,R,1).setNumberFormat('@');
  sh.getRange(F,MK_C['개별 가격']+1,R,1).setNumberFormat('#,##0"원"');
  sh.getRange(F,MK_C['구매량']+1,R,1).setNumberFormat('#,##0"개"');
  sh.getRange(F,MK_C['판매 수량']+1,R,1).setNumberFormat('#,##0"개"');
  sh.getRange(F,MK_C['판매 가격']+1,R,1).setNumberFormat('#,##0"P"').setFontColor('#0d47a1').setFontWeight('bold');
  sh.getRange(F,11,R,4).setBackground('#f1f8ff');
  var grey = function(c, fmt){ var g = sh.getRange(F,c,R,1).setBackground('#f3f3f3').setFontColor('#444444').setFontWeight('bold'); if (fmt) g.setNumberFormat(fmt); return g; };
  grey(7, '#,##0"원"'); grey(15, '#,##0"개"'); grey(16, '#,##0"개"'); grey(17); grey(18).setFontColor('#999999').setFontWeight('normal');
  // 총액 수식 (예전 값이 있으면 지우고)
  var gF = []; for (var r = F; r <= L; r++) gF.push(['=IF(OR($E' + r + '="",$F' + r + '=""),"",$E' + r + '*$F' + r + ')']);
  sh.getRange(F,7,R,1).setFormulas(gF);
  // 체크박스·드롭다운·숫자 검사
  var cb = sh.getRange(F,10,R,1), cbv = cb.getValues();
  cb.insertCheckboxes(); cb.setValues(cbv.map(function(x){ return [x[0] === true]; }));
  var num = function(help){ return SpreadsheetApp.newDataValidation().requireNumberGreaterThanOrEqualTo(0).setAllowInvalid(false).setHelpText(help).build(); };
  sh.getRange(F,5,R,2).setDataValidation(num('숫자만 입력 가능함'));
  sh.getRange(F,8,R,1).setDataValidation(num('숫자만 입력 가능함 (비우면 구매량과 같음)'));
  sh.getRange(F,11,R,1).setDataValidation(num('포인트 (숫자만)'));
  sh.getRange(F,3,R,1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(MK_CATS, true).setAllowInvalid(false).build());
  sh.getRange(F,12,R,1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(MK_SALE, true).setAllowInvalid(false).build());
  // 제목 메모
  hdr.clearNote();
  var note = function(c, t){ sh.getRange(3, c).setNote(t); };
  note(1, '산 물건 이름');
  note(2, '사이트에 보일 상품 이름. 비우면 [물품] 이름 그대로. 여러 줄에 같은 이름을 적으면 사이트에서 1개 상품으로 묶이고, 학생은 그중 하나를 랜덤으로 받아요. 랜덤박스·룰렛 상품명과 같으면 경품도 이 재고에서 나가요.');
  note(3, '사이트 칸: 참가권 / 쿠폰 / 간식 / 문구 / 굿즈 / 경품(사이트 판매 X)');
  note(4, '자유 메모 (예: 1kg 93개 / 14,750원). 계산 안 함');
  note(5, '1개당 산 가격 (원)'); note(6, '실제로 산 개수'); note(7, '자동: 개별 가격 × 구매량. 예산 계산에 써요');
  note(8, '사이트에 걸 개수. 비우면 구매량과 같아요. 묶음이면 합계가 사이트 재고예요');
  note(9, '구매처 주소'); note(10, '실제로 샀으면 체크');
  note(11, '사이트 가격 (포인트). 묶음은 첫 줄에만');
  note(12, '판매 = 사이트에서 팜 / 숨김 = 사이트에 안 보임 / 경품 = 사이트엔 안 보이고 랜덤박스·룰렛 경품으로만 나감. 비우면 숨김');
  note(13, '이미지 이름 (사이트 img/items 폴더 파일 이름, 예: snack_a). 묶음은 첫 줄에만');
  note(14, '사이트 설명. 묶음은 첫 줄에만');
  note(15, '자동: 팔린 개수 + 경품으로 나간 개수 (묶음은 첫 줄에 합계, 나머지 줄은 〃)');
  note(16, '자동: 사이트 남은 재고 = 판매 수량 합계 − 판매됨');
  note(17, '자동: 판매됨이 구매량의 80% 이상이면 ⚠️, 넘으면 🔴');
  note(18, '자동 (건드리지 마세요): 주문 기록과 연결되는 번호');
  // 조건부 서식
  var all = sh.getRange(F,1,R,N);
  sh.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=LEFT($Q' + F + ',2)="🔴"').setBackground('#ffcdd2').setFontColor('#b50005').setRanges([all]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=LEFT($Q' + F + ',1)="⚠"').setBackground('#fff3c4').setRanges([sh.getRange(F,17,R,1)]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND(ISNUMBER($P' + F + '),$P' + F + '<=10,$L' + F + '="판매")').setBackground('#ffd6d3').setFontColor('#b50005').setRanges([sh.getRange(F,16,R,1)]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$O' + F + '="〃"').setFontColor('#bbbbbb').setRanges([sh.getRange(F,15,R,3)]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=OR($L' + F + '="숨김",$L' + F + '="경품")').setFontColor('#8a8a8a').setRanges([sh.getRange(F,11,R,4)]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=$J' + F + '=TRUE').setBackground('#e6f4ea').setRanges([sh.getRange(F,1,R,10)]).build()
  ]);
  sh.hideColumns(18);
  // 오른쪽 예산 박스 (T~X)
  var prev = Number(sh.getRange('T5').getValue()) || 0;
  var box = sh.getRange('T1:X16'); box.breakApart(); box.clear(); box.clearDataValidations(); box.clearNote();
  sh.setColumnWidth(19, 24); for (var c = 20; c <= 24; c++) sh.setColumnWidth(c, 85);
  var Lb = function(a1, text, bg){ return sh.getRange(a1).merge().setValue(text).setFontWeight('bold').setFontSize(14).setHorizontalAlignment('center').setVerticalAlignment('middle').setBackground(bg).setFontColor('#ffffff'); };
  var Vb = function(a1, bg, size){ return sh.getRange(a1).merge().setFontWeight('bold').setFontSize(size).setHorizontalAlignment('center').setVerticalAlignment('middle').setBackground(bg).setNumberFormat('#,##0"원"'); };
  sh.getRange('T3:X3').merge().setValue('💰 예산 현황').setFontSize(16).setFontWeight('bold').setHorizontalAlignment('center').setVerticalAlignment('middle').setBackground('#b50005').setFontColor('#ffffff');
  Lb('T4:X4', '총 예산 (직접 입력)', '#5c6bc0');
  sh.getRange('T5').setValue(prev);
  Vb('T5:X6', '#ffffff', 26).setFontColor('#283593').setNote('총 예산 직접 입력');
  Lb('T7:X7', '사용 예산', '#ef6c00');
  Vb('T8:X9', '#fff3e0', 26).setFontColor('#e65100').setFormula('=SUM(G' + F + ':G' + L + ')').setNote('자동: 왼쪽 총액 합계');
  Lb('T10:X10', '남은 예산', '#2e7d32');
  Vb('T11:X12', '#e8f5e9', 30).setFontColor('#1b5e20').setFormula('=T5-T8').setNote('자동: 총 예산 − 사용 예산');
  sh.getRange('T14:U14').merge().setValue('총 인원').setFontWeight('bold').setHorizontalAlignment('center').setBackground('#fff3e0');
  sh.getRange('V14:X14').merge().setFontWeight('bold').setHorizontalAlignment('center').setBackground('#f3f3f3').setNumberFormat('#,##0"명"')
    .setFormula('=IFERROR(COUNTA(\'학생 명단 [4-5학년]\'!C2:C),0)+IFERROR(COUNTA(\'학생 명단 [6학년]\'!C2:C),0)');
  sh.getRange('T15:U15').merge().setValue('1인당 사용 금액').setFontWeight('bold').setHorizontalAlignment('center').setBackground('#fff3e0');
  sh.getRange('V15:X15').merge().setFontWeight('bold').setHorizontalAlignment('center').setBackground('#f3f3f3').setNumberFormat('#,##0"원"').setFormula('=IF(V14>0,T8/V14,"")');
  sh.getRange('T3:X12').setBorder(true,true,true,true,false,false,'#5c2b10',SpreadsheetApp.BorderStyle.SOLID_THICK);
  ['T4:X6','T7:X9','T10:X12'].forEach(function(a){ sh.getRange(a).setBorder(true,true,true,true,false,false,'#5c2b10',SpreadsheetApp.BorderStyle.SOLID_MEDIUM); });
  sh.getRange('T14:X15').setBorder(true,true,true,true,true,true,'#bdbdbd',SpreadsheetApp.BorderStyle.SOLID);
  // 정렬 버튼 (묶음 순서가 바뀌어도 괜찮아요)
  sh.getRange(3,1,R+1,N).createFilter();
  sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(function(p){ if (p.getDescription() === '자동 칸') p.remove(); });
  sh.getRange(F,15,R,4).protect().setDescription('자동 칸').setWarningOnly(true);
}

/* ---------- 메뉴에서 부르는 이름들 (예전 이름도 새 방식으로) ---------- */
/** 물품 구매 탭 만들기/정리하기: 처음이면 [물품]과 합치고, 아니면 서식만 다시 */
function 물품구매시트() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(BUY_TAB);
  if (!mkIsNew_(sh)) 물품통합_(); else 물품구매탭꾸미기_(sh);
  재고반영();
}
function 초기재고반영() { 재고반영(); }
function 물품구매목록정리() { 물품구매시트(); }
function 물품구매목록정리_(ss) { /* 합친 뒤로는 쓰지 않아요 */ }
function 새물품목록적용() { 물품구매시트(); }
function 볼펜키링적용() { 물품구매시트(); }

/* ---------- 탭 순서 ---------- */
var TAB_ORDER = ['안내', BUY_TAB, '주문', '랜덤박스', '룰렛', '당첨기록', '학생 명단 [4-5학년]', '학생 명단 [6학년]', '댓글', '금지어', '편지'];
function 탭순서정리_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), pos = 1;
  TAB_ORDER.forEach(function(n){
    var sh = ss.getSheetByName(n); if (!sh) return;
    var hidden = sh.isSheetHidden && sh.isSheetHidden();
    ss.setActiveSheet(sh); ss.moveActiveSheet(pos++);
    if (hidden) sh.hideSheet();
  });
  var g = ss.getSheetByName('안내'); if (g) ss.setActiveSheet(g);
}

/* ---------- 샘플 댓글 (실제 학생 아님 · 포인트·참여 집계 X) ---------- */
var SAMPLE_COMMENTS = [
  ['5학년','김서아','크리스마스 마켓 너무 기대돼요! 🎄'],
  ['4학년','이도현','DYB 선생님들 항상 감사합니다 😊'],
  ['6학년','박하윤','랜덤박스 열 때 진짜 두근두근했어요!'],
  ['5학년','최지안','룰렛 돌리는 거 너무 재밌어요 🎡'],
  ['4학년','정우진','간식 종류가 많아서 고르기 힘들어요 ㅎㅎ'],
  ['6학년','강예린','DYB에서 공부하는 게 제일 즐거워요!'],
  ['5학년','윤시후','선생님 덕분에 영어가 재밌어졌어요 💕'],
  ['4학년','장하람','친구들이랑 간식 나눠 먹을 거예요 🍪'],
  ['6학년','임채원','크리스마스 굿즈 너무 귀여워요!'],
  ['5학년','한유준','모두 메리 크리스마스! 🎅']
];
function 샘플댓글넣기_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(TAB_NAMES.comments); if (!sh) return;
  var h = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); });
  var base = new Date().getTime(), n = SAMPLE_COMMENTS.length;
  var rows = SAMPLE_COMMENTS.map(function(c, i){
    var t = Utilities.formatDate(new Date(base - (n - i) * 7 * 60000), 'Asia/Seoul', 'MM/dd HH:mm:ss');
    var o = {'시간':t, '학년':c[0], '이름':c[1], '내용':c[2], '상태':'', '지급포인트':0, '학생코드':'SAMPLE|' + (i + 1)};
    return h.map(function(k){ return o[k] === undefined ? '' : o[k]; });
  });
  var tc = h.indexOf('시간') + 1; if (tc > 0) sh.getRange(2, tc, n, 1).setNumberFormat('@');
  sh.getRange(2, 1, n, h.length).setValues(rows);
}

/* ====================== 자동 백업 (6시간마다 시트 파일 통째로 복사) ======================
 * 구글 드라이브 [DYB 마켓 자동백업] 폴더에 시트 사본을 만들어요. 최근 BK_KEEP개만 남기고 오래된 건 휴지통으로.
 * 처음 한 번 [자동백업켜기] 를 실행하면 그 뒤로는 6시간마다 저절로 돌아가요. 시트 내용은 건드리지 않아요. */
var BK_FOLDER = 'DYB 마켓 자동백업', BK_KEEP = 40, BK_HOURS = 6;

function 자동백업() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var it = DriveApp.getFoldersByName(BK_FOLDER), folder = it.hasNext() ? it.next() : DriveApp.createFolder(BK_FOLDER);
  var name = ss.getName() + '_백업_' + Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyyMMdd_HHmm');
  DriveApp.getFileById(ss.getId()).makeCopy(name, folder);
  // 오래된 백업 정리 (최근 BK_KEEP개만 남김)
  var files = [], fi = folder.getFiles();
  while (fi.hasNext()) { var f = fi.next(); if (f.getName().indexOf('_백업_') >= 0) files.push(f); }
  files.sort(function(a, b){ return b.getDateCreated() - a.getDateCreated(); });
  files.slice(BK_KEEP).forEach(function(f){ try { f.setTrashed(true); } catch (x) {} });
  try { ss.toast('백업 완료: ' + name, '💾 백업', 6); } catch (x) {}
}

/** 6시간마다 자동 백업 켜기 (여러 번 눌러도 하나만 남아요) + 지금 한 번 백업 */
function 자동백업켜기() {
  ScriptApp.getProjectTriggers().forEach(function(t){ if (t.getHandlerFunction() === '자동백업') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('자동백업').timeBased().everyHours(BK_HOURS).create();
  자동백업();
  try { SpreadsheetApp.getActiveSpreadsheet().toast('이제 ' + BK_HOURS + '시간마다 [' + BK_FOLDER + '] 폴더에 자동으로 백업해요.', '💾 자동 백업 켜짐', 10); } catch (x) {}
}

/** 자동 백업 끄기 */
function 자동백업끄기() {
  ScriptApp.getProjectTriggers().forEach(function(t){ if (t.getHandlerFunction() === '자동백업') ScriptApp.deleteTrigger(t); });
}

/* ====================== 주문·당첨기록: 학생 이름 앞에 [담임 선생님] 칸 (기록은 하나도 안 지워요) ======================
 * 칸만 끼워 넣고, 이미 있는 줄은 학생 명단에서 담임 이름을 찾아 빈칸만 채워요. 여러 번 눌러도 안전해요. */
function 담임칸추가() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), lock = LockService.getScriptLock();
  lock.waitLock(30000);   // 학생 주문·뽑기와 겹치지 않게 잠깐 기다렸다가 해요
  try {
    ['orders', 'wins'].forEach(function(k){
      var sh = ss.getSheetByName(TAB_NAMES[k]); if (!sh || sh.getLastColumn() < 1) return;
      var hd = function(){ return sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(function(x){ return String(x).trim(); }); };
      var h = hd();
      if (h.indexOf('담임 선생님') < 0) {
        var nc = h.indexOf('이름') + 1; if (nc < 1) return;
        sh.insertColumnBefore(nc);
        sh.getRange(1, nc).setValue('담임 선생님');
        sh.setColumnWidth(nc, 100);
        h = hd();
      }
      var tc = h.indexOf('담임 선생님') + 1;
      sh.getRange(2, tc, Math.max(sh.getMaxRows() - 1, 1), 1).setHorizontalAlignment('center').setNumberFormat('@');
      if (k === 'orders') { var qc = h.indexOf('수량') + 1; if (qc) sh.getRange(2, qc, Math.max(sh.getMaxRows() - 1, 1), 1).setNumberFormat('#,##0"개"'); }
      // 필터(▼)가 새 칸까지 덮도록 — 제목이 있는 칸까지만 (옆에 따로 적어 둔 메모·병합 칸은 건드리지 않음)
      var hn = 0; while (hn < h.length && h[hn] !== '') hn++;
      try {
        var f = sh.getFilter();
        if (!f || f.getRange().getLastColumn() < hn) { if (f) f.remove(); sh.getRange(1, 1, sh.getMaxRows(), hn).createFilter(); }
      } catch (x) { try { ss.toast('필터(▼)는 직접 다시 켜 주세요: ' + TAB_NAMES[k] + ' 탭 A1 클릭 → 데이터 → 필터 만들기', '참고', 8); } catch (y) {} }
    });
    // 이미 있는 줄의 빈 담임 칸 채우기 (학생코드 → 이름 순서로 찾음, 다른 칸은 손대지 않음)
    var db = loadDB_(), byKey = {}, byName = {};
    db.users.forEach(function(u){ byKey[E_key(u)] = E_str(u['담임']); if (!(E_str(u['이름']) in byName)) byName[E_str(u['이름'])] = E_str(u['담임']); });
    ['orders', 'wins'].forEach(function(k){
      var sh = db._sh[k], h = db._hdr[k], tc = h.indexOf('담임 선생님') + 1, lr = sh.getLastRow();
      if (tc < 1 || lr < 2) return;
      var vals = sh.getRange(2, 1, lr - 1, h.length).getValues(), kc = h.indexOf('학생코드'), ncl = h.indexOf('이름'), changed = false;
      var col = vals.map(function(r){
        var cur = E_str(r[tc - 1]); if (cur) return [cur];
        var t = (kc >= 0 && byKey[E_str(r[kc])]) || (ncl >= 0 && byName[E_str(r[ncl])]) || '';
        if (t) changed = true; return [t];
      });
      if (changed) sh.getRange(2, tc, col.length, 1).setValues(col);
    });
    SpreadsheetApp.flush();
    try { ss.toast('주문·당첨기록에 [담임 선생님] 칸을 넣었어요. 제목의 ▼ 를 눌러 선생님 이름으로 골라 보세요.', '👩‍🏫 완료', 10); } catch (x) {}
  } finally { lock.releaseLock(); }
}
