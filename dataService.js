(function(){
const KEY='souq-social-v8';
const xmlEsc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

function cardArt(platform, handle, followers, engagement, niche, c1, c2, c3){
  const isIG = platform === 'Instagram';
  const fText = new Intl.NumberFormat('en-US', {notation:'compact', maximumFractionDigits:1}).format(followers);
  const safeHandle = xmlEsc(handle);
  const safeNiche = xmlEsc(niche);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="800" height="420">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#070910"/>
        <stop offset="55%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="#05070d"/>
      </linearGradient>
      <radialGradient id="g1" cx="25%" cy="25%" r="58%">
        <stop offset="0%" stop-color="${c2}" stop-opacity="0.52"/>
        <stop offset="100%" stop-color="${c2}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="g2" cx="80%" cy="75%" r="55%">
        <stop offset="0%" stop-color="${c3}" stop-opacity="0.42"/>
        <stop offset="100%" stop-color="${c3}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fde68a"/>
        <stop offset="100%" stop-color="#f59e0b"/>
      </linearGradient>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="800" height="420" fill="url(#bg)"/>
    <rect width="800" height="420" fill="url(#grid)"/>
    <rect width="800" height="420" fill="url(#g1)"/>
    <rect width="800" height="420" fill="url(#g2)"/>
    <path d="M-40 310 C 160 200, 360 360, 560 220 C 690 130, 770 180, 860 110" fill="none" stroke="rgba(251,191,36,0.28)" stroke-width="2"/>
    <path d="M-40 345 C 180 245, 380 390, 590 255 C 710 175, 785 215, 860 155" fill="none" stroke="${c3}" stroke-opacity="0.25" stroke-width="1.5"/>

    <!-- Centered Safe Glass Badge (never clipped) -->
    <rect x="200" y="102" width="400" height="216" rx="26" fill="rgba(8,11,19,0.72)" stroke="rgba(251,191,36,0.32)" stroke-width="1.5"/>
    <circle cx="400" cy="166" r="32" fill="rgba(251,191,36,0.1)" stroke="url(#gold)" stroke-width="2.5"/>
    <text x="400" y="175" text-anchor="middle" font-family="Segoe UI, Tahoma, sans-serif" font-size="22" font-weight="900" fill="#fef3c7">${isIG?'IG':'TT'}</text>
    <text x="400" y="228" text-anchor="middle" font-family="Segoe UI, Tahoma, sans-serif" font-size="22" font-weight="800" fill="#ffffff">${safeHandle}</text>
    <text x="400" y="256" text-anchor="middle" font-family="Segoe UI, Tahoma, sans-serif" font-size="14" font-weight="600" fill="#cbd5e1">${safeNiche}</text>
    <rect x="275" y="272" width="250" height="28" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)"/>
    <text x="400" y="291" text-anchor="middle" font-family="Segoe UI, Tahoma, sans-serif" font-size="13" font-weight="700" fill="#fbbf24">${fText} Followers · ${engagement}% Eng</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function receiptArt(method, amount, refNo){
  const amt = new Intl.NumberFormat('ar-IQ').format(amount) + ' د.ع';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 380" width="600" height="380">
    <rect width="600" height="380" rx="20" fill="#070910"/>
    <rect x="24" y="24" width="552" height="332" rx="16" fill="#0f1422" stroke="#f59e0b" stroke-opacity="0.4" stroke-width="1.5"/>
    <circle cx="300" cy="84" r="28" fill="#10392f" stroke="#36e6a3" stroke-width="2"/>
    <path d="M288 84 l8 8 l16 -16" fill="none" stroke="#36e6a3" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="300" y="138" text-anchor="middle" font-family="Segoe UI, Tahoma, sans-serif" font-size="20" font-weight="800" fill="#f8fafc">إيصال تحويل مؤكد — ${xmlEsc(method)}</text>
    <text x="300" y="182" text-anchor="middle" font-family="Segoe UI, Tahoma, sans-serif" font-size="30" font-weight="900" fill="#fbbf24">${xmlEsc(amt)}</text>
    <line x1="70" y1="215" x2="530" y2="215" stroke="#262f45" stroke-dasharray="6 6"/>
    <text x="90" y="256" font-family="Segoe UI, Tahoma, sans-serif" font-size="15" fill="#cbd5e1">رقم العملية: ${xmlEsc(refNo)}</text>
    <text x="90" y="288" font-family="Segoe UI, Tahoma, sans-serif" font-size="15" fill="#cbd5e1">الحالة: تم التحويل بنجاح</text>
    <text x="90" y="320" font-family="Segoe UI, Tahoma, sans-serif" font-size="14" fill="#6ee7b7">احمد حسين | نظام التحقق اليدوي التجريبي</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

const initial={
  listings:[
    {id:'acc-0',platform:'Instagram',type:'direct',title:'تقنية ومراجعات | 53 ألف متابع حقيقي',description:'حساب تقني متكامل بمراجعات أجهزة ومنشورات ريلز جاهزة، تفاعل عراقي وخليجي عالي مع الإيميل الأساسي.',handle:'@tech.baghdad',followers:53400,engagement:8.9,price:195000,image:'./assets/tech.jpg',verified:true,email:true,credentials:{username:'tech.baghdad',password:'TechIQ!2026',email:'tech.baghdad@example.com'}},
    {id:'acc-1',platform:'Instagram',type:'direct',title:'متجر أناقة | اسم مستخدم مميز',description:'حساب أزياء نسائي بتفاعل عضوي ومنشورات مرتبة، مناسب للمتاجر والعلامات الناشئة.',handle:'@style.baghdad',followers:42800,engagement:6.8,price:128000,image:'./assets/fashion.jpg',verified:true,email:true,credentials:{username:'style.baghdad',password:'Insta!2026Demo',email:'style.owner@example.com'}},
    {id:'acc-2',platform:'TikTok',type:'auction',title:'صانع محتوى عراقي | وصول قوي',description:'جمهور محلي حقيقي ومقاطع حققت انتشاراً واسعاً، مزاد مباشر حتى نهاية الأسبوع.',handle:'@iraq.vibes',followers:126000,engagement:9.2,price:85000,bid:142000,minIncrement:5000,endsAt:Date.now()+1000*60*60*28,image:'./assets/creator.jpg',verified:true,email:true,credentials:{username:'iraq.vibes',password:'TikTok!2026Demo',email:'creator@example.com'}},
    {id:'acc-3',platform:'Instagram',type:'auction',title:'تصوير وسفر | أرشيف صور احترافي',description:'صفحة متخصصة بالسفر والتصوير؛ التفاعل مستقر مع مجتمع مهتم بالسياحة.',handle:'@discover.iraq',followers:73500,engagement:7.4,price:110000,bid:185000,minIncrement:10000,endsAt:Date.now()+1000*60*60*5+1000*60*42,image:'./assets/travel.jpg',verified:true,email:false,credentials:{username:'discover.iraq',password:'Travel!2026Demo',email:'travel@example.com'}},
    {id:'acc-4',platform:'TikTok',type:'direct',title:'وصفات عراقية سريعة | جاهز للربح',description:'جمهور عائلي وتفاعل ممتاز على الفيديوهات القصيرة والوصفات اليومية.',handle:'@taste.of.iraq',followers:218000,engagement:11.5,price:395000,image:'./assets/food.jpg',verified:true,email:true,credentials:{username:'taste.of.iraq',password:'Food!2026Demo',email:'chef@example.com'}},
    {id:'acc-5',platform:'Instagram',type:'direct',title:'لياقة وحياة صحية | اسم نادر',description:'مجتمع رياضي متفاعل، مناسب لمدربي اللياقة ومشاريع التغذية.',handle:'@fit.with.ali',followers:31200,engagement:8.1,price:97000,image:'./assets/fitness.jpg',verified:false,email:true,credentials:{username:'fit.with.ali',password:'Fit!2026Demo',email:'fitness@example.com'}},
    {id:'acc-6',platform:'TikTok',type:'auction',title:'كوميديا ومواقف عراقية',description:'قاعدة جماهيرية نشطة ومقاطع قصيرة بمعدل مشاهدة مرتفع.',handle:'@laugh.iraq',followers:89000,engagement:10.4,price:70000,bid:99000,minIncrement:3000,endsAt:Date.now()+1000*60*60*53,image:'./assets/comedy.jpg',verified:true,email:true,credentials:{username:'laugh.iraq',password:'Smile!2026Demo',email:'fun@example.com'}},
    {id:'acc-7',platform:'TikTok',type:'direct',title:'ألعاب وبثوث مباشرة | 164 ألف متابع',description:'حساب قيمنق نشط مع متابعين مهتمين بـ PUBG وValorant وجاهز لفتح البث المباشر.',handle:'@iraq.gaming',followers:164000,engagement:9.8,price:245000,image:'./assets/gaming.jpg',verified:true,email:true,credentials:{username:'iraq.gaming',password:'GameIQ!2026',email:'gaming@example.com'}}
  ],
  methods:[{id:'pay-1',name:'زين كاش',number:'0780 123 4567',instructions:'حوّل المبلغ المطلوب ثم أرفق صورة الإيصال ورقم التحويل إن توفر.',active:true,image:''},{id:'pay-2',name:'Asia حوالة',number:'0770 555 1288',instructions:'التحويل إلى الرقم أعلاه. يرجى كتابة اسم المستخدم في الملاحظات.',active:true,image:''},{id:'pay-3',name:'USDT · TRC20',number:'TX9f...7k2P',instructions:'أرسل USDT عبر شبكة TRC20 فقط. تأكد من الشبكة قبل التحويل.',active:false,image:''}],
  services:[
    {id:'svc-1',platform:'Instagram',name:'زيادة متابعين انستقرام (فولو حقيقي + ضمان)',unit:'لكل 1,000',price:6500},
    {id:'svc-2',platform:'Instagram',name:'زيادة لايكات منشورات انستقرام',unit:'لكل 1,000',price:2200},
    {id:'svc-3',platform:'Instagram',name:'زيادة مشاهدات ريلز وفيديو انستقرام',unit:'لكل 1,000',price:1300},
    {id:'svc-7',platform:'Instagram',name:'زيادة مشاهدات ستوري انستقرام',unit:'لكل 1,000',price:1800},
    {id:'svc-8',platform:'Instagram',name:'تعليقات وتفاعل عربي مخصص',unit:'لكل 1,000',price:9000},
    {id:'svc-4',platform:'TikTok',name:'زيادة متابعين تيك توك (فولو ثابت)',unit:'لكل 1,000',price:8500},
    {id:'svc-5',platform:'TikTok',name:'زيادة مشاهدات فيديو تيك توك (فوري)',unit:'لكل 1,000',price:1100},
    {id:'svc-6',platform:'TikTok',name:'زيادة لايكات تيك توك',unit:'لكل 1,000',price:1900},
    {id:'svc-9',platform:'TikTok',name:'مشاركات وحفظ إكسبلور تيك توك',unit:'لكل 1,000',price:2500},
    {id:'svc-10',platform:'TikTok',name:'مشاهدات بث مباشر تيك توك',unit:'لكل 1,000',price:7500}
  ],
  orders:[
    {id:'ord-demo',type:'wallet',status:'pending',buyer:'demo_user',contact:'0770 000 0000',amount:50000,method:'زين كاش',createdAt:Date.now()-3600000,receipt:receiptArt('زين كاش',50000,'ZC-894120'),note:'طلب شحن تجريبي مع إيصال جاهز للمعاينة'},
    {id:'ord-demo-2',type:'service',status:'approved',buyer:'demo_user',contact:'@tech.baghdad',amount:13000,method:'المحفظة',createdAt:Date.now()-7200000,receipt:'',note:'طلب خدمة متابعين (2,000 متابع)'}
  ],
  wallets:{demo_user:75000},
  purchases:[{id:'buy-demo',listingId:'acc-1',status:'approved',createdAt:Date.now()-86400000}],
  bids:[{listingId:'acc-2',amount:142000,user:'demo_user'}]
};
const read=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));return d?{...initial,...d}:initial}catch{return initial}};
let state=read();const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
const api={getState:()=>state,subscribe(fn){const h=()=>fn(state);window.addEventListener('souq-update',h);return()=>window.removeEventListener('souq-update',h)},commit(){save();window.dispatchEvent(new Event('souq-update'))},createOrder(order){const item={...order,id:`ord-${Date.now()}`,status:'pending',buyer:'demo_user',createdAt:Date.now()};state.orders.unshift(item);this.commit();return item},createWalletServiceOrder(order){const balance=state.wallets.demo_user||0;if(balance<order.amount)throw Error('رصيد محفظتك ما يكفي.');state.wallets.demo_user=balance-order.amount;return this.createOrder({...order,method:'المحفظة'})},placeBid(id,amount){const x=state.listings.find(i=>i.id===id);if(!x)return;if((state.wallets.demo_user||0)<amount)throw Error('رصيد محفظتك ما يكفي. اشحن المحفظة أولاً.');state.wallets.demo_user-=amount;x.bid=amount;state.bids.push({listingId:id,amount,user:'demo_user'});this.commit()},buyWithWallet(id){const x=state.listings.find(i=>i.id===id);if(!x)return;if((state.wallets.demo_user||0)<x.price)throw Error('رصيد محفظتك ما يكفي.');state.wallets.demo_user-=x.price;state.purchases.unshift({id:`buy-${Date.now()}`,listingId:id,status:'approved',createdAt:Date.now()});this.commit()},saveListing(item){const next=item.type==='auction'?{...item,bid:item.bid||item.price,endsAt:item.endsAt||Date.now()+86400000}:item;const i=state.listings.findIndex(x=>x.id===item.id);if(i>=0)state.listings[i]=next;else state.listings.unshift({...next,id:`acc-${Date.now()}`});this.commit()},deleteListing(id){state.listings=state.listings.filter(x=>x.id!==id);this.commit()},saveMethod(item){const i=state.methods.findIndex(x=>x.id===item.id);if(i>=0)state.methods[i]=item;else state.methods.unshift({...item,id:`pay-${Date.now()}`});this.commit()},deleteMethod(id){state.methods=state.methods.filter(x=>x.id!==id);this.commit()},saveService(item){const i=state.services.findIndex(x=>x.id===item.id);if(i>=0)state.services[i]=item;else state.services.unshift({...item,id:`svc-${Date.now()}`});this.commit()},deleteService(id){state.services=state.services.filter(x=>x.id!==id);this.commit()},approveOrder(id){const o=state.orders.find(x=>x.id===id);if(!o)return;o.status='approved';if(o.type==='wallet')state.wallets[o.buyer]=(state.wallets[o.buyer]||0)+o.amount;if(o.type==='purchase')state.purchases.unshift({id:`buy-${Date.now()}`,listingId:o.listingId,status:'approved',createdAt:Date.now()});this.commit()},rejectOrder(id,reason){const o=state.orders.find(x=>x.id===id);if(o){o.status='rejected';o.reason=reason||'الإيصال غير واضح';this.commit()}},reset(){state=structuredClone(initial);this.commit()}};
window.SouqData=api;

})();
