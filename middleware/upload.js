// ez mind lab3 server.js-bol van csak levalasztottam kulon fileba
import multer from 'multer';
import { existsSync, mkdirSync, unlinkSync } from 'fs';
// feltoltesi mappa elkeszitese
const uploadDir = './uploads';
if (!existsSync(uploadDir)) {
  mkdirSync(uploadDir);
}
// multer middleware elokeszitese
export const upload = multer({
  dest: uploadDir,
  limits: {
    // 2 MB-s meret limit
    fileSize: 2 * 1024 * 1024,
  },
});

export function removeUploadedFile(file) {
  if (file) {
    unlinkSync(file.path);
  }
}
