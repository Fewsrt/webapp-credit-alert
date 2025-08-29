# ระบบสร้างบิลยอดเรียกเก็บเงิน

ระบบสร้างและส่งบิลยอดเรียกเก็บเงินผ่าน LINE โดยใช้ Next.js, MUI, และ Firebase

## คุณสมบัติ

- ✅ สร้างบิลยอดเรียกเก็บเงินด้วยฟอร์มที่ใช้งานง่าย
- ✅ เลือกผู้รับจากรายชื่อ LINE users ที่ active
- ✅ เพิ่ม/ลบรายการธุรกรรมได้หลายแถว
- ✅ Validation ครบถ้วนด้วย Zod + React Hook Form
- ✅ ส่งบิลไปยัง LINE ผ่าน backend API
- ✅ รองรับ error handling และแสดงข้อความภาษาไทย
- ✅ UI สวยงามด้วย Material-UI (MUI)
- ✅ Deploy ด้วย Docker ได้ทันที

## เทคโนโลยีที่ใช้

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **UI Framework**: Material-UI (MUI) v7
- **Form Management**: React Hook Form + Zod validation
- **Database**: Firebase Firestore (อ่านอย่างเดียว)
- **HTTP Client**: Axios
- **Deployment**: Docker + Docker Compose

## การติดตั้ง

### 1. Clone โปรเจกต์

```bash
git clone <repository-url>
cd line-frontend
```

### 2. ติดตั้ง Dependencies

```bash
yarn install
```

### 3. ตั้งค่า Environment Variables

สร้างไฟล์ `.env.local` จาก `.env.example`:

```bash
cp .env.example .env.local
```

แก้ไขไฟล์ `.env.local` และใส่ค่า Firebase และ Backend URL:

```env
# FRONTEND
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

### 4. รันในโหมด Development

```bash
yarn dev
```

เปิดเบราว์เซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

## การใช้งาน

### 1. เลือกผู้รับ

- ใช้ Autocomplete เพื่อค้นหาและเลือกผู้ใช้ LINE จาก Firebase
- แสดงเฉพาะผู้ใช้ที่มีสถานะ `active`

### 2. ระบุเดือน

- เลือกเดือนและปีที่ต้องการสร้างบิล
- รองรับรูปแบบ YYYY-MM

### 3. เพิ่มรายการธุรกรรม

- กดปุ่ม "เพิ่มรายการ" เพื่อเพิ่มแถวใหม่
- กรอกรายการและจำนวนเงิน
- ระบบจะคำนวณยอดรวมแบบเรียลไทม์

### 4. ส่งบิล

- กดปุ่ม "ส่งบิลไป LINE"
- ระบบจะส่งข้อมูลไปยัง backend API
- แสดงผลลัพธ์ผ่าน Snackbar

## การ Deploy ด้วย Docker

### 1. Build และ Deploy

```bash
./deploy.sh
```

### 2. คำสั่ง Docker ที่มีประโยชน์

```bash
# ดูสถานะ services
docker compose ps

# ดู logs
docker compose logs -f

# หยุด services
docker compose down

# Restart
docker compose restart

# Rebuild และ deploy
docker compose up -d --build
```

### 3. การใช้งาน Backend ภายนอก

หากต้องการใช้ backend ที่รันอยู่ที่อื่น:

1. แก้ไขไฟล์ `docker-compose.yml`
2. Comment out service `backend`
3. ตั้งค่า `NEXT_PUBLIC_BACKEND_URL` ใน `.env.local` ให้ชี้ไปยัง URL ภายนอก

## โครงสร้างโปรเจกต์

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Root layout with MUI Theme
│   ├── page.tsx        # หน้าหลัก (ฟอร์มสร้างบิล)
│   └── globals.css     # Global styles
├── components/          # React components
│   └── TransactionTable.tsx  # ตารางรายการธุรกรรม
├── lib/                # Utilities และ API clients
│   ├── firebaseClient.ts     # Firebase configuration
│   └── api.ts               # Backend API client
├── theme/              # MUI theme configuration
│   └── index.ts
└── types/              # TypeScript type definitions
    └── index.ts
```

## API Endpoints

### POST /send-flex-message

ส่งบิลไปยัง LINE ผ่าน backend

**Request Body:**

```json
{
  "userId": "string",
  "statementMonth": "2025-08",
  "transactionData": [
    {
      "transaction": "รายการ 1",
      "amount": 100.5
    }
  ]
}
```

**Response:**

- `200`: ส่งสำเร็จ
- `403`: ผู้ใช้ถูกบล็อก/ยกเลิกเพื่อน
- `5xx`: Server error

## การพัฒนา

### Lint และ Format

```bash
# ตรวจสอบ code style
yarn lint

# แก้ไข code style อัตโนมัติ
yarn lint:fix

# Format code
yarn format

# ตรวจสอบ format
yarn format:check
```

### Build

```bash
yarn build
```

## ข้อกำหนดระบบ

- Node.js 18+ หรือ 20+
- Yarn package manager
- Docker และ Docker Compose
- Firebase project พร้อม Firestore

## การแก้ไขปัญหา

### ปัญหาที่พบบ่อย

1. **Firebase connection error**
   - ตรวจสอบ Firebase configuration ใน `.env.local`
   - ตรวจสอบ Firestore rules

2. **Backend connection error**
   - ตรวจสอบ `NEXT_PUBLIC_BACKEND_URL`
   - ตรวจสอบว่า backend service รันอยู่

3. **Docker build error**
   - ตรวจสอบ Docker version
   - ลบ images เก่า: `docker system prune -a`

## License

MIT License
