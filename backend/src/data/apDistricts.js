// Andhra Pradesh Districts Data (Post-2022 Reorganization - 26 Districts)
const apDistricts = [
  {
    name: 'Srikakulam',
    code: 'SKM',
    mandals: ['Srikakulam', 'Narasannapeta', 'Palakonda', 'Rajam', 'Tekkali', 'Etcherla', 'Amadalavalasa', 'Palasa', 'Kanchili', 'Kaviti', 'Bhamini', 'Laveru', 'Santhakaviti', 'Sarubujjili'],
  },
  {
    name: 'Vizianagaram',
    code: 'VZM',
    mandals: ['Vizianagaram', 'Bobbili', 'Salur', 'Parvathipuram', 'Cheepurupalli', 'Gajapathinagaram', 'Bheemunipatnam', 'Nellimarla', 'Srungavarapukota', 'Ramabhadrapuram', 'Dattirajeru', 'Jami'],
  },
  {
    name: 'Visakhapatnam',
    code: 'VSP',
    mandals: ['Visakhapatnam', 'Gajuwaka', 'Bheemunipatnam', 'Anakapalli', 'Narsipatnam', 'Chodavaram', 'Paderu', 'Araku Valley', 'Chintapalli', 'Sabbavaram', 'Kasimkota', 'Butchayyapeta'],
  },
  {
    name: 'Alluri Sitharama Raju',
    code: 'ASR',
    mandals: ['Paderu', 'Araku Valley', 'Chintapalli', 'G. Madugula', 'Hukumpeta', 'Koyyuru', 'Lambasingi', 'Munchingput', 'Ravikamatham', 'Rolugunta', 'Seethampeta', 'Dumbriguda'],
  },
  {
    name: 'Anakapalli',
    code: 'ANK',
    mandals: ['Anakapalli', 'Chodavaram', 'Narsipatnam', 'Payakaraopeta', 'Kasimkota', 'Nakkapalli', 'Rambilli', 'Golugonda', 'Ravipadu', 'Penugonda', 'Minumuluru', 'Butchayyapeta'],
  },
  {
    name: 'Kakinada',
    code: 'KKD',
    mandals: ['Kakinada Urban', 'Kakinada Rural', 'Peddapuram', 'Samalkot', 'Ramachandrapuram', 'Amalapuram', 'Razole', 'Mummidivaram', 'Mandapeta', 'Prathipadu', 'Gandepalle', 'Gollaprolu'],
  },
  {
    name: 'Konaseema Dr. B.R. Ambedkar',
    code: 'KNS',
    mandals: ['Amalapuram', 'Razole', 'Mummidivaram', 'Uppalaguptam', 'Allavaram', 'Mamidikuduru', 'P. Gannavaram', 'Ravulapalem', 'Draksharamam', 'Ramachandrapuram', 'Kothapeta', 'Sakhinetipalle'],
  },
  {
    name: 'East Godavari',
    code: 'EGL',
    mandals: ['Rajamahendravaram', 'Rajanagaram', 'Jagannadhapuram', 'Gokavaram', 'Korukonda', 'Rampachodavaram', 'Devipatnam', 'Addateegala', 'Yetapaka', 'Maredumilli', 'Kovvur', 'Nidadavole'],
  },
  {
    name: 'Eluru',
    code: 'ELR',
    mandals: ['Eluru', 'Jangareddigudem', 'Tanuku', 'Undi', 'Bhimavaram', 'Narsapur', 'Palakollu', 'Narasapuram', 'Kovvur', 'Chintalapudi', 'Denduluru', 'Kaikalur'],
  },
  {
    name: 'West Godavari',
    code: 'WGL',
    mandals: ['Bhimavaram', 'Narsapur', 'Palakol', 'Tadepalligudem', 'Akividu', 'Achanta', 'Bhimadole', 'Ganapavaram', 'Gopalapuram', 'Kamavarapukota', 'Mogalthur', 'Veeravasaram'],
  },
  {
    name: 'NTR District',
    code: 'NTR',
    mandals: ['Vijayawada Urban', 'Vijayawada Rural', 'Machilipatnam', 'Gudivada', 'Nuzvid', 'Tiruvuru', 'Pamarru', 'Nandigama', 'Avanigadda', 'Bantumilli', 'Movva', 'Kankipadu'],
  },
  {
    name: 'Krishna',
    code: 'KRS',
    mandals: ['Machilipatnam', 'Gudivada', 'Nuzvid', 'Gannavaram', 'Vuyyuru', 'Pamarru', 'Jaggayyapeta', 'Tiruvuru', 'Mylavaram', 'Nandigama', 'Kaikalur', 'Vissannapet'],
  },
  {
    name: 'Guntur',
    code: 'GNT',
    mandals: ['Guntur', 'Tenali', 'Mangalagiri', 'Ponnur', 'Narasaraopet', 'Sattenapalle', 'Piduguralla', 'Vinukonda', 'Macherla', 'Ongole', 'Chirala', 'Repalle'],
  },
  {
    name: 'Bapatla',
    code: 'BPL',
    mandals: ['Bapatla', 'Chirala', 'Ongole', 'Vetapalem', 'Addanki', 'Markapur', 'Giddalur', 'Kanigiri', 'Kandukur', 'Kondapi', 'Inkollu', 'Karamchedu'],
  },
  {
    name: 'Palnadu',
    code: 'PLN',
    mandals: ['Narasaraopet', 'Macherla', 'Piduguralla', 'Sattenapalle', 'Vinukonda', 'Gurazala', 'Dachepalle', 'Ipuru', 'Durgi', 'Macherla', 'Rentachintala', 'Karempudi'],
  },
  {
    name: 'Sri Potti Sriramulu Nellore',
    code: 'SPN',
    mandals: ['Nellore', 'Kavali', 'Gudur', 'Sullurpeta', 'Naidupet', 'Atmakur', 'Kovur', 'Alluru', 'Sangam', 'Venkatachalam', 'Podalakur', 'Bogole'],
  },
  {
    name: 'Prakasam',
    code: 'PKM',
    mandals: ['Ongole', 'Chirala', 'Markapur', 'Giddalur', 'Kanigiri', 'Addanki', 'Bapatla', 'Vetapalem', 'Inkollu', 'Kandukur', 'Santhamagaluru', 'Parchur'],
  },
  {
    name: 'Kurnool',
    code: 'KNL',
    mandals: ['Kurnool', 'Adoni', 'Nandyal', 'Yemmiganur', 'Dhone', 'Alur', 'Banaganapalle', 'Pattikonda', 'Krishnagiri', 'Mantralayam', 'Gudur', 'Nandavaram'],
  },
  {
    name: 'Nandyal',
    code: 'NDL',
    mandals: ['Nandyal', 'Allagadda', 'Srisailam', 'Atmakur', 'Bethamcherla', 'Kolimigundla', 'Mahanandi', 'Rudravaram', 'Gospadu', 'Dornipadu', 'Peapully', 'Bandi Atmakur'],
  },
  {
    name: 'Sri Sathya Sai',
    code: 'SSS',
    mandals: ['Puttaparthi', 'Dharmavaram', 'Hindupur', 'Penukonda', 'Kadiri', 'Madakasira', 'Rayadurg', 'Uravakonda', 'Guntakal', 'Tadipatri', 'Gorantla', 'Lepakshi'],
  },
  {
    name: 'Anantapur',
    code: 'ATP',
    mandals: ['Anantapur', 'Dharmavaram', 'Guntakal', 'Tadipatri', 'Kadiri', 'Hindupur', 'Penukonda', 'Rayadurg', 'Uravakonda', 'Gooty', 'Pamidi', 'Singanamala'],
  },
  {
    name: 'YSR Kadapa',
    code: 'YSR',
    mandals: ['Kadapa', 'Proddatur', 'Rajampet', 'Badvel', 'Pulivendula', 'Jammalamadugu', 'Mydukur', 'Vempalli', 'Rayachoti', 'Chinnamandem', 'Kodur', 'Kamalapuram'],
  },
  {
    name: 'Chittoor',
    code: 'CTR',
    mandals: ['Chittoor', 'Madanapalle', 'Tirupati', 'Punganur', 'Palamneru', 'Kuppam', 'Bangarupalyam', 'Vayalpadu', 'Thamballapalle', 'Srikalahasti', 'Nagari', 'Puttur'],
  },
  {
    name: 'Tirupati',
    code: 'TPT',
    mandals: ['Tirupati Urban', 'Tirupati Rural', 'Srikalahasti', 'Nagari', 'Puttur', 'Renigunta', 'Chandragiri', 'Pakala', 'Satyavedu', 'Sullurpeta', 'Naidupet', 'Tada'],
  },
  {
    name: 'Annamayya',
    code: 'ANM',
    mandals: ['Rajampet', 'Rayachoti', 'Madanapalle', 'Pileru', 'Obulavaripalle', 'Valmikipuram', 'Thamballapalle', 'Ramapuram', 'Nandalur', 'B. Kothakota', 'Kalikiri', 'Talupula'],
  },
  {
    name: 'Parvathipuram Manyam',
    code: 'PVM',
    mandals: ['Parvathipuram', 'Salur', 'Kurupam', 'Makkuva', 'Balijipeta', 'Jiyyammavalasa', 'Komarada', 'Pachipenta', 'Garugubilli', 'Seethampeta', 'Veeraghattam', 'Hiramandalam'],
  },
];

module.exports = apDistricts;
