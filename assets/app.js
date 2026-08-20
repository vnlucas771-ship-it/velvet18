const data=[
{name:'Noite de Verão',creator:'Luna Vale',desc:'Ensaio editorial premium',c1:'#7b3f69',c2:'#d38ba9'},
{name:'Bastidores',creator:'Maya Reis',desc:'Diário exclusivo para membros',c1:'#3d507e',c2:'#9b77ca'},
{name:'Estúdio 09',creator:'Nina Costa',desc:'Making of e fotografia',c1:'#75552f',c2:'#d19b6b'},
{name:'After Hours',creator:'Clara Luz',desc:'Coleção especial',c1:'#4c386c',c2:'#a969a0'},
{name:'Retratos',creator:'Bia Martins',desc:'Série fotográfica',c1:'#435b55',c2:'#8ab49c'},
{name:'Diário Criativo',creator:'Júlia Nova',desc:'Conteúdo dos bastidores',c1:'#713f3f',c2:'#c78484'},
{name:'Coleção Privada',creator:'Eva Ramos',desc:'Edição limitada',c1:'#3d4b72',c2:'#7399ce'},
{name:'Sessão de Arte',creator:'Sara Lima',desc:'Projeto visual exclusivo',c1:'#684c38',c2:'#bda070'}];
function card(x){return `<article class="content-card"><div class="thumb" style="--c1:${x.c1};--c2:${x.c2}"></div><div class="card-body"><h3>${x.name}</h3><p>${x.creator} · ${x.desc}</p></div></article>`}
function renderCards(id,arr=data){const el=document.getElementById(id);if(el)el.innerHTML=arr.map(card).join('')}
function enterSite(){localStorage.setItem('ageVerified','1');document.getElementById('ageGate').remove()}
function leaveSite(){location.href='https://www.google.com'}
document.addEventListener('DOMContentLoaded',()=>{if(localStorage.getItem('ageVerified')==='1'){document.getElementById('ageGate')?.remove()}renderCards('featuredGrid');renderCards('exploreGrid')});
function filterCards(){const q=(document.getElementById('search')?.value||'').toLowerCase();renderCards('exploreGrid',data.filter(x=>(x.name+x.creator+x.desc).toLowerCase().includes(q)))}
