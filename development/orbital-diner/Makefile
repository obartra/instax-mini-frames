.DEFAULT_GOAL := build
NODE_HOME := $(or $(NVM_DIR),$(HOME)/.nvm)/versions/node/v$(shell cat .node-version)
export PATH := $(CURDIR)/.venv/bin:$(NODE_HOME)/bin:$(PATH)
export V
PYTHON ?= python3.13
PORT ?= 8080
.PHONY: setup doctor build rebuild test dev preview visual release deploy
setup:
	@env node -e "if(process.versions.node!==require('fs').readFileSync('.node-version','utf8').trim())throw Error('Install the Node version in .node-version')"
	@env $(PYTHON) -m venv .venv
	@.venv/bin/python -m pip install -q -r requirements.txt
	@env npm ci --no-audit --no-fund --quiet
	@$(MAKE) doctor
doctor:
	@env python3 diner.py $@
build rebuild:
	@env python3 diner.py $@
	@env python3 visitor.py
test: build
	@env python3 diner.py test
dev preview: build
	@env python3 -m http.server $(PORT) --bind 127.0.0.1 -d dist
visual: test
	@env node visual.mjs
release: test
	@env python3 release.py pack
deploy: release
	@bash publish.sh

.PHONY: request-deploy watch-deploy
request-deploy: test
	@env python3 watch_deploy.py request
watch-deploy: doctor
	@env python3 -u watch_deploy.py watch

.PHONY: studio
studio: test
	@env python3 visitor.py --stage "$(STUDIO_DIR)"
