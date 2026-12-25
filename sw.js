const nameV='ap-study-b225092406a7'
const shell="<!doctype html>\n<html lang=\"ja\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta\n      name=\"viewport\"\n      content=\"width=device-width,initial-scale=1,viewport-fit=cover\"\n    />\n    <meta name=\"theme-color\" content=\"#142952\" />\n    <meta name=\"apple-mobile-web-app-title\" content=\"AP LAB\" />\n    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\" />\n    <link rel=\"apple-touch-icon\" href=\"https://nattsunyan.github.io/ap-study-lab-web/apple-touch-icon-180-v2.png\" />\n    <link rel=\"preload\" as=\"image\" href=\"https://nattsunyan.github.io/ap-study-lab-web/apple-touch-icon-180-v2.png\" />\n    <link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"./cpu-32.png\" />\n    <link rel=\"manifest\" href=\"./ap-v2.webmanifest\" />\n    <title>AP STUDY LAB</title>\n    <script type=\"module\" crossorigin src=\"./assets/index-Du-nbLs7.js\"></script>\n    <link rel=\"stylesheet\" crossorigin href=\"./assets/index-B_78FptT.css\">\n  </head>\n  <body style=\"margin: 0\">\n    <div id=\"root\">AP STUDY LAB　読み込み中…</div>\n  </body>\n</html>\n"
const assets=["192.png","512.png","A.json","A1.webp","A10.webp","A11.webp","A12.webp","A13.webp","A14.webp","A15.webp","A16.webp","A17.webp","A18.webp","A19.webp","A2.webp","A20.webp","A21.webp","A22.webp","A23.webp","A24.webp","A25.webp","A26.webp","A27.webp","A28.webp","A29.webp","A3.webp","A30.webp","A31.webp","A32.webp","A33.webp","A34.webp","A35.webp","A36.webp","A37.webp","A38.webp","A39.webp","A4.webp","A40.webp","A41.webp","A42.webp","A43.webp","A44.webp","A45.webp","A46.webp","A47.webp","A48.webp","A49.webp","A5.webp","A50.webp","A51.webp","A52.webp","A53.webp","A54.webp","A55.webp","A56.webp","A57.webp","A58.webp","A59.webp","A6.webp","A60.webp","A61.webp","A62.webp","A63.webp","A64.webp","A65.webp","A66.webp","A67.webp","A68.webp","A69.webp","A7.webp","A70.webp","A71.webp","A72.webp","A73.webp","A74.webp","A75.webp","A76.webp","A77.webp","A78.webp","A79.webp","A8.webp","A80.webp","A9.webp","B.json","M.json","P10.webp","P12.webp","P13.webp","P14.webp","P15.webp","P16.webp","P18.webp","P19.webp","P20.webp","P21.webp","P22.webp","P24.webp","P25.webp","P26.webp","P27.webp","P28.webp","P30.webp","P31.webp","P32.webp","P33.webp","P34.webp","P36.webp","P37.webp","P38.webp","P39.webp","P4.webp","P40.webp","P42.webp","P43.webp","P44.webp","P45.webp","P46.webp","P48.webp","P49.webp","P5.webp","P50.webp","P51.webp","P52.webp","P53.webp","P54.webp","P55.webp","P56.webp","P57.webp","P58.webp","P6.webp","P60.webp","P61.webp","P62.webp","P63.webp","P64.webp","P65.webp","P66.webp","P67.webp","P7.webp","P8.webp","P9.webp","W.json","ap-v2.webmanifest","apple-touch-icon-180-v2.png","apple-touch-icon.png","cpu-180.png","cpu-192.png","cpu-32.png","cpu-512.png","history.json","manifest.webmanifest","assets/index-B_78FptT.css","assets/index-Du-nbLs7.js"]
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(nameV)
 await cache.addAll(assets.map(path=>new Request(new URL(path,self.registration.scope),{cache:"reload"})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 const names=(await caches.keys()).filter(k=>/^ap-study-[a-f0-9]{12}$/.test(k)&&k!==nameV)
 for(const name of names){
  const old=await caches.open(name), current=await caches.open(nameV)
  for(const req of await old.keys()){
   if(req.url.startsWith(self.registration.scope+"history/")&&req.url.endsWith(".bin")){
    const res=await old.match(req)
    if(res)await current.put(req,res).catch(()=>{})
   }
  }
  await caches.delete(name)
 }
})())
self.onfetch=e=>{
 const req=e.request, scope=self.registration.scope
 if(req.method!=="GET"||!req.url.startsWith(scope))return
 const path=req.url.slice(scope.length).split("?")[0]
 if(req.mode==="navigate"&&["","ap.html","index.html"].includes(path)){
  e.respondWith(new Response(shell,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}}))
  return
 }
 e.respondWith((async()=>{
  const c=await caches.open(nameV),hit=await c.match(req)
  if(hit)return hit
  const res=await fetch(req)
  if(res.ok&&path.endsWith(".bin"))await c.put(req,res.clone()).catch(()=>{})
  return res
 })())
}
