const $ = (id) => document.getElementById(id);
const LANGS = {en:"English",te:"తెలుగు",hi:"हिन्दी",ta:"தமிழ்",kn:"ಕನ್ನಡ",ml:"മലയാളം",mr:"मराठी",bn:"বাংলা",pa:"ਪੰਜਾਬੀ",gu:"ગુજરાતી",or:"ଓଡ଼ିଆ",ur:"اردو"};
const translations = {
 en:{overview:"Overview",prediction:"Price prediction",assistant:"AI assistant",settings:"API settings",logout:"Log out",workspace:"FARMER WORKSPACE",welcomeBack:"WELCOME BACK",quickOverview:"Quick overview",weather:"Weather conditions",priceSnapshot:"Crop price snapshot",predictionTitle:"Crop price prediction",assistantTitle:"Ask the AI assistant"},
 te:{overview:"సారాంశం",prediction:"పంట ధర అంచనా",assistant:"AI సహాయకుడు",settings:"API సెట్టింగులు",logout:"లాగ్ అవుట్",workspace:"రైతు కార్యస్థలం",welcomeBack:"తిరిగి స్వాగతం",quickOverview:"త్వరిత సమాచారం",weather:"వాతావరణ పరిస్థితులు",priceSnapshot:"పంట ధర వివరాలు",predictionTitle:"పంట ధర అంచనా",assistantTitle:"AI సహాయకుడిని అడగండి"},
 hi:{overview:"अवलोकन",prediction:"फसल मूल्य अनुमान",assistant:"AI सहायक",settings:"API सेटिंग्स",logout:"लॉग आउट",workspace:"किसान कार्यक्षेत्र",welcomeBack:"वापस स्वागत है",quickOverview:"त्वरित जानकारी",weather:"मौसम की स्थिति",priceSnapshot:"फसल मूल्य",predictionTitle:"फसल मूल्य अनुमान",assistantTitle:"AI सहायक से पूछें"},
 ta:{overview:"கண்ணோட்டம்",prediction:"பயிர் விலை கணிப்பு",assistant:"AI உதவியாளர்",settings:"API அமைப்புகள்",logout:"வெளியேறு",workspace:"விவசாயி பணித்தளம்",welcomeBack:"மீண்டும் வரவேற்கிறோம்",quickOverview:"விரைவு கண்ணோட்டம்",weather:"வானிலை நிலை",priceSnapshot:"பயிர் விலை",predictionTitle:"பயிர் விலை கணிப்பு",assistantTitle:"AI உதவியாளரிடம் கேளுங்கள்"},
 kn:{overview:"ಅವಲೋಕನ",prediction:"ಬೆಳೆ ಬೆಲೆ ಮುನ್ಸೂಚನೆ",assistant:"AI ಸಹಾಯಕ",settings:"API ಸೆಟ್ಟಿಂಗ್‌ಗಳು",logout:"ಲಾಗ್ ಔಟ್",workspace:"ರೈತರ ಕಾರ್ಯಕ್ಷೇತ್ರ",welcomeBack:"ಮತ್ತೆ ಸ್ವಾಗತ",quickOverview:"ತ್ವರಿತ ಮಾಹಿತಿ",weather:"ಹವಾಮಾನ",priceSnapshot:"ಬೆಳೆ ಬೆಲೆ",predictionTitle:"ಬೆಳೆ ಬೆಲೆ ಮುನ್ಸೂಚನೆ",assistantTitle:"AI ಸಹಾಯಕರನ್ನು ಕೇಳಿ"},
 ml:{overview:"അവലോകനം",prediction:"വിള വില പ്രവചനം",assistant:"AI സഹായി",settings:"API ക്രമീകരണങ്ങൾ",logout:"പുറത്തുകടക്കുക",workspace:"കർഷക പ്രവർത്തനമേഖല",welcomeBack:"വീണ്ടും സ്വാഗതം",quickOverview:"ദ്രുത അവലോകനം",weather:"കാലാവസ്ഥ",priceSnapshot:"വിള വില",predictionTitle:"വിള വില പ്രവചനം",assistantTitle:"AI സഹായിയോട് ചോദിക്കുക"},
 mr:{overview:"आढावा",prediction:"पीक किंमत अंदाज",assistant:"AI सहाय्यक",settings:"API सेटिंग्ज",logout:"बाहेर पडा",workspace:"शेतकरी कार्यक्षेत्र",welcomeBack:"पुन्हा स्वागत",quickOverview:"झटपट आढावा",weather:"हवामान",priceSnapshot:"पीक किंमत",predictionTitle:"पीक किंमत अंदाज",assistantTitle:"AI सहाय्यकाला विचारा"},
 bn:{overview:"সংক্ষিপ্ত বিবরণ",prediction:"ফসলের দামের পূর্বাভাস",assistant:"AI সহকারী",settings:"API সেটিংস",logout:"লগ আউট",workspace:"কৃষক কর্মক্ষেত্র",welcomeBack:"স্বাগতম",quickOverview:"দ্রুত বিবরণ",weather:"আবহাওয়া",priceSnapshot:"ফসলের দাম",predictionTitle:"ফসলের দামের পূর্বাভাস",assistantTitle:"AI সহকারীকে জিজ্ঞাসা করুন"},
 pa:{overview:"ਸੰਖੇਪ",prediction:"ਫਸਲ ਕੀਮਤ ਅਨੁਮਾਨ",assistant:"AI ਸਹਾਇਕ",settings:"API ਸੈਟਿੰਗਾਂ",logout:"ਲੌਗ ਆਊਟ",workspace:"ਕਿਸਾਨ ਕਾਰਜਖੇਤਰ",welcomeBack:"ਜੀ ਆਇਆਂ ਨੂੰ",quickOverview:"ਤੁਰੰਤ ਜਾਣਕਾਰੀ",weather:"ਮੌਸਮ",priceSnapshot:"ਫਸਲ ਦੀ ਕੀਮਤ",predictionTitle:"ਫਸਲ ਕੀਮਤ ਅਨੁਮਾਨ",assistantTitle:"AI ਸਹਾਇਕ ਨੂੰ ਪੁੱਛੋ"},
 gu:{overview:"ઝાંખી",prediction:"પાક ભાવ અનુમાન",assistant:"AI સહાયક",settings:"API સેટિંગ્સ",logout:"લૉગ આઉટ",workspace:"ખેડૂત કાર્યસ્થળ",welcomeBack:"ફરી સ્વાગત છે",quickOverview:"ઝડપી ઝાંખી",weather:"હવામાન",priceSnapshot:"પાકના ભાવ",predictionTitle:"પાક ભાવ અનુમાન",assistantTitle:"AI સહાયકને પૂછો"},
 or:{overview:"ସମୀକ୍ଷା",prediction:"ଫସଲ ମୂଲ୍ୟ ଅନୁମାନ",assistant:"AI ସହାୟକ",settings:"API ସେଟିଂ",logout:"ଲଗ୍ ଆଉଟ୍",workspace:"ଚାଷୀ କାର୍ଯ୍ୟକ୍ଷେତ୍ର",welcomeBack:"ପୁଣି ସ୍ୱାଗତ",quickOverview:"ତୁରନ୍ତ ସମୀକ୍ଷା",weather:"ପାଣିପାଗ",priceSnapshot:"ଫସଲ ମୂଲ୍ୟ",predictionTitle:"ଫସଲ ମୂଲ୍ୟ ଅନୁମାନ",assistantTitle:"AI ସହାୟକଙ୍କୁ ପଚାରନ୍ତୁ"},
 ur:{overview:"جائزہ",prediction:"فصل کی قیمت کی پیش گوئی",assistant:"AI معاون",settings:"API ترتیبات",logout:"لاگ آؤٹ",workspace:"کسان کا مرکز",welcomeBack:"خوش آمدید",quickOverview:"فوری جائزہ",weather:"موسم کی صورتحال",priceSnapshot:"فصل کی قیمت",predictionTitle:"فصل کی قیمت کی پیش گوئی",assistantTitle:"AI معاون سے پوچھیں"}
};
let farmer = null;
let authMode = "register";
let toastTimer;

const STATE_LANGUAGE = {
  "telangana":"te","andhra pradesh":"te","tamil nadu":"ta","karnataka":"kn",
  "kerala":"ml","maharashtra":"mr","goa":"kok","west bengal":"bn",
  "odisha":"or","punjab":"pa","gujarat":"gu","assam":"as"
};
const COUNTRY_LANGUAGE = {"IN":"hi","BD":"bn","NP":"hi","LK":"ta"};
function suggestedLanguage(address, countryCode) {
  const state = String(address.state || address.region || "").toLowerCase();
  if (STATE_LANGUAGE[state] && LANGS[STATE_LANGUAGE[state]]) return STATE_LANGUAGE[state];
  const browser = (navigator.language || "en").split("-")[0].toLowerCase();
  if (LANGS[browser]) return browser;
  const country = COUNTRY_LANGUAGE[String(countryCode || "").toUpperCase()];
  return LANGS[country] ? country : "en";
}
async function detectFarmerLocation() {
  const button = $("detectLocation");
  const status = $("locationStatus");
  if (!navigator.geolocation) {
    status.textContent = "This browser does not support location access. Enter your village or district manually.";
    return;
  }
  button.disabled = true;
  status.textContent = "Requesting your permission to access location…";
  navigator.geolocation.getCurrentPosition(async position => {
    try {
      const {latitude, longitude} = position.coords;
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`, {headers: {"Accept":"application/json"}});
      if (!response.ok) throw new Error("Location lookup failed");
      const place = await response.json();
      const a = place.address || {};
      const locality = a.village || a.town || a.city || a.suburb || a.county || "";
      const state = a.state || a.region || "";
      const country = a.country || "";
      const locationText = [locality, state, country].filter(Boolean).join(", ");
      if (!locationText) throw new Error("Could not identify this area");
      $("farmerLocation").value = locationText;
      const language = suggestedLanguage(a, a.country_code);
      if (LANGS[language]) $("languageSelect").value = language;
      // Pre-fill prediction geography when those fields are available.
      if ($("stateInput") && state) $("stateInput").value = state;
      if ($("districtInput") && (a.state_district || a.county)) $("districtInput").value = a.state_district || a.county;
      status.textContent = `Location detected: ${locationText}. Suggested language: ${LANGS[language] || "English"}. You can change it below.`;
    } catch (error) {
      status.textContent = "Your location was detected, but the place name could not be resolved. Please enter it manually.";
    } finally {
      button.disabled = false;
    }
  }, error => {
    const messages = {1:"Location permission was denied. Allow location access in your browser, or enter your location manually.",2:"Your location is currently unavailable. Please enter it manually.",3:"Location request timed out. Please try again."};
    status.textContent = messages[error.code] || "Could not access your location. Please enter it manually.";
    button.disabled = false;
  }, {enableHighAccuracy:false, timeout:12000, maximumAge:300000});
}
$("detectLocation").addEventListener("click", detectFarmerLocation);

const API = "/api";
function toast(msg){const el=$("toast");if(!el)return;el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),3000)}
async function api(path, options={}){
  const response=await fetch(`${API}${path}`,{credentials:"same-origin",headers:{"Content-Type":"application/json",...(options.headers||{})},...options});
  const payload=await response.json().catch(()=>({error:"Server returned an invalid response."}));
  if(!response.ok)throw new Error(payload.error||`Request failed (${response.status})`);
  return payload;
}
function setAuthMode(mode){authMode=mode;const register=mode==="register";$ ("registerFields").classList.toggle("hidden",!register);$("farmerName").required=register;$("farmerMobile").required=register;$("farmerLocation").required=register;$("authIntro").textContent=register?"Create your farmer account to get started.":"Log in to your Raithu Mitra account.";$("authSubmit").innerHTML=register?"Create my account <span>→</span>":"Log in <span>→</span>";$("authSwitchText").textContent=register?"Already registered?":"New to Raithu Mitra?";$("authSwitch").textContent=register?"Log in":"Create account";$("farmerPassword").autocomplete=register?"new-password":"current-password";$("authError").textContent=""}
$("authSwitch").onclick=()=>setAuthMode(authMode==="register"?"login":"register");
function showApp(){$("loginScreen").classList.add("hidden");$("app").classList.remove("hidden");updateProfileUI();loadWeather();}
function updateProfileUI(){const name=farmer.name||"Farmer",lang=farmer.language||"en";$("sideName").textContent=name;$("welcomeName").textContent=name;$("greeting").textContent=`Good day, ${name}!`;$("sideLanguage").textContent=LANGS[lang]||"English";$("avatar").textContent=name.charAt(0).toUpperCase();$("topProfile").textContent=name.charAt(0).toUpperCase();$("locationInput").value=farmer.location||"";document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;el.textContent=(translations[lang]||translations.en)[key]||translations.en[key]});document.documentElement.lang=lang;}
$("loginForm").addEventListener("submit",async e=>{e.preventDefault();$("authError").textContent="";const body={email:$("farmerEmail").value.trim(),password:$("farmerPassword").value};if(authMode==="register"){body.name=$("farmerName").value.trim();body.mobile=$("farmerMobile").value.trim();body.location=$("farmerLocation").value.trim();body.language=$("languageSelect").value;}try{const result=await api(authMode==="register"?"/register":"/login",{method:"POST",body:JSON.stringify(body)});farmer=result.farmer;showApp();toast(result.message)}catch(err){$("authError").textContent=err.message}});
$("editProfileBtn").onclick=$("topProfile").onclick=()=>{if(!farmer)return;$("editName").value=farmer.name;$("editMobile").value=farmer.mobile||"";$("editLocation").value=farmer.location||"";$("editLanguage").value=farmer.language||"en";$("profileModal").classList.remove("hidden")};
$("profileForm").addEventListener("submit",async e=>{e.preventDefault();try{const r=await api("/profile",{method:"PUT",body:JSON.stringify({name:$("editName").value.trim(),mobile:$("editMobile").value.trim(),location:$("editLocation").value.trim(),language:$("editLanguage").value})});farmer=r.farmer;updateProfileUI();$("profileModal").classList.add("hidden");toast("Profile updated")}catch(err){toast(err.message)}});
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$(b.dataset.close).classList.add("hidden"));
$("logoutBtn").onclick=async()=>{try{await api("/logout",{method:"POST",body:"{}"})}catch(e){}farmer=null;$("app").classList.add("hidden");$("loginScreen").classList.remove("hidden");$("farmerPassword").value="";setAuthMode("login")};
$("todayDate").textContent=new Intl.DateTimeFormat("en-IN",{dateStyle:"medium"}).format(new Date());
function showPage(id){document.querySelectorAll(".page-section").forEach(s=>s.classList.toggle("hidden",s.id!==id));document.querySelectorAll(".nav-link[data-target]").forEach(b=>b.classList.toggle("active",b.dataset.target===id));$("sidebar").classList.remove("open")}
document.querySelectorAll(".nav-link[data-target]").forEach(b=>b.onclick=()=>showPage(b.dataset.target));document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>showPage(b.dataset.go));$("mobileMenu").onclick=()=>$("sidebar").classList.toggle("open");
function money(v){return "₹"+Number(v).toLocaleString("en-IN",{maximumFractionDigits:0})}
function drawChart(canvas,values,labels){if(!canvas||!values.length)return;const rect=canvas.getBoundingClientRect(),dpr=window.devicePixelRatio||1;canvas.width=Math.max(300,rect.width*dpr);canvas.height=Math.max(160,rect.height*dpr);const ctx=canvas.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);const w=canvas.width/dpr,h=canvas.height/dpr,p={l:48,r:14,t:18,b:30};const min=Math.min(...values)*.96,max=Math.max(...values)*1.04;const x=i=>p.l+i*(w-p.l-p.r)/Math.max(1,values.length-1),y=v=>h-p.b-(v-min)/(max-min||1)*(h-p.t-p.b);ctx.font="11px sans-serif";ctx.strokeStyle="#edf1ed";ctx.fillStyle="#89968d";ctx.textAlign="left";for(let i=0;i<4;i++){const yy=p.t+i*(h-p.t-p.b)/3;ctx.beginPath();ctx.moveTo(p.l,yy);ctx.lineTo(w-p.r,yy);ctx.stroke();ctx.fillText(money(max-(max-min)*i/3),2,yy+3)}ctx.beginPath();values.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.strokeStyle="#39875a";ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle="#39875a";values.forEach((v,i)=>{ctx.beginPath();ctx.arc(x(i),y(v),4,0,Math.PI*2);ctx.fill()});ctx.textAlign="center";ctx.fillStyle="#829087";labels.forEach((label,i)=>ctx.fillText(label,x(i),h-8))}
async function loadWeather(){const place=$("locationInput").value.trim()||farmer?.location;if(!place)return;try{const r=await api(`/weather?location=${encodeURIComponent(place)}`);const w=r.weather;$("weatherTemp").textContent=`${Math.round(w.temperature_c)}°`;$("weatherCondition").textContent=w.condition;$("weatherLocation").textContent=w.location;$("humidityValue").textContent=`${w.humidity_percent}%`;$("windValue").textContent=`${w.wind_kmh} km/h`;$("rainValue").textContent=`${w.rain_mm} mm`;const note=document.querySelector(".weather-main .card-top");if(note)note.title=`Rain now: ${w.rain_mm} mm; rain chance today: ${w.precipitation_probability_percent ?? "N/A"}%`;toast("Live weather updated")}catch(err){toast(err.message)}}
$("weatherUpdate").onclick=loadWeather;
$("predictBtn").onclick=async()=>{const body={crop:$("cropSelect").value,state:$("stateInput").value.trim(),district:$("districtInput").value.trim(),market:$("marketInput").value.trim(),horizon_days:Number($("horizonSelect").value)};$("predictionError").textContent="Requesting prediction…";try{const r=await api("/predict",{method:"POST",body:JSON.stringify(body)});const p=r.prediction;$("resultCrop").textContent=body.crop;$("resultMarket").textContent=`${body.market}, ${body.district} • ${body.horizon_days}-day model estimate`;$("resultPrice").textContent=money(p.predicted_price);$("resultRange").textContent=`Model error (MAE): ${money(p.mae)} • indicative range ${money(p.indicative_error_range[0])}–${money(p.indicative_error_range[1])}`;$("previewCrop").textContent=body.crop;$("previewPrice").innerHTML=`${money(p.predicted_price)} <small>/ quintal</small>`;$("predictionError").textContent=`Model ${p.model_version}; trained on ${p.training_rows} records. This is an estimate, not a guaranteed price.`;drawChart($("priceChart"),[p.indicative_error_range[0],p.predicted_price,p.indicative_error_range[1]],["Lower range","Prediction","Upper range"]);toast("ML prediction received")}catch(err){$("predictionError").textContent=err.message;$("resultMarket").textContent="No verified prediction available";toast(err.message)}};
$("marketBtn").onclick=async()=>{const q=new URLSearchParams({crop:$("cropSelect").value,state:$("stateInput").value.trim(),district:$("districtInput").value.trim()});$("marketResults").textContent="Loading official market prices…";try{const r=await api(`/market-prices?${q}`);if(!r.prices.length){$("marketResults").textContent="No matching official records were returned.";return}$("marketResults").innerHTML="<strong>Actual mandi prices (₹/quintal)</strong><br>"+r.prices.map(x=>`${escapeHtml(x.market||"Market")}, ${escapeHtml(x.district||"")} — Modal ${x.modal_price==null?"N/A":money(x.modal_price)} (Min ${x.min_price==null?"N/A":money(x.min_price)}, Max ${x.max_price==null?"N/A":money(x.max_price)}) • ${escapeHtml(x.date||"")}`).join("<br>")}catch(err){$("marketResults").textContent=err.message}};
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function addMessage(role,text){const wrap=document.createElement("div");wrap.className=`message ${role}`;const av=document.createElement("div");av.className="message-avatar";av.textContent=role==="user"?"F":"✦";const bubble=document.createElement("div");bubble.className="bubble";const p=document.createElement("p");p.textContent=text;bubble.appendChild(p);wrap.append(av,bubble);$("chatMessages").appendChild(wrap);$("chatMessages").scrollTop=$("chatMessages").scrollHeight}
async function askAI(q){$("aiStatus").textContent="Connecting to server AI…";try{const r=await api("/chat",{method:"POST",body:JSON.stringify({message:q})});$("aiStatus").textContent="Server AI connected";return r.answer}catch(err){$("aiStatus").textContent="AI unavailable";return err.message}}
$("chatForm").addEventListener("submit",async e=>{e.preventDefault();const q=$("chatInput").value.trim();if(!q)return;$("chatInput").value="";addMessage("user",q);const wait=document.createElement("div");wait.className="message assistant";wait.id="thinking";wait.textContent="Raithu AI is thinking…";$("chatMessages").appendChild(wait);const answer=await askAI(q);$("thinking")?.remove();addMessage("assistant",answer)});
document.querySelectorAll(".suggestion").forEach(b=>b.onclick=()=>{$("chatInput").value=b.textContent;$("chatForm").requestSubmit()});$("clearChat").onclick=()=>{$("chatMessages").innerHTML="";addMessage("assistant","Chat cleared. What would you like to know about your farm?")};
$("settingsBtn").onclick=async()=>{$("settingsModal").classList.remove("hidden");try{const r=await api("/status");$("serverAiStatus").textContent=r.ai_configured?`AI configured on server (${r.ai_model}).`:"AI key is not configured. Add AI_API_KEY to backend/.env and restart Flask."}catch(e){$("serverAiStatus").textContent="Unable to check server status."}};
async function restoreSession(){try{const r=await api("/profile");farmer=r.farmer;showApp()}catch(e){setAuthMode("register")}}
restoreSession();
