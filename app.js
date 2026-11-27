const imageRoot = "https://api.nhatrovn.vn/api/common/img";
const propertyPath = "/cho-thue-phong-tro/ho-chi-minh/quan-12/chi-tiet/";

function makeHome(data) {
  const imageBase = `${imageRoot}/${data.owner}/images-room/${data.id}/${data.roomId}/`;
  return {
    type: "Phòng trọ",
    floor: "Trệt",
    size: 20,
    amenities: ["wifi", "ac", "parking", "furnished"],
    fees: { electric: "3.8k/kWh", water: "100k/ng", service: "200k/ph", parking: "Free", wifi: "-", laundry: "Không có", vehicles: "-", guests: "-" },
    conditions: { "Toilet": "Riêng", "Giờ giấc": "Tự do", "Máy giặt": "Không", "Cửa sổ": "Có", "Ban công": "Có", "Thú cưng": "Không", "Để xe": "Chung", "Xe điện": "Không" },
    description: "Phòng trọ tại Quận 12, phù hợp nhân viên văn phòng, người đi làm và sinh viên. Vị trí thuận tiện di chuyển, gần các tiện ích sinh hoạt hàng ngày.",
    rooms: [],
    ...data,
    images: data.imagePaths || data.photos.map((filename) => `${imageBase}${filename}`),
    detailUrl: `${propertyPath}${data.id}/`,
  };
}

const homes = [
  makeHome({
    id: "6b07e48255c03251e1ddfd89", owner: "68c04180f2f3dc497e965c45", roomId: "6b07e48255c03251e1ddfd8a",
    name: "55G DƯƠNG THỊ MƯỜI", address: "MẶT TIỀN DƯƠNG THỊ MƯỜI, Phường Tân Thới Hiệp, Quận 12, Thành phố Hồ Chí Minh",
    area: "Tân Thới Hiệp", price: 3.5, priceText: "3.5 đến 6 triệu", available: 7, total: 7, roomName: "101",
    photos: ["6b07e4b655c03251e1ddfda1.jpg", "6b07e4b655c03251e1ddfda2.jpg", "6b07e4b655c03251e1ddfda3.jpg"],
    floor: "Trệt", fees: { electric: "3.8k/kWh", water: "100k/ng", service: "200k/ph", parking: "Free", wifi: "-", laundry: "Không có", vehicles: "-", guests: "-" },
    description: "Phòng trọ tại Dương Thị Mười, Tân Thới Hiệp gần Hiệp Thành City, phù hợp nhân viên văn phòng, người đi làm và sinh viên.\n\nVị trí: Dương Thị Mười | Nguyễn Thị Búp | Lê Văn Khương | Giáp Gò Vấp (7p) | Cách Hiệp Thành City (3p)\n\nTiện ích: ĐH Nguyễn Tất Thành | Chợ Tân Thới Hiệp | BV Đa khoa Trung Mỹ Tây\n\nThuận tiện: Dễ đi làm, đi học | Gần chợ và siêu thị | Kết nối nhanh Gò Vấp",
    rooms: [["101", 3500000], ["102", 3500000], ["103", 4200000], ["201", 6000000], ["202", 5000000], ["301", 6000000], ["302", 3500000]],
  }),
  makeHome({
    id: "6b07b76f55c03251e1ddf125", owner: "69496ae96ef9874cc3fc0108", roomId: "6b07b76f55c03251e1ddf133",
    name: "A19 TÔ KÝ", address: "Mặt tiền Tô Ký, Phường Trung Mỹ Tây, Quận 12, Thành phố Hồ Chí Minh",
    area: "Trung Mỹ Tây", price: 2.5, priceText: "2.5 đến 2.9 triệu", available: 15, total: 17, roomName: "101", photos: ["6b07b87855c03251e1ddf194.jpg", "6b07b87855c03251e1ddf195.jpg", "6b07b87855c03251e1ddf196.jpg", "6b07b87955c03251e1ddf197.jpg", "6b07b87955c03251e1ddf198.jpg"],
    rooms: [["101", 2500000], ["102", 2700000], ["103", 2900000]],
  }),
  makeHome({
    id: "6b0672e055c03251e1ddbcdf", owner: "69496ae96ef9874cc3fc0108", roomId: "6b0672e055c03251e1ddbce6",
    name: "444/15 TÔ KÝ TRUNG MỸ TÂY", address: "444/xx Tô Ký, Phường Trung Mỹ Tây, Quận 12, Thành phố Hồ Chí Minh",
    area: "Trung Mỹ Tây", price: 3.3, priceText: "3.3 đến 3.6 triệu", available: 14, total: 14, roomName: "P002", photos: ["6b06747855c03251e1ddbd64.jpg", "6b06747855c03251e1ddbd65.jpg", "6b06747955c03251e1ddbd66.jpg", "6b06747955c03251e1ddbd67.jpg", "6b06747955c03251e1ddbd68.jpg"],
    rooms: [["P002", 3300000], ["P003", 3500000], ["P004", 3600000]],
  }),
  makeHome({
    id: "6afe9d4f9781045d23ea3e3d", owner: "671d0ea43eb11d5291a7510c", roomId: "6afe9d4f9781045d23ea3e4f",
    name: "950/21 BÙI VĂN NGỮ", address: "9xx/xx Bùi Văn Ngữ, Phường Trung Mỹ Tây, Quận 12, Thành phố Hồ Chí Minh",
    area: "Trung Mỹ Tây", price: 2.6, priceText: "2.6 đến 2.8 triệu", available: 14, total: 20, roomName: "103", hot: true,
    photos: ["6afe9e849781045d23ea3e98.jpg", "6afe9e849781045d23ea3e99.jpg", "6afe9e859781045d23ea3e9a.jpg"],
    floor: "Lầu 1", rooms: [["103", 2600000], ["104", 2800000]],
  }),
  makeHome({
    id: "6afd46ea9781045d23ea05ab", owner: "6afd46ea9781045d23ea05aa", roomId: "6afd46ea9781045d23ea05ac",
    name: "36/1 TRUNG MỸ TÂY", address: "36/x Trung Mỹ Tây, Phường Trung Mỹ Tây, Quận 12, Thành phố Hồ Chí Minh",
    area: "Trung Mỹ Tây", price: 3.2, priceText: "3.2 triệu", available: 1, total: 1, roomName: "P.001", urgent: true,
    photos: ["6afd46fc9781045d23ea05b7.jpg", "6afd46fc9781045d23ea05b8.jpg", "6afd46fc9781045d23ea05b9.jpg", "6afd46fd9781045d23ea05ba.jpg", "6afd46fd9781045d23ea05bb.jpg"],
    rooms: [["P.001", 3200000]],
  }),
  makeHome({
    id: "6afc559e8f691007a55bd68f", owner: "6a094419e51d5b2cfb35f38b", roomId: "6afc559e8f691007a55bd690",
    name: "266 TÔ KÝ", address: "Mặt tiền Tô Ký, Phường Trung Mỹ Tây, Quận 12, Thành phố Hồ Chí Minh",
    area: "Trung Mỹ Tây", price: 3.5, priceText: "3.5 đến 3.7 triệu", available: 12, total: 15, roomName: "P.1", hot: true,
    photos: ["6afc57138f691007a55bd6ff.jpg", "6afc57138f691007a55bd700.jpg", "6afc57138f691007a55bd701.jpg", "6afc57138f691007a55bd702.jpg", "6afc57138f691007a55bd703.jpg"],
    type: "Căn hộ dịch vụ", rooms: [["P.1", 3500000], ["P.2", 3700000]],
  }),
  makeHome({
    id: "6afa8dcf8f691007a55b7cf4", owner: "69745f01cfc670277e575654", roomId: "6afa8dcf8f691007a55b7cfe",
    name: "439/109 TÂN THỚI HIỆP", address: "439/xxx Tân Thới Hiệp, Phường Tân Thới Hiệp, Quận 12, Thành phố Hồ Chí Minh",
    area: "Tân Thới Hiệp", price: 3.6, priceText: "3.6 đến 4.3 triệu", available: 12, total: 12, roomName: "A01", hot: true,
    photos: ["6afa8f248f691007a55b7d65.jpg", "6afa8f248f691007a55b7d66.jpg", "6afa8f248f691007a55b7d67.jpg", "6afa8f248f691007a55b7d68.jpg", "6afa8f258f691007a55b7d69.jpg"],
    rooms: [["A01", 3600000], ["A02", 4300000]],
  }),
  makeHome({
    id: "6af840bf8f691007a55b2d1f", owner: "6860be6c9f52784911aa9b1e", roomId: "6af8427a8f691007a55b2da8",
    name: "75/36/28 VƯỜN LÀI", address: "75/36/xx Vườn Lài, Phường An Phú Đông, Quận 12, Thành phố Hồ Chí Minh",
    area: "An Phú Đông", price: 2.8, priceText: "2.8 đến 3.4 triệu", available: 87, total: 89, roomName: "101",
    photos: ["6af8443a8f691007a55b2e02.jpeg", "6af8443a8f691007a55b2e03.jpeg", "6af8443a8f691007a55b2e04.jpeg", "6af8443a8f691007a55b2e05.jpeg", "6af8443b8f691007a55b2e06.jpeg", "6af8443b8f691007a55b2e07.jpeg"],
    rooms: [["101", 2800000], ["102", 3400000]],
  }),
  makeHome({
    id: "6af2e0945371b12122c13ffd", owner: "674a91b01320e00608f2c82a", roomId: "6af2e0945371b12122c13ffe",
    name: "141/10 VƯỜN LÀI", address: "141/xx Vườn Lài, Phường An Phú Đông, Quận 12, Thành phố Hồ Chí Minh",
    area: "An Phú Đông", price: 3.6, priceText: "3.6 đến 4.5 triệu", available: 14, total: 15, roomName: "202",
    photos: ["6af2e3025371b12122c14102.jpg", "6af2e3175371b12122c14110.jpg", "6af2e3175371b12122c14111.jpg", "6af2e3175371b12122c14112.jpg"],
    imagePaths: [
      `${imageRoot}/674a91b01320e00608f2c82a/images-room/6af2e0945371b12122c13ffd/6af2e0945371b12122c13ffe/6af2e3025371b12122c14102.jpg`,
      `${imageRoot}/674a91b01320e00608f2c82a/images-room/6af2e0945371b12122c13ffd/6af2e0945371b12122c14004/6af2e3175371b12122c14110.jpg`,
      `${imageRoot}/674a91b01320e00608f2c82a/images-room/6af2e0945371b12122c13ffd/6af2e0945371b12122c14004/6af2e3175371b12122c14111.jpg`,
      `${imageRoot}/674a91b01320e00608f2c82a/images-room/6af2e0945371b12122c13ffd/6af2e0945371b12122c14004/6af2e3175371b12122c14112.jpg`,
    ],
    rooms: [["202", 4100000], ["203", 4500000]],
  }),
  makeHome({
    id: "6aeaedcad5000c21da9fdfc8", owner: "6adefbf942b2e47ffa0e35f2", roomId: "6aeaedcad5000c21da9fdfcb",
    name: "409/88/101 HUỲNH THỊ HAI", address: "4xx/xx/xxx Huỳnh Thị Hai, Phường Tân Chánh Hiệp, Quận 12, Thành phố Hồ Chí Minh",
    area: "Tân Chánh Hiệp", price: 1.5, priceText: "1.5 triệu", available: 1, total: 3, roomName: "30", urgent: true,
    photos: ["6aebf838d5000c21daa00aa6.jpg", "6aebf838d5000c21daa00aa7.jpg"],
    fees: { electric: "3.8k/kWh", water: "100k/ng", service: "30k/ph", parking: "Free", wifi: "-", laundry: "Không có", vehicles: "-", guests: "-" },
    rooms: [["30", 1500000]],
  }),
  makeHome({
    id: "6ae81f323077cb7388c3ce4e", owner: "684659d32f45557cfc8d53f3", roomId: "6ae81f323077cb7388c3ce4f",
    name: "17/4A THỚI AN 17A", address: "17/xx Thới An 17A, Phường Thới An, Quận 12, Thành phố Hồ Chí Minh",
    area: "Thới An", price: 1.5, priceText: "1.5 triệu", available: 1, total: 5, roomName: "D2",
    photos: ["6ae81f7d3077cb7388c3ce72.jpg", "6ae81f7d3077cb7388c3ce73.jpg", "6ae81f7d3077cb7388c3ce74.jpg"],
    fees: { electric: "3.5k/kWh", water: "80k/ng", service: "150k/ph", parking: "Free", wifi: "Free", laundry: "Free", vehicles: "-", guests: "-" },
    rooms: [["D2", 1500000]],
  }),
  makeHome({
    id: "6ae7186e42b2e47ffa0fae7b", owner: "690967af33068a515fe7f692", roomId: "6ae7186e42b2e47ffa0fae7c",
    name: "23C HIỆP THÀNH 26", address: "Mặt tiền Hiệp Thành 26, Phường Hiệp Thành, Quận 12, Thành phố Hồ Chí Minh",
    area: "Hiệp Thành", price: 2.3, priceText: "2.3 triệu", available: 2, total: 8, roomName: "L1",
    photos: ["6ae718f242b2e47ffa0faea4.jpg"],
    fees: { electric: "3.5k/kWh", water: "80k/ng", service: "150k/ph", parking: "Free", wifi: "Free", laundry: "Free", vehicles: "-", guests: "-" },
    rooms: [["L1", 2300000]],
  }),
  makeHome({
    id: "6ae716b542b2e47ffa0fae07", owner: "690967af33068a515fe7f692", roomId: "6ae716b542b2e47ffa0fae11",
    name: "28 THỚI AN 19A", address: "54/x Đường Thới An 32, Phường Thới An, Quận 12, Thành phố Hồ Chí Minh",
    area: "Thới An", price: 2.6, priceText: "2.6 đến 3 triệu", available: 5, total: 12, roomName: "G01",
    photos: ["6ae7170d42b2e47ffa0fae2c.jpg"],
    fees: { electric: "3.5k/kWh", water: "80k/ng", service: "150k/ph", parking: "Free", wifi: "Free", laundry: "Free", vehicles: "-", guests: "-" },
    rooms: [["G01", 2600000], ["G02", 3000000]],
  }),
  makeHome({
    id: "6ae6f38042b2e47ffa0fa580", owner: "6a094419e51d5b2cfb35f38b", roomId: "6ae6f38042b2e47ffa0fa581",
    name: "332 TÔ KÝ", address: "Mặt tiền Tô Ký, Phường Tân Chánh Hiệp, Quận 12, Thành phố Hồ Chí Minh",
    area: "Tân Chánh Hiệp", price: 2.9, priceText: "2.9 đến 3.1 triệu", available: 9, total: 27, roomName: "203",
    photos: ["6ae6f4c642b2e47ffa0fa5f5.jpeg", "6ae6f4c542b2e47ffa0fa5f4.jpeg", "6ae6f4c642b2e47ffa0fa5f6.jpeg"],
    rooms: [["203", 3100000], ["204", 2900000]],
  }),
  makeHome({
    id: "6ae6b84c42b2e47ffa0f943b", owner: "6adefbf942b2e47ffa0e35f2", roomId: "6ae6b84c42b2e47ffa0f9443",
    name: "29/20 TÂN CHÁNH HIỆP 25", address: "2x/xx Tân Chánh Hiệp 25, Phường Tân Chánh Hiệp, Quận 12, Thành phố Hồ Chí Minh",
    area: "Tân Chánh Hiệp", price: 2.2, priceText: "2.2 triệu", available: 3, total: 8, roomName: "A12",
    photos: ["6ae6b99142b2e47ffa0f94c7.jpg", "6ae6b99142b2e47ffa0f94c5.jpg"],
    fees: { electric: "3.9k/kWh", water: "150k/ng", service: "Free", parking: "120k/xe", wifi: "Free", laundry: "Không có", vehicles: "-", guests: "-" },
    rooms: [["A12", 2200000]],
  }),
  makeHome({
    id: "6ae4c87642b2e47ffa0f495b", owner: "68e4c438d709c36c8fe5b7b8", roomId: "6ae4c87642b2e47ffa0f495c",
    name: "224 HÀ ĐẶC", address: "2xx Hà Đặc, Phường Tân Chánh Hiệp, Quận 12, Thành phố Hồ Chí Minh",
    area: "Tân Chánh Hiệp", price: 3.8, priceText: "3.8 triệu", available: 1, total: 33, roomName: "604",
    photos: ["6ae4c8b342b2e47ffa0f498c.jpg", "6ae4c8b342b2e47ffa0f498d.jpg", "6ae4c8b342b2e47ffa0f498e.jpg", "6ae4c8b342b2e47ffa0f498f.jpg", "6ae4c8b342b2e47ffa0f4990.jpg", "6ae4c8b342b2e47ffa0f4991.jpg", "6ae4c8b442b2e47ffa0f4992.jpg"],
    rooms: [["604", 3800000]],
  }),
  makeHome({
    id: "6ae43ca042b2e47ffa0f2836", owner: "697242f6db945a21049c88ec", roomId: "6ae43ca042b2e47ffa0f288f",
    name: "18-22 AN PHÚ ĐÔNG 26", address: "Mặt tiền An Phú Đông 26, Phường An Phú Đông, Quận 12, Thành phố Hồ Chí Minh",
    area: "An Phú Đông", price: 3.5, priceText: "3.5 triệu", available: 88, total: 100, roomName: "A0.01", hot: true,
    photos: ["6ae43d5142b2e47ffa0f28ce.jpg", "6ae43d5142b2e47ffa0f28cf.jpg", "6ae43d5142b2e47ffa0f28d0.jpg", "6ae43d5242b2e47ffa0f28d1.jpg", "6ae43d5242b2e47ffa0f28d2.jpg"],
    rooms: [["A0.01", 3500000]],
  }),
  makeHome({
    id: "6ae417ab42b2e47ffa0f1cd5", owner: "6a7bd8e0dd913229c0e5a93f", roomId: "6ae417ab42b2e47ffa0f1cd6",
    name: "11B2 KHU BIỆT THỰ THẠNH XUÂN", address: "Mặt tiền Khu Biệt Thự Thạnh Xuân, Phường Thạnh Xuân, Quận 12, Thành phố Hồ Chí Minh",
    area: "Thạnh Xuân", price: 3.3, priceText: "3.3 đến 3.5 triệu", available: 2, total: 44, roomName: "A1",
    photos: ["6ae4180c42b2e47ffa0f1d28.jpg", "6ae4180c42b2e47ffa0f1d29.jpg", "6ae4180c42b2e47ffa0f1d2a.jpg", "6ae4180c42b2e47ffa0f1d2b.jpg", "6ae4180c42b2e47ffa0f1d2c.jpg"],
    rooms: [["A1", 3300000], ["A2", 3500000]],
  }),
  makeHome({
    id: "6ae344e642b2e47ffa0f01be", owner: "6ac3bf332964e51594d7acaf", roomId: "6ae344e642b2e47ffa0f01bf",
    name: "456/6A TRẦN THỊ NĂM", address: "4xx/xx Trần Thị Năm, Phường Tân Chánh Hiệp, Quận 12, Thành phố Hồ Chí Minh",
    area: "Tân Chánh Hiệp", price: 3.5, priceText: "3.5 đến 4.5 triệu", available: 4, total: 5, roomName: "A1",
    photos: ["6ae3469042b2e47ffa0f0219.jpg", "6ae3469042b2e47ffa0f021a.jpg", "6ae3469042b2e47ffa0f021b.jpg", "6ae3469042b2e47ffa0f021c.jpg", "6ae3469042b2e47ffa0f021d.jpg", "6ae3469042b2e47ffa0f021e.jpg", "6ae3469042b2e47ffa0f021f.jpg", "6ae3469042b2e47ffa0f0221.jpg", "6ae3469042b2e47ffa0f0222.jpg"],
    rooms: [["A1", 3500000], ["A2", 4500000]],
  }),
  makeHome({
    id: "6ae2ad2842b2e47ffa0ed777", owner: "6568286a20cf61537695eab0", roomId: "6ae2ad3a42b2e47ffa0ed782",
    name: "49/5 NGUYỄN THỊ GẠCH", address: "49/x Nguyễn Thị Gạch, Phường Đông Hưng Thuận, Quận 12, Thành phố Hồ Chí Minh",
    area: "Đông Hưng Thuận", price: 4, priceText: "4 triệu", available: 3, total: 6, roomName: "P.003",
    photos: ["6ae2af1842b2e47ffa0ed842.jpg", "6ae2af1842b2e47ffa0ed843.jpg", "6ae2af1842b2e47ffa0ed844.jpg"],
    rooms: [["P.003", 4000000]],
  }),
];

const app = document.querySelector("#app");
const keyword = document.querySelector("#keyword");
const toast = document.querySelector("#toast");
const activeFilters = { price: "", amenities: [], types: [] };
let toastTimer;

function updateSearchPlaceholder() {
  keyword.placeholder = window.matchMedia("(max-width: 850px)").matches
    ? "Tìm phòng trọ..."
    : "Nhập nội dung tìm kiếm";
}

const money = (value) => new Intl.NumberFormat("vi-VN").format(value) + "đ";
const safe = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));

function cardTemplate(home) {
  const badges = [
    home.hot ? `<span class="badge hot">Hot 🔥</span>` : "",
    home.urgent ? `<span class="badge urgent">Sắp hết</span>` : "",
    home.isNew ? `<span class="badge new">Mới</span>` : "",
    `<span class="badge"><span class="check">✓</span>Đã xác thực</span>`,
  ].filter(Boolean).join("");
  return `<article class="room-card" data-home="${home.id}" tabindex="0" role="link" aria-label="Xem ${safe(home.name)}">
    <div class="room-photo-wrap"><img class="room-photo" src="${home.images[0]}" alt="${safe(home.name)}" loading="lazy" /><div class="badges">${badges}</div></div>
    <span class="availability">Trống ${home.available}/${home.total} phòng</span>
    <div class="room-copy"><p class="room-address">${safe(home.address)}</p><p class="room-price">Giá ${home.priceText.includes("đến") ? "từ: " : ""}${safe(home.priceText)}</p></div>
  </article>`;
}

function filteredHomes() {
  const term = keyword.value.trim().toLocaleLowerCase("vi");
  return homes.filter((home) => {
    const textMatch = !term || `${home.name} ${home.address} ${home.area}`.toLocaleLowerCase("vi").includes(term);
    const priceMatch = !activeFilters.price ||
      (activeFilters.price === "under3" && home.price < 3) ||
      (activeFilters.price === "3to5" && home.price >= 3 && home.price <= 5) ||
      (activeFilters.price === "over5" && home.price > 5);
    const amenityMatch = activeFilters.amenities.every((amenity) => home.amenities.includes(amenity));
    const typeMatch = !activeFilters.types.length || activeFilters.types.includes(home.type);
    return textMatch && priceMatch && amenityMatch && typeMatch;
  });
}

function listTemplate() {
  const results = filteredHomes();
  const cards = results.map(cardTemplate).join("");
  const filterSummary = results.length === homes.length ? "" : ` · Đang lọc ${results.length} tin`;
  return `<div class="page-container">
    <nav class="breadcrumbs" aria-label="breadcrumb"><a href="#main">Cho thuê</a><span>/</span><a href="#main">Tp. Hồ Chí Minh</a><span>/</span><b>Quận 12</b></nav>
    <div class="page-heading"><h1>Phòng đang có sẵn</h1><span class="result-count">${results.length} kết quả${filterSummary}</span></div>
    <div class="room-grid">${cards}</div>
    ${results.length ? "" : `<div class="empty-results">Không tìm thấy phòng phù hợp với tiêu chí tìm kiếm.</div>`}
    <div class="pagination" aria-label="Phân trang"><button class="active" type="button" aria-current="page">1</button><button type="button" data-next-page="2">2</button><button type="button" data-next-page="3">3</button><button type="button" data-next-page="4">4</button><button type="button" data-next-page="5">5</button><button type="button" data-next-page="6">6</button><button type="button" data-next-page="7">7</button><button type="button" data-next-page="2">›</button></div>
    <p class="page-footnote">Hiển thị ${results.length} kết quả (Trang 1 / 7)</p>
  </div>
  <section class="faq-section" id="faq">
    <h2>Hỏi Đáp Chuyên Gia Anhome</h2>
    <h3>Cẩm Nang Thuê Trọ TP.HCM</h3>
    <div class="faq-grid">
      <div>
        <h3>Tiêu chí nào nên ưu tiên khi chọn phòng trọ?</h3>
        <p>Theo kinh nghiệm của Homemate, bạn cần ưu tiên 3 tiêu chí:</p>
        <ul><li><b>An ninh khu vực:</b> Phải được xác thực bởi đơn vị uy tín.</li><li><b>Vị trí:</b> Gần trường học/công ty, thuận tiện đi lại.</li><li><b>Hợp đồng minh bạch:</b> Rõ ràng về chi phí phát sinh.</li></ul>
        <h3>Giá thuê phòng trọ tại Quận 12 khoảng bao nhiêu?</h3>
        <p>Giá trung bình dao động lớn tùy theo loại hình và khu vực. <b>Phòng trọ thường</b> (phòng trống) thường từ <b>2.5 - 4 triệu VND/tháng</b>. <b>Phòng Studio hoặc Căn hộ dịch vụ</b> có thể từ <b>4.5 - 7 triệu VND/tháng</b>.</p>
      </div>
      <div>
        <h3>Nên kiểm tra gì trước khi đặt cọc?</h3>
        <p>Luôn yêu cầu được xem phòng thực tế. <b>Không đặt cọc trước</b> khi chưa xem phòng trực tiếp và chưa gặp chủ nhà hoặc đại diện đơn vị quản lý. Đọc kỹ thỏa thuận và xác nhận rõ các khoản chi phí trước khi thanh toán.</p>
        <h3>Phòng trọ và căn hộ dịch vụ khác nhau thế nào?</h3>
        <p><b>Phòng trọ truyền thống</b> thường là phòng trống, chi phí thấp nhưng bạn phải tự trang bị nội thất. <b>CHDV</b> thường có nội thất cơ bản, dịch vụ quản lý (dọn dẹp, an ninh) và tiện ích chung, phù hợp cho người đi làm hoặc sinh viên cần tiện nghi cao.</p>
        <h3>Homemate có hỗ trợ sinh viên tìm phòng không?</h3>
        <p>Có. Homemate hướng đến việc kết nối người thuê với lựa chọn phù hợp, hỗ trợ tìm phòng gần trường học và giúp người thuê chủ động trao đổi các điều khoản với chủ nhà.</p>
      </div>
    </div>
  </section>`;
}

function detailTemplate(home) {
  const pictures = home.images.length ? home.images : [];
  const gallery = Array.from({ length: Math.min(5, Math.max(pictures.length, 1)) }, (_, index) => pictures[index] || pictures[0]);
  const feeLabels = [["Điện", "electric"], ["Nước", "water"], ["Quản lý", "service"], ["Xe", "parking"], ["Wifi", "wifi"], ["Máy giặt", "laundry"], ["SL xe", "vehicles"], ["SL người", "guests"]];
  const factLabels = [["Vị trí", home.floor], ["Diện tích", `${home.size}m2`], ["Toilet", home.conditions.Toilet], ["Giờ giấc", home.conditions["Giờ giấc"]]];
  const amenityLabels = [["🛏", "Giường"], ["▱", "Nệm"], ["▤", "Tủ quần áo"], ["↟", "Thang máy"], ["⌁", "Wifi"], ["❄", "Máy lạnh"], ["▰", "Kệ bếp"], ["♨", "Nước nóng"], ["▣", "Tủ lạnh"], ["⌂", "Gác"]];
  return `<div class="detail-container">
    <a class="back-link" href="./" data-back>← Quay lại trang chủ</a>
    <div class="detail-title-row"><div><h1>${safe(home.name)}</h1><div class="detail-address">⌖ ${safe(home.address)}</div></div><div class="detail-top-price">Giá ${safe(home.priceText)}</div></div>
    <div class="detail-gallery">${gallery.map((image, index) => `<div class="detail-image"><img src="${image}" alt="Hình ảnh phòng ${index + 1}" /><button type="button" data-gallery="${image}">Ảnh ${index + 1}</button></div>`).join("")}</div>
    <div class="detail-layout">
      <div class="detail-main">
        <section class="detail-section"><h2>Thông tin cơ bản</h2><div class="basic-facts">${factLabels.map(([label, value]) => `<div class="fact"><span>${label}</span><b>${safe(value)}</b></div>`).join("")}<div class="fact"><span>Địa chỉ</span><b>${safe(home.area)}, Quận 12</b></div><div class="fact"><span>Trạng thái</span><b>Đã xác thực</b></div></div></section>
        <section class="detail-section"><h2>Tiện ích</h2><div class="amenity-grid">${amenityLabels.map(([icon, label]) => `<div class="amenity-item"><span class="amenity-icon">${icon}</span>${label}</div>`).join("")}</div></section>
        <section class="detail-section"><h2>Chi phí &amp; Điều kiện</h2><div class="fee-grid">${feeLabels.map(([label, key]) => `<div class="fee-item"><span>${label}</span><b>${safe(home.fees[key])}</b></div>`).join("")}</div></section>
        <section class="detail-section"><h2>Thông tin chi tiết (Phòng thường)</h2><div class="condition-grid">${Object.entries(home.conditions).map(([label, value]) => `<div class="condition"><span>${label}</span><b>${safe(value)}</b></div>`).join("")}</div></section>
        <section class="detail-section"><h2>Mô tả tóm tắt</h2><p class="description">${safe(home.description)}</p></section>
        <section class="detail-section"><h2>Danh sách phòng trống</h2><div class="room-list">${(home.rooms.length ? home.rooms : [[home.roomName, Math.round(home.price * 1000000)]]).map(([room, price]) => `<span class="room-pill">${safe(room)} <b>${money(price)}</b></span>`).join("")}</div></section>
      </div>
      <aside class="booking-panel">
        <h2>Đặt lịch xem</h2><p class="booking-price">${money(Math.round(home.price * 1000000))}</p>
        <form id="bookingForm">
          <label>Nhà<input value="${safe(home.name)}" readonly /></label>
          <label>Phòng<select><option>${safe(home.roomName)} · ${money(Math.round(home.price * 1000000))}</option></select></label>
          <label>Địa chỉ nhà gửi khách hàng<input value="${safe(home.address)}" readonly /></label>
          <label>Tên khách hàng *<input name="name" required placeholder="Nhập tên của bạn" /></label>
          <label>Số điện thoại *<input name="phone" required inputmode="tel" placeholder="Nhập số điện thoại" /></label>
          <label>Ngày/giờ xem *<input name="visit" type="datetime-local" required /></label>
          <label>Nguồn khách hàng *<select><option>Tự dẫn</option><option>Homemate</option></select></label>
          <div class="condition-grid"><label>Số người ở *<select><option>1</option><option>2</option><option>3</option><option>4+</option></select></label><label>Số lượng xe *<select><option>1</option><option>2</option><option>3+</option></select></label></div>
          <label>Thời gian vào ở *<select><option>Ngay</option><option>Trong tuần</option><option>Trong tháng</option></select></label>
          <label>Nuôi thú cưng *<select><option>Không</option><option>Có</option></select></label>
          <label>Ghi chú<textarea placeholder="Thông tin thêm"></textarea></label>
          <button class="booking-submit" type="submit">Đặt lịch xem phòng</button>
          <div class="contact-actions"><button type="button" data-contact="chat">Chat ngay</button><button type="button" data-contact="call">Gọi hỗ trợ</button></div>
        </form>
      </aside>
    </div>
  </div>`;
}

function render() {
  const homeId = new URL(location.href).searchParams.get("home");
  const searchPanel = document.querySelector(".search-panel");
  if (homeId) {
    const home = homes.find((item) => item.id === homeId);
    document.title = home ? `${home.name} — Homemate` : "Không tìm thấy phòng — Homemate";
    searchPanel.hidden = true;
    app.innerHTML = home ? detailTemplate(home) : `<div class="empty-results">Không tìm thấy tin cho thuê này. <a class="back-link" href="./" data-back>Quay lại trang chủ</a></div>`;
  } else {
    document.title = "Cho thuê phòng trọ Quận 12 | Homemate";
    searchPanel.hidden = false;
    app.innerHTML = listTemplate();
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function openHome(id) {
  const url = new URL(location.href);
  url.searchParams.set("home", id);
  history.pushState({ home: id }, "", url);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goBack() {
  const url = new URL(location.href);
  url.searchParams.delete("home");
  history.pushState({}, "", url);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetFilters() {
  keyword.value = "";
  activeFilters.price = "";
  activeFilters.amenities = [];
  activeFilters.types = [];
  document.querySelectorAll(".filter-menu input").forEach((input) => {
    input.checked = false;
  });
  document.querySelectorAll(".filter-menu").forEach((menu) => { menu.hidden = true; });
  render();
}

document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});
keyword.addEventListener("input", render);
document.querySelector("#resetFilters").addEventListener("click", resetFilters);
document.querySelector("#mobileFilterReset").addEventListener("click", resetFilters);
document.querySelectorAll("[data-filter-toggle]").forEach((button) => {
  button.addEventListener("click", (event) => {
    const menu = document.querySelector(`#${button.dataset.filterToggle}`);
    const show = menu.hidden;
    document.querySelectorAll(".filter-menu").forEach((item) => { item.hidden = true; });
    document.querySelectorAll("[data-filter-toggle]").forEach((item) => item.setAttribute("aria-expanded", "false"));
    menu.hidden = !show;
    button.setAttribute("aria-expanded", String(show));
    event.stopPropagation();
  });
});
document.querySelectorAll(".filter-menu input").forEach((input) => input.addEventListener("change", () => {
  if (input.dataset.group === "price") activeFilters.price = [...document.querySelectorAll('[data-group="price"]:checked')].map((item) => item.value).pop() || "";
  if (input.dataset.group === "amenities") activeFilters.amenities = [...document.querySelectorAll('[data-group="amenities"]:checked')].map((item) => item.value);
  if (input.dataset.group === "types") activeFilters.types = [...document.querySelectorAll('[data-group="types"]:checked')].map((item) => item.value);
  render();
}));
document.addEventListener("click", (event) => {
  if (!event.target.closest(".filter-wrap")) {
    document.querySelectorAll(".filter-menu").forEach((item) => { item.hidden = true; });
    document.querySelectorAll("[data-filter-toggle]").forEach((item) => item.setAttribute("aria-expanded", "false"));
  }
  const card = event.target.closest("[data-home]");
  if (card) {
    openHome(card.dataset.home);
    return;
  }
  if (event.target.closest("[data-back]")) {
    event.preventDefault();
    goBack();
    return;
  }
  const galleryButton = event.target.closest("[data-gallery]");
  if (galleryButton) {
    const modal = document.createElement("div");
    modal.className = "detail-modal";
    modal.innerHTML = `<button class="modal-close" type="button" aria-label="Đóng">×</button><img src="${galleryButton.dataset.gallery}" alt="Ảnh phòng" />`;
    modal.addEventListener("click", (modalEvent) => { if (modalEvent.target === modal || modalEvent.target.closest(".modal-close")) modal.remove(); });
    document.body.append(modal);
    return;
  }
  const contactButton = event.target.closest("[data-contact]");
  if (contactButton) showToast("Liên hệ hỗ trợ Homemate: vui lòng gọi số hỗ trợ trên website.");
  const pageButton = event.target.closest("[data-next-page]");
  if (pageButton) showToast(`Trang ${pageButton.dataset.nextPage} cần tải thêm dữ liệu từ hệ thống.`);
});
app.addEventListener("keydown", (event) => {
  const card = event.target.closest("[data-home]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openHome(card.dataset.home);
  }
});
document.addEventListener("submit", (event) => {
  if (event.target.id !== "bookingForm") return;
  event.preventDefault();
  showToast("Form đặt lịch mẫu; kết nối gửi yêu cầu chưa được cấu hình.");
});
document.querySelector("#mobileMenu").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const nav = document.querySelector(".desktop-nav");
  const isOpen = nav.classList.toggle("mobile-open");
  button.classList.toggle("open", isOpen);
  button.setAttribute("aria-expanded", String(isOpen));
});
window.addEventListener("popstate", render);
window.addEventListener("resize", updateSearchPlaceholder);

updateSearchPlaceholder();
render();
