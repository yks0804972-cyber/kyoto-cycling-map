
window.KYOTO_STATIONS = [
  // JR
  { name: '京都駅', company: 'JR', lines: '東海道本線・山陰本線・奈良線・東海道新幹線', area: '洛南', lat: 34.9855, lng: 135.7580 },
  { name: '二条駅', company: 'JR', lines: '山陰本線', area: '洛中', lat: 35.0107, lng: 135.7410 },
  { name: '円町駅', company: 'JR', lines: '山陰本線', area: '洛中', lat: 35.0185, lng: 135.7315 },
  { name: '嵯峨嵐山駅', company: 'JR', lines: '山陰本線', area: '洛西', lat: 35.0185, lng: 135.6810 },
  { name: '稲荷駅', company: 'JR', lines: '奈良線', area: '洛南', lat: 34.9670, lng: 135.7720 },
  { name: '東福寺駅', company: 'JR・京阪', lines: '奈良線・京阪本線', area: '洛東', lat: 34.9810, lng: 135.7720 },

  // 京都市営地下鉄
  { name: '五条駅', company: '地下鉄', lines: '烏丸線', area: '洛中', lat: 34.9950, lng: 135.7590 },
  { name: '四条駅', company: '地下鉄', lines: '烏丸線', area: '洛中', lat: 35.0035, lng: 135.7590 },
  { name: '烏丸御池駅', company: '地下鉄', lines: '烏丸線・東西線', area: '洛中', lat: 35.0104, lng: 135.7590 },
  { name: '丸太町駅', company: '地下鉄', lines: '烏丸線', area: '洛中', lat: 35.0175, lng: 135.7590 },
  { name: '今出川駅', company: '地下鉄', lines: '烏丸線', area: '洛北', lat: 35.0290, lng: 135.7590 },
  { name: '北大路駅', company: '地下鉄', lines: '烏丸線', area: '洛北', lat: 35.0440, lng: 135.7590 },
  { name: '二条城前駅', company: '地下鉄', lines: '東西線', area: '洛中', lat: 35.0142, lng: 135.7482 },
  { name: '東山駅', company: '地下鉄', lines: '東西線', area: '洛東', lat: 35.0090, lng: 135.7820 },
  { name: '蹴上駅', company: '地下鉄', lines: '東西線', area: '洛東', lat: 35.0090, lng: 135.7900 },
  { name: '三条京阪駅', company: '地下鉄', lines: '東西線', area: '洛東', lat: 35.0090, lng: 135.7720 },
  { name: '京都市役所前駅', company: '地下鉄', lines: '東西線', area: '洛中', lat: 35.0115, lng: 135.7680 },

  // 阪急
  { name: '京都河原町駅', company: '阪急', lines: '京都線', area: '洛中', lat: 35.0037, lng: 135.7680 },
  { name: '烏丸駅', company: '阪急', lines: '京都線', area: '洛中', lat: 35.0037, lng: 135.7595 },
  { name: '大宮駅', company: '阪急', lines: '京都線', area: '洛中', lat: 35.0035, lng: 135.7490 },
  { name: '西院駅', company: '阪急', lines: '京都線', area: '洛西', lat: 35.0030, lng: 135.7310 },
  { name: '桂駅', company: '阪急', lines: '京都線・嵐山線', area: '洛西', lat: 34.9790, lng: 135.7020 },
  { name: '嵐山駅', company: '阪急', lines: '嵐山線', area: '洛西', lat: 35.0030, lng: 135.6810 },

  // 京阪
  { name: '出町柳駅', company: '京阪・叡山', lines: '京阪鴨東線・叡山電鉄', area: '洛北', lat: 35.0305, lng: 135.7720 },
  { name: '神宮丸太町駅', company: '京阪', lines: '鴨東線', area: '洛東', lat: 35.0170, lng: 135.7720 },
  { name: '三条駅', company: '京阪', lines: '京阪本線・鴨東線', area: '洛東', lat: 35.0090, lng: 135.7720 },
  { name: '祇園四条駅', company: '京阪', lines: '京阪本線', area: '洛東', lat: 35.0037, lng: 135.7720 },
  { name: '清水五条駅', company: '京阪', lines: '京阪本線', area: '洛東', lat: 34.9955, lng: 135.7700 },
  { name: '七条駅', company: '京阪', lines: '京阪本線', area: '洛東', lat: 34.9890, lng: 135.7700 },
  { name: '伏見稲荷駅', company: '京阪', lines: '京阪本線', area: '洛南', lat: 34.9670, lng: 135.7700 },
  { name: '中書島駅', company: '京阪', lines: '京阪本線・宇治線', area: '洛南', lat: 34.9260, lng: 135.7610 },

  // 近鉄
  { name: '東寺駅', company: '近鉄', lines: '京都線', area: '洛南', lat: 34.9790, lng: 135.7530 },
  { name: '竹田駅', company: '近鉄・地下鉄', lines: '近鉄京都線・地下鉄烏丸線', area: '洛南', lat: 34.9560, lng: 135.7580 },

  // 嵐電
  { name: '嵐電嵯峨駅', company: '嵐電', lines: '嵐山本線', area: '洛西', lat: 35.0170, lng: 135.6810 },
  { name: '帷子ノ辻駅', company: '嵐電', lines: '嵐山本線・北野線', area: '洛西', lat: 35.0150, lng: 135.7010 },
  { name: '北野白梅町駅', company: '嵐電', lines: '北野線', area: '洛北', lat: 35.0270, lng: 135.7300 },

  // 叡山電鉄
  { name: '一乗寺駅', company: '叡山', lines: '叡山本線', area: '洛北', lat: 35.0440, lng: 135.7900 },
  { name: '修学院駅', company: '叡山', lines: '叡山本線', area: '洛北', lat: 35.0500, lng: 135.7900 },
  { name: '貴船口駅', company: '叡山', lines: '鞍馬線', area: '洛北', lat: 35.1070, lng: 135.7630 },
  { name: '鞍馬駅', company: '叡山', lines: '鞍馬線', area: '洛北', lat: 35.1100, lng: 135.7720 }
];
