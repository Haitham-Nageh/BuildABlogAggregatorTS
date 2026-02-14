# Gator 🐊 - RSS Feed Aggregator CLI

Gator is a powerful Command Line Interface (CLI) tool built with **Node.js**, **TypeScript**, and **PostgreSQL**. It allows users to follow their favorite RSS feeds, aggregate posts in the background, and browse them directly from the terminal.

## Features
- **User Management**: Simple login/registration system.
- **Feed Management**: Add, follow, and unfollow RSS feeds.
- **Automated Aggregation**: A long-running background worker to fetch latest posts.
- **Relational Storage**: Powered by Drizzle ORM and PostgreSQL for fast querying.
- **Clean Middleware**: Robust command handling with user session validation.

## Prerequisites
Before running Gator, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18+)
- [PostgreSQL](https://www.postgresql.org/)
- [npm](https://www.npmjs.com/)

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/gator.git](https://github.com/YOUR_USERNAME/gator.git)
   cd gator
2. **Install dependencies:**
   ```bash
   npm install
3. **Database Configuration:**
   Create a .gatorconfig.json file in your home directory (or use the one created by the app) and ensure your PostgreSQL connection string is correct.
4.**Migrations:**
Push the schema to your database:
     ```bash
   npx drizzle-kit migrate
## Usage

### Register and Login
```bash
npm run start register <username>
npm run start login <username>
````
## Managing Feeds
  ```bash
# Add a new feed
npm run start addfeed "Hacker News" [https://news.ycombinator.com/rss](https://news.ycombinator.com/rss)
````

# List all feeds in the database
npm run start feeds

# Follow/Unfollow a feed
```bash
npm run start follow <url>
npm run start unfollow <url>
```
##Aggregating & Browsing
To start the background worker (keep this running in one terminal):
```bash
   npm run start agg 1m
```
To browse the latest posts (in another terminal):
```bash
npm run start browse 10
```
##Database Schema
The project uses 4 main tables:

users: Stores registered users.

feeds: Stores RSS feed sources.

feed_follows: Junction table for many-to-many user-feed relationships.

posts: Stores the fetched content for browsing.
