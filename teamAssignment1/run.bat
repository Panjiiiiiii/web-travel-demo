@echo off
REM Compile lalu jalankan Sistem Manajemen Toko Retail (TR) di Windows.
REM Path relatif dipakai supaya aman walau folder induk mengandung spasi (mis. "VS Project").
cd /d "%~dp0"
if exist out rmdir /s /q out
echo Mengompilasi...
javac -encoding UTF-8 -d out src\com\tokoretail\*.java src\com\tokoretail\model\*.java src\com\tokoretail\payment\*.java src\com\tokoretail\service\*.java src\com\tokoretail\exception\*.java src\com\tokoretail\util\*.java src\com\tokoretail\menu\*.java
if errorlevel 1 (
    echo Kompilasi gagal.
    pause
    exit /b 1
)
echo Kompilasi selesai. Menjalankan aplikasi...
java -cp out com.tokoretail.Main
pause
