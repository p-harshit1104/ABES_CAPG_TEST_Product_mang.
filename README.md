# XYZ Commerce — Angular Ecommerce SPA

An Angular Single Page Application for XYZ Company's Ecommerce platform.  
Built as part of the **Product Management Angular Assessment**.

---

## Features

- **Routing** — Two pages with Angular Router; default route redirects to Search Product
- **Search Product Page** — Search by product name (case-insensitive) and/or filter by category
- **Product List Page** — Displays all products loaded from `assets/db.json` via `HttpClient`
- **Delete Product** — Removes a product row from the list without page reload
- **HttpClient** — Fetches product data from local JSON file (`assets/db.json`)
- **Two-way Binding** — Uses `[(ngModel)]` via `FormsModule`
- **Pipes** — `titlecase` and `number` pipes for display formatting

---

## Project Structure

```
xyz-ecommerce/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── search-product/
│   │   │   │   ├── search-product.component.ts
│   │   │   │   ├── search-product.component.html
│   │   │   │   ├── search-product.component.css
│   │   │   │   └── search-product.component.spec.ts
│   │   │   └── product-list/
│   │   │       ├── product-list.component.ts
│   │   │       ├── product-list.component.html
│   │   │       ├── product-list.component.css
│   │   │       └── product-list.component.spec.ts
│   │   ├── models/
│   │   │   └── product.model.ts
│   │   ├── services/
│   │   │   ├── product.service.ts
│   │   │   └── product.service.spec.ts
│   │   ├── app-routing.module.ts
│   │   ├── app.module.ts
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   └── app.component.css
│   ├── assets/
│   │   └── db.json              ← Product data
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
└── tsconfig.spec.json
```

---

## Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | — | Redirects to `/search-product` |
| `/search-product` | `SearchProductComponent` | Search by name and category |
| `/product-list` | `ProductListComponent` | View and delete products |
| `/**` | — | Redirects to `/search-product` |

---

## Setup & Run

### Prerequisites
- Node.js (v18 or above)
- Angular CLI (`npm install -g @angular/cli`)

### Steps

```bash
# 1. Navigate into the project
cd xyz-ecommerce

# 2. Install dependencies
npm install

# 3. Start the development server
ng serve

# 4. Open in browser
# Visit: http://localhost:4200
```

### Run Unit Tests

```bash
ng test
```

### Build for Production

```bash
ng build
```

---

## Key Angular Concepts Used

| Concept | Usage |
|---|---|
| `RouterModule` | Navigation between Search and List pages |
| `redirectTo` | Default route redirects to `/search-product` |
| `routerLink` | Navigation links in navbar |
| `routerLinkActive` | Highlights active nav link |
| `router-outlet` | Renders routed component |
| `HttpClientModule` | Fetches `assets/db.json` |
| `FormsModule` / `ngModel` | Two-way binding on search inputs |
| `*ngFor` | Renders product rows |
| `*ngIf` / `ng-template` | Conditional rendering (loading, empty state) |
| `titlecase` pipe | Capitalises product names and categories |
| `number` pipe | Formats price to 2 decimal places |

---

## db.json (assets/db.json)

```json
[
    { "pid": 1001, "pname": "peter england Jacket", "price": 4500.2345, "category": "clothing" },
    { "pid": 1002, "pname": "nike cutshoe",         "price": 5000.2345, "category": "footwear" },
    { "pid": 1003, "pname": "dell inspiron",         "price": 55000.2345, "category": "electronics" },
    { "pid": 1004, "pname": "samsung galaxy note",   "price": 17000.2345, "category": "mobile" },
    { "pid": 1005, "pname": "iphone i7",             "price": 75000.2345, "category": "mobile" }
]
```
