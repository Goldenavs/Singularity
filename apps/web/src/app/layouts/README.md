# src/app/layouts - Shell layouts

> **Status:** placeholder. Created on `feat/project-setup`; nothing has been initialized here yet.

## Purpose

Navigation chrome.

**SRS reference:** 5.0, 8.6

## What goes here

- `AppShell.tsx`: chooses bottom bar or sidebar
- `BottomTabBar.tsx`: 5 tabs (Hub, Versus, Ranks, Vault, Profile) under 1024 px
- `Sidebar.tsx`: same 5 + Missions and Shop at 1024 px and wider

## Rules

- Respect safe-area insets; touch targets >= 44 px.
