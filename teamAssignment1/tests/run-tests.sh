#!/usr/bin/env bash
# Menjalankan setiap file di tests/inputs dengan input dialirkan (pipe) ke aplikasi,
# lalu menyimpan hasilnya ke sample-output/<nama-test>.txt.
set -e
unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS  # cegah pesan "Picked up ..." dari JVM ikut tercatat
cd "$(dirname "$0")/.."
rm -rf out
javac -Xlint:all -d out $(find src -name "*.java")
mkdir -p sample-output
for input in tests/inputs/*.txt; do
    name=$(basename "$input")
    java -Dtokoretail.echo=true -cp out com.tokoretail.Main < "$input" > "sample-output/$name" 2>&1
    echo "OK  $name"
done
