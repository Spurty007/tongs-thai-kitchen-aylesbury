# Tong's Thai Kitchen website

This is a small static website: `index.html`, `styles.css`, and `script.js`.
It does not need a database or application server. The booking form opens a
prefilled email in the visitor's email app; it does not send or store bookings
on the website.

Google's [web hosting overview](https://cloud.google.com/solutions/web-hosting)
covers several products and types of sites. For this simple page, Firebase
Hosting is the most straightforward Google option.

## Before you start: domain and cost

A custom domain name normally has a recurring registration fee. Compare
registrars, check that the name is available, and register it with a provider
that includes DNS management. Turn on auto-renewal and multi-factor
authentication. You can use the registrar's DNS; a separate paid DNS service
is not required for these steps.

Hosting may fit within a free plan or free-tier allowance, but that is not a
guarantee that every setup will cost $0. Check the current plan limits and
pricing before enabling billing or adding a payment method. In particular,
Google Cloud VM networking and IP addresses can incur charges.

## Option 1: Firebase Hosting (recommended for this site)

Firebase Hosting serves static files over a CDN. Its Spark plan has no-cost
usage limits, and Firebase provisions and renews HTTPS certificates for
connected custom domains. **That certificate is managed by Firebase, not a
Let's Encrypt certificate.** This is the lowest-maintenance option.

1. Register your domain as described above.
2. Install a current Node.js LTS release and npm, then install the Firebase
   command-line tool:

   ```bash
   npm install -g firebase-tools
   firebase login
   ```

3. From this project directory, create a deploy folder and copy the site files:

   ```bash
   mkdir -p public
   cp index.html styles.css script.js public/
   firebase init hosting
   ```

   In the prompts, select or create a Firebase project, set `public` as the
   public directory, and answer **No** to the single-page-app rewrite question.
   Do not overwrite the `public/index.html` if you have already copied the site
   files. For later edits, update the files in `public/` (or copy the updated
   root files into `public/` before deploying).

4. Publish the site:

   ```bash
   firebase deploy --only hosting
   ```

   Firebase prints a `web.app` URL when deployment finishes.

5. To use your domain, open **Firebase console → Hosting → Add custom domain**
   and follow its domain wizard. At your registrar, add the exact verification
   TXT and routing records Firebase provides. Do not guess the record values;
   they are specific to your project and domain. Keep the verification record
   if Firebase asks you to. Allow time for DNS propagation and certificate
   provisioning; Firebase says this can take up to 24 hours.

   Firebase will issue and renew the custom-domain HTTPS certificate. No
   Certbot or separate Let's Encrypt setup is needed on this route.

## Option 2: Let's Encrypt on a Google Cloud VM

Choose this only if you specifically need a Let's Encrypt certificate and are
comfortable maintaining a Linux server. Unlike Firebase Hosting, this requires
a VM with a public IP, an operating system to update, and web-server
configuration. Google Cloud's Free Tier has eligibility, region, and usage
limits; an external IP, network traffic, or other resources may still cost
money. Check the [current Free Tier terms](https://cloud.google.com/free) and
[Compute Engine pricing](https://cloud.google.com/compute/pricing) before
creating resources. A domain registration fee still applies.

The steps below assume an Ubuntu VM, Nginx, and a registered domain such as
`example.com`. Replace `example.com`, `www.example.com`, and
`VM_EXTERNAL_IP` with your own values.

1. In Google Cloud, create a Compute Engine VM using an Ubuntu LTS image.
   Check whether the VM size and region currently qualify for the Free Tier.
   Allow inbound **HTTP** and **HTTPS** traffic in the VM's network/firewall
   settings. Restrict SSH access to your own IP address where possible.
2. Use the VM's external IP in your registrar's DNS:
   - Add an `A` record for the root domain (`@`) pointing to the VM IP.
   - Add an `A` record for `www` pointing to the same IP, or a `CNAME` for
     `www` pointing to the root domain.
   - If you reserve a static IP, check its current pricing. An ephemeral IP can
     change when the VM is stopped, which would require updating DNS.
3. Wait until DNS resolves to the VM, then connect over SSH. Install Nginx and
   copy the site files from this project's directory. Run the `scp` command on
   your local computer:

   ```bash
   scp index.html styles.css script.js USER@VM_EXTERNAL_IP:/tmp/
   ```

   On the VM, run:

   ```bash
   sudo apt update
   sudo apt install -y nginx snapd
   sudo mkdir -p /var/www/tongs-thai-kitchen
   sudo cp /tmp/index.html /tmp/styles.css /tmp/script.js /var/www/tongs-thai-kitchen/
   sudo chown -R www-data:www-data /var/www/tongs-thai-kitchen
   ```

4. Configure Nginx for both domain names. Replace the example names in
   `server_name`:

   ```bash
   sudo tee /etc/nginx/sites-available/tongs-thai-kitchen > /dev/null <<'EOF'
   server {
       listen 80;
       listen [::]:80;
       server_name example.com www.example.com;
       root /var/www/tongs-thai-kitchen;
       index index.html;

       location / {
           try_files $uri $uri/ =404;
       }
   }
   EOF
   sudo ln -s /etc/nginx/sites-available/tongs-thai-kitchen /etc/nginx/sites-enabled/tongs-thai-kitchen
   sudo nginx -t
   sudo systemctl reload nginx
   ```

   Visit `http://example.com` and `http://www.example.com` to make sure the
   site loads before requesting a certificate.
5. Install Certbot and request the certificate. Replace the example names with
   domains whose DNS already points to this VM:

   ```bash
   sudo snap install --classic certbot
   sudo certbot --nginx --redirect -d example.com -d www.example.com
   ```

   Follow the prompts and provide an email address for certificate expiry and
   account notices. Certbot's Nginx plugin configures HTTPS and the redirect.
6. Check automatic renewal:

   ```bash
   sudo certbot renew --dry-run
   ```

   Keep the VM running, leave ports 80 and 443 reachable, and do not remove
   Certbot's renewal configuration. Let's Encrypt certificates are short-lived;
   Certbot's scheduled renewal is what keeps HTTPS working.

If a certificate request fails, check that both DNS records resolve to the VM,
ports 80 and 443 are reachable, and the domain names passed to Certbot match
the DNS records.

## References

- [Google Cloud web hosting overview](https://cloud.google.com/solutions/web-hosting)
- [Firebase Hosting: get started](https://firebase.google.com/docs/hosting)
- [Firebase Hosting: connect a custom domain and HTTPS](https://firebase.google.com/docs/hosting/custom-domain)
- [Firebase pricing](https://firebase.google.com/pricing)
- [Google Cloud Free Tier](https://cloud.google.com/free)
- [Google Cloud Compute Engine pricing](https://cloud.google.com/compute/pricing)
- [Let's Encrypt: getting started](https://letsencrypt.org/getting-started/)
- [Certbot instructions](https://certbot.eff.org/instructions)
