@echo off
rem Double-click to run the JACX Team landing page on a local server.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1" %*
