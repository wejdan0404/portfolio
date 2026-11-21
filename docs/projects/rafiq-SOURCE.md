# Rafiq — verified source record (S-04)

Owner: ORCH (read via Figma MCP, read-only) · Source: Figma file `eBB57KVtfUSkxgEYv56Idc` · Read 2026-11-21

## What the file contains (page list, verbatim)
Components / Design System · UI Screens · LinkedIn Banner ×2 · RAFIQ 00 Foundations & Components · 01 iOS Premium Screens · 02 Watch Concepts · 03 QA & Handoff · 04 Dark Mode · 05 Before × After · 06 Feature Research & UX Specs · 07 Brand Identity — Unified Symbol · 08 V5 Unified iOS Experience · 09 Wearable UI / Smartwatch · 10 V6 Direction Comparison · 10 V6 Visual Redesign · 10 V6 Design System

## Latest version: V6 (page 5629:2)
Cover text (quoted): «رفيق كمنتج iOS متماسك» · «الاتجاه المختار: Contextual Journey — الحالة، الخريطة، والمساعدة في تكوين واحد.» · «V5 محفوظة • V6 مستقلة • Mock only • Arabic RTL • Light + Dark + Watch»
Handoff note (quoted): Contextual Journey chosen via a comparison matrix; prototype links need re-linking inside V6; «لا توجد وظائف جديدة أو بيانات حقيقية أو خدمة تشغيلية.»

### Two roles, 10 V6 screens (12 frames: P_HOME and W_SAFE each have light + dark)
| Role | Frame | Node |
|------|-------|------|
| Pilgrim | P_HOME light / dark (status card, today shortcuts, journey now, "أحتاج مساعدة" / "أنا بخير") | 5635:624 / 5635:657 |
| Pilgrim | P_MAP — location, return to gathering point, group, contact leader | 5644:2 |
| Pilgrim | P_GROUP — group summary, nearby members, next meeting point | 5644:35 |
| Pilgrim | P_MEETING — meeting point + suggested route + calm guidance | 5644:61 |
| Pilgrim | P_SOS — help type choice + explicit mock notice before sending | 5644:83 |
| Pilgrim | P_SOS_RESULT — pending state, "no real external send" | 5644:178 |
| Leader | L_HOME — campaign status, case needing review | 5644:110 |
| Leader | L_INBOX — new vs resolved cases separated "so they don't get lost" | 5644:143 |
| Leader | L_CASE_VERIFY — explicit outcome to avoid closing an unconfirmed case | 5644:193 |
| Watch | W_SAFE light / dark — "أنت بخير" + open help | 5637:624 / 5637:634 |

## Status classification
- **DESIGN / CONCEPT (Figma prototype)** — everything. Every V6 screen carries «بيانات تجريبية • لا يوجد اتصال تشغيلي فعلي». No code, no live product, no user testing found in this file. Never describe Rafiq as a live product.
- Process evidence that exists: V6 direction comparison page, Before × After page, Feature Research & UX Specs page, QA & Handoff page, a design system page.

## UX decisions worth showcasing (from frame content)
1. Safety-first home: "need help" and "I'm fine" are the two primary actions on the home screen.
2. Honest uncertainty: location "غير متاح الآن"; leader sees "غير مؤكد" instead of a false "safe".
3. Mock-safety in the design itself: SOS states it is a simulation before sending.
4. Leader inbox separates new vs resolved; verify screen forces an explicit outcome (no silent close).
5. Same journey across phone (light/dark) and watch.

## Assets exported (Wejdan's own Figma file)
`public/img/projects/rafiq/v6/` — home-light, home-dark, map-light, sos-light, leader-home-light, leader-inbox-light (402×874), watch-safe-light (310×390), each + `-thumb.webp`.

## Gaps for Wejdan
- Role/solo-or-team/year; which version is "final" for the portfolio (V6 assumed).
- Mock personas use names (فاطمة, سارة, محمد, «أحمد السالمي»). They are fictional UI data, but a full name like «أحمد السالمي» can read as a real person — consider a first name only.
- Smartband → watch change and the planned cinematic video are not in this file's V6 frames.

## Presentation idea (suggestion)
A role switcher (Pilgrim ↔ Leader ↔ Watch): the same moment ("a pilgrim's location is unavailable") shown from three screens side by side, with the safety state (Safe / Warning / Danger / Emergency) driving which screen lights up.
