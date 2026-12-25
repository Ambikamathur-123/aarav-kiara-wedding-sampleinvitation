import corner from '../public/art/corner.webp';import pink from '../public/art/pink.webp';import peach from '../public/art/peach.webp';import cream from '../public/art/cream.webp';import red from '../public/art/red.webp';
import paper from '../public/art/paper.webp';import palace from '../public/art/palace.webp';import sunset from '../public/art/sunset.webp';import mandap from '../public/art/mandap.webp';import garden from '../public/art/garden.webp';
import music from '../public/music.mp3';
export const art={corner,pink,peach,cream,red,paper,palace,sunset,mandap,garden,music};
export const WEDDING=new Date('2027-02-14T19:00:00+05:30');
export const MAPS='https://www.google.com/maps/dir/?api=1&destination=Umaid+Bhawan+Palace+Jodhpur';
const px=id=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1000`;
// Sample photos by Ankit Patel on Pexels. Swap in your own, e.g. '/photos/portrait.jpg'. The artwork shows if a photo cannot load.
export const gallery=[['Among old stone',8483803,palace],['Golden hour',8483808,sunset],['Desert romance',8483799,mandap],['Out in nature',8483805,garden],['By Gadisar Lake',8483801,peach],['Under the string lights',8483797,red],['A quiet moment',8483798,cream]].map(([title,id,fallback])=>({title,src:px(id),fallback}));
export const story=[['The First Hello','A shy smile, one ordinary evening, and a conversation neither wanted to end.',px(8483801),garden],['A Thousand Little Moments','Chai gone cold, long drives, and jokes only the two of us understand.',px(8483808),sunset],['Forever Begins','One question, one joyful yes, and two families overjoyed.',px(8483799),mandap]];
// name, function, date, time, dress, description, flower, accent, icon
export const events=[
['The Golden Bloom','Haldi','12 February 2027','10:00 AM onwards','Sunshine Yellow & Floral','A morning filled with marigolds, laughter, turmeric, and sunshine.',peach,'#e8b83e','Sun'],
['Mehfil-e-Mehendi','Mehendi','12 February 2027','5:00 PM onwards','Shades of Green & Pastels','An evening of intricate mehendi, music, and beautiful memories.',cream,'#8d9674','Leaf'],
['The Royal Rhythm','Sangeet','13 February 2027','7:00 PM onwards','Glamorous Indian Evening Wear','A magical night of dance, music, performances, and celebration.',pink,'#8a5a83','Music'],
['Rang Mahal Carnival','Wedding Carnival','13 February 2027','12:00 PM onwards','Colourful Festive Attire','A vibrant royal carnival with traditional games, food stalls, live entertainment, and unforgettable fun.',pink,'#d9776f','FerrisWheel'],
['Saat Phere – The Eternal Promise','Wedding Ceremony','14 February 2027','7:00 PM onwards','Royal Traditional Attire','Witness the beginning of forever as two hearts and families unite.',red,'#8c2536','Flame'],
['The Grand Afterglow','Reception','15 February 2027','7:00 PM onwards','Black Tie & Indian Formal','An elegant evening celebrating love, family, and new beginnings.',cream,'#3f3550','Sparkles']];
