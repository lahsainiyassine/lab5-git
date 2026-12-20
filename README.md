# Lab 5 Git : Maîtriser le CI/CD avec GitHub Actions (Build, Test, Deploy)

Dépôt : `https://github.com/lahsainiyassine/lab5-git`

Application Express (`app.js`, `tests/app.test.js`) avec pipeline multi-jobs **GitHub Actions** (`build` → `test` → `deploy`, partage d'artefacts `upload-artifact@v4`/`download-artifact@v4` et gestion de secret `DEPLOY_TOKEN`).

## Commandes principales

```bash
npm install
npm test
node app.js  # http://localhost:3000 et /health
```

## Captures d'écran d'exécution

### 1. Tests Jest + Supertest (`GET /` et `GET /health`)
![Tests Jest + Supertest (`GET /` et `GET /health`)](screenshots/01-tests-jest-supertest.png)

### 2. Exécution live Express (`:3000/` et `:3000/health`)
![Exécution live Express (`:3000/` et `:3000/health`)](screenshots/02-express-endpoints-live.png)

### 3. Pipeline complet `.github/workflows/ci.yml` (`build`, `test`, `deploy`)
![Pipeline complet `.github/workflows/ci.yml` (`build`, `test`, `deploy`)](screenshots/03-pipeline-build-test-deploy.png)
