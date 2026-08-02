import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    minimumFractionDigits: 0,
  }).format(price);
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function isAtLeast24HoursAhead(dateStr: string, slotStr: string) {
  if (!dateStr || !slotStr) return false;
  
  // Extract start hour from slot (e.g., "9 AM – 12 PM" -> 9)
  let hour = 0;
  const match = slotStr.match(/^(\d+)\s*(AM|PM)/i);
  if (match) {
    hour = parseInt(match[1]);
    const ampm = match[2].toUpperCase();
    if (ampm === "PM" && hour !== 12) hour += 12;
    if (ampm === "AM" && hour === 12) hour = 0;
  }

  const deliveryDateTime = new Date(dateStr);
  deliveryDateTime.setHours(hour, 0, 0, 0);

  const now = new Date();
  const minimumTime = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  return deliveryDateTime >= minimumTime;
}

export function formatWhatsAppNumber(phone: string) {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, "");
  
  // If it starts with 03, replace with 923
  if (cleaned.startsWith("03")) {
    return "92" + cleaned.substring(1);
  }
  
  // If it's already 11 digits and starts with 3, add 92
  if (cleaned.length === 10 && cleaned.startsWith("3")) {
    return "92" + cleaned;
  }
  
  // If it already starts with 92, return as is
  if (cleaned.startsWith("92") && cleaned.length >= 12) {
    return cleaned;
  }
  
  // Fallback
  return cleaned;
}

export function generateWhatsAppMessage(items: any[], total: number, customerDetails: any) {
  const cleanImageLink = (url: string) => {
    if (!url) return "No Image";
    if (url.startsWith("data:image")) return "Image Uploaded";
    return url;
  };

  const itemDetails = items
    .map(
      (item) =>
        `*${item.name.toUpperCase()}*
Qty: ${item.quantity}
${item.selectedFlavor ? `Flavor: ${item.selectedFlavor}\n` : ""}${item.selectedSize ? `Size: ${item.selectedSize}\n` : ""}Price: ${formatPrice(item.price * item.quantity)}
Photo: ${cleanImageLink(item.images[0])}`
    )
    .join("\n\n");

  const message = `
*BAKE DELIGHT ATELIER*
---------------------------
🖼️ *PREVIEW:* ${cleanImageLink(items[0]?.images[0])}
---------------------------

*ORDER INVOICE*
Order ID: #NEW
Status: PENDING

*CUSTOMER INFO*
Name: ${customerDetails.name}
Phone: ${customerDetails.phone}
Address: ${customerDetails.address}

*DELIVERY DETAILS*
Date: ${formatDate(customerDetails.deliveryDate)}
Slot: ${customerDetails.deliverySlot}
${customerDetails.notes ? `\n*NOTE:* "${customerDetails.notes}"` : ""}

*ORDER SUMMARY*
${itemDetails}

---------------------------
*TOTAL PAYABLE: ${formatPrice(total)}*
---------------------------

Handcrafted with precision for your special moments. Thank you for choosing Bake Delight.
  `.trim();

  return encodeURIComponent(message);
}

export async function compressImage(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
    };
  });
}
