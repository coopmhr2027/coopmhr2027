# ระบบประเมินผลการปฐมนิเทศสมาชิกใหม่ ประจำปี 2570

หน้าเว็บแบบ Single Page Application นี้ใช้ไฟล์ต้นฉบับ [loan_2570.pdf](./loan_2570.pdf) เพื่อสรุปเนื้อหาและสร้างแบบทดสอบ 10 ข้อ เกณฑ์ผ่านร้อยละ 80 และออกใบรับรอง A4 สำหรับผู้ผ่านการประเมิน

## วางไฟล์

1. วาง `index.html`, `loan_2570.pdf` และ `logo.png` ไว้ที่ root ของ repository
2. หากต้องการเปลี่ยนโลโก้ ให้ทดแทนไฟล์ `logo.png` โดยยังคงชื่อไฟล์เดิม หรือแก้ชื่อไฟล์ใน `src="logo.png"` ของ `index.html`
3. ไฟล์ PDF ต้องมีชื่อ `loan_2570.pdf` เพื่อให้ปุ่มเปิด/ดาวน์โหลดทำงาน

## เปิดใช้งานบน GitHub Pages

1. Push ไฟล์ทั้งหมดขึ้น branch `main`
2. เปิด Settings > Pages
3. ที่ Build and deployment เลือก Source: Deploy from a branch
4. เลือก Branch: `main` และ Folder: `/ (root)` จากนั้นกด Save
5. รอให้ Deployment เสร็จ แล้วเปิด URL ที่ระบบ GitHub Pages แสดง

## บันทึกผลลง Google Sheets (ไม่บังคับ)

ใน `index.html` ค้นหา `GOOGLE_SHEET_WEBHOOK_URL`

1. เปิด Google Sheet ที่ต้องการบันทึกผล
2. เลือก Extensions > Apps Script
3. คัดลอกโค้ดจาก [appsscript.gs](./appsscript.gs) ไปวางแทนโค้ดเดิม
4. เลือก Deploy > New deployment > Web app
5. ตั้ง Execute as: Me และ Who has access: Anyone
6. นำ Web app URL ไปใส่ใน `const GOOGLE_SHEET_WEBHOOK_URL = ''` ของ `index.html`
7. ถ้าต้องการใช้ Sheet ที่แยกจาก Spreadsheet ที่ผูก Apps Script ให้กำหนด `SPREADSHEET_ID`
