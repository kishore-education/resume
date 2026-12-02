# Flame — Gas agency order planning

A React dashboard and FastAPI service for managing customer contacts, recording cylinder orders, and estimating repeat demand from WhatsApp activity. MySQL or SQLite can store the customer, product, order, and imported chat records.

## Run locally

### 1. Create the database

For MySQL, create a database and an account for the app (adjust the credentials to your local setup):

```sql
CREATE DATABASE gas_agency CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'sales_user'@'localhost' IDENTIFIED BY 'change_me';
GRANT ALL PRIVILEGES ON gas_agency.* TO 'sales_user'@'localhost';
```

### 2. Configure and start the API

```powershell
cd backend
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
# Edit .env with your MySQL username and password.
uvicorn app.main:app --reload
```

For a local SQLite database instead, set `DATABASE_URL=sqlite:///./flame.db` in `backend/.env`. The API creates its tables and catalog entries on startup. Interactive API documentation is at `http://localhost:8000/docs`.

To load the supplied WhatsApp export into the local database, run from `backend`:

```powershell
python -m app.import_whatsapp "../../WhatsApp Chat with Dad.txt"
```

The importer archives the messages, adds customer contacts when a phone number appears with a supported cylinder size, and seeds the catalog. Entries with a phone number and cylinder size are used as forecast activity signals, not saved as confirmed orders.

### 3. Start the React app

In a second terminal from the project root:

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite development server proxies API requests to FastAPI on port `8000`; set `VITE_API_URL` to override the default `/api` path if needed.

## Run backend tests

From the project directory:

```powershell
cd backend
python -m unittest discover -s tests -v
```

The customer-segmentation tests use an in-memory SQLite database and do not require MySQL.

## Using the dashboard

1. Review the supported gas products and cylinder sizes in **Products**. The catalog is limited to **5, 12, 17, and 19 kg** cylinders.
2. Select **Add order**, choose an existing customer or add a new customer, enter the order date and cylinder quantities, and save.
3. Review customer activity and predicted orders on **Overview**. The forecast combines repeat WhatsApp customer-and-size activity with manually recorded orders; it is an estimate, not a confirmed delivery.

The upcoming order estimates use each repeat customer's median gap between activity dates and their latest observed cylinder basket. Customers with fewer than two activity dates are excluded from the repeat forecast. Chat mentions may not represent completed orders, so confirm predictions before scheduling deliveries. Customers with no recorded order or matching chat activity for at least 30 days are listed as dormant.

## API routes

- `GET /api/dashboard` — order forecasts, customer activity, and recent order signals.
- `GET|POST /api/orders` — list and record customer orders.
- `GET|POST /api/customers` — list customer follow-up segments and create customers.
- `GET|POST /api/products` — list or add gas products using the supported cylinder sizes.
- `GET /api/health` — API health check.

This initial version is designed for a single agency workspace. It does not include user login or role management.
