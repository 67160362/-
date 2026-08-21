# เส้นทางลูกค้าอุตสาหกรรมเยื่อและกระดาษ (Pulp & Paper Customer Journey)

หน้าเว็บ Frontend ที่แปลง User Journey Map จากไฟล์ PDF ให้เป็นเว็บไซต์แบบ interactive
ครอบคลุม 5 ขั้นตอน: ค้นหาซัพพลายเออร์ → ขอตัวอย่าง & ประเมิน → สั่งซื้อ & ทำสัญญา →
ขนส่ง & ตรวจรับ → ผลิต & ซื้อซ้ำ พร้อม Actions, Touchpoints, Emotions, Pain Points
และ Opportunities ของแต่ละขั้นตอน

## โครงสร้างไฟล์
```
├── index.html    # โครงหน้าเว็บทั้งหมด
├── styles.css    # ธีมกระดาษคราฟท์ + ระบบดีไซน์
└── script.js     # scroll progress, active nav, reveal animation
```

## วิธีใช้งาน
เปิด `index.html` ในเบราว์เซอร์ได้เลย ไม่ต้อง build หรือ install อะไรเพิ่ม
(ใช้ Google Fonts ผ่าน CDN จึงต้องต่ออินเทอร์เน็ตตอนโหลดฟอนต์)

## Deploy ขึ้น GitHub Pages (ถ้าต้องการ)
1. Push โฟลเดอร์นี้ขึ้น GitHub repo
2. ไปที่ Settings → Pages → เลือก branch `main` และ root folder
3. รอสักครู่แล้วเข้าลิงก์ที่ GitHub Pages ให้มา
