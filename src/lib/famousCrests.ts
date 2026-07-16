import type { Crest } from "./crest";

export type GalleryEntry = {
  id: string;
  clanEn: string;
  clanJa: string;
  crestNameEn: string;
  crestNameJa: string;
  /** 1–2 sentence historical note, written conservatively. */
  note: string;
  /** Set when the note or rendering involves a claim worth fact-checking. */
  caveat?: string;
  crest: Crest;
};

// radius only matters for plain radial arrangements; a sensible default is
// kept so crests loaded into the editor behave well when their special
// layout is cleared.
const base = {
  motifRotation: 0,
  arrangement: "center" as const,
  radius: 0.6,
  inverted: false,
};

export const FAMOUS_CRESTS: GalleryEntry[] = [
  {
    id: "tokugawa",
    clanEn: "Tokugawa",
    clanJa: "徳川",
    crestNameEn: "Triple hollyhock",
    crestNameJa: "三つ葉葵",
    note: "Crest of the Tokugawa house of shōguns, who ruled Japan from 1603 to 1868. Use of the triple hollyhock by others was tightly restricted during the Edo period.",
    crest: {
      ...base,
      enclosure: "maru",
      motif: "aoiLeaf",
      count: 3,
      arrangement: "radial",
      radius: 0.88,
      scale: 0.5,
    },
  },
  {
    id: "toyotomi",
    clanEn: "Toyotomi",
    clanJa: "豊臣",
    crestNameEn: "Paulownia (5-3)",
    crestNameJa: "五三桐",
    note: "Toyotomi Hideyoshi, the second of Japan's three unifiers, used paulownia crests received through imperial favor.",
    caveat:
      "Hideyoshi is most strongly associated with the 5-7 paulownia (go-shichi no kiri); the 5-3 form shown here was the more common baseline variant.",
    crest: {
      ...base,
      enclosure: "none",
      motif: "kiri",
      count: 1,
      scale: 0.85,
    },
  },
  {
    id: "oda",
    clanEn: "Oda",
    clanJa: "織田",
    crestNameEn: "Mokkō",
    crestNameJa: "織田木瓜",
    note: "One of several crests used by the Oda clan, most famously Oda Nobunaga. The mokkō design is variously said to depict a melon cross-section or a bird's nest; its origin is uncertain.",
    caveat:
      "The Oda mokkō is usually drawn with five lobes; this is the four-lobed quatrefoil form specified for the motif library.",
    crest: {
      ...base,
      enclosure: "none",
      motif: "mokko",
      count: 1,
      scale: 0.95,
    },
  },
  {
    id: "takeda",
    clanEn: "Takeda",
    clanJa: "武田",
    crestNameEn: "Four diamonds",
    crestNameJa: "武田菱",
    note: "The four-diamond crest of the Takeda of Kai province, borne most famously by the warlord Takeda Shingen.",
    crest: {
      ...base,
      enclosure: "none",
      motif: "hishi",
      count: 4,
      scale: 0.95,
      layout: "grid",
    },
  },
  {
    id: "shimazu",
    clanEn: "Shimazu",
    clanJa: "島津",
    crestNameEn: "Cross in circle",
    crestNameJa: "丸に十字",
    note: "Crest of the Shimazu, lords of Satsuma in southern Kyūshū from the Kamakura period until the Meiji Restoration.",
    crest: {
      ...base,
      enclosure: "maru",
      motif: "ichimonji",
      count: 2,
      scale: 0.95,
      layout: "cross",
    },
  },
  {
    id: "hojo",
    clanEn: "Hōjō",
    clanJa: "北条",
    crestNameEn: "Triple scales",
    crestNameJa: "三つ鱗",
    note: "Triple fish-scale crest associated with the Hōjō regents of the Kamakura shogunate. Legend connects the design to three scales left behind by a dragon deity.",
    crest: {
      ...base,
      enclosure: "none",
      motif: "uroko",
      count: 3,
      scale: 0.95,
      layout: "pyramid",
    },
  },
  {
    id: "sanada",
    clanEn: "Sanada",
    clanJa: "真田",
    crestNameEn: "Six coins",
    crestNameJa: "六文銭",
    note: "Six coins — the fare for crossing the Sanzu River into the afterlife — signaling readiness to die in battle. Famously flown by Sanada Nobushige (Yukimura).",
    crest: {
      ...base,
      enclosure: "none",
      motif: "zeni",
      count: 6,
      scale: 0.95,
      layout: "rows",
    },
  },
  {
    id: "mori",
    clanEn: "Mōri",
    clanJa: "毛利",
    crestNameEn: "One character, three stars",
    crestNameJa: "一文字三星",
    note: "The character 一 (one) with three stars, used by the Mōri of western Honshū, including Mōri Motonari. The stars are commonly read as the 'three luminaries.'",
    caveat:
      "Rendered with the bar above the stars, stars in the traditional 品 formation (two above, one below). Some depictions show the three stars in a single row.",
    crest: {
      ...base,
      enclosure: "none",
      motif: "hoshi",
      count: 3,
      scale: 0.95,
      layout: "stacked",
    },
  },
  {
    id: "maeda",
    clanEn: "Maeda",
    clanJa: "前田",
    crestNameEn: "Plum blossom",
    crestNameJa: "加賀梅鉢",
    note: "Plum-blossom crest of the Maeda, lords of Kaga, the wealthiest domain of the Edo period. The plum links the family to Sugawara no Michizane, from whom they claimed descent.",
    crest: {
      ...base,
      enclosure: "none",
      motif: "umeBlossom",
      count: 1,
      scale: 0.9,
    },
  },
  {
    id: "chosokabe",
    clanEn: "Chōsokabe",
    clanJa: "長宗我部",
    crestNameEn: "Seven wood sorrels",
    crestNameJa: "七つ酢漿草",
    note: "The Chōsokabe of Tosa, who briefly unified Shikoku under Chōsokabe Motochika, used a seven-leaf wood sorrel crest — shown here simplified to the core sorrel form.",
    crest: {
      ...base,
      enclosure: "maru",
      motif: "katabami",
      count: 1,
      scale: 0.82,
    },
  },
  {
    id: "asano",
    clanEn: "Asano",
    clanJa: "浅野",
    crestNameEn: "Crossed hawk feathers",
    crestNameJa: "違い鷹の羽",
    note: "Crossed hawk feathers of the Asano. The crest is widely recognized through Asano Naganori of Akō, whose death set off the vendetta of the forty-seven rōnin.",
    crest: {
      ...base,
      enclosure: "maru",
      motif: "takanoha",
      count: 2,
      scale: 0.9,
      layout: "crossed",
    },
  },
  {
    id: "minamoto",
    clanEn: "Minamoto",
    clanJa: "源",
    crestNameEn: "Sasarindō",
    crestNameJa: "笹竜胆",
    note: "The bamboo-and-gentian crest traditionally attributed to the Seiwa Genji line of the Minamoto. Its actual use by early Minamoto leaders is not well documented.",
    crest: {
      ...base,
      enclosure: "none",
      motif: "sasarindo",
      count: 1,
      scale: 0.9,
    },
  },
];
