# Transcendance Project Makefile

# Docker commands
COMPOSE_FILE = docker-compose.yml

# Colors for output
GREEN = \033[0;32m
YELLOW = \033[1;33m
RED = \033[0;31m
NC = \033[0m # No Color

.PHONY: help build up down clean-rebuild clean-rebuild-detached status logs clean prune restart

help:
	@echo "$(GREEN)Transcendance Project - Available Commands:$(NC)"
	@echo ""
	@echo "$(YELLOW)Development:$(NC)"
	@echo "  make build                 - Build all Docker containers"
	@echo "  make up                    - Start all services"
	@echo "  make down                  - Stop all services"
	@echo "  make restart               - Restart all services"
	@echo "  make logs                  - Show logs from all services"
	@echo ""
	@echo "$(YELLOW)Cleanup & Rebuild:$(NC)"
	@echo "  make clean-rebuild         - Full cleanup + rebuild (foreground)"
	@echo "  make clean-rebuild-detached- Full cleanup + rebuild (background)"
	@echo "  make clean                 - Clean Docker resources only"
	@echo "  make prune                 - Aggressive Docker cleanup"
	@echo ""
	@echo "$(YELLOW)Status:$(NC)"
	@echo "  make status                - Show Docker system status"
	@echo "  make ps                    - Show running containers"

# Basic Docker operations
build:
	@echo "$(GREEN)Building all containers...$(NC)"
	docker compose build

up:
	@echo "$(GREEN)Starting all services...$(NC)"
	docker compose up

up-detached:
	@echo "$(GREEN)Starting all services in background...$(NC)"
	docker compose up -d

down:
	@echo "$(YELLOW)Stopping all services...$(NC)"
	docker compose down

restart: down up

# Clean rebuild - full cleanup and rebuild
clean-rebuild:
	@echo "$(YELLOW)Starting full clean rebuild process...$(NC)"
	@echo "$(RED)Stopping all containers...$(NC)"
	docker compose down --volumes
	@echo "$(RED)Cleaning up Docker resources...$(NC)"
	docker container prune -f
	docker image prune -a -f
	docker volume prune -f
	docker network prune -f
	docker builder prune -a -f
	@echo "$(GREEN)Showing remaining Docker resources:$(NC)"
	@echo "=== Containers ==="
	docker ps -a
	@echo "=== Images ==="
	docker images
	@echo "=== Volumes ==="
	docker volume ls
	@echo "$(GREEN)Starting clean rebuild...$(NC)"
	docker compose build --no-cache
	docker compose up

# Clean rebuild in detached mode
clean-rebuild-detached:
	@echo "$(YELLOW)Starting full clean rebuild process (detached)...$(NC)"
	@echo "$(RED)Stopping all containers...$(NC)"
	docker compose down
	@echo "$(RED)Cleaning up Docker resources...$(NC)"
	docker container prune -f
	docker image prune -a -f
	docker volume prune -f
	docker network prune -f
	docker builder prune -a -f
	@echo "$(GREEN)Starting clean rebuild in background...$(NC)"
	docker compose build --no-cache
	docker compose up -d
	@echo "$(GREEN)Services started in background. Use 'make logs' to view output.$(NC)"

# Cleanup commands
clean:
	@echo "$(RED)Cleaning Docker resources...$(NC)"
	docker container prune -f
	docker image prune -a -f
	docker volume prune -f
	docker network prune -f

prune:
	@echo "$(RED)Aggressive Docker cleanup (including build cache)...$(NC)"
	docker container prune -f
	docker image prune -a -f
	docker volume prune -f
	docker network prune -f
	docker builder prune -a -f
	docker system prune -a -f

# Status and monitoring
status:
	@echo "$(GREEN)Docker System Status:$(NC)"
	@echo "=== Running Containers ==="
	docker ps
	@echo ""
	@echo "=== All Containers ==="
	docker ps -a
	@echo ""
	@echo "=== Images ==="
	docker images
	@echo ""
	@echo "=== Volumes ==="
	docker volume ls
	@echo ""
	@echo "=== Networks ==="
	docker network ls

ps:
	@echo "$(GREEN)Container Status:$(NC)"
	docker compose ps

logs:
	@echo "$(GREEN)Showing logs from all services...$(NC)"
	docker compose logs -f

# Frontend-specific commands
frontend-build:
	@echo "$(GREEN)Building frontend TypeScript files...$(NC)"
	cd frontend && make build

frontend-copy:
	@echo "$(GREEN)Copying frontend dist files to container...$(NC)"
	docker compose cp frontend/dist/. front_end:/app/dist/

# Development workflow
dev: clean-rebuild-detached
	@echo "$(GREEN)Development environment ready!$(NC)"
	@echo "Access the application at: https://127.0.0.1"

# Testing workflow
test-clean: clean-rebuild
	@echo "$(GREEN)Clean testing environment started!$(NC)"