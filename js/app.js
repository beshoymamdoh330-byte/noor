const books = [
  {id:1,title:'أرض زيكولا',author:'عمرو عبد الحميد',category:'الروايات',rating:4.8,cover:'cover-green',coverTitle:'أرض\nزيكولا',description:'في عالم مختلف لا يتعامل الناس فيه بالمال، تبدأ رحلة مليئة بالأسئلة والمغامرات، حيث تصبح المعرفة والقيمة الشخصية هما العملة الحقيقية.'},
  {id:2,title:'العادات الذرية',author:'جيمس كلير',category:'تطوير الذات',rating:4.9,cover:'cover-gold',coverTitle:'العادات\nالذرية',description:'كتاب يساعدك على فهم قوة التغييرات الصغيرة وكيف يمكن للعادات اليومية البسيطة أن تصنع نتائج كبيرة مع الوقت.'},
  {id:3,title:'رحلة عبر الزمن',author:'مجموعة مؤلفين',category:'التاريخ',rating:4.6,cover:'cover-blue',coverTitle:'رحلة عبر\nالزمن',description:'جولة مبسطة بين محطات تاريخية مهمة لفهم الأحداث والشخصيات التي ساهمت في تشكيل عالمنا.'},
  {id:4,title:'رسائل من القرآن',author:'أدهم شرقاوي',category:'الأدب',rating:4.7,cover:'cover-rose',coverTitle:'رسائل من\nالقرآن',description:'تأملات أدبية قصيرة تفتح بابًا للتفكر في المعاني والقيم والدروس التي تحملها الآيات.'},
  {id:5,title:'قوة التفكير',author:'نورمان فينسنت',category:'تطوير الذات',rating:4.5,cover:'cover-violet',coverTitle:'قوة\nالتفكير',description:'أفكار عملية حول بناء نظرة إيجابية والتعامل مع التحديات بثقة ووعي.'},
  {id:6,title:'عالم الفيزياء',author:'تبسيط العلوم',category:'العلوم',rating:4.4,cover:'cover-olive',coverTitle:'عالم\nالفيزياء',description:'مدخل ممتع إلى مجموعة من المفاهيم العلمية التي تفسر الظواهر من حولنا.'},
  {id:7,title:'مدخل إلى البرمجة',author:'فريق نور',category:'التكنولوجيا',rating:4.8,cover:'cover-blue',coverTitle:'مدخل إلى\nالبرمجة',description:'خطوات أولى لفهم التفكير البرمجي وبناء حلول رقمية باستخدام مفاهيم واضحة وأمثلة بسيطة.'},
  {id:8,title:'مئة عام من العزلة',author:'غابرييل غارسيا ماركيز',category:'الروايات',rating:4.7,cover:'cover-green',coverTitle:'مئة عام\nمن العزلة',description:'رواية أدبية تأخذ القارئ إلى عالم عائلة بوينديا عبر أجيال متتابعة من التحولات والحكايات.'}
];

const getFavorites = () => {
  try { return JSON.parse(localStorage.getItem('noor-favorites') || '[]'); }
  catch { return []; }
};
const saveFavorites = (ids) => localStorage.setItem('noor-favorites', JSON.stringify(ids));
const isFavorite = (id) => getFavorites().includes(id);

function bookCard(book) {
  const favorite = isFavorite(book.id);
  return `<article class="book-card">
    <a href="book-details.html?id=${book.id}" class="book-cover ${book.cover}" aria-label="تفاصيل ${book.title}">
      <small>NOOR LIBRARY</small><strong>${book.coverTitle.replaceAll('\n','<br>')}</strong><span>${book.category}</span>
    </a>
    <div class="book-card-info"><span class="book-category">${book.category}</span><h3>${book.title}</h3><p class="book-author">${book.author}</p>
      <div class="book-card-bottom"><span class="rating"><i class="fa-solid fa-star"></i> ${book.rating}</span><div class="card-actions"><button class="icon-btn favorite-toggle ${favorite?'is-favorite':''}" data-favorite="${book.id}" aria-label="${favorite?'إزالة من':'إضافة إلى'} المفضلة"><i class="${favorite?'fa-solid':'fa-regular'} fa-heart"></i></button><a class="details-link" href="book-details.html?id=${book.id}">التفاصيل</a></div></div>
    </div>
  </article>`;
}

function updateFavoriteCounts() {
  const count = getFavorites().length;
  document.querySelectorAll('.favorite-count').forEach(el => el.textContent = count);
}

function renderBookLists() {
  const featured = document.getElementById('featured-books');
  if (featured) featured.innerHTML = books.slice(0,4).map(bookCard).join('');

  const list = document.getElementById('all-books');
  if (!list) return;
  const search = document.getElementById('book-search');
  const category = document.getElementById('category-filter');
  const sort = document.getElementById('sort-books');
  const params = new URLSearchParams(location.search);
  if (params.get('category')) category.value = params.get('category');
  const favoritesOnly = params.get('filter') === 'favorites';
  if (favoritesOnly) document.querySelector('.page-hero p').textContent = 'هذه هي الكتب التي أضفتها إلى قائمتك المفضلة.';

  function render() {
    let filtered = [...books];
    if (favoritesOnly) filtered = filtered.filter(book => isFavorite(book.id));
    if (category.value !== 'all') filtered = filtered.filter(book => book.category === category.value);
    const term = search.value.trim().toLowerCase();
    if (term) filtered = filtered.filter(book => `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(term));
    if (sort.value === 'title') filtered.sort((a,b) => a.title.localeCompare(b.title,'ar'));
    if (sort.value === 'rating') filtered.sort((a,b) => b.rating-a.rating);
    list.innerHTML = filtered.map(bookCard).join('');
    document.getElementById('results-count').textContent = `عدد الكتب: ${filtered.length}`;
    document.getElementById('empty-state').hidden = filtered.length !== 0;
  }
  [search,category,sort].forEach(el => el.addEventListener('input',render));
  document.getElementById('clear-filters').addEventListener('click',() => {search.value='';category.value='all';sort.value='default';render();});
  render();
}

function renderBookDetails() {
  const root = document.getElementById('book-details');
  if (!root) return;
  const id = Number(new URLSearchParams(location.search).get('id'));
  const book = books.find(item => item.id === id);
  if (!book) {
    root.innerHTML = `<div class="not-found"><h1>لم نعثر على هذا الكتاب</h1><a class="btn" href="books.html">العودة إلى الكتب</a></div>`;
    return;
  }
  root.innerHTML = `<div class="details-layout reveal is-visible"><div class="details-cover ${book.cover}"><small>NOOR LIBRARY</small><strong>${book.coverTitle.replaceAll('\n','<br>')}</strong><span>${book.category}</span></div><div class="details-copy"><span class="eyebrow">${book.category}</span><h1>${book.title}</h1><p class="book-author">تأليف: ${book.author}</p><div class="details-meta"><span><i class="fa-solid fa-star"></i> ${book.rating} / 5</span><span><i class="fa-solid fa-book-open"></i> ضمن مكتبة نور</span></div><p>${book.description}</p><button class="btn favorite-detail ${isFavorite(book.id)?'is-saved':''}" data-favorite="${book.id}"><i class="fa-${isFavorite(book.id)?'solid':'regular'} fa-heart"></i>${isFavorite(book.id)?'إزالة من المفضلة':'أضف إلى المفضلة'}</button><a class="text-link back-link" href="books.html">العودة إلى كل الكتب <i class="fa-solid fa-arrow-left"></i></a></div></div>`;
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-favorite]');
  if (!button) return;
  const id = Number(button.dataset.favorite);
  const favorites = getFavorites();
  const next = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites,id];
  saveFavorites(next);
  updateFavoriteCounts();
  renderBookLists();
  renderBookDetails();
});

function setupRevealAnimations() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { elements.forEach(el => el.classList.add('is-visible')); document.querySelector('.category-timeline')?.classList.add('line-visible'); return; }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {threshold:0.14,rootMargin:'0px 0px -35px 0px'});
  elements.forEach(el => observer.observe(el));
  const timeline = document.querySelector('.category-timeline');
  if (timeline) {
    const lineObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { timeline.classList.add('line-visible'); lineObserver.disconnect(); }
    }, {threshold:0.15});
    lineObserver.observe(timeline);
  }
}

function setupMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click',() => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.innerHTML = `<i class="fa-solid ${open?'fa-xmark':'fa-bars'}"></i>`;
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click',() => {nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.innerHTML='<i class="fa-solid fa-bars"></i>'; }));
}

document.addEventListener('DOMContentLoaded',() => {
  document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());
  updateFavoriteCounts();
  renderBookLists();
  renderBookDetails();
  setupRevealAnimations();
  setupMobileMenu();
});
