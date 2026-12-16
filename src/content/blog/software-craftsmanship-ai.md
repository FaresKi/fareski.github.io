---
title: Software craftsmanship & AI
description: How AI still & will always require human-driven software craftsmanship
pubDate: 2026-12-12
updatedDate: ''
tags:
  - ai
  - software engineering
  - software craftsmanship
  - agentic coding
  - codex
  - claude
draft: true
comments: true
---

## Introduction

This isn't a doomer post about how AI will replace us all & will render us obsolete. This isn't either a post absolving software engineers & developers from not adopting this new revolutionary technology.

This blog post is my opinion about the potential symbiotic solution that agentic tooling can have with human expertise, without us becoming super masters of software & code itself.

## Let's start from the beginning

I've been working on software engineering for nearly 9 years - I've started in Sept 2018 in a French consulting company called Devoteam, not as a traditional software engineer, but rather a developer on an existing software platform called [ServiceNow](https://www.servicenow.com). Today, it claims to put AI at the center of all its workflows, but back then (and still today actually), it was a mega platform where companies could translate their different processes into automatable workflows. These workflows were meant to be composed of reusable steps, and would allow integrations with outside parties, either included out of the box with ServiceNow, or extensible using the ServiceNow SDK & APIs.

What made or break the delivery of the platform for a company/client, was our deep understanding of their technical but also business contexts. Plenty of people were involved, technical experts, business analysts, architects, that all had to be somewhat familiar with the domain in which they were building & integrating the tool.

## How is that related to AI & today's problems

Engineering comes from old French _engigneor_, designer of war machines. As tragic and heavy the original meaning might have, it showed a still relevant reality - engineers were knee deep with generals, soldiers, and decision-makers. User experience was at the heart of their design, maintainability, extensibility...etc. They designed devices that were made to outlast attacks, assaults and damages.

![An illustration of an eruptor, a proto-cannon, from the 14th-century Ming dynasty book Huolongjing](https://commons.wikimedia.org/wiki/Special:FilePath/Ming_Dynasty_eruptor_proto-cannon.jpg "An illustration of an \"eruptor,\" a proto-cannon, from the 14th-century Ming dynasty book Huolongjing. The cannon was capable of firing proto-shells, cast-iron bombs filled with gunpowder.")

For a very long time, software engineers weren't invited to business-specific discussions because positions were created to handle this. At the scale of the history of engineering, it's fairly recent, as past inventors & engineers were natural polymaths (Da Vinci was an expert in human anatomy, physics & paintings!), but since we became specialized in our respective professions, it became required.

Knowledge was historically linked to time, experience & environment:

- We learned because of the time we were allocated for it
- We absorbed new concepts through practice, or from the mistakes we inevitably make
- We discovered because of the problems we faced, and because of the surrounding circumstances.

With the advent of the internet, and most recently LLMs, information has been extremely commodified. That doesn't mean knowledge & intelligence have been also - it simply means that information is the next frontier for constant improvement. The more you know, the more the system knows. The more the system knows, the more the output is accurate.

## How can we optimize domain expertise for accurate output

Since 2023, LLMs are no longer the single input layer for interacting. We've invented context management, and extended model capabilities with deterministic features (memory and tools).

But we considered that the evolution from model to agent wasn't sufficient. Harnesses extended those capabilities with even more information:

- MCPs/Tools: new reliable sources of real-time data for agents to use and handle in relevant problems, and more specifically integrations to domain-specific apps & software.
- Skills: New defined capabilities in layman terms - you don't need to be an engineer to tell your agent to behave in a certain way or proceed with specific tasks. You just need to describe your skillset to it.

On the other side, prominent software coding architectures have always made sure to design systems that separated business/domain logic from technical implementation, making sure that engineers realize where the real value lands - in translating functional and business requirements into a language that a transistor ends up executing, regardless of where it runs.

Domain driven systems, or hexagonal architectures make sure to create boundaries, between those 2 spaces (technical & business/functional), and essentially acts as a mechanism that allows agents to act in different places:

- Technical optimizations: DBs, I/Os, caching...etc -related changes and modifications shouldn't and won't affect business rules
- Maintain business rules: any changes to business rules won't and shouldn't affect any underlying technical implementations.

<div style="display: flex; gap: 1rem; align-items: center;">
  <img src="/images/blog/2023-06-02-17-48-15.png" alt="Clean architecture diagram" style="flex: 1; min-width: 0;" />
  <img src="/images/blog/1NfFzI7Z-E3ypn8ahESbDzw.png" alt="Hexagonal architecture diagram" style="flex: 1; min-width: 0;" />
</div>
