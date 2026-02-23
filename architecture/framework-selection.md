# ADR-001: Front-End Framework Selection

**Status:** Proposed

**Date:** 2026-02-20

**Deciders:** Architecture Team

## Context and Problem Statement

Our organization develops a wide range of web applications, from internal dashboards to public-facing e-commerce sites. We need a clear, documented set of criteria for selecting the appropriate front-end framework on a per-project basis. This decision record aims to answer the following key questions:

-   When should we use a client-side rendering (CSR) library like **React**?
-   When should we use a full-stack framework with Server-Side Rendering (SSR) or Static Site Generation (SSG) like **Next.js** or **Remix**?
-   Under what circumstances should we consider alternatives to the React ecosystem entirely?

This ADR establishes a consistent thought process to balance technical requirements, business goals, and team capabilities.

## Evaluation Criteria

The selection of a framework will be based on the following criteria, weighted by project-specific needs:

1.  **Performance & User Experience:** How critical are fast initial page loads (FCP, LCP)? Is a snappy, app-like feel post-load more important?
2.  **SEO (Search Engine Optimization):** Is the content public and needs to be indexed by search engines?
3.  **Developer Experience & Team Skill Level:** How familiar is the team with the framework? How easy is it to onboard new developers? What is the learning curve?
4.  **Time to Market (TTM):** How quickly can we build and deploy a feature-complete V1?
5.  **Runtime & Infrastructure Constraints:** Do we have a Node.js-capable hosting environment? Are we deploying to a CDN, a serverless environment, or a container orchestrator?
6.  **Ecosystem & Community:** How mature and stable is the framework's ecosystem? How easy is it to find libraries, tools, and support?

---

## Analysis of Options

### Option 1: Client-Side Rendering (CSR) with React

A "vanilla" React application (e.g., created with Vite or Create React App) renders all content in the browser. The server sends a minimal HTML shell, and JavaScript fetches data and generates the UI.

-   **When to Choose:**
    -   **Internal Tools & Dashboards:** Complex, data-heavy applications behind a login where SEO is irrelevant and initial load time is less critical than post-load interactivity.
    -   **Single-Page Applications (SPAs):** Applications that feel like desktop apps (e.g., photo editors, project management tools) where the user stays on a single page for a long time.
    -   When the team has strong React skills but limited Node.js or backend-for-frontend (BFF) experience.

-   **When to Avoid:**
    -   Public-facing marketing sites, blogs, or e-commerce product pages where SEO and fast initial load are paramount.

-   **Trade-offs:**
    -   **Pros:** Excellent for highly interactive UIs; strong ecosystem; simpler initial setup and deployment (can be hosted on any static file server).
    -   **Cons:** Poor initial load performance (large JS bundles); bad for SEO as search engine crawlers may not see the final content.

### Option 2: Full-Stack Framework (Next.js or Remix)

These frameworks are built on top of React and provide out-of-the-box solutions for Server-Side Rendering (SSR), Static Site Generation (SSG), and API routes.

#### **Server-Side Rendering (SSR): When does it matter?**

SSR matters when you need both **fast initial page loads** and **good SEO**. The server renders the full HTML for a page and sends it to the browser. The user sees the content immediately, while the JavaScript loads in the background to "hydrate" the page and make it interactive.

-   **Next.js:** A mature, widely-adopted framework with a rich feature set including SSG, SSR, Incremental Static Regeneration (ISR), and a file-based routing system. It is highly flexible and well-documented.
-   **Remix:** Focuses on web standards (like the `Request` and `Response` objects). It uses a "loader" and "action" pattern for data loading and mutations that aligns closely with traditional web development models. It excels at handling form submissions and data updates.

-   **When to Choose Next.js or Remix:**
    -   **Public-Facing Content:** Blogs, e-commerce sites, marketing websites, and any application where discoverability by search engines is a business requirement.
    -   **Performance-Critical Applications:** When Time-to-Interactive (TTI) and First Contentful Paint (FCP) are key business metrics.
    -   When you need a cohesive structure for both front-end and a simple back-end (BFF/API routes).

-   **Trade-offs:**
    -   **Pros:** Excellent for SEO and perceived performance; provides a structured, opinionated approach that can increase productivity.
    -   **Cons:** Requires a Node.js runtime environment (cannot be deployed to simple static hosting); introduces more complexity and a steeper learning curve compared to vanilla React.

### Option 3: Avoid the React Ecosystem Entirely

React is powerful, but it's not the right tool for every job.

-   **When to Choose Alternatives (e.g., Astro, Svelte, Vue, or Vanilla JS):**
    -   **Content-Heavy, Low-Interactivity Sites:** For blogs, documentation, or marketing brochure sites where JavaScript is minimally required. **Astro** is an excellent choice here, as it ships zero JavaScript by default ("Islands Architecture").
    -   **Highly Constrained Environments:** Scenarios where the JavaScript bundle size must be absolutely minimal (e.g., embedded devices, low-bandwidth regions). **Svelte** or **Preact** might be better.
    -   **When Team Skills Dictate:** If the development team has deep expertise in another framework like **Vue** or **Angular**, forcing a switch to React may decrease productivity and lead to suboptimal results.
    -   **Simple, Small-Scale Projects:** For a simple landing page or a small component, a full React setup can be overkill. **Vanilla JavaScript** or a lightweight library like **Alpine.js** can be more efficient.

## Decision & Consequences

Based on this analysis, our go-to recommendation is as follows:

1.  **Default Choice for New Public-Facing Projects:** **Next.js**. Its maturity, large community, and flexible rendering options (SSR, SSG, ISR) make it a safe and powerful bet for projects requiring SEO and high performance.
2.  **Default Choice for Internal Tools / SPAs:** **React (via Vite)**. Its simplicity and fast developer experience are ideal for applications where SEO and initial load are not primary concerns.
3.  **For Forms-Heavy, Data-Driven Apps:** **Remix** should be strongly considered. Its focus on web standards and data mutation patterns can lead to a more robust and maintainable architecture.
4.  **For Content-First, Minimal-JS Sites:** **Astro** is the preferred choice to maximize performance and simplicity.

By adopting this tiered approach, we can match the tool to the task, avoiding the "one-size-fits-all" trap. Teams must document their choice by referencing this ADR and justifying any deviation based on project-specific constraints.
