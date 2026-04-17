import QRCode from "qrcode";

export async function createQrDataUrl(payload: string) {
  return QRCode.toDataURL(payload, {
    errorCorrectionLevel: "M",
    margin: 1,
    scale: 8,
    color: {
      dark: "#12312B",
      light: "#F6F4EE",
    },
  });
}

export async function createQrSvg(payload: string) {
  return QRCode.toString(payload, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 1,
    color: {
      dark: "#12312B",
      light: "#F6F4EE",
    },
  });
}
