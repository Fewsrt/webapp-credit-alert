# คู่มือการ Deploy ระบบสร้างบิลยอดเรียกเก็บเงิน

## การเตรียมการ

### 1. ตั้งค่า Environment Variables

สร้างไฟล์ `.env.local` จาก `.env.example`:

```bash
cp .env.example .env.local
```

แก้ไขไฟล์ `.env.local` และใส่ค่า:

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

### 2. ตรวจสอบ Firebase

- สร้าง Firebase project
- เปิดใช้งาน Firestore
- สร้าง collection `line_users` พร้อม documents ที่มี fields:
  - `userId` (string)
  - `displayName` (string)  
  - `status` (string) - ค่า "active", "inactive", หรือ "blocked"

## การ Deploy ด้วย Docker

### 1. Deploy อัตโนมัติ

```bash
./deploy.sh
```

### 2. Deploy แบบ Manual

```bash
# Build images
docker compose build

# Start services
docker compose up -d

# ตรวจสอบสถานะ
docker compose ps
```

### 3. การใช้งาน Backend ภายนอก

หากต้องการใช้ backend ที่รันอยู่ที่อื่น:

1. แก้ไขไฟล์ `docker-compose.yml`
2. Comment out service `backend`
3. ตั้งค่า `NEXT_PUBLIC_BACKEND_URL` ใน `.env.local` ให้ชี้ไปยัง URL ภายนอก

## การใช้งาน

### 1. เข้าถึงระบบ

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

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

4. **Port conflicts**
   - ตรวจสอบว่า ports 3000 และ 3001 ไม่ถูกใช้งาน
   - แก้ไข ports ใน `docker-compose.yml` หากจำเป็น

## การพัฒนา

### 1. รันในโหมด Development

```bash
yarn dev
```

### 2. Build และ Test

```bash
# Lint
yarn lint

# Format
yarn format

# Build
yarn build
```

### 3. การแก้ไข Code

- ใช้ TypeScript สำหรับ type safety
- ใช้ ESLint และ Prettier สำหรับ code quality
- ใช้ React Hook Form + Zod สำหรับ form validation
