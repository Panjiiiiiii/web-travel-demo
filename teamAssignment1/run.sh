#!/usr/bin/env bash
# Compile lalu jalankan Sistem Manajemen Toko Retail (TR) di Linux/macOS/Git Bash.
set -e
cd "$(dirname "$0")"
rm -rf out
echo "Mengompilasi..."
javac -d out $(find src -name "*.java")
echo "Kompilasi selesai. Menjalankan aplikasi..."
java -cp out com.tokoretail.Main
