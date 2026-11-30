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

播放器預設讀取 `public/video/Re_Origin.mp4`。正式建置時，Vite 會將影片複製到 `dist/video/Re_Origin.mp4`。

影片透過 Git LFS 追蹤。複製專案後，可使用 `git lfs pull` 下載影片。

若需要更換影片或封面，可將 `.env.example` 複製為 `.env.local`，再分別設定 `VITE_FILM_URL` 或 `VITE_STILL_IMAGE_URL`。

## 建置與預覽

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```
