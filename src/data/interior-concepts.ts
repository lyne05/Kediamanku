export const interiorConcepts:Record<string,{name:string;description:string;image:string}>={
 living:{name:'Ruang keluarga',description:'Kabinet TV, panel dinding, console, dan penyimpanan untuk area berkumpul.',image:'/images/interior-3d/living.webp'},
 kitchen:{name:'Dapur & kitchen set',description:'Kabinet dapur, countertop, island, dan penyimpanan yang mengikuti alur memasak.',image:'/images/interior-3d/kitchen.webp'},
 bedroom:{name:'Kamar tidur',description:'Headboard, nakas, meja rias, dan furnitur pendukung ruang istirahat.',image:'/images/interior-3d/bedroom.webp'},
 house:{name:'Tata ruang & desain rumah',description:'Gambaran hubungan ruang, sirkulasi, bukaan, dan taman dalam satu rancangan hunian.',image:'/images/architecture-3d/house.webp'},
 renovation:{name:'Penataan ulang hunian',description:'Gambaran pembaruan tata ruang, area berkumpul, bukaan taman, dan penyimpanan terintegrasi.',image:'/images/architecture-3d/renovation.webp'},
 facade:{name:'Fasad & karakter bangunan',description:'Gambaran proporsi tampak depan, material, pelindung matahari, balkon, dan area masuk rumah.',image:'/images/architecture-3d/facade.webp'},
 wardrobe:{name:'Wardrobe & penyimpanan',description:'Area gantung, rak, laci, serta lemari custom sesuai barang dan kebutuhan Anda.',image:'/images/interior-3d/wardrobe.webp'}
};
export const conceptsForService:Record<string,string[]>={
 '/arsitektur':['house','renovation','facade'],
 '/arsitektur/jasa-arsitek-rumah':['house'],
 '/arsitektur/jasa-renovasi-rumah':['renovation'],
 '/arsitektur/jasa-desain-fasad-rumah':['facade'],
 '/interior':['living','kitchen','bedroom','wardrobe'],
 '/interior/jasa-interior-rumah':['living','kitchen','bedroom','wardrobe'],
 '/interior/jasa-interior-apartemen':['living','kitchen','bedroom','wardrobe'],
 '/interior/jasa-kitchen-set':['kitchen'],
 '/interior/jasa-wardrobe':['wardrobe'],
 '/interior/jasa-interior-kamar-tidur':['bedroom']
};
