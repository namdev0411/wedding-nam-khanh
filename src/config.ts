/**
 * One place to fill when the date, venue, or last names are known.
 * The site is designed to feel complete with these placeholders.
 */
export const site = {
  groom: "Nam",
  bride: "Khanh",
  groomFull: "Nguyễn Văn Nam",
  brideFull: "Lưu Hiểu Khánh",
  ampersand: "&",
  tagline: "Chúng mình sắp cưới",
  openingLine: "Một câu chuyện bằng ánh đèn, hoa đào và hai chiếc nhẫn.",
  dateLine: "Ngày cưới sẽ được tiết lộ",
  venueLine: "Địa điểm sẽ được gửi sau",
  invitationNote: "Thiệp chính thức sẽ tới khi mọi thứ sẵn sàng.",
  guestbookTitle: "Sổ lưu bút",
  guestbookLead: "Để lại vài chữ. Chúng mình đọc hết.",
  rsvpPrompt: "Bạn sẽ đến chứ?",
  metaTitle: "Nam & Khanh — Chúng mình sắp cưới",
  metaDescription:
    "Trang cưới của Nam và Khanh. Đèn lồng nón lá, hoa anh đào, vườn đào, onsen, và hai chiếc nhẫn.",
} as const;

export const rsvpOptions = [
  { value: "yes", label: "Có mặt" },
  { value: "maybe", label: "Chưa chắc" },
  { value: "wish", label: "Chỉ gửi lời" },
] as const;

export type RsvpValue = (typeof rsvpOptions)[number]["value"];
