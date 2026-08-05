# F1 Freedom Wall

A Formula 1 freedom wall with a retro aesthetic, where fans can anonymously share their thoughts and opinions.

## Overview

F1 Freedom Wall is a web application designed for Formula 1 fans to freely express their opinions, reactions, predictions, and discussions in a centralized feed.

Anyone can browse and read posts without creating an account. However, only registered users are allowed to publish new posts. Although every post is linked to its creator internally, the application's public interface displays all posts as **Anonymous**, allowing discussions to remain unbiased while maintaining user accountability behind the scenes.

## Features

- User registration and authentication
- Session-based login
- Create text-only posts
- Anonymous public posting
- Public freedom wall accessible to everyone
- Secure password hashing
- PostgreSQL database integration

## Tech Stack

### Backend

- Express.js
- Node.js

### Database

- PostgreSQL

### Frontend

- EJS
- HTML5
- CSS3

### Authentication & Security

- express-session
- bcrypt
- express-validator
- helmet

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/melio0504/f1-freedom-wall.git
```

Navigate to the project directory:

```bash
cd f1-freedom-wall
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and configure your environment variables.

Start the development server:

```bash
npm run dev
```

## Planned Features

- Anonymous text posting
- User authentication
- Edit and delete personal posts
- Search posts
- Pagination
- Responsive user interface
- Admin moderation tools
- Post reporting system
- User profiles

## License

This project is licensed under the MIT License. See the `LICENSE` file for more information.
