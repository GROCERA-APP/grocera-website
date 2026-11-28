export interface WishlistItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export const WISHLIST_UNITS = [
  "Pieces",
  "Kilogram (kg)",
  "Bags",
  "Litres",
  "Packs",
  "Bunches",
  "Tubers",
  "Cartons",
] as const;

const UNIT_ABBR_MAP: Record<string, string> = {
  "Kilogram (kg)": "kg",
  Pieces: "pcs",
  Bags: "bags",
  Litres: "litres",
  Packs: "packs",
  Bunches: "bunches",
  Tubers: "tubers",
  Cartons: "cartons",
};

export function unitAbbr(unit: string): string {
  return UNIT_ABBR_MAP[unit] ?? unit.toLowerCase();
}

const EMBLEM_PATHS = [
  {
    d: "M11.0162 36.186C10.1588 35.9198 9.33323 35.5639 8.55366 35.1241C5.68354 33.4996 3.42133 31.0134 2.10051 28.0321C0.805059 25.2267 0.380191 22.1093 0.87889 19.0686C1.41967 15.4993 3.05442 12.1759 5.56605 9.53962C6.30379 8.80814 7.26186 8.32896 8.29862 8.17293C8.32863 8.17293 8.35863 8.17293 8.38863 8.16031C8.97587 8.0699 8.86442 8.09723 8.89014 7.61574C8.95658 6.36469 9.16875 5.14307 9.74742 4.00977C10.8619 1.79152 12.6857 0.494203 15.159 0.0883998C16.7428 -0.176573 18.3712 0.109768 19.7626 0.897905C21.2281 1.7076 22.3564 2.9976 22.9495 4.54173C23.309 5.50421 23.5073 6.51746 23.5367 7.54214C23.5367 7.66199 23.5517 7.78184 23.5581 7.90169C23.5552 7.96068 23.576 8.01845 23.6161 8.06251C23.6562 8.10657 23.7124 8.13339 23.7725 8.13718C23.9225 8.16031 24.0704 8.20447 24.2204 8.2318C25.3634 8.41501 26.3896 9.02541 27.0837 9.93491C27.3109 10.2356 27.5252 10.5468 27.7588 10.8432C27.8329 10.9211 27.8742 11.0237 27.8742 11.1302C27.8742 11.2368 27.8329 11.3394 27.7588 11.4172C27.4062 11.8884 27.0971 12.3894 26.8351 12.9143C26.6486 13.2907 26.4707 13.6712 26.3057 14.0581C26.1788 14.3326 25.9921 14.5765 25.7589 14.7726C25.5256 14.9688 25.2514 15.1124 24.9555 15.1935C24.5169 15.3238 24.0702 15.4263 23.6182 15.5005C23.4932 15.5324 23.362 15.5328 23.2368 15.5015C23.1116 15.4703 22.9966 15.4084 22.9023 15.3218C22.2145 14.7237 21.4311 14.2407 20.5834 13.892C18.7784 13.1286 16.776 12.9349 14.8538 13.3378C12.9316 13.7407 11.1847 14.7202 9.85533 16.1407C8.52593 17.5611 7.67984 19.3521 7.43432 21.2654C7.1888 23.1786 7.55602 25.1195 8.48508 26.8188C8.81896 27.4773 9.24612 28.0861 9.75385 28.6271C9.83015 28.6871 9.88323 28.7709 9.90428 28.8646C9.92533 28.9583 9.91309 29.0563 9.86958 29.1422C9.02516 31.2869 9.3745 33.3159 10.5125 35.2671C10.6711 35.5405 10.834 35.8117 10.9948 36.0829C11.0035 36.1169 11.0107 36.1513 11.0162 36.186ZM16.1941 8.11826H19.5868C20.2598 8.11826 20.9306 8.11826 21.6036 8.10564C21.9208 8.10564 21.9443 8.072 21.9229 7.76502C21.9015 7.45804 21.8736 7.10901 21.8265 6.781C21.684 5.50578 21.1272 4.30933 20.2383 3.36847C18.6502 1.74105 16.7235 1.2974 14.5353 1.91347C13.4263 2.23831 12.4599 2.91776 11.7899 3.84366C10.9326 4.95804 10.594 6.25114 10.5233 7.62835C10.4975 8.12247 10.5018 8.12247 11.014 8.12247H16.1941V8.11826Z",
    fill: "#63B921",
  },
  {
    d: "M21.4729 36.0444C21.5758 35.8699 21.6873 35.6786 21.803 35.4915C22.6603 34.129 23.1232 32.6677 23.001 31.0529C22.9815 30.5888 22.903 30.129 22.7674 29.6841C22.7223 29.5737 22.711 29.4528 22.735 29.3362C22.759 29.2197 22.8172 29.1126 22.9025 29.028C23.4017 28.422 23.7838 27.7315 24.0298 26.9906C24.1777 26.5869 24.1177 26.5827 23.7983 26.3872C23.2042 26.0196 22.5839 25.6942 21.9423 25.4137C20.559 24.8078 19.0983 24.3891 17.6002 24.1689C16.8742 24.0671 16.1392 24.0417 15.4077 24.0932C14.8741 24.129 14.7905 24.0512 14.7883 23.5276C14.7883 22.5464 14.7883 21.5568 14.7883 20.5587C14.7883 20.0184 14.8612 19.9406 15.4313 19.9385C16.9894 19.9385 18.5496 19.9385 20.1077 19.9385H30.1465C30.2536 19.9385 30.3608 19.9385 30.4679 19.9385C30.8408 19.9574 30.9201 20.0268 30.9416 20.3968C31.1366 23.7505 30.5129 26.9149 28.7812 29.8586C27.2714 32.4535 24.9932 34.5367 22.2488 35.8321C22.0345 35.9309 21.8201 36.0066 21.6058 36.0907C21.5816 36.0984 21.5554 36.0981 21.5314 36.0897C21.5073 36.0814 21.4868 36.0654 21.4729 36.0444Z",
    fill: "#63B921",
  },
  {
    d: "M10.967 31.5495C10.9686 30.8277 11.1235 30.1141 11.4219 29.4543C11.7203 28.7945 12.1557 28.2029 12.7002 27.7174C13.2447 27.2319 13.8864 26.8631 14.5843 26.6345C15.2822 26.4059 16.021 26.3225 16.7536 26.3898C18.5839 26.5559 19.947 27.5336 20.8707 29.0685C21.8673 30.7253 21.8351 32.4326 20.9971 34.1421C20.3778 35.4036 19.5205 36.5201 18.6268 37.6051C18.001 38.3641 17.3151 39.0769 16.6315 39.7771C16.3571 40.0609 16.2414 40.0735 15.9885 39.817C14.3532 38.1686 12.8144 36.4528 11.715 34.3923C11.218 33.5246 10.9602 32.5448 10.967 31.5495ZM14.0168 31.7472C14.0275 32.9457 15.0433 33.9591 16.2457 33.9108C17.5895 33.8561 18.5668 32.8595 18.5539 31.6337C18.541 30.3595 17.5487 29.468 16.2607 29.4869C15.9605 29.4856 15.6632 29.5437 15.3865 29.6576C15.1097 29.7715 14.8591 29.9388 14.6497 30.1498C14.4403 30.3607 14.2763 30.6109 14.1676 30.8853C14.0588 31.1598 14.0075 31.4529 14.0168 31.7472Z",
    fill: "#1B5546",
  },
];

/**
 * Renders the printable wishlist card directly onto a crisp 2x HTML5 canvas
 * matching the Figma export layout without CSS color-parser issues.
 */
export async function renderWishlistPngBlob(
  name: string,
  items: WishlistItem[]
): Promise<Blob> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1200;
  const padX = 104;
  const padTop = 96;
  const rowHeight = 56;
  const headerBlockHeight = 96;
  const subTitleHeight = 54;
  const listHeight = Math.max(items.length, 1) * rowHeight;
  const footerHeight = 110;
  const totalHeight = Math.max(
    760,
    padTop + headerBlockHeight + subTitleHeight + listHeight + footerHeight + 60
  );

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = totalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  // Pure white background
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, totalHeight);

  const fontFamily = '"Sora", system-ui, -apple-system, sans-serif';

  // Title
  ctx.fillStyle = "#171717";
  ctx.font = `400 44px ${fontFamily}`;
  ctx.textBaseline = "top";
  ctx.fillText(name, padX, padTop, width - padX * 2);

  // Top divider
  const topDividerY = padTop + 82;
  ctx.strokeStyle = "#E5E5E5";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padX, topDividerY);
  ctx.lineTo(width - padX, topDividerY);
  ctx.stroke();

  const bottomDividerY = totalHeight - 132;
  const contentCenterY = (topDividerY + bottomDividerY) / 2;

  // Watermark emblem centered in the list region
  ctx.save();
  ctx.globalAlpha = 0.09;
  const emblemScale = 8.6;
  const emblemW = 32 * emblemScale;
  const emblemH = 40 * emblemScale;
  ctx.translate(width / 2 - emblemW / 2, contentCenterY - emblemH / 2);
  ctx.scale(emblemScale, emblemScale);
  for (const p of EMBLEM_PATHS) {
    ctx.fillStyle = p.fill;
    ctx.fill(new Path2D(p.d));
  }
  ctx.restore();

  // Subtitle
  const subY = topDividerY + 38;
  ctx.fillStyle = "#525252";
  ctx.font = `400 22px ${fontFamily}`;
  ctx.textBaseline = "top";
  ctx.fillText("My grocery essentials", padX, subY);

  // Items list
  let rowY = subY + 62;
  ctx.font = `400 24px ${fontFamily}`;
  for (const item of items) {
    ctx.fillStyle = "#171717";
    ctx.textAlign = "left";
    ctx.fillText(item.name, padX, rowY, width - padX * 2 - 180);

    ctx.fillStyle = "#262626";
    ctx.textAlign = "right";
    ctx.fillText(`${item.quantity} ${unitAbbr(item.unit)}`, width - padX, rowY);
    rowY += rowHeight;
  }

  // Bottom divider
  ctx.strokeStyle = "#E5E5E5";
  ctx.beginPath();
  ctx.moveTo(padX, bottomDividerY);
  ctx.lineTo(width - padX, bottomDividerY);
  ctx.stroke();

  // Footer text
  ctx.fillStyle = "#A3A3A3";
  ctx.font = `400 20px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.fillText(
    "Made with GROCERA · Your groceries delivered.",
    width / 2,
    bottomDividerY + 40
  );

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("PNG export failed"))),
      "image/png"
    );
  });
}
