const STORAGE_KEY = 'bordebacle-kitchen-recipes-v2';
const fallbackImage = 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80';

const categoryData = [
  ['🍞', 'Boulange & Viennoiseries', ['Pain en cocotte','Baguette','Focaccia','Brioche','Briochettes','Pains au chocolat','Chocolatines','Suisses aux pépites de chocolat']],
  ['🍕', 'Pizzas, Naans & Pâtes levées', ['Pizza maison','Lángos Sucré BORDEBÂCLE','Cheese Naan Poulet, Épinards & Kiri']],
  ['🥧', 'Tartes & Feuilletés', ['Tarte aux légumes BORDEBÂCLE Deluxe','Feuilleté au chèvre','Tarte aux pommes','Tarte aux fraises','Tarte aux abricots','Tarte Tatin aux abricots']],
  ['🍰', 'Gâteaux & Pâtisserie', ['Banana Bread aux deux chocolats','Marbré','Madeleines','Muffins chocolat','Cheesecake noix de pécan','Gâteau mascarpone','Gâteau renversé aux abricots']],
  ['🍮', 'Desserts à la cuillère', ['Tiramisu','Charlottes','Bûches']],
  ['🍨', 'Ninja Creami & Glaces', ['Kinder Bueno','Lavande','Miel']],
  ['🧀', 'Apéritif & Finger Food', ['Gougères','Cake aux olives','Houmous de carotte','Beignets de Brocciu','Muffins au fromage']],
  ['🍔', 'Snacking & Street Food', ['Burger pyrénéen','Croque-monsieur','Sandwich pastrami pesto focaccia','Poulet crousty']],
  ['🍝', 'Pâtes & Cuisine italienne', ['Lasagnes','Tagliatelles maison']],
  ['🥗', 'Salades & Accompagnements', ['Salade de chèvre chaud']],
  ['🍲', 'Plats mijotés & Tradition', ['Daube','Blanquette','Cuisse de canard & pommes sarladaises']],
  ['🎉', 'Grandes occasions', ['Beef Wellington','Bûches de Noël']]
];

const categoryImages = {
  'Boulange & Viennoiseries':'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  'Pizzas, Naans & Pâtes levées':'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
  'Tartes & Feuilletés':'https://images.unsplash.com/photo-1572383672419-ab35444a6934?auto=format&fit=crop&w=900&q=80',
  'Gâteaux & Pâtisserie':'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  'Desserts à la cuillère':'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80',
  'Ninja Creami & Glaces':'https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=900&q=80',
  'Apéritif & Finger Food':'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
  'Snacking & Street Food':'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  'Pâtes & Cuisine italienne':'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80',
  'Salades & Accompagnements':'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
  'Plats mijotés & Tradition':'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80',
  'Grandes occasions':'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80'
};

const imageQueries = {
  'Pain en cocotte':'artisan dutch oven bread','Baguette':'french baguette bread','Focaccia':'rosemary focaccia bread',
  'Brioche':'french brioche loaf','Briochettes':'mini brioche buns','Pains au chocolat':'pain au chocolat pastry',
  'Chocolatines':'chocolate croissant pastry','Suisses aux pépites de chocolat':'swiss chocolate pastry custard',
  'Pizza maison':'homemade italian pizza','Lángos Sucré BORDEBÂCLE':'sweet hungarian langos strawberry chocolate banana',
  'Cheese Naan Poulet, Épinards & Kiri':'stuffed cheese naan chicken spinach',
  'Tarte aux légumes BORDEBÂCLE Deluxe':'vegetable chicken savory tart','Feuilleté au chèvre':'goat cheese puff pastry',
  'Tarte aux pommes':'french apple tart','Tarte aux fraises':'french strawberry tart','Tarte aux abricots':'apricot tart',
  'Tarte Tatin aux abricots':'apricot tarte tatin','Banana Bread aux deux chocolats':'banana bread white dark chocolate',
  'Marbré':'marble chocolate cake','Madeleines':'french madeleine cakes','Muffins chocolat':'chocolate muffins',
  'Cheesecake noix de pécan':'pecan cheesecake','Gâteau mascarpone':'mascarpone cake',
  'Gâteau renversé aux abricots':'upside down apricot cake','Tiramisu':'italian tiramisu dessert',
  'Charlottes':'charlotte cake dessert','Bûches':'french yule log cake','Kinder Bueno':'hazelnut chocolate ice cream',
  'Lavande':'lavender ice cream','Miel':'honey ice cream','Gougères':'french cheese gougeres',
  'Cake aux olives':'olive savory loaf cake','Houmous de carotte':'roasted carrot hummus',
  'Beignets de Brocciu':'corsican brocciu fritters','Muffins au fromage':'savory cheese muffins',
  'Burger pyrénéen':'gourmet mountain cheese burger','Croque-monsieur':'french croque monsieur',
  'Sandwich pastrami pesto focaccia':'pastrami pesto focaccia sandwich','Poulet crousty':'crispy fried chicken',
  'Lasagnes':'homemade italian lasagna','Tagliatelles maison':'fresh homemade tagliatelle pasta',
  'Salade de chèvre chaud':'warm goat cheese salad','Daube':'french beef daube stew','Blanquette':'french veal blanquette',
  'Cuisse de canard & pommes sarladaises':'duck leg sarladaise potatoes','Beef Wellington':'beef wellington sliced mushroom pastry',
  'Bûches de Noël':'christmas yule log cake'
};
function recipeImage(title, categoryIndex, titleIndex){
  const query=(imageQueries[title]||title).split(/\s+/).map(encodeURIComponent).join(',');
  return `https://loremflickr.com/900/650/${query}/all?lock=${(categoryIndex+1)*100+titleIndex+1}`;
}

const signatureTitles = new Set(['Pain en cocotte','Tarte aux légumes BORDEBÂCLE Deluxe','Cheese Naan Poulet, Épinards & Kiri','Lángos Sucré BORDEBÂCLE','Beef Wellington']);
const recipeDetails = {
  'Tarte aux légumes BORDEBÂCLE Deluxe': {
    sourceRevision:3,
    time:55,
    servings:4,
    difficulty:'Moyen',
    ingredients:[
      '1 pâte feuilletée','2 oignons','1 grosse courgette ronde','2 tomates','Des cubes de poulet','1 œuf',
      '2 cuillères à soupe de crème fraîche','1 portion de Kiri','1 cuillère à café de moutarde',
      'Un peu de gruyère râpé','1 cuillère à soupe de farine','Épices mexicaines','Paprika','Sel','Poivre','Un peu de sucre'
    ],
    steps:'1. Émincer les oignons, puis les faire revenir doucement avec un peu de sucre jusqu’à ce qu’ils soient bien caramélisés.\n\n2. Étaler la pâte feuilletée dans un moule, puis répartir les oignons caramélisés sur le fond.\n\n3. Couper la courgette et les tomates en petits dés. Faire cuire la courgette, puis ajouter les tomates.\n\n4. Assaisonner avec les épices mexicaines, le paprika, le sel et le poivre.\n\n5. Lorsque les légumes sont fondants, ajouter la farine et mélanger pour épaissir la préparation. Répartir les légumes sur les oignons, puis ajouter les cubes de poulet.\n\n6. Dans un bol, mélanger l’œuf, la crème fraîche, le Kiri et la moutarde. Verser ce mélange sur la garniture.\n\n7. Parsemer de gruyère râpé et enfourner à 200 °C pendant 30 à 35 minutes.\n\n8. Laisser reposer 10 minutes avant de déguster.',
    notes:'Recette validée ⭐\n\nCette tarte est née d’une improvisation avec les ingrédients disponibles dans le réfrigérateur.\n\nLa farine permet d’obtenir une garniture plus épaisse. Elle peut être réalisée avec du jambon à la place du poulet.'
  },
  'Banana Bread aux deux chocolats': {
    sourceRevision:3,
    time:70,
    servings:8,
    difficulty:'Facile',
    ingredients:[
      '3 bananes bien mûres','3 cuillères à soupe de compote','2 œufs',
      '2 cuillères à soupe de miel, de sirop d’agave ou de sirop d’érable (ou 2 cuillères à soupe de sucre)',
      '50 ml de lait','30 g de beurre fondu','200 g de farine','1 sachet de levure chimique',
      '100 g de chocolat blanc concassé','50 g de chocolat noir concassé',
      '1 banane coupée en deux dans la longueur pour la décoration (facultatif)'
    ],
    steps:'1. Préparer la pâte\n\nPréchauffer le four à 180 °C. Dans un saladier, écraser les 3 bananes à la fourchette. Ajouter la compote, les œufs, le miel (ou le sucre), le lait et le beurre fondu. Mélanger jusqu’à obtenir une préparation homogène.\n\n2. Ajouter les ingrédients secs\n\nIncorporer la farine et la levure chimique, puis mélanger. Ajouter le chocolat blanc et le chocolat noir concassés et mélanger une dernière fois.\n\n3. Mettre en moule\n\nVerser la préparation dans un moule à cake. Pour une jolie finition, disposer une banane coupée en deux dans le sens de la longueur sur le dessus de la pâte.\n\n4. Cuire\n\nEnfourner à 180 °C pendant environ 50 minutes. Vérifier la cuisson avec la pointe d’un couteau : elle doit ressortir avec quelques miettes humides, mais sans pâte liquide.\n\n5. Laisser refroidir\n\nLaisser reposer le banana bread 15 minutes dans son moule avant de le démouler. Le laisser ensuite tiédir sur une grille ou une planche avant de le déguster.',
    notes:'💡 Ce banana bread est encore meilleur après quelques heures de repos.\n\nIl se congèle également très bien en tranches individuelles pour les petits-déjeuners et les goûters gourmands. 🍌🍫🤍🖤'
  },
  'Cheese Naan Poulet, Épinards & Kiri': {
    sourceRevision:3,
    time:100,
    servings:6,
    difficulty:'Moyen',
    signature:true,
    ingredients:[
      'Pâte — 500 g de farine','Pâte — 1 sachet de levure boulangère','Pâte — 175 ml d’eau tiède',
      'Pâte — ½ cuillère à café de sucre','Pâte — 1 cuillère à café de sel','Pâte — 5 cuillères à soupe d’huile',
      'Pâte — 1 yaourt grec nature (150 g)','Garniture — 2 filets de poulet cuits et coupés en petits morceaux',
      'Garniture — 200 g d’épinards frais ou surgelés','Garniture — 6 portions de Kiri',
      'Finition — 30 g de beurre fondu','Finition — 1 gousse d’ail hachée','Finition — Persil frais ou séché'
    ],
    steps:'1. Mélanger l’eau tiède, le sucre et la levure. Laisser reposer 10 minutes.\n\n2. Ajouter la farine, le sel, l’huile et le yaourt grec.\n\n3. Pétrir pendant environ 10 minutes, jusqu’à obtenir une pâte souple et homogène.\n\n4. Couvrir d’un torchon et laisser lever pendant 1 heure dans un endroit chaud.\n\n5. Faire revenir les épinards quelques minutes, puis les égoutter soigneusement.\n\n6. Mélanger les épinards avec le poulet.\n\n7. Dégazer la pâte, puis la diviser en 6 portions.\n\n8. Étaler chaque boule en cercle.\n\n9. Déposer au centre le mélange poulet-épinards et une portion de Kiri.\n\n10. Refermer la pâte, puis l’étaler délicatement pour former un naan.\n\n11. Faire cuire dans une poêle chaude à feu moyen pendant quelques minutes de chaque côté. Ajouter quelques gouttes d’eau dans la poêle et couvrir pour favoriser le gonflement.\n\n12. Mélanger le beurre fondu avec l’ail et le persil, puis badigeonner généreusement les naans à la sortie de la poêle.',
    notes:'Recette validée ⭐\n\nBien égoutter les épinards pour éviter qu’ils ne détrempent la pâte.\n\nIl est possible d’ajouter du fromage râpé avec le Kiri pour une version encore plus gourmande.\n\nDélicieux accompagné d’une salade ou servi comme plat principal.'
  },
  'Gâteau renversé aux abricots': {
    sourceRevision:3,
    time:55,
    servings:8,
    difficulty:'Moyen',
    ingredients:[
      'Caramel — Des abricots','Caramel — 135 g de sucre blanc','Caramel — 90 g de beurre','Caramel — 1 pincée de sel',
      'Pâte — 120 g de beurre fondu','Pâte — 3 œufs','Pâte — 135 g de sucre',
      'Pâte — 2 grosses cuillères à soupe de yaourt grec','Pâte — 1 bouchon de rhum (ou de l’extrait de vanille)',
      'Pâte — Le jus et les zestes d’un citron','Pâte — 225 g de farine',
      'Pâte — 2 cuillères à café de levure chimique','Pâte — 1 pincée de sel'
    ],
    steps:'1. Préparer le caramel en faisant fondre le sucre, le beurre et une pincée de sel dans une casserole, jusqu’à obtenir une belle couleur dorée.\n\n2. Verser le caramel dans le fond d’un moule à gâteau.\n\n3. Disposer les demi-abricots sur le caramel, face coupée vers le haut.\n\n4. Dans un saladier, mélanger le beurre fondu, les œufs, le sucre, le yaourt grec, le rhum (ou la vanille), ainsi que le jus et les zestes du citron.\n\n5. Ajouter la farine, la levure chimique et la pincée de sel. Mélanger jusqu’à obtenir une pâte homogène.\n\n6. Verser délicatement la pâte sur les abricots.\n\n7. Enfourner à 180 °C pendant environ 40 minutes. Vérifier la cuisson avec la lame d’un couteau : elle doit ressortir légèrement humide.\n\n8. Laisser tiédir quelques minutes avant de démouler en retournant le gâteau.',
    notes:'⚠️ Démouler le gâteau avant son refroidissement complet pour éviter que le caramel ne fige.'
  },
  'Suisses aux pépites de chocolat': {
    sourceRevision:3,
    time:225,
    servings:6,
    difficulty:'Avancé',
    ingredients:[
      'Crème pâtissière — 250 g de lait','Crème pâtissière — 60 g de sucre','Crème pâtissière — 25 g de Maïzena',
      'Crème pâtissière — 1 gousse de vanille','Crème pâtissière — 3 jaunes d’œufs','Crème pâtissière — 30 g de beurre doux',
      'Brioche — 250 g de farine','Brioche — 12 g de levure fraîche ou 5,5 g de levure boulangère sèche',
      'Brioche — 35 g de sucre','Brioche — 5 g de sel','Brioche — 2 œufs','Brioche — 50 g de lait',
      'Brioche — 120 g de beurre doux','Garniture — Pépites de chocolat','Finition — 1 œuf pour la dorure'
    ],
    steps:'1. Chauffer le lait avec la gousse de vanille.\n\n2. Fouetter les jaunes d’œufs avec le sucre, puis ajouter la Maïzena.\n\n3. Verser le lait chaud sur le mélange en fouettant. Remettre le tout dans la casserole et cuire jusqu’à épaississement.\n\n4. Ajouter le beurre, puis laisser la crème pâtissière refroidir complètement.\n\n5. Tiédir le lait, puis y dissoudre la levure.\n\n6. Dans la cuve du robot, verser la farine, le sucre, le sel, les œufs et le mélange lait-levure. Pétrir pendant 5 minutes.\n\n7. Ajouter le beurre, puis pétrir jusqu’à ce que la pâte se décolle des parois.\n\n8. Couvrir et laisser pousser pendant 2 heures.\n\n9. Dégazer, puis étaler la pâte en un rectangle d’environ 30 × 40 cm.\n\n10. Étaler la crème pâtissière sur toute la surface et ajouter les pépites de chocolat.\n\n11. Replier la pâte sur elle-même dans le sens de la longueur, puis découper 6 rectangles.\n\n12. Laisser pousser pendant 1 heure.\n\n13. Dorer à l’œuf.\n\n14. Enfourner à 175 °C pendant 15 minutes.',
    notes:'Laisser la crème pâtissière refroidir complètement avant de la répartir sur la pâte à brioche.'
  },
  'Lángos Sucré BORDEBÂCLE': {
    sourceRevision:3,
    time:130,
    servings:8,
    difficulty:'Moyen',
    signature:true,
    ingredients:[
      'Pâte — 500 g de farine','Pâte — 260 ml de lait tiède','Pâte — 7 g de levure boulangère sèche',
      'Pâte — 1 cuillère à café de sel','Pâte — 15 g de sucre','Pâte — 50 g de margarine ou de beurre fondu',
      'Pâte — 3 cuillères à soupe de yaourt grec','Cuisson — Huile de friture',
      'Garniture fraise — Fraises fraîches coupées en morceaux','Garniture fraise — Confiture de fraises',
      'Garniture banane-chocolat — 1 à 2 bananes','Garniture banane-chocolat — Chocolat fondu'
    ],
    steps:'1. Mélanger la levure avec le lait tiède et laisser reposer 10 minutes.\n\n2. Ajouter la farine, le sel, le sucre, la margarine et le yaourt grec.\n\n3. Pétrir jusqu’à obtenir une pâte souple, lisse et légèrement élastique.\n\n4. Couvrir, puis laisser lever 1 à 2 heures, jusqu’à ce que la pâte double de volume.\n\n5. Diviser la pâte en plusieurs boules.\n\n6. Étaler chaque boule en disque en laissant les bords légèrement plus épais.\n\n7. Faire chauffer l’huile de friture.\n\n8. Piquer légèrement les disques avec une fourchette, puis les faire frire environ 2 minutes de chaque côté, jusqu’à obtenir une belle coloration dorée.\n\n9. Égoutter sur du papier absorbant.\n\n10. Garnir selon l’envie :\n\n• Version fraise : étaler un peu de confiture, puis ajouter les fraises fraîches.\n\n• Version banane-chocolat : répartir les rondelles de banane, puis napper de chocolat fondu.',
    notes:'Recette validée ⭐\n\nL’ajout du yaourt grec apporte davantage de moelleux à la pâte et aide à conserver les lángos tendres après refroidissement.\n\nLa version fraise-confiture rappelle une sorte de beignet aux fruits très gourmand. La version banane-chocolat est particulièrement réussie lorsque le lángos est encore tiède.\n\nPour une prochaine fois, un peu de sucre glace sur le dessus pourrait être une excellente finition. 🍓🍌🍫\n\nInspiré du lángos hongrois traditionnel, revisité en dessert BORDEBÂCLE. 🇭🇺✨'
  },
  'Beef Wellington': {
    sourceRevision:3,
    time:215,
    servings:6,
    difficulty:'Avancé',
    signature:true,
    ingredients:[
      'Wellington — 1 filet de bœuf d’environ 1 kg','Wellington — 2 cuillères à soupe d’huile d’olive',
      'Wellington — 2 gousses d’ail','Wellington — Moutarde','Wellington — 800 g de champignons bruns',
      'Wellington — Persil frais','Wellington — 6 à 8 tranches de jambon de Bayonne',
      'Wellington — 4 crêpes aux épinards frais','Wellington — 1 pâte feuilletée',
      'Wellington — 1 jaune d’œuf','Wellington — Sel et poivre','Sauce — 1 fond de veau',
      'Sauce — 25 cl d’eau','Sauce — 1 cuillère à café de Maïzena','Sauce — 1 noix de beurre'
    ],
    steps:'1. Saisir le filet de bœuf sur toutes ses faces dans l’huile d’olive avec les gousses d’ail.\n\n2. Laisser refroidir complètement, puis réserver au frais.\n\n3. Mixer les champignons avec le persil afin d’obtenir une duxelles.\n\n4. Faire revenir la duxelles à la poêle jusqu’à évaporation complète de l’eau. Laisser refroidir, puis réserver au frais.\n\n5. Étaler les crêpes aux épinards sur du film alimentaire et répartir la duxelles de champignons au centre.\n\n6. Badigeonner le filet de bœuf de moutarde, puis le déposer sur la duxelles.\n\n7. Entourer le tout avec les tranches de jambon de Bayonne.\n\n8. Refermer les crêpes bien serrées autour de la viande, puis placer au réfrigérateur pendant au moins 1 heure.\n\n9. Envelopper l’ensemble dans la pâte feuilletée et remettre au frais pendant 1 heure.\n\n10. Badigeonner de jaune d’œuf.\n\n11. Enfourner à 180 °C pendant environ 40 minutes.\n\n12. Laisser reposer 10 minutes avant de découper.\n\nSAUCE\n\n13. Faire chauffer le fond de veau avec l’eau.\n\n14. Ajouter le beurre, puis la Maïzena.\n\n15. Laisser réduire jusqu’à obtenir une sauce nappante.',
    notes:'Recette validée ⭐\n\nLe jambon de Bayonne apporte une touche très personnelle qui rappelle les origines paloises de Mathieu. Les crêpes aux épinards ajoutent de la couleur et une légère note végétale.\n\nLes passages au réfrigérateur sont essentiels pour obtenir une découpe nette. La duxelles doit être la plus sèche possible afin d’éviter de détremper la pâte feuilletée.\n\nAccompagnements conseillés : pommes de terre grenaille rôties, haricots verts ou purée maison.\n\nUne température à cœur autour de 50 à 54 °C donnera un bœuf rosé comme sur les photos. 🥩✨\n\n🍷 Une sorte de « Wellington du Sud-Ouest », avec son jambon de Bayonne et sa touche personnelle BORDEBÂCLE.'
  }
};
const starterRecipes = categoryData.flatMap(([emoji, category, titles], categoryIndex) => titles.map((title, titleIndex) => ({
  id:`catalog-${categoryIndex + 1}-${titleIndex + 1}`,
  title, category, emoji, time:30, servings:4, difficulty:'À compléter',
  favorite:false, signature:signatureTitles.has(title), image:recipeImage(title, categoryIndex, titleIndex), sourceRevision:2,
  ingredients:['Ingrédients à compléter'],
  steps:'Cette recette fait maintenant partie de BordeBâcle Kitchen. Ajoutez ici les ingrédients, les quantités et les étapes de préparation.',
  notes:'',
  ...(recipeDetails[title] || {})
})));

const savedRecipes = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
let recipes = savedRecipes ? starterRecipes.map(source => {
  const aliases = source.title === 'Tarte aux légumes BORDEBÂCLE Deluxe' ? ['Tarte aux légumes Deluxe'] : [];
  const saved = savedRecipes.find(r => r.id === source.id || aliases.includes(r.title));
  if (!saved) return source;
  return (source.sourceRevision || 0) > (saved.sourceRevision || 0) ? {...saved,...source,favorite:saved.favorite} : saved;
}).concat(savedRecipes.filter(saved => !starterRecipes.some(source => source.id === saved.id || (source.title === 'Tarte aux légumes BORDEBÂCLE Deluxe' && saved.title === 'Tarte aux légumes Deluxe')))) : starterRecipes;
localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
let activeFilter = 'Toutes';
const $ = selector => document.querySelector(selector);
const grid = $('#recipeGrid');

function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes)); }
function escapeHtml(value=''){ return String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
function renderFilters(){
  const filters = [['Toutes','Toutes'],['Favoris','♡ Favoris'],['Signature','⭐ Incontournables'],...categoryData.map(([emoji,name])=>[name,`${emoji} ${name}`])];
  $('#filters').innerHTML = filters.map(([value,label])=>`<button class="filter ${activeFilter===value?'active':''}" data-filter="${escapeHtml(value)}">${escapeHtml(label)}</button>`).join('');
}
function populateCategories(){ $('#category').innerHTML=categoryData.map(([emoji,name])=>`<option value="${escapeHtml(name)}">${emoji} ${escapeHtml(name)}</option>`).join(''); }
function visibleRecipes(){
  const query=$('#searchInput').value.trim().toLowerCase();
  return recipes.filter(r=>{
    const matches=activeFilter==='Toutes'||(activeFilter==='Favoris'?r.favorite:activeFilter==='Signature'?r.signature:r.category===activeFilter);
    return matches&&[r.title,r.category,...r.ingredients].join(' ').toLowerCase().includes(query);
  });
}
function render(){
  const list=visibleRecipes(); $('#recipeCount').textContent=recipes.length; $('#emptyState').hidden=list.length>0;
  grid.innerHTML=list.map(r=>`<article class="recipe-card" data-id="${r.id}" tabindex="0"><div class="card-image"><img loading="lazy" src="${escapeHtml(r.image||fallbackImage)}" alt="${escapeHtml(r.title)}" onerror="this.src='${fallbackImage}'"><span class="category-pill">${escapeHtml(r.emoji||'🍴')} ${escapeHtml(r.category)}</span><button class="favorite ${r.favorite?'on':''}" data-favorite="${r.id}" aria-label="Favori">${r.favorite?'♥':'♡'}</button>${r.signature?'<span class="signature-badge">⭐ Incontournable</span>':''}</div><div class="card-body"><h3>${escapeHtml(r.title)}</h3><div class="meta"><span>◷ ${r.time} min</span><span>♙ ${r.servings} portions</span><span>• ${escapeHtml(r.difficulty)}</span></div></div></article>`).join('');
}
function showToast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200);}
function openForm(recipe){
  $('#recipeForm').reset(); $('#recipeId').value=recipe?.id||''; $('#dialogTitle').textContent=recipe?'Modifier la recette':'Nouvelle recette'; $('#deleteRecipe').hidden=!recipe;
  $('#title').value=recipe?.title||''; $('#category').value=recipe?.category||categoryData[0][1]; $('#time').value=recipe?.time||30; $('#servings').value=recipe?.servings||4; $('#difficulty').value=recipe?.difficulty==='À compléter'?'Facile':recipe?.difficulty||'Facile'; $('#signature').checked=Boolean(recipe?.signature); $('#image').value=recipe?.image||''; $('#ingredients').value=recipe?.ingredients.join('\n')||''; $('#steps').value=recipe?.steps||''; $('#notes').value=recipe?.notes||'';
  $('#recipeDialog').showModal(); setTimeout(()=>$('#title').focus(),50);
}
function showDetail(r){
  $('#detailContent').innerHTML=`<div class="detail-hero"><img src="${escapeHtml(r.image||fallbackImage)}" alt="${escapeHtml(r.title)}"><button class="icon-button detail-close" aria-label="Fermer">×</button></div><div class="detail-body">${r.signature?'<span class="detail-signature">⭐ Incontournable BordeBâcle</span>':''}<p class="eyebrow">${escapeHtml(r.emoji||'🍴')} ${escapeHtml(r.category)}</p><h2>${escapeHtml(r.title)}</h2><div class="detail-meta"><span>◷ ${r.time} min</span><span>♙ ${r.servings} portions</span><span>${escapeHtml(r.difficulty)}</span></div><div class="detail-columns"><section><h3>Ingrédients</h3><ul>${r.ingredients.map(i=>`<li>${escapeHtml(i)}</li>`).join('')}</ul></section><section><h3>Préparation</h3><p>${escapeHtml(r.steps)}</p></section></div>${r.notes?`<section class="recipe-notes"><h3>Notes & astuces</h3><p>${escapeHtml(r.notes)}</p></section>`:''}<div class="detail-actions"><button class="secondary-button" data-edit="${r.id}">Modifier la recette</button></div></div>`;
  $('#detailDialog').showModal();
}

populateCategories(); renderFilters(); render();
$('#addRecipeButton').addEventListener('click',()=>openForm());
$('#closeDialog').addEventListener('click',()=>$('#recipeDialog').close());
$('#cancelDialog').addEventListener('click',()=>$('#recipeDialog').close());
$('#searchInput').addEventListener('input',render);
$('#filters').addEventListener('click',e=>{const b=e.target.closest('.filter');if(!b)return;activeFilter=b.dataset.filter;renderFilters();render();});
grid.addEventListener('click',e=>{const fav=e.target.closest('[data-favorite]');if(fav){e.stopPropagation();const r=recipes.find(x=>x.id===fav.dataset.favorite);r.favorite=!r.favorite;save();render();showToast(r.favorite?'Ajoutée aux favoris':'Retirée des favoris');return;}const card=e.target.closest('.recipe-card');if(card)showDetail(recipes.find(r=>r.id===card.dataset.id));});
grid.addEventListener('keydown',e=>{if(e.key==='Enter'){const card=e.target.closest('.recipe-card');if(card)showDetail(recipes.find(r=>r.id===card.dataset.id));}});
$('#detailDialog').addEventListener('click',e=>{if(e.target.closest('.detail-close'))$('#detailDialog').close();const edit=e.target.closest('[data-edit]');if(edit){const r=recipes.find(x=>x.id===edit.dataset.edit);$('#detailDialog').close();openForm(r);}});
$('#recipeForm').addEventListener('submit',e=>{e.preventDefault();const id=$('#recipeId').value;const previous=recipes.find(r=>r.id===id);const category=$('#category').value;const categoryRow=categoryData.find(([,name])=>name===category);const recipe={id:id||crypto.randomUUID(),title:$('#title').value.trim(),category,emoji:categoryRow?.[0]||'🍴',time:Number($('#time').value),servings:Number($('#servings').value),difficulty:$('#difficulty').value,image:$('#image').value.trim()||categoryImages[category]||fallbackImage,ingredients:$('#ingredients').value.split('\n').map(x=>x.trim()).filter(Boolean),steps:$('#steps').value.trim(),notes:$('#notes').value.trim(),favorite:previous?.favorite||false,signature:$('#signature').checked,sourceRevision:previous?.sourceRevision||0};if(id)recipes=recipes.map(r=>r.id===id?recipe:r);else recipes.unshift(recipe);save();render();$('#recipeDialog').close();showToast(id?'Recette modifiée':'Recette ajoutée');});
$('#deleteRecipe').addEventListener('click',()=>{const id=$('#recipeId').value;if(!id)return;recipes=recipes.filter(r=>r.id!==id);save();render();$('#recipeDialog').close();showToast('Recette supprimée');});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#searchInput').focus();}});
