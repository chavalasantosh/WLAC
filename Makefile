.PHONY: dev test seed reindex lint typecheck coverage migrate clean help

# ─── Development ──────────────────────────────────────────
dev: ## Start full local stack
	docker-compose up --build

dev-d: ## Start full local stack (detached)
	docker-compose up --build -d

# ─── Database ─────────────────────────────────────────────
seed: ## Populate MongoDB from JSON seed files
	docker-compose exec backend python -m app.data.seed

reindex: ## Rebuild Elasticsearch index
	docker-compose exec backend python -c "import asyncio; from app.services.search_service import SearchService; asyncio.run(SearchService().reindex_all())"

migrate: ## Run database migrations/index creation
	docker-compose exec backend python -c "import asyncio; from app.database import create_indexes; asyncio.run(create_indexes())"

# ─── Testing ──────────────────────────────────────────────
test: test-backend test-frontend ## Run all tests

test-backend: ## Run backend tests
	cd backend && python -m pytest tests/ -v --tb=short

test-frontend: ## Run frontend tests
	cd frontend && npm run test

# ─── Code Quality ─────────────────────────────────────────
lint: lint-backend lint-frontend ## Lint all code

lint-backend: ## Lint backend (ruff)
	cd backend && python -m ruff check app/ tests/

lint-frontend: ## Lint frontend (eslint)
	cd frontend && npm run lint

typecheck: typecheck-backend typecheck-frontend ## Type check all code

typecheck-backend: ## Type check backend (mypy)
	cd backend && python -m mypy app/

typecheck-frontend: ## Type check frontend (tsc)
	cd frontend && npx tsc --noEmit

coverage: ## Generate coverage reports
	cd backend && python -m pytest tests/ --cov=app --cov-report=html --cov-report=term-missing
	cd frontend && npm run test -- --coverage

# ─── Cleanup ──────────────────────────────────────────────
clean: ## Tear down containers, volumes, caches
	docker-compose down -v --remove-orphans
	find . -type d -name __pycache__ -exec rm -rf {} + 2>/dev/null || true
	find . -type d -name node_modules -exec rm -rf {} + 2>/dev/null || true
	find . -type d -name .pytest_cache -exec rm -rf {} + 2>/dev/null || true

# ─── Help ─────────────────────────────────────────────────
help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'
