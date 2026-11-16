<script lang="ts">
  import PdfDropzone from './lib/PdfDropzone.svelte';

  const FRAMEWORK = 'Svelte';

  // $state.raw: a File is held as it is, not made deeply reactive.
  let file = $state.raw<File>();
  let error = $state<string>();

  function pick(picked: File) {
    const isPdf = picked.type === 'application/pdf' || picked.name.toLowerCase().endsWith('.pdf');
    error = isPdf ? undefined : `${picked.name} is not a PDF.`;
    if (isPdf) file = picked;
  }

  // Back to the landing page, saying why.
  function fail(failed: File, reason: unknown) {
    console.error(reason);
    error = `Could not open ${failed.name}: ${reason instanceof Error ? reason.message : reason}`;
    file = undefined;
  }
</script>

<div class="app">
  {#if !file}
    <!-- The landing page until a PDF is chosen. -->
    <PdfDropzone framework={FRAMEWORK} {error} onfile={pick} />
  {:else}
    <header class="app-header">
      <h1 class="app-title">
        <a class="brand" href="https://kernstra.com/web-sdk">
          <span class="brand-mark" aria-hidden="true"></span>
          Kernstra PDF Web SDK
        </a>
        <span>
          <span class="framework-mark" aria-hidden="true"></span>
          {FRAMEWORK}
        </span>
      </h1>
      <div class="app-nav">
        <span class="app-file">{file.name}</span>
        <button type="button" onclick={() => (file = undefined)}>Open another PDF</button>
      </div>
    </header>
    <!-- The dynamic import loads the viewer, and the SDK with it, when the first PDF is chosen. -->
    {#await import('./lib/DocumentViewer.svelte') then { default: DocumentViewer }}
      {#key file}
        <DocumentViewer {file} onerror={fail} />
      {/key}
    {/await}
  {/if}
</div>
