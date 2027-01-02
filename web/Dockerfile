FROM ubuntu:26.04

ARG CHROME_CHANNEL=stable
ARG GECKODRIVER_VER=0.37.1

ENV PYTHONUNBUFFERED=1
ENV PYTHONDONTWRITEBYTECODE=1
ENV PIP_BREAK_SYSTEM_PACKAGES=1
ENV DEBIAN_FRONTEND=noninteractive
ENV CHROME_BIN=/usr/bin/chromium
ENV GECKO_BIN=/usr/local/bin/firefox

RUN apt-get update && \
    apt-get install --no-install-recommends -y \
    curl \
    gnupg \
    software-properties-common \
    && rm -rf /var/lib/apt/lists/*

RUN curl -fsSL https://pgp.mongodb.com/server-8.0.asc | \
    gpg -o /usr/share/keyrings/mongodb-server-8.0.gpg --dearmor && \
    echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu noble/mongodb-org/8.0 multiverse" | \
    tee /etc/apt/sources.list.d/mongodb-org-8.0.list

RUN add-apt-repository -y ppa:mozillateam/ppa

RUN cat <<'EOF' > /etc/apt/preferences.d/mozilla-firefox
Package: *
Pin: release o=LP-PPA-mozillateam
Pin-Priority: 1001

Package: firefox
Pin: version 1:1snap*
Pin-Priority: -1
EOF

RUN apt-get update && \
    apt-get install -y \
    bat \
    binutils \
    build-essential \
    ca-certificates \
    cmake \
    default-libmysqlclient-dev \
    dnsutils \
    fd-find \
    figlet \
    file \
    firefox \
    firefox-esr \
    fish \
    fortune-mod \
    fortunes \
    git \
    htop \
    iproute2 \
    iputils-ping \
    iptables \
    jq \
    less \
    libasound2t64 \
    libatk-bridge2.0-0t64 \
    libatk1.0-0t64 \
    libcups2t64 \
    libdrm2 \
    libffi-dev \
    libgtk-3-0t64 \
    libnginx-mod-http-js \
    libnss3 \
    libpcap-dev \
    libpq-dev \
    libssl-dev \
    libx11-6 \
    libxcomposite1 \
    libxdamage1 \
    libxrandr2 \
    libxss1 \
    lsb-release \
    lsof \
    lz4 \
    moreutils \
    mongodb-org \
    mysql-server \
    ncurses-bin \
    ncurses-term \
    neovim \
    netcat-openbsd \
    nftables \
    nginx \
    nmap \
    openssl \
    p7zip-full \
    parallel \
    php-cli \
    php-common \
    php-curl \
    php-fpm \
    php-mbstring \
    php-mongodb \
    php-mysql \
    php-pgsql \
    php-sqlite3 \
    php-xml \
    php-zip \
    pkg-config \
    postgresql \
    psmisc \
    pv \
    python3 \
    python3-dev \
    python3-pip \
    python3-venv \
    rename \
    ripgrep \
    rsync \
    socat \
    sudo \
    tcpdump \
    tmux \
    traceroute \
    tree \
    unar \
    unzip \
    util-linux-extra \
    vim \
    wget \
    whois \
    wordnet-base \
    zip \
    zsh \
    zstd \
    && rm -rf /var/lib/apt/lists/*

COPY --from=pwmcollege/chromium:latest /chromium_*.deb /tmp/
COPY --from=pwmcollege/chromium:latest /chromedriver /usr/bin/chromedriver

RUN apt-get update && \
    apt-get install --no-install-recommends -y /tmp/chromium_*.deb && \
    rm -rf /var/lib/apt/lists/*

RUN wget -q -O - "https://github.com/mozilla/geckodriver/releases/download/v${GECKODRIVER_VER}/geckodriver-v${GECKODRIVER_VER}-linux64.tar.gz" | tar xz -C /usr/local/bin

RUN pip install --no-cache-dir --ignore-installed blinker \
    beautifulsoup4 \
    flask \
    git+https://github.com/Gallopsled/pwntools#egg=pwntools \
    git+https://github.com/pwncollege/dojjail#egg=dojjail \
    gunicorn \
    html5lib \
    ipython \
    mysqlclient \
    psutil \
    psycopg2 \
    pycryptodome \
    pymongo \
    requests \
    selenium \
    flask-sock \
    simple-websocket \
    SQLAlchemy

COPY --chown=0:0 --chmod=554 ./setup_ssl_certs.sh /tmp/setup_ssl_certs.sh
RUN /tmp/setup_ssl_certs.sh && \
    rm -f /tmp/setup_ssl_certs.sh

ENV SSL_CERT_FILE=/etc/ssl/certs/ca-certificates.crt \
    SSL_CERT_DIR=/etc/ssl/certs \
    REQUESTS_CA_BUNDLE=/etc/ssl/certs/ca-certificates.crt

COPY --chown=0:0 --chmod=554 ./cdn/server /opt/cdn/server
COPY --chown=0:0 --chmod=0644 ./nginx/workspace.conf /etc/nginx/workspace.conf
COPY --chown=0:0 --chmod=0644 ./nginx/workspace.js /etc/nginx/workspace.js

ADD --chown=0:0 --chmod=0644 https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/data/en_US.txt /usr/share/dictionary/en_US.txt
ADD --chown=0:0 --chmod=0644 https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/LICENSE /usr/share/doc/ipa-dict/copyright
ADD --chown=0:0 --chmod=444 https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4/dist/index.global.min.js /opt/cdn/tailwind/tailwind.min.js
ADD --chown=0:0 --chmod=444 https://cdn.jsdelivr.net/npm/lucide@1/dist/umd/lucide.min.js /opt/cdn/lucide/lucide.min.js
ADD --chown=0:0 --chmod=444 https://cdn.jsdelivr.net/npm/motion@latest/dist/motion.js /opt/cdn/motion/motion.min.js
ADD --chown=0:0 --chmod=444 https://cdn.jsdelivr.net/npm/motion@latest/LICENSE.md /opt/cdn/motion/LICENSE.md
ADD --chown=0:0 --chmod=444 https://cdn.jsdelivr.net/npm/xterm@latest/css/xterm.min.css /opt/cdn/xterm/xterm.css
ADD --chown=0:0 --chmod=444 https://cdn.jsdelivr.net/npm/xterm@latest/lib/xterm.min.js /opt/cdn/xterm/xterm.js
ADD --chown=0:0 --chmod=444 https://cdn.jsdelivr.net/npm/xterm-addon-fit@latest/lib/xterm-addon-fit.min.js /opt/cdn/xterm/xterm-addon-fit.js

ARG FONT_CACHE_BUST
COPY --chown=0:0 --chmod=554 ./cdn/fetch_fontsource_fonts.sh /tmp/
RUN /tmp/fetch_fontsource_fonts.sh

COPY --chown=0:0 --from=pwmcollege/glow /usr/local/bin/glow /usr/local/bin/glow

COPY bash.bashrc /opt/bash/bash.bashrc

RUN printf '\n[ "$UID" -eq 1000 ] && . /opt/bash/bash.bashrc\n' >> /etc/bash.bashrc && \
    ln -s /etc/bash.bashrc /etc/bashrc && \
    if id ubuntu; then userdel -f -r ubuntu; fi && \
    chown -R 0:0 /usr/bin /usr/local/bin /usr/share/wordnet && \
    find / -xdev -type f -perm -4000 -exec chmod u-s {} \; && \
    find /opt/cdn /usr/share/wordnet /usr/share/dictionary /usr/share/doc/ipa-dict -type d -exec chmod 755 {} \; && \
    find /usr/share/wordnet -type f -exec chmod 644 {} \; && \
    ln -s /usr/bin/python3 /usr/bin/python && \
    ln -s /usr/bin/python /usr/local/bin/python && \
    ln -s /usr/bin/python3 /usr/local/bin/python3 && \
    ln -s /usr/bin/pip /usr/local/bin/pip && \
    ln -s /usr/bin/pip3 /usr/local/bin/pip3 && \
    useradd --system --user-group --no-create-home --home-dir /nonexistent --shell /usr/sbin/nologin php && \
    php_ver="$(php -r 'echo PHP_MAJOR_VERSION . "." . PHP_MINOR_VERSION;')" && \
    ln -s "/usr/sbin/php-fpm${php_ver}" /usr/local/bin/php-fpm && \
    ln -s "/etc/php/${php_ver}" /etc/php/current && \
    sed -i -E \
        -e 's/^user = .*/user = php/' \
        -e 's/^group = .*/group = php/' \
        -e 's|^listen = .*|listen = /run/php/php-fpm.sock|' \
        -e 's/^listen\.owner = .*/listen.owner = php/' \
        -e 's/^listen\.group = .*/listen.group = www-data/' \
        -e 's|^;?listen\.mode = .*|listen.mode = 0660|' \
        "/etc/php/${php_ver}/fpm/pool.d/www.conf" && \
    chown php:www-data /run/php && \
    chmod 750 /run/php && \
    rm -rf /tmp && \
    mkdir -m 1777 /tmp

ADD --chown=0:0 --chmod=6755 https://github.com/pwncollege/exec-suid/releases/latest/download/exec-suid /usr/bin/exec-suid
