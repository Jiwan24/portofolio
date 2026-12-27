# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# Personal Portfolio Website – Rahmat Hidayat

**Versi:** 1.1  
**Platform:** Web Application  
**Framework:** Next.js  
**Deployment:** Vercel  
**Jenis Aplikasi:** Full-Stack Personal Portfolio Website

---

## 1. Project Overview

Personal Portfolio Website merupakan website profesional untuk memperkenalkan identitas, kemampuan teknis, pendidikan, dan proyek yang pernah dikembangkan oleh Rahmat Hidayat.

Website ditujukan untuk mendukung pencarian kerja pada posisi:

- Junior .NET Developer
- Backend Developer
- Full-Stack Developer
- Software Developer

Website harus memiliki desain modern, responsif, cepat, dan mudah diakses oleh recruiter.

## 2. Technology Stack

Seluruh aplikasi akan menggunakan ekosistem Next.js tanpa ASP.NET Core atau backend terpisah.

### Frontend
| Technology | Purpose |
|---|---|
| Next.js (App Router) | Main framework |
| React | UI components |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| React Hook Form | Form management |
| Zod | Input validation |

### Backend
| Technology | Purpose |
|---|---|
| Next.js Route Handlers | API endpoints |
| Next.js Server Actions | Server-side operations |
| Zod | Server-side validation |
| Resend | Sending contact emails |

### Data Management
- TypeScript data files untuk proyek, skills, dan pendidikan.
- Static assets untuk gambar dan CV.
- Supabase PostgreSQL sebagai opsi pengembangan berikutnya jika membutuhkan database dinamis atau admin dashboard.

### Deployment
| Technology | Purpose |
|---|---|
| Vercel | Hosting dan deployment |
| GitHub | Source code management |
| Vercel Environment Variables | Secrets dan konfigurasi |

**Keputusan:** MVP tidak membutuhkan SQL Server maupun database terpisah. Data portofolio bersifat statis dan dikelola melalui file TypeScript. Contact form menggunakan Resend untuk mengirim pesan ke email pemilik website.

---

## 3. Application Architecture

Aplikasi menggunakan arsitektur Full-Stack Next.js.

Browser
↓
Next.js Application (Vercel)
↓
App Router
├── UI Components
├── Server Components
├── Client Components
├── Server Actions
└── Route Handlers
       ↓
   Resend Email API

Data proyek, skills, pendidikan, dan informasi profil disimpan dalam file TypeScript dan static assets.

Tidak terdapat service ASP.NET Core maupun server backend terpisah.

## 4. Website Pages

### 4.1 Homepage

Menjadi halaman utama yang memperkenalkan pemilik website.

Konten:
- Foto profil.
- Nama lengkap.
- Professional title.
- Deskripsi singkat.
- Tombol Download CV.
- Tombol View Projects.
- GitHub.
- LinkedIn.

Headline:

"Building Software Solutions with Modern Technologies."

### 4.2 About Me

Menampilkan:
- Profil profesional.
- Latar belakang pendidikan.
- Ketertarikan terhadap software development.
- Fokus pada backend development.
- Tujuan karier.

### 4.3 Skills

Menampilkan kemampuan teknis berdasarkan kategori.

**Backend Development**
- C#
- ASP.NET Core
- .NET Framework
- Entity Framework Core
- LINQ
- RESTful API

**Frontend Development**
- Next.js
- React.js
- TypeScript
- JavaScript
- HTML
- CSS
- Tailwind CSS

**Database**
- Microsoft SQL Server
- MySQL
- SQL
- Stored Procedures
- Database Design

**Tools**
- Git
- GitHub
- Postman
- Visual Studio
- VS Code

Kemampuan yang ditampilkan harus mencerminkan pengalaman aktual, bukan sekadar teknologi yang pernah dibaca dokumentasinya.

### 4.4 Projects

Menampilkan seluruh proyek dalam bentuk project cards.

Setiap card memiliki:
- Thumbnail.
- Nama proyek.
- Deskripsi singkat.
- Technology tags.
- Project category.
- View Details.
- GitHub link.
- Live Demo link jika tersedia.

Proyek awal:

**1. Otopart Management System**
- ASP.NET Core Web API
- C#
- SQL Server
- Entity Framework Core
- Repository Pattern
- React.js

**2. Inventory Management System**
- .NET Framework
- C#
- ASP.NET Web Forms
- SQL Server
- DAO Pattern
- Stored Procedures

**3. Alonica Cafe Management System**
- Laravel
- PHP
- MySQL
- Blade
- Livewire

**4. Online Catering Platform**
- Laravel
- PHP
- MySQL
- Tailwind CSS
- Midtrans

### 4.5 Project Detail

Halaman detail setiap proyek menampilkan:

1. Project overview.
2. Problem statement.
3. Project objectives.
4. Main features.
5. Technology stack.
6. Responsibilities.
7. Technical implementation.
8. Application screenshots.
9. Challenges and solutions.
10. GitHub repository.
11. Live demo.

### 4.6 Education

Menampilkan:
- Universitas Dipa Makassar.
- Program Studi Teknik Informatika.
- Gelar sesuai ijazah.
- Periode pendidikan.

### 4.7 Contact

Menampilkan informasi kontak:

- Email.
- LinkedIn.
- GitHub.

Contact Form:

| Field | Type |
|---|---|
| Name | Text |
| Email | Email |
| Subject | Text |
| Message | Textarea |

Fitur:
- Validasi menggunakan Zod.
- Submit menggunakan HTTP POST.
- Backend memproses pesan menggunakan Next.js Route Handler.
- Pesan dikirim melalui Resend.
- Loading state.
- Success notification.
- Error notification.
- Rate limiting dan spam protection.

---

## 5. Functional Requirements

| ID | Feature | Priority |
|---|---|---|
| FR-01 | Homepage | Must Have |
| FR-02 | About Me | Must Have |
| FR-03 | Skills | Must Have |
| FR-04 | Projects List | Must Have |
| FR-05 | Project Details | Must Have |
| FR-06 | Download CV | Must Have |
| FR-07 | Contact Information | Must Have |
| FR-08 | Contact Form | Must Have |
| FR-09 | Project Filtering | Should Have |
| FR-10 | Dark / Light Mode | Could Have |
| FR-11 | Blog | Future Enhancement |
| FR-12 | Admin Dashboard | Future Enhancement |

## 6. Project Structure

Struktur folder menggunakan Next.js App Router.

```text
rahmat-portfolio/
│
├── public/
│   ├── images/
│   ├── projects/
│   ├── profile/
│   └── cv/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx
│   │   │
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   │
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── about/
│   │   ├── projects/
│   │   ├── contact/
│   │   └── ui/
│   │
│   ├── data/
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── education.ts
│   │
│   ├── lib/
│   │   ├── resend.ts
│   │   └── validations/
│   │       └── contact.schema.ts
│   │
│   └── types/
│       ├── project.ts
│       ├── skill.ts
│       └── contact.ts
│
├── .env.local
├── .gitignore
├── next.config.ts
├── package.json
└── tsconfig.json
```

## 7. Data Management

### Projects Data

Informasi proyek dikelola menggunakan TypeScript.

Contoh:

```typescript
export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  category: string;
  thumbnail: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
}
```

Contoh data:

```typescript
export const projects: Project[] = [
  {
    id: 1,
    title: "Otopart Management System",
    slug: "otopart-management-system",
    description: "Automotive sparepart management application.",
    technologies: [
      "ASP.NET Core",
      "SQL Server",
      "Entity Framework Core",
      "React.js"
    ],
    category: "Backend Development",
    thumbnail: "/projects/otopart.png",
    githubUrl: "",
    demoUrl: "",
    featured: true
  }
];
```

Keuntungan pendekatan ini:
- Tidak membutuhkan database untuk MVP.
- Data mudah dikelola.
- Tidak membutuhkan query database untuk menampilkan proyek.
- Cocok untuk deployment melalui Vercel.

## 8. API Requirements

MVP hanya membutuhkan endpoint untuk contact form.

### Contact Endpoint

`POST /api/contact`

Request:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Job Opportunity",
  "message": "I would like to discuss a job opportunity."
}
```

Response Success:

```json
{
  "success": true,
  "message": "Message sent successfully."
}
```

Response Error:

```json
{
  "success": false,
  "message": "Unable to send message."
}
```

Server melakukan validasi, pembatasan spam, dan pengiriman email melalui Resend.

## 9. UI/UX Design Direction

**Design Style:** Modern, Minimalist, Developer Portfolio.

Visual direction:
- Clean interface.
- Modern typography.
- Spacious layouts.
- Smooth animation.
- Responsive navigation.
- Professional project cards.
- Consistent color palette.

Rekomendasi warna:
- Primary: Dark Navy.
- Secondary: White.
- Accent: Blue.
- Supporting: Slate Gray.

Pastikan desain tidak terlalu ramai. Tujuan utama website adalah membuat recruiter mudah memahami kemampuan dan proyek yang pernah dikerjakan.

## 10. SEO Requirements

- Metadata setiap halaman.
- Dynamic metadata untuk halaman project detail.
- Sitemap XML.
- Robots.txt.
- Open Graph metadata.
- Semantic HTML.
- Optimized images.
- Descriptive URL slugs.

## 11. Non-Functional Requirements

**Performance**
- Optimasi gambar.
- Gunakan Next.js Image.
- Gunakan Server Components secara default.
- Client Components hanya untuk interaksi.
- Hindari JavaScript yang tidak diperlukan.

**Security**
- API key disimpan pada environment variables.
- Jangan mengekspos secret ke client.
- Validasi request pada server.
- Terapkan rate limiting pada endpoint kontak.
- Gunakan HTTPS.

**Responsive**
- Desktop.
- Laptop.
- Tablet.
- Smartphone.

## 12. Deployment

Platform: Vercel.

Tahapan:

1. Membuat repository GitHub.
2. Push project Next.js.
3. Menghubungkan GitHub dengan Vercel.
4. Mengatur environment variables.
5. Melakukan deployment.
6. Menghubungkan custom domain jika tersedia.
7. Melakukan pengujian website setelah deployment.

Environment Variables:

```env
RESEND_API_KEY=your_api_key
CONTACT_EMAIL=your_email
```

Jangan pernah memasukkan file `.env.local` ke GitHub.

## 13. Development Roadmap

### Phase 1 – Project Setup
- Setup Next.js.
- Setup TypeScript.
- Setup Tailwind CSS.
- Setup struktur folder.
- Setup GitHub.

### Phase 2 – UI Development
- Navbar.
- Hero Section.
- About Section.
- Skills Section.
- Projects Section.
- Contact Section.
- Footer.

### Phase 3 – Application Logic
- Dynamic project detail.
- Project filtering.
- Contact form.
- Email integration.
- Form validation.

### Phase 4 – Optimization
- Responsive testing.
- SEO.
- Performance optimization.
- Accessibility.
- Error handling.

### Phase 5 – Deployment
- GitHub integration.
- Vercel deployment.
- Environment configuration.
- Production testing.

## 14. Definition of Done

Website dianggap selesai apabila:

- Semua halaman utama berfungsi.
- Informasi profil sudah lengkap.
- Seluruh proyek memiliki detail dan screenshot.
- Project filtering berfungsi.
- Contact form berhasil mengirim email.
- Website responsive.
- SEO dasar sudah diterapkan.
- Tidak terdapat error kritis.
- Website berhasil di-deploy ke Vercel.
- Website dapat diakses melalui URL publik.

## 15. Final Product Goal

Menghasilkan personal portfolio website modern berbasis Next.js yang dapat digunakan sebagai media personal branding, dokumentasi proyek, dan pendukung proses melamar pekerjaan sebagai Junior .NET Developer maupun Software Developer.

**Final Stack: Next.js + TypeScript + Tailwind CSS + Resend + Vercel.**

Tidak menggunakan ASP.NET Core, tidak menggunakan SQL Server, dan tidak membutuhkan backend server terpisah untuk MVP.