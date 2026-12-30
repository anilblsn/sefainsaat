/** Ana sayfa hero slider videoları – dosyalar public/videos altında */
const VIDEO_BASE = `${process.env.PUBLIC_URL || ''}/videos`;

export const INTRO_VIDEOS = [
  { title: 'Evinpark Göktürk', file: '01-evinpark-gokturk.mp4' },
  { title: 'Evinpark Kadıköy', file: '02-evinpark-kadikoy.mp4' },
  { title: 'Evinpark Ada', file: '03-evinpark-ada.mp4' },
  { title: 'Evinpark Kemer', file: '04-evinpark-kemer.mp4' },
  { title: 'Evinpark Ataşehir', file: '05-evinpark-atasehir.mp4' },
  { title: 'Evinpark Çamlıca', file: '06-evinpark-camlica.mp4' },
  { title: 'Koru Rezidans', file: '07-koru-rezidans.mp4' },
  { title: 'İzzet Uğur Apartmanı', file: '08-izzet-ugur-apartmani.mp4' },
  { title: 'Evinpark Doğa', file: '09-evinpark-doga.mp4' },
  { title: 'Birlik Rezidans', file: '10-birlik-rezidans.mp4' },
].map(({ title, file }) => ({ title, src: `${VIDEO_BASE}/${file}` }));
