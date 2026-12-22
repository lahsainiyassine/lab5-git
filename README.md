# Lab 5 Git : Maîtriser le CI/CD avec GitHub Actions (Build, Test, Deploy)




## Commandes principales

```bash
npm install
npm test
node app.js  # http://localhost:3000 et /health
```

## Captures d'écran d'exécution

### 1. Tests Jest + Supertest (`GET /` et `GET /health`)

### 2. Exécution live Express (`:3000/` et `:3000/health`)
![Exécution live Express (`:3000/` et `:3000/health`)](screenshots/02-express-endpoints-live.png)

### 3. Pipeline complet `.github/workflows/ci.yml` (`build`, `test`, `deploy`)
![Pipeline complet `.github/workflows/ci.yml` (`build`, `test`, `deploy`)](screenshots/03-pipeline-build-test-deploy.png)
