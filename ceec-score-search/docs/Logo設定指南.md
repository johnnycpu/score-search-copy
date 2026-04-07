# Logo 圖片設定指南

## 📌 Logo 位置

目前 Logo 的占位符路徑為：
```
images/ceec-logo.png
```

## 🖼️ 圖片規格

| 項目 | 規格 |
|------|------|
| **檔名** | ceec-logo.png |
| **推薦尺寸** | 120px × 120px |
| **推薦格式** | PNG（透明背景）|
| **支援格式** | PNG / JPG / GIF / SVG |
| **檔案大小** | 建議 < 100KB |
| **背景** | 透明或白色 |

## 📂 設定步驟

### 方法 1：放置現有圖片（推薦）

1. 準備您的大考中心 Logo 圖片（PNG 格式，透明背景最佳）
2. 將檔案命名為 `ceec-logo.png`
3. 放在 `images/` 資料夾內
4. 重新整理瀏覽器頁面（Ctrl + F5）

### 方法 2：使用占位符

如果您現在沒有 Logo，可以：
- 繼續使用占位符進行開發
- 稍後再替換成真實圖片

## 🎨 替換圖片

若要改變 Logo，只需：
1. 準備新圖片
2. 覆蓋原有的 `images/ceec-logo.png`
3. 重新整理瀏覽器頁面

## ⚠️ 常見問題

### Q: 圖片顯示不出來？
**A:** 檢查清單：
- ✅ 檔名是否為 `ceec-logo.png`（大小寫相同）
- ✅ 檔案位置是否在 `images/` 資料夾
- ✅ 按 `Ctrl + Shift + R` 清除瀏覽器快取
- ✅ 在開發工具（F12）> Network 中檢查是否 404 錯誤

### Q: 圖片變形或不清晰？
**A:** 確保：
- ✅ 圖片尺寸為 120px × 120px（或 240px × 240px 用於高 DPI 螢幕）
- ✅ 圖片格式為 PNG（支援透明背景）
- ✅ 圖片清晰度達 72 DPI 以上

### Q: 如何調整 Logo 大小？
**A:** 編輯 `css/style.css`，搜尋 `.ceec-logo`：
```css
.ceec-logo {
    width: 120px;    /* 改為您想要的寬度 */
    height: 120px;   /* 改為您想要的高度 */
    /* ... 其他屬性 ... */
}
```

## 📐 Logo 尺寸建議

### 標準尺寸
- 128px × 128px（推薦）
- 120px × 120px（目前設定）
- 100px × 100px（緊湊版）

### 高分辨率版本
- 256px × 256px（2x DPI）
- 240px × 240px（2x DPI）

## 🔗 URL 替代方案

如果要使用線上圖片，編輯 `index.html`：
```html
<!-- 原本 -->
<img src="images/ceec-logo.png" alt="大考中心Logo" class="ceec-logo">

<!-- 改為線上 URL -->
<img src="https://example.com/path/to/logo.png" alt="大考中心Logo" class="ceec-logo">
```

## 📝 注意事項

- 本項目為示意網站，請勿使用真實的大考中心 Logo（著作權考量）
- 如要使用官方 Logo，請先取得許可
- 建議使用透明背景（PNG 格式）以適應不同背景

---

**需要幫助嗎？** 詳見 [README.md](../README.md) 和 [測試指南.md](./測試指南.md)
