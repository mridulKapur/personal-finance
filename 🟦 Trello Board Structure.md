🟦 Trello Board Structure
1. Backlog (Ideas & Future Enhancements)
Bank sync (auto-import transactions)
AI spending insights
Shared household accounts
Export to PDF for taxes
Dark mode toggle
2. Version 1 – Core MVP
Goal: Build the basic manual finance tracker.
✅ Setup Project
Initialize NestJS project with TypeORM & PostgreSQL/MySQL
Configure Docker (optional)
Setup DB schema migrations
✅ User Accounts
Auth module (JWT, bcrypt)
Register / Login APIs
User table (id, email, password, currency_pref)
✅ Categories
Predefined seed data (Food, Rent, Bills, etc.)
CRUD endpoints for custom categories
✅ Transactions
Transaction table (id, user_id, amount, category_id, date, note, type: income/expense)
Endpoints: Add, Edit, Delete
Filter by date & category
✅ Dashboard
API: Get monthly summary (income, expense, balance)
API: Category breakdown (group by category)
✅ Frontend Integration
(If building) Simple React/Angular frontend or Swagger UI for testing
3. Version 2 – Smart MVP
Goal: Add recurring transactions, budgeting, and trends.
✅ Recurring Transactions
New table: recurring_rules (interval, amount, category, next_run_date)
Cron job in NestJS to auto-generate entries
✅ Budgets
Budget table (user_id, category_id, limit_amount, period)
API: Set & fetch budgets
Notification service (budget exceeded)
✅ Analytics
API: Trends across months
Savings growth chart
✅ Export
CSV export endpoint
4. Version 3 – Growth
Goal: Automation & advanced features.
✅ Bank Sync
External API integration (Plaid/Yodlee if available in your region)
Sync transactions → insert into DB
✅ AI Insights
Simple rule-based suggestions first (spending % increase)
Later integrate ML/LLM for deeper insights
✅ Goals & Savings Buckets
Goals table (target amount, deadline)
Progress tracker API
✅ Multi-device Sync
Enable WebSockets or push notifications for real-time updates
Mobile app wrapper (React Native/Ionic)
5. In Progress
Move active tasks here (e.g., “Implement JWT auth”).
6. Testing / Review
Unit tests with Jest
Integration tests for APIs
Test DB migrations
7. Done
Move completed features here 🎉