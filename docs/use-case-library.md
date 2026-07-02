---
title: Use-Case Library
sidebar_label: Use-Case Library
sidebar_position: 3
description: A growing catalog of real agentic DevOps, SRE, and platform use cases — each built in public and written up as a TrinityOps pattern.
---

# The Agentic DevOps Use-Case Library

A growing catalog of **real** agentic use cases for DevOps, SRE, platform, and database work. Each one is built in public in the [Agentix Garage](https://dispatch.trinityops.com), written up here as a reusable [pattern](/patterns/kubernetes-pod-rca), and shipped as runnable code on [OpenAgentix](https://github.com/openagentix).

> **How to read this:** ✅ = pattern published · 🔨 = build in progress · 📋 = backlog. Each row is one build-in-public cycle: build → pattern → video → repo.

## Pillar 3 · Agentic Engineering

| Status | Agent | Domain | What it does |
|---|---|---|---|
| 🔨 | **[Kubernetes Pod RCA](/patterns/kubernetes-pod-rca)** | Containers | Diagnoses pod issues and produces an RCA report with recommended actions |
| 📋 | Alert Auto-Resolver | SRE | Resolves an alert based on runbooks (Alertmanager-triggered) |
| 📋 | Oncall Shift Handover | SRE | Summarizes alerts + tickets over the shift window into a Slack summary |
| 📋 | Change / Risk Agent | CI/CD | Scores blast radius & rollback complexity, flags risky changes before prod |
| 📋 | Production Change & Deployment | CI/CD | Risk analysis + go/no-go summary; runs the change on confirmation |
| 📋 | DB Config Tuning Agent | Database | Checks Datadog perf, recommends config, deploys post-approval, re-checks |
| 📋 | Toil Reduction Agent | SRE | Finds recurring manual toil, auto-executes on schedule with audit trails |
| 📋 | Monitoring Correlation | NOC | On an alert, correlates related metrics across tools |
| 📋 | RTB Add Temp Machine | SRE | Scales EC2/Jenkins based on SQS queue depth |
| 📋 | Backup Temp Machine Drain | SRE | Drains/stops temp machines as queues clear; notifies NOC |
| 📋 | Client Query Resolution | SRE | Answers client queries from docs, wikis, and runbooks |
| 📋 | Infra Chatbot Consultant | SRE | Answers questions about running infra; advises on new services |

## Pillar 1 · AI-Augmented Engineering

| Status | Agent | Domain | What it does |
|---|---|---|---|
| 📋 | Code Review Agent | CI/CD | Reviews every new GitHub PR |
| 📋 | App Deployment (ArgoCD) | CI/CD | Triggers an ArgoCD deployment with sync waves via GitOps |
| 📋 | DB PII Detector | Database | Scans all columns/tables and detects PII by context |
| 📋 | Database Optimization | Database | Connects to RDS, analyses slow queries, optimizes performance |
| 📋 | App Config Watcher | SRE | Checks Secrets Manager configs for typos, bad formats, wrong values |
| 📋 | Service Health Check | SRE | Verifies daemons/logs are healthy; alerts on anomaly |
| 📋 | Unattended Request Monitor | SRE | Flags unattended tickets by severity in Slack |

## Pillar 2 · AI Infrastructure

| Status | Agent | Domain | What it does |
|---|---|---|---|
| 📋 | Billing / Cost Report Agent | FinOps | Audits AWS spend, flags waste, generates an action-item report |

---

*Want to build these alongside me? Every week I ship one in public.* 👉 **[Subscribe to the TrinityOps Dispatch](https://dispatch.trinityops.com)**
