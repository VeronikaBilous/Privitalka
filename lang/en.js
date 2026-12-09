// Pryvitalka: English texts.
// ui: interface strings, same keys as lang/uk.js.
// th, gr, bg, el: names of themes, element groups, backgrounds and elements, keyed by the ids used in index.html
//   (theme id, GR key, BG key; a picture element by its file name, a drawn element by "group.index").
// phr and start: ready-made greetings and starter-card texts per theme id, used when the greeting language is English.
// Anything missing here falls back to Ukrainian.
window.I18N=window.I18N||{};
I18N.en={
 ui:{
  docTitle:'Pryvitalka — Greeting Card Maker',
  appName:'Pryvitalka',
  metaDesc:'Greeting cards from ready-made backgrounds, decorations and your own photos. Design by CitsyArt.',
  langLabel:'Interface language',
  fmtLabel:'Card format',
  fmtStory:'Story 9:16',fmtPost:'Post 3:4',fmtSq:'Square 1:1',
  h1:'Choose a theme',
  lead:'Pick a theme or start with your own photo. Add a greeting and decorations, then send the card to your loved ones.',
  cont:'Continue editing',
  blankTile:'Your Photo',
  blankName:'From Scratch',
  blankDesc:'Your photo or picture as the background, then text and elements from every theme',
  instSum:'How to add Pryvitalka to your home screen and use it offline',
  instSumApp:'How to use it offline',
  instBtn:'Install Pryvitalka',
  instIos:'iPhone: open in Safari, tap Share (the square with an arrow pointing up), scroll down and choose “Add to Home Screen”.',
  instAndroid:'Android: open in Chrome, tap the ⋮ menu in the top right and choose “Install app” or “Add to Home screen”.',
  instOff1:'After the first visit with internet, Pryvitalka works offline too. But each theme’s pictures are saved on your device only when you open that theme online. So before a trip, or where the connection is weak, open the themes you need in advance.',
  instOff2:'Offline, backgrounds and elements that are not saved yet are marked with a cloud. They will load by themselves as soon as you are back online.',
  instPhotos:'Your photos never leave your device.',
  privSum:'Privacy & Analytics',
  priv1:'Your photos, texts and finished cards are processed only on your device: the card is made right in your browser and is never uploaded.',
  priv2:'To see whether Pryvitalka is useful, we collect anonymous usage statistics with GoatCounter: visits, which themes and interface language are chosen, how many cards are saved and shared, and how many times the app is installed. This data never includes your photos, texts or cards.',
  priv3:'GoatCounter uses no cookies and does not store IP addresses. Your IP address is used only briefly to determine your country and count unique visits. Along with the visits and actions listed above, the service records only general information such as browser, operating system, country, language and screen width. No ads.',
  priv4:'How GoatCounter handles data: <a href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noopener">goatcounter.com/help/privacy</a>',
  footCredit:'<b>Pryvitalka</b> · design by CitsyArt',
  copy:'The illustrations, backgrounds and elements belong to the artist. You are welcome to send and post your cards for personal use, but you may not sell them or use the artwork on its own.',
  back:'Back to themes',undo:'Undo',redo:'Redo',done:'Done',card:'Card',
  zoom:'Zoom',zout:'Zoom out',zfit:'Fit to screen',zin:'Zoom in',
  sheetT:'Your card is ready',close:'Close',pvAlt:'Finished card',fileFmt:'File format',
  pngD:'Best quality',jpgD:'Smaller, easier to send',
  saveTouch:'Save Image',saveDesk:'Save to Computer',share:'Share',
  menuLabel:'Element actions',
  tab_bg:'Background',tab_el:'Elements',tab_tx:'Text',tab_ph:'Photo',
  unlock:'Unlock',more:'More',up:'Bring forward',down:'Send backward',dupShort:'Duplicate',flipShort:'Flip',del:'Delete',
  ownPhoto:'Your Photo',otherPhoto:'Another Photo',fitCover:'Fill',fitContain:'Fit',
  hintContain:'The whole photo is visible. Choose a color for the empty space:',
  hintCover:'The photo fills the whole background; the edges are cropped.',
  color:'Color',ownColor:'Custom color',ownTextColor:'Custom text color',ownOlColor:'Custom outline color',
  fillsHead:'Color & Gradient',colorCenter:'Center color',colorFirst:'First color',colorEdge:'Edge color',colorSecond:'Second color',swap:'Swap colors',
  ft_solid:'Solid',ft_lin:'Top to bottom',ft_diag:'Diagonal',ft_rad:'From center',
  fill_white:'White',fill_cream:'Cream',fill_kalyna:'Kalyna (Viburnum)',fill_wsky:'Winter Sky',fill_snow:'Snow',fill_night:'Night',fill_dawn:'Dawn',fill_mint:'Mint',fill_lavender:'Lavender',fill_party:'Party',fill_love:'Love',fill_gold:'Gold',
  addText:'Add text',orPhrase:'Or choose a greeting',greetLang:'Greeting language',
  textLbl:'Text',font:'Font',size:'Size',al_left:'Left',al_center:'Center',al_right:'Right',
  outline:'Outline',olColor:'Outline color',auto:'Auto',thick:'Thickness',
  lineShape:'Text shape',cv_line:'Straight',cv_arc:'Arc',cv_wave:'Wave',bend:'Bend',waveH:'Wave height',waves:'Waves',
  moreText:'+ Add more text',
  pickPhoto:'Choose a photo from your device',photoPriv:'Your photo stays on your device and is never uploaded.',
  shape:'Shape',frame:'Frame',noFrame:'No frame',colFrame:'Colored frame',colFrameShort:'Color',
  sh_none:'Original',sh_arch:'Arch',sh_circle:'Circle',sh_rect:'Portrait',
  net:'No internet. Themes you have already opened on this device still work. Pictures with a cloud will load when you are back online.',
  offTile:'This picture isn’t saved on your device yet. Connect to the internet and it will load.',
  fileErr:'Couldn’t create the file',saved:'Card saved',rate:'Wait a second and try again',
  shareFail:'Couldn’t open the share menu. Save the card and send it as a file.',
  frameNo:'This button can’t save the file here',
  frameHint:'This view doesn’t let your device save the file with the button. Press and hold the card above and choose “Download image”. Or open Pryvitalka on the website, where the button works:',
  savedDl:'Card saved to Downloads',
  hintTouchAfter:'Can’t find the card? Look in Files → Downloads, or press and hold the image above to save it.',
  hintDeskAfter:'Can’t find the file in Downloads? Right-click the image and choose “Save image as…”.',
  sendApps:' “Share” opens your device’s share menu; the apps available there depend on your device.',
  hintDesk:'The file will be saved to your Downloads folder. Or right-click the image and choose “Save image as…”.',
  hintDeskShare:' “Share” opens the system share menu; the apps available there depend on your device.',
  hintIos:'The share menu will open: choose “Save Image” to add the card to Photos.',
  hintAndroid:'The card will be saved to your Downloads folder. Depending on your device, it may also appear in your Gallery or Photos app.',
  photoErr:'Couldn’t open this photo',copied:'Copied',installed:'Pryvitalka installed',
  kb:'KB',mb:'MB',dec:'.',
  paste:'Paste',addPhoto:'Add photo',chBg:'Change background',copyIt:'Copy',dup:'Duplicate',
  rot90:'Rotate 90°',rot0:'Straighten',flipH:'Flip horizontally',flipV:'Flip vertically',
  front:'Bring to front',backward:'Send to back',ctrHead:'Center on card',ctr_h:'Horizontal',ctr_v:'Vertical',ctr_c:'Both',
  opacity:'Opacity',resetSize:'Reset size',lock:'Lock',edtx:'Edit text',tstyle:'Font & color',reph:'Replace photo'
 },
 yourGreeting:'Your greeting',

 th:{
  ukr:{name:'Ukrainian Christmas',desc:'Carolers, the Didukh wheat sheaf, Petrykivka art and Ukrainian embroidery'},
  zyma:{name:'Winter Wonderland',desc:'Animals, snowmen and cozy winter'},
  ranok:{name:'Good Morning',desc:'Sunshine, daisies and a quiet dawn'},
  bday:{name:'Happy Birthday',desc:'Balloons, gifts and confetti'},
  love:{name:'Love',desc:'Hearts, ribbons and soft pink'},
  blank:{name:'From Scratch'}
 },
 gr:{
  ukr:'Ukrainian Christmas',petr:'Petrykivka Art',vysh:'Ukrainian Embroidery',nich:'Christmas Carol Night',
  zyma:'Winter Characters',dekor:'Winter Decorations',
  drd:'Party Decorations',drz:'Party Animals',drl:'Party People',
  rnd:'Cozy Morning',rnp:'Morning Characters',
  lvp:'Couples in Love',lvd:'Romantic Decorations',
  vikna:'Windows'
 },
 bg:{
  village:'Village',night:'Christmas Carol Night',wreath:'Wreath',smar:'Emerald',rowan:'Kalyna (Viburnum)',
  linen:'Linen',rush:'Rushnyk (Embroidered Towel)',redc:'Red Canvas',gold:'Gold',
  zyma:'Winter Wonderland',ranok:'Good Morning',ranokK:'Morning Room',domashnia:'Cozy Home',bday:'Happy Birthday',love:'Love'
 },
 el:{
  // Drawn elements: group.index
  'petr.0':'Flower','petr.1':'Bird','petr.2':'Branch','petr.3':'Kalyna (Viburnum) Berries','petr.4':'Star','petr.5':'Snowflake',
  'vysh.0':'Rose','vysh.1':'Diamond','vysh.2':'Fir Tree','vysh.3':'Snowflake','vysh.4':'Heart','vysh.5':'Border',
  'nich.0':'Christmas Carolers’ Star','nich.1':'Didukh','nich.2':'Moon','nich.3':'Cottage','nich.4':'Bauble','nich.5':'Stars',
  // Ukrainian Christmas
  'koliadnyk-iz-zirkoiu':'Caroler with a Star','koliadnyk-z-torboiu':'Caroler with a Bag','shchedrivnytsia':'Ukrainian New Year Caroler',
  'divchynka-u-vyshyvantsi':'Girl in a Vyshyvanka (Embroidered Shirt)','divchynka-z-kosoiu':'Girl with a Braid','khlopchyk-z-bubnom':'Boy with a Tambourine',
  'tserkva-v-snihu':'Church in the Snow','kozlyk-u-vbranni':'Christmas Caroling Goat','kozlyk-z-bantom':'Goat with a Bow',
  'solomiana-lialka':'Straw Doll','didukh':'Didukh (Wheat Sheaf)','didukh-z-bantom':'Didukh with a Bow',
  'yanhol-iz-zirkoiu':'Angel with a Star','yanholiatko-z-likhtarykom':'Little Angel with a Lantern',
  // Winter characters
  'snihovyk-z-hilochkamy':'Snowman with Twig Arms','snihovyk-usmikhnenyi':'Smiling Snowman','zaichyk-u-sharfi':'Bunny in a Scarf',
  'lysychka-v-sharfi':'Fox in a Scarf','oleniatko-v-sharfi':'Fawn in a Scarf','bilochka-z-shyshkoiu':'Squirrel with a Pine Cone',
  'snihur-na-hiltsi':'Bullfinch on a Berry Branch','dvoie-snihuriv':'Two Bullfinches',
  'hnom-z-likhtarem':'Gnome with a Lantern','hnom-z-vohnykom':'Gnome with a Little Light','hnom-z-podarunkom':'Gnome with a Gift',
  'hnom-z-yalynkoiu':'Gnome with a Christmas Tree','hnom-vitaietsia':'Waving Gnome',
  'kit-z-podarunkom':'Cat with a Gift','koshenia-z-dzvinochkom':'Kitten with a Bell','yolskyi-kit':'Yule Cat',
  // Winter decorations
  'hirlianda':'String Lights','yalynova-hilka':'Fir Branch with Cone and Berries','burulky':'Icicles',
  'snizhynka-velyka':'Large Snowflake','snizhynka-mala':'Small Snowflake','snizhnyi-vykhor':'Snow Swirl with Sparkles',
  'bant':'Bow on Fir Branches','hilochka-z-yahodamy':'Red Berry Sprig','moroznyi-vizerunok':'Frost Corner Pattern',
  'shyshky':'Pine Cones on a Fir Branch','likhtar-iz-shyshkoiu':'Lantern with a Pine Cone','likhtar-z-yahodamy':'Lantern with Berries',
  'yalynka-v-snihu':'Snowy Fir Tree','khatynka-v-snihu':'Snowy Cottage','sanchata-z-pledom':'Sled with a Blanket',
  'rukavychky':'Mittens','horniatko-kakao':'Mug of Cocoa','snihova-kuchuhura':'Snowdrift',
  // Party decorations
  'tort-zi-svichkamy':'Cake with Candles','povitriani-kulky-iz-zirkoiu':'Balloons with a Star-Shaped Balloon','podarunky-z-bantamy':'Gifts with Bows',
  'benhalskyi-vohnyk':'Sparkler','buket-pivonii':'Peony Bouquet','kapkeik-iz-vyshneiu':'Cherry Cupcake',
  'kelykhy-shampanskoho':'Champagne Glasses','sviatkovyi-kovpachok':'Party Hat','korona':'Crown',
  'okuliary-sertsia':'Heart-Shaped Glasses','rozhevyi-bant':'Pink Bow','hirlianda-z-praportsiv':'Bunting',
  'lodianyky-i-makarony':'Lollipops and Macarons','korobka-solodoshchiv':'Box of Sweets','khlopavka-z-konfeti':'Confetti Popper',
  // Party animals
  'koshenia-z-podarunkom':'Kitten with a Gift','tsutsenia-z-kulkamy':'Puppy with Balloons','panda-z-tortom':'Panda with a Cake',
  'linyvets-iz-kapkeikom':'Sloth with a Cupcake','iedynorih-iz-podarunkom':'Unicorn with a Gift','dynozavryk-iz-podarunkom':'Little Dino with a Gift',
  // Party people
  'divchynka-z-podarunkom':'Girl with a Gift','khlopchyk-iz-podarunkom':'Boy with a Gift','babusia-z-tortom':'Grandma with a Cake',
  'didus-iz-podarunkom':'Grandpa with a Gift','divchyna-v-chervonii-sukni-z-buketom':'Woman in a Red Dress with Flowers',
  'zhinka-u-vechirnii-sukni-z-kelykhom':'Woman in an Evening Gown with a Champagne Glass','cholovik-iz-troiandoiu':'Man with a Rose',
  'cholovik-u-kostiumi-z-buketom':'Man in a Suit with Flowers',
  // Cozy morning
  'vikno-z-firankamy':'Window with Curtains','vikno':'Window',
  'kava-z-sertsem':'Coffee with Heart Latte Art','chai-iz-lymonom':'Tea with Lemon','usmikhnene-sontse':'Smiling Sun','kruasan':'Croissant',
  'med-iz-romashkamy':'Honey with Daisies','mlyntsi-z-iahodamy':'Pancakes with Berries','myska-z-iahodamy':'Bowl of Berries',
  'buket-romashok-i-voloshok':'Daisy and Cornflower Bouquet','buket-tiulpaniv':'Tulip Bouquet','hlechyk-iz-polovymy-kvitamy':'Jug of Wildflowers',
  'hlechyk-iz-romashkamy':'Jug of Daisies','koshyk-iz-romashkamy':'Basket of Daisies','hilochka-romashok':'Daisy Sprig','romashka':'Daisy',
  'pomaranchevyi-metelyk':'Orange Butterfly','blakytnyi-metelyk':'Blue Butterfly','bdzhilka':'Little Bee',
  'synychka-na-hiltsi':'Titmouse on a Branch','shpakivnia-z-kvitamy':'Birdhouse with Flowers','kartatyi-pled':'Plaid Blanket',
  'ptashka-z-tablychkoiu-dobroho-ranku':'Bird with a “Good Morning” Sign',
  'blakytne-sertse':'Blue Heart','zhovte-sertse':'Yellow Heart','chervone-sertse':'Red Heart','zelene-sertse':'Green Heart',
  'rozheve-sertse':'Pink Heart','fioletove-sertse':'Purple Heart',
  // Morning characters
  'divchyna-v-khalati-z-kavoiu':'Woman in a Robe with Coffee','khlopets-u-pizhami-z-kavoiu':'Man in Pajamas with Coffee',
  'babusia-z-chaiem':'Grandma with Tea','didus-iz-hazetoiu-i-kavoiu':'Grandpa with a Newspaper and Coffee',
  'kotyk-u-sharfi-z-kavoiu':'Cat in a Scarf with Coffee','tsutsenia-pozikhaie':'Yawning Puppy','sova-z-kavoiu':'Owl with Coffee',
  'izhachok-iz-romashkoiu':'Hedgehog with a Daisy','synychka-spivaie':'Singing Titmouse','linyvets-u-pledi-z-kavoiu':'Sloth Wrapped in a Blanket with Coffee',
  // Couples in love
  'zakokhana-para':'Couple in Love','vedmedyky-iz-sertsem':'Teddy Bears with a Heart','zakokhani-kotyky':'Cats in Love',
  'holuby-z-troiandamy':'Doves with Roses','kupidon':'Cupid','vedmedyk-iz-sertsem':'Teddy Bear with a Heart',
  // Romantic decorations
  'troianda-z-bantom':'Rose with a Bow','buket-troiand':'Rose Bouquet','konvert-iz-sertsem':'Envelope with a Heart',
  'zoloti-sertsia':'Golden Hearts','tsukerky-v-korobtsi-sertsi':'Heart-Shaped Box of Chocolates','kelykhy-z-troiandoiu':'Glasses with a Rose',
  'zamok-i-kliuchyk':'Lock and Key','kulky-sertsia':'Heart-Shaped Balloons','potsilunky':'Kisses','peliustky-troiand':'Rose Petals',
  'strichka-sertse':'Heart-Shaped Ribbon','zolotyi-shleif-iz-sertsem':'Golden Trail with a Heart'
 },
 phr:{
  ukr:['Merry Christmas!','Happy New Year!','Blessed Christmas!','Christ is born!','Peace, warmth and light','Happy Holidays to my loved ones!','May your wishes come true'],
  zyma:['Happy New Year!','Wishing you a magical winter!','Wishing you warmth and comfort','May your days be filled with magic','Happy holidays!'],
  ranok:['Good morning!','Have a great day!','Greet the day with a smile','Coffee, sunshine and you','Big hugs'],
  bday:['Happy Birthday!','Joy, love and wonder','May your dreams come true','Have a wonderful day!','Big hugs'],
  love:['I love you','You have my heart','Together forever','Happy Valentine’s Day!','Big hugs'],
  blank:['Happy New Year!','Happy Birthday!','I love you','Good morning!','Big hugs','Thank you']
 },
 start:{
  ukr:['Merry Christmas!','May the star guide you home'],
  zyma:['Happy New\nYear!','May your days be\nfilled with magic','Happy New Year!'],
  ranok:['Good\nmorning!','Have a great day'],
  bday:['Happy\nBirthday!','Joy, love and wonder'],
  love:['I love\nyou','You have my heart']
 }
};
