import fs from 'node:fs'
import sharp from 'sharp'
import {dados as d} from '../config.js'
const save=fs.writeFileSync
for(const name of ['cormorant-garamond','plus-jakarta-sans','manrope','lora']){
 let dir='node_modules/@fontsource/'+name+'/'
 fs.copyFileSync(dir+'files/'+name+'-latin-400-normal.woff2','assets/fonts/'+name+'.woff2')
 fs.copyFileSync(dir+'LICENSE','documentacao/'+name+'.txt')
}
fs.copyFileSync('node_modules/lucide-static/LICENSE','documentacao/lucide.txt')
save('assets/js/icons.js','export default '+JSON.stringify(Object.fromEntries(['arrow-up-right','arrow-right','arrow-down','arrow-up','menu','x','map-pin','plus','message-circle'].map(k=>[k,fs.readFileSync('node_modules/lucide-static/icons/'+k+'.svg','utf8')]))))

fs.copyFileSync('node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2','assets/fonts/italic.woff2')
const mark='<path fill-rule="evenodd" d="M2 91Q10 91 13 82L42 9H45L75 84Q77 90 85 91V93H53V91Q68 91 63 81L56 63H24L17 82Q14 91 26 91V93H2ZM25 60H55L40 22Z"/><path d="M45 16H97L98 36H96Q94 19 80 19H65V49H76Q85 49 85 38H87V64H85Q85 52 76 52H65V72L57 53V23Q57 18 45 18Z"/><path d="M15 72Q43 43 74 62" fill="none" stroke="currentColor" stroke-width="1.7"/>'
for(const name of ['logo-principal','logo-horizontal','logo-marrom','logo-branco','logo-champagne','monograma','favicon']){
 const square=name==='monograma'||name==='favicon',stack=name==='logo-principal',color=name==='logo-branco'?'white':name==='favicon'||name==='logo-champagne'?'#C9AA82':'#3E2B24'
 save('branding/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${square?'100 100':stack?'540 250':'580 100'}" fill="${color}" color="${color}"><title>${d.nome}</title>${name==='favicon'?'<rect width="100" height="100" fill="#3E2B24"/>':''}<g transform="translate(${stack?'220 18':'0 0'})">${mark}</g>${square?'':`<g transform="translate(${stack?'270 130':'350 0'})" text-anchor="middle"><text font-family="Georgia,serif" y="49" font-size="36" letter-spacing="3">${d.profissional.toUpperCase()}</text><text y="82" font-family="Arial,sans-serif" font-size="16" letter-spacing="9">ADVOCACIA</text></g>`}</svg>`)
}
for(const [i,id] of [6585752,6585770,4050291,7534804,4467735].entries()){
 let img=sharp('scripts/originais/hd'+id+'.jpg')
 if(!i)img.resize(1100,1375,{position:'center'})
 else img.resize(i===1?1900:900)
 await img.modulate({saturation:.74}).webp({quality:89}).toFile('assets/images/'+i+'.webp')
}
await sharp((await import('node:crypto')).randomBytes(128*128),{raw:{width:128,height:128,channels:1}}).png().toFile('assets/images/papel.png')
