#!/usr/bin/env bash
# Merakit APK langsung dengan Android build-tools (tanpa Gradle). Perlu ANDROID_HOME dan JDK.
set -euo pipefail
cd "$(dirname "$0")/.."
BT=$(ls -d "$ANDROID_HOME"/build-tools/*/ | sort -V | tail -1)
JAR="$ANDROID_HOME/platforms/android-34/android.jar"
VERSION=$(cat android/VERSION)
OUT=build; rm -rf "$OUT"; mkdir -p "$OUT/assets" "$OUT/classes" "$OUT/dex"
cp -r index.html css js assets "$OUT/assets/"
"$BT/aapt2" compile --dir android/res -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/base.apk" -I "$JAR" --manifest android/AndroidManifest.xml -A "$OUT/assets" \
  --min-sdk-version 24 --target-sdk-version 34 --version-code "${VERSION_CODE:-1}" --version-name "$VERSION" "$OUT/res.zip"
javac -source 8 -target 8 -classpath "$JAR" -d "$OUT/classes" $(find android/src -name '*.java')
"$BT/d8" --lib "$JAR" --min-api 24 --output "$OUT/dex" $(find "$OUT/classes" -name '*.class')
zip -qj "$OUT/base.apk" "$OUT/dex/classes.dex"
"$BT/zipalign" -f 4 "$OUT/base.apk" "$OUT/aligned.apk"
# Kunci tanda tangan: dari KEYSTORE_FILE jika ada, kalau tidak buat kunci sementara.
if [ -z "${KEYSTORE_FILE:-}" ]; then
  KEYSTORE_FILE="$OUT/temp.jks"; KEYSTORE_PASS=$(openssl rand -hex 16)
  keytool -genkeypair -keystore "$KEYSTORE_FILE" -storepass "$KEYSTORE_PASS" -keypass "$KEYSTORE_PASS" \
    -alias pejabat -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Pejabat2030"
fi
export KEYSTORE_PASS
"$BT/apksigner" sign --ks "$KEYSTORE_FILE" --ks-pass env:KEYSTORE_PASS --out "$OUT/Pejabat2030-$VERSION.apk" "$OUT/aligned.apk"
"$BT/apksigner" verify "$OUT/Pejabat2030-$VERSION.apk"
ls -lh "$OUT/Pejabat2030-$VERSION.apk"
