FROM nginx:1.28.0-alpine AS brotli-module

RUN apk add --no-cache --virtual .build-deps build-base cmake git linux-headers pcre2-dev zlib-dev openssl-dev \
    && mkdir -p /build
WORKDIR /build
RUN wget -q https://nginx.org/download/nginx-1.28.0.tar.gz \
    && tar -xzf nginx-1.28.0.tar.gz \
    && git clone --depth 1 --recurse-submodules https://github.com/google/ngx_brotli.git
WORKDIR /build/nginx-1.28.0
RUN ./configure --with-compat --add-dynamic-module=/build/ngx_brotli \
    && make modules

FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.28.0-alpine AS runtime
COPY --from=brotli-module /build/nginx-1.28.0/objs/ngx_http_brotli_filter_module.so /usr/lib/nginx/modules/
COPY --from=brotli-module /build/nginx-1.28.0/objs/ngx_http_brotli_static_module.so /usr/lib/nginx/modules/
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
