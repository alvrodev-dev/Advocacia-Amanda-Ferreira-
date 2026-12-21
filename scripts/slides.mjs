import Pptx from 'pptxgenjs'
import sharp from 'sharp'
import {dados as d} from '../config.js'
const coffee='3E2B24',paper='FAF8F4',gold='C9AA82',sand='E8DCCB'
const media={}
for(let file of ['01-home-desktop','02-home-mobile','03-institucional','04-areas-atuacao','05-atendimento','06-publicacoes','07-contato','mobile-atuacao','mobile-contato']){
 const {data,info}=await sharp('screenshots/'+file+'.png').jpeg({quality:94}).toBuffer({resolveWithObject:true})
 media[file.split('-')[0]==='mobile'?file:file.slice(0,2)]=['data:image/jpeg;base64,'+data.toString('base64'),info.height/info.width]
}
for(let name of ['logo-marrom','logo-champagne','monograma']){
 const {data,info}=await sharp('branding/'+name+'.svg',{density:400}).png().toBuffer({resolveWithObject:true})
 media[name]=['data:image/png;base64,'+data.toString('base64'),info.height/info.width]
}
for(const commercial of [false,true]){
const ppt=new Pptx()
ppt.layout='LAYOUT_WIDE';ppt.author=d.autor;ppt.title=d.nome
let s,color,n=0
function rect(x,y,w,h,fill,round=false){
 s.addShape(round?'roundRect':'rect',{x,y,w,h,rectRadius:.12,line:{transparency:100},fill:{color:fill}})}
function txt(text,x,y,w,h,fontSize=16,opts={}){
 s.addText(text,{x,y,w,h,fontSize,fontFace:'Arial',color,margin:0,paraSpaceAfter:0,paraSpaceBefore:0,valign:'middle',lang:'pt-BR',...opts})}
function title(t,x,y,w,h,size=36){txt(t,x,y,w,h,size,{fontFace:'Georgia'})}
function pic(key,x,y,w){const [data,r]=media[key];s.addImage({data,x,y,w,h:w*r})}
function laptop(x,y,w){
 const h=w*media['01'][1]
 rect(x-.115,y-.14,w+.23,h+.29,'302A2B',true);pic('01',x,y,w)
 rect(x-.39,y+h+.13,w+.78,.105,'B8AFA8',true)
 rect(x+w*.4,y+h+.13,w*.2,.05,'776F6A',true)}
function phone(key,x,y,w){
 rect(x-.085,y-.14,w+.17,w*media[key][1]+.28,'292526',true)
 pic(key,x,y,w);rect(x+.37*w,y-.09,.26*w,.03,'948888',true)}

function page(section,bg=paper){
 s=ppt.addSlide();s.background={color:bg};n++;color=bg===coffee?paper:coffee
 txt('AF     /     '+section.toUpperCase(),.68,.31,8,.32,10,{charSpacing:1.6})
 txt(String(n).padStart(2,'0'),11.78,.28,.86,.36,13,{fontFace:'Georgia',italic:true,align:'right'})
 rect(.68,.84,11.96,.012,gold)
 txt('AMANDA S. FERREIRA    ·    ADVOCACIA',.68,6.93,6,.26,9,{charSpacing:1.35})
 txt('ÁLVARO JOSÉ     /     PROPOSTA INSTITUCIONAL',6.54,6.93,6.1,.26,9,{align:'right',charSpacing:1.2})
}
function lines(values,x,y,w,step=.74,size=15){
 values.forEach((v,i)=>{rect(x,y+i*step,w,.008,gold);txt('0'+(i+1),x,y+i*step,.5,step,13,{fontFace:'Georgia',italic:true});txt(v,x+.61,y+i*step,w-.62,step,size)})
}
function arch(x,y,w,h,fill){
 s.addShape(ppt.ShapeType.ellipse,{x,y,w,h:w,line:{transparency:100},fill:{color:fill}})
 rect(x,y+w/2,w,h-w/2,fill)
}
page('Conceito digital')
pic('logo-marrom',.7,1.59,4.22)
title('Proposta de\npresença digital',.67,2.81,5.23,1.7,34)
txt('Desenvolvimento de site institucional personalizado.',.71,4.77,4.38,.79,16)
txt(d.autor+'   /   '+d.cargo,.71,6.04,4.93,.43,13)
arch(6.96,1.11,4.85,5.37,sand);laptop(6.18,2.31,6.32)
page('Oportunidade',sand)
title('Uma presença digital próxima de quem busca orientação.',.68,1.2,12,.99,29)
pic('03',.69,2.73,6.37)
lines(['Informações profissionais em um só lugar','Endereço e acesso ao mapa','Apresentação da advogada','Canais de atendimento à vista','Temas de atuação organizados'],7.53,2.57,5.04,.75,14)
page('Identidade visual',coffee)
arch(1.04,1.36,3.98,4.87,paper);pic('monograma',1.84,2.24,2.38);pic('logo-marrom',1.43,5.03,3.17)
title('As iniciais de Amanda',5.69,1.51,7,.91,32)
txt('O encontro entre o A e o F forma uma assinatura. A curva do monograma reaparece na moldura da fotografia de abertura.',5.73,2.65,6.45,1.31)
;['594138','A67C52',gold,sand,paper].forEach((hex,i)=>{rect(5.75+i*1.38,4.26,1.26,.52,hex);txt('#'+hex,5.75+i*1.38,4.91,1.25,.26,10)})
txt('Cormorant Garamond e Lora dão destaque aos títulos.\nPlus Jakarta Sans e Manrope orientam a leitura.',5.75,5.56,6.87,.84,15)
page('Experiência no computador')
title('Uma entrada\nacolhedora',.68,1.95,4.3,1.76,31)
txt('A página apresenta a proposta do escritório e oferece dois caminhos para começar a visita.',.7,4.07,3.67,1.6,16)
laptop(4.97,1.62,7.32)
page('Experiência no celular',sand)
;['02','mobile-atuacao','mobile-contato'].forEach((key,i)=>{let x=1.48+4.08*i;phone(key,x,1.24,2.18);txt(['Início','Direito de Família','Contato'][i],x-.54,6.24,3.25,.41,14,{align:'center',fontFace:'Georgia'})})
page('Funcionalidades')
title('O que a visitante pode consultar',.66,1.21,12,.99,33)
lines(['Apresentação profissional','Artigos e informações','Assuntos de Direito de Família','WhatsApp após autorização','Localização no Google Maps','Layout responsivo'],.69,2.61,5.29,.65,15)
pic('04',6.43,2.71,6.17)
page('Benefícios esperados',coffee)
title('Uma referência para o escritório',.68,1.19,12,.94,33)
pic('06',.71,2.51,6.53)
lines(['Identidade digital própria','Informações disponíveis 24 horas por dia','Contato fácil de localizar','Conteúdo organizado por assunto','Possibilidade de expansão futura'],7.71,2.55,4.94,.78,14)
if(commercial){
 page('Investimento')
 title('Site institucional personalizado',.67,1.11,12,.94,33)
 rect(.69,2.35,4.43,4.13,coffee)
 txt('R$ 800,00',1.02,2.7,3.86,.92,35,{fontFace:'Georgia',color:paper})
 txt('50% na contratação\n50% na entrega',1.04,3.95,3.74,.77,16,{color:paper})
 txt('Manutenção opcional\nR$ 80,00 mensais',1.04,5.21,3.64,.84,15,{color:sand})
 lines(['Desenvolvimento front-end e identidade visual conceitual','Layout responsivo','Integração com WhatsApp e Google Maps','SEO técnico inicial e publicação','Duas rodadas de alterações'],5.61,2.33,7,.56,14)
 txt('Domínio e hospedagem contratados separadamente.',5.61,5.31,7,.39,14,{bold:true})
 txt('Backend, painel administrativo, publicações dinâmicas, agendamento e sistemas personalizados mediante orçamento complementar.',5.61,5.86,7,.84,13)
}
page('Cronograma',sand)
title('Sete dias úteis',.68,1.71,5.26,1.09,39)
txt('Prazo estimado após o recebimento dos materiais necessários.',.71,3.21,4.45,1.08,18)
txt('A revisão inclui os dados profissionais, os temas apresentados e os canais de atendimento.',.71,4.98,4.26,1.25,15)
;[['Dia 1','Levantamento de informações'],['Dia 2','Personalização da identidade'],['Dias 3 e 4','Desenvolvimento do site'],['Dias 5 e 6','Revisão e testes'],['Dia 7','Aprovação e publicação autorizada']].forEach(([date,t],i)=>{let y=1.57+i*.95;rect(5.76,y,6.84,.01,gold);txt(date,5.76,y,1.65,.95,14,{fontFace:'Georgia',italic:true});txt(t,7.5,y,5.06,.95,15)})
page('Próximos passos',coffee)
pic('logo-champagne',.7,1.42,4.1)
title('Uma presença digital que reflete sua identidade profissional.',.68,2.68,7.48,2.15,30)
txt(d.autor+'   /   '+d.cargo+'\n'+d.regiao,.71,5.3,7.22,.85,15)
txt([d.telefoneAutor,d.emailAutor].filter(Boolean).join('   ·   ')||' ',.71,6.24,7.18,.42,13)
arch(8.6,1.18,3.94,5.44,sand);phone('02',9.54,1.85,2.04)
await ppt.writeFile({fileName:'apresentacao/'+(commercial?'Proposta_Comercial':'Apresentacao')+'_Amanda_Ferreira.pptx'})
}
