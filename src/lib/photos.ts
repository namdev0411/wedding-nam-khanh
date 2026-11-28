import manifest from "./photo-manifest.json";

type ManifestRow = {
  id: string;
  file: string;
  width: number;
  height: number;
  src: string;
  srcSm: string;
  srcLg: string;
  blurDataUrl: string;
};

const byId = new Map((manifest as ManifestRow[]).map((row) => [row.id, row]));

function row(id: string): ManifestRow {
  const found = byId.get(id);
  if (!found) throw new Error(`Missing photo ${id}`);
  return found;
}

export type Photo = ManifestRow & {
  alt: string;
  caption: string;
  place: string;
  objectPosition: string;
};

const stories: Array<Omit<Photo, keyof ManifestRow>> = [
  {
    alt: "Khanh dưới hàng đèn lồng nón lá, đêm hội, cờ Việt Nam",
    caption: "Đèn lồng nón lá. Cờ đỏ. Một buổi tối Việt trong lòng phố.",
    place: "Đêm nón lá",
    objectPosition: "center 38%",
  },
  {
    alt: "Khanh trong công viên, áo sơ mi xanh nhạt, hoa đỏ cài ngực",
    caption: "Đứng giữa công viên. Hoa cài ngực áo.",
    place: "Công viên",
    objectPosition: "center 42%",
  },
  {
    alt: "Khanh cầm kẹo bông như râu, đang cười trong quán",
    caption: "Kẹo bông như râu. Cười không giữ được.",
    place: "Kẹo bông",
    objectPosition: "center 32%",
  },
  {
    alt: "Nam và Khanh kem trên mặt, cầm bánh kem nhỏ",
    caption: "Kem trên mặt. Bánh ở giữa. Đủ rồi.",
    place: "Bánh kem",
    objectPosition: "center 26%",
  },
  {
    alt: "Khanh ngoảnh lại trong hành lang bảo tàng, mũ Yankees",
    caption: "Ngoảnh lại một cái. Hành lang bảo tàng.",
    place: "Bảo tàng",
    objectPosition: "38% 38%",
  },
  {
    alt: "Khanh ngẩng nhìn đào trên cành, xô hồng, váy kem",
    caption: "Ngẩng mặt hái đào. Xô hồng. Váy kem.",
    place: "Vườn đào",
    objectPosition: "62% 58%",
  },
  {
    alt: "Khanh với một tay với quả đào, tay kia cầm đào",
    caption: "Một quả trên tay, một quả trên cành.",
    place: "Hái đào",
    objectPosition: "72% 48%",
  },
  {
    alt: "Nam và Khanh áo hoa đôi, selfie gương sảnh nhiệt đới",
    caption: "Áo hoa đôi. Gương sảnh. Chúng mình.",
    place: "Áo hoa",
    objectPosition: "center 30%",
  },
  {
    alt: "Khanh cười với đào và xô hồng dưới tán cây",
    caption: "Cười với đào. Cười với nắng.",
    place: "Chân dung đào",
    objectPosition: "center 58%",
  },
  {
    alt: "Nam selfie, Khanh đứng sau, yukata bên thác vườn onsen",
    caption: "Thác nhỏ. Yukata. Nam chụp, Khanh đứng sau.",
    place: "Onsen",
    objectPosition: "58% 42%",
  },
  {
    alt: "Khanh váy chấm bi, haori navy, cùng thác vườn",
    caption: "Cùng khu vườn ấy. Nắng lọc qua lá.",
    place: "Vườn thác",
    objectPosition: "48% 42%",
  },
  {
    alt: "Khanh ngồi xích đu sắt hình vòm, bóng lá trên áo",
    caption: "Xích đu sắt. Bóng lá. Ngồi yên một lát.",
    place: "Xích đu",
    objectPosition: "center 46%",
  },
  {
    alt: "Nam và Khanh yukata navy, Khanh chụp gương phòng ryokan",
    caption: "Yukata navy. Gương phòng ryokan.",
    place: "Ryokan",
    objectPosition: "center 52%",
  },
  {
    alt: "Khanh nhắm mắt, Nam ngậm snack, khoảnh khắc nghịch",
    caption: "Một cái snack. Một cái nhắm mắt.",
    place: "Snack",
    objectPosition: "32% 42%",
  },
  {
    alt: "Gương vàng quán cà phê, Khanh chụp, lưng Nam, cây xanh",
    caption: "Gương vàng. Quán cà phê. Lưng Nam.",
    place: "Gương vàng",
    objectPosition: "52% 48%",
  },
  {
    alt: "Selfie vườn tulip, Khanh rối tóc Nam",
    caption: "Vườn tulip. Tay Khanh rối tóc Nam.",
    place: "Tulip",
    objectPosition: "center 38%",
  },
  {
    alt: "Cận kính của Khanh, Nam áo trắng bên cạnh",
    caption: "Cận kính. Cận nhau.",
    place: "Cận",
    objectPosition: "28% 40%",
  },
  {
    alt: "Phố hoa anh đào bên kênh buổi tối, Khanh giơ peace, Nam selfie",
    caption: "Hoa anh đào bên kênh. Buổi tối Tokyo.",
    place: "Phố sakura",
    objectPosition: "42% 58%",
  },
  {
    alt: "Cành sakura trên đầu, Khanh giơ peace phía sau Nam",
    caption: "Sakura trên đầu. Peace phía sau.",
    place: "Sakura",
    objectPosition: "52% 68%",
  },
  {
    alt: "Nam và Khanh trước đèn thành phố đêm từ tầng cao",
    caption: "Thành phố dưới chân. Vai kề vai.",
    place: "Đêm thành phố",
    objectPosition: "58% 68%",
  },
  {
    alt: "Hai bàn tay đeo nhẫn vàng xoắn khớp nhau",
    caption: "Hai chiếc nhẫn xoắn. Cùng một lời.",
    place: "Nhẫn",
    objectPosition: "center 42%",
  },
];

const ids = [
  "01-lanterns-non-la",
  "02-park-blue-shirt",
  "03-cotton-candy",
  "04-birthday-cake-couple",
  "05-gallery-yankees-cap",
  "06-peach-orchard-looking",
  "07-peach-orchard-picking",
  "08-matching-hawaiian-shirts",
  "09-peach-orchard-portrait",
  "10-onsen-waterfall-1",
  "11-onsen-waterfall-2",
  "12-garden-arch-swing",
  "13-ryokan-mirror-yukata",
  "14-playful-snack",
  "15-gold-mirror-cafe",
  "16-tulip-garden",
  "17-closeup-glasses",
  "18-sakura-street",
  "19-sakura-selfie",
  "20-night-city-view",
  "21-rings",
] as const;

export const photos: Photo[] = ids.map((id, i) => ({
  ...row(id),
  ...stories[i],
}));

export const photoById = Object.fromEntries(photos.map((p) => [p.id, p])) as Record<
  (typeof ids)[number],
  Photo
>;

export function isPortrait(photo: Photo) {
  return photo.height >= photo.width;
}
