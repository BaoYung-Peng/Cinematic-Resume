# RE:Origin

鮑圓鵬的影像履歷，使用 Vue 3、TypeScript、Vite 與 Tailwind CSS 製作。

## 在本機執行

使用 Node.js 22.12 以上版本，在專案目錄執行以下指令。

```powershell
npm.cmd install
npm.cmd run dev
```

開啟終端機顯示的本機網址，預設為 `http://localhost:3000`。

## 影片來源

播放器預設從 Vercel Blob 載入影片，並使用 `public/images/cover.jpg` 作為播放器封面。

若需要取得 Git LFS 中的本機影片備份，可使用 `git lfs pull`。

若需要更換影片或封面，可將 `.env.example` 複製為 `.env.local`，再分別設定 `VITE_FILM_URL` 或 `VITE_STILL_IMAGE_URL`。

## 建置與預覽

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```
