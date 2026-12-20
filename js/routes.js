// ---------- real routes per city ----------
// cityRoutes() → {loc: nearby places for suburban/local trains, far: long-distance destinations, all}. Replaces "the other game
// cities" in the auto timetable (tt.js ttBuild), the add-trip form, the train editor and the dashboard; coordinates go into GEO so
// the live map and distances work. Keyed by the theme name (relocated "Mysuru II" uses Mysuru's routes).
const ROUTES={
 Mysuru:{loc:['Bengaluru','Mandya','Chamarajanagar','Hassan','Arsikere'],far:['Chennai','Talguppa','Shivamogga','Mangaluru','Tirupati','Varanasi','Ajmer','Dharwad']},
 Goa:{loc:['Vasco da Gama','Thivim','Kulem','Karwar','Londa'],far:['Mumbai','Mangaluru','Ernakulam','Pune','Delhi','Bengaluru']},
 Shimla:{loc:['Kalka','Solan','Barog','Taradevi'],far:['Chandigarh','Delhi','Haridwar','Amritsar']},
 Jaisalmer:{loc:['Pokaran','Ramdevra','Phalodi','Jodhpur'],far:['Delhi','Jaipur','Bikaner','Ahmedabad','Howrah','Mumbai']},
 Shillong:{loc:['Guwahati','Kamakhya','Jagiroad','Lumding'],far:['Delhi','Howrah','Dibrugarh','Bengaluru','Chennai']},
 Mumbai:{loc:['Thane','Kalyan','Panvel','Virar','Karjat','Lonavala'],far:['Delhi','Howrah','Chennai','Bengaluru','Ahmedabad','Pune','Goa']},
 Amritsar:{loc:['Jalandhar','Beas','Tarn Taran','Attari','Pathankot'],far:['Delhi','Howrah','Mumbai','Jammu Tawi','Nanded','Saharsa']},
 Munnar:{loc:['Aluva','Ernakulam','Kottayam','Thrissur'],far:['Thiruvananthapuram','Chennai','Bengaluru','Mangaluru','Mumbai','Delhi']},
 Leh:{loc:['Nimmu','Khalsi','Kargil'],far:['Jammu Tawi','Udhampur','Chandigarh','Delhi']},
 Bengaluru:{loc:['Mysuru','Tumakuru','Hosur','Bangarapet','Ramanagara','Chikkaballapur'],far:['Chennai','Mumbai','Delhi','Howrah','Hyderabad','Ernakulam','Goa']}};
Object.assign(GEO,{Mandya:[12.52,76.9],Chamarajanagar:[11.92,76.94],Hassan:[13.0,76.1],Arsikere:[13.31,76.26],Chennai:[13.08,80.27],Talguppa:[14.22,74.89],Shivamogga:[13.93,75.57],
 Mangaluru:[12.87,74.88],Tirupati:[13.63,79.42],Varanasi:[25.32,82.99],Ajmer:[26.45,74.64],Dharwad:[15.46,75.01],'Vasco da Gama':[15.4,73.81],Thivim:[15.63,73.85],Kulem:[15.34,74.24],
 Karwar:[14.81,74.13],Londa:[15.47,74.51],Ernakulam:[9.98,76.29],Pune:[18.53,73.87],Delhi:[28.64,77.22],Kalka:[30.84,76.94],Solan:[30.91,77.1],Barog:[30.89,77.08],Taradevi:[31.07,77.15],
 Chandigarh:[30.7,76.8],Haridwar:[29.95,78.16],Pokaran:[26.92,71.92],Ramdevra:[27.01,71.92],Phalodi:[27.13,72.36],Jodhpur:[26.28,73.02],Jaipur:[26.92,75.79],Bikaner:[28.02,73.31],
 Ahmedabad:[23.03,72.6],Howrah:[22.58,88.34],Guwahati:[26.18,91.75],Kamakhya:[26.16,91.7],Jagiroad:[26.12,92.2],Lumding:[25.75,93.17],Dibrugarh:[27.47,94.91],Thane:[19.19,72.98],
 Kalyan:[19.24,73.13],Panvel:[18.99,73.12],Virar:[19.45,72.81],Karjat:[18.91,73.33],Lonavala:[18.75,73.41],Jalandhar:[31.33,75.58],Beas:[31.52,75.29],'Tarn Taran':[31.45,74.93],
 Attari:[31.6,74.6],Pathankot:[32.27,75.65],'Jammu Tawi':[32.71,74.87],Nanded:[19.15,77.31],Saharsa:[25.88,86.6],Aluva:[10.11,76.35],Kottayam:[9.59,76.52],Thrissur:[10.52,76.21],
 Thiruvananthapuram:[8.49,76.95],Nimmu:[34.19,77.33],Khalsi:[34.32,76.88],Kargil:[34.56,76.13],Udhampur:[32.92,75.14],Tumakuru:[13.34,77.1],Hosur:[12.74,77.83],Bangarapet:[12.99,78.18],
 Ramanagara:[12.72,77.28],Chikkaballapur:[13.43,77.73],Hyderabad:[17.39,78.49]});
function cityRoutes(){const r=ROUTES[THEMES[S.city%THEMES.length].name]||{loc:[],far:[]},here=cityName(S.city),f=a=>a.filter(n=>n!==here);const loc=f(r.loc),far=f(r.far);return {loc,far,all:loc.concat(far.filter(n=>!loc.includes(n)))}}
