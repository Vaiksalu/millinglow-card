export interface BrandBookChapter {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
}

export const BRAND_BOOK_CHAPTERS: BrandBookChapter[] = [
  { id: 'bb-cover', number: '00', shortTitle: 'Kaas ja olemus', title: 'Brändi olemus' },
  { id: 'bb-strategy', number: '01', shortTitle: 'Strateegia ja lugu', title: 'Strateegia, missioon, visioon ja väärtused' },
  { id: 'bb-logo', number: '02', shortTitle: 'Logo ja turvaala', title: 'Logosüsteem, geomeetria ja turvaala' },
  { id: 'bb-misuse', number: '03', shortTitle: 'Õige ja vale kasutus', title: 'Logo kasutusreeglid ja keelatud muudatused' },
  { id: 'bb-color', number: '04', shortTitle: 'Värvisüsteem', title: 'Värvisüsteem ja valgusspektrid (HEX · RGB · CMYK)' },
  { id: 'bb-typography', number: '05', shortTitle: 'Tüpograafia', title: 'Tüpograafia ja tekstihierarhia' },
  { id: 'bb-icons', number: '06', shortTitle: 'Ikoonisüsteem', title: 'Arhitektuurne jooneikoonide süsteem' },
  { id: 'bb-elements', number: '07', shortTitle: '60° Rombid', title: '60° Rombid, alammärgid ja graafilised elemendid' },
  { id: 'bb-imagery', number: '08', shortTitle: 'Foto ja liikumine', title: 'Fotograafia, materjalikeel ja liikumisreeglid' },
  { id: 'bb-voice', number: '09', shortTitle: 'Hääletoon ja tekstid', title: 'Hääletoon, sõnumid ja tekstinäidised' },
  { id: 'bb-applications', number: '10', shortTitle: 'Rakendused ja trükk', title: 'Rakendusnäited ja trükivalmidus' },
  { id: 'bb-web', number: '11', shortTitle: 'Veeb ja seadmed', title: 'Veebivisuaalid: desktop, tahvel, mobiil ja digikandjad' },
];

export const BRAND_PILLARS = [
  {
    index: '01',
    title: 'Looduslik harmoonia',
    summary: 'Valgus ei võitle pimedusega, vaid eksisteerib sellega tasakaalus.',
    detail:
      'Million Glow laeb päevavalgusest ja kiirgab öösel pehmet, elektrivaba järelhelendust — rikkumata tähistaevast ega öist looduskeskkonda.',
  },
  {
    index: '02',
    title: 'Materiaalne ausus',
    summary: 'Ehtne 1,0–1,6 mm mineraalkivi, mitte plastiline dekoor.',
    detail:
      'Päeval näeb pind välja nagu väärikas looduslik graniit- või kvartskrohv. Helendus sünnib mineraaliteradest endist, mitte pinnale kleebitud efektist.',
  },
  {
    index: '03',
    title: 'Tähistaeva hoidmine',
    summary: 'Rohkem tähti kui tänavalampe, null elektrijuhet.',
    detail:
      'Kestlik öödisain vähendab valgusreostust ja energiatarbimist. Valgus jõuab radadele, aedadesse ja fassaadidele sinna, kus elektrit ei ole vaja.',
  },
  {
    index: '04',
    title: 'Meeldejääv elamus',
    summary: 'Tooted, mis äratavad imetluse igas vanuses vaatajas.',
    detail:
      'Alates koduaia Firefly Stones kividest ja arhitektuursest fassaadikrohvist kuni tähistaeva turismi ja elamusradadeni Puglias ning mujal maailmas.',
  },
];

export const BRAND_ARCHITECTURE = [
  {
    code: 'MG-01',
    line: 'Million Glow Architectural',
    category: 'Fassaadi- ja soklikrohvid (M9 & M10)',
    grain: '1,00–1,60 mm mineraalfraktsioon',
    description:
      'Ilmastikukindel looduslik kivikrohv arhitektidele, arendajatele ja eramajadele. Päeval arhitektuurne mineraalpind, öösel tuhanded tähepunktid.',
  },
  {
    code: 'MG-02',
    line: 'Firefly Stones',
    category: 'Helendavad maastiku- ja dekoratiivkivid',
    grain: 'Aiad · Rajad · Terrassid · Sisekujundus',
    description:
      'Looduslikust valgusest laetavad kivid koduaedadesse, kõnniteedele, parkidesse ja veesilmade ümbrusse ilma kaablite või hoolduseta.',
  },
  {
    code: 'MG-03',
    line: 'Million Glow Experiences',
    category: 'Ööturism ja tähistaeva elamused',
    grain: 'Puglia · Looduspargid · Hotellid',
    description:
      'Kureeritud pimeduseturismi rajad, hotellide ööaiad ja avaliku ruumi installatsioonid, mis loovad miljoneid helendavaid hetki üle maailma.',
  },
];

export interface FullColorSpec {
  group: 'primary' | 'mineral' | 'phosphor';
  name: string;
  code: string;
  hex: string;
  rgb: string;
  cmyk: string;
  pantone: string;
  usage: string;
  share: string;
  darkText: boolean;
}

export const FULL_COLOR_SPECS: FullColorSpec[] = [
  {
    group: 'primary',
    name: 'Öösinine (Midnight)',
    code: 'MG-NIGHT',
    hex: '#101820',
    rgb: '16, 24, 32',
    cmyk: '85, 65, 50, 75',
    pantone: 'Pantone Black 6 C / RAL 5004',
    usage: 'Põhiline öötaust brändimaterjalidel, veebis, pakendil ja päevase fondi/logo tindina.',
    share: 'Põhitoon',
    darkText: false,
  },
  {
    group: 'primary',
    name: 'Sügav must (Obsidian)',
    code: 'MG-BLK',
    hex: '#050505',
    rgb: '5, 5, 5',
    cmyk: '75, 68, 67, 90',
    pantone: 'Pantone Black C / RAL 9005',
    usage: 'Maksimaalse kontrastiga öövaated, video- ja animatsioonitaustad ning trükimust.',
    share: 'Põhitoon',
    darkText: false,
  },
  {
    group: 'primary',
    name: 'Päevakivi (Biały 2)',
    code: 'MG-STONE',
    hex: '#F4F4F0',
    rgb: '244, 244, 240',
    cmyk: '3, 2, 5, 0',
    pantone: 'Warm Gray 1 C / RAL 9001',
    usage: 'Hele päevapind, näidiskaustad, kataloogilehed ja valguskiri tumedal taustal.',
    share: 'Põhitoon',
    darkText: true,
  },
  {
    group: 'primary',
    name: 'Puhas valge',
    code: 'MG-WHT',
    hex: '#FFFFFF',
    rgb: '255, 255, 255',
    cmyk: '0, 0, 0, 0',
    pantone: 'Trükipaber (Uncoated)',
    usage: 'Arved, kirjablanketid, monokroomne dokumentatsioon ja digikaardid.',
    share: 'Põhitoon',
    darkText: true,
  },
  {
    group: 'mineral',
    name: 'Czarny 0',
    code: 'MIN-01',
    hex: '#121315',
    rgb: '18, 19, 21',
    cmyk: '72, 65, 62, 82',
    pantone: 'Pantone 426 C',
    usage: 'Tume mineraalkrohv 1,0–1,6 mm, kaardipinnad tumedas režiimis.',
    share: 'Struktuur',
    darkText: false,
  },
  {
    group: 'mineral',
    name: 'Granit B',
    code: 'MIN-02',
    hex: '#3A3D40',
    rgb: '58, 61, 64',
    cmyk: '65, 56, 52, 42',
    pantone: 'Cool Gray 11 C / RAL 7016',
    usage: 'Graniidi ja vilgukivi baaskrohv, sekundaarne tekst ja raamjooned.',
    share: 'Struktuur',
    darkText: false,
  },
  {
    group: 'mineral',
    name: 'Szary 1',
    code: 'MIN-03',
    hex: '#8A8E93',
    rgb: '138, 142, 147',
    cmyk: '46, 36, 34, 6',
    pantone: 'Cool Gray 8 C / RAL 7040',
    usage: 'Neutraalne hall baastoon, metaandmed, tabelite alapealkirjad.',
    share: 'Struktuur',
    darkText: false,
  },
  {
    group: 'phosphor',
    name: 'Glow Cyan (PSB)',
    code: 'PSB-01',
    hex: '#38F2FF',
    rgb: '56, 242, 255',
    cmyk: '62, 0, 6, 0',
    pantone: 'Pantone 305 C (Digi)',
    usage: 'Põhiline helendusaktsent: M ja W märgid öötaustal, keskme täht päeval, peamised tegevusnupud.',
    share: 'Aktsent 10%',
    darkText: true,
  },
  {
    group: 'phosphor',
    name: 'Glow Green (PYG)',
    code: 'PYG-02',
    hex: '#3BFF8C',
    rgb: '59, 255, 140',
    cmyk: '64, 0, 68, 0',
    pantone: 'Pantone 3385 C (Digi)',
    usage: 'Kõrgeima järelhelendusega klassikaline mineraalroheline pigment loodus- ja aiaprojektides.',
    share: 'Aktsent 10%',
    darkText: true,
  },
  {
    group: 'phosphor',
    name: 'Glow Blue (PBL)',
    code: 'PBL-03',
    hex: '#6E8CFF',
    rgb: '110, 140, 255',
    cmyk: '62, 42, 0, 0',
    pantone: 'Pantone 2726 C (Digi)',
    usage: 'Sügav koobaltsinine ööspekter eksklusiivsetel fassaadidel ja arhitektuurinäidistel.',
    share: 'Aktsent 10%',
    darkText: false,
  },
];

export const LOGO_SIZE_SPECS = [
  {
    variant: 'Põhilogo (Horisontaalne)',
    minPrint: '28 mm laius',
    minDigital: '120 px laius',
    clearSpace: '1× tähe kõrgus (X)',
    bestUse: 'Veebipäis, visiitkaart, arve, kataloog, fassaadisilt',
  },
  {
    variant: 'Vertikaalne (Stacked)',
    minPrint: '20 mm laius',
    minDigital: '88 px laius',
    clearSpace: '1× tähe kõrgus (X)',
    bestUse: 'Näidistahvel, pakendikarp, kaustakaas, esitlusslaid',
  },
  {
    variant: 'Animatsioonistiil (GLO ★ ILLION)',
    minPrint: '26 mm laius',
    minDigital: '110 px laius',
    clearSpace: '0.75× keskmise tähe kõrgus',
    bestUse: 'Video lõppkaader, kampaaniaplakat, elamuskeskkond, digibänner',
  },
  {
    variant: 'Ikoon MG (Open Hex)',
    minPrint: '8 mm kõrgus',
    minDigital: '24 px kõrgus',
    clearSpace: '0.5× ikooni kõrgus',
    bestUse: 'Favicon, sotsiaalmeedia avatar, kivi-/silditempel, märgis',
  },
  {
    variant: 'Sõnamärk (Wordmark)',
    minPrint: '24 mm laius',
    minDigital: '100 px laius',
    clearSpace: '1× tähe kõrgus',
    bestUse: 'Näidiskausta selg, kitsas pakendiserv, jalus',
  },
];

export const TYPE_HIERARCHY = [
  {
    role: 'Esitluse pealkiri (H1)',
    font: 'Manrope SemiBold (600)',
    size: '36–48 px / 28–36 pt',
    lineHeight: '1.12',
    tracking: '-0.02em',
    sample: 'Looduslik kivikrohv päeval, miljon tähepunkti öösel.',
  },
  {
    role: 'Peatüki pealkiri (H2)',
    font: 'Manrope SemiBold (600)',
    size: '24–30 px / 18–22 pt',
    lineHeight: '1.2',
    tracking: '-0.015em',
    sample: 'Valgus, mis eksisteerib pimedusega harmoonias.',
  },
  {
    role: 'Loosung ja logotunnuslause',
    font: 'Montserrat Bold (700) · SUURTÄHED',
    size: '9–14 px / 7–10 pt',
    lineHeight: '1.4',
    tracking: '+0.22em',
    sample: 'AWAKE THE NIGHT · MILLION GLOW',
  },
  {
    role: 'Sildid ja ülasildid (Tags & Eyebrows)',
    font: 'Montserrat Bold (700) · SUURTÄHED (.font-brand-tag)',
    size: '10–11 px / 7.5–8.5 pt',
    lineHeight: '1.4',
    tracking: '+0.14em – +0.20em',
    sample: 'COLLECTION · SAMPLE KIT · PHYSICAL PROOF · PRO',
  },
  {
    role: 'Põhitekst (Body)',
    font: 'Manrope Regular (400)',
    size: '15–16 px / 9.5–10.5 pt',
    lineHeight: '1.65',
    tracking: '0em',
    sample: 'Me ühendame innovatsiooni, disaini ja looduse, et tuua valgus sinna, kus elektrit ei ole vaja.',
  },
  {
    role: 'Tehniline spetsifikatsioon ja numbrid',
    font: 'IBM Plex Mono Regular (400) · tabular-nums',
    size: '11–13 px / 8–9 pt',
    lineHeight: '1.5',
    tracking: '+0.04em',
    sample: 'M10 · 1,00–1,60 mm · 15 g/kg · PSB #38F2FF · €39',
  },
];

export const TONE_OF_VOICE_PRINCIPLES = [
  {
    title: 'Poeetiline, kuid konkreetne',
    description:
      'Räägime tähistaevast, imetlusest ja öisest harmooniast, kuid toetame iga lubaduse reaalse materjalifaktiga (1,0–1,6 mm mineraalkrohv, 0 W elekter).',
  },
  {
    title: 'Rahulik ja väärikas',
    description:
      'Väldime hüüumärkidega müügikisa ja agressiivseid allahindlusfraase. Million Glow kõlab nagu kaasaegne Põhjamaa arhitektuuristuudio.',
  },
  {
    title: 'Loodusega liidus',
    description:
      'Pimedus ei ole vaenlane, mida prožektoritega hävitada. Pimedus on lõuend, millele tähed ja mineraalid maalivad vaikse valguse.',
  },
  {
    title: 'Üheselt mõistetav ka rahvusvaheliselt',
    description:
      'Eesti- ja ingliskeelsed sõnumid kannavad täpselt sama rütmi, sobides nii kohalikule ehitajale kui rahvusvahelisele investorile ja arhitektile.',
  },
];

export const VOICE_COMPARISONS = [
  {
    good: 'Looduslik kivikrohv päeval, miljon tähepunkti öösel.',
    bad: 'ÜLIHELE NEON-EFEKTIGA KROHV SOODSA HINNAGA!!!',
    note: 'Rõhuta päeva-öö transformatsiooni ja materjali ehtsust.',
  },
  {
    good: 'Valgus ei võitle pimedusega, vaid eksisteerib sellega harmoonias.',
    bad: 'Valgustab kogu hoovi nagu tänavalamp ilma elektrita.',
    note: 'Ole aus järelhelenduse olemuse suhtes — see on maagiline orienteerumis- ja emotsioonivalgus, mitte prožektor.',
  },
  {
    good: 'To bring wonder back to the night.',
    bad: 'Next-gen disruptive luminescent surface solution.',
    note: 'Emotsionaalne, ajatu ja inimlik keel tehnilise kantseliidi asemel.',
  },
  {
    good: 'Mineraalfraktsioon 1,0–1,6 mm · PSB / PYG / PBL looduslik järelhelendus.',
    bad: 'Spetsiaalne maagiline salasegu igale seinale.',
    note: 'Arhitektid ja ehitajad usaldavad täpseid tehnilisi numbreid.',
  },
];

export const COPY_BANK = [
  {
    id: 'copy-investor',
    label: 'Investor & Kodulehe Hero (EN)',
    text: 'Mission: To bring wonder back to the night.\nVision: Create a million glowing moments around the world.',
  },
  {
    id: 'copy-hero-et',
    label: 'Kodulehe avatekst (ET)',
    text: 'Million Glow loob looduslikke helendavaid kivikrohve, Firefly Stones kive ja ööelamusi, mis muudavad pimeduse taas maagiliseks — täielikult ilma elektrita.',
  },
  {
    id: 'copy-architect',
    label: 'Arhitekti & B2B lühitutvustus (ET)',
    text: 'Million Glow M9 ja M10 mineraalkrohvid (1,0–1,6 mm) ühendavad loodusliku graniit- ja kvartskivi ning pikaajalise fotoluminestsentsi. Päeval väärikas fassaadipind, öösel valgusreostuseta tähistaevas.',
  },
  {
    id: 'copy-social',
    label: 'Sotsiaalmeedia bio (EN / ET)',
    text: 'Million Glow · Awake the Night.\nNatural luminous stone plaster & Firefly Stones. Zero electricity. Bringing wonder back to the night.',
  },
];

export const PRODUCTION_CHECKLIST = [
  {
    medium: 'Digitaalne ja veeb',
    files: 'SVG (vektor), PNG @2x/@3x läbipaistva taustaga',
    colorSpace: 'sRGB · HEX (#101820, #050505, #F4F4F0, #38F2FF)',
    rule: 'Staatilisel logol ära kasuta udust CSS drop-shadow efekti; helenduse pulss kuulub ainult brändianimatsiooni.',
  },
  {
    medium: 'Trükised ja näidiskaustad',
    files: 'SVG / PDF/X-4 (kõik tekstid kõverates)',
    colorSpace: 'CMYK · Pantone Black 6 C (#101820) või sügav must',
    rule: 'Matil paberil eelista #101820 öösinist tinti (#F4F4F0 taustal) või hõbedast/tsüaan fooliotrüki aktsenti tumedal kaanel.',
  },
  {
    medium: 'Näidistahvlid ja pakendid',
    files: 'Vektor-SVG (jooned ≥ 6,6 px skaalas)',
    colorSpace: 'Monokroom valge (#F4F4F0) või öösinine (#101820)',
    rule: 'Lisa alati krohvi seeria (M9/M10), fraktsioon (1,0–1,6 mm) ja helendustooni kood (PSB / PYG / PBL) IBM Plex Mono fondis.',
  },
  {
    medium: 'Video ja kineetiline graafika',
    files: '16:9 / 9:16 60 fps, taust #050505 või #101820',
    colorSpace: 'Rec.709 · tsüaan/roheline/sinine helendusspekter',
    rule: 'Kasuta M + W kokkutõmbe animatsiooni ja kerget hingavat helenduspulssi, lõppkaadris GLO ★ ILLION või Open Hex + AWAKE THE NIGHT.',
  },
];
