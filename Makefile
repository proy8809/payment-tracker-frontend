.PHONY: up down

NETWORK := payment-tracking-net

up:
	@if ! docker network inspect $(NETWORK) >/dev/null 2>&1; then \
		docker network create --driver bridge $(NETWORK); \
	fi
	cp -n .env.example .env 2>/dev/null || true
	docker compose -p payment-tracking-frontend up -d --force-recreate --build

down:
	docker compose -p payment-tracking-frontend down -t 0
