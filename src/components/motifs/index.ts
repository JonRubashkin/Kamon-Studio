import type { ComponentType } from "react";
import type { MotifId } from "@/lib/crest";
import type { MotifProps } from "./types";

import { AoiLeaf } from "./AoiLeaf";
import { Kiri } from "./Kiri";
import { Mokko } from "./Mokko";
import { Hishi } from "./Hishi";
import { Uroko } from "./Uroko";
import { Zeni } from "./Zeni";
import { Hoshi } from "./Hoshi";
import { UmeBlossom } from "./UmeBlossom";
import { Katabami } from "./Katabami";
import { Takanoha } from "./Takanoha";
import { Sasarindo } from "./Sasarindo";
import { Ichimonji } from "./Ichimonji";
import { Tsuru } from "./Tsuru";
import { Matsu } from "./Matsu";

export type { MotifProps } from "./types";

export const MOTIF_COMPONENTS: Record<MotifId, ComponentType<MotifProps>> = {
  aoiLeaf: AoiLeaf,
  kiri: Kiri,
  mokko: Mokko,
  hishi: Hishi,
  uroko: Uroko,
  zeni: Zeni,
  hoshi: Hoshi,
  umeBlossom: UmeBlossom,
  katabami: Katabami,
  takanoha: Takanoha,
  sasarindo: Sasarindo,
  ichimonji: Ichimonji,
  tsuru: Tsuru,
  matsu: Matsu,
};

export const MOTIF_LABELS: Record<MotifId, { en: string; ja: string }> = {
  aoiLeaf: { en: "Hollyhock leaf", ja: "葵" },
  kiri: { en: "Paulownia", ja: "桐" },
  mokko: { en: "Mokkō", ja: "木瓜" },
  hishi: { en: "Diamond", ja: "菱" },
  uroko: { en: "Scale", ja: "鱗" },
  zeni: { en: "Coin", ja: "銭" },
  hoshi: { en: "Star", ja: "星" },
  umeBlossom: { en: "Plum blossom", ja: "梅" },
  katabami: { en: "Wood sorrel", ja: "片喰" },
  takanoha: { en: "Hawk feather", ja: "鷹の羽" },
  sasarindo: { en: "Bamboo gentian", ja: "笹竜胆" },
  ichimonji: { en: "Ichimonji bar", ja: "一文字" },
  tsuru: { en: "Crane", ja: "鶴" },
  matsu: { en: "Pine", ja: "松" },
};
