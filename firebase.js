/* Optional Firebase compat adapter. LocalStorage remains the default. */
window.FirebaseAdapter={
  USE_FIREBASE:false,
  config:{apiKey:'',authDomain:'',projectId:'',storageBucket:'',messagingSenderId:'',appId:''},
  app:null,auth:null,db:null,storage:null,
  async initialize(){
    if(!this.USE_FIREBASE)return null;
    if(!this.config.apiKey||!this.config.projectId)throw new Error('Add your Firebase config before enabling Firebase.');
    const urls=['https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.13.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore-compat.js','https://www.gstatic.com/firebasejs/10.13.2/firebase-storage-compat.js'];
    for(const src of urls){if(document.querySelector(`script[src="${src}"]`)&&window.firebase)continue;await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error('Firebase SDK could not load: '+src));document.head.appendChild(s)})}
    this.app=window.firebase.apps.length?window.firebase.app():window.firebase.initializeApp(this.config);
    this.auth=window.firebase.auth();this.db=window.firebase.firestore();this.storage=window.firebase.storage();return this;
  },
  signIn(email,password){if(!this.auth)throw new Error('Initialize Firebase first.');return this.auth.signInWithEmailAndPassword(email,password)},
  signUp(email,password){if(!this.auth)throw new Error('Initialize Firebase first.');return this.auth.createUserWithEmailAndPassword(email,password)},
  collection(name){if(!this.db)throw new Error('Initialize Firebase first.');return this.db.collection(name)},
  upload(path,file){if(!this.storage)throw new Error('Initialize Firebase first.');return this.storage.ref(path).put(file).then(x=>x.ref.getDownloadURL())}
};
if(window.FirebaseAdapter.USE_FIREBASE)window.FirebaseAdapter.initialize().catch(error=>console.error('Firebase initialization failed:',error));
