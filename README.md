# Svelte PDF viewer and editor example: Kernstra PDF Web SDK

View, edit, annotate, fill in and sign PDFs in a Svelte app with the
[Kernstra PDF Web SDK](https://kernstra.com/web-sdk) (`@kernstra/pdf-web-sdk` on npm). The document is rendered and changed entirely in
the browser; nothing you open leaves it.

New to the SDK? The [get-started guide](https://kernstra.com/web-sdk/get-started) goes from
`npm install` to a first PDF, and the [playground](https://kernstra.com/playground) opens your own
PDF without installing anything.

<p>
  <img src="screenshots/landing.png" width="49%" alt="The Svelte example's landing page: the Kernstra and Svelte logos above a drop zone for a PDF">
  <img src="screenshots/viewer.png" width="49%" alt="A PDF open in the Kernstra PDF Web SDK viewer inside the Svelte example, with the bar toolbar and page thumbnails">
</p>

Built with Svelte 5 (runes) and Vite 8.

## What the PDF viewer and editor can do

The viewer this example mounts in a Svelte app is the SDK's default one. Every plan includes
every tool:

- **Edit PDF text**: change the text already in the document, in its embedded font; the paragraph rewraps in place
- **Annotate PDFs**: text and area highlights, sticky notes, text boxes, freehand drawing, rectangles, ellipses, lines, arrows, polygons, stamps, images and links, with a Comments panel for replies and review status
- **Fill in PDF forms**: including calculated fields and signature fields
- **Sign PDFs**: an electronic signature, with a Signature tool and signature fields in forms
- **Manage pages and protect documents**: a page manager, outline and attachments, passwords and permissions
- **Search, print and download**: save the result flattened or still editable
- **Client-side only**: documents are rendered, edited and saved on the user's device and are never uploaded; the SDK's only call home is a license status check, which carries no document content

The [tool reference](https://kernstra.com/docs/web-sdk/guides/tool-reference) lists every tool, and each
one can also be driven from code through a typed API.

## What this example shows

- Starting the SDK once, from one module (`src/lib/kernstra.ts`)
- A Kernstra-branded landing page that takes a PDF from the file picker or a drop; the file stays in the browser
- A `DocumentViewer` component that opens the file in `onMount` and releases it in the function `onMount` returns
- Loading the viewer with a dynamic `import()` in `{#await}`: its chunk, and the SDK with it, loads when the first PDF is chosen

## Requirements

- Node.js 20.19 or later (or 22.12+)
- A Kernstra license key

## 1. Get a license key

The SDK does not start without a license key. Sign in to the
[Kernstra console](https://console.kernstra.com) and copy a **development key**: it
runs on any host, `localhost` included, and watermarks every page. A **production
key** renders clean pages and runs only on the domains it names.

The key is not a secret. It ships to the browser by design: the SDK verifies it
there. See [Licensing](https://kernstra.com/docs/web-sdk/guides/licensing).

## 2. Run it

```bash
npm install
cp .env.example .env.local   # then paste your key after KERNSTRA_LICENSE=
npm run dev
```

Open http://localhost:5173 and drop a PDF on the page, or choose one: the SDK loads once you do.

## How to add a PDF viewer to a Svelte app

The whole integration is three calls: start the SDK, open a document, build the viewer on a container.

```ts
import { Kernstra, PDFDocument, PDFViewer } from '@kernstra/pdf-web-sdk';

await Kernstra.init({ license });
const doc = await PDFDocument.fromFile(file);
const viewer = new PDFViewer(container, doc);
```

In your own project:

1. Install the SDK: `npm install @kernstra/pdf-web-sdk`.
2. Start the SDK once. `src/lib/kernstra.ts` calls `Kernstra.init()` with the key from `import.meta.env.KERNSTRA_LICENSE`; `envPrefix` in `vite.config.ts` lets browser code read it.
3. Bind a `div` that has a height and, in `onMount`, open the file with `PDFDocument.fromFile()` and hand it to `new PDFViewer(el, doc)`: see `src/lib/DocumentViewer.svelte`.
4. Return a function from `onMount` that calls `viewer.destroy()` and `doc.close()`. To switch documents, wrap the component in `{#key file}`.
5. Optional: load the component with a dynamic `import()` in `{#await}`, so the SDK's chunk is fetched when the first PDF is chosen.

The [Svelte integration guide](https://kernstra.com/docs/web-sdk/guides/integrations#s-svelte) covers the same lifecycle in more detail.

## Where the SDK is wired in

| File | What it does |
| --- | --- |
| `src/lib/kernstra.ts` | Owns the SDK options and calls `Kernstra.init()` with your key |
| `src/lib/PdfDropzone.svelte` | The landing page: file picker and drop target |
| `src/lib/DocumentViewer.svelte` | Opens the file with `PDFDocument.fromFile()`, builds the `PDFViewer`, destroys both on unmount |
| `src/App.svelte` | Holds the chosen file: the landing page without one, the header and `DocumentViewer` inside `{#key file}` with one |
| `vite.config.ts` | `envPrefix: ['VITE_', 'KERNSTRA_']` lets browser code read `KERNSTRA_LICENSE` |
| `src/app.css` | The page layout; `.viewer` gives the container its height |

## Build for production

```bash
npm run build
npm run preview
```

`npm run preview` serves the build at http://localhost:4173.

Serve it over HTTPS: the license check needs the browser's Web Crypto API, which
exists only in a secure context (`localhost` counts as one).

## Learn more

- [Kernstra PDF Web SDK](https://kernstra.com/web-sdk): what the SDK does, the tools it ships and pricing
- [Get started](https://kernstra.com/web-sdk/get-started): from `npm install` to an embedded PDF viewer
- [Svelte integration guide](https://kernstra.com/docs/web-sdk/guides/integrations#s-svelte): the component this example is built from
- [Documentation](https://kernstra.com/docs/web-sdk): every configuration option, the programmatic API, events and errors
- [`@kernstra/pdf-web-sdk` on npm](https://www.npmjs.com/package/@kernstra/pdf-web-sdk)
- Support: [support@kernstra.com](mailto:support@kernstra.com)

## Other frameworks

The same page, built with:

- [Vanilla TypeScript](https://github.com/kernstra/pdf-web-sdk-example-vanilla)
- [React](https://github.com/kernstra/pdf-web-sdk-example-react)
- [Next.js](https://github.com/kernstra/pdf-web-sdk-example-nextjs)
- [Vue](https://github.com/kernstra/pdf-web-sdk-example-vue)
- [Nuxt](https://github.com/kernstra/pdf-web-sdk-example-nuxt)
- [Angular](https://github.com/kernstra/pdf-web-sdk-example-angular)
- [SvelteKit](https://github.com/kernstra/pdf-web-sdk-example-sveltekit)

## License

The example code is released under the [MIT License](LICENSE). The Kernstra PDF Web
SDK it uses is commercial software, governed by its
[license agreement](https://kernstra.com/legal/web-sdk-license-terms).

Built and maintained by [Kernstra](https://kernstra.com/).
