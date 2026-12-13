export type Product = {id:string; name:string; brand:string; category:string; price:number; oldPrice?:number; image:string; description:string; featured?:boolean};
export const media = {hero:'/images/hero/aquarium-poster.png', ocean:'/images/hero/ocean.png', heroVideoEnabled:false, videoWebm:'/media/hero/hero-aquarium.webm', videoMp4:'/media/hero/hero-aquarium.mp4'};
// Catálogo ilustrativo: nomes, marcas e preços não representam a oferta real da loja.
export const products:Product[] = [
{id:'filtro-canister-aqua',name:'Filtro Canister Aqua Flow 1200',brand:'Aqua Design',category:'Filtragem',price:489.90,oldPrice:569.90,image:'filter',description:'Filtragem para manter a água do seu aquário em movimento.',featured:true},
{id:'luminaria-led-nature',name:'Luminária LED Nature Slim',brand:'Ocean Light',category:'Iluminação',price:329.90,image:'light',description:'Iluminação para valorizar as cores do seu universo aquático.',featured:true},
{id:'alimento-tropical',name:'Alimento Tropical Flakes 100g',brand:'Tropical Life',category:'Alimentação',price:49.90,oldPrice:59.90,image:'food',description:'Alimento demonstrativo para peixes ornamentais.',featured:true},
{id:'condicionador-agua',name:'Condicionador de Água 250ml',brand:'Aqua Care',category:'Tratamentos',price:39.90,image:'bottle',description:'Um cuidado a mais para a rotina do seu aquário.',featured:true},
{id:'aquario-crystal',name:'Aquário Crystal 60 litros',brand:'Aqua Design',category:'Aquários',price:599.90,image:'tank',description:'Uma nova perspectiva para começar seu aquário.'},
{id:'bomba-circulacao',name:'Bomba de Circulação Ocean',brand:'Ocean Light',category:'Equipamentos',price:219.90,image:'pump',description:'Movimento para o seu universo aquático.'},
{id:'substrato-natural',name:'Substrato Natural Plantado',brand:'Tropical Life',category:'Plantas',price:89.90,image:'food',description:'Base demonstrativa para composições plantadas.'},
{id:'termostato-aqua',name:'Termostato Aqua Control',brand:'Aqua Care',category:'Equipamentos',price:119.90,image:'light',description:'Equipamento demonstrativo para seu aquário.'}
];
export const categories=[{name:'Água doce',slug:'agua-doce',number:'01',image:media.hero},{name:'Água salgada',slug:'agua-salgada',number:'02',image:media.ocean},{name:'Aquários',slug:'aquarios',number:'03',image:media.hero},{name:'Filtragem',slug:'filtragem',number:'04',image:media.ocean},{name:'Iluminação',slug:'iluminacao',number:'05',image:media.hero},{name:'Plantas',slug:'plantas',number:'06',image:media.hero},{name:'Alimentação',slug:'alimentacao',number:'07',image:media.ocean},{name:'Tratamentos',slug:'tratamentos',number:'08',image:media.hero}];
export const money=(n:number)=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
