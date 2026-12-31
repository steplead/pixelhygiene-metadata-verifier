#!/usr/bin/env node
// Zero-dependency JPEG/PNG/WebP metadata segment inspector.
// Usage: node inspect-headers.mjs <image-file>
import fs from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node inspect-headers.mjs <image-file>");
  process.exit(1);
}
const buf = fs.readFileSync(file);
const found = [];

if (buf[0] === 0xff && buf[1] === 0xd8) {
  // JPEG
  let i = 2;
  while (i + 4 <= buf.length && buf[i] === 0xff) {
    const marker = buf[i + 1];
    if (marker === 0xda) break; // SOS (image scan data)
    const len = buf.readUInt16BE(i + 2);
    const label = ({
      0xe1: "APP1 (EXIF/GPS/XMP)",
      0xeb: "APP11 (JUMBF/C2PA)",
      0xed: "APP13 (IPTC/Photoshop)",
      0xfe: "COM (Comment)"
    })[marker];
    if (label) found.push(`${label}: ${len} bytes`);
    i += 2 + len;
  }
} else if (buf.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
  // PNG
  let i = 8;
  while (i + 8 <= buf.length) {
    const len = buf.readUInt32BE(i);
    const type = buf.subarray(i + 4, i + 8).toString("ascii");
    if (["tEXt", "iTXt", "zTXt", "eXIf", "caBX"].includes(type)) {
      found.push(`PNG ${type}: ${len} bytes`);
    }
    if (type === "IEND") break;
    i += 12 + len;
  }
} else if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") {
  // WebP
  let i = 12;
  while (i + 8 <= buf.length) {
    const type = buf.subarray(i, i + 4).toString("ascii");
    const len = buf.readUInt32LE(i + 4);
    if (["EXIF", "XMP "].includes(type)) found.push(`WebP ${type.trim()}: ${len} bytes`);
    i += 8 + len + (len % 2);
  }
} else {
  console.log("Unsupported container format (supports JPEG, PNG, WebP).");
  process.exit(2);
}

console.log(found.length ? `Metadata found (${found.length}):\n- ${found.join("\n- ")}` : "CLEAN: No tracked metadata segments found.");
