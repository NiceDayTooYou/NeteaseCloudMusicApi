// Workers 版网易云 API：核心接口代理 music.163.com 公开接口
const routes={
'/banner':u=>`https://music.163.com/api/v2/banner/get?clientType=${u.searchParams.get('type')||'pc'}`,
'/personalized':u=>`https://music.163.com/api/personalized/playlist?limit=${u.searchParams.get('limit')||30}`,
'/personalized/newsong':u=>`https://music.163.com/api/personalized/newsong?limit=${u.searchParams.get('limit')||10}`,
'/playlist/detail':u=>`https://music.163.com/api/v6/playlist/detail?id=${u.searchParams.get('id')}`,
'/song/detail':u=>`https://music.163.com/api/v3/song/detail?c=[{"id":${(u.searchParams.get('ids')||'').split(',')[0]}}]`,
'/song/url':u=>`https://music.163.com/api/song/enhance/player/url?id=${u.searchParams.get('id')}&ids=[${u.searchParams.get('id')}]&br=${u.searchParams.get('br')||320000}`,
'/lyric':u=>`https://music.163.com/api/song/lyric?id=${u.searchParams.get('id')}&lv=1&kv=1&tv=-1`,
'/search':u=>`https://music.163.com/api/search/get/web?csrf_token=&hlpretag=&hlposttag=&s=${encodeURIComponent(u.searchParams.get('keywords')||'')}&type=${u.searchParams.get('type')||1}&offset=${u.searchParams.get('offset')||0}&total=true&limit=${u.searchParams.get('limit')||30}`,
'/cloudsearch':u=>`https://music.163.com/api/cloudsearch/pc?s=${encodeURIComponent(u.searchParams.get('keywords')||'')}&type=${u.searchParams.get('type')||1}&offset=${u.searchParams.get('offset')||0}&total=true&limit=${u.searchParams.get('limit')||30}`,
'/artist/detail':u=>`https://music.163.com/api/v1/artist/${u.searchParams.get('id')}`,
'/album':u=>`https://music.163.com/api/v1/album/${u.searchParams.get('id')}`,
'/toplist':()=>`https://music.163.com/api/toplist`,
'/top/playlist':u=>`https://music.163.com/api/playlist/list?cat=${encodeURIComponent(u.searchParams.get('cat')||'全部')}&order=${u.searchParams.get('order')||'hot'}&offset=${u.searchParams.get('offset')||0}&total=true&limit=${u.searchParams.get('limit')||50}`,
'/recommend/resource':()=>`https://music.163.com/api/v1/discovery/recommend/resource`,
'/login/status':()=>`https://music.163.com/api/w/nuser/account/get`,
};
export default{async fetch(req){const u=new URL(req.url);const cors={'Access-Control-Allow-Origin':req.headers.get('Origin')||'*','Access-Control-Allow-Credentials':'true','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Content-Type':'application/json'};if(req.method==='OPTIONS')return new Response(null,{headers:cors});const fn=routes[u.pathname];if(!fn)return new Response(JSON.stringify({code:404,msg:'not implemented: '+u.pathname}),{status:404,headers:cors});try{const r=await fetch(fn(u),{headers:{'User-Agent':'Mozilla/5.0','Referer':'https://music.163.com','Cookie':req.headers.get('cookie')||''}});const t=await r.text();return new Response(t,{status:r.status,headers:cors});}catch(e){return new Response(JSON.stringify({code:500,msg:String(e)}),{status:500,headers:cors});}}};
