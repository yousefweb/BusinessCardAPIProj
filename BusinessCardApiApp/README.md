# BusinessCardAPI  
Full-stack application for managing Business Cards with clean code, modern design, and multi-format import/export.

---

## 📌 Overview

**BusinessCardAPI** is a complete solution for creating, listing, importing, exporting, and managing digital business cards.  
The system includes:



- ✅ .NET 6 Web API (C#)  
- ✅ Angular 16 Frontend  
- ✅ SQL Server Database  
- ✅ CSV / XML Import with preview     
- ✅ QR Code Import  
- ✅ CSV / XML Export  
- ✅ Base64 Photo Support  
- ✅ Bootstrap UI  

---

## ✅ Features

### 🔹 Core CRUD
- Add new business card  
- Delete card  
- List all business cards  

### 🔹 Import (CSV / XML)
- Upload CSV or XML  
- Backend parses file  
- Angular preview  
- Bulk save  

### 🔹 QR Code Import
- Upload QR image  
- Decode using ZXing.Net  
- Parse fields  
- Preview and save  

### 🔹 Export (CSV / XML)
- One-click download  
- CSV with header  
- XML matching import schema  

### 🔹 Validation
- Required fields checked  
- Email validation  
- Max photo size 1 MB  
- Nullable DateOfBirth allowed  

---

## ✅ Technologies Used

### Backend
- ASP.NET Core 6  
- Entity Framework Core  
- SQL Server  
- ZXing.Net Bindings  
- Swagger (Swashbuckle)  

### Frontend
- Angular 16  
- Bootstrap 5  
- Angular Material  
- HttpClient  

---

## ✅ Architecture (Plain Text)

### Backend (API)
- **Controllers**  
  - BusinessCardController.cs  
- **Models**  
  - BusinessCard.cs  
- **Data Layer**  
  - AppDbContext.cs  
- **Program.cs**

### Frontend (Angular)
- Components  
  - business-card-form  
  - business-card-list  
  - import-cards  
- Service  
  - business-card.service.ts  
- Environment files  
  - environment.ts  
  - environment.prod.ts  

---

## ✅ Database Setup

### 1. Update connection string

{
"ConnectionStrings": {
"conn": "server=localhost\MSSQLSERVER01;Database=CodeProjDB;Trusted_Connection=True;TrustServerCertificate=True;"
}
}

### 2. Run migrations
From Visual Studio Package Manager Console:

Add-Migration InitialCreate
Update-Database

### 3-Backend Setup (API)
1. Restore and run
cd API/BusinessCardAPI
dotnet restore
dotnet run

### 4-Swagger UI
Open:
https://localhost:7115/swagger/index.html

### 5-Angular Setup (UI)
1. Install dependencies
cd UI/business-card-app
npm install

### 6-export 
export const environment = {
  production: false,
  apiUrl: "https://localhost:7115/api/BusinessCard"
};

### 7-HOST
ng serve --port 4200
http://localhost:4200

### 8-Import 
Import Formats
✅ CSV (header optional)
Name,Gender,DateOfBirth,Email,Phone,Address
Yousef Mohammad,Male,1995-06-10,john@example.com,0799123456,Amman.

✅ XML
<BusinessCards>
  <Card>
    <Name>Yousef Mohammad</Name>
    <Gender>Male</Gender>
    <DateOfBirth>1995-06-10</DateOfBirth>
    <Email>john@example.com</Email>
    <Phone>0799123456</Phone>
    <Address>Amman</Address>
    <PhotoBase64></PhotoBase64>
  </Card>
</BusinessCards>.

✅ QR Payload Format
Name|Gender|YYYY-MM-DD|Email|Phone|Address.

### 9-🔹 CRUD
Method	Endpoint	Description
GET	/api/BusinessCard	List all cards
GET	/api/BusinessCard/{id}	Get by ID
POST	/api/BusinessCard	Create
DELETE	/api/BusinessCard/{id}	Delete.

### 10-🔹Import
Method	Endpoint	Format
POST	/api/BusinessCard/import/csv	CSV
POST	/api/BusinessCard/import/xml	XML
POST	/api/BusinessCard/import/qr	QR Image

### 11-🔹Export
Method	Endpoint	Format
GET	/api/BusinessCard/export/csv	CSV file
GET	/api/BusinessCard/export/xml	XML file


✅ Credits

Developed by Yousef Aldeeb
Full-stack ASP.NET MVC / Angular Developer
