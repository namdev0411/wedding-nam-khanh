import { photoById, type Photo } from "./photos";

export type Chapter = {
  id: string;
  kicker: string;
  title: string;
  lead: string;
  photos: Photo[];
  layout: "full" | "pair" | "trio" | "split";
};

export const chapters: Chapter[] = [
  {
    id: "nang",
    kicker: "01",
    title: "Nàng",
    lead: "Công viên, bảo tàng, xích đu sắt. Những lần ngoảnh lại.",
    photos: [
      photoById["02-park-blue-shirt"],
      photoById["05-gallery-yankees-cap"],
      photoById["12-garden-arch-swing"],
    ],
    layout: "trio",
  },
  {
    id: "sakura",
    kicker: "02",
    title: "Xứ hoa",
    lead: "Hoa anh đào bên kênh. Peace phía sau. Tokyo vừa tối.",
    photos: [photoById["18-sakura-street"], photoById["19-sakura-selfie"]],
    layout: "split",
  },
  {
    id: "onsen",
    kicker: "03",
    title: "Nước và yukata",
    lead: "Thác vườn. Phòng ryokan. Hai người trong áo navy.",
    photos: [
      photoById["10-onsen-waterfall-1"],
      photoById["11-onsen-waterfall-2"],
      photoById["13-ryokan-mirror-yukata"],
    ],
    layout: "trio",
  },
  {
    id: "dao",
    kicker: "04",
    title: "Vườn đào",
    lead: "Xô hồng. Váy kem. Ngẩng mặt hái một quả chín.",
    photos: [
      photoById["06-peach-orchard-looking"],
      photoById["07-peach-orchard-picking"],
      photoById["09-peach-orchard-portrait"],
    ],
    layout: "trio",
  },
  {
    id: "pho",
    kicker: "05",
    title: "Thành phố thức",
    lead: "Gương vàng quán cà phê. Đèn thành phố dưới chân.",
    photos: [photoById["15-gold-mirror-cafe"], photoById["20-night-city-view"]],
    layout: "split",
  },
  {
    id: "nghich",
    kicker: "06",
    title: "Tinh nghịch",
    lead: "Kẹo bông. Kem trên mặt. Snack. Áo hoa đôi.",
    photos: [
      photoById["03-cotton-candy"],
      photoById["04-birthday-cake-couple"],
      photoById["14-playful-snack"],
      photoById["08-matching-hawaiian-shirts"],
    ],
    layout: "pair",
  },
  {
    id: "loi-hua",
    kicker: "07",
    title: "Lời hứa",
    lead: "Cận kính. Vườn tulip. Hai chiếc nhẫn xoắn.",
    photos: [
      photoById["17-closeup-glasses"],
      photoById["16-tulip-garden"],
      photoById["21-rings"],
    ],
    layout: "trio",
  },
];
