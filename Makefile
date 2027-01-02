.DEFAULT_GOAL := help
.PHONY: help install dev run display storybook \
	build preview storybook-build storybook-preview registry registry-prune llm \
	check fmt test test-importer test-llm test-registry test-browser clean serena \
	import update update-upstream verify-imports bootstrap-upstream merge-import

# Extra goals are component names only when import is the first goal.
ifeq ($(firstword $(MAKECMDGOALS)),import)
IMPORT_POSITIONAL := $(wordlist 2,$(words $(MAKECMDGOALS)),$(MAKECMDGOALS))
ifneq ($(words $(IMPORT_POSITIONAL)),0)
ifneq ($(strip $(COMPONENT)$(COMPONENTS)),)
$(error Choose positional components or COMPONENT/COMPONENTS, not both)
endif
IMPORT_NAMES := $(IMPORT_POSITIONAL)
.PHONY: $(sort $(IMPORT_POSITIONAL))
$(sort $(IMPORT_POSITIONAL)): import
	@:
endif
endif
ifneq ($(strip $(COMPONENT)),)
ifneq ($(strip $(COMPONENTS)),)
$(error Choose COMPONENT or COMPONENTS, not both)
endif
endif
IMPORT_NAMES := $(or $(IMPORT_NAMES),$(COMPONENTS),$(COMPONENT))

# A target named after a component would also run on `make import <component>`.
# For example, `format` is a component, so the formatting target is `fmt`.

help: ## List the available commands
	@awk 'BEGIN { FS = ":.*## " } \
		/^##@/ { printf "\n%s\n", substr($$0, 5) } \
		/^[a-z][a-z -]*:.*## / { printf "  %-24s %s\n", $$1, $$2 }' $(firstword $(MAKEFILE_LIST))

##@ Develop
install: ## Install dependencies
	pnpm install

dev run: ## Landing page and registry (/r/) on :5173 [REGISTRY_BASE_URL=...]
	pnpm dev

display: ## Internal display bench from src-display/ on :5174
	pnpm display

storybook: ## Storybook on :6006 [STORYBOOK_THEME=...] [STORYBOOK_THEMES=...]
	pnpm storybook

##@ Build and serve
build: ## Public site and registry into dist/ (needs REGISTRY_BASE_URL=https://.../r)
	pnpm build

preview: ## Serve dist/ on :4173
	pnpm preview

storybook-build: ## Static Storybook into storybook-static/
	pnpm storybook:build

storybook-preview: ## Serve storybook-static/ on :6006
	pnpm storybook:preview

registry: ## Rebuild the local registry in public/r/ after editing component sources
	pnpm registry:build

registry-prune: ## Delete every old release in public/r/ and rebuild the current one
	rm -rf public/r
	pnpm registry:build

llm: ## Build the @spark-ui/llm documentation package
	pnpm llm:build

##@ Check
check: ## Aliases, types and formatting
	pnpm check

fmt: ## Format the repository
	pnpm format

test: test-importer test-llm ## Importer and documentation tests

test-importer: ## Importer tests
	pnpm test:importer

test-llm: ## Documentation package tests
	pnpm test:llm

test-registry: ## Install registry items into fresh consumer projects
	pnpm test:registry

test-browser: ## Browser checks on those projects (run test-registry first)
	pnpm test:browser

clean: ## Delete dist/, storybook-static/ and Vite caches (keeps public/r/)
	rm -rf dist storybook-static node_modules/.vite node_modules/.vite-display

##@ Ark/Zag imports
import: ## Import Ark/Zag components: make import dialog popover [DRY_RUN=1]
	@test -n "$(IMPORT_NAMES)" || (echo 'Usage: make import <component...>'; exit 1)
	@node scripts/vendor/command.ts $(foreach name,$(IMPORT_NAMES),'$(name)') $(if $(DRY_RUN),--dry-run,)

merge-import: ## Merge a reviewed import branch: make merge-import [BRANCH=...]
	@node scripts/vendor/merge.ts $(if $(BRANCH),'$(BRANCH)',)

update update-upstream: ## Update imported components: make update [ARK_REF=...] [ZAG_REF=...]
	@ARK_REF="$(or $(ARK_REF),HEAD)" ZAG_REF="$(or $(ZAG_REF),HEAD)" node scripts/vendor/update.ts

bootstrap-upstream: ## Create the vendor/upstream baseline branch (once)
	@node scripts/vendor/update.ts --bootstrap

verify-imports: ## Check the import boundaries of the editable sources
	@node scripts/vendor/import.ts verify

##@ Tools
serena: ## Serena code navigation MCP server on :9121
	ulimit -c 0; uvx --from git+https://github.com/oraios/serena serena start-mcp-server --transport streamable-http --port 9121 --project-from-cwd --context codex
