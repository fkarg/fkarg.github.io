FROM --platform=$BUILDPLATFORM node:24.23.0-alpine AS build
# Quartz's CLI shebang uses GNU env -S.
RUN apk add --no-cache coreutils git
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npx --no-install quartz plugin install && npx --no-install quartz build \
    && test -s public/index.html \
    && test -s public/home/about.html

FROM --platform=$BUILDPLATFORM alpine:3.24.3 AS compress
RUN apk add --no-cache gzip brotli zstd findutils
COPY --from=build /app/public /public
RUN find /public -type f \
    \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.json' \
    -o -name '*.svg' -o -name '*.xml' -o -name '*.txt' \) \
    -exec gzip -9 -n -k {} + \
    -exec brotli -q 11 -k {} + \
    -exec zstd -19 -q -k {} +

FROM ghcr.io/static-web-server/static-web-server:2.44.1-alpine
COPY mirror/sws.toml /etc/sws/config.toml
COPY --from=compress /public /public
ENV SERVER_CONFIG_FILE=/etc/sws/config.toml
EXPOSE 8080
