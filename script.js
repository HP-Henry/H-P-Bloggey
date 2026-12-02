const STORAGE_KEY = 'blogey-demo-v1';
const ADMIN_NAME = 'Admin';
const ADMIN_PASSWORD = '743298561891';
const COMPANY_LOGO = 'https://uploads.onecompiler.io/44vve7ux2/avatar-1788171333186/IMG_1529.jpeg';
const starterBlogs = [
  {id:'exam-prep',name:'Exam prep blog',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/1784741992835/IMG_1541.jpeg',description:'Study tips, revision notes, and ideas for exam season.',author:'Admin'},
  {id:'company-blog',name:'Company blog',area:'company',image:COMPANY_LOGO,description:'News, announcements, and stories from the Blogey team.',author:'H/P Team'},
  {id:'employee-blog',name:'Employee Blog',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/1794058656579/Screenshot%202026-11-07%20133725.png',description:'A shared space for employee updates and ideas.',author:'Admin',code:'52767581646'},
  {id:'science-log',name:'Science log',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/1792930455472/IMG_2818.jpeg',description:'Discoveries, questions, and experiments in science.',author:'Admin'},
  {id:'hp-games',name:'H/P games blog',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/4572wkbpc/IMG_2811.jpeg',description:'Games, game ideas, and community favorites.',author:'Admin'},
  {id:'codex',name:'codex blog',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/4572wkbpc/IMG_2236.jpeg',description:'Code, tools, and notes for curious builders.',author:'Admin'},
  {id:'h-notes',name:'H/Notes blog',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/ai-1792698184027/IMG_2184.jpeg',description:'Notes and useful things worth keeping.',author:'Admin'},
  {id:'hp-eva',name:'H/P EVA Blog',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/1788172590333/IMG_1977.jpeg',description:'Stories and updates from H/P EVA.',author:'Admin'},
  {id:'hp-pipe',name:'H/P pipe Blog',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/452ye6sg4/IMG_2183.jpeg',description:'Company community posts and H/P pipe updates.',author:'Admin'},
  {id:'hp-board',name:'H/P Board',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/452ye6sg4/IMG_2182.jpeg',description:'A place to share H/P Board news and ideas.',author:'Admin'},
  {id:'message-me',name:'message me blog',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/452ye6sg4/IMG_2181.jpeg',description:'Questions, messages, and community conversations.',author:'Admin'},
  {id:'here-planet',name:'Here/Planet Blog',area:'company',image:'https://uploads.onecompiler.io/44vve7ux2/1793453806544/Screenshot%202026-10-31%20133613.png',description:'Stories about our world and the ways we can care for it.',author:'Admin',isNew:true}
];
const sampleCovers = [
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1455390582262-044c964d36e7?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80'
];
const sampleStories = [
  ['A calmer way to plan your week','I started writing down three priorities before opening my inbox. Keeping the list short makes it easier to focus, and finishing those tasks feels better than carrying a dozen unfinished plans.'],
  ['What a daily reading habit changed','Ten quiet minutes with a book became the easiest part of my day to protect. I remember more when I read consistently, even if I only make it through a few pages at a time.'],
  ['A simple guide to better notes','I organize notes with a clear title, a date, and a short summary at the top. When I return later, the important idea is easy to find instead of buried in a long page.'],
  ['Small ways to make a workspace work','A clear desk is not the goal; a useful desk is. I keep the tools I reach for nearby, move distractions out of sight, and adjust the setup whenever a task feels harder than it should.'],
  ['Learning by building one small thing','My favorite way to learn a new tool is to make a tiny project with it. A finished experiment gives me something concrete to improve and shows which questions I should explore next.'],
  ['A weekend walk with no destination','Leaving the usual route behind turned an ordinary walk into a chance to notice small details: gardens, street art, and the changing light. It was a good reminder to leave some room for curiosity.'],
  ['How I keep useful links organized','I save a link only when I add a sentence explaining why it matters. That small habit turns a pile of bookmarks into a reference list I can actually use for a project or a question.'],
  ['A recipe worth repeating','The best weeknight meals in my kitchen use a few flexible ingredients and leave room for substitutions. I wrote down the proportions after making this one twice, so it is easy to adapt next time.'],
  ['Making a project easier to start','When a task feels too big, I write the smallest visible first step and work on that for fifteen minutes. Starting creates momentum, and the next step is usually clearer once I begin.'],
  ['Questions that make a meeting useful','I get more from a conversation when I arrive with one clear question and leave with a named next step. A short written recap helps everyone remember what we agreed to do.']
];
const sampleUsernames = ['Bob527536','squidlover442','hj2829','fahfah2536','hikiijd81283/','h/plover32','Milo8421','SunnyPanda527','riverstone19','LunaSketch83','PixelPilot442','MapleLeaf28','NovaReader731','CloudyDay56','coffeecoder91','BlueJay204','GardenFox72','TurtleTracks31','ArtsyOwl508','StarGazer226','PastaWizard47','MossyPath804','BookNook613','KindredKite39','EchoTrail281','PixelFern62','ChaiTime917','QuietComet53','DoodleBean808','NorthStar146','TinyTiger729','SageAndSocks4','OrbitOtter315','CedarWorks88','PeachyKeen52','BrightBirch701','WaffleQuest26'];
let state = loadState();
for (let i = 0; i < sampleUsernames.length; i++) {
  const oldUsername = `user${i + 1}`;
  const user = state.users.find(item => item.username === oldUsername) || state.users.find(item => item.username === sampleUsernames[i]);
  if (user) user.username = sampleUsernames[i];
  else state.users.push({username:sampleUsernames[i],password:'1111',email:''});
}
for (const starter of starterBlogs) {
  const savedBlog = state.blogs.find(blog => blog.id === starter.id);
  if (savedBlog) {
    savedBlog.area = 'company';
    savedBlog.image = savedBlog.image || starter.image;
    if (starter.id === 'company-blog') savedBlog.author = 'H/P Team';
    if (starter.code) savedBlog.code = starter.code;
    if (starter.isNew && savedBlog.isNew === undefined) savedBlog.isNew = true;
    const announcementId=`${starter.id}-created-announcement`;
    if(!Array.isArray(savedBlog.posts)||!savedBlog.posts.some(post=>post.id===announcementId)) savedBlog.posts=[{id:announcementId,title:`${starter.name} has been created`,body:`The ${starter.name} is now open for company updates, ideas, and stories.`,author:'H/P Team',createdAt:'Blogey launch'}];
  } else {
    state.blogs.push({...starter,posts:[{id:`${starter.id}-created-announcement`,title:`${starter.name} has been created`,body:`The ${starter.name} is now open for company updates, ideas, and stories.`,author:'H/P Team',createdAt:'Blogey launch'}]});
  }
}
persist();
let currentUser = null;
let activeBlog = null;
let previousTab = 'public';
let unlockedBlogs = new Set();

function loadState(){
  try { const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)); if(saved&&Array.isArray(saved.blogs)&&Array.isArray(saved.users)) return saved; } catch(e) {}
  const blogs=starterBlogs.map(b=>({...b,posts:[]}));
  const users=[];
  for(let i=1;i<=37;i++) users.push({username:`user${i}`,password:'1111',email:''});
  const initial={blogs,users};
  try { localStorage.setItem(STORAGE_KEY,JSON.stringify(initial)); } catch(e) {}
  return initial;
}
const sampleProfiles = [
  ['The Curious Desk','Practical notes on learning, creative work, and the small habits that make a day better.'],
  ['Pages & Places','Reading notes, favorite passages, and quiet corners worth visiting.'],
  ['Everyday Experiments','Small tests in cooking, routines, and creative projects—with honest notes on what worked.'],
  ['Field Notes','Observations from local walks, changing seasons, and the world just outside the door.'],
  ['Build It Slowly','Lessons from making useful things one thoughtful step at a time.'],
  ['The Study Table','Study methods, revision plans, and reminders for learning with less stress.'],
  ['Kitchen Sketchbook','Recipes, ingredient ideas, and the stories behind meals shared with friends.'],
  ['A Little More Outside','Trail notes, garden discoveries, and simple ways to spend more time outdoors.'],
  ['Useful By Design','Ideas for clearer interfaces, better tools, and more considerate digital experiences.'],
  ['Notes for Later','A collection of memorable ideas, helpful references, and lessons worth keeping.'],
  ['The Weekend Workshop','Hands-on projects, fixes, and experiments for curious makers.'],
  ['Small World Science','Everyday science explained through questions, observations, and simple demonstrations.'],
  ['The Creative Practice','Prompts and reflections for building a regular, low-pressure creative habit.'],
  ['Better Together','Stories about community, collaboration, and the small acts that help people connect.'],
  ['Code & Coffee','Beginner-friendly programming notes, debugging lessons, and project updates.'],
  ['Around the Block','Local places, independent shops, and the people who make a neighborhood feel alive.'],
  ['Mindful Minutes','Approachable ideas for rest, focus, and making room to reset during a busy week.'],
  ['The Art of Revision','Writing drafts, editing choices, and techniques for making an idea clearer.'],
  ['Growing Things','Garden journal entries, plant care notes, and seasonal growing experiments.'],
  ['Curiosity Cabinet','Interesting questions and the satisfying rabbit holes they lead to.'],
  ['The Practical Planner','Simple systems for organizing projects without over-planning them.'],
  ['Sound Check','Listening notes, music discoveries, and thoughts on how sound shapes a day.'],
  ['Everyday Astronomy','Night-sky observations and accessible guides to what is happening above us.'],
  ['The Photo Walk','Small photographic projects and observations from familiar streets and new places.'],
  ['Learning in Public','Progress updates, useful resources, and reflections from picking up new skills.'],
  ['The Friendly Fix','Straightforward repair notes and maintenance tips for everyday objects.'],
  ['Words & Wonder','Short reflections on language, storytelling, and the phrases that stay with us.'],
  ['Better Breaks','Ideas for refreshing pauses, screen-free time, and more balanced routines.'],
  ['The Open Notebook','Research notes and explainers on questions that deserve a closer look.'],
  ['Made by Hand','Craft projects, materials, and the joy of learning through making.'],
  ['A Place to Begin','Encouragement and practical first steps for turning a good idea into a project.'],
  ['The Green Corner','Small sustainability choices, reuse ideas, and thoughtful ways to reduce waste.'],
  ['Game Night Notes','Board-game recommendations, house rules, and memorable nights around the table.'],
  ['The Clear Signal','Communication tips for writing useful updates and having more productive conversations.'],
  ['Fresh Perspective','Personal essays about noticing familiar things in a different way.'],
  ['Tools for Thought','A considered collection of digital and paper tools for creative work.'],
  ['The Long View','Reflections on patient progress, changing plans, and work that gets better over time.']
];
function seedSampleBlogs(){
  sampleProfiles.forEach(([name,description],index)=>{
    const number=index+1,username=sampleUsernames[index],id=`sample-${number}`;
    let blog=byId(id);
    if(!blog){blog={id,posts:[]};state.blogs.push(blog);}
    blog.name=name;blog.area='public';blog.image=`https://picsum.photos/seed/blogey-public-${number}/900/600`;blog.description=description;blog.author=username;blog.isNew=false;
    blog.posts=blog.posts||[];
    const story=sampleStories[index%sampleStories.length];
    const seeded={id:`sample-post-${number}`,title:story[0],body:`${story[1]}\n\n${description}`,author:username,createdAt:'From the community'};
    const oldPost=blog.posts.findIndex(post=>post.id===seeded.id);
    if(oldPost<0)blog.posts.unshift(seeded);else blog.posts[oldPost]=seeded;
    const targetCount=index===5?57:(index%56)+1;
    while(blog.posts.length<targetCount){
      const postNumber=blog.posts.length+1,extraStory=sampleStories[(index+postNumber)%sampleStories.length];
      blog.posts.push({id:`sample-post-${number}-entry-${postNumber}`,title:`${extraStory[0]} — note ${postNumber}`,body:`${extraStory[1]}\n\n${description}`,author:username,createdAt:'From the community'});
    }
  });
  const extraBlogs = [
    ['A Second Cup of Curiosity','A few more observations, ideas, and small discoveries from the week.'],
    ['Weekend Reading List','Books and articles that sparked a new idea or made me see a familiar subject differently.'],
    ['Notes from the Garden','Seasonal garden updates, practical experiments, and little wins among the plants.'],
    ['Things I Made This Month','A monthly log of small creative projects, lessons learned, and ideas for what to try next.'],
    ['The Local Table','Favorite recipes, neighborhood finds, and the people who make meals memorable.'],
    ['Tiny Tech Projects','Small coding experiments and practical tools built to solve everyday annoyances.'],
    ['Walks with a Camera','Photo notes from nearby trails, city streets, and unexpected views.'],
    ['A Better Study Routine','Study plans, useful resources, and honest notes about what helps information stick.'],
    ['Questions After Dark','Space notes, night-sky observations, and questions I want to explore further.']
  ];
  extraBlogs.forEach(([name,description],index)=>{
    const number=sampleProfiles.length+index+1,id=`sample-extra-${index+1}`;
    const username=sampleUsernames[index%4];
    let blog=byId(id);
    if(!blog){blog={id,posts:[]};state.blogs.push(blog);}
    blog.name=name;blog.area='public';blog.image=`https://picsum.photos/seed/blogey-public-${number}/900/600`;blog.description=description;blog.author=username;blog.isNew=false;
    blog.posts=blog.posts||[];
    const story=sampleStories[(index+3)%sampleStories.length];
    const seeded={id:`sample-extra-post-${index+1}`,title:story[0],body:`${story[1]}\n\n${description}`,author:username,createdAt:'From the community'};
    const oldPost=blog.posts.findIndex(post=>post.id===seeded.id);
    if(oldPost<0)blog.posts.unshift(seeded);else blog.posts[oldPost]=seeded;
    const targetCount=number===43?57:(number%56)+1;
    while(blog.posts.length<targetCount){
      const postNumber=blog.posts.length+1,extraStory=sampleStories[(index+postNumber+3)%sampleStories.length];
      blog.posts.push({id:`sample-extra-post-${index+1}-entry-${postNumber}`,title:`${extraStory[0]} — note ${postNumber}`,body:`${extraStory[1]}\n\n${description}`,author:username,createdAt:'From the community'});
    }
  });
}
seedSampleBlogs();
persist();
function persist(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(e){console.warn('Blogey demo storage is full. Consider using a smaller upload.');}}
function escapeHTML(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function safeExternalURL(value=''){try{const url=new URL(value);return ['http:','https:'].includes(url.protocol)?url.href:'';}catch(e){return '';}}
function byId(id){return state.blogs.find(blog=>blog.id===id);}
function isAdmin(){return currentUser?.username===ADMIN_NAME;}
function canRead(blog){return !blog.code||isAdmin()||unlockedBlogs.has(blog.id);}
function renderCard(blog){
  const coverURL=blog.image||sampleCovers[blog.id.length%sampleCovers.length];
  const image=`<img src="${escapeHTML(coverURL)}" alt="${escapeHTML(blog.name)} cover">`;
  const badge=blog.isNew?'<span class="blog-badge">New</span>':blog.code?'<span class="blog-badge locked">Code required</span>':'';
  const author=blog.area==='company'?`<div class="blog-author company-author" title="${blog.id==='company-blog'?'H/P Team':'H/P'}"><img src="${COMPANY_LOGO}" alt="H/P"><span>${blog.id==='company-blog'?'H/P Team':'H/P'}</span></div>`:`<div class="blog-author" title="Posted by ${escapeHTML(blog.author||'Blogey member')}"><span class="author-avatar">${escapeHTML((blog.author||'B').slice(0,1).toUpperCase())}</span><span class="author-name">${escapeHTML(blog.author||'Blogey member')}</span></div>`;
  const adminControl=isAdmin()?`<button class="small-button new-toggle" data-toggle-new="${escapeHTML(blog.id)}" type="button">Mark ${blog.isNew?'not new':'new'}</button>`:'';
  return `<article class="blog-card" data-open-blog="${escapeHTML(blog.id)}" tabindex="0" role="button" aria-label="Open ${escapeHTML(blog.name)}"><div class="blog-cover">${image}${author}${badge}</div><div class="blog-info"><h3>${escapeHTML(blog.name)}</h3><p>${escapeHTML(blog.description||'A Blogey community blog.')}</p><div class="blog-meta">${(blog.posts||[]).length} ${(blog.posts||[]).length===1?'post':'posts'}</div>${adminControl}</div></article>`;
}
function renderBlogs(){
  const publicBlogs=state.blogs.filter(b=>b.area==='public'), companyBlogs=state.blogs.filter(b=>b.area==='company');
  document.getElementById('publicBlogs').innerHTML=publicBlogs.map(renderCard).join('')||'<div class="empty-state">No public blogs yet.</div>';
  document.getElementById('companyBlogs').innerHTML=companyBlogs.map(renderCard).join('')||'<div class="empty-state">No company blogs yet.</div>';
  document.getElementById('productPublic').innerHTML=publicBlogs.map(renderCard).join('')||'<div class="empty-state">No public blogs yet.</div>';
  document.getElementById('productCompany').innerHTML=companyBlogs.map(renderCard).join('')||'<div class="empty-state">No company blogs yet.</div>';
  document.getElementById('featuredBlogs').innerHTML=state.blogs.slice(0,3).map(renderCard).join('');
}
function switchTab(name){
  document.querySelectorAll('.tab-panel').forEach(panel=>panel.classList.toggle('active',panel.id===`tab-${name}`));
  document.getElementById('blogReader').classList.add('hidden');document.getElementById('createBlog').classList.add('hidden');
  document.querySelectorAll('.nav-tab').forEach(button=>button.classList.toggle('active',button.dataset.tab===name));
  window.scrollTo({top:0,behavior:'smooth'});
  if(name==='account') renderAccount();
}
function showReader(blog){
  activeBlog=blog;previousTab=blog.area==='company'?'company':(document.getElementById('tab-product').classList.contains('active')?'product':'public');
  document.querySelectorAll('.tab-panel').forEach(panel=>panel.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(button=>button.classList.toggle('active',button.dataset.tab===previousTab));
  document.getElementById('createBlog').classList.add('hidden');
  document.getElementById('blogReader').classList.remove('hidden');
  renderReader();window.scrollTo({top:0,behavior:'smooth'});
}
function renderReader(){
  const blog=activeBlog;if(!blog)return;
  const unlocked=canRead(blog);
  const readerCover=blog.image||sampleCovers[blog.id.length%sampleCovers.length];
  const image=`<img src="${escapeHTML(readerCover)}" alt="${escapeHTML(blog.name)} cover">`;
  let access='';
  if(!unlocked) access=`<div class="empty-state"><h2>This blog uses a view code</h2><p>Enter the code to read its posts.</p><form id="unlockForm"><input name="code" aria-label="View code" placeholder="Enter view code" required><button class="button button-dark" type="submit">Unlock blog</button></form><p id="unlockMessage" class="status-message"></p></div>`;
  document.getElementById('readerContent').innerHTML=`<div class="reader-head">${image}<div><p class="eyebrow">${blog.area==='company'?'Company blog':'Public blog'}${blog.isNew?' · NEW':''}</p><h1>${escapeHTML(blog.name)}</h1><p>${escapeHTML(blog.description||'')}</p><p class="blog-meta">By ${escapeHTML(blog.author||'Blogey member')}</p>${isAdmin()?`<button class="small-button" id="readerNewToggle">Mark ${blog.isNew?'not new':'new'}</button>`:''}</div></div>${access}`;
  const composer=document.getElementById('postComposer');
  composer.classList.toggle('hidden',!unlocked||!currentUser);
  const posts=unlocked?(blog.posts||[]):[];
  document.getElementById('readerPosts').innerHTML=posts.length?posts.slice().reverse().map(renderPost).join(''):(unlocked?'<div class="empty-state">No posts yet. Be the first to share something.</div>':'');
  const unlock=document.getElementById('unlockForm');if(unlock)unlock.addEventListener('submit',event=>{event.preventDefault();const code=new FormData(unlock).get('code');if(String(code)===String(blog.code)){unlockedBlogs.add(blog.id);renderReader();}else document.getElementById('unlockMessage').textContent='That code did not match. Try again.';});
  const toggle=document.getElementById('readerNewToggle');if(toggle)toggle.addEventListener('click',()=>{blog.isNew=!blog.isNew;persist();renderBlogs();renderReader();});
}
function renderPost(post){
  let attachment='';
  if(post.fileData){
    const name=escapeHTML(post.fileName||'Download attachment');
    if((post.fileType||'').startsWith('image/'))attachment=`<img src="${post.fileData}" alt="${name}">`;
    else if((post.fileType||'').startsWith('video/'))attachment=`<video src="${post.fileData}" controls></video>`;
    else attachment=`<p><a href="${post.fileData}" download="${name}">Download ${name}</a></p>`;
  }
  const safeLink=safeExternalURL(post.link);
  const link=safeLink?`<p><a href="${escapeHTML(safeLink)}" target="_blank" rel="noopener noreferrer">${escapeHTML(safeLink)}</a></p>`:'';
  const body=post.body?`<div class="post-body">${escapeHTML(post.body)}</div>`:'';
  return `<article class="reader-post"><h2>${escapeHTML(post.title)}</h2><div class="post-byline">By ${escapeHTML(post.author)} · ${escapeHTML(post.createdAt||'')}</div>${body}${attachment}${link}</article>`;
}
function setAuthMode(mode){document.querySelectorAll('.auth-choice').forEach(button=>button.classList.toggle('active',button.dataset.auth===mode));document.getElementById('loginForm').classList.toggle('hidden',mode!=='login');document.getElementById('signupForm').classList.toggle('hidden',mode!=='signup');document.getElementById('authMessage').textContent='';}
function renderAccount(){
  const panel=document.getElementById('signedInPanel'),signed=!!currentUser;
  document.getElementById('loginForm').classList.toggle('hidden',signed||!document.querySelector('[data-auth="login"]').classList.contains('active'));
  document.getElementById('signupForm').classList.toggle('hidden',signed||!document.querySelector('[data-auth="signup"]').classList.contains('active'));
  panel.classList.toggle('hidden',!signed);
  document.getElementById('headerAccount').textContent=signed?currentUser.username:'Sign in';
  if(signed){panel.innerHTML=`<div class="account-success"><p class="eyebrow">You're signed in</p><h2>Hello, ${escapeHTML(currentUser.username)}!</h2><p>${isAdmin()?'Admin access is enabled. You can publish in either blog area and manage “New” labels.':'You can publish posts and create a public blog.'}</p><div class="account-tools"><button class="button button-dark" id="createBlogButton">Create a blog</button><button class="small-button" id="logoutButton">Log out</button></div></div>`;
    document.getElementById('createBlogButton').addEventListener('click',showCreateBlog);document.getElementById('logoutButton').addEventListener('click',logout);
  }
}
function showCreateBlog(){
  if(!currentUser){switchTab('account');document.getElementById('authMessage').textContent='Log in or create an account to publish a blog.';return;}
  document.querySelectorAll('.tab-panel').forEach(panel=>panel.classList.remove('active'));document.getElementById('blogReader').classList.add('hidden');document.getElementById('createBlog').classList.remove('hidden');
  document.getElementById('blogAreaLabel').classList.toggle('hidden',!isAdmin());document.getElementById('accessCodeLabel').classList.toggle('hidden',!isAdmin());window.scrollTo({top:0,behavior:'smooth'});
}
function logout(){currentUser=null;renderAccount();switchTab('home');}
function readFileAsDataURL(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});}

document.querySelectorAll('.nav-tab').forEach(button=>button.addEventListener('click',()=>switchTab(button.dataset.tab)));
document.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>switchTab(button.dataset.go)));
document.querySelectorAll('[data-tab-link]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();switchTab(link.dataset.tabLink);}));
document.getElementById('headerAccount').addEventListener('click',()=>switchTab('account'));
document.querySelectorAll('.auth-choice').forEach(button=>button.addEventListener('click',()=>setAuthMode(button.dataset.auth)));
document.getElementById('loginForm').addEventListener('submit',event=>{
  event.preventDefault();const values=Object.fromEntries(new FormData(event.currentTarget));let user=null;
  if(values.username.toLowerCase()===ADMIN_NAME.toLowerCase()&&values.password===ADMIN_PASSWORD)user={username:ADMIN_NAME,email:''};
  else user=state.users.find(item=>item.username.toLowerCase()===values.username.toLowerCase()&&item.password===values.password);
  if(!user){document.getElementById('authMessage').textContent='Username or password is incorrect.';return;}
  currentUser={username:user.username,email:user.email||''};document.getElementById('authMessage').textContent='';renderAccount();
});
document.getElementById('signupForm').addEventListener('submit',event=>{
  event.preventDefault();const values=Object.fromEntries(new FormData(event.currentTarget));const username=values.username.trim();
  const message=document.getElementById('authMessage');
  if(username.toLowerCase()==='admin'||state.users.some(user=>user.username.toLowerCase()===username.toLowerCase())){message.textContent='That username is already taken.';return;}
  const user={username,password:values.password,email:values.email.trim()};state.users.push(user);persist();currentUser={username,email:user.email};renderAccount();
});
document.getElementById('blogForm').addEventListener('submit',async event=>{
  event.preventDefault();if(!currentUser)return;const form=event.currentTarget;const values=new FormData(form);const file=values.get('image');
  let imageData='';if(file&&file.size)imageData=await readFileAsDataURL(file);
  const imageURL=imageData||safeExternalURL(String(values.get('imageUrl')||'').trim());
  if(!imageURL){document.getElementById('createMessage').textContent='Add a cover image by uploading a file or entering a valid image URL.';return;}
  const area=isAdmin()?values.get('area'):'public';const name=String(values.get('name')).trim();
  state.blogs.unshift({id:`blog-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,name,area,image:imageURL,description:String(values.get('description')).trim(),author:currentUser.username,code:isAdmin()?String(values.get('code')).trim():'',isNew:false,posts:[]});
  persist();renderBlogs();form.reset();document.getElementById('createMessage').textContent='Your blog was created.';setTimeout(()=>switchTab(area==='company'?'company':'public'),500);
});
document.getElementById('postForm').addEventListener('submit',async event=>{
  event.preventDefault();if(!currentUser||!activeBlog||!canRead(activeBlog))return;const form=event.currentTarget;const values=new FormData(form);const file=values.get('file');let fileData='';
  const message=document.getElementById('postMessage');
  if(file&&file.size){if(file.size>1800000){message.textContent='Please choose a file smaller than 1.8 MB for this browser demo.';return;}fileData=await readFileAsDataURL(file);}
  const title=String(values.get('title')).trim(),body=String(values.get('body')).trim(),link=String(values.get('link')).trim();
  if(!body&&!fileData&&!link){message.textContent='Add some text, a file, or a link to your post.';return;}
  if(link&&!safeExternalURL(link)){message.textContent='Please enter a valid http or https link.';return;}
  activeBlog.posts=activeBlog.posts||[];activeBlog.posts.push({id:`post-${Date.now()}`,title,body,author:currentUser.username,createdAt:new Date().toLocaleString(),fileData,fileName:file?.name||'',fileType:file?.type||'',link});persist();form.reset();renderBlogs();renderReader();
});
document.getElementById('backToBlogs').addEventListener('click',()=>switchTab(previousTab));
document.getElementById('backFromCreate').addEventListener('click',()=>switchTab('public'));
document.addEventListener('click',event=>{
  const toggle=event.target.closest('[data-toggle-new]');if(toggle){event.stopPropagation();if(!isAdmin())return;const blog=byId(toggle.dataset.toggleNew);if(blog){blog.isNew=!blog.isNew;persist();renderBlogs();}return;}
  const card=event.target.closest('[data-open-blog]');if(card){const blog=byId(card.dataset.openBlog);if(blog)showReader(blog);}
});
document.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&event.target.matches('[data-open-blog]')){event.preventDefault();const blog=byId(event.target.dataset.openBlog);if(blog)showReader(blog);}});
renderBlogs();renderAccount();
