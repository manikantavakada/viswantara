import assets from './catalog-assets.json'

export const catalogCategories: Record<string, {title: string, description: string, subtitle: string}> = {
  ghee: {title:'Ghee & cooking fats',subtitle:'Dairy ghee and plant-based cooking fat',description:'Explore Vishvanta buffalo ghee, cow ghee and Dalda. The two dairy ghees bring different aromas and textures to cooking. Dalda is a vegetable-oil cooking fat for frying, baking and everyday preparations.'},
  rice: {title:'Indian rice',subtitle:'Basmati, Sona Masoori and IR 64',description:'Compare fragrant Himalayan foothill Basmati, light medium-grain Sona Masoori and everyday IR 64. Browse the raw, steam and sella formats listed for each variety.'},
  turmeric: {title:'Turmeric',subtitle:'Fingers, mother bulbs and powder',description:'Source cured whole rhizomes for grinding and spice processing, or choose finely ground Vishvanta powder for blends, marinades and everyday cooking.'},
  gram: {title:'Black gram',subtitle:'Whole and split urad, with or without skin',description:'The Vishvanta urad range includes whole black gram and three processed forms. Compare skin-on grains for dals and curries with dehusked options for smooth dals and fermented batters.'},
  onion: {title:'Onions & shallots',subtitle:'Large red onions and small shallots',description:'Choose firm red onions for everyday cooking and food service, or small, aromatic shallots for sambars, gravies, chutneys and pickles.'},
  chillies: {title:'Dry red chillies',subtitle:'Teja S17, Sanam 334 and Byadgi 5531',description:'Dry red chillies are used in seasonings, pastes, pickles and spice processing. Explore the varieties listed in the export range and request lot-specific heat, colour and packing details.'},
}

type ProductInfo = {
  slug:string
  category:string
  name:string
  description:string
  origin?:string
  specs?:Record<string,string>
  legacy?:string
}
const offerings: ProductInfo[] = [
  {slug:'ghee',category:'ghee',legacy:'vishvanta-buffalo-ghee',name:'Vishvanta Buffalo Ghee',description:'Clarified from buffalo milk butter, this ghee has a full aroma and rich texture. Use it for sautéing, frying or finishing dal and traditional sweets.',specs:{Ingredient:'Buffalo milk butter',Texture:'Rich and creamy',Applications:'Frying, roasting, dal and traditional sweets',Allergen:'Contains milk'}},
  {slug:'vishvanta-cow-ghee',category:'ghee',name:'Vishvanta Cow Ghee',description:'Made from cow milk butter, this light golden ghee has a delicate aroma and smooth consistency. It works well for tempering, sautéing, baking and traditional sweets.',specs:{Ingredient:'Cow milk butter',Profile:'Light gold, delicate aroma',Applications:'Tempering, sweets, curries and baking',Allergen:'Contains milk'}},
  {slug:'vishvanta-dalda',category:'ghee',name:'Vishvanta Dalda',description:'A vegetable-oil cooking fat for frying snacks, baking pastries and preparing curries or gravies.',specs:{Base:'Vegetable oils',Applications:'Frying, baking and everyday cooking'}},
  {slug:'rice',category:'rice',legacy:'indian-basmati-rice',name:'Indian Basmati Rice',description:'Naturally aged and carefully milled, this aromatic rice has slender grains that elongate and stay separate when cooked. It suits biryani, pulao and pilaf.',origin:'Himalayan foothills, India',specs:{Grain:'Long and slender',Aroma:'Fragrant',Formats:'1121 Steam, Golden Sella, White Sella and Raw'}},
  {slug:'indian-sona-masoori',category:'rice',name:'Indian Sona Masoori Rice',description:'Light, medium-grain rice with a mild aroma and soft, fluffy texture. It suits steamed rice, lemon rice, curd rice and pongal.',origin:'Southern India',specs:{Grain:'Medium',Formats:'Raw and Steam',Applications:'Everyday meals and South Indian preparations'}},
  {slug:'ir-64',category:'rice',name:'IR 64 Rice',description:'An everyday rice with medium-to-long slender grains, a mild aroma and a soft, fluffy cooked texture. It suits food service, catering and bulk supply.',specs:{Grain:'Medium to long',Applications:'Steamed rice, sambar rice, fried rice and pulao'}},
  {slug:'1121-steam',category:'rice',name:'1121 Steam Basmati Rice',description:'Steam-processed 1121 Basmati. Request lot specifications and packing options for the steamed format.',specs:{Variety:'1121 Basmati',Format:'Steam'}},
  {slug:'1121-golden-sella',category:'rice',name:'1121 Golden Sella Basmati Rice',description:'Golden Sella is the golden parboiled format listed for 1121 Basmati.',specs:{Variety:'1121 Basmati',Format:'Golden Sella (parboiled)'}},
  {slug:'1121-white-sella',category:'rice',name:'1121 White Sella Basmati Rice',description:'White Sella is the pale parboiled format listed for 1121 Basmati.',specs:{Variety:'1121 Basmati',Format:'White Sella (parboiled)'}},
  {slug:'1121-raw',category:'rice',name:'1121 Raw Basmati Rice',description:'The raw format in the Vishvanta 1121 Basmati range.',specs:{Variety:'1121 Basmati',Format:'Raw'}},
  {slug:'sona-masoori-raw',category:'rice',name:'Sona Masoori Raw Rice',description:'The raw format of Vishvanta’s light, medium-grain Sona Masoori rice.',specs:{Variety:'Sona Masoori',Format:'Raw'}},
  {slug:'sona-masoori-steam',category:'rice',name:'Sona Masoori Steam Rice',description:'The steam-processed format of Vishvanta’s medium-grain Sona Masoori rice.',specs:{Variety:'Sona Masoori',Format:'Steam'}},
  {slug:'turmeric-fingers',category:'turmeric',name:'Turmeric Fingers',description:'Long turmeric rhizomes, separated from the mother bulbs, then cured and dried. Their yellow-orange colour and earthy aroma suit milling and spice blends.',specs:{Form:'Whole dried fingers',Applications:'Grinding, spice blends and food processing'}},
  {slug:'turmeric-bulbs',category:'turmeric',name:'Turmeric Bulbs',description:'Round mother rhizomes with deep colour and an earthy aroma. They are cleaned, cured and dried for grinding and spice manufacture.',specs:{Form:'Whole dried mother rhizomes',Applications:'Milling and spice processing'}},
  {slug:'turmeric',category:'turmeric',legacy:'turmeric-powder',name:'Vishvanta Turmeric Powder',description:'Finely ground from cleaned, cured and dried turmeric fingers and bulbs. The powder blends readily into curries, gravies, marinades and masalas.',specs:{Form:'Fine powder',Ingredients:'Turmeric fingers and bulbs',Applications:'Curries, spice blends and marinades'}},
  {slug:'black-gram-whole',category:'gram',name:'Black Gram Whole',description:'Whole urad with the black skin intact. The cleaned, mature grains retain a firm texture and are suited to whole dals, curries and slow cooking.',specs:{Form:'Whole, skin on',Applications:'Whole dals, curries and slow-cooked dishes'}},
  {slug:'gram',category:'gram',legacy:'whole-white-skin-less',name:'Black Gram Whole White',description:'Whole urad dehusked to leave uniform pale grains. Its mild flavour and smooth cooked texture suit creamy dal, curries and idli, dosa or vada batters.',specs:{Form:'Whole, skinless',Applications:'Dal, stew and fermented batter'}},
  {slug:'split-with-skin',category:'gram',name:'Black Gram Split with Skin',description:'Cleaned black gram split while retaining the outer skin. It holds a firmer texture in traditional dal, curries and slow-cooked preparations.',specs:{Form:'Split, skin on',Applications:'Traditional dals and curries'}},
  {slug:'split-white-skin-less',category:'gram',name:'Black Gram Split White',description:'Dehusked and split urad with a mild flavour and smooth texture. Use it in soft dal and batters for idli, dosa or vada.',specs:{Form:'Split, skinless',Applications:'Soft dals, batters, soups and stews'}},
  {slug:'onion',category:'onion',legacy:'big-onion',name:'Big Red Onion',description:'Firm, crisp red onions with purple-red skin and pale flesh. Sorted and graded for supply, the larger bulbs suit fresh preparation, frying, roasting and food service.',specs:{Form:'Large red bulbs',Applications:'Salads, curries, gravies and roasting'}},
  {slug:'shallots',category:'onion',name:'Shallots',description:'Small onions with reddish skins, firm layers and a sweet, mild flavour that deepens when cooked. Suitable for curries, chutneys, pickles and stir-fries.',specs:{Form:'Small, layered bulbs',Applications:'Gravies, chutneys, pickles and stir-fries'}},
  {slug:'chillies',category:'chillies',name:'Vishvanta Dry Red Chilli',description:'Vishvanta whole dry red chillies for spice blends, tempering, pickles and sauces. Specify the variety when requesting a quote.',origin:'Guntur, Andhra Pradesh, India',specs:{Form:'Whole dried chillies',Applications:'Spice blends, pastes and pickles'}},
  {slug:'teja-s17',category:'chillies',name:'Teja S17 Chilli',description:'A hot, strongly aromatic dried chilli with small pods and average seed content. Used in hot sauces, pastes, powders and oleoresin extraction.',origin:'Andhra Pradesh and Telangana, India',specs:{Heat:'Very hot, as described in the source catalog',Characteristics:'Small pods, average seed content',Applications:'Sauces, seasoning, crushing and oleoresin extraction'}},
  {slug:'sanam-334',category:'chillies',name:'Sanam 334 Chilli',description:'Sanam 334 is listed in the Vishvanta dried chilli range. Ask for a variety-specific sample, heat and colour measurements, and packing options.'},
  {slug:'byadgi-5531',category:'chillies',name:'Byadgi 5531 Chilli',description:'Byadgi 5531 is listed in the Vishvanta dried chilli range. Ask for a variety-specific sample, heat and colour measurements, and packing options.'},
]

const media = assets as Record<string,string[][]>
export const catalogOfferings = offerings.map(item=>({...item,images:(media[item.slug]??[]).map(([path])=>path)}))
export const categoryPhotos:Record<string,string> = {
  ghee:media['category-ghee'][0][0],rice:media['category-rice'][0][0],
  turmeric:media['category-turmeric'][0][0],gram:media['category-black-gram'][0][0],
  onion:media['category-onion'][0][0],chillies:media['category-dry-chillies'][0][0],
}
export const liveAliases = Object.fromEntries(offerings.filter(p=>p.legacy).map(p=>[p.legacy!,p.slug]))

// Keep custom photography selected in the admin panel.
export function categoryPhoto({slug,image}:{slug:string,image:string}) {
  const original='/images/products/'+slug+(slug==='onion'?'.jpg':'.png')
  if (!Object.hasOwn(categoryPhotos,slug) || (image!==original && image!==categoryPhotos[slug])) return image
  return ['ghee','rice','chillies'].includes(slug) ? `/images/trade/${slug}.webp` : `/images/category-premium/${slug}.png`
}
