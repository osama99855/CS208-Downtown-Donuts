# Downtown Donuts — CS208 Final Project

Author: Osama Abdalrahman

A four-page website prototype for a family-owned donut and coffee shop:
Home, Menu, About Us, and Customer Comments. Built from the course
Express/Pug/MariaDB starter with custom CSS and browser JavaScript.

## Setup Instructions

Requirements: Ubuntu or WSL, Node.js 18 or newer, npm, and MariaDB.

Clone the repository and install dependencies:

```bash
git clone https://github.com/osama99855/CS208-Downtown-Donuts.git
cd CS208-Downtown-Donuts
npm install
```

Install and start MariaDB if needed:

```bash
sudo apt update
sudo apt install -y mariadb-server
sudo service mariadb start
sudo mariadb < setup_scripts/create_donuts.sql
```

Create an application account:

```bash
sudo mariadb
```

At the MariaDB prompt, replace YOUR_PASSWORD with a local password:

```sql
CREATE USER IF NOT EXISTS 'donuts_app'@'localhost'
IDENTIFIED BY 'YOUR_PASSWORD';
GRANT SELECT, INSERT ON downtown_donuts.*
TO 'donuts_app'@'localhost';
EXIT;
```

Start the application with the same credentials:

```bash
DB_USER=donuts_app DB_PASSWORD='YOUR_PASSWORD' npm start
```

Open http://localhost:3000. Stop the server with Ctrl+C.
Do not commit actual passwords.

On WSL, if Windows npm is selected, run:

```bash
export PATH=/usr/bin:/bin:$PATH
hash -r
```

## Design Decisions

1. I used dark green (#10291D), saffron (#F7C64A), and seasalt (#F7F7F7)
   from the supplied brand guidelines to keep the pages consistent.
2. Montserrat Regular is the main font. Italianno is reserved for the
   company name, following the typography guidelines.
3. Shared navigation and footer templates help visitors move between all
   four pages without learning a different layout.
4. The menu uses cards for donuts and a table for coffee prices so users
   can compare sizes. A media query changes the cards to one column.
5. Comments display ten per page to keep the page manageable as more
   customers contribute.

## Comments Data Flow

The browser sends the name and message to POST /comments. The server
checks types, trims whitespace, enforces length limits, and rejects angle
brackets. A parameterized INSERT saves valid text in MariaDB. MariaDB
generates the timestamp. After a successful response, the browser loads
/comments again, where a SELECT retrieves the newest comments.

Pug's escaped output displays names and messages as text rather than HTML.

## Edge Cases

- Server/API unreachable: browser JavaScript catches failed requests and
  shows a message while keeping the entered text.
- Whitespace-only input: the server trims input and rejects empty results.
- Extremely long input: the server rejects names over 80 characters and
  comments over 1,000 characters, including requests bypassing HTML limits.
- Rapid double-clicks: a submitting flag and disabled button prevent a
  second request while the first request is pending.
- Uncertain network outcome: the message asks users to check the comments
  before retrying because the first request may have reached the database.
  This does not guarantee duplicate prevention across separate requests.
- Database errors: the comments page displays a friendly message rather
  than raw SQL errors.
- Unknown page: a friendly 404 page links back to the homepage.

## Challenges & Learnings

1. Database permissions: I initially pasted SQL at the Ubuntu shell prompt,
   which produced "command not found." Running the GRANT statement through
   sudo mariadb -e fixed the context problem. I also learned that my Ubuntu
   password and database password are different.
2. Missing browser script: the syntax check failed because comments.js
   had not been created. Changing the layout and CSS alone was insufficient.
   Creating the script in public/javascripts resolved the missing-file error.

## Accessibility

The site uses semantic page elements, labeled form inputs, visible keyboard
focus, a skip link, descriptive navigation, and table headers. Comment
submission feedback uses a live status region.

## Verification

I confirmed that a submitted comment appears with a timestamp.
Additional checks to perform before submission:

- Refresh after posting to verify persistence.
- Visit Home, Menu, About Us, and Comments.
- Submit whitespace-only input and HTML tags.
- Send an overlength request directly to th server.
- Add mo e than ten comments and check Next/Previous links.
- Double-click Post comment and check for duplicate entries.
- Stop the server while the form is open and test the connection message.
- Check keyboard navigation and a narrow mobile viewport.
- Visit an unknown URL to check the friendly 404.

## Citations

- Course starter code by Shane P:
  https://github.com/shanep/CS208-full-stack
  Adapted th  Express/Pug/MariaDB structure. Original LICENSE retained.
- Instructor-provided BrandGuidelines.pdf:
  source of  he colors, typography, and branding requirements.
- Instructor-provided downtown_donuts_menu.pdf:
  source of menu items, prices, hours, and prototype contact details.
- Google Fonts: https://fonts.google.com/
  Montserrat and Italianno, loaded through the Google Fonts stylesheet.
- OpenAI ChatGPT: assistance with code and debugging.

##rototype Limitations

Ordering links open delivery service homepages rather than live shop
listings. Contact information is supplied prototype content.
The header uses the supplied dark-background logo, cropped from BrandGuidelines.pdf.

## Completed Manual Checks

- All four required pages returned HTTP 200.
- An unknown page returned HTTP 404.
- Whitespace-only, 10,000-character, and HTML comments returned HTTP 400.
- Comments saved with timestamps and remained after refresh.
- Pagination showed ten comments, with working Next and Previous links.
- A stopped server produced a friendly message and preserved form text.
- Rapid double-clicking created only one comment.
- Narrow-window layouts and keyboard navigation were checked successfully.

These checks were performed locally using curl and Chrome.
