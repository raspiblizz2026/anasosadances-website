# anasosadances.org

The website of Ana Sosa. Plain HTML and CSS, with nothing to install or build. Netlify serves the files as they are.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | Home page |
| `work.html` | All works, with filters and the video archive list |
| `drome.html` | The DROME page |
| `bird.html`, `aphos.html`, `statues.html`, `rebecca.html` and the other work pages | One page per work |
| `images/` | All photos and thumbnails (stored with the site) |
| `okams-racer.html`, `teaching.html`, `about.html`, `contact.html` | The other menu pages |
| `thanks.html`, `404.html` | Shown after a form is sent, and when a page is not found |
| `style.css` | All colours, fonts and layout. The colours are at the top. |
| `main.js` | Menu, slideshow, filters |
| `_redirects` | Sends old Squarespace addresses (like `/our-juice`) to the new pages |
| `netlify.toml` | Netlify settings |

To change text, open a page in GitHub, click the pencil icon, edit, and click **Commit changes**. Netlify updates the live site about a minute later.

---

# Step-by-step: GitHub, Netlify and the domain

Do these in order. Keep the Squarespace site running until step 4 is finished, so the site is never offline.

## 1. Make the GitHub account

1. Go to **github.com/signup**.
2. Enter **anasosadancesextra@gmail.com**, choose a password, and pick a username (for example `anasosadances`).
3. GitHub emails a code to that address. Type it in to confirm.
4. Choose the **Free** plan.

## 2. Put the website files on GitHub

1. Unzip `anasosa-site.zip` on your computer. You'll get a folder called `anasosa-site`.
2. On GitHub, click **+** (top right) → **New repository**.
3. Name: `anasosadances-website`. Choose **Public** or **Private** (either works with Netlify). Tick **Add a README file**. Click **Create repository**.
4. In the new repository, click **Add file** → **Upload files**.
5. Open the `anasosa-site` folder, select **everything inside it** (not the folder itself), and drag it onto the GitHub page.
   - On a Mac, `_redirects` and other files may be hidden. Press **Cmd + Shift + .** in Finder to show hidden files, so they upload too.
6. Click **Commit changes**.

## 3. Connect GitHub to Netlify

1. Go to **app.netlify.com/signup** and choose **Sign up with GitHub**. Approve the access request.
2. Click **Add new site** → **Import an existing project** → **GitHub**.
3. Pick `anasosadances-website`. If it isn't listed, click **Configure the Netlify app on GitHub** and give it access to that repository.
4. Leave **Build command** empty. Set **Publish directory** to `.` (a single dot). Click **Deploy**.
5. After about a minute you get a test address like `something-123.netlify.app`. Open it and check the site.
6. Turn on the forms: in Netlify, go to **Forms** → **Enable form detection**. Then deploy once more (**Deploys** → **Trigger deploy** → **Deploy site**).
7. To get an email for each message or signup, go to **Site configuration** → **Notifications** → **Emails and webhooks** → **Add notification** → **Email notification** → **New form submission**, and enter your email.

## 4. Point anasosadances.org at Netlify

Netlify can't take in a domain transfer. Instead, the domain stays registered where it is now (most likely Squarespace Domains) and you point it at Netlify. This works just as well.

1. In Netlify, go to **Domain management** → **Add a domain** → type `anasosadances.org` → **Verify** → **Add domain**.
2. When Netlify offers **Netlify DNS**, accept it. Netlify then shows **four nameservers** that look like `dns1.p0x.nsone.net`. Keep that page open.
3. In another tab, log in to Squarespace → **Domains** → `anasosadances.org` → **DNS** → **Domain Nameservers** → **Use custom nameservers**. Enter Netlify's four nameservers and save.
   - Before saving, check whether the DNS page lists any **email (MX) records**. You use Gmail, so you probably have none. If there are some, send me a screenshot first.
4. Wait. It can take from a few minutes up to 24 to 48 hours. Netlify adds the free HTTPS certificate on its own once it sees the domain.
5. When `https://www.anasosadances.org` shows the new site, you can cancel the Squarespace **website** plan. Keep paying the **domain** renewal, or later move the domain to a cheaper registrar such as Cloudflare or Namecheap. That's optional.

All photos are stored inside the site's `images` folder, so cancelling the Squarespace website plan won't break any images.
