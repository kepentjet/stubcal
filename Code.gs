const MODEL = 'gemini-3.5-flash-lite';
const VIESHOW = 'https://www.vscinemas.com.tw/vsweb/film/';
const DEFAULT_REMINDERS = [30];
const MAX_IMAGES = 4;

// Google Maps listing name plus address, so the link opens the right place
const HSR = {
  '南港': 'Nangang, No. 313, Section 1, Nangang Rd, Nangang District, Taipei City 115',
  '台北': 'HSR Taipei Station, No. 3, Beiping W Rd, Zhongzheng District, Taipei City 100',
  '板橋': 'Banqiao, No. 7, Section 2, Xianmin Blvd, Banqiao District, New Taipei City 220',
  '桃園': 'Taoyuan HSR station, Zhongli District, Taoyuan City 320',
  '新竹': 'Hsinchu, No. 6, Gaotie 7th Rd, Zhubei City, Hsinchu County 302',
  '苗栗': 'THSR Miaoli Station, No. 268, Gaotie 3rd Rd, Houlong Township, Miaoli County 356',
  '台中': 'Taiwan High Speed Rail Taichung Station, No. 8, Zhanqu 2nd Rd, Wuri District, Taichung City 414',
  '彰化': 'Changhua, No. 99, Section 2, Zhanqu Rd, Tianzhong Township, Changhua County 520',
  '雲林': 'Yunlin, No. 301, Zhanqian E Rd, Huwei Township, Yunlin County 632',
  '嘉義': 'Chiayi, No. 168, Gaotie W Rd, Taibao City, Chiayi County 612',
  '台南': 'Tainan, No. 100, Guiren Blvd, Guiren District, Tainan City 711',
  '左營': 'Taiwan High Speed Rail Zuoying Station, No. 105, Gaotie Rd, Zuoying District, Kaohsiung City 813'
};
// TRA stations that differ from "<name> Station"
const TRA = { '板橋': HSR['板橋'], '南港': HSR['南港'], '台北': 'Taipei Main Station' };

// By chain, then by the branch name printed on the ticket ('|' separates other spellings)
const CINEMAS = {
  VieShow: {
    '信義': 'Vieshow Cinemas Xinyi, No. 20, Songshou Rd, Xinyi District, Taipei City 110',
    '南港': 'Vieshow Cinemas Nangang LaLaport, 5F, No. 131, Jingmao 2nd Rd, Nangang District, Taipei City 115',
    '京站': 'Vieshow Cinemas Taipei Qsquare, 5F, No. 209, Section 1, Shimin Blvd, Datong District, Taipei City 103',
    '西門': 'Vieshow Cinemas Taipei Ximen, 8F-11F, No. 52, Hanzhong St, Wanhua District, Taipei City 108',
    '裕隆城': 'Vieshow Cinemas Xindian Yulon City, 7F, No. 70, Section 3, Zhongxing Rd, Xindian District, New Taipei City 231',
    '板橋': 'Vieshow Cinemas Banqiao Mega City, 10F, No. 28, Xinzhan Rd, Banqiao District, New Taipei City 220',
    '中和': 'Vieshow Cinemas Global Mall Zhonghe, 4F, No. 122, Section 3, Zhongshan Rd, Zhonghe District, New Taipei City 235',
    '林口': 'Vie Show Cinemas Linkou Mitsui Outlet Park, 3F, No. 356, Section 1, Wenhua 3rd Rd, Linkou District, New Taipei City 244',
    '統領': 'Vie Show Cinemas Taoyuan Tonlin, 9F, No. 61, Zhongzheng Rd, Taoyuan District, Taoyuan City 330',
    '桃知道': 'Vieshow Cinemas Taoyuan Geleven Plaza, 4F, No. 301, Nanping Rd, Taoyuan District, Taoyuan City 330',
    '新竹大遠百': 'Vie Show Cinemas Hsinchu FE21, 8F, No. 323, Xida Rd, East District, Hsinchu City 300',
    '巨城': 'Vie Show Cinemas Hsinchu Big City, 4F-3, No. 176, Minquan Rd, East District, Hsinchu City 300',
    '頭份|尚順': 'Vie Show Cinemas Toufen Shang Shun Mall, 7F, No. 8, Yule St, Toufen City, Miaoli County 351',
    '台中大遠百': 'Vie Show Cinemas Taichung Top City, 13F, No. 251, Section 3, Taiwan Blvd, Xitun District, Taichung City 407',
    'ifg|遠雄廣場': 'Vieshow Cinemas Taichung iFG, 4F, No. 186, Section 4, Fuxing Rd, East District, Taichung City 401',
    '台南大遠百': 'Vieshow Cinemas Tainan FE21, 5F, No. 60, Gongyuan Rd, West Central District, Tainan City 700',
    'focus': 'Vieshow Cinemas Tainan Focus, 11F, No. 166, Zhongshan Rd, West Central District, Tainan City 700',
    '南紡': 'Vieshow Cinemas Tainan T.S. Mall, 5F, No. 366, Section 1, Zhonghua E Rd, East District, Tainan City 701',
    '高雄大遠百': 'Vieshow Cinemas Kaohsiung FE21, 13F, No. 21, Sanduo 4th Rd, Lingya District, Kaohsiung City 802',
    '花蓮|新天堂': 'Vieshow Cinemas Hualien Paradise, 3F, No. 503, Section 1, Nanbin Rd, Ji\'an Township, Hualien County 973'
  },
  Showtime: {
    '大巨蛋': 'Showtime Cinemas Taipei Dome, 2F, No. 105, Guangfu S Rd, Xinyi District, Taipei City 110',
    '欣欣': 'Showtime Cinemas Shin Shin, No. 247, Linsen N Rd, Zhongshan District, Taipei City 104',
    '土城': 'Showtime Cinemas Tucheng, No. 210, Section 2, Xuefu Rd, Tucheng District, New Taipei City 236',
    '樹林': 'Showtime Cinemas Shulin, No. 40-6, Shuxin Rd, Shulin District, New Taipei City 238',
    '站前': 'Showtime Cinemas Taichung Station, No. 76, Nanjing Rd, East District, Taichung City 401',
    '文心': 'Showtime Cinemas Taichung Wenxin, 7F-8F, No. 289, Wenxin South Rd, Nantun District, Taichung City 408',
    '麗寶': 'Showtime Cinemas Taichung Lihpao, 3F, No. 181, Section 2, Yuemei E Rd, Houli District, Taichung City 421',
    '嘉義': 'Showtime Cinemas Chiayi, No. 299, Wenhua Rd, West District, Chiayi City 600',
    '基隆': 'Showtime Cinemas Keelung, No. 177, Xin 1st Rd, Keelung City',
    '花蓮': 'Showtime Cinemas Hualien, No. 69, Guolian 5th Rd, Hualien City, Hualien County 970',
    '台東': 'Showtime Cinemas Taitung, No. 93, Xinsheng Rd, Taitung City, Taitung County 950',
    '北港': 'Showtime Cinemas Beigang, 2F, No. 101, Huanan Rd, Beigang Township, Yunlin County 651',
    '仁德': 'Showtime Cinemas Tainan Rende, 2F, No. 759, Section 3, Datong Rd, Rende District, Tainan City 717',
    '岡山': 'Showtime Cinemas Gangshan, 4F, No. 2, Lane 1, Jie\'an Rd, Gangshan District, Kaohsiung City 820',
    '夢時代': 'Showtime Cinemas Kaohsiung Dream Mall, 8F, No. 789, Zhonghua 5th Rd, Qianzhen District, Kaohsiung City 806'
  },
  Ambassador: {
    '西門|大戲院': 'Ambassador Theatre Ximen, No. 88, Chengdu Rd, Wanhua District, Taipei City 108',
    '長春': 'Ambassador Theatres Changchun, No. 176, Changchun Rd, Zhongshan District, Taipei City 104',
    '新莊|晶冠': 'Ambassador Theatres Xinzhuang Crown, 3F-4F, No. 66, Wugong Rd, Xinzhuang District, New Taipei City 242',
    '林口|昕境': 'Ambassador Theatres Linkou, 4F, No. 2, Lane 402, Section 1, Wenhua 3rd Rd, Linkou District, New Taipei City 244',
    '淡水|禮萊': 'Ambassador Theatres Tamsui, No. 2, Section 1, Zhongzheng Rd, Tamsui District, New Taipei City 251',
    '八德': 'Ambassador Theatres Bade, 3F, No. 728, Section 1, Jieshou Rd, Bade District, Taoyuan City 334',
    '義大': 'Ambassador Theatres Kaohsiung E-Da, 3F, No. 12, Section 1, Xuecheng Rd, Dashu District, Kaohsiung City 840',
    'skm|草衙': 'Ambassador Theatres Kaohsiung SKM Park, 3F, No. 100, Zhongshan 4th Rd, Qianzhen District, Kaohsiung City 806',
    '屏東': 'Ambassador Theatres Pingtung Global Mall, 6F, No. 90, Ren\'ai Rd, Pingtung City, Pingtung County 900'
  },
  Miramar: {
    '大直|美麗華': 'Miramar Cinemas, 6F, No. 22, Jingye 3rd Rd, Zhongshan District, Taipei City 104'
  },
  in89: {
    '桃園': 'in89 Cinemax Taoyuan Station, No. 56, Zhongzheng Rd, Taoyuan District, Taoyuan City 330',
    '大里': 'in89 Cinemax Dali, Dali Art Plaza, Dali District, Taichung City',
    '豐原': 'in89 Cinemax Fengyuan, 5F, No. 500, Chenggong Rd, Fengyuan District, Taichung City 420',
    '嘉義': 'in89 Cinemax Chiayi, No. 328, Minzu Rd, East District, Chiayi City 600',
    '駁二|鹽埕': 'in89 Pier-2 Cinema, No. 5-1, Dayong Rd, Yancheng District, Kaohsiung City 803',
    '大立': 'in89 Cinemax Kaohsiung Talee, 9F, No. 57, Wufu 3rd Rd, Qianjin District, Kaohsiung City 801',
    '澎湖': 'in89 Cinemax Penghu, No. 158, Tonghe Rd, Magong City, Penghu County 880'
  }
};

// Fixed spellings so titles stay consistent. Other TRA stations use Gemini's reading.
const STATIONS = {
  '基隆': 'Keelung', '七堵': 'Qidu', '汐止': 'Xizhi', '南港': 'Nangang', '松山': 'Songshan', '台北': 'Taipei',
  '萬華': 'Wanhua', '板橋': 'Banqiao', '樹林': 'Shulin', '鶯歌': 'Yingge', '桃園': 'Taoyuan', '中壢': 'Zhongli',
  '竹北': 'Zhubei', '新竹': 'Hsinchu', '竹南': 'Zhunan', '苗栗': 'Miaoli', '豐原': 'Fengyuan', '台中': 'Taichung',
  '彰化': 'Changhua', '員林': 'Yuanlin', '雲林': 'Yunlin', '斗六': 'Douliu', '嘉義': 'Chiayi', '新營': 'Xinying',
  '台南': 'Tainan', '岡山': 'Gangshan', '新左營': 'Xinzuoying', '左營': 'Zuoying', '高雄': 'Kaohsiung',
  '鳳山': 'Fengshan', '屏東': 'Pingtung', '潮州': 'Chaozhou', '台東': 'Taitung', '池上': 'Chishang',
  '玉里': 'Yuli', '花蓮': 'Hualien', '蘇澳': "Su'ao", '羅東': 'Luodong', '宜蘭': 'Yilan', '礁溪': 'Jiaoxi',
  '頭城': 'Toucheng', '瑞芳': 'Ruifang'
};

// Order matters: the more specific name comes first
const TRAIN_NAMES = [['普悠瑪', 'Puyuma'], ['太魯閣', 'Taroko'], ['自強', 'Tze-Chiang'], ['莒光', 'Chu-Kuang'],
  ['復興', 'Fu-Hsing'], ['區間快', 'Fast Local Train'], ['區間', 'Local Train']];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Stubcal')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// Saved contacts, plus "other contacts" (people you've emailed)
function getContacts() {
  const found = {};
  const collect = people => (people || []).forEach(p => {
    const name = p.names && p.names[0] ? p.names[0].displayName : '';
    (p.emailAddresses || []).forEach(e => {
      const email = (e.value || '').toLowerCase();
      if (email && !found[email]) found[email] = { name: name, email: email };
    });
  });
  let token;
  do {
    const r = People.People.Connections.list('people/me', { personFields: 'names,emailAddresses', pageSize: 1000, pageToken: token });
    collect(r.connections);
    token = r.nextPageToken;
  } while (token);
  do {
    const r = People.OtherContacts.list({ readMask: 'names,emailAddresses', pageSize: 1000, pageToken: token });
    collect(r.otherContacts);
    token = r.nextPageToken;
  } while (token);
  return Object.values(found);
}

// Called by the page with one or more base64 JPEGs
function scanTicket(images) {
  const tickets = readTickets([].concat(images).slice(0, MAX_IMAGES));
  const usable = tickets.filter(t => !rejection(t));
  if (!usable.length) return { status: 'rejected', message: rejection(tickets[0]) };
  const drafts = groupTickets(usable).map(group => {
    const ticket = Object.assign({}, group[0], { group: group });
    if (ticket.type === 'MOVIE' && ticket.movieTitle) Object.assign(ticket, findFilm(stripFormat(ticket.movieTitle)));
    const draft = toDraft(ticket);
    draft.color = PropertiesService.getUserProperties().getProperty('COLOR_' + draft.kind) || '';
    return draft;
  });
  if (usable.length < tickets.length) drafts[0].problems.push('Skipped a non-reserved ticket.');
  // Always open the editor, so nothing is saved without a look
  return { status: 'review', drafts: drafts };
}

function rejection(t) {
  if ((t.type === 'TRA' || t.type === 'HSR') && t.nonReserved === 'yes') {
    return 'The ticket you scanned is a non-reserved ticket for ' + t.type + '.';
  }
  return '';
}

// Tickets that match in everything but the seat (and car) become one event
function groupTickets(tickets) {
  const groups = {};
  tickets.forEach((t, i) => {
    const what = t.type === 'MOVIE'
      ? [normalize(stripFormat(t.movieTitle || '')), t.chain, normalize(t.cinema || ''), String(t.hall || '').replace(/\W/g, '')]
      : [String(t.train || '').replace(/\W/g, ''), stationZh(t.fromZh), stationZh(t.toZh)];
    // Without a date, time and title or train number there's nothing safe to match on
    const known = t.type !== 'UNKNOWN' && t.date && t.startTime && what[0];
    const key = known ? [t.type, t.date, t.startTime].concat(what).join('|') : 'ticket ' + i;
    (groups[key] = groups[key] || []).push(t);
  });
  return Object.values(groups);
}

function getReminders() {
  const saved = PropertiesService.getUserProperties().getProperty('REMINDERS');
  return saved ? JSON.parse(saved) : DEFAULT_REMINDERS;
}

function cleanReminders(list) {
  return [...new Set(list.map(Number))].filter(m => m >= 5 && m <= 40320).slice(0, 5);
}

// Minutes before the event. Calendar allows 5 popups, each 5 minutes to 4 weeks.
function saveReminders(list) {
  const clean = cleanReminders(list);
  PropertiesService.getUserProperties().setProperty('REMINDERS', JSON.stringify(clean));
  return clean;
}

function readTickets(images) {
  const key = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!key) throw new Error('Add GEMINI_API_KEY under Project Settings > Script properties.');

  const prompt = [
    'Read this Taiwanese ticket: TRA (台鐵), HSR (高鐵) or a cinema ticket (威秀 VieShow, 秀泰 Showtime, 國賓 Ambassador, 美麗華 Miramar, in89 豪華).',
    'chain: the cinema chain (cinema tickets only). Use Other for any other chain.',
    'There may be several tickets, in one photo or across photos. Return one entry for each ticket whose details are clearly visible.',
    'Skip a ticket that is mostly hidden behind another. Never combine details from different tickets.',
    'Copy only what is printed. Use an empty string for anything you cannot read clearly. Never guess.',
    'type: TRA, HSR, MOVIE or UNKNOWN.',
    'date: the travel or screening date (not the purchase date) as YYYY-MM-DD. If it uses the ROC calendar, add 1911.',
    'startTime, endTime: 24h HH:MM. For trains these are departure and arrival.',
    'nonReserved: yes if an HSR ticket says 自由座, or a TRA ticket prints no train number and departure time. Otherwise no.',
    'trainType: TRA train type exactly as printed in Chinese, e.g. 自強, 區間.',
    'from, to: station names in English, e.g. Taipei, Hsinchu, Zuoying.',
    'fromZh, toZh: departure and arrival stations in Chinese without the 站 suffix.',
    'movieTitle: as printed. cinema: full branch name as printed, in Chinese.',
    'train, car: train number and car number (trains only).',
    'hall, row: cinema hall and seat row (cinema only). seat: seat number as printed, e.g. 9D or 12.'
  ].join('\n');

  const fields = ['type', 'date', 'startTime', 'endTime', 'from', 'to', 'fromZh', 'toZh', 'movieTitle', 'chain', 'cinema', 'nonReserved', 'trainType', 'train', 'car', 'hall', 'row', 'seat'];
  const properties = {};
  fields.forEach(f => properties[f] = { type: 'string' });
  properties.type.enum = ['TRA', 'HSR', 'MOVIE', 'UNKNOWN'];
  properties.nonReserved.enum = ['yes', 'no'];
  properties.chain.enum = ['VieShow', 'Showtime', 'Ambassador', 'Miramar', 'in89', 'Other', 'None'];

  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent';
  const request = {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-goog-api-key': key },
    muteHttpExceptions: true,
    payload: JSON.stringify({
      contents: [{ parts: images.map(data => ({ inline_data: { mime_type: 'image/jpeg', data: data } })).concat({ text: prompt }) }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseJsonSchema: {
          type: 'object',
          properties: { tickets: { type: 'array', items: { type: 'object', properties: properties, required: fields } } },
          required: ['tickets']
        }
      }
    })
  };
  let res = UrlFetchApp.fetch(url, request);
  if ([429, 500, 503].indexOf(res.getResponseCode()) >= 0) { // busy, so try once more
    Utilities.sleep(2000);
    res = UrlFetchApp.fetch(url, request);
  }
  const code = res.getResponseCode();
  if (code === 429 || code === 503) throw new Error('Gemini is busy or out of quota. Try again in a minute.');
  if (code !== 200) throw new Error('Gemini ' + code + ': ' + res.getContentText().slice(0, 300));
  try {
    const list = JSON.parse(JSON.parse(res.getContentText()).candidates[0].content.parts[0].text).tickets;
    if (list.length) return list;
    const blank = {};
    fields.forEach(f => blank[f] = '');
    return [Object.assign(blank, { type: 'UNKNOWN' })];
  } catch (e) {
    console.warn('Gemini reply: ' + res.getContentText().slice(0, 500));
    throw new Error('Couldn\'t read the photo. Please try again.');
  }
}

// (數位)社群清算 -> 社群清算
function stripFormat(title) {
  return title.replace(/^\s*([（(][^）)]*[）)]\s*)+/, '');
}

// The value of the entry whose key appears in the text (longest key wins)
function lookup(table, text) {
  const key = Object.keys(table).filter(k => text.indexOf(k) >= 0).sort((a, b) => b.length - a.length)[0];
  return key ? table[key] : '';
}

// '' when the chain or branch isn't in the list
function cinemaLocation(chain, branch) {
  const text = String(branch || '').replace(/臺/g, '台').toLowerCase();
  const table = {};
  Object.entries(CINEMAS[chain] || {}).forEach(entry => entry[0].split('|').forEach(key => table[key] = entry[1]));
  return lookup(table, text);
}

function stationZh(name) {
  return String(name || '').replace(/臺/g, '台').replace(/站$/, '').trim();
}

// One event can hold several seats, e.g. "Car 4, Seat 27, 28" or "Studio 5 | Seat F7, F8"
function makeNotes(t) {
  const clean = v => String(v || '').replace(/[^A-Za-z0-9]/g, '');
  const places = (t.group || [t]).map(x => {
    const row = clean(x.row), seat = clean(x.seat);
    if (t.type !== 'MOVIE') return { where: clean(x.car) && 'Car ' + clean(x.car), seat: seat };
    // numbered rows ("10排5號") must not run together with the seat number
    if (/^\d+$/.test(row) && seat) return { where: 'Row ' + row, seat: seat };
    return { where: '', seat: row + seat };
  });
  let head;
  if (t.type === 'MOVIE') {
    const hall = clean(t.hall).replace(/^[A-Za-z]+(?=\d)/, '');
    head = hall && 'Studio ' + hall;
  } else {
    const found = TRAIN_NAMES.filter(n => (t.trainType || '').indexOf(n[0]) >= 0)[0];
    const name = t.type === 'TRA' ? (found ? found[1] : t.trainType) : '';
    head = [name, clean(t.train) && 'No. ' + clean(t.train)].filter(Boolean).join(' ');
  }
  return [head, seatText(places)].filter(Boolean).join(' | ');
}

function seatText(places) {
  const seats = {};
  places.forEach(p => {
    const list = seats[p.where] = seats[p.where] || [];
    if (p.seat && list.indexOf(p.seat) < 0) list.push(p.seat);
  });
  return Object.keys(seats).map(where => {
    const list = seats[where].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
    return [where, list.length && 'Seat ' + list.join(', ')].filter(Boolean).join(', ');
  }).filter(Boolean).join('; ');
}

// The reverse of makeNotes' first line
function parseNotes(line) {
  const parts = line.split(' | ');
  const body = parts[parts.length - 1];
  const places = [];
  body.split('; ').forEach(chunk => {
    const m = chunk.match(/^(?:((?:Car|Row) \w+), )?Seat (\w+(?:, \w+)*)$/);
    if (m) m[2].split(', ').forEach(seat => places.push({ where: m[1] || '', seat: seat }));
    else places.push(null);
  });
  if (places.indexOf(null) >= 0) return null;
  return { head: parts.length > 1 ? parts[0] : '', places: places };
}

// Adds the new seats to a saved event's notes. Returns null when there's nothing to add
// or the two aren't clearly the same train or screening.
function addSeats(saved, incoming) {
  const lines = String(saved || '').split('\n');
  const old = parseNotes(lines[0]), add = parseNotes(String(incoming || '').split('\n')[0]);
  if (!old || !add || old.head !== add.head) return null;
  const merged = [old.head, seatText(old.places.concat(add.places))].filter(Boolean).join(' | ');
  if (merged === lines[0]) return null;
  return [merged].concat(lines.slice(1)).join('\n');
}

function toDraft(t) {
  const isMovie = t.type === 'MOVIE';
  const isTrain = t.type === 'TRA' || t.type === 'HSR';
  const problems = [];
  if (!isMovie && !isTrain) problems.push('Couldn\'t tell what kind of ticket this is.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.date)) problems.push('Couldn\'t read the date.');
  if (!/^\d{2}:\d{2}$/.test(t.startTime)) problems.push('Couldn\'t read the start time.');
  if (isTrain && !/^\d{2}:\d{2}$/.test(t.endTime)) problems.push('Couldn\'t read the arrival time.');
  if (isTrain && (!t.from || !t.to || !t.fromZh)) problems.push('Couldn\'t read the stations.');
  if (isTrain && (t.group || [t]).some(x => !x.train || !x.car || !x.seat)) problems.push('Couldn\'t read the train, car or seat.');
  if (isMovie && (!t.movieTitle || !t.cinema)) problems.push('Couldn\'t read the movie title or cinema.');

  const movie = t.englishTitle || stripFormat(t.movieTitle || '');
  const fromZh = stationZh(t.fromZh);
  const from = STATIONS[fromZh] || t.from, to = STATIONS[stationZh(t.toZh)] || t.to;
  // An unrecognized ticket gets a blank title, which has to be filled in before saving
  const title = isMovie ? '[Movie] ' + movie : isTrain ? '[' + t.type + '] ' + (from || '') + ' > ' + (to || '') : '';

  let location = '';
  if (isMovie) {
    location = cinemaLocation(t.chain, t.cinema);
    if (!location) {
      location = t.cinema;
      if (t.cinema) problems.push('Please edit the location. No English name is saved.');
    }
  } else if (isTrain && fromZh) {
    location = (t.type === 'HSR' ? HSR[fromZh] : TRA[fromZh]) || from + ' Station';
  }

  if (isMovie) {
    if (/\p{Script=Han}/u.test(movie)) problems.push('Please enter the English title.');
    else if (t.unsure) problems.push('Please check the English title.');
    if (!t.runtime) problems.push('Please select runtime to create end time.');
  }

  let start = '', end = '';
  if (t.date && t.startTime) {
    start = t.date + 'T' + t.startTime;
    const s = toDate(start);
    let e;
    if (isMovie) {
      if (t.runtime) e = new Date(s.getTime() + t.runtime * 60000);
    } else if (t.endTime) {
      e = toDate(t.date + 'T' + t.endTime);
      if (e <= s) e = new Date(e.getTime() + 86400000); // arrives after midnight
    }
    if (e && !isNaN(e)) end = fromDate(e);
    // A misread year or month usually lands far from today
    if (!isNaN(s)) {
      const day = new Date(t.date + 'T00:00:00Z').toUTCString().slice(5, 16); // e.g. 30 Oct 2026
      if (t.date < fromDate(new Date()).slice(0, 10)) problems.push(day + ' is in the past.');
      else if ((s - new Date()) / 86400000 > 120) problems.push(day + ' is over 4 months away.');
    }
  }
  return { kind: t.type, title: title, location: location, start: start, end: end, details: isMovie || isTrain ? makeNotes(t) : '',
    needsRuntime: isMovie && !t.runtime, problems: problems };
}

// VieShow gives title and runtime. Wikipedia is the backup for the title only.
function findFilm(title) {
  let film = null, runtime = 0;
  try {
    const cache = CacheService.getScriptCache();
    const saved = cache.get('FILMS');
    if (saved) film = matchFilm(title, JSON.parse(saved));
    if (!film) { // nothing cached, or the film was listed since
      const films = fetchFilms();
      if (films.length) cache.put('FILMS', JSON.stringify(films), 6 * 3600);
      film = matchFilm(title, films);
    }
    if (film) runtime = parseRuntime(UrlFetchApp.fetch(VIESHOW + 'detail.aspx?id=' + film.id).getContentText());
  } catch (e) {
    console.warn('VieShow: ' + e);
  }
  const found = film && film.english ? { englishTitle: titleCase(film.english) } : wikipediaTitle(title);
  if (runtime) found.runtime = runtime;
  return found;
}

function fetchFilms() {
  const pages = ['index.aspx', 'index.aspx?p=2', 'index.aspx?p=3', 'index.aspx?p=4', 'coming.aspx'];
  const html = UrlFetchApp.fetchAll(pages.map(p => ({ url: VIESHOW + p, muteHttpExceptions: true })))
    .map(r => r.getContentText()).join('\n');
  return parseFilms(html);
}

function parseFilms(html) {
  const pattern = /<h2>\s*<a href="detail\.aspx\?id=(\d+)">([^<]*)<\/a>\s*<\/h2>\s*(?:<h3>([^<]*)<\/h3>)?/g;
  const films = [];
  let m;
  while ((m = pattern.exec(html))) films.push({ id: m[1], zh: m[2], english: (m[3] || '').trim() });
  return films;
}

function wikipediaTitle(title) {
  try {
    const url = 'https://zh.wikipedia.org/w/api.php?action=query&format=json&generator=search&gsrlimit=3' +
      '&prop=langlinks&lllang=en&gsrsearch=' + encodeURIComponent(title);
    return pickTitle(title, JSON.parse(UrlFetchApp.fetch(url).getContentText()));
  } catch (e) {
    console.warn('Wikipedia: ' + e);
    return {};
  }
}

// Top search result. Unsure unless the Chinese title matches exactly.
function pickTitle(title, json) {
  const pages = Object.values((json.query || {}).pages || {}).sort((a, b) => a.index - b.index);
  const top = pages[0];
  if (!top || !top.langlinks) return {};
  return { englishTitle: top.langlinks[0]['*'].replace(/ \([^)]*film\)$/, ''),
    unsure: normalize(top.title) !== normalize(title) };
}

function normalize(s) {
  return s.toLowerCase().replace(/&[#a-z0-9]+;/g, '').replace(/[^\p{L}\p{N}]/gu, '');
}

// Matches the Chinese or English title. Only format labels may be left over,
// so a sequel never picks up the original's runtime.
function matchFilm(title, films) {
  const wanted = normalize(title);
  const labels = /^(imax|4dx|3d|2d|gc|muvie|atmos|titan|數位|中文版|英文版|日文版|版)*$/;
  let best = null, bestLength = 0;
  films.forEach(film => {
    [film.zh, film.english].map(normalize).forEach(name => {
      if (name && name.length > bestLength && wanted.includes(name) && labels.test(wanted.replace(name, ''))) {
        best = film;
        bestLength = name.length;
      }
    });
  });
  return best;
}

// VieShow writes English titles in capitals
function titleCase(s) {
  s = s.replace(/&amp;/g, '&').replace(/&#39;/g, "'");
  if (s !== s.toUpperCase()) return s;
  return s.toLowerCase()
    .replace(/(^|[\s\-(:：])(\p{L})/gu, (m, before, letter) => before + letter.toUpperCase())
    .replace(/(?<=[^:：] )(A|An|And|Of|The|In|On|To|For)(?= )/g, w => w.toLowerCase())
    .replace(/\b(Ii|Iii|Iv|Vi|Vii|Viii|Ix)\b/g, w => w.toUpperCase());
}

function parseRuntime(html) {
  const m = html.match(/片長：\s*<\/td>\s*<td>\s*(\d+)\s*時\s*(\d+)\s*分/);
  return m ? Number(m[1]) * 60 + Number(m[2]) : 0;
}

// Taiwan has no daylight saving, so +08:00 is safe
function toDate(local) { return new Date(local + ':00+08:00'); }
function fromDate(d) { return new Date(d.getTime() + 8 * 3600000).toISOString().slice(0, 16); }

function createEvent(d) {
  const start = toDate(d.start), end = toDate(d.end);
  if (!d.title || /^\[Movie\] *$/.test(d.title) || isNaN(start) || isNaN(end) || end <= start) throw new Error('Check the title and times.');

  const cal = CalendarApp.getDefaultCalendar();
  const link = 'https://calendar.google.com/calendar/r/day/' + d.start.slice(0, 10).split('-').map(Number).join('/');
  // The editor can override the defaults for one event
  const reminders = d.reminders ? cleanReminders(d.reminders) : getReminders();
  const guests = (d.guests || []).filter(g => /^[^@\s,]+@[^@\s,]+\.[^@\s,]+$/.test(g)).slice(0, 20);
  const summary = { guests: guests, title: d.title, start: d.start, end: d.end, location: d.location,
    details: d.details, reminders: reminders, color: d.color || '', link: link };

  const same = cal.getEvents(start, end).filter(ev =>
    ev.getTitle() === d.title && ev.getStartTime().getTime() === start.getTime())[0];
  if (same) { // a partner's ticket scanned later only adds its seat
    const notes = addSeats(same.getDescription(), d.details);
    if (notes) same.setDescription(notes);
    return Object.assign({ status: notes ? 'merged' : 'duplicate' }, summary, { details: notes || d.details });
  }

  const options = { location: d.location, description: d.details };
  if (guests.length) Object.assign(options, { guests: guests.join(','), sendInvites: true });
  const ev = cal.createEvent(d.title, start, end, options);
  if (d.color) ev.setColor(d.color); // '1' to '11'; empty keeps the calendar's color
  if (d.kind) PropertiesService.getUserProperties().setProperty('COLOR_' + d.kind, d.color || '');
  ev.removeAllReminders();
  reminders.forEach(m => ev.addPopupReminder(m));
  return Object.assign({ status: 'created', id: ev.getId() }, summary);
}

function undoEvent(id) {
  CalendarApp.getDefaultCalendar().getEventById(id).deleteEvent();
}
