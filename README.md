# ReactEdge Go

Build a Next.js website with reusable ReactEdge widgets and a set of engineering conventions your AI coding agent can follow.

The starter includes one working example. Its homepage uses the ReactEdge FAQ widget to explain ReactEdge Go. You can change every question and answer in a single JSON file while keeping the same layout, server rendering and interactive controls.

[Live florist demo](https://florist.reactedge.net/) · [Case study source](https://github.com/reactedge/florist-casestudy) · [Original prompts](https://github.com/reactedge/florist-casestudy/blob/main/starter-files/SETUP.md) · [Agent instructions](AGENTS.md)

## Run locally

Use Node.js 24 and pnpm 12.16.1. Run the application commands from `nextjs-frontend/`.

```bash
git clone https://github.com/reactedge/reactedge-go.git
cd reactedge-go/nextjs-frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000) and expand a question.

## Make your first change

Open the [homepage FAQ contract](nextjs-frontend/src/app/reactedge/contracts/categoryfaq/home.json). A contract is the data the site supplies to a widget. Replace the first entry in `data.faqs` with a question from your customers.

```json
{
  "question": "Can I collect my bouquet?",
  "answer": "Yes. Choose collection when you enquire and we’ll agree a time with you."
}
```

Save the file and check the homepage. To see how the feature fits together, follow the data through these files.

| File | Responsibility |
| --- | --- |
| [CategoryFaq.tsx](nextjs-frontend/src/app/reactedge/widgets/CategoryFaq.tsx) | Supplies the same contract to the server preview and interactive widget. |
| [WidgetHost.tsx](nextjs-frontend/src/app/reactedge/WidgetHost.tsx) | Mounts the interactive widget in the browser. |
| [page.tsx](nextjs-frontend/src/app/page.tsx) | Composes the page with HeroCard and CardContent and defines its metadata. |
| [faq.css](nextjs-frontend/src/styles/faq.css) | Styles the FAQ for this site. |

## Work with a coding agent

Open the repository root in your coding agent so it can read [AGENTS.md](AGENTS.md). The six skills cover Next.js architecture, design, semantic JSX, SEO, ReactEdge integration and continuous integration.

Start with a business brief. For example, try this prompt.

> Build a homepage for an independent florist in Bristol. Lead with three seasonal bouquets, introduce the florist and show the delivery area beside the existing FAQ. Adapt the FAQ contract to answer five questions about ordering, collection and delivery. Follow the project skills in AGENTS.md.

## See the approach in practice

The [Poppy & Fern case study](https://github.com/reactedge/florist-casestudy) shows how a florist site uses four ReactEdge packages for navigation, selling points, FAQs and contact enquiries. Compare the [two original prompts](https://github.com/reactedge/florist-casestudy/blob/main/starter-files/SETUP.md) with the resulting implementation.

## Check and build

Set `SITE_URL` to your public origin before building so canonical and Open Graph URLs point to your site. For local configuration, copy [.env.example](nextjs-frontend/.env.example) to `.env.local`. The default origin is `http://localhost:3000`.

```bash
pnpm run typecheck
pnpm run lint
pnpm run build
pnpm start
```

Check the initial HTML for the FAQ text, then verify that the questions open and close with both a keyboard and a pointer.
