# Tong's Thai Kitchen website

A responsive, static website for Tong's Thai Kitchen in Aylesbury.

## Project contents

- `index.html` — page structure, menu, dish gallery, booking form, and cooking-class form
- `style/styles.css` — layout, responsive styles, mobile section navigation, and image lightbox
- `scripts/script.js` — mobile navigation, gallery lightbox, and email inquiry handling
- `images/` — hero and dish photos, thumbnails, and placeholder artwork

The site has no build step, application framework, database, or server-side dependencies.

## Features

- Menu and Thai dish descriptions
- Responsive desktop and mobile layouts
- Mobile navigation that displays one main section at a time
- Dish-photo gallery with a keyboard-accessible lightbox
- Meal and cooking-class inquiry forms
- Instagram and Facebook links
- Google Fonts loaded from the Google Fonts CDN

## Preview locally

Serve the `www` directory with any static HTTP server. For example:

```bash
cd www
python -m http.server 8000
```

Then open `http://localhost:8000/`.

Opening `index.html` directly may work for basic display, but a local HTTP server is recommended because it gives links and assets normal web-server behavior.

## Apache2 deployment

Copy the deployable files and directories into the Apache virtual-host document root:

```bash
sudo mkdir -p /var/www/tongs-thai-kitchen
sudo cp -a index.html style scripts images /var/www/tongs-thai-kitchen/
sudo chown -R www-data:www-data /var/www/tongs-thai-kitchen
```

Apache2 needs no additional PHP, Node.js, database, or application configuration.

## Booking and class inquiries

The booking and cooking-class forms do not submit to a server. JavaScript opens the visitor's default email application with a prefilled message addressed to `tongs.thai.kitchen.aylesbury@gmail.com`.

Submitting a form is an inquiry only: it does not confirm a reservation or cooking lesson. With JavaScript disabled, the page provides direct email links and instructions.

## Dish photos

Dish cards are defined in `index.html`. Each card has a full-size image path and a thumbnail path.

- Put large dish photos in `images/dishes/`
- Put optimized gallery thumbnails in `images/thumbnails/`
- Keep `images/thumbnails/dish-placeholder.svg` as the fallback artwork
- Update the matching card in `index.html` if a filename or image format changes

If a full-size or thumbnail image is missing, the gallery uses `images/thumbnails/dish-placeholder.svg` as its fallback.
