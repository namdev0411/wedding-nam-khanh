/**
 * One place to fill when the date, venue, maps, or house names are known.
 * Nothing here invents a biography — placeholders stay placeholders.
 */
export const site = {
  groom: "Nam",
  bride: "Khanh",
  groomFull: "Nguyễn Văn Nam",
  brideFull: "Lưu Hiểu Khánh",
  ampersand: "&",
  tagline: "Trân trọng kính mời",
  honorific: "Kính mời",
  dateLabel: "Ngày cưới",
  dateLine: "Ngày sẽ được công bố",
  venueLabel: "Địa điểm",
  venueLine: "Địa điểm sẽ được gửi sau",
  mapLabel: "Bản đồ",
  mapLine: "Đường tới lễ sẽ được gửi cùng thiệp.",
  mapGroom: "Bản đồ nhà trai — sắp có",
  mapBride: "Bản đồ nhà gái — sắp có",
  houseGroom: "Gia đình nhà trai",
  houseBride: "Gia đình nhà gái",
  invitationNote: "Thiệp giấy sẽ tới khi ngày và nơi sẵn sàng.",
  guestbookTitle: "Xác nhận tham dự",
  guestbookLead: "Để lại tên và vài chữ. Chúng mình đọc hết.",
  rsvpPrompt: "Bạn sẽ đến chứ?",
  foreverLine: "Từ đây, mãi mãi.",
  metaTitle: "Nam & Khanh — Hỷ",
  metaDescription:
    "Trang cưới của Nguyễn Văn Nam và Lưu Hiểu Khánh. Trân trọng kính mời.",
} as const;

export const rsvpOptions = [
  { value: "yes", label: "Có mặt" },
  { value: "maybe", label: "Chưa chắc" },
  { value: "wish", label: "Chỉ gửi lời" },
] as const;

export type RsvpValue = (typeof rsvpOptions)[number]["value"];
