# Tong's Thai Kitchen website

This is a static website designed to be served by Apache2.

## Apache2 deployment

Copy these files and directories into the virtual host document root:

- `index.html`
- `style/`
- `scripts/`
- `images/`

For example:

```bash
sudo mkdir -p /var/www/tongs-thai-kitchen
sudo cp -a index.html style scripts images /var/www/tongs-thai-kitchen/
sudo chown -R www-data:www-data /var/www/tongs-thai-kitchen
```

The booking, catering, and cooking-class forms generate copyable inquiry text.
Visitors can text +44 7565 950668 or paste the text into their own
email app for tongs.thai.kitchen.aylesbury@gmail.com. Apache does not require
any application runtime or database for this site.

## Dish photos

Add photos to `images/dishes/` using the filenames listed in the dish
gallery in `index.html` (for example, `spring-rolls.png`). The gallery will
display each photo automatically; until then, it shows a placeholder.
