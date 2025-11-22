Write-Host "Iniciando servidor de desenvolvimento..." -ForegroundColor Green
Write-Host ""

try {
    npm run dev
} catch {
    Write-Host "Erro ao executar npm run dev: $_" -ForegroundColor Red
    Read-Host "Pressione Enter para continuar"
}