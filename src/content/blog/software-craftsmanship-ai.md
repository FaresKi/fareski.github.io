---
title: Software craftsmanship & AI
description: How AI still requires human-driven software craftsmanship
pubDate: 2026-12-12
updatedDate: 2026-12-15
tags:
  - ai
  - software engineering
  - software craftsmanship
  - agentic coding
  - codex
  - claude
draft: false
comments: true
---

## Introduction

This isn't a doomer post about how AI will replace us all and render us obsolete. Nor is it a post absolving software engineers and developers from not adopting this new revolutionary technology.

If you're using coding agents and still care about the quality of what ships, you probably think of yourself as a craftsman. This post is for you. It's my opinion about the potential symbiosis between agentic tooling and human expertise: we don't have to master every line of code, as long as we understand the main components, their boundaries, and where to make a change. To me, that is where software craftsmanship now lives.

## Let's start from the beginning

I've been working in software engineering for over 8 years - I started in September 2018 at a French consulting company called Devoteam, not as a traditional software engineer, but rather a developer on an existing software platform called [ServiceNow](https://www.servicenow.com). Today, it claims to put AI at the center of all its workflows, but back then (and still today actually), it was a mega platform where companies could translate their different processes into automatable workflows. These workflows were meant to be composed of reusable steps, and would allow integrations with outside parties, either included out of the box with ServiceNow or built using its SDK and APIs.

What made or broke the delivery of the platform for a company/client was our deep understanding of their technical but also their business contexts. Plenty of people were involved, technical experts, business analysts, architects, who all had to be somewhat familiar with the domain in which they were building and integrating the tool.

## How is that related to AI and today's problems

Engineering comes from old French _engigneor_, designer of war machines. As tragic and heavy as the original meaning might be, it showed a still relevant reality - engineers were knee deep with generals, soldiers, and decision-makers. They had to understand who would use their machines, and in what conditions. They designed devices that were made to outlast attacks, assaults and damages.

![An illustration of an eruptor, a proto-cannon, from the 14th-century Ming dynasty book Huolongjing](https://commons.wikimedia.org/wiki/Special:FilePath/Ming_Dynasty_eruptor_proto-cannon.jpg "An illustration of an \"eruptor,\" a proto-cannon, from the 14th-century Ming dynasty book Huolongjing. The cannon was capable of firing proto-shells, cast-iron bombs filled with gunpowder.")

For a very long time, software engineers weren't invited to business discussions, because other positions were created to handle them. At the scale of the history of engineering, that separation is fairly recent: past inventors and engineers were often polymaths (Da Vinci painted, and studied anatomy and physics!). As we specialized in our respective professions, bridging them became a job of its own.

Knowledge was historically linked to time, experience & environment:

- We learned what we were given the time to learn
- We absorbed new concepts through practice, and from the mistakes we inevitably made
- We discovered what the problems around us forced us to discover.

With the advent of the internet, and most recently LLMs, generic information has been extremely commodified. That doesn't mean knowledge and intelligence have been too - it simply means that your own domain context is now what's scarce, and the next frontier for constant improvement. The more you know, the more the system knows. The more the system knows, the more the output is accurate.

## How can we optimize domain expertise for accurate output

Since 2023, we no longer just type prompts into a bare model. We've invented context management, and extended models with memory and tools. A model that uses these in a loop to carry out a task is what we call an agent.

But going from model to agent wasn't enough. Harnesses, the software that runs that loop, extended agents further:

- MCPs/Tools: new reliable sources of real-time data for agents to use and handle in relevant problems, and more specifically integrations to domain-specific apps and software.
- Skills: New capabilities defined in layman's terms - you don't need to be an engineer to tell your agent to behave in a certain way or proceed with specific tasks. You just need to describe your skillset to it.

On the other side, prominent software architectures have always made sure to design systems that separated business/domain logic from technical implementation, making sure that engineers realize where the real value lands - in translating functional and business requirements into a language that a transistor ends up executing, regardless of where it runs.

Domain-driven design, and architectures such as clean or hexagonal architecture, create boundaries between those two spaces (technical and business/functional), which lets agents work in one without having to touch the other:

- Technical changes (databases, I/O, caching, etc.) shouldn't change business rules.
- Business rule changes shouldn't force a rewrite of the underlying technical implementation.

The two diagrams below, clean architecture and hexagonal architecture, draw the same idea: dependencies point inward, toward the business.

![Concentric-circle architecture diagram with entities at the center, surrounded by use cases, then controllers, gateways and presenters, then external interfaces such as the web, UI, database and devices; arrows point inward](/images/blog/2023-06-02-17-48-15.png)

![Hexagonal architecture diagram with entities at the core, surrounded by interactors and repositories, then a transport layer connected to HTTP and SQS, and data sources connected to a database, a gRPC API and a REST API; arrows point inward](/images/blog/1NfFzI7Z-E3ypn8ahESbDzw.png)

I saw this in my latest role. We were struggling to scale graph operations on an in-memory graph database (Kuzu, or its fork Ladybug) and needed cloud capabilities such as AWS Neptune. Because the project followed clean architecture, we had abstracted graph manipulation so that the business rules and workflows using it didn't care which database provider was underneath. When we later needed to support Memgraph, agents knew specifically where to write, generate and test, without concerning themselves with the layers above.

That's why, in my experience, agents perform best in this type of environment: restricting the area of change gives them the focus to do the job well.

An agent may well be able to work out such boundaries itself. But I'd rather have a system that states them clearly than ask an agent to rediscover them every time. An agent can propose a boundary; we decide whether it matches the business.

## Conclusion

So where does that leave us engineers? Right where we started. Skills and MCPs make it easier than ever for someone who isn't an engineer to tell an agent what to do - and that's a good thing. But the knowledge that makes a system worth building still has to come from somewhere: from the people who live in the domain, and from the ones who can translate it into boundaries an agent can safely work within.

That translation is the craft. Deciding where the business rules end and the technical details begin, what an agent can change freely and what it can't, takes the same understanding of the domain that we needed on ServiceNow projects, and that the old _engigneors_ gained next to their generals. Agents can write more and more of the code on either side of that line. Drawing the line, and keeping it where it belongs, is still ours.

Give your agents the most accurate context you can - technical through your architecture, domain through MCPs, tickets, skills and conversations - and your code has a much better chance of being good.
