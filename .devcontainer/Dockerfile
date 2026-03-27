FROM node:latest

WORKDIR /usr/src/app

# vscodeユーザーを作成する。
ARG USERNAME=vscode
ARG USER_UID=1001
ARG USER_GID=1001

RUN groupadd --gid $USER_GID $USERNAME \
     && useradd -m -s /bin/bash --uid $USER_UID --gid $USER_GID $USERNAME \
     && mkdir -p /vscode \
    && chown -R $USER_UID:$USER_GID /vscode

# Webブラウザ「google-chrome」をインストールする。
# 当然 google-chrome のバージョンに応じて手順は異なるので、随時手順を確認すること.
RUN wget --no-check-certificate https://dl-ssl.google.com/linux/linux_signing_key.pub
RUN apt-key add linux_signing_key.pub
RUN sh -c 'echo "deb http://dl.google.com/linux/chrome/deb/ stable main " >> /etc/apt/sources.list'
RUN apt-get update -y
RUN apt-get install google-chrome-stable -y

# 日本語フォントをインストールする
ENV LANGUAGE ja_JP.UTF-8
ENV LANG ja_JP.UTF-8
RUN apt-get install -y --no-install-recommends locales && \
    locale-gen ja_JP.UTF-8 && \
    apt-get install -y --no-install-recommends fonts-ipafont

#　vibiumｗをインストールする
RUN npm init -y
RUN npm install -g puppeteer
