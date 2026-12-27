# にんじゃねずみ(Androidアプリ)

見習い忍者のねずみと絵本を読みながら、まわりの変化に気づいて、今やることを見つけるゲームです。
ネット接続なしで動きます。

## ダウンロード

タブレットのブラウザで次のリンクを開くと、最新版のAPKをダウンロードできます。

https://github.com/dfground/ninja-nezumi/releases/latest/download/ninja-nezumi.apk

カメラでこのQRコードを読み取っても、同じリンクが開きます。

<img src="docs/latest-apk-qr.png" width="240" alt="最新版APKのQRコード">

## 署名鍵

Settings > Secrets and variables > Actions に次の2つを登録します。登録するまで、mainの最新版APKは作られません。

- `SIGNING_KEYSTORE_BASE64`: keystoreファイルをbase64にした文字列
- `SIGNING_STORE_PASSWORD`

仕様は [CLAUDE.md](CLAUDE.md) にあります。
