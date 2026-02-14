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
