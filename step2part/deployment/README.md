# Website deployment

The current operating procedure covers a private staging host, the public release and rollback. [Deployment and rollback](../docs/DEPLOYMENT.md)

- `nginx-site.conf` is the production server include with generated permanent redirects. Apply it inside the approved HTTPS virtual host.
- `nginx-staging-vhost.conf.template` is the separate HTTPS staging server template. The staging packager combines it with an access-protected include derived from the production routes. Expose only the package's `webroot/` directory.
- `services/inquiry` has its own operating procedure. The staging template leaves the API closed. [Online inquiry operations](../services/inquiry/README.md)

The October baseline showed nginx serving the public WordPress site. The English route returned 404. The planned static release preserves the existing public host and requires a separately approved switch.
